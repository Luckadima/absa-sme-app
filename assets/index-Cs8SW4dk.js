var s5=Object.defineProperty;var c5=(e,t,n)=>t in e?s5(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var Ah=(e,t,n)=>c5(e,typeof t!="symbol"?t+"":t,n);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const d of s.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&a(d)}).observe(document,{childList:!0,subtree:!0});function n(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(o){if(o.ep)return;o.ep=!0;const s=n(o);fetch(o.href,s)}})();function _r(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Oh={exports:{}},wl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yb;function u5(){if(Yb)return wl;Yb=1;var e=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(a,o,s){var d=null;if(s!==void 0&&(d=""+s),o.key!==void 0&&(d=""+o.key),"key"in o){s={};for(var f in o)f!=="key"&&(s[f]=o[f])}else s=o;return o=s.ref,{$$typeof:e,type:a,key:d,ref:o!==void 0?o:null,props:s}}return wl.Fragment=t,wl.jsx=n,wl.jsxs=n,wl}var Kb;function d5(){return Kb||(Kb=1,Oh.exports=u5()),Oh.exports}var c=d5(),kh={exports:{}},je={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gb;function f5(){if(Gb)return je;Gb=1;var e=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),s=Symbol.for("react.consumer"),d=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),v=Symbol.iterator;function x(T){return T===null||typeof T!="object"?null:(T=v&&T[v]||T["@@iterator"],typeof T=="function"?T:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,j={};function A(T,q,Y){this.props=T,this.context=q,this.refs=j,this.updater=Y||b}A.prototype.isReactComponent={},A.prototype.setState=function(T,q){if(typeof T!="object"&&typeof T!="function"&&T!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,T,q,"setState")},A.prototype.forceUpdate=function(T){this.updater.enqueueForceUpdate(this,T,"forceUpdate")};function k(){}k.prototype=A.prototype;function N(T,q,Y){this.props=T,this.context=q,this.refs=j,this.updater=Y||b}var C=N.prototype=new k;C.constructor=N,w(C,A.prototype),C.isPureReactComponent=!0;var D=Array.isArray,M={H:null,A:null,T:null,S:null,V:null},R=Object.prototype.hasOwnProperty;function B(T,q,Y,F,ie,ge){return Y=ge.ref,{$$typeof:e,type:T,key:q,ref:Y!==void 0?Y:null,props:ge}}function Z(T,q){return B(T.type,q,void 0,void 0,void 0,T.props)}function W(T){return typeof T=="object"&&T!==null&&T.$$typeof===e}function se(T){var q={"=":"=0",":":"=2"};return"$"+T.replace(/[=:]/g,function(Y){return q[Y]})}var ee=/\/+/g;function te(T,q){return typeof T=="object"&&T!==null&&T.key!=null?se(""+T.key):q.toString(36)}function ve(){}function be(T){switch(T.status){case"fulfilled":return T.value;case"rejected":throw T.reason;default:switch(typeof T.status=="string"?T.then(ve,ve):(T.status="pending",T.then(function(q){T.status==="pending"&&(T.status="fulfilled",T.value=q)},function(q){T.status==="pending"&&(T.status="rejected",T.reason=q)})),T.status){case"fulfilled":return T.value;case"rejected":throw T.reason}}throw T}function pe(T,q,Y,F,ie){var ge=typeof T;(ge==="undefined"||ge==="boolean")&&(T=null);var de=!1;if(T===null)de=!0;else switch(ge){case"bigint":case"string":case"number":de=!0;break;case"object":switch(T.$$typeof){case e:case t:de=!0;break;case m:return de=T._init,pe(de(T._payload),q,Y,F,ie)}}if(de)return ie=ie(T),de=F===""?"."+te(T,0):F,D(ie)?(Y="",de!=null&&(Y=de.replace(ee,"$&/")+"/"),pe(ie,q,Y,"",function(ne){return ne})):ie!=null&&(W(ie)&&(ie=Z(ie,Y+(ie.key==null||T&&T.key===ie.key?"":(""+ie.key).replace(ee,"$&/")+"/")+de)),q.push(ie)),1;de=0;var et=F===""?".":F+":";if(D(T))for(var _e=0;_e<T.length;_e++)F=T[_e],ge=et+te(F,_e),de+=pe(F,q,Y,ge,ie);else if(_e=x(T),typeof _e=="function")for(T=_e.call(T),_e=0;!(F=T.next()).done;)F=F.value,ge=et+te(F,_e++),de+=pe(F,q,Y,ge,ie);else if(ge==="object"){if(typeof T.then=="function")return pe(be(T),q,Y,F,ie);throw q=String(T),Error("Objects are not valid as a React child (found: "+(q==="[object Object]"?"object with keys {"+Object.keys(T).join(", ")+"}":q)+"). If you meant to render a collection of children, use an array instead.")}return de}function H(T,q,Y){if(T==null)return T;var F=[],ie=0;return pe(T,F,"","",function(ge){return q.call(Y,ge,ie++)}),F}function Q(T){if(T._status===-1){var q=T._result;q=q(),q.then(function(Y){(T._status===0||T._status===-1)&&(T._status=1,T._result=Y)},function(Y){(T._status===0||T._status===-1)&&(T._status=2,T._result=Y)}),T._status===-1&&(T._status=0,T._result=q)}if(T._status===1)return T._result.default;throw T._result}var re=typeof reportError=="function"?reportError:function(T){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof T=="object"&&T!==null&&typeof T.message=="string"?String(T.message):String(T),error:T});if(!window.dispatchEvent(q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",T);return}console.error(T)};function me(){}return je.Children={map:H,forEach:function(T,q,Y){H(T,function(){q.apply(this,arguments)},Y)},count:function(T){var q=0;return H(T,function(){q++}),q},toArray:function(T){return H(T,function(q){return q})||[]},only:function(T){if(!W(T))throw Error("React.Children.only expected to receive a single React element child.");return T}},je.Component=A,je.Fragment=n,je.Profiler=o,je.PureComponent=N,je.StrictMode=a,je.Suspense=p,je.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=M,je.__COMPILER_RUNTIME={__proto__:null,c:function(T){return M.H.useMemoCache(T)}},je.cache=function(T){return function(){return T.apply(null,arguments)}},je.cloneElement=function(T,q,Y){if(T==null)throw Error("The argument must be a React element, but you passed "+T+".");var F=w({},T.props),ie=T.key,ge=void 0;if(q!=null)for(de in q.ref!==void 0&&(ge=void 0),q.key!==void 0&&(ie=""+q.key),q)!R.call(q,de)||de==="key"||de==="__self"||de==="__source"||de==="ref"&&q.ref===void 0||(F[de]=q[de]);var de=arguments.length-2;if(de===1)F.children=Y;else if(1<de){for(var et=Array(de),_e=0;_e<de;_e++)et[_e]=arguments[_e+2];F.children=et}return B(T.type,ie,void 0,void 0,ge,F)},je.createContext=function(T){return T={$$typeof:d,_currentValue:T,_currentValue2:T,_threadCount:0,Provider:null,Consumer:null},T.Provider=T,T.Consumer={$$typeof:s,_context:T},T},je.createElement=function(T,q,Y){var F,ie={},ge=null;if(q!=null)for(F in q.key!==void 0&&(ge=""+q.key),q)R.call(q,F)&&F!=="key"&&F!=="__self"&&F!=="__source"&&(ie[F]=q[F]);var de=arguments.length-2;if(de===1)ie.children=Y;else if(1<de){for(var et=Array(de),_e=0;_e<de;_e++)et[_e]=arguments[_e+2];ie.children=et}if(T&&T.defaultProps)for(F in de=T.defaultProps,de)ie[F]===void 0&&(ie[F]=de[F]);return B(T,ge,void 0,void 0,null,ie)},je.createRef=function(){return{current:null}},je.forwardRef=function(T){return{$$typeof:f,render:T}},je.isValidElement=W,je.lazy=function(T){return{$$typeof:m,_payload:{_status:-1,_result:T},_init:Q}},je.memo=function(T,q){return{$$typeof:h,type:T,compare:q===void 0?null:q}},je.startTransition=function(T){var q=M.T,Y={};M.T=Y;try{var F=T(),ie=M.S;ie!==null&&ie(Y,F),typeof F=="object"&&F!==null&&typeof F.then=="function"&&F.then(me,re)}catch(ge){re(ge)}finally{M.T=q}},je.unstable_useCacheRefresh=function(){return M.H.useCacheRefresh()},je.use=function(T){return M.H.use(T)},je.useActionState=function(T,q,Y){return M.H.useActionState(T,q,Y)},je.useCallback=function(T,q){return M.H.useCallback(T,q)},je.useContext=function(T){return M.H.useContext(T)},je.useDebugValue=function(){},je.useDeferredValue=function(T,q){return M.H.useDeferredValue(T,q)},je.useEffect=function(T,q,Y){var F=M.H;if(typeof Y=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return F.useEffect(T,q)},je.useId=function(){return M.H.useId()},je.useImperativeHandle=function(T,q,Y){return M.H.useImperativeHandle(T,q,Y)},je.useInsertionEffect=function(T,q){return M.H.useInsertionEffect(T,q)},je.useLayoutEffect=function(T,q){return M.H.useLayoutEffect(T,q)},je.useMemo=function(T,q){return M.H.useMemo(T,q)},je.useOptimistic=function(T,q){return M.H.useOptimistic(T,q)},je.useReducer=function(T,q,Y){return M.H.useReducer(T,q,Y)},je.useRef=function(T){return M.H.useRef(T)},je.useState=function(T){return M.H.useState(T)},je.useSyncExternalStore=function(T,q,Y){return M.H.useSyncExternalStore(T,q,Y)},je.useTransition=function(){return M.H.useTransition()},je.version="19.1.0",je}var Vb;function po(){return Vb||(Vb=1,kh.exports=f5()),kh.exports}var S=po(),Nh={exports:{}},Sl={},Eh={exports:{}},Ch={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xb;function h5(){return Xb||(Xb=1,function(e){function t(H,Q){var re=H.length;H.push(Q);e:for(;0<re;){var me=re-1>>>1,T=H[me];if(0<o(T,Q))H[me]=Q,H[re]=T,re=me;else break e}}function n(H){return H.length===0?null:H[0]}function a(H){if(H.length===0)return null;var Q=H[0],re=H.pop();if(re!==Q){H[0]=re;e:for(var me=0,T=H.length,q=T>>>1;me<q;){var Y=2*(me+1)-1,F=H[Y],ie=Y+1,ge=H[ie];if(0>o(F,re))ie<T&&0>o(ge,F)?(H[me]=ge,H[ie]=re,me=ie):(H[me]=F,H[Y]=re,me=Y);else if(ie<T&&0>o(ge,re))H[me]=ge,H[ie]=re,me=ie;else break e}}return Q}function o(H,Q){var re=H.sortIndex-Q.sortIndex;return re!==0?re:H.id-Q.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var s=performance;e.unstable_now=function(){return s.now()}}else{var d=Date,f=d.now();e.unstable_now=function(){return d.now()-f}}var p=[],h=[],m=1,v=null,x=3,b=!1,w=!1,j=!1,A=!1,k=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,C=typeof setImmediate<"u"?setImmediate:null;function D(H){for(var Q=n(h);Q!==null;){if(Q.callback===null)a(h);else if(Q.startTime<=H)a(h),Q.sortIndex=Q.expirationTime,t(p,Q);else break;Q=n(h)}}function M(H){if(j=!1,D(H),!w)if(n(p)!==null)w=!0,R||(R=!0,te());else{var Q=n(h);Q!==null&&pe(M,Q.startTime-H)}}var R=!1,B=-1,Z=5,W=-1;function se(){return A?!0:!(e.unstable_now()-W<Z)}function ee(){if(A=!1,R){var H=e.unstable_now();W=H;var Q=!0;try{e:{w=!1,j&&(j=!1,N(B),B=-1),b=!0;var re=x;try{t:{for(D(H),v=n(p);v!==null&&!(v.expirationTime>H&&se());){var me=v.callback;if(typeof me=="function"){v.callback=null,x=v.priorityLevel;var T=me(v.expirationTime<=H);if(H=e.unstable_now(),typeof T=="function"){v.callback=T,D(H),Q=!0;break t}v===n(p)&&a(p),D(H)}else a(p);v=n(p)}if(v!==null)Q=!0;else{var q=n(h);q!==null&&pe(M,q.startTime-H),Q=!1}}break e}finally{v=null,x=re,b=!1}Q=void 0}}finally{Q?te():R=!1}}}var te;if(typeof C=="function")te=function(){C(ee)};else if(typeof MessageChannel<"u"){var ve=new MessageChannel,be=ve.port2;ve.port1.onmessage=ee,te=function(){be.postMessage(null)}}else te=function(){k(ee,0)};function pe(H,Q){B=k(function(){H(e.unstable_now())},Q)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(H){H.callback=null},e.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Z=0<H?Math.floor(1e3/H):5},e.unstable_getCurrentPriorityLevel=function(){return x},e.unstable_next=function(H){switch(x){case 1:case 2:case 3:var Q=3;break;default:Q=x}var re=x;x=Q;try{return H()}finally{x=re}},e.unstable_requestPaint=function(){A=!0},e.unstable_runWithPriority=function(H,Q){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var re=x;x=H;try{return Q()}finally{x=re}},e.unstable_scheduleCallback=function(H,Q,re){var me=e.unstable_now();switch(typeof re=="object"&&re!==null?(re=re.delay,re=typeof re=="number"&&0<re?me+re:me):re=me,H){case 1:var T=-1;break;case 2:T=250;break;case 5:T=1073741823;break;case 4:T=1e4;break;default:T=5e3}return T=re+T,H={id:m++,callback:Q,priorityLevel:H,startTime:re,expirationTime:T,sortIndex:-1},re>me?(H.sortIndex=re,t(h,H),n(p)===null&&H===n(h)&&(j?(N(B),B=-1):j=!0,pe(M,re-me))):(H.sortIndex=T,t(p,H),w||b||(w=!0,R||(R=!0,te()))),H},e.unstable_shouldYield=se,e.unstable_wrapCallback=function(H){var Q=x;return function(){var re=x;x=Q;try{return H.apply(this,arguments)}finally{x=re}}}}(Ch)),Ch}var Wb;function p5(){return Wb||(Wb=1,Eh.exports=h5()),Eh.exports}var Th={exports:{}},Rt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zb;function m5(){if(Zb)return Rt;Zb=1;var e=po();function t(p){var h="https://react.dev/errors/"+p;if(1<arguments.length){h+="?args[]="+encodeURIComponent(arguments[1]);for(var m=2;m<arguments.length;m++)h+="&args[]="+encodeURIComponent(arguments[m])}return"Minified React error #"+p+"; visit "+h+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(){}var a={d:{f:n,r:function(){throw Error(t(522))},D:n,C:n,L:n,m:n,X:n,S:n,M:n},p:0,findDOMNode:null},o=Symbol.for("react.portal");function s(p,h,m){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:v==null?null:""+v,children:p,containerInfo:h,implementation:m}}var d=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function f(p,h){if(p==="font")return"";if(typeof h=="string")return h==="use-credentials"?h:""}return Rt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,Rt.createPortal=function(p,h){var m=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h||h.nodeType!==1&&h.nodeType!==9&&h.nodeType!==11)throw Error(t(299));return s(p,h,null,m)},Rt.flushSync=function(p){var h=d.T,m=a.p;try{if(d.T=null,a.p=2,p)return p()}finally{d.T=h,a.p=m,a.d.f()}},Rt.preconnect=function(p,h){typeof p=="string"&&(h?(h=h.crossOrigin,h=typeof h=="string"?h==="use-credentials"?h:"":void 0):h=null,a.d.C(p,h))},Rt.prefetchDNS=function(p){typeof p=="string"&&a.d.D(p)},Rt.preinit=function(p,h){if(typeof p=="string"&&h&&typeof h.as=="string"){var m=h.as,v=f(m,h.crossOrigin),x=typeof h.integrity=="string"?h.integrity:void 0,b=typeof h.fetchPriority=="string"?h.fetchPriority:void 0;m==="style"?a.d.S(p,typeof h.precedence=="string"?h.precedence:void 0,{crossOrigin:v,integrity:x,fetchPriority:b}):m==="script"&&a.d.X(p,{crossOrigin:v,integrity:x,fetchPriority:b,nonce:typeof h.nonce=="string"?h.nonce:void 0})}},Rt.preinitModule=function(p,h){if(typeof p=="string")if(typeof h=="object"&&h!==null){if(h.as==null||h.as==="script"){var m=f(h.as,h.crossOrigin);a.d.M(p,{crossOrigin:m,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0})}}else h==null&&a.d.M(p)},Rt.preload=function(p,h){if(typeof p=="string"&&typeof h=="object"&&h!==null&&typeof h.as=="string"){var m=h.as,v=f(m,h.crossOrigin);a.d.L(p,m,{crossOrigin:v,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,type:typeof h.type=="string"?h.type:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0,referrerPolicy:typeof h.referrerPolicy=="string"?h.referrerPolicy:void 0,imageSrcSet:typeof h.imageSrcSet=="string"?h.imageSrcSet:void 0,imageSizes:typeof h.imageSizes=="string"?h.imageSizes:void 0,media:typeof h.media=="string"?h.media:void 0})}},Rt.preloadModule=function(p,h){if(typeof p=="string")if(h){var m=f(h.as,h.crossOrigin);a.d.m(p,{as:typeof h.as=="string"&&h.as!=="script"?h.as:void 0,crossOrigin:m,integrity:typeof h.integrity=="string"?h.integrity:void 0})}else a.d.m(p)},Rt.requestFormReset=function(p){a.d.r(p)},Rt.unstable_batchedUpdates=function(p,h){return p(h)},Rt.useFormState=function(p,h,m){return d.H.useFormState(p,h,m)},Rt.useFormStatus=function(){return d.H.useHostTransitionStatus()},Rt.version="19.1.0",Rt}var Fb;function oS(){if(Fb)return Th.exports;Fb=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(t){console.error(t)}}return e(),Th.exports=m5(),Th.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qb;function g5(){if(Qb)return Sl;Qb=1;var e=p5(),t=po(),n=oS();function a(r){var i="https://react.dev/errors/"+r;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)i+="&args[]="+encodeURIComponent(arguments[l])}return"Minified React error #"+r+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(r){return!(!r||r.nodeType!==1&&r.nodeType!==9&&r.nodeType!==11)}function s(r){var i=r,l=r;if(r.alternate)for(;i.return;)i=i.return;else{r=i;do i=r,(i.flags&4098)!==0&&(l=i.return),r=i.return;while(r)}return i.tag===3?l:null}function d(r){if(r.tag===13){var i=r.memoizedState;if(i===null&&(r=r.alternate,r!==null&&(i=r.memoizedState)),i!==null)return i.dehydrated}return null}function f(r){if(s(r)!==r)throw Error(a(188))}function p(r){var i=r.alternate;if(!i){if(i=s(r),i===null)throw Error(a(188));return i!==r?null:r}for(var l=r,u=i;;){var g=l.return;if(g===null)break;var y=g.alternate;if(y===null){if(u=g.return,u!==null){l=u;continue}break}if(g.child===y.child){for(y=g.child;y;){if(y===l)return f(g),r;if(y===u)return f(g),i;y=y.sibling}throw Error(a(188))}if(l.return!==u.return)l=g,u=y;else{for(var O=!1,E=g.child;E;){if(E===l){O=!0,l=g,u=y;break}if(E===u){O=!0,u=g,l=y;break}E=E.sibling}if(!O){for(E=y.child;E;){if(E===l){O=!0,l=y,u=g;break}if(E===u){O=!0,u=y,l=g;break}E=E.sibling}if(!O)throw Error(a(189))}}if(l.alternate!==u)throw Error(a(190))}if(l.tag!==3)throw Error(a(188));return l.stateNode.current===l?r:i}function h(r){var i=r.tag;if(i===5||i===26||i===27||i===6)return r;for(r=r.child;r!==null;){if(i=h(r),i!==null)return i;r=r.sibling}return null}var m=Object.assign,v=Symbol.for("react.element"),x=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),w=Symbol.for("react.fragment"),j=Symbol.for("react.strict_mode"),A=Symbol.for("react.profiler"),k=Symbol.for("react.provider"),N=Symbol.for("react.consumer"),C=Symbol.for("react.context"),D=Symbol.for("react.forward_ref"),M=Symbol.for("react.suspense"),R=Symbol.for("react.suspense_list"),B=Symbol.for("react.memo"),Z=Symbol.for("react.lazy"),W=Symbol.for("react.activity"),se=Symbol.for("react.memo_cache_sentinel"),ee=Symbol.iterator;function te(r){return r===null||typeof r!="object"?null:(r=ee&&r[ee]||r["@@iterator"],typeof r=="function"?r:null)}var ve=Symbol.for("react.client.reference");function be(r){if(r==null)return null;if(typeof r=="function")return r.$$typeof===ve?null:r.displayName||r.name||null;if(typeof r=="string")return r;switch(r){case w:return"Fragment";case A:return"Profiler";case j:return"StrictMode";case M:return"Suspense";case R:return"SuspenseList";case W:return"Activity"}if(typeof r=="object")switch(r.$$typeof){case b:return"Portal";case C:return(r.displayName||"Context")+".Provider";case N:return(r._context.displayName||"Context")+".Consumer";case D:var i=r.render;return r=r.displayName,r||(r=i.displayName||i.name||"",r=r!==""?"ForwardRef("+r+")":"ForwardRef"),r;case B:return i=r.displayName||null,i!==null?i:be(r.type)||"Memo";case Z:i=r._payload,r=r._init;try{return be(r(i))}catch{}}return null}var pe=Array.isArray,H=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,re={pending:!1,data:null,method:null,action:null},me=[],T=-1;function q(r){return{current:r}}function Y(r){0>T||(r.current=me[T],me[T]=null,T--)}function F(r,i){T++,me[T]=r.current,r.current=i}var ie=q(null),ge=q(null),de=q(null),et=q(null);function _e(r,i){switch(F(de,i),F(ge,r),F(ie,null),i.nodeType){case 9:case 11:r=(r=i.documentElement)&&(r=r.namespaceURI)?yb(r):0;break;default:if(r=i.tagName,i=i.namespaceURI)i=yb(i),r=xb(i,r);else switch(r){case"svg":r=1;break;case"math":r=2;break;default:r=0}}Y(ie),F(ie,r)}function ne(){Y(ie),Y(ge),Y(de)}function xe(r){r.memoizedState!==null&&F(et,r);var i=ie.current,l=xb(i,r.type);i!==l&&(F(ge,r),F(ie,l))}function we(r){ge.current===r&&(Y(ie),Y(ge)),et.current===r&&(Y(et),vl._currentValue=re)}var J=Object.prototype.hasOwnProperty,at=e.unstable_scheduleCallback,Ee=e.unstable_cancelCallback,Ot=e.unstable_shouldYield,mt=e.unstable_requestPaint,it=e.unstable_now,ci=e.unstable_getCurrentPriorityLevel,fs=e.unstable_ImmediatePriority,Ao=e.unstable_UserBlockingPriority,hs=e.unstable_NormalPriority,HN=e.unstable_LowPriority,ev=e.unstable_IdlePriority,YN=e.log,KN=e.unstable_setDisableYieldValue,Oo=null,Ft=null;function Ur(r){if(typeof YN=="function"&&KN(r),Ft&&typeof Ft.setStrictMode=="function")try{Ft.setStrictMode(Oo,r)}catch{}}var Qt=Math.clz32?Math.clz32:XN,GN=Math.log,VN=Math.LN2;function XN(r){return r>>>=0,r===0?32:31-(GN(r)/VN|0)|0}var ps=256,ms=4194304;function ja(r){var i=r&42;if(i!==0)return i;switch(r&-r){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return r&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return r}}function gs(r,i,l){var u=r.pendingLanes;if(u===0)return 0;var g=0,y=r.suspendedLanes,O=r.pingedLanes;r=r.warmLanes;var E=u&134217727;return E!==0?(u=E&~y,u!==0?g=ja(u):(O&=E,O!==0?g=ja(O):l||(l=E&~r,l!==0&&(g=ja(l))))):(E=u&~y,E!==0?g=ja(E):O!==0?g=ja(O):l||(l=u&~r,l!==0&&(g=ja(l)))),g===0?0:i!==0&&i!==g&&(i&y)===0&&(y=g&-g,l=i&-i,y>=l||y===32&&(l&4194048)!==0)?i:g}function ko(r,i){return(r.pendingLanes&~(r.suspendedLanes&~r.pingedLanes)&i)===0}function WN(r,i){switch(r){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function tv(){var r=ps;return ps<<=1,(ps&4194048)===0&&(ps=256),r}function nv(){var r=ms;return ms<<=1,(ms&62914560)===0&&(ms=4194304),r}function fd(r){for(var i=[],l=0;31>l;l++)i.push(r);return i}function No(r,i){r.pendingLanes|=i,i!==268435456&&(r.suspendedLanes=0,r.pingedLanes=0,r.warmLanes=0)}function ZN(r,i,l,u,g,y){var O=r.pendingLanes;r.pendingLanes=l,r.suspendedLanes=0,r.pingedLanes=0,r.warmLanes=0,r.expiredLanes&=l,r.entangledLanes&=l,r.errorRecoveryDisabledLanes&=l,r.shellSuspendCounter=0;var E=r.entanglements,_=r.expirationTimes,U=r.hiddenUpdates;for(l=O&~l;0<l;){var G=31-Qt(l),X=1<<G;E[G]=0,_[G]=-1;var $=U[G];if($!==null)for(U[G]=null,G=0;G<$.length;G++){var I=$[G];I!==null&&(I.lane&=-536870913)}l&=~X}u!==0&&rv(r,u,0),y!==0&&g===0&&r.tag!==0&&(r.suspendedLanes|=y&~(O&~i))}function rv(r,i,l){r.pendingLanes|=i,r.suspendedLanes&=~i;var u=31-Qt(i);r.entangledLanes|=i,r.entanglements[u]=r.entanglements[u]|1073741824|l&4194090}function av(r,i){var l=r.entangledLanes|=i;for(r=r.entanglements;l;){var u=31-Qt(l),g=1<<u;g&i|r[u]&i&&(r[u]|=i),l&=~g}}function hd(r){switch(r){case 2:r=1;break;case 8:r=4;break;case 32:r=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:r=128;break;case 268435456:r=134217728;break;default:r=0}return r}function pd(r){return r&=-r,2<r?8<r?(r&134217727)!==0?32:268435456:8:2}function iv(){var r=Q.p;return r!==0?r:(r=window.event,r===void 0?32:Lb(r.type))}function FN(r,i){var l=Q.p;try{return Q.p=r,i()}finally{Q.p=l}}var qr=Math.random().toString(36).slice(2),Dt="__reactFiber$"+qr,$t="__reactProps$"+qr,ui="__reactContainer$"+qr,md="__reactEvents$"+qr,QN="__reactListeners$"+qr,JN="__reactHandles$"+qr,ov="__reactResources$"+qr,Eo="__reactMarker$"+qr;function gd(r){delete r[Dt],delete r[$t],delete r[md],delete r[QN],delete r[JN]}function di(r){var i=r[Dt];if(i)return i;for(var l=r.parentNode;l;){if(i=l[ui]||l[Dt]){if(l=i.alternate,i.child!==null||l!==null&&l.child!==null)for(r=Sb(r);r!==null;){if(l=r[Dt])return l;r=Sb(r)}return i}r=l,l=r.parentNode}return null}function fi(r){if(r=r[Dt]||r[ui]){var i=r.tag;if(i===5||i===6||i===13||i===26||i===27||i===3)return r}return null}function Co(r){var i=r.tag;if(i===5||i===26||i===27||i===6)return r.stateNode;throw Error(a(33))}function hi(r){var i=r[ov];return i||(i=r[ov]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function gt(r){r[Eo]=!0}var lv=new Set,sv={};function wa(r,i){pi(r,i),pi(r+"Capture",i)}function pi(r,i){for(sv[r]=i,r=0;r<i.length;r++)lv.add(i[r])}var eE=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),cv={},uv={};function tE(r){return J.call(uv,r)?!0:J.call(cv,r)?!1:eE.test(r)?uv[r]=!0:(cv[r]=!0,!1)}function vs(r,i,l){if(tE(i))if(l===null)r.removeAttribute(i);else{switch(typeof l){case"undefined":case"function":case"symbol":r.removeAttribute(i);return;case"boolean":var u=i.toLowerCase().slice(0,5);if(u!=="data-"&&u!=="aria-"){r.removeAttribute(i);return}}r.setAttribute(i,""+l)}}function ys(r,i,l){if(l===null)r.removeAttribute(i);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":r.removeAttribute(i);return}r.setAttribute(i,""+l)}}function ir(r,i,l,u){if(u===null)r.removeAttribute(l);else{switch(typeof u){case"undefined":case"function":case"symbol":case"boolean":r.removeAttribute(l);return}r.setAttributeNS(i,l,""+u)}}var vd,dv;function mi(r){if(vd===void 0)try{throw Error()}catch(l){var i=l.stack.trim().match(/\n( *(at )?)/);vd=i&&i[1]||"",dv=-1<l.stack.indexOf(`
    at`)?" (<anonymous>)":-1<l.stack.indexOf("@")?"@unknown:0:0":""}return`
`+vd+r+dv}var yd=!1;function xd(r,i){if(!r||yd)return"";yd=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var u={DetermineComponentFrameRoot:function(){try{if(i){var X=function(){throw Error()};if(Object.defineProperty(X.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(X,[])}catch(I){var $=I}Reflect.construct(r,[],X)}else{try{X.call()}catch(I){$=I}r.call(X.prototype)}}else{try{throw Error()}catch(I){$=I}(X=r())&&typeof X.catch=="function"&&X.catch(function(){})}}catch(I){if(I&&$&&typeof I.stack=="string")return[I.stack,$.stack]}return[null,null]}};u.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var g=Object.getOwnPropertyDescriptor(u.DetermineComponentFrameRoot,"name");g&&g.configurable&&Object.defineProperty(u.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var y=u.DetermineComponentFrameRoot(),O=y[0],E=y[1];if(O&&E){var _=O.split(`
`),U=E.split(`
`);for(g=u=0;u<_.length&&!_[u].includes("DetermineComponentFrameRoot");)u++;for(;g<U.length&&!U[g].includes("DetermineComponentFrameRoot");)g++;if(u===_.length||g===U.length)for(u=_.length-1,g=U.length-1;1<=u&&0<=g&&_[u]!==U[g];)g--;for(;1<=u&&0<=g;u--,g--)if(_[u]!==U[g]){if(u!==1||g!==1)do if(u--,g--,0>g||_[u]!==U[g]){var G=`
`+_[u].replace(" at new "," at ");return r.displayName&&G.includes("<anonymous>")&&(G=G.replace("<anonymous>",r.displayName)),G}while(1<=u&&0<=g);break}}}finally{yd=!1,Error.prepareStackTrace=l}return(l=r?r.displayName||r.name:"")?mi(l):""}function nE(r){switch(r.tag){case 26:case 27:case 5:return mi(r.type);case 16:return mi("Lazy");case 13:return mi("Suspense");case 19:return mi("SuspenseList");case 0:case 15:return xd(r.type,!1);case 11:return xd(r.type.render,!1);case 1:return xd(r.type,!0);case 31:return mi("Activity");default:return""}}function fv(r){try{var i="";do i+=nE(r),r=r.return;while(r);return i}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}function yn(r){switch(typeof r){case"bigint":case"boolean":case"number":case"string":case"undefined":return r;case"object":return r;default:return""}}function hv(r){var i=r.type;return(r=r.nodeName)&&r.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function rE(r){var i=hv(r)?"checked":"value",l=Object.getOwnPropertyDescriptor(r.constructor.prototype,i),u=""+r[i];if(!r.hasOwnProperty(i)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var g=l.get,y=l.set;return Object.defineProperty(r,i,{configurable:!0,get:function(){return g.call(this)},set:function(O){u=""+O,y.call(this,O)}}),Object.defineProperty(r,i,{enumerable:l.enumerable}),{getValue:function(){return u},setValue:function(O){u=""+O},stopTracking:function(){r._valueTracker=null,delete r[i]}}}}function xs(r){r._valueTracker||(r._valueTracker=rE(r))}function pv(r){if(!r)return!1;var i=r._valueTracker;if(!i)return!0;var l=i.getValue(),u="";return r&&(u=hv(r)?r.checked?"true":"false":r.value),r=u,r!==l?(i.setValue(r),!0):!1}function bs(r){if(r=r||(typeof document<"u"?document:void 0),typeof r>"u")return null;try{return r.activeElement||r.body}catch{return r.body}}var aE=/[\n"\\]/g;function xn(r){return r.replace(aE,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function bd(r,i,l,u,g,y,O,E){r.name="",O!=null&&typeof O!="function"&&typeof O!="symbol"&&typeof O!="boolean"?r.type=O:r.removeAttribute("type"),i!=null?O==="number"?(i===0&&r.value===""||r.value!=i)&&(r.value=""+yn(i)):r.value!==""+yn(i)&&(r.value=""+yn(i)):O!=="submit"&&O!=="reset"||r.removeAttribute("value"),i!=null?jd(r,O,yn(i)):l!=null?jd(r,O,yn(l)):u!=null&&r.removeAttribute("value"),g==null&&y!=null&&(r.defaultChecked=!!y),g!=null&&(r.checked=g&&typeof g!="function"&&typeof g!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?r.name=""+yn(E):r.removeAttribute("name")}function mv(r,i,l,u,g,y,O,E){if(y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(r.type=y),i!=null||l!=null){if(!(y!=="submit"&&y!=="reset"||i!=null))return;l=l!=null?""+yn(l):"",i=i!=null?""+yn(i):l,E||i===r.value||(r.value=i),r.defaultValue=i}u=u??g,u=typeof u!="function"&&typeof u!="symbol"&&!!u,r.checked=E?r.checked:!!u,r.defaultChecked=!!u,O!=null&&typeof O!="function"&&typeof O!="symbol"&&typeof O!="boolean"&&(r.name=O)}function jd(r,i,l){i==="number"&&bs(r.ownerDocument)===r||r.defaultValue===""+l||(r.defaultValue=""+l)}function gi(r,i,l,u){if(r=r.options,i){i={};for(var g=0;g<l.length;g++)i["$"+l[g]]=!0;for(l=0;l<r.length;l++)g=i.hasOwnProperty("$"+r[l].value),r[l].selected!==g&&(r[l].selected=g),g&&u&&(r[l].defaultSelected=!0)}else{for(l=""+yn(l),i=null,g=0;g<r.length;g++){if(r[g].value===l){r[g].selected=!0,u&&(r[g].defaultSelected=!0);return}i!==null||r[g].disabled||(i=r[g])}i!==null&&(i.selected=!0)}}function gv(r,i,l){if(i!=null&&(i=""+yn(i),i!==r.value&&(r.value=i),l==null)){r.defaultValue!==i&&(r.defaultValue=i);return}r.defaultValue=l!=null?""+yn(l):""}function vv(r,i,l,u){if(i==null){if(u!=null){if(l!=null)throw Error(a(92));if(pe(u)){if(1<u.length)throw Error(a(93));u=u[0]}l=u}l==null&&(l=""),i=l}l=yn(i),r.defaultValue=l,u=r.textContent,u===l&&u!==""&&u!==null&&(r.value=u)}function vi(r,i){if(i){var l=r.firstChild;if(l&&l===r.lastChild&&l.nodeType===3){l.nodeValue=i;return}}r.textContent=i}var iE=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function yv(r,i,l){var u=i.indexOf("--")===0;l==null||typeof l=="boolean"||l===""?u?r.setProperty(i,""):i==="float"?r.cssFloat="":r[i]="":u?r.setProperty(i,l):typeof l!="number"||l===0||iE.has(i)?i==="float"?r.cssFloat=l:r[i]=(""+l).trim():r[i]=l+"px"}function xv(r,i,l){if(i!=null&&typeof i!="object")throw Error(a(62));if(r=r.style,l!=null){for(var u in l)!l.hasOwnProperty(u)||i!=null&&i.hasOwnProperty(u)||(u.indexOf("--")===0?r.setProperty(u,""):u==="float"?r.cssFloat="":r[u]="");for(var g in i)u=i[g],i.hasOwnProperty(g)&&l[g]!==u&&yv(r,g,u)}else for(var y in i)i.hasOwnProperty(y)&&yv(r,y,i[y])}function wd(r){if(r.indexOf("-")===-1)return!1;switch(r){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var oE=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),lE=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function js(r){return lE.test(""+r)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":r}var Sd=null;function Ad(r){return r=r.target||r.srcElement||window,r.correspondingUseElement&&(r=r.correspondingUseElement),r.nodeType===3?r.parentNode:r}var yi=null,xi=null;function bv(r){var i=fi(r);if(i&&(r=i.stateNode)){var l=r[$t]||null;e:switch(r=i.stateNode,i.type){case"input":if(bd(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name),i=l.name,l.type==="radio"&&i!=null){for(l=r;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll('input[name="'+xn(""+i)+'"][type="radio"]'),i=0;i<l.length;i++){var u=l[i];if(u!==r&&u.form===r.form){var g=u[$t]||null;if(!g)throw Error(a(90));bd(u,g.value,g.defaultValue,g.defaultValue,g.checked,g.defaultChecked,g.type,g.name)}}for(i=0;i<l.length;i++)u=l[i],u.form===r.form&&pv(u)}break e;case"textarea":gv(r,l.value,l.defaultValue);break e;case"select":i=l.value,i!=null&&gi(r,!!l.multiple,i,!1)}}}var Od=!1;function jv(r,i,l){if(Od)return r(i,l);Od=!0;try{var u=r(i);return u}finally{if(Od=!1,(yi!==null||xi!==null)&&(oc(),yi&&(i=yi,r=xi,xi=yi=null,bv(i),r)))for(i=0;i<r.length;i++)bv(r[i])}}function To(r,i){var l=r.stateNode;if(l===null)return null;var u=l[$t]||null;if(u===null)return null;l=u[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(r=r.type,u=!(r==="button"||r==="input"||r==="select"||r==="textarea")),r=!u;break e;default:r=!1}if(r)return null;if(l&&typeof l!="function")throw Error(a(231,i,typeof l));return l}var or=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),kd=!1;if(or)try{var Mo={};Object.defineProperty(Mo,"passive",{get:function(){kd=!0}}),window.addEventListener("test",Mo,Mo),window.removeEventListener("test",Mo,Mo)}catch{kd=!1}var $r=null,Nd=null,ws=null;function wv(){if(ws)return ws;var r,i=Nd,l=i.length,u,g="value"in $r?$r.value:$r.textContent,y=g.length;for(r=0;r<l&&i[r]===g[r];r++);var O=l-r;for(u=1;u<=O&&i[l-u]===g[y-u];u++);return ws=g.slice(r,1<u?1-u:void 0)}function Ss(r){var i=r.keyCode;return"charCode"in r?(r=r.charCode,r===0&&i===13&&(r=13)):r=i,r===10&&(r=13),32<=r||r===13?r:0}function As(){return!0}function Sv(){return!1}function It(r){function i(l,u,g,y,O){this._reactName=l,this._targetInst=g,this.type=u,this.nativeEvent=y,this.target=O,this.currentTarget=null;for(var E in r)r.hasOwnProperty(E)&&(l=r[E],this[E]=l?l(y):y[E]);return this.isDefaultPrevented=(y.defaultPrevented!=null?y.defaultPrevented:y.returnValue===!1)?As:Sv,this.isPropagationStopped=Sv,this}return m(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=As)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=As)},persist:function(){},isPersistent:As}),i}var Sa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(r){return r.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Os=It(Sa),_o=m({},Sa,{view:0,detail:0}),sE=It(_o),Ed,Cd,Do,ks=m({},_o,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Md,button:0,buttons:0,relatedTarget:function(r){return r.relatedTarget===void 0?r.fromElement===r.srcElement?r.toElement:r.fromElement:r.relatedTarget},movementX:function(r){return"movementX"in r?r.movementX:(r!==Do&&(Do&&r.type==="mousemove"?(Ed=r.screenX-Do.screenX,Cd=r.screenY-Do.screenY):Cd=Ed=0,Do=r),Ed)},movementY:function(r){return"movementY"in r?r.movementY:Cd}}),Av=It(ks),cE=m({},ks,{dataTransfer:0}),uE=It(cE),dE=m({},_o,{relatedTarget:0}),Td=It(dE),fE=m({},Sa,{animationName:0,elapsedTime:0,pseudoElement:0}),hE=It(fE),pE=m({},Sa,{clipboardData:function(r){return"clipboardData"in r?r.clipboardData:window.clipboardData}}),mE=It(pE),gE=m({},Sa,{data:0}),Ov=It(gE),vE={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},yE={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},xE={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function bE(r){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(r):(r=xE[r])?!!i[r]:!1}function Md(){return bE}var jE=m({},_o,{key:function(r){if(r.key){var i=vE[r.key]||r.key;if(i!=="Unidentified")return i}return r.type==="keypress"?(r=Ss(r),r===13?"Enter":String.fromCharCode(r)):r.type==="keydown"||r.type==="keyup"?yE[r.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Md,charCode:function(r){return r.type==="keypress"?Ss(r):0},keyCode:function(r){return r.type==="keydown"||r.type==="keyup"?r.keyCode:0},which:function(r){return r.type==="keypress"?Ss(r):r.type==="keydown"||r.type==="keyup"?r.keyCode:0}}),wE=It(jE),SE=m({},ks,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),kv=It(SE),AE=m({},_o,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Md}),OE=It(AE),kE=m({},Sa,{propertyName:0,elapsedTime:0,pseudoElement:0}),NE=It(kE),EE=m({},ks,{deltaX:function(r){return"deltaX"in r?r.deltaX:"wheelDeltaX"in r?-r.wheelDeltaX:0},deltaY:function(r){return"deltaY"in r?r.deltaY:"wheelDeltaY"in r?-r.wheelDeltaY:"wheelDelta"in r?-r.wheelDelta:0},deltaZ:0,deltaMode:0}),CE=It(EE),TE=m({},Sa,{newState:0,oldState:0}),ME=It(TE),_E=[9,13,27,32],_d=or&&"CompositionEvent"in window,Po=null;or&&"documentMode"in document&&(Po=document.documentMode);var DE=or&&"TextEvent"in window&&!Po,Nv=or&&(!_d||Po&&8<Po&&11>=Po),Ev=" ",Cv=!1;function Tv(r,i){switch(r){case"keyup":return _E.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Mv(r){return r=r.detail,typeof r=="object"&&"data"in r?r.data:null}var bi=!1;function PE(r,i){switch(r){case"compositionend":return Mv(i);case"keypress":return i.which!==32?null:(Cv=!0,Ev);case"textInput":return r=i.data,r===Ev&&Cv?null:r;default:return null}}function RE(r,i){if(bi)return r==="compositionend"||!_d&&Tv(r,i)?(r=wv(),ws=Nd=$r=null,bi=!1,r):null;switch(r){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Nv&&i.locale!=="ko"?null:i.data;default:return null}}var zE={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function _v(r){var i=r&&r.nodeName&&r.nodeName.toLowerCase();return i==="input"?!!zE[r.type]:i==="textarea"}function Dv(r,i,l,u){yi?xi?xi.push(u):xi=[u]:yi=u,i=fc(i,"onChange"),0<i.length&&(l=new Os("onChange","change",null,l,u),r.push({event:l,listeners:i}))}var Ro=null,zo=null;function BE(r){hb(r,0)}function Ns(r){var i=Co(r);if(pv(i))return r}function Pv(r,i){if(r==="change")return i}var Rv=!1;if(or){var Dd;if(or){var Pd="oninput"in document;if(!Pd){var zv=document.createElement("div");zv.setAttribute("oninput","return;"),Pd=typeof zv.oninput=="function"}Dd=Pd}else Dd=!1;Rv=Dd&&(!document.documentMode||9<document.documentMode)}function Bv(){Ro&&(Ro.detachEvent("onpropertychange",Lv),zo=Ro=null)}function Lv(r){if(r.propertyName==="value"&&Ns(zo)){var i=[];Dv(i,zo,r,Ad(r)),jv(BE,i)}}function LE(r,i,l){r==="focusin"?(Bv(),Ro=i,zo=l,Ro.attachEvent("onpropertychange",Lv)):r==="focusout"&&Bv()}function UE(r){if(r==="selectionchange"||r==="keyup"||r==="keydown")return Ns(zo)}function qE(r,i){if(r==="click")return Ns(i)}function $E(r,i){if(r==="input"||r==="change")return Ns(i)}function IE(r,i){return r===i&&(r!==0||1/r===1/i)||r!==r&&i!==i}var Jt=typeof Object.is=="function"?Object.is:IE;function Bo(r,i){if(Jt(r,i))return!0;if(typeof r!="object"||r===null||typeof i!="object"||i===null)return!1;var l=Object.keys(r),u=Object.keys(i);if(l.length!==u.length)return!1;for(u=0;u<l.length;u++){var g=l[u];if(!J.call(i,g)||!Jt(r[g],i[g]))return!1}return!0}function Uv(r){for(;r&&r.firstChild;)r=r.firstChild;return r}function qv(r,i){var l=Uv(r);r=0;for(var u;l;){if(l.nodeType===3){if(u=r+l.textContent.length,r<=i&&u>=i)return{node:l,offset:i-r};r=u}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=Uv(l)}}function $v(r,i){return r&&i?r===i?!0:r&&r.nodeType===3?!1:i&&i.nodeType===3?$v(r,i.parentNode):"contains"in r?r.contains(i):r.compareDocumentPosition?!!(r.compareDocumentPosition(i)&16):!1:!1}function Iv(r){r=r!=null&&r.ownerDocument!=null&&r.ownerDocument.defaultView!=null?r.ownerDocument.defaultView:window;for(var i=bs(r.document);i instanceof r.HTMLIFrameElement;){try{var l=typeof i.contentWindow.location.href=="string"}catch{l=!1}if(l)r=i.contentWindow;else break;i=bs(r.document)}return i}function Rd(r){var i=r&&r.nodeName&&r.nodeName.toLowerCase();return i&&(i==="input"&&(r.type==="text"||r.type==="search"||r.type==="tel"||r.type==="url"||r.type==="password")||i==="textarea"||r.contentEditable==="true")}var HE=or&&"documentMode"in document&&11>=document.documentMode,ji=null,zd=null,Lo=null,Bd=!1;function Hv(r,i,l){var u=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;Bd||ji==null||ji!==bs(u)||(u=ji,"selectionStart"in u&&Rd(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),Lo&&Bo(Lo,u)||(Lo=u,u=fc(zd,"onSelect"),0<u.length&&(i=new Os("onSelect","select",null,i,l),r.push({event:i,listeners:u}),i.target=ji)))}function Aa(r,i){var l={};return l[r.toLowerCase()]=i.toLowerCase(),l["Webkit"+r]="webkit"+i,l["Moz"+r]="moz"+i,l}var wi={animationend:Aa("Animation","AnimationEnd"),animationiteration:Aa("Animation","AnimationIteration"),animationstart:Aa("Animation","AnimationStart"),transitionrun:Aa("Transition","TransitionRun"),transitionstart:Aa("Transition","TransitionStart"),transitioncancel:Aa("Transition","TransitionCancel"),transitionend:Aa("Transition","TransitionEnd")},Ld={},Yv={};or&&(Yv=document.createElement("div").style,"AnimationEvent"in window||(delete wi.animationend.animation,delete wi.animationiteration.animation,delete wi.animationstart.animation),"TransitionEvent"in window||delete wi.transitionend.transition);function Oa(r){if(Ld[r])return Ld[r];if(!wi[r])return r;var i=wi[r],l;for(l in i)if(i.hasOwnProperty(l)&&l in Yv)return Ld[r]=i[l];return r}var Kv=Oa("animationend"),Gv=Oa("animationiteration"),Vv=Oa("animationstart"),YE=Oa("transitionrun"),KE=Oa("transitionstart"),GE=Oa("transitioncancel"),Xv=Oa("transitionend"),Wv=new Map,Ud="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ud.push("scrollEnd");function Bn(r,i){Wv.set(r,i),wa(i,[r])}var Zv=new WeakMap;function bn(r,i){if(typeof r=="object"&&r!==null){var l=Zv.get(r);return l!==void 0?l:(i={value:r,source:i,stack:fv(i)},Zv.set(r,i),i)}return{value:r,source:i,stack:fv(i)}}var jn=[],Si=0,qd=0;function Es(){for(var r=Si,i=qd=Si=0;i<r;){var l=jn[i];jn[i++]=null;var u=jn[i];jn[i++]=null;var g=jn[i];jn[i++]=null;var y=jn[i];if(jn[i++]=null,u!==null&&g!==null){var O=u.pending;O===null?g.next=g:(g.next=O.next,O.next=g),u.pending=g}y!==0&&Fv(l,g,y)}}function Cs(r,i,l,u){jn[Si++]=r,jn[Si++]=i,jn[Si++]=l,jn[Si++]=u,qd|=u,r.lanes|=u,r=r.alternate,r!==null&&(r.lanes|=u)}function $d(r,i,l,u){return Cs(r,i,l,u),Ts(r)}function Ai(r,i){return Cs(r,null,null,i),Ts(r)}function Fv(r,i,l){r.lanes|=l;var u=r.alternate;u!==null&&(u.lanes|=l);for(var g=!1,y=r.return;y!==null;)y.childLanes|=l,u=y.alternate,u!==null&&(u.childLanes|=l),y.tag===22&&(r=y.stateNode,r===null||r._visibility&1||(g=!0)),r=y,y=y.return;return r.tag===3?(y=r.stateNode,g&&i!==null&&(g=31-Qt(l),r=y.hiddenUpdates,u=r[g],u===null?r[g]=[i]:u.push(i),i.lane=l|536870912),y):null}function Ts(r){if(50<cl)throw cl=0,Xf=null,Error(a(185));for(var i=r.return;i!==null;)r=i,i=r.return;return r.tag===3?r.stateNode:null}var Oi={};function VE(r,i,l,u){this.tag=r,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function en(r,i,l,u){return new VE(r,i,l,u)}function Id(r){return r=r.prototype,!(!r||!r.isReactComponent)}function lr(r,i){var l=r.alternate;return l===null?(l=en(r.tag,i,r.key,r.mode),l.elementType=r.elementType,l.type=r.type,l.stateNode=r.stateNode,l.alternate=r,r.alternate=l):(l.pendingProps=i,l.type=r.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=r.flags&65011712,l.childLanes=r.childLanes,l.lanes=r.lanes,l.child=r.child,l.memoizedProps=r.memoizedProps,l.memoizedState=r.memoizedState,l.updateQueue=r.updateQueue,i=r.dependencies,l.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},l.sibling=r.sibling,l.index=r.index,l.ref=r.ref,l.refCleanup=r.refCleanup,l}function Qv(r,i){r.flags&=65011714;var l=r.alternate;return l===null?(r.childLanes=0,r.lanes=i,r.child=null,r.subtreeFlags=0,r.memoizedProps=null,r.memoizedState=null,r.updateQueue=null,r.dependencies=null,r.stateNode=null):(r.childLanes=l.childLanes,r.lanes=l.lanes,r.child=l.child,r.subtreeFlags=0,r.deletions=null,r.memoizedProps=l.memoizedProps,r.memoizedState=l.memoizedState,r.updateQueue=l.updateQueue,r.type=l.type,i=l.dependencies,r.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),r}function Ms(r,i,l,u,g,y){var O=0;if(u=r,typeof r=="function")Id(r)&&(O=1);else if(typeof r=="string")O=WC(r,l,ie.current)?26:r==="html"||r==="head"||r==="body"?27:5;else e:switch(r){case W:return r=en(31,l,i,g),r.elementType=W,r.lanes=y,r;case w:return ka(l.children,g,y,i);case j:O=8,g|=24;break;case A:return r=en(12,l,i,g|2),r.elementType=A,r.lanes=y,r;case M:return r=en(13,l,i,g),r.elementType=M,r.lanes=y,r;case R:return r=en(19,l,i,g),r.elementType=R,r.lanes=y,r;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case k:case C:O=10;break e;case N:O=9;break e;case D:O=11;break e;case B:O=14;break e;case Z:O=16,u=null;break e}O=29,l=Error(a(130,r===null?"null":typeof r,"")),u=null}return i=en(O,l,i,g),i.elementType=r,i.type=u,i.lanes=y,i}function ka(r,i,l,u){return r=en(7,r,u,i),r.lanes=l,r}function Hd(r,i,l){return r=en(6,r,null,i),r.lanes=l,r}function Yd(r,i,l){return i=en(4,r.children!==null?r.children:[],r.key,i),i.lanes=l,i.stateNode={containerInfo:r.containerInfo,pendingChildren:null,implementation:r.implementation},i}var ki=[],Ni=0,_s=null,Ds=0,wn=[],Sn=0,Na=null,sr=1,cr="";function Ea(r,i){ki[Ni++]=Ds,ki[Ni++]=_s,_s=r,Ds=i}function Jv(r,i,l){wn[Sn++]=sr,wn[Sn++]=cr,wn[Sn++]=Na,Na=r;var u=sr;r=cr;var g=32-Qt(u)-1;u&=~(1<<g),l+=1;var y=32-Qt(i)+g;if(30<y){var O=g-g%5;y=(u&(1<<O)-1).toString(32),u>>=O,g-=O,sr=1<<32-Qt(i)+g|l<<g|u,cr=y+r}else sr=1<<y|l<<g|u,cr=r}function Kd(r){r.return!==null&&(Ea(r,1),Jv(r,1,0))}function Gd(r){for(;r===_s;)_s=ki[--Ni],ki[Ni]=null,Ds=ki[--Ni],ki[Ni]=null;for(;r===Na;)Na=wn[--Sn],wn[Sn]=null,cr=wn[--Sn],wn[Sn]=null,sr=wn[--Sn],wn[Sn]=null}var Ut=null,Qe=null,Me=!1,Ca=null,Kn=!1,Vd=Error(a(519));function Ta(r){var i=Error(a(418,""));throw $o(bn(i,r)),Vd}function ey(r){var i=r.stateNode,l=r.type,u=r.memoizedProps;switch(i[Dt]=r,i[$t]=u,l){case"dialog":ke("cancel",i),ke("close",i);break;case"iframe":case"object":case"embed":ke("load",i);break;case"video":case"audio":for(l=0;l<dl.length;l++)ke(dl[l],i);break;case"source":ke("error",i);break;case"img":case"image":case"link":ke("error",i),ke("load",i);break;case"details":ke("toggle",i);break;case"input":ke("invalid",i),mv(i,u.value,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name,!0),xs(i);break;case"select":ke("invalid",i);break;case"textarea":ke("invalid",i),vv(i,u.value,u.defaultValue,u.children),xs(i)}l=u.children,typeof l!="string"&&typeof l!="number"&&typeof l!="bigint"||i.textContent===""+l||u.suppressHydrationWarning===!0||vb(i.textContent,l)?(u.popover!=null&&(ke("beforetoggle",i),ke("toggle",i)),u.onScroll!=null&&ke("scroll",i),u.onScrollEnd!=null&&ke("scrollend",i),u.onClick!=null&&(i.onclick=hc),i=!0):i=!1,i||Ta(r)}function ty(r){for(Ut=r.return;Ut;)switch(Ut.tag){case 5:case 13:Kn=!1;return;case 27:case 3:Kn=!0;return;default:Ut=Ut.return}}function Uo(r){if(r!==Ut)return!1;if(!Me)return ty(r),Me=!0,!1;var i=r.tag,l;if((l=i!==3&&i!==27)&&((l=i===5)&&(l=r.type,l=!(l!=="form"&&l!=="button")||uh(r.type,r.memoizedProps)),l=!l),l&&Qe&&Ta(r),ty(r),i===13){if(r=r.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(a(317));e:{for(r=r.nextSibling,i=0;r;){if(r.nodeType===8)if(l=r.data,l==="/$"){if(i===0){Qe=Un(r.nextSibling);break e}i--}else l!=="$"&&l!=="$!"&&l!=="$?"||i++;r=r.nextSibling}Qe=null}}else i===27?(i=Qe,ra(r.type)?(r=ph,ph=null,Qe=r):Qe=i):Qe=Ut?Un(r.stateNode.nextSibling):null;return!0}function qo(){Qe=Ut=null,Me=!1}function ny(){var r=Ca;return r!==null&&(Kt===null?Kt=r:Kt.push.apply(Kt,r),Ca=null),r}function $o(r){Ca===null?Ca=[r]:Ca.push(r)}var Xd=q(null),Ma=null,ur=null;function Ir(r,i,l){F(Xd,i._currentValue),i._currentValue=l}function dr(r){r._currentValue=Xd.current,Y(Xd)}function Wd(r,i,l){for(;r!==null;){var u=r.alternate;if((r.childLanes&i)!==i?(r.childLanes|=i,u!==null&&(u.childLanes|=i)):u!==null&&(u.childLanes&i)!==i&&(u.childLanes|=i),r===l)break;r=r.return}}function Zd(r,i,l,u){var g=r.child;for(g!==null&&(g.return=r);g!==null;){var y=g.dependencies;if(y!==null){var O=g.child;y=y.firstContext;e:for(;y!==null;){var E=y;y=g;for(var _=0;_<i.length;_++)if(E.context===i[_]){y.lanes|=l,E=y.alternate,E!==null&&(E.lanes|=l),Wd(y.return,l,r),u||(O=null);break e}y=E.next}}else if(g.tag===18){if(O=g.return,O===null)throw Error(a(341));O.lanes|=l,y=O.alternate,y!==null&&(y.lanes|=l),Wd(O,l,r),O=null}else O=g.child;if(O!==null)O.return=g;else for(O=g;O!==null;){if(O===r){O=null;break}if(g=O.sibling,g!==null){g.return=O.return,O=g;break}O=O.return}g=O}}function Io(r,i,l,u){r=null;for(var g=i,y=!1;g!==null;){if(!y){if((g.flags&524288)!==0)y=!0;else if((g.flags&262144)!==0)break}if(g.tag===10){var O=g.alternate;if(O===null)throw Error(a(387));if(O=O.memoizedProps,O!==null){var E=g.type;Jt(g.pendingProps.value,O.value)||(r!==null?r.push(E):r=[E])}}else if(g===et.current){if(O=g.alternate,O===null)throw Error(a(387));O.memoizedState.memoizedState!==g.memoizedState.memoizedState&&(r!==null?r.push(vl):r=[vl])}g=g.return}r!==null&&Zd(i,r,l,u),i.flags|=262144}function Ps(r){for(r=r.firstContext;r!==null;){if(!Jt(r.context._currentValue,r.memoizedValue))return!0;r=r.next}return!1}function _a(r){Ma=r,ur=null,r=r.dependencies,r!==null&&(r.firstContext=null)}function Pt(r){return ry(Ma,r)}function Rs(r,i){return Ma===null&&_a(r),ry(r,i)}function ry(r,i){var l=i._currentValue;if(i={context:i,memoizedValue:l,next:null},ur===null){if(r===null)throw Error(a(308));ur=i,r.dependencies={lanes:0,firstContext:i},r.flags|=524288}else ur=ur.next=i;return l}var XE=typeof AbortController<"u"?AbortController:function(){var r=[],i=this.signal={aborted:!1,addEventListener:function(l,u){r.push(u)}};this.abort=function(){i.aborted=!0,r.forEach(function(l){return l()})}},WE=e.unstable_scheduleCallback,ZE=e.unstable_NormalPriority,dt={$$typeof:C,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Fd(){return{controller:new XE,data:new Map,refCount:0}}function Ho(r){r.refCount--,r.refCount===0&&WE(ZE,function(){r.controller.abort()})}var Yo=null,Qd=0,Ei=0,Ci=null;function FE(r,i){if(Yo===null){var l=Yo=[];Qd=0,Ei=th(),Ci={status:"pending",value:void 0,then:function(u){l.push(u)}}}return Qd++,i.then(ay,ay),i}function ay(){if(--Qd===0&&Yo!==null){Ci!==null&&(Ci.status="fulfilled");var r=Yo;Yo=null,Ei=0,Ci=null;for(var i=0;i<r.length;i++)(0,r[i])()}}function QE(r,i){var l=[],u={status:"pending",value:null,reason:null,then:function(g){l.push(g)}};return r.then(function(){u.status="fulfilled",u.value=i;for(var g=0;g<l.length;g++)(0,l[g])(i)},function(g){for(u.status="rejected",u.reason=g,g=0;g<l.length;g++)(0,l[g])(void 0)}),u}var iy=H.S;H.S=function(r,i){typeof i=="object"&&i!==null&&typeof i.then=="function"&&FE(r,i),iy!==null&&iy(r,i)};var Da=q(null);function Jd(){var r=Da.current;return r!==null?r:He.pooledCache}function zs(r,i){i===null?F(Da,Da.current):F(Da,i.pool)}function oy(){var r=Jd();return r===null?null:{parent:dt._currentValue,pool:r}}var Ko=Error(a(460)),ly=Error(a(474)),Bs=Error(a(542)),ef={then:function(){}};function sy(r){return r=r.status,r==="fulfilled"||r==="rejected"}function Ls(){}function cy(r,i,l){switch(l=r[l],l===void 0?r.push(i):l!==i&&(i.then(Ls,Ls),i=l),i.status){case"fulfilled":return i.value;case"rejected":throw r=i.reason,dy(r),r;default:if(typeof i.status=="string")i.then(Ls,Ls);else{if(r=He,r!==null&&100<r.shellSuspendCounter)throw Error(a(482));r=i,r.status="pending",r.then(function(u){if(i.status==="pending"){var g=i;g.status="fulfilled",g.value=u}},function(u){if(i.status==="pending"){var g=i;g.status="rejected",g.reason=u}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw r=i.reason,dy(r),r}throw Go=i,Ko}}var Go=null;function uy(){if(Go===null)throw Error(a(459));var r=Go;return Go=null,r}function dy(r){if(r===Ko||r===Bs)throw Error(a(483))}var Hr=!1;function tf(r){r.updateQueue={baseState:r.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function nf(r,i){r=r.updateQueue,i.updateQueue===r&&(i.updateQueue={baseState:r.baseState,firstBaseUpdate:r.firstBaseUpdate,lastBaseUpdate:r.lastBaseUpdate,shared:r.shared,callbacks:null})}function Yr(r){return{lane:r,tag:0,payload:null,callback:null,next:null}}function Kr(r,i,l){var u=r.updateQueue;if(u===null)return null;if(u=u.shared,(De&2)!==0){var g=u.pending;return g===null?i.next=i:(i.next=g.next,g.next=i),u.pending=i,i=Ts(r),Fv(r,null,l),i}return Cs(r,u,i,l),Ts(r)}function Vo(r,i,l){if(i=i.updateQueue,i!==null&&(i=i.shared,(l&4194048)!==0)){var u=i.lanes;u&=r.pendingLanes,l|=u,i.lanes=l,av(r,l)}}function rf(r,i){var l=r.updateQueue,u=r.alternate;if(u!==null&&(u=u.updateQueue,l===u)){var g=null,y=null;if(l=l.firstBaseUpdate,l!==null){do{var O={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};y===null?g=y=O:y=y.next=O,l=l.next}while(l!==null);y===null?g=y=i:y=y.next=i}else g=y=i;l={baseState:u.baseState,firstBaseUpdate:g,lastBaseUpdate:y,shared:u.shared,callbacks:u.callbacks},r.updateQueue=l;return}r=l.lastBaseUpdate,r===null?l.firstBaseUpdate=i:r.next=i,l.lastBaseUpdate=i}var af=!1;function Xo(){if(af){var r=Ci;if(r!==null)throw r}}function Wo(r,i,l,u){af=!1;var g=r.updateQueue;Hr=!1;var y=g.firstBaseUpdate,O=g.lastBaseUpdate,E=g.shared.pending;if(E!==null){g.shared.pending=null;var _=E,U=_.next;_.next=null,O===null?y=U:O.next=U,O=_;var G=r.alternate;G!==null&&(G=G.updateQueue,E=G.lastBaseUpdate,E!==O&&(E===null?G.firstBaseUpdate=U:E.next=U,G.lastBaseUpdate=_))}if(y!==null){var X=g.baseState;O=0,G=U=_=null,E=y;do{var $=E.lane&-536870913,I=$!==E.lane;if(I?(Ne&$)===$:(u&$)===$){$!==0&&$===Ei&&(af=!0),G!==null&&(G=G.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});e:{var ye=r,fe=E;$=i;var Le=l;switch(fe.tag){case 1:if(ye=fe.payload,typeof ye=="function"){X=ye.call(Le,X,$);break e}X=ye;break e;case 3:ye.flags=ye.flags&-65537|128;case 0:if(ye=fe.payload,$=typeof ye=="function"?ye.call(Le,X,$):ye,$==null)break e;X=m({},X,$);break e;case 2:Hr=!0}}$=E.callback,$!==null&&(r.flags|=64,I&&(r.flags|=8192),I=g.callbacks,I===null?g.callbacks=[$]:I.push($))}else I={lane:$,tag:E.tag,payload:E.payload,callback:E.callback,next:null},G===null?(U=G=I,_=X):G=G.next=I,O|=$;if(E=E.next,E===null){if(E=g.shared.pending,E===null)break;I=E,E=I.next,I.next=null,g.lastBaseUpdate=I,g.shared.pending=null}}while(!0);G===null&&(_=X),g.baseState=_,g.firstBaseUpdate=U,g.lastBaseUpdate=G,y===null&&(g.shared.lanes=0),Jr|=O,r.lanes=O,r.memoizedState=X}}function fy(r,i){if(typeof r!="function")throw Error(a(191,r));r.call(i)}function hy(r,i){var l=r.callbacks;if(l!==null)for(r.callbacks=null,r=0;r<l.length;r++)fy(l[r],i)}var Ti=q(null),Us=q(0);function py(r,i){r=yr,F(Us,r),F(Ti,i),yr=r|i.baseLanes}function of(){F(Us,yr),F(Ti,Ti.current)}function lf(){yr=Us.current,Y(Ti),Y(Us)}var Gr=0,Se=null,ze=null,ot=null,qs=!1,Mi=!1,Pa=!1,$s=0,Zo=0,_i=null,JE=0;function tt(){throw Error(a(321))}function sf(r,i){if(i===null)return!1;for(var l=0;l<i.length&&l<r.length;l++)if(!Jt(r[l],i[l]))return!1;return!0}function cf(r,i,l,u,g,y){return Gr=y,Se=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,H.H=r===null||r.memoizedState===null?Fy:Qy,Pa=!1,y=l(u,g),Pa=!1,Mi&&(y=gy(i,l,u,g)),my(r),y}function my(r){H.H=Vs;var i=ze!==null&&ze.next!==null;if(Gr=0,ot=ze=Se=null,qs=!1,Zo=0,_i=null,i)throw Error(a(300));r===null||vt||(r=r.dependencies,r!==null&&Ps(r)&&(vt=!0))}function gy(r,i,l,u){Se=r;var g=0;do{if(Mi&&(_i=null),Zo=0,Mi=!1,25<=g)throw Error(a(301));if(g+=1,ot=ze=null,r.updateQueue!=null){var y=r.updateQueue;y.lastEffect=null,y.events=null,y.stores=null,y.memoCache!=null&&(y.memoCache.index=0)}H.H=oC,y=i(l,u)}while(Mi);return y}function eC(){var r=H.H,i=r.useState()[0];return i=typeof i.then=="function"?Fo(i):i,r=r.useState()[0],(ze!==null?ze.memoizedState:null)!==r&&(Se.flags|=1024),i}function uf(){var r=$s!==0;return $s=0,r}function df(r,i,l){i.updateQueue=r.updateQueue,i.flags&=-2053,r.lanes&=~l}function ff(r){if(qs){for(r=r.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}qs=!1}Gr=0,ot=ze=Se=null,Mi=!1,Zo=$s=0,_i=null}function Ht(){var r={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ot===null?Se.memoizedState=ot=r:ot=ot.next=r,ot}function lt(){if(ze===null){var r=Se.alternate;r=r!==null?r.memoizedState:null}else r=ze.next;var i=ot===null?Se.memoizedState:ot.next;if(i!==null)ot=i,ze=r;else{if(r===null)throw Se.alternate===null?Error(a(467)):Error(a(310));ze=r,r={memoizedState:ze.memoizedState,baseState:ze.baseState,baseQueue:ze.baseQueue,queue:ze.queue,next:null},ot===null?Se.memoizedState=ot=r:ot=ot.next=r}return ot}function hf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Fo(r){var i=Zo;return Zo+=1,_i===null&&(_i=[]),r=cy(_i,r,i),i=Se,(ot===null?i.memoizedState:ot.next)===null&&(i=i.alternate,H.H=i===null||i.memoizedState===null?Fy:Qy),r}function Is(r){if(r!==null&&typeof r=="object"){if(typeof r.then=="function")return Fo(r);if(r.$$typeof===C)return Pt(r)}throw Error(a(438,String(r)))}function pf(r){var i=null,l=Se.updateQueue;if(l!==null&&(i=l.memoCache),i==null){var u=Se.alternate;u!==null&&(u=u.updateQueue,u!==null&&(u=u.memoCache,u!=null&&(i={data:u.data.map(function(g){return g.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),l===null&&(l=hf(),Se.updateQueue=l),l.memoCache=i,l=i.data[i.index],l===void 0)for(l=i.data[i.index]=Array(r),u=0;u<r;u++)l[u]=se;return i.index++,l}function fr(r,i){return typeof i=="function"?i(r):i}function Hs(r){var i=lt();return mf(i,ze,r)}function mf(r,i,l){var u=r.queue;if(u===null)throw Error(a(311));u.lastRenderedReducer=l;var g=r.baseQueue,y=u.pending;if(y!==null){if(g!==null){var O=g.next;g.next=y.next,y.next=O}i.baseQueue=g=y,u.pending=null}if(y=r.baseState,g===null)r.memoizedState=y;else{i=g.next;var E=O=null,_=null,U=i,G=!1;do{var X=U.lane&-536870913;if(X!==U.lane?(Ne&X)===X:(Gr&X)===X){var $=U.revertLane;if($===0)_!==null&&(_=_.next={lane:0,revertLane:0,action:U.action,hasEagerState:U.hasEagerState,eagerState:U.eagerState,next:null}),X===Ei&&(G=!0);else if((Gr&$)===$){U=U.next,$===Ei&&(G=!0);continue}else X={lane:0,revertLane:U.revertLane,action:U.action,hasEagerState:U.hasEagerState,eagerState:U.eagerState,next:null},_===null?(E=_=X,O=y):_=_.next=X,Se.lanes|=$,Jr|=$;X=U.action,Pa&&l(y,X),y=U.hasEagerState?U.eagerState:l(y,X)}else $={lane:X,revertLane:U.revertLane,action:U.action,hasEagerState:U.hasEagerState,eagerState:U.eagerState,next:null},_===null?(E=_=$,O=y):_=_.next=$,Se.lanes|=X,Jr|=X;U=U.next}while(U!==null&&U!==i);if(_===null?O=y:_.next=E,!Jt(y,r.memoizedState)&&(vt=!0,G&&(l=Ci,l!==null)))throw l;r.memoizedState=y,r.baseState=O,r.baseQueue=_,u.lastRenderedState=y}return g===null&&(u.lanes=0),[r.memoizedState,u.dispatch]}function gf(r){var i=lt(),l=i.queue;if(l===null)throw Error(a(311));l.lastRenderedReducer=r;var u=l.dispatch,g=l.pending,y=i.memoizedState;if(g!==null){l.pending=null;var O=g=g.next;do y=r(y,O.action),O=O.next;while(O!==g);Jt(y,i.memoizedState)||(vt=!0),i.memoizedState=y,i.baseQueue===null&&(i.baseState=y),l.lastRenderedState=y}return[y,u]}function vy(r,i,l){var u=Se,g=lt(),y=Me;if(y){if(l===void 0)throw Error(a(407));l=l()}else l=i();var O=!Jt((ze||g).memoizedState,l);O&&(g.memoizedState=l,vt=!0),g=g.queue;var E=by.bind(null,u,g,r);if(Qo(2048,8,E,[r]),g.getSnapshot!==i||O||ot!==null&&ot.memoizedState.tag&1){if(u.flags|=2048,Di(9,Ys(),xy.bind(null,u,g,l,i),null),He===null)throw Error(a(349));y||(Gr&124)!==0||yy(u,i,l)}return l}function yy(r,i,l){r.flags|=16384,r={getSnapshot:i,value:l},i=Se.updateQueue,i===null?(i=hf(),Se.updateQueue=i,i.stores=[r]):(l=i.stores,l===null?i.stores=[r]:l.push(r))}function xy(r,i,l,u){i.value=l,i.getSnapshot=u,jy(i)&&wy(r)}function by(r,i,l){return l(function(){jy(i)&&wy(r)})}function jy(r){var i=r.getSnapshot;r=r.value;try{var l=i();return!Jt(r,l)}catch{return!0}}function wy(r){var i=Ai(r,2);i!==null&&on(i,r,2)}function vf(r){var i=Ht();if(typeof r=="function"){var l=r;if(r=l(),Pa){Ur(!0);try{l()}finally{Ur(!1)}}}return i.memoizedState=i.baseState=r,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:fr,lastRenderedState:r},i}function Sy(r,i,l,u){return r.baseState=l,mf(r,ze,typeof u=="function"?u:fr)}function tC(r,i,l,u,g){if(Gs(r))throw Error(a(485));if(r=i.action,r!==null){var y={payload:g,action:r,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(O){y.listeners.push(O)}};H.T!==null?l(!0):y.isTransition=!1,u(y),l=i.pending,l===null?(y.next=i.pending=y,Ay(i,y)):(y.next=l.next,i.pending=l.next=y)}}function Ay(r,i){var l=i.action,u=i.payload,g=r.state;if(i.isTransition){var y=H.T,O={};H.T=O;try{var E=l(g,u),_=H.S;_!==null&&_(O,E),Oy(r,i,E)}catch(U){yf(r,i,U)}finally{H.T=y}}else try{y=l(g,u),Oy(r,i,y)}catch(U){yf(r,i,U)}}function Oy(r,i,l){l!==null&&typeof l=="object"&&typeof l.then=="function"?l.then(function(u){ky(r,i,u)},function(u){return yf(r,i,u)}):ky(r,i,l)}function ky(r,i,l){i.status="fulfilled",i.value=l,Ny(i),r.state=l,i=r.pending,i!==null&&(l=i.next,l===i?r.pending=null:(l=l.next,i.next=l,Ay(r,l)))}function yf(r,i,l){var u=r.pending;if(r.pending=null,u!==null){u=u.next;do i.status="rejected",i.reason=l,Ny(i),i=i.next;while(i!==u)}r.action=null}function Ny(r){r=r.listeners;for(var i=0;i<r.length;i++)(0,r[i])()}function Ey(r,i){return i}function Cy(r,i){if(Me){var l=He.formState;if(l!==null){e:{var u=Se;if(Me){if(Qe){t:{for(var g=Qe,y=Kn;g.nodeType!==8;){if(!y){g=null;break t}if(g=Un(g.nextSibling),g===null){g=null;break t}}y=g.data,g=y==="F!"||y==="F"?g:null}if(g){Qe=Un(g.nextSibling),u=g.data==="F!";break e}}Ta(u)}u=!1}u&&(i=l[0])}}return l=Ht(),l.memoizedState=l.baseState=i,u={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ey,lastRenderedState:i},l.queue=u,l=Xy.bind(null,Se,u),u.dispatch=l,u=vf(!1),y=Sf.bind(null,Se,!1,u.queue),u=Ht(),g={state:i,dispatch:null,action:r,pending:null},u.queue=g,l=tC.bind(null,Se,g,y,l),g.dispatch=l,u.memoizedState=r,[i,l,!1]}function Ty(r){var i=lt();return My(i,ze,r)}function My(r,i,l){if(i=mf(r,i,Ey)[0],r=Hs(fr)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var u=Fo(i)}catch(O){throw O===Ko?Bs:O}else u=i;i=lt();var g=i.queue,y=g.dispatch;return l!==i.memoizedState&&(Se.flags|=2048,Di(9,Ys(),nC.bind(null,g,l),null)),[u,y,r]}function nC(r,i){r.action=i}function _y(r){var i=lt(),l=ze;if(l!==null)return My(i,l,r);lt(),i=i.memoizedState,l=lt();var u=l.queue.dispatch;return l.memoizedState=r,[i,u,!1]}function Di(r,i,l,u){return r={tag:r,create:l,deps:u,inst:i,next:null},i=Se.updateQueue,i===null&&(i=hf(),Se.updateQueue=i),l=i.lastEffect,l===null?i.lastEffect=r.next=r:(u=l.next,l.next=r,r.next=u,i.lastEffect=r),r}function Ys(){return{destroy:void 0,resource:void 0}}function Dy(){return lt().memoizedState}function Ks(r,i,l,u){var g=Ht();u=u===void 0?null:u,Se.flags|=r,g.memoizedState=Di(1|i,Ys(),l,u)}function Qo(r,i,l,u){var g=lt();u=u===void 0?null:u;var y=g.memoizedState.inst;ze!==null&&u!==null&&sf(u,ze.memoizedState.deps)?g.memoizedState=Di(i,y,l,u):(Se.flags|=r,g.memoizedState=Di(1|i,y,l,u))}function Py(r,i){Ks(8390656,8,r,i)}function Ry(r,i){Qo(2048,8,r,i)}function zy(r,i){return Qo(4,2,r,i)}function By(r,i){return Qo(4,4,r,i)}function Ly(r,i){if(typeof i=="function"){r=r();var l=i(r);return function(){typeof l=="function"?l():i(null)}}if(i!=null)return r=r(),i.current=r,function(){i.current=null}}function Uy(r,i,l){l=l!=null?l.concat([r]):null,Qo(4,4,Ly.bind(null,i,r),l)}function xf(){}function qy(r,i){var l=lt();i=i===void 0?null:i;var u=l.memoizedState;return i!==null&&sf(i,u[1])?u[0]:(l.memoizedState=[r,i],r)}function $y(r,i){var l=lt();i=i===void 0?null:i;var u=l.memoizedState;if(i!==null&&sf(i,u[1]))return u[0];if(u=r(),Pa){Ur(!0);try{r()}finally{Ur(!1)}}return l.memoizedState=[u,i],u}function bf(r,i,l){return l===void 0||(Gr&1073741824)!==0?r.memoizedState=i:(r.memoizedState=l,r=Yx(),Se.lanes|=r,Jr|=r,l)}function Iy(r,i,l,u){return Jt(l,i)?l:Ti.current!==null?(r=bf(r,l,u),Jt(r,i)||(vt=!0),r):(Gr&42)===0?(vt=!0,r.memoizedState=l):(r=Yx(),Se.lanes|=r,Jr|=r,i)}function Hy(r,i,l,u,g){var y=Q.p;Q.p=y!==0&&8>y?y:8;var O=H.T,E={};H.T=E,Sf(r,!1,i,l);try{var _=g(),U=H.S;if(U!==null&&U(E,_),_!==null&&typeof _=="object"&&typeof _.then=="function"){var G=QE(_,u);Jo(r,i,G,an(r))}else Jo(r,i,u,an(r))}catch(X){Jo(r,i,{then:function(){},status:"rejected",reason:X},an())}finally{Q.p=y,H.T=O}}function rC(){}function jf(r,i,l,u){if(r.tag!==5)throw Error(a(476));var g=Yy(r).queue;Hy(r,g,i,re,l===null?rC:function(){return Ky(r),l(u)})}function Yy(r){var i=r.memoizedState;if(i!==null)return i;i={memoizedState:re,baseState:re,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fr,lastRenderedState:re},next:null};var l={};return i.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fr,lastRenderedState:l},next:null},r.memoizedState=i,r=r.alternate,r!==null&&(r.memoizedState=i),i}function Ky(r){var i=Yy(r).next.queue;Jo(r,i,{},an())}function wf(){return Pt(vl)}function Gy(){return lt().memoizedState}function Vy(){return lt().memoizedState}function aC(r){for(var i=r.return;i!==null;){switch(i.tag){case 24:case 3:var l=an();r=Yr(l);var u=Kr(i,r,l);u!==null&&(on(u,i,l),Vo(u,i,l)),i={cache:Fd()},r.payload=i;return}i=i.return}}function iC(r,i,l){var u=an();l={lane:u,revertLane:0,action:l,hasEagerState:!1,eagerState:null,next:null},Gs(r)?Wy(i,l):(l=$d(r,i,l,u),l!==null&&(on(l,r,u),Zy(l,i,u)))}function Xy(r,i,l){var u=an();Jo(r,i,l,u)}function Jo(r,i,l,u){var g={lane:u,revertLane:0,action:l,hasEagerState:!1,eagerState:null,next:null};if(Gs(r))Wy(i,g);else{var y=r.alternate;if(r.lanes===0&&(y===null||y.lanes===0)&&(y=i.lastRenderedReducer,y!==null))try{var O=i.lastRenderedState,E=y(O,l);if(g.hasEagerState=!0,g.eagerState=E,Jt(E,O))return Cs(r,i,g,0),He===null&&Es(),!1}catch{}finally{}if(l=$d(r,i,g,u),l!==null)return on(l,r,u),Zy(l,i,u),!0}return!1}function Sf(r,i,l,u){if(u={lane:2,revertLane:th(),action:u,hasEagerState:!1,eagerState:null,next:null},Gs(r)){if(i)throw Error(a(479))}else i=$d(r,l,u,2),i!==null&&on(i,r,2)}function Gs(r){var i=r.alternate;return r===Se||i!==null&&i===Se}function Wy(r,i){Mi=qs=!0;var l=r.pending;l===null?i.next=i:(i.next=l.next,l.next=i),r.pending=i}function Zy(r,i,l){if((l&4194048)!==0){var u=i.lanes;u&=r.pendingLanes,l|=u,i.lanes=l,av(r,l)}}var Vs={readContext:Pt,use:Is,useCallback:tt,useContext:tt,useEffect:tt,useImperativeHandle:tt,useLayoutEffect:tt,useInsertionEffect:tt,useMemo:tt,useReducer:tt,useRef:tt,useState:tt,useDebugValue:tt,useDeferredValue:tt,useTransition:tt,useSyncExternalStore:tt,useId:tt,useHostTransitionStatus:tt,useFormState:tt,useActionState:tt,useOptimistic:tt,useMemoCache:tt,useCacheRefresh:tt},Fy={readContext:Pt,use:Is,useCallback:function(r,i){return Ht().memoizedState=[r,i===void 0?null:i],r},useContext:Pt,useEffect:Py,useImperativeHandle:function(r,i,l){l=l!=null?l.concat([r]):null,Ks(4194308,4,Ly.bind(null,i,r),l)},useLayoutEffect:function(r,i){return Ks(4194308,4,r,i)},useInsertionEffect:function(r,i){Ks(4,2,r,i)},useMemo:function(r,i){var l=Ht();i=i===void 0?null:i;var u=r();if(Pa){Ur(!0);try{r()}finally{Ur(!1)}}return l.memoizedState=[u,i],u},useReducer:function(r,i,l){var u=Ht();if(l!==void 0){var g=l(i);if(Pa){Ur(!0);try{l(i)}finally{Ur(!1)}}}else g=i;return u.memoizedState=u.baseState=g,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:r,lastRenderedState:g},u.queue=r,r=r.dispatch=iC.bind(null,Se,r),[u.memoizedState,r]},useRef:function(r){var i=Ht();return r={current:r},i.memoizedState=r},useState:function(r){r=vf(r);var i=r.queue,l=Xy.bind(null,Se,i);return i.dispatch=l,[r.memoizedState,l]},useDebugValue:xf,useDeferredValue:function(r,i){var l=Ht();return bf(l,r,i)},useTransition:function(){var r=vf(!1);return r=Hy.bind(null,Se,r.queue,!0,!1),Ht().memoizedState=r,[!1,r]},useSyncExternalStore:function(r,i,l){var u=Se,g=Ht();if(Me){if(l===void 0)throw Error(a(407));l=l()}else{if(l=i(),He===null)throw Error(a(349));(Ne&124)!==0||yy(u,i,l)}g.memoizedState=l;var y={value:l,getSnapshot:i};return g.queue=y,Py(by.bind(null,u,y,r),[r]),u.flags|=2048,Di(9,Ys(),xy.bind(null,u,y,l,i),null),l},useId:function(){var r=Ht(),i=He.identifierPrefix;if(Me){var l=cr,u=sr;l=(u&~(1<<32-Qt(u)-1)).toString(32)+l,i="«"+i+"R"+l,l=$s++,0<l&&(i+="H"+l.toString(32)),i+="»"}else l=JE++,i="«"+i+"r"+l.toString(32)+"»";return r.memoizedState=i},useHostTransitionStatus:wf,useFormState:Cy,useActionState:Cy,useOptimistic:function(r){var i=Ht();i.memoizedState=i.baseState=r;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=l,i=Sf.bind(null,Se,!0,l),l.dispatch=i,[r,i]},useMemoCache:pf,useCacheRefresh:function(){return Ht().memoizedState=aC.bind(null,Se)}},Qy={readContext:Pt,use:Is,useCallback:qy,useContext:Pt,useEffect:Ry,useImperativeHandle:Uy,useInsertionEffect:zy,useLayoutEffect:By,useMemo:$y,useReducer:Hs,useRef:Dy,useState:function(){return Hs(fr)},useDebugValue:xf,useDeferredValue:function(r,i){var l=lt();return Iy(l,ze.memoizedState,r,i)},useTransition:function(){var r=Hs(fr)[0],i=lt().memoizedState;return[typeof r=="boolean"?r:Fo(r),i]},useSyncExternalStore:vy,useId:Gy,useHostTransitionStatus:wf,useFormState:Ty,useActionState:Ty,useOptimistic:function(r,i){var l=lt();return Sy(l,ze,r,i)},useMemoCache:pf,useCacheRefresh:Vy},oC={readContext:Pt,use:Is,useCallback:qy,useContext:Pt,useEffect:Ry,useImperativeHandle:Uy,useInsertionEffect:zy,useLayoutEffect:By,useMemo:$y,useReducer:gf,useRef:Dy,useState:function(){return gf(fr)},useDebugValue:xf,useDeferredValue:function(r,i){var l=lt();return ze===null?bf(l,r,i):Iy(l,ze.memoizedState,r,i)},useTransition:function(){var r=gf(fr)[0],i=lt().memoizedState;return[typeof r=="boolean"?r:Fo(r),i]},useSyncExternalStore:vy,useId:Gy,useHostTransitionStatus:wf,useFormState:_y,useActionState:_y,useOptimistic:function(r,i){var l=lt();return ze!==null?Sy(l,ze,r,i):(l.baseState=r,[r,l.queue.dispatch])},useMemoCache:pf,useCacheRefresh:Vy},Pi=null,el=0;function Xs(r){var i=el;return el+=1,Pi===null&&(Pi=[]),cy(Pi,r,i)}function tl(r,i){i=i.props.ref,r.ref=i!==void 0?i:null}function Ws(r,i){throw i.$$typeof===v?Error(a(525)):(r=Object.prototype.toString.call(i),Error(a(31,r==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":r)))}function Jy(r){var i=r._init;return i(r._payload)}function ex(r){function i(z,P){if(r){var L=z.deletions;L===null?(z.deletions=[P],z.flags|=16):L.push(P)}}function l(z,P){if(!r)return null;for(;P!==null;)i(z,P),P=P.sibling;return null}function u(z){for(var P=new Map;z!==null;)z.key!==null?P.set(z.key,z):P.set(z.index,z),z=z.sibling;return P}function g(z,P){return z=lr(z,P),z.index=0,z.sibling=null,z}function y(z,P,L){return z.index=L,r?(L=z.alternate,L!==null?(L=L.index,L<P?(z.flags|=67108866,P):L):(z.flags|=67108866,P)):(z.flags|=1048576,P)}function O(z){return r&&z.alternate===null&&(z.flags|=67108866),z}function E(z,P,L,V){return P===null||P.tag!==6?(P=Hd(L,z.mode,V),P.return=z,P):(P=g(P,L),P.return=z,P)}function _(z,P,L,V){var oe=L.type;return oe===w?G(z,P,L.props.children,V,L.key):P!==null&&(P.elementType===oe||typeof oe=="object"&&oe!==null&&oe.$$typeof===Z&&Jy(oe)===P.type)?(P=g(P,L.props),tl(P,L),P.return=z,P):(P=Ms(L.type,L.key,L.props,null,z.mode,V),tl(P,L),P.return=z,P)}function U(z,P,L,V){return P===null||P.tag!==4||P.stateNode.containerInfo!==L.containerInfo||P.stateNode.implementation!==L.implementation?(P=Yd(L,z.mode,V),P.return=z,P):(P=g(P,L.children||[]),P.return=z,P)}function G(z,P,L,V,oe){return P===null||P.tag!==7?(P=ka(L,z.mode,V,oe),P.return=z,P):(P=g(P,L),P.return=z,P)}function X(z,P,L){if(typeof P=="string"&&P!==""||typeof P=="number"||typeof P=="bigint")return P=Hd(""+P,z.mode,L),P.return=z,P;if(typeof P=="object"&&P!==null){switch(P.$$typeof){case x:return L=Ms(P.type,P.key,P.props,null,z.mode,L),tl(L,P),L.return=z,L;case b:return P=Yd(P,z.mode,L),P.return=z,P;case Z:var V=P._init;return P=V(P._payload),X(z,P,L)}if(pe(P)||te(P))return P=ka(P,z.mode,L,null),P.return=z,P;if(typeof P.then=="function")return X(z,Xs(P),L);if(P.$$typeof===C)return X(z,Rs(z,P),L);Ws(z,P)}return null}function $(z,P,L,V){var oe=P!==null?P.key:null;if(typeof L=="string"&&L!==""||typeof L=="number"||typeof L=="bigint")return oe!==null?null:E(z,P,""+L,V);if(typeof L=="object"&&L!==null){switch(L.$$typeof){case x:return L.key===oe?_(z,P,L,V):null;case b:return L.key===oe?U(z,P,L,V):null;case Z:return oe=L._init,L=oe(L._payload),$(z,P,L,V)}if(pe(L)||te(L))return oe!==null?null:G(z,P,L,V,null);if(typeof L.then=="function")return $(z,P,Xs(L),V);if(L.$$typeof===C)return $(z,P,Rs(z,L),V);Ws(z,L)}return null}function I(z,P,L,V,oe){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return z=z.get(L)||null,E(P,z,""+V,oe);if(typeof V=="object"&&V!==null){switch(V.$$typeof){case x:return z=z.get(V.key===null?L:V.key)||null,_(P,z,V,oe);case b:return z=z.get(V.key===null?L:V.key)||null,U(P,z,V,oe);case Z:var Ae=V._init;return V=Ae(V._payload),I(z,P,L,V,oe)}if(pe(V)||te(V))return z=z.get(L)||null,G(P,z,V,oe,null);if(typeof V.then=="function")return I(z,P,L,Xs(V),oe);if(V.$$typeof===C)return I(z,P,L,Rs(P,V),oe);Ws(P,V)}return null}function ye(z,P,L,V){for(var oe=null,Ae=null,ce=P,he=P=0,xt=null;ce!==null&&he<L.length;he++){ce.index>he?(xt=ce,ce=null):xt=ce.sibling;var Ce=$(z,ce,L[he],V);if(Ce===null){ce===null&&(ce=xt);break}r&&ce&&Ce.alternate===null&&i(z,ce),P=y(Ce,P,he),Ae===null?oe=Ce:Ae.sibling=Ce,Ae=Ce,ce=xt}if(he===L.length)return l(z,ce),Me&&Ea(z,he),oe;if(ce===null){for(;he<L.length;he++)ce=X(z,L[he],V),ce!==null&&(P=y(ce,P,he),Ae===null?oe=ce:Ae.sibling=ce,Ae=ce);return Me&&Ea(z,he),oe}for(ce=u(ce);he<L.length;he++)xt=I(ce,z,he,L[he],V),xt!==null&&(r&&xt.alternate!==null&&ce.delete(xt.key===null?he:xt.key),P=y(xt,P,he),Ae===null?oe=xt:Ae.sibling=xt,Ae=xt);return r&&ce.forEach(function(sa){return i(z,sa)}),Me&&Ea(z,he),oe}function fe(z,P,L,V){if(L==null)throw Error(a(151));for(var oe=null,Ae=null,ce=P,he=P=0,xt=null,Ce=L.next();ce!==null&&!Ce.done;he++,Ce=L.next()){ce.index>he?(xt=ce,ce=null):xt=ce.sibling;var sa=$(z,ce,Ce.value,V);if(sa===null){ce===null&&(ce=xt);break}r&&ce&&sa.alternate===null&&i(z,ce),P=y(sa,P,he),Ae===null?oe=sa:Ae.sibling=sa,Ae=sa,ce=xt}if(Ce.done)return l(z,ce),Me&&Ea(z,he),oe;if(ce===null){for(;!Ce.done;he++,Ce=L.next())Ce=X(z,Ce.value,V),Ce!==null&&(P=y(Ce,P,he),Ae===null?oe=Ce:Ae.sibling=Ce,Ae=Ce);return Me&&Ea(z,he),oe}for(ce=u(ce);!Ce.done;he++,Ce=L.next())Ce=I(ce,z,he,Ce.value,V),Ce!==null&&(r&&Ce.alternate!==null&&ce.delete(Ce.key===null?he:Ce.key),P=y(Ce,P,he),Ae===null?oe=Ce:Ae.sibling=Ce,Ae=Ce);return r&&ce.forEach(function(l5){return i(z,l5)}),Me&&Ea(z,he),oe}function Le(z,P,L,V){if(typeof L=="object"&&L!==null&&L.type===w&&L.key===null&&(L=L.props.children),typeof L=="object"&&L!==null){switch(L.$$typeof){case x:e:{for(var oe=L.key;P!==null;){if(P.key===oe){if(oe=L.type,oe===w){if(P.tag===7){l(z,P.sibling),V=g(P,L.props.children),V.return=z,z=V;break e}}else if(P.elementType===oe||typeof oe=="object"&&oe!==null&&oe.$$typeof===Z&&Jy(oe)===P.type){l(z,P.sibling),V=g(P,L.props),tl(V,L),V.return=z,z=V;break e}l(z,P);break}else i(z,P);P=P.sibling}L.type===w?(V=ka(L.props.children,z.mode,V,L.key),V.return=z,z=V):(V=Ms(L.type,L.key,L.props,null,z.mode,V),tl(V,L),V.return=z,z=V)}return O(z);case b:e:{for(oe=L.key;P!==null;){if(P.key===oe)if(P.tag===4&&P.stateNode.containerInfo===L.containerInfo&&P.stateNode.implementation===L.implementation){l(z,P.sibling),V=g(P,L.children||[]),V.return=z,z=V;break e}else{l(z,P);break}else i(z,P);P=P.sibling}V=Yd(L,z.mode,V),V.return=z,z=V}return O(z);case Z:return oe=L._init,L=oe(L._payload),Le(z,P,L,V)}if(pe(L))return ye(z,P,L,V);if(te(L)){if(oe=te(L),typeof oe!="function")throw Error(a(150));return L=oe.call(L),fe(z,P,L,V)}if(typeof L.then=="function")return Le(z,P,Xs(L),V);if(L.$$typeof===C)return Le(z,P,Rs(z,L),V);Ws(z,L)}return typeof L=="string"&&L!==""||typeof L=="number"||typeof L=="bigint"?(L=""+L,P!==null&&P.tag===6?(l(z,P.sibling),V=g(P,L),V.return=z,z=V):(l(z,P),V=Hd(L,z.mode,V),V.return=z,z=V),O(z)):l(z,P)}return function(z,P,L,V){try{el=0;var oe=Le(z,P,L,V);return Pi=null,oe}catch(ce){if(ce===Ko||ce===Bs)throw ce;var Ae=en(29,ce,null,z.mode);return Ae.lanes=V,Ae.return=z,Ae}finally{}}}var Ri=ex(!0),tx=ex(!1),An=q(null),Gn=null;function Vr(r){var i=r.alternate;F(ft,ft.current&1),F(An,r),Gn===null&&(i===null||Ti.current!==null||i.memoizedState!==null)&&(Gn=r)}function nx(r){if(r.tag===22){if(F(ft,ft.current),F(An,r),Gn===null){var i=r.alternate;i!==null&&i.memoizedState!==null&&(Gn=r)}}else Xr()}function Xr(){F(ft,ft.current),F(An,An.current)}function hr(r){Y(An),Gn===r&&(Gn=null),Y(ft)}var ft=q(0);function Zs(r){for(var i=r;i!==null;){if(i.tag===13){var l=i.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||hh(l)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===r)break;for(;i.sibling===null;){if(i.return===null||i.return===r)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}function Af(r,i,l,u){i=r.memoizedState,l=l(u,i),l=l==null?i:m({},i,l),r.memoizedState=l,r.lanes===0&&(r.updateQueue.baseState=l)}var Of={enqueueSetState:function(r,i,l){r=r._reactInternals;var u=an(),g=Yr(u);g.payload=i,l!=null&&(g.callback=l),i=Kr(r,g,u),i!==null&&(on(i,r,u),Vo(i,r,u))},enqueueReplaceState:function(r,i,l){r=r._reactInternals;var u=an(),g=Yr(u);g.tag=1,g.payload=i,l!=null&&(g.callback=l),i=Kr(r,g,u),i!==null&&(on(i,r,u),Vo(i,r,u))},enqueueForceUpdate:function(r,i){r=r._reactInternals;var l=an(),u=Yr(l);u.tag=2,i!=null&&(u.callback=i),i=Kr(r,u,l),i!==null&&(on(i,r,l),Vo(i,r,l))}};function rx(r,i,l,u,g,y,O){return r=r.stateNode,typeof r.shouldComponentUpdate=="function"?r.shouldComponentUpdate(u,y,O):i.prototype&&i.prototype.isPureReactComponent?!Bo(l,u)||!Bo(g,y):!0}function ax(r,i,l,u){r=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(l,u),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(l,u),i.state!==r&&Of.enqueueReplaceState(i,i.state,null)}function Ra(r,i){var l=i;if("ref"in i){l={};for(var u in i)u!=="ref"&&(l[u]=i[u])}if(r=r.defaultProps){l===i&&(l=m({},l));for(var g in r)l[g]===void 0&&(l[g]=r[g])}return l}var Fs=typeof reportError=="function"?reportError:function(r){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof r=="object"&&r!==null&&typeof r.message=="string"?String(r.message):String(r),error:r});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",r);return}console.error(r)};function ix(r){Fs(r)}function ox(r){console.error(r)}function lx(r){Fs(r)}function Qs(r,i){try{var l=r.onUncaughtError;l(i.value,{componentStack:i.stack})}catch(u){setTimeout(function(){throw u})}}function sx(r,i,l){try{var u=r.onCaughtError;u(l.value,{componentStack:l.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(g){setTimeout(function(){throw g})}}function kf(r,i,l){return l=Yr(l),l.tag=3,l.payload={element:null},l.callback=function(){Qs(r,i)},l}function cx(r){return r=Yr(r),r.tag=3,r}function ux(r,i,l,u){var g=l.type.getDerivedStateFromError;if(typeof g=="function"){var y=u.value;r.payload=function(){return g(y)},r.callback=function(){sx(i,l,u)}}var O=l.stateNode;O!==null&&typeof O.componentDidCatch=="function"&&(r.callback=function(){sx(i,l,u),typeof g!="function"&&(ea===null?ea=new Set([this]):ea.add(this));var E=u.stack;this.componentDidCatch(u.value,{componentStack:E!==null?E:""})})}function lC(r,i,l,u,g){if(l.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){if(i=l.alternate,i!==null&&Io(i,l,g,!0),l=An.current,l!==null){switch(l.tag){case 13:return Gn===null?Zf():l.alternate===null&&Je===0&&(Je=3),l.flags&=-257,l.flags|=65536,l.lanes=g,u===ef?l.flags|=16384:(i=l.updateQueue,i===null?l.updateQueue=new Set([u]):i.add(u),Qf(r,u,g)),!1;case 22:return l.flags|=65536,u===ef?l.flags|=16384:(i=l.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([u])},l.updateQueue=i):(l=i.retryQueue,l===null?i.retryQueue=new Set([u]):l.add(u)),Qf(r,u,g)),!1}throw Error(a(435,l.tag))}return Qf(r,u,g),Zf(),!1}if(Me)return i=An.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=g,u!==Vd&&(r=Error(a(422),{cause:u}),$o(bn(r,l)))):(u!==Vd&&(i=Error(a(423),{cause:u}),$o(bn(i,l))),r=r.current.alternate,r.flags|=65536,g&=-g,r.lanes|=g,u=bn(u,l),g=kf(r.stateNode,u,g),rf(r,g),Je!==4&&(Je=2)),!1;var y=Error(a(520),{cause:u});if(y=bn(y,l),sl===null?sl=[y]:sl.push(y),Je!==4&&(Je=2),i===null)return!0;u=bn(u,l),l=i;do{switch(l.tag){case 3:return l.flags|=65536,r=g&-g,l.lanes|=r,r=kf(l.stateNode,u,r),rf(l,r),!1;case 1:if(i=l.type,y=l.stateNode,(l.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(ea===null||!ea.has(y))))return l.flags|=65536,g&=-g,l.lanes|=g,g=cx(g),ux(g,r,l,u),rf(l,g),!1}l=l.return}while(l!==null);return!1}var dx=Error(a(461)),vt=!1;function kt(r,i,l,u){i.child=r===null?tx(i,null,l,u):Ri(i,r.child,l,u)}function fx(r,i,l,u,g){l=l.render;var y=i.ref;if("ref"in u){var O={};for(var E in u)E!=="ref"&&(O[E]=u[E])}else O=u;return _a(i),u=cf(r,i,l,O,y,g),E=uf(),r!==null&&!vt?(df(r,i,g),pr(r,i,g)):(Me&&E&&Kd(i),i.flags|=1,kt(r,i,u,g),i.child)}function hx(r,i,l,u,g){if(r===null){var y=l.type;return typeof y=="function"&&!Id(y)&&y.defaultProps===void 0&&l.compare===null?(i.tag=15,i.type=y,px(r,i,y,u,g)):(r=Ms(l.type,null,u,i,i.mode,g),r.ref=i.ref,r.return=i,i.child=r)}if(y=r.child,!Pf(r,g)){var O=y.memoizedProps;if(l=l.compare,l=l!==null?l:Bo,l(O,u)&&r.ref===i.ref)return pr(r,i,g)}return i.flags|=1,r=lr(y,u),r.ref=i.ref,r.return=i,i.child=r}function px(r,i,l,u,g){if(r!==null){var y=r.memoizedProps;if(Bo(y,u)&&r.ref===i.ref)if(vt=!1,i.pendingProps=u=y,Pf(r,g))(r.flags&131072)!==0&&(vt=!0);else return i.lanes=r.lanes,pr(r,i,g)}return Nf(r,i,l,u,g)}function mx(r,i,l){var u=i.pendingProps,g=u.children,y=r!==null?r.memoizedState:null;if(u.mode==="hidden"){if((i.flags&128)!==0){if(u=y!==null?y.baseLanes|l:l,r!==null){for(g=i.child=r.child,y=0;g!==null;)y=y|g.lanes|g.childLanes,g=g.sibling;i.childLanes=y&~u}else i.childLanes=0,i.child=null;return gx(r,i,u,l)}if((l&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},r!==null&&zs(i,y!==null?y.cachePool:null),y!==null?py(i,y):of(),nx(i);else return i.lanes=i.childLanes=536870912,gx(r,i,y!==null?y.baseLanes|l:l,l)}else y!==null?(zs(i,y.cachePool),py(i,y),Xr(),i.memoizedState=null):(r!==null&&zs(i,null),of(),Xr());return kt(r,i,g,l),i.child}function gx(r,i,l,u){var g=Jd();return g=g===null?null:{parent:dt._currentValue,pool:g},i.memoizedState={baseLanes:l,cachePool:g},r!==null&&zs(i,null),of(),nx(i),r!==null&&Io(r,i,u,!0),null}function Js(r,i){var l=i.ref;if(l===null)r!==null&&r.ref!==null&&(i.flags|=4194816);else{if(typeof l!="function"&&typeof l!="object")throw Error(a(284));(r===null||r.ref!==l)&&(i.flags|=4194816)}}function Nf(r,i,l,u,g){return _a(i),l=cf(r,i,l,u,void 0,g),u=uf(),r!==null&&!vt?(df(r,i,g),pr(r,i,g)):(Me&&u&&Kd(i),i.flags|=1,kt(r,i,l,g),i.child)}function vx(r,i,l,u,g,y){return _a(i),i.updateQueue=null,l=gy(i,u,l,g),my(r),u=uf(),r!==null&&!vt?(df(r,i,y),pr(r,i,y)):(Me&&u&&Kd(i),i.flags|=1,kt(r,i,l,y),i.child)}function yx(r,i,l,u,g){if(_a(i),i.stateNode===null){var y=Oi,O=l.contextType;typeof O=="object"&&O!==null&&(y=Pt(O)),y=new l(u,y),i.memoizedState=y.state!==null&&y.state!==void 0?y.state:null,y.updater=Of,i.stateNode=y,y._reactInternals=i,y=i.stateNode,y.props=u,y.state=i.memoizedState,y.refs={},tf(i),O=l.contextType,y.context=typeof O=="object"&&O!==null?Pt(O):Oi,y.state=i.memoizedState,O=l.getDerivedStateFromProps,typeof O=="function"&&(Af(i,l,O,u),y.state=i.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof y.getSnapshotBeforeUpdate=="function"||typeof y.UNSAFE_componentWillMount!="function"&&typeof y.componentWillMount!="function"||(O=y.state,typeof y.componentWillMount=="function"&&y.componentWillMount(),typeof y.UNSAFE_componentWillMount=="function"&&y.UNSAFE_componentWillMount(),O!==y.state&&Of.enqueueReplaceState(y,y.state,null),Wo(i,u,y,g),Xo(),y.state=i.memoizedState),typeof y.componentDidMount=="function"&&(i.flags|=4194308),u=!0}else if(r===null){y=i.stateNode;var E=i.memoizedProps,_=Ra(l,E);y.props=_;var U=y.context,G=l.contextType;O=Oi,typeof G=="object"&&G!==null&&(O=Pt(G));var X=l.getDerivedStateFromProps;G=typeof X=="function"||typeof y.getSnapshotBeforeUpdate=="function",E=i.pendingProps!==E,G||typeof y.UNSAFE_componentWillReceiveProps!="function"&&typeof y.componentWillReceiveProps!="function"||(E||U!==O)&&ax(i,y,u,O),Hr=!1;var $=i.memoizedState;y.state=$,Wo(i,u,y,g),Xo(),U=i.memoizedState,E||$!==U||Hr?(typeof X=="function"&&(Af(i,l,X,u),U=i.memoizedState),(_=Hr||rx(i,l,_,u,$,U,O))?(G||typeof y.UNSAFE_componentWillMount!="function"&&typeof y.componentWillMount!="function"||(typeof y.componentWillMount=="function"&&y.componentWillMount(),typeof y.UNSAFE_componentWillMount=="function"&&y.UNSAFE_componentWillMount()),typeof y.componentDidMount=="function"&&(i.flags|=4194308)):(typeof y.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=u,i.memoizedState=U),y.props=u,y.state=U,y.context=O,u=_):(typeof y.componentDidMount=="function"&&(i.flags|=4194308),u=!1)}else{y=i.stateNode,nf(r,i),O=i.memoizedProps,G=Ra(l,O),y.props=G,X=i.pendingProps,$=y.context,U=l.contextType,_=Oi,typeof U=="object"&&U!==null&&(_=Pt(U)),E=l.getDerivedStateFromProps,(U=typeof E=="function"||typeof y.getSnapshotBeforeUpdate=="function")||typeof y.UNSAFE_componentWillReceiveProps!="function"&&typeof y.componentWillReceiveProps!="function"||(O!==X||$!==_)&&ax(i,y,u,_),Hr=!1,$=i.memoizedState,y.state=$,Wo(i,u,y,g),Xo();var I=i.memoizedState;O!==X||$!==I||Hr||r!==null&&r.dependencies!==null&&Ps(r.dependencies)?(typeof E=="function"&&(Af(i,l,E,u),I=i.memoizedState),(G=Hr||rx(i,l,G,u,$,I,_)||r!==null&&r.dependencies!==null&&Ps(r.dependencies))?(U||typeof y.UNSAFE_componentWillUpdate!="function"&&typeof y.componentWillUpdate!="function"||(typeof y.componentWillUpdate=="function"&&y.componentWillUpdate(u,I,_),typeof y.UNSAFE_componentWillUpdate=="function"&&y.UNSAFE_componentWillUpdate(u,I,_)),typeof y.componentDidUpdate=="function"&&(i.flags|=4),typeof y.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof y.componentDidUpdate!="function"||O===r.memoizedProps&&$===r.memoizedState||(i.flags|=4),typeof y.getSnapshotBeforeUpdate!="function"||O===r.memoizedProps&&$===r.memoizedState||(i.flags|=1024),i.memoizedProps=u,i.memoizedState=I),y.props=u,y.state=I,y.context=_,u=G):(typeof y.componentDidUpdate!="function"||O===r.memoizedProps&&$===r.memoizedState||(i.flags|=4),typeof y.getSnapshotBeforeUpdate!="function"||O===r.memoizedProps&&$===r.memoizedState||(i.flags|=1024),u=!1)}return y=u,Js(r,i),u=(i.flags&128)!==0,y||u?(y=i.stateNode,l=u&&typeof l.getDerivedStateFromError!="function"?null:y.render(),i.flags|=1,r!==null&&u?(i.child=Ri(i,r.child,null,g),i.child=Ri(i,null,l,g)):kt(r,i,l,g),i.memoizedState=y.state,r=i.child):r=pr(r,i,g),r}function xx(r,i,l,u){return qo(),i.flags|=256,kt(r,i,l,u),i.child}var Ef={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Cf(r){return{baseLanes:r,cachePool:oy()}}function Tf(r,i,l){return r=r!==null?r.childLanes&~l:0,i&&(r|=On),r}function bx(r,i,l){var u=i.pendingProps,g=!1,y=(i.flags&128)!==0,O;if((O=y)||(O=r!==null&&r.memoizedState===null?!1:(ft.current&2)!==0),O&&(g=!0,i.flags&=-129),O=(i.flags&32)!==0,i.flags&=-33,r===null){if(Me){if(g?Vr(i):Xr(),Me){var E=Qe,_;if(_=E){e:{for(_=E,E=Kn;_.nodeType!==8;){if(!E){E=null;break e}if(_=Un(_.nextSibling),_===null){E=null;break e}}E=_}E!==null?(i.memoizedState={dehydrated:E,treeContext:Na!==null?{id:sr,overflow:cr}:null,retryLane:536870912,hydrationErrors:null},_=en(18,null,null,0),_.stateNode=E,_.return=i,i.child=_,Ut=i,Qe=null,_=!0):_=!1}_||Ta(i)}if(E=i.memoizedState,E!==null&&(E=E.dehydrated,E!==null))return hh(E)?i.lanes=32:i.lanes=536870912,null;hr(i)}return E=u.children,u=u.fallback,g?(Xr(),g=i.mode,E=ec({mode:"hidden",children:E},g),u=ka(u,g,l,null),E.return=i,u.return=i,E.sibling=u,i.child=E,g=i.child,g.memoizedState=Cf(l),g.childLanes=Tf(r,O,l),i.memoizedState=Ef,u):(Vr(i),Mf(i,E))}if(_=r.memoizedState,_!==null&&(E=_.dehydrated,E!==null)){if(y)i.flags&256?(Vr(i),i.flags&=-257,i=_f(r,i,l)):i.memoizedState!==null?(Xr(),i.child=r.child,i.flags|=128,i=null):(Xr(),g=u.fallback,E=i.mode,u=ec({mode:"visible",children:u.children},E),g=ka(g,E,l,null),g.flags|=2,u.return=i,g.return=i,u.sibling=g,i.child=u,Ri(i,r.child,null,l),u=i.child,u.memoizedState=Cf(l),u.childLanes=Tf(r,O,l),i.memoizedState=Ef,i=g);else if(Vr(i),hh(E)){if(O=E.nextSibling&&E.nextSibling.dataset,O)var U=O.dgst;O=U,u=Error(a(419)),u.stack="",u.digest=O,$o({value:u,source:null,stack:null}),i=_f(r,i,l)}else if(vt||Io(r,i,l,!1),O=(l&r.childLanes)!==0,vt||O){if(O=He,O!==null&&(u=l&-l,u=(u&42)!==0?1:hd(u),u=(u&(O.suspendedLanes|l))!==0?0:u,u!==0&&u!==_.retryLane))throw _.retryLane=u,Ai(r,u),on(O,r,u),dx;E.data==="$?"||Zf(),i=_f(r,i,l)}else E.data==="$?"?(i.flags|=192,i.child=r.child,i=null):(r=_.treeContext,Qe=Un(E.nextSibling),Ut=i,Me=!0,Ca=null,Kn=!1,r!==null&&(wn[Sn++]=sr,wn[Sn++]=cr,wn[Sn++]=Na,sr=r.id,cr=r.overflow,Na=i),i=Mf(i,u.children),i.flags|=4096);return i}return g?(Xr(),g=u.fallback,E=i.mode,_=r.child,U=_.sibling,u=lr(_,{mode:"hidden",children:u.children}),u.subtreeFlags=_.subtreeFlags&65011712,U!==null?g=lr(U,g):(g=ka(g,E,l,null),g.flags|=2),g.return=i,u.return=i,u.sibling=g,i.child=u,u=g,g=i.child,E=r.child.memoizedState,E===null?E=Cf(l):(_=E.cachePool,_!==null?(U=dt._currentValue,_=_.parent!==U?{parent:U,pool:U}:_):_=oy(),E={baseLanes:E.baseLanes|l,cachePool:_}),g.memoizedState=E,g.childLanes=Tf(r,O,l),i.memoizedState=Ef,u):(Vr(i),l=r.child,r=l.sibling,l=lr(l,{mode:"visible",children:u.children}),l.return=i,l.sibling=null,r!==null&&(O=i.deletions,O===null?(i.deletions=[r],i.flags|=16):O.push(r)),i.child=l,i.memoizedState=null,l)}function Mf(r,i){return i=ec({mode:"visible",children:i},r.mode),i.return=r,r.child=i}function ec(r,i){return r=en(22,r,null,i),r.lanes=0,r.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},r}function _f(r,i,l){return Ri(i,r.child,null,l),r=Mf(i,i.pendingProps.children),r.flags|=2,i.memoizedState=null,r}function jx(r,i,l){r.lanes|=i;var u=r.alternate;u!==null&&(u.lanes|=i),Wd(r.return,i,l)}function Df(r,i,l,u,g){var y=r.memoizedState;y===null?r.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:u,tail:l,tailMode:g}:(y.isBackwards=i,y.rendering=null,y.renderingStartTime=0,y.last=u,y.tail=l,y.tailMode=g)}function wx(r,i,l){var u=i.pendingProps,g=u.revealOrder,y=u.tail;if(kt(r,i,u.children,l),u=ft.current,(u&2)!==0)u=u&1|2,i.flags|=128;else{if(r!==null&&(r.flags&128)!==0)e:for(r=i.child;r!==null;){if(r.tag===13)r.memoizedState!==null&&jx(r,l,i);else if(r.tag===19)jx(r,l,i);else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===i)break e;for(;r.sibling===null;){if(r.return===null||r.return===i)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}u&=1}switch(F(ft,u),g){case"forwards":for(l=i.child,g=null;l!==null;)r=l.alternate,r!==null&&Zs(r)===null&&(g=l),l=l.sibling;l=g,l===null?(g=i.child,i.child=null):(g=l.sibling,l.sibling=null),Df(i,!1,g,l,y);break;case"backwards":for(l=null,g=i.child,i.child=null;g!==null;){if(r=g.alternate,r!==null&&Zs(r)===null){i.child=g;break}r=g.sibling,g.sibling=l,l=g,g=r}Df(i,!0,l,null,y);break;case"together":Df(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function pr(r,i,l){if(r!==null&&(i.dependencies=r.dependencies),Jr|=i.lanes,(l&i.childLanes)===0)if(r!==null){if(Io(r,i,l,!1),(l&i.childLanes)===0)return null}else return null;if(r!==null&&i.child!==r.child)throw Error(a(153));if(i.child!==null){for(r=i.child,l=lr(r,r.pendingProps),i.child=l,l.return=i;r.sibling!==null;)r=r.sibling,l=l.sibling=lr(r,r.pendingProps),l.return=i;l.sibling=null}return i.child}function Pf(r,i){return(r.lanes&i)!==0?!0:(r=r.dependencies,!!(r!==null&&Ps(r)))}function sC(r,i,l){switch(i.tag){case 3:_e(i,i.stateNode.containerInfo),Ir(i,dt,r.memoizedState.cache),qo();break;case 27:case 5:xe(i);break;case 4:_e(i,i.stateNode.containerInfo);break;case 10:Ir(i,i.type,i.memoizedProps.value);break;case 13:var u=i.memoizedState;if(u!==null)return u.dehydrated!==null?(Vr(i),i.flags|=128,null):(l&i.child.childLanes)!==0?bx(r,i,l):(Vr(i),r=pr(r,i,l),r!==null?r.sibling:null);Vr(i);break;case 19:var g=(r.flags&128)!==0;if(u=(l&i.childLanes)!==0,u||(Io(r,i,l,!1),u=(l&i.childLanes)!==0),g){if(u)return wx(r,i,l);i.flags|=128}if(g=i.memoizedState,g!==null&&(g.rendering=null,g.tail=null,g.lastEffect=null),F(ft,ft.current),u)break;return null;case 22:case 23:return i.lanes=0,mx(r,i,l);case 24:Ir(i,dt,r.memoizedState.cache)}return pr(r,i,l)}function Sx(r,i,l){if(r!==null)if(r.memoizedProps!==i.pendingProps)vt=!0;else{if(!Pf(r,l)&&(i.flags&128)===0)return vt=!1,sC(r,i,l);vt=(r.flags&131072)!==0}else vt=!1,Me&&(i.flags&1048576)!==0&&Jv(i,Ds,i.index);switch(i.lanes=0,i.tag){case 16:e:{r=i.pendingProps;var u=i.elementType,g=u._init;if(u=g(u._payload),i.type=u,typeof u=="function")Id(u)?(r=Ra(u,r),i.tag=1,i=yx(null,i,u,r,l)):(i.tag=0,i=Nf(null,i,u,r,l));else{if(u!=null){if(g=u.$$typeof,g===D){i.tag=11,i=fx(null,i,u,r,l);break e}else if(g===B){i.tag=14,i=hx(null,i,u,r,l);break e}}throw i=be(u)||u,Error(a(306,i,""))}}return i;case 0:return Nf(r,i,i.type,i.pendingProps,l);case 1:return u=i.type,g=Ra(u,i.pendingProps),yx(r,i,u,g,l);case 3:e:{if(_e(i,i.stateNode.containerInfo),r===null)throw Error(a(387));u=i.pendingProps;var y=i.memoizedState;g=y.element,nf(r,i),Wo(i,u,null,l);var O=i.memoizedState;if(u=O.cache,Ir(i,dt,u),u!==y.cache&&Zd(i,[dt],l,!0),Xo(),u=O.element,y.isDehydrated)if(y={element:u,isDehydrated:!1,cache:O.cache},i.updateQueue.baseState=y,i.memoizedState=y,i.flags&256){i=xx(r,i,u,l);break e}else if(u!==g){g=bn(Error(a(424)),i),$o(g),i=xx(r,i,u,l);break e}else{switch(r=i.stateNode.containerInfo,r.nodeType){case 9:r=r.body;break;default:r=r.nodeName==="HTML"?r.ownerDocument.body:r}for(Qe=Un(r.firstChild),Ut=i,Me=!0,Ca=null,Kn=!0,l=tx(i,null,u,l),i.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling}else{if(qo(),u===g){i=pr(r,i,l);break e}kt(r,i,u,l)}i=i.child}return i;case 26:return Js(r,i),r===null?(l=Nb(i.type,null,i.pendingProps,null))?i.memoizedState=l:Me||(l=i.type,r=i.pendingProps,u=pc(de.current).createElement(l),u[Dt]=i,u[$t]=r,Et(u,l,r),gt(u),i.stateNode=u):i.memoizedState=Nb(i.type,r.memoizedProps,i.pendingProps,r.memoizedState),null;case 27:return xe(i),r===null&&Me&&(u=i.stateNode=Ab(i.type,i.pendingProps,de.current),Ut=i,Kn=!0,g=Qe,ra(i.type)?(ph=g,Qe=Un(u.firstChild)):Qe=g),kt(r,i,i.pendingProps.children,l),Js(r,i),r===null&&(i.flags|=4194304),i.child;case 5:return r===null&&Me&&((g=u=Qe)&&(u=zC(u,i.type,i.pendingProps,Kn),u!==null?(i.stateNode=u,Ut=i,Qe=Un(u.firstChild),Kn=!1,g=!0):g=!1),g||Ta(i)),xe(i),g=i.type,y=i.pendingProps,O=r!==null?r.memoizedProps:null,u=y.children,uh(g,y)?u=null:O!==null&&uh(g,O)&&(i.flags|=32),i.memoizedState!==null&&(g=cf(r,i,eC,null,null,l),vl._currentValue=g),Js(r,i),kt(r,i,u,l),i.child;case 6:return r===null&&Me&&((r=l=Qe)&&(l=BC(l,i.pendingProps,Kn),l!==null?(i.stateNode=l,Ut=i,Qe=null,r=!0):r=!1),r||Ta(i)),null;case 13:return bx(r,i,l);case 4:return _e(i,i.stateNode.containerInfo),u=i.pendingProps,r===null?i.child=Ri(i,null,u,l):kt(r,i,u,l),i.child;case 11:return fx(r,i,i.type,i.pendingProps,l);case 7:return kt(r,i,i.pendingProps,l),i.child;case 8:return kt(r,i,i.pendingProps.children,l),i.child;case 12:return kt(r,i,i.pendingProps.children,l),i.child;case 10:return u=i.pendingProps,Ir(i,i.type,u.value),kt(r,i,u.children,l),i.child;case 9:return g=i.type._context,u=i.pendingProps.children,_a(i),g=Pt(g),u=u(g),i.flags|=1,kt(r,i,u,l),i.child;case 14:return hx(r,i,i.type,i.pendingProps,l);case 15:return px(r,i,i.type,i.pendingProps,l);case 19:return wx(r,i,l);case 31:return u=i.pendingProps,l=i.mode,u={mode:u.mode,children:u.children},r===null?(l=ec(u,l),l.ref=i.ref,i.child=l,l.return=i,i=l):(l=lr(r.child,u),l.ref=i.ref,i.child=l,l.return=i,i=l),i;case 22:return mx(r,i,l);case 24:return _a(i),u=Pt(dt),r===null?(g=Jd(),g===null&&(g=He,y=Fd(),g.pooledCache=y,y.refCount++,y!==null&&(g.pooledCacheLanes|=l),g=y),i.memoizedState={parent:u,cache:g},tf(i),Ir(i,dt,g)):((r.lanes&l)!==0&&(nf(r,i),Wo(i,null,null,l),Xo()),g=r.memoizedState,y=i.memoizedState,g.parent!==u?(g={parent:u,cache:u},i.memoizedState=g,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=g),Ir(i,dt,u)):(u=y.cache,Ir(i,dt,u),u!==g.cache&&Zd(i,[dt],l,!0))),kt(r,i,i.pendingProps.children,l),i.child;case 29:throw i.pendingProps}throw Error(a(156,i.tag))}function mr(r){r.flags|=4}function Ax(r,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)r.flags&=-16777217;else if(r.flags|=16777216,!_b(i)){if(i=An.current,i!==null&&((Ne&4194048)===Ne?Gn!==null:(Ne&62914560)!==Ne&&(Ne&536870912)===0||i!==Gn))throw Go=ef,ly;r.flags|=8192}}function tc(r,i){i!==null&&(r.flags|=4),r.flags&16384&&(i=r.tag!==22?nv():536870912,r.lanes|=i,Ui|=i)}function nl(r,i){if(!Me)switch(r.tailMode){case"hidden":i=r.tail;for(var l=null;i!==null;)i.alternate!==null&&(l=i),i=i.sibling;l===null?r.tail=null:l.sibling=null;break;case"collapsed":l=r.tail;for(var u=null;l!==null;)l.alternate!==null&&(u=l),l=l.sibling;u===null?i||r.tail===null?r.tail=null:r.tail.sibling=null:u.sibling=null}}function Ze(r){var i=r.alternate!==null&&r.alternate.child===r.child,l=0,u=0;if(i)for(var g=r.child;g!==null;)l|=g.lanes|g.childLanes,u|=g.subtreeFlags&65011712,u|=g.flags&65011712,g.return=r,g=g.sibling;else for(g=r.child;g!==null;)l|=g.lanes|g.childLanes,u|=g.subtreeFlags,u|=g.flags,g.return=r,g=g.sibling;return r.subtreeFlags|=u,r.childLanes=l,i}function cC(r,i,l){var u=i.pendingProps;switch(Gd(i),i.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ze(i),null;case 1:return Ze(i),null;case 3:return l=i.stateNode,u=null,r!==null&&(u=r.memoizedState.cache),i.memoizedState.cache!==u&&(i.flags|=2048),dr(dt),ne(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(r===null||r.child===null)&&(Uo(i)?mr(i):r===null||r.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ny())),Ze(i),null;case 26:return l=i.memoizedState,r===null?(mr(i),l!==null?(Ze(i),Ax(i,l)):(Ze(i),i.flags&=-16777217)):l?l!==r.memoizedState?(mr(i),Ze(i),Ax(i,l)):(Ze(i),i.flags&=-16777217):(r.memoizedProps!==u&&mr(i),Ze(i),i.flags&=-16777217),null;case 27:we(i),l=de.current;var g=i.type;if(r!==null&&i.stateNode!=null)r.memoizedProps!==u&&mr(i);else{if(!u){if(i.stateNode===null)throw Error(a(166));return Ze(i),null}r=ie.current,Uo(i)?ey(i):(r=Ab(g,u,l),i.stateNode=r,mr(i))}return Ze(i),null;case 5:if(we(i),l=i.type,r!==null&&i.stateNode!=null)r.memoizedProps!==u&&mr(i);else{if(!u){if(i.stateNode===null)throw Error(a(166));return Ze(i),null}if(r=ie.current,Uo(i))ey(i);else{switch(g=pc(de.current),r){case 1:r=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:r=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":r=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":r=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":r=g.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof u.is=="string"?g.createElement("select",{is:u.is}):g.createElement("select"),u.multiple?r.multiple=!0:u.size&&(r.size=u.size);break;default:r=typeof u.is=="string"?g.createElement(l,{is:u.is}):g.createElement(l)}}r[Dt]=i,r[$t]=u;e:for(g=i.child;g!==null;){if(g.tag===5||g.tag===6)r.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===i)break e;for(;g.sibling===null;){if(g.return===null||g.return===i)break e;g=g.return}g.sibling.return=g.return,g=g.sibling}i.stateNode=r;e:switch(Et(r,l,u),l){case"button":case"input":case"select":case"textarea":r=!!u.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&mr(i)}}return Ze(i),i.flags&=-16777217,null;case 6:if(r&&i.stateNode!=null)r.memoizedProps!==u&&mr(i);else{if(typeof u!="string"&&i.stateNode===null)throw Error(a(166));if(r=de.current,Uo(i)){if(r=i.stateNode,l=i.memoizedProps,u=null,g=Ut,g!==null)switch(g.tag){case 27:case 5:u=g.memoizedProps}r[Dt]=i,r=!!(r.nodeValue===l||u!==null&&u.suppressHydrationWarning===!0||vb(r.nodeValue,l)),r||Ta(i)}else r=pc(r).createTextNode(u),r[Dt]=i,i.stateNode=r}return Ze(i),null;case 13:if(u=i.memoizedState,r===null||r.memoizedState!==null&&r.memoizedState.dehydrated!==null){if(g=Uo(i),u!==null&&u.dehydrated!==null){if(r===null){if(!g)throw Error(a(318));if(g=i.memoizedState,g=g!==null?g.dehydrated:null,!g)throw Error(a(317));g[Dt]=i}else qo(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Ze(i),g=!1}else g=ny(),r!==null&&r.memoizedState!==null&&(r.memoizedState.hydrationErrors=g),g=!0;if(!g)return i.flags&256?(hr(i),i):(hr(i),null)}if(hr(i),(i.flags&128)!==0)return i.lanes=l,i;if(l=u!==null,r=r!==null&&r.memoizedState!==null,l){u=i.child,g=null,u.alternate!==null&&u.alternate.memoizedState!==null&&u.alternate.memoizedState.cachePool!==null&&(g=u.alternate.memoizedState.cachePool.pool);var y=null;u.memoizedState!==null&&u.memoizedState.cachePool!==null&&(y=u.memoizedState.cachePool.pool),y!==g&&(u.flags|=2048)}return l!==r&&l&&(i.child.flags|=8192),tc(i,i.updateQueue),Ze(i),null;case 4:return ne(),r===null&&ih(i.stateNode.containerInfo),Ze(i),null;case 10:return dr(i.type),Ze(i),null;case 19:if(Y(ft),g=i.memoizedState,g===null)return Ze(i),null;if(u=(i.flags&128)!==0,y=g.rendering,y===null)if(u)nl(g,!1);else{if(Je!==0||r!==null&&(r.flags&128)!==0)for(r=i.child;r!==null;){if(y=Zs(r),y!==null){for(i.flags|=128,nl(g,!1),r=y.updateQueue,i.updateQueue=r,tc(i,r),i.subtreeFlags=0,r=l,l=i.child;l!==null;)Qv(l,r),l=l.sibling;return F(ft,ft.current&1|2),i.child}r=r.sibling}g.tail!==null&&it()>ac&&(i.flags|=128,u=!0,nl(g,!1),i.lanes=4194304)}else{if(!u)if(r=Zs(y),r!==null){if(i.flags|=128,u=!0,r=r.updateQueue,i.updateQueue=r,tc(i,r),nl(g,!0),g.tail===null&&g.tailMode==="hidden"&&!y.alternate&&!Me)return Ze(i),null}else 2*it()-g.renderingStartTime>ac&&l!==536870912&&(i.flags|=128,u=!0,nl(g,!1),i.lanes=4194304);g.isBackwards?(y.sibling=i.child,i.child=y):(r=g.last,r!==null?r.sibling=y:i.child=y,g.last=y)}return g.tail!==null?(i=g.tail,g.rendering=i,g.tail=i.sibling,g.renderingStartTime=it(),i.sibling=null,r=ft.current,F(ft,u?r&1|2:r&1),i):(Ze(i),null);case 22:case 23:return hr(i),lf(),u=i.memoizedState!==null,r!==null?r.memoizedState!==null!==u&&(i.flags|=8192):u&&(i.flags|=8192),u?(l&536870912)!==0&&(i.flags&128)===0&&(Ze(i),i.subtreeFlags&6&&(i.flags|=8192)):Ze(i),l=i.updateQueue,l!==null&&tc(i,l.retryQueue),l=null,r!==null&&r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(l=r.memoizedState.cachePool.pool),u=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(u=i.memoizedState.cachePool.pool),u!==l&&(i.flags|=2048),r!==null&&Y(Da),null;case 24:return l=null,r!==null&&(l=r.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),dr(dt),Ze(i),null;case 25:return null;case 30:return null}throw Error(a(156,i.tag))}function uC(r,i){switch(Gd(i),i.tag){case 1:return r=i.flags,r&65536?(i.flags=r&-65537|128,i):null;case 3:return dr(dt),ne(),r=i.flags,(r&65536)!==0&&(r&128)===0?(i.flags=r&-65537|128,i):null;case 26:case 27:case 5:return we(i),null;case 13:if(hr(i),r=i.memoizedState,r!==null&&r.dehydrated!==null){if(i.alternate===null)throw Error(a(340));qo()}return r=i.flags,r&65536?(i.flags=r&-65537|128,i):null;case 19:return Y(ft),null;case 4:return ne(),null;case 10:return dr(i.type),null;case 22:case 23:return hr(i),lf(),r!==null&&Y(Da),r=i.flags,r&65536?(i.flags=r&-65537|128,i):null;case 24:return dr(dt),null;case 25:return null;default:return null}}function Ox(r,i){switch(Gd(i),i.tag){case 3:dr(dt),ne();break;case 26:case 27:case 5:we(i);break;case 4:ne();break;case 13:hr(i);break;case 19:Y(ft);break;case 10:dr(i.type);break;case 22:case 23:hr(i),lf(),r!==null&&Y(Da);break;case 24:dr(dt)}}function rl(r,i){try{var l=i.updateQueue,u=l!==null?l.lastEffect:null;if(u!==null){var g=u.next;l=g;do{if((l.tag&r)===r){u=void 0;var y=l.create,O=l.inst;u=y(),O.destroy=u}l=l.next}while(l!==g)}}catch(E){qe(i,i.return,E)}}function Wr(r,i,l){try{var u=i.updateQueue,g=u!==null?u.lastEffect:null;if(g!==null){var y=g.next;u=y;do{if((u.tag&r)===r){var O=u.inst,E=O.destroy;if(E!==void 0){O.destroy=void 0,g=i;var _=l,U=E;try{U()}catch(G){qe(g,_,G)}}}u=u.next}while(u!==y)}}catch(G){qe(i,i.return,G)}}function kx(r){var i=r.updateQueue;if(i!==null){var l=r.stateNode;try{hy(i,l)}catch(u){qe(r,r.return,u)}}}function Nx(r,i,l){l.props=Ra(r.type,r.memoizedProps),l.state=r.memoizedState;try{l.componentWillUnmount()}catch(u){qe(r,i,u)}}function al(r,i){try{var l=r.ref;if(l!==null){switch(r.tag){case 26:case 27:case 5:var u=r.stateNode;break;case 30:u=r.stateNode;break;default:u=r.stateNode}typeof l=="function"?r.refCleanup=l(u):l.current=u}}catch(g){qe(r,i,g)}}function Vn(r,i){var l=r.ref,u=r.refCleanup;if(l!==null)if(typeof u=="function")try{u()}catch(g){qe(r,i,g)}finally{r.refCleanup=null,r=r.alternate,r!=null&&(r.refCleanup=null)}else if(typeof l=="function")try{l(null)}catch(g){qe(r,i,g)}else l.current=null}function Ex(r){var i=r.type,l=r.memoizedProps,u=r.stateNode;try{e:switch(i){case"button":case"input":case"select":case"textarea":l.autoFocus&&u.focus();break e;case"img":l.src?u.src=l.src:l.srcSet&&(u.srcset=l.srcSet)}}catch(g){qe(r,r.return,g)}}function Rf(r,i,l){try{var u=r.stateNode;MC(u,r.type,l,i),u[$t]=i}catch(g){qe(r,r.return,g)}}function Cx(r){return r.tag===5||r.tag===3||r.tag===26||r.tag===27&&ra(r.type)||r.tag===4}function zf(r){e:for(;;){for(;r.sibling===null;){if(r.return===null||Cx(r.return))return null;r=r.return}for(r.sibling.return=r.return,r=r.sibling;r.tag!==5&&r.tag!==6&&r.tag!==18;){if(r.tag===27&&ra(r.type)||r.flags&2||r.child===null||r.tag===4)continue e;r.child.return=r,r=r.child}if(!(r.flags&2))return r.stateNode}}function Bf(r,i,l){var u=r.tag;if(u===5||u===6)r=r.stateNode,i?(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l).insertBefore(r,i):(i=l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,i.appendChild(r),l=l._reactRootContainer,l!=null||i.onclick!==null||(i.onclick=hc));else if(u!==4&&(u===27&&ra(r.type)&&(l=r.stateNode,i=null),r=r.child,r!==null))for(Bf(r,i,l),r=r.sibling;r!==null;)Bf(r,i,l),r=r.sibling}function nc(r,i,l){var u=r.tag;if(u===5||u===6)r=r.stateNode,i?l.insertBefore(r,i):l.appendChild(r);else if(u!==4&&(u===27&&ra(r.type)&&(l=r.stateNode),r=r.child,r!==null))for(nc(r,i,l),r=r.sibling;r!==null;)nc(r,i,l),r=r.sibling}function Tx(r){var i=r.stateNode,l=r.memoizedProps;try{for(var u=r.type,g=i.attributes;g.length;)i.removeAttributeNode(g[0]);Et(i,u,l),i[Dt]=r,i[$t]=l}catch(y){qe(r,r.return,y)}}var gr=!1,nt=!1,Lf=!1,Mx=typeof WeakSet=="function"?WeakSet:Set,yt=null;function dC(r,i){if(r=r.containerInfo,sh=bc,r=Iv(r),Rd(r)){if("selectionStart"in r)var l={start:r.selectionStart,end:r.selectionEnd};else e:{l=(l=r.ownerDocument)&&l.defaultView||window;var u=l.getSelection&&l.getSelection();if(u&&u.rangeCount!==0){l=u.anchorNode;var g=u.anchorOffset,y=u.focusNode;u=u.focusOffset;try{l.nodeType,y.nodeType}catch{l=null;break e}var O=0,E=-1,_=-1,U=0,G=0,X=r,$=null;t:for(;;){for(var I;X!==l||g!==0&&X.nodeType!==3||(E=O+g),X!==y||u!==0&&X.nodeType!==3||(_=O+u),X.nodeType===3&&(O+=X.nodeValue.length),(I=X.firstChild)!==null;)$=X,X=I;for(;;){if(X===r)break t;if($===l&&++U===g&&(E=O),$===y&&++G===u&&(_=O),(I=X.nextSibling)!==null)break;X=$,$=X.parentNode}X=I}l=E===-1||_===-1?null:{start:E,end:_}}else l=null}l=l||{start:0,end:0}}else l=null;for(ch={focusedElem:r,selectionRange:l},bc=!1,yt=i;yt!==null;)if(i=yt,r=i.child,(i.subtreeFlags&1024)!==0&&r!==null)r.return=i,yt=r;else for(;yt!==null;){switch(i=yt,y=i.alternate,r=i.flags,i.tag){case 0:break;case 11:case 15:break;case 1:if((r&1024)!==0&&y!==null){r=void 0,l=i,g=y.memoizedProps,y=y.memoizedState,u=l.stateNode;try{var ye=Ra(l.type,g,l.elementType===l.type);r=u.getSnapshotBeforeUpdate(ye,y),u.__reactInternalSnapshotBeforeUpdate=r}catch(fe){qe(l,l.return,fe)}}break;case 3:if((r&1024)!==0){if(r=i.stateNode.containerInfo,l=r.nodeType,l===9)fh(r);else if(l===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":fh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((r&1024)!==0)throw Error(a(163))}if(r=i.sibling,r!==null){r.return=i.return,yt=r;break}yt=i.return}}function _x(r,i,l){var u=l.flags;switch(l.tag){case 0:case 11:case 15:Zr(r,l),u&4&&rl(5,l);break;case 1:if(Zr(r,l),u&4)if(r=l.stateNode,i===null)try{r.componentDidMount()}catch(O){qe(l,l.return,O)}else{var g=Ra(l.type,i.memoizedProps);i=i.memoizedState;try{r.componentDidUpdate(g,i,r.__reactInternalSnapshotBeforeUpdate)}catch(O){qe(l,l.return,O)}}u&64&&kx(l),u&512&&al(l,l.return);break;case 3:if(Zr(r,l),u&64&&(r=l.updateQueue,r!==null)){if(i=null,l.child!==null)switch(l.child.tag){case 27:case 5:i=l.child.stateNode;break;case 1:i=l.child.stateNode}try{hy(r,i)}catch(O){qe(l,l.return,O)}}break;case 27:i===null&&u&4&&Tx(l);case 26:case 5:Zr(r,l),i===null&&u&4&&Ex(l),u&512&&al(l,l.return);break;case 12:Zr(r,l);break;case 13:Zr(r,l),u&4&&Rx(r,l),u&64&&(r=l.memoizedState,r!==null&&(r=r.dehydrated,r!==null&&(l=bC.bind(null,l),LC(r,l))));break;case 22:if(u=l.memoizedState!==null||gr,!u){i=i!==null&&i.memoizedState!==null||nt,g=gr;var y=nt;gr=u,(nt=i)&&!y?Fr(r,l,(l.subtreeFlags&8772)!==0):Zr(r,l),gr=g,nt=y}break;case 30:break;default:Zr(r,l)}}function Dx(r){var i=r.alternate;i!==null&&(r.alternate=null,Dx(i)),r.child=null,r.deletions=null,r.sibling=null,r.tag===5&&(i=r.stateNode,i!==null&&gd(i)),r.stateNode=null,r.return=null,r.dependencies=null,r.memoizedProps=null,r.memoizedState=null,r.pendingProps=null,r.stateNode=null,r.updateQueue=null}var Ve=null,Yt=!1;function vr(r,i,l){for(l=l.child;l!==null;)Px(r,i,l),l=l.sibling}function Px(r,i,l){if(Ft&&typeof Ft.onCommitFiberUnmount=="function")try{Ft.onCommitFiberUnmount(Oo,l)}catch{}switch(l.tag){case 26:nt||Vn(l,i),vr(r,i,l),l.memoizedState?l.memoizedState.count--:l.stateNode&&(l=l.stateNode,l.parentNode.removeChild(l));break;case 27:nt||Vn(l,i);var u=Ve,g=Yt;ra(l.type)&&(Ve=l.stateNode,Yt=!1),vr(r,i,l),hl(l.stateNode),Ve=u,Yt=g;break;case 5:nt||Vn(l,i);case 6:if(u=Ve,g=Yt,Ve=null,vr(r,i,l),Ve=u,Yt=g,Ve!==null)if(Yt)try{(Ve.nodeType===9?Ve.body:Ve.nodeName==="HTML"?Ve.ownerDocument.body:Ve).removeChild(l.stateNode)}catch(y){qe(l,i,y)}else try{Ve.removeChild(l.stateNode)}catch(y){qe(l,i,y)}break;case 18:Ve!==null&&(Yt?(r=Ve,wb(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,l.stateNode),jl(r)):wb(Ve,l.stateNode));break;case 4:u=Ve,g=Yt,Ve=l.stateNode.containerInfo,Yt=!0,vr(r,i,l),Ve=u,Yt=g;break;case 0:case 11:case 14:case 15:nt||Wr(2,l,i),nt||Wr(4,l,i),vr(r,i,l);break;case 1:nt||(Vn(l,i),u=l.stateNode,typeof u.componentWillUnmount=="function"&&Nx(l,i,u)),vr(r,i,l);break;case 21:vr(r,i,l);break;case 22:nt=(u=nt)||l.memoizedState!==null,vr(r,i,l),nt=u;break;default:vr(r,i,l)}}function Rx(r,i){if(i.memoizedState===null&&(r=i.alternate,r!==null&&(r=r.memoizedState,r!==null&&(r=r.dehydrated,r!==null))))try{jl(r)}catch(l){qe(i,i.return,l)}}function fC(r){switch(r.tag){case 13:case 19:var i=r.stateNode;return i===null&&(i=r.stateNode=new Mx),i;case 22:return r=r.stateNode,i=r._retryCache,i===null&&(i=r._retryCache=new Mx),i;default:throw Error(a(435,r.tag))}}function Uf(r,i){var l=fC(r);i.forEach(function(u){var g=jC.bind(null,r,u);l.has(u)||(l.add(u),u.then(g,g))})}function tn(r,i){var l=i.deletions;if(l!==null)for(var u=0;u<l.length;u++){var g=l[u],y=r,O=i,E=O;e:for(;E!==null;){switch(E.tag){case 27:if(ra(E.type)){Ve=E.stateNode,Yt=!1;break e}break;case 5:Ve=E.stateNode,Yt=!1;break e;case 3:case 4:Ve=E.stateNode.containerInfo,Yt=!0;break e}E=E.return}if(Ve===null)throw Error(a(160));Px(y,O,g),Ve=null,Yt=!1,y=g.alternate,y!==null&&(y.return=null),g.return=null}if(i.subtreeFlags&13878)for(i=i.child;i!==null;)zx(i,r),i=i.sibling}var Ln=null;function zx(r,i){var l=r.alternate,u=r.flags;switch(r.tag){case 0:case 11:case 14:case 15:tn(i,r),nn(r),u&4&&(Wr(3,r,r.return),rl(3,r),Wr(5,r,r.return));break;case 1:tn(i,r),nn(r),u&512&&(nt||l===null||Vn(l,l.return)),u&64&&gr&&(r=r.updateQueue,r!==null&&(u=r.callbacks,u!==null&&(l=r.shared.hiddenCallbacks,r.shared.hiddenCallbacks=l===null?u:l.concat(u))));break;case 26:var g=Ln;if(tn(i,r),nn(r),u&512&&(nt||l===null||Vn(l,l.return)),u&4){var y=l!==null?l.memoizedState:null;if(u=r.memoizedState,l===null)if(u===null)if(r.stateNode===null){e:{u=r.type,l=r.memoizedProps,g=g.ownerDocument||g;t:switch(u){case"title":y=g.getElementsByTagName("title")[0],(!y||y[Eo]||y[Dt]||y.namespaceURI==="http://www.w3.org/2000/svg"||y.hasAttribute("itemprop"))&&(y=g.createElement(u),g.head.insertBefore(y,g.querySelector("head > title"))),Et(y,u,l),y[Dt]=r,gt(y),u=y;break e;case"link":var O=Tb("link","href",g).get(u+(l.href||""));if(O){for(var E=0;E<O.length;E++)if(y=O[E],y.getAttribute("href")===(l.href==null||l.href===""?null:l.href)&&y.getAttribute("rel")===(l.rel==null?null:l.rel)&&y.getAttribute("title")===(l.title==null?null:l.title)&&y.getAttribute("crossorigin")===(l.crossOrigin==null?null:l.crossOrigin)){O.splice(E,1);break t}}y=g.createElement(u),Et(y,u,l),g.head.appendChild(y);break;case"meta":if(O=Tb("meta","content",g).get(u+(l.content||""))){for(E=0;E<O.length;E++)if(y=O[E],y.getAttribute("content")===(l.content==null?null:""+l.content)&&y.getAttribute("name")===(l.name==null?null:l.name)&&y.getAttribute("property")===(l.property==null?null:l.property)&&y.getAttribute("http-equiv")===(l.httpEquiv==null?null:l.httpEquiv)&&y.getAttribute("charset")===(l.charSet==null?null:l.charSet)){O.splice(E,1);break t}}y=g.createElement(u),Et(y,u,l),g.head.appendChild(y);break;default:throw Error(a(468,u))}y[Dt]=r,gt(y),u=y}r.stateNode=u}else Mb(g,r.type,r.stateNode);else r.stateNode=Cb(g,u,r.memoizedProps);else y!==u?(y===null?l.stateNode!==null&&(l=l.stateNode,l.parentNode.removeChild(l)):y.count--,u===null?Mb(g,r.type,r.stateNode):Cb(g,u,r.memoizedProps)):u===null&&r.stateNode!==null&&Rf(r,r.memoizedProps,l.memoizedProps)}break;case 27:tn(i,r),nn(r),u&512&&(nt||l===null||Vn(l,l.return)),l!==null&&u&4&&Rf(r,r.memoizedProps,l.memoizedProps);break;case 5:if(tn(i,r),nn(r),u&512&&(nt||l===null||Vn(l,l.return)),r.flags&32){g=r.stateNode;try{vi(g,"")}catch(I){qe(r,r.return,I)}}u&4&&r.stateNode!=null&&(g=r.memoizedProps,Rf(r,g,l!==null?l.memoizedProps:g)),u&1024&&(Lf=!0);break;case 6:if(tn(i,r),nn(r),u&4){if(r.stateNode===null)throw Error(a(162));u=r.memoizedProps,l=r.stateNode;try{l.nodeValue=u}catch(I){qe(r,r.return,I)}}break;case 3:if(vc=null,g=Ln,Ln=mc(i.containerInfo),tn(i,r),Ln=g,nn(r),u&4&&l!==null&&l.memoizedState.isDehydrated)try{jl(i.containerInfo)}catch(I){qe(r,r.return,I)}Lf&&(Lf=!1,Bx(r));break;case 4:u=Ln,Ln=mc(r.stateNode.containerInfo),tn(i,r),nn(r),Ln=u;break;case 12:tn(i,r),nn(r);break;case 13:tn(i,r),nn(r),r.child.flags&8192&&r.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Kf=it()),u&4&&(u=r.updateQueue,u!==null&&(r.updateQueue=null,Uf(r,u)));break;case 22:g=r.memoizedState!==null;var _=l!==null&&l.memoizedState!==null,U=gr,G=nt;if(gr=U||g,nt=G||_,tn(i,r),nt=G,gr=U,nn(r),u&8192)e:for(i=r.stateNode,i._visibility=g?i._visibility&-2:i._visibility|1,g&&(l===null||_||gr||nt||za(r)),l=null,i=r;;){if(i.tag===5||i.tag===26){if(l===null){_=l=i;try{if(y=_.stateNode,g)O=y.style,typeof O.setProperty=="function"?O.setProperty("display","none","important"):O.display="none";else{E=_.stateNode;var X=_.memoizedProps.style,$=X!=null&&X.hasOwnProperty("display")?X.display:null;E.style.display=$==null||typeof $=="boolean"?"":(""+$).trim()}}catch(I){qe(_,_.return,I)}}}else if(i.tag===6){if(l===null){_=i;try{_.stateNode.nodeValue=g?"":_.memoizedProps}catch(I){qe(_,_.return,I)}}}else if((i.tag!==22&&i.tag!==23||i.memoizedState===null||i===r)&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===r)break e;for(;i.sibling===null;){if(i.return===null||i.return===r)break e;l===i&&(l=null),i=i.return}l===i&&(l=null),i.sibling.return=i.return,i=i.sibling}u&4&&(u=r.updateQueue,u!==null&&(l=u.retryQueue,l!==null&&(u.retryQueue=null,Uf(r,l))));break;case 19:tn(i,r),nn(r),u&4&&(u=r.updateQueue,u!==null&&(r.updateQueue=null,Uf(r,u)));break;case 30:break;case 21:break;default:tn(i,r),nn(r)}}function nn(r){var i=r.flags;if(i&2){try{for(var l,u=r.return;u!==null;){if(Cx(u)){l=u;break}u=u.return}if(l==null)throw Error(a(160));switch(l.tag){case 27:var g=l.stateNode,y=zf(r);nc(r,y,g);break;case 5:var O=l.stateNode;l.flags&32&&(vi(O,""),l.flags&=-33);var E=zf(r);nc(r,E,O);break;case 3:case 4:var _=l.stateNode.containerInfo,U=zf(r);Bf(r,U,_);break;default:throw Error(a(161))}}catch(G){qe(r,r.return,G)}r.flags&=-3}i&4096&&(r.flags&=-4097)}function Bx(r){if(r.subtreeFlags&1024)for(r=r.child;r!==null;){var i=r;Bx(i),i.tag===5&&i.flags&1024&&i.stateNode.reset(),r=r.sibling}}function Zr(r,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)_x(r,i.alternate,i),i=i.sibling}function za(r){for(r=r.child;r!==null;){var i=r;switch(i.tag){case 0:case 11:case 14:case 15:Wr(4,i,i.return),za(i);break;case 1:Vn(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&Nx(i,i.return,l),za(i);break;case 27:hl(i.stateNode);case 26:case 5:Vn(i,i.return),za(i);break;case 22:i.memoizedState===null&&za(i);break;case 30:za(i);break;default:za(i)}r=r.sibling}}function Fr(r,i,l){for(l=l&&(i.subtreeFlags&8772)!==0,i=i.child;i!==null;){var u=i.alternate,g=r,y=i,O=y.flags;switch(y.tag){case 0:case 11:case 15:Fr(g,y,l),rl(4,y);break;case 1:if(Fr(g,y,l),u=y,g=u.stateNode,typeof g.componentDidMount=="function")try{g.componentDidMount()}catch(U){qe(u,u.return,U)}if(u=y,g=u.updateQueue,g!==null){var E=u.stateNode;try{var _=g.shared.hiddenCallbacks;if(_!==null)for(g.shared.hiddenCallbacks=null,g=0;g<_.length;g++)fy(_[g],E)}catch(U){qe(u,u.return,U)}}l&&O&64&&kx(y),al(y,y.return);break;case 27:Tx(y);case 26:case 5:Fr(g,y,l),l&&u===null&&O&4&&Ex(y),al(y,y.return);break;case 12:Fr(g,y,l);break;case 13:Fr(g,y,l),l&&O&4&&Rx(g,y);break;case 22:y.memoizedState===null&&Fr(g,y,l),al(y,y.return);break;case 30:break;default:Fr(g,y,l)}i=i.sibling}}function qf(r,i){var l=null;r!==null&&r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(l=r.memoizedState.cachePool.pool),r=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(r=i.memoizedState.cachePool.pool),r!==l&&(r!=null&&r.refCount++,l!=null&&Ho(l))}function $f(r,i){r=null,i.alternate!==null&&(r=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==r&&(i.refCount++,r!=null&&Ho(r))}function Xn(r,i,l,u){if(i.subtreeFlags&10256)for(i=i.child;i!==null;)Lx(r,i,l,u),i=i.sibling}function Lx(r,i,l,u){var g=i.flags;switch(i.tag){case 0:case 11:case 15:Xn(r,i,l,u),g&2048&&rl(9,i);break;case 1:Xn(r,i,l,u);break;case 3:Xn(r,i,l,u),g&2048&&(r=null,i.alternate!==null&&(r=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==r&&(i.refCount++,r!=null&&Ho(r)));break;case 12:if(g&2048){Xn(r,i,l,u),r=i.stateNode;try{var y=i.memoizedProps,O=y.id,E=y.onPostCommit;typeof E=="function"&&E(O,i.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(_){qe(i,i.return,_)}}else Xn(r,i,l,u);break;case 13:Xn(r,i,l,u);break;case 23:break;case 22:y=i.stateNode,O=i.alternate,i.memoizedState!==null?y._visibility&2?Xn(r,i,l,u):il(r,i):y._visibility&2?Xn(r,i,l,u):(y._visibility|=2,zi(r,i,l,u,(i.subtreeFlags&10256)!==0)),g&2048&&qf(O,i);break;case 24:Xn(r,i,l,u),g&2048&&$f(i.alternate,i);break;default:Xn(r,i,l,u)}}function zi(r,i,l,u,g){for(g=g&&(i.subtreeFlags&10256)!==0,i=i.child;i!==null;){var y=r,O=i,E=l,_=u,U=O.flags;switch(O.tag){case 0:case 11:case 15:zi(y,O,E,_,g),rl(8,O);break;case 23:break;case 22:var G=O.stateNode;O.memoizedState!==null?G._visibility&2?zi(y,O,E,_,g):il(y,O):(G._visibility|=2,zi(y,O,E,_,g)),g&&U&2048&&qf(O.alternate,O);break;case 24:zi(y,O,E,_,g),g&&U&2048&&$f(O.alternate,O);break;default:zi(y,O,E,_,g)}i=i.sibling}}function il(r,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var l=r,u=i,g=u.flags;switch(u.tag){case 22:il(l,u),g&2048&&qf(u.alternate,u);break;case 24:il(l,u),g&2048&&$f(u.alternate,u);break;default:il(l,u)}i=i.sibling}}var ol=8192;function Bi(r){if(r.subtreeFlags&ol)for(r=r.child;r!==null;)Ux(r),r=r.sibling}function Ux(r){switch(r.tag){case 26:Bi(r),r.flags&ol&&r.memoizedState!==null&&FC(Ln,r.memoizedState,r.memoizedProps);break;case 5:Bi(r);break;case 3:case 4:var i=Ln;Ln=mc(r.stateNode.containerInfo),Bi(r),Ln=i;break;case 22:r.memoizedState===null&&(i=r.alternate,i!==null&&i.memoizedState!==null?(i=ol,ol=16777216,Bi(r),ol=i):Bi(r));break;default:Bi(r)}}function qx(r){var i=r.alternate;if(i!==null&&(r=i.child,r!==null)){i.child=null;do i=r.sibling,r.sibling=null,r=i;while(r!==null)}}function ll(r){var i=r.deletions;if((r.flags&16)!==0){if(i!==null)for(var l=0;l<i.length;l++){var u=i[l];yt=u,Ix(u,r)}qx(r)}if(r.subtreeFlags&10256)for(r=r.child;r!==null;)$x(r),r=r.sibling}function $x(r){switch(r.tag){case 0:case 11:case 15:ll(r),r.flags&2048&&Wr(9,r,r.return);break;case 3:ll(r);break;case 12:ll(r);break;case 22:var i=r.stateNode;r.memoizedState!==null&&i._visibility&2&&(r.return===null||r.return.tag!==13)?(i._visibility&=-3,rc(r)):ll(r);break;default:ll(r)}}function rc(r){var i=r.deletions;if((r.flags&16)!==0){if(i!==null)for(var l=0;l<i.length;l++){var u=i[l];yt=u,Ix(u,r)}qx(r)}for(r=r.child;r!==null;){switch(i=r,i.tag){case 0:case 11:case 15:Wr(8,i,i.return),rc(i);break;case 22:l=i.stateNode,l._visibility&2&&(l._visibility&=-3,rc(i));break;default:rc(i)}r=r.sibling}}function Ix(r,i){for(;yt!==null;){var l=yt;switch(l.tag){case 0:case 11:case 15:Wr(8,l,i);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var u=l.memoizedState.cachePool.pool;u!=null&&u.refCount++}break;case 24:Ho(l.memoizedState.cache)}if(u=l.child,u!==null)u.return=l,yt=u;else e:for(l=r;yt!==null;){u=yt;var g=u.sibling,y=u.return;if(Dx(u),u===l){yt=null;break e}if(g!==null){g.return=y,yt=g;break e}yt=y}}}var hC={getCacheForType:function(r){var i=Pt(dt),l=i.data.get(r);return l===void 0&&(l=r(),i.data.set(r,l)),l}},pC=typeof WeakMap=="function"?WeakMap:Map,De=0,He=null,Oe=null,Ne=0,Pe=0,rn=null,Qr=!1,Li=!1,If=!1,yr=0,Je=0,Jr=0,Ba=0,Hf=0,On=0,Ui=0,sl=null,Kt=null,Yf=!1,Kf=0,ac=1/0,ic=null,ea=null,Nt=0,ta=null,qi=null,$i=0,Gf=0,Vf=null,Hx=null,cl=0,Xf=null;function an(){if((De&2)!==0&&Ne!==0)return Ne&-Ne;if(H.T!==null){var r=Ei;return r!==0?r:th()}return iv()}function Yx(){On===0&&(On=(Ne&536870912)===0||Me?tv():536870912);var r=An.current;return r!==null&&(r.flags|=32),On}function on(r,i,l){(r===He&&(Pe===2||Pe===9)||r.cancelPendingCommit!==null)&&(Ii(r,0),na(r,Ne,On,!1)),No(r,l),((De&2)===0||r!==He)&&(r===He&&((De&2)===0&&(Ba|=l),Je===4&&na(r,Ne,On,!1)),Wn(r))}function Kx(r,i,l){if((De&6)!==0)throw Error(a(327));var u=!l&&(i&124)===0&&(i&r.expiredLanes)===0||ko(r,i),g=u?vC(r,i):Ff(r,i,!0),y=u;do{if(g===0){Li&&!u&&na(r,i,0,!1);break}else{if(l=r.current.alternate,y&&!mC(l)){g=Ff(r,i,!1),y=!1;continue}if(g===2){if(y=i,r.errorRecoveryDisabledLanes&y)var O=0;else O=r.pendingLanes&-536870913,O=O!==0?O:O&536870912?536870912:0;if(O!==0){i=O;e:{var E=r;g=sl;var _=E.current.memoizedState.isDehydrated;if(_&&(Ii(E,O).flags|=256),O=Ff(E,O,!1),O!==2){if(If&&!_){E.errorRecoveryDisabledLanes|=y,Ba|=y,g=4;break e}y=Kt,Kt=g,y!==null&&(Kt===null?Kt=y:Kt.push.apply(Kt,y))}g=O}if(y=!1,g!==2)continue}}if(g===1){Ii(r,0),na(r,i,0,!0);break}e:{switch(u=r,y=g,y){case 0:case 1:throw Error(a(345));case 4:if((i&4194048)!==i)break;case 6:na(u,i,On,!Qr);break e;case 2:Kt=null;break;case 3:case 5:break;default:throw Error(a(329))}if((i&62914560)===i&&(g=Kf+300-it(),10<g)){if(na(u,i,On,!Qr),gs(u,0,!0)!==0)break e;u.timeoutHandle=bb(Gx.bind(null,u,l,Kt,ic,Yf,i,On,Ba,Ui,Qr,y,2,-0,0),g);break e}Gx(u,l,Kt,ic,Yf,i,On,Ba,Ui,Qr,y,0,-0,0)}}break}while(!0);Wn(r)}function Gx(r,i,l,u,g,y,O,E,_,U,G,X,$,I){if(r.timeoutHandle=-1,X=i.subtreeFlags,(X&8192||(X&16785408)===16785408)&&(gl={stylesheets:null,count:0,unsuspend:ZC},Ux(i),X=QC(),X!==null)){r.cancelPendingCommit=X(Jx.bind(null,r,i,y,l,u,g,O,E,_,G,1,$,I)),na(r,y,O,!U);return}Jx(r,i,y,l,u,g,O,E,_)}function mC(r){for(var i=r;;){var l=i.tag;if((l===0||l===11||l===15)&&i.flags&16384&&(l=i.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var u=0;u<l.length;u++){var g=l[u],y=g.getSnapshot;g=g.value;try{if(!Jt(y(),g))return!1}catch{return!1}}if(l=i.child,i.subtreeFlags&16384&&l!==null)l.return=i,i=l;else{if(i===r)break;for(;i.sibling===null;){if(i.return===null||i.return===r)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function na(r,i,l,u){i&=~Hf,i&=~Ba,r.suspendedLanes|=i,r.pingedLanes&=~i,u&&(r.warmLanes|=i),u=r.expirationTimes;for(var g=i;0<g;){var y=31-Qt(g),O=1<<y;u[y]=-1,g&=~O}l!==0&&rv(r,l,i)}function oc(){return(De&6)===0?(ul(0),!1):!0}function Wf(){if(Oe!==null){if(Pe===0)var r=Oe.return;else r=Oe,ur=Ma=null,ff(r),Pi=null,el=0,r=Oe;for(;r!==null;)Ox(r.alternate,r),r=r.return;Oe=null}}function Ii(r,i){var l=r.timeoutHandle;l!==-1&&(r.timeoutHandle=-1,DC(l)),l=r.cancelPendingCommit,l!==null&&(r.cancelPendingCommit=null,l()),Wf(),He=r,Oe=l=lr(r.current,null),Ne=i,Pe=0,rn=null,Qr=!1,Li=ko(r,i),If=!1,Ui=On=Hf=Ba=Jr=Je=0,Kt=sl=null,Yf=!1,(i&8)!==0&&(i|=i&32);var u=r.entangledLanes;if(u!==0)for(r=r.entanglements,u&=i;0<u;){var g=31-Qt(u),y=1<<g;i|=r[g],u&=~y}return yr=i,Es(),l}function Vx(r,i){Se=null,H.H=Vs,i===Ko||i===Bs?(i=uy(),Pe=3):i===ly?(i=uy(),Pe=4):Pe=i===dx?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,rn=i,Oe===null&&(Je=1,Qs(r,bn(i,r.current)))}function Xx(){var r=H.H;return H.H=Vs,r===null?Vs:r}function Wx(){var r=H.A;return H.A=hC,r}function Zf(){Je=4,Qr||(Ne&4194048)!==Ne&&An.current!==null||(Li=!0),(Jr&134217727)===0&&(Ba&134217727)===0||He===null||na(He,Ne,On,!1)}function Ff(r,i,l){var u=De;De|=2;var g=Xx(),y=Wx();(He!==r||Ne!==i)&&(ic=null,Ii(r,i)),i=!1;var O=Je;e:do try{if(Pe!==0&&Oe!==null){var E=Oe,_=rn;switch(Pe){case 8:Wf(),O=6;break e;case 3:case 2:case 9:case 6:An.current===null&&(i=!0);var U=Pe;if(Pe=0,rn=null,Hi(r,E,_,U),l&&Li){O=0;break e}break;default:U=Pe,Pe=0,rn=null,Hi(r,E,_,U)}}gC(),O=Je;break}catch(G){Vx(r,G)}while(!0);return i&&r.shellSuspendCounter++,ur=Ma=null,De=u,H.H=g,H.A=y,Oe===null&&(He=null,Ne=0,Es()),O}function gC(){for(;Oe!==null;)Zx(Oe)}function vC(r,i){var l=De;De|=2;var u=Xx(),g=Wx();He!==r||Ne!==i?(ic=null,ac=it()+500,Ii(r,i)):Li=ko(r,i);e:do try{if(Pe!==0&&Oe!==null){i=Oe;var y=rn;t:switch(Pe){case 1:Pe=0,rn=null,Hi(r,i,y,1);break;case 2:case 9:if(sy(y)){Pe=0,rn=null,Fx(i);break}i=function(){Pe!==2&&Pe!==9||He!==r||(Pe=7),Wn(r)},y.then(i,i);break e;case 3:Pe=7;break e;case 4:Pe=5;break e;case 7:sy(y)?(Pe=0,rn=null,Fx(i)):(Pe=0,rn=null,Hi(r,i,y,7));break;case 5:var O=null;switch(Oe.tag){case 26:O=Oe.memoizedState;case 5:case 27:var E=Oe;if(!O||_b(O)){Pe=0,rn=null;var _=E.sibling;if(_!==null)Oe=_;else{var U=E.return;U!==null?(Oe=U,lc(U)):Oe=null}break t}}Pe=0,rn=null,Hi(r,i,y,5);break;case 6:Pe=0,rn=null,Hi(r,i,y,6);break;case 8:Wf(),Je=6;break e;default:throw Error(a(462))}}yC();break}catch(G){Vx(r,G)}while(!0);return ur=Ma=null,H.H=u,H.A=g,De=l,Oe!==null?0:(He=null,Ne=0,Es(),Je)}function yC(){for(;Oe!==null&&!Ot();)Zx(Oe)}function Zx(r){var i=Sx(r.alternate,r,yr);r.memoizedProps=r.pendingProps,i===null?lc(r):Oe=i}function Fx(r){var i=r,l=i.alternate;switch(i.tag){case 15:case 0:i=vx(l,i,i.pendingProps,i.type,void 0,Ne);break;case 11:i=vx(l,i,i.pendingProps,i.type.render,i.ref,Ne);break;case 5:ff(i);default:Ox(l,i),i=Oe=Qv(i,yr),i=Sx(l,i,yr)}r.memoizedProps=r.pendingProps,i===null?lc(r):Oe=i}function Hi(r,i,l,u){ur=Ma=null,ff(i),Pi=null,el=0;var g=i.return;try{if(lC(r,g,i,l,Ne)){Je=1,Qs(r,bn(l,r.current)),Oe=null;return}}catch(y){if(g!==null)throw Oe=g,y;Je=1,Qs(r,bn(l,r.current)),Oe=null;return}i.flags&32768?(Me||u===1?r=!0:Li||(Ne&536870912)!==0?r=!1:(Qr=r=!0,(u===2||u===9||u===3||u===6)&&(u=An.current,u!==null&&u.tag===13&&(u.flags|=16384))),Qx(i,r)):lc(i)}function lc(r){var i=r;do{if((i.flags&32768)!==0){Qx(i,Qr);return}r=i.return;var l=cC(i.alternate,i,yr);if(l!==null){Oe=l;return}if(i=i.sibling,i!==null){Oe=i;return}Oe=i=r}while(i!==null);Je===0&&(Je=5)}function Qx(r,i){do{var l=uC(r.alternate,r);if(l!==null){l.flags&=32767,Oe=l;return}if(l=r.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!i&&(r=r.sibling,r!==null)){Oe=r;return}Oe=r=l}while(r!==null);Je=6,Oe=null}function Jx(r,i,l,u,g,y,O,E,_){r.cancelPendingCommit=null;do sc();while(Nt!==0);if((De&6)!==0)throw Error(a(327));if(i!==null){if(i===r.current)throw Error(a(177));if(y=i.lanes|i.childLanes,y|=qd,ZN(r,l,y,O,E,_),r===He&&(Oe=He=null,Ne=0),qi=i,ta=r,$i=l,Gf=y,Vf=g,Hx=u,(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?(r.callbackNode=null,r.callbackPriority=0,wC(hs,function(){return ab(),null})):(r.callbackNode=null,r.callbackPriority=0),u=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||u){u=H.T,H.T=null,g=Q.p,Q.p=2,O=De,De|=4;try{dC(r,i,l)}finally{De=O,Q.p=g,H.T=u}}Nt=1,eb(),tb(),nb()}}function eb(){if(Nt===1){Nt=0;var r=ta,i=qi,l=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||l){l=H.T,H.T=null;var u=Q.p;Q.p=2;var g=De;De|=4;try{zx(i,r);var y=ch,O=Iv(r.containerInfo),E=y.focusedElem,_=y.selectionRange;if(O!==E&&E&&E.ownerDocument&&$v(E.ownerDocument.documentElement,E)){if(_!==null&&Rd(E)){var U=_.start,G=_.end;if(G===void 0&&(G=U),"selectionStart"in E)E.selectionStart=U,E.selectionEnd=Math.min(G,E.value.length);else{var X=E.ownerDocument||document,$=X&&X.defaultView||window;if($.getSelection){var I=$.getSelection(),ye=E.textContent.length,fe=Math.min(_.start,ye),Le=_.end===void 0?fe:Math.min(_.end,ye);!I.extend&&fe>Le&&(O=Le,Le=fe,fe=O);var z=qv(E,fe),P=qv(E,Le);if(z&&P&&(I.rangeCount!==1||I.anchorNode!==z.node||I.anchorOffset!==z.offset||I.focusNode!==P.node||I.focusOffset!==P.offset)){var L=X.createRange();L.setStart(z.node,z.offset),I.removeAllRanges(),fe>Le?(I.addRange(L),I.extend(P.node,P.offset)):(L.setEnd(P.node,P.offset),I.addRange(L))}}}}for(X=[],I=E;I=I.parentNode;)I.nodeType===1&&X.push({element:I,left:I.scrollLeft,top:I.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<X.length;E++){var V=X[E];V.element.scrollLeft=V.left,V.element.scrollTop=V.top}}bc=!!sh,ch=sh=null}finally{De=g,Q.p=u,H.T=l}}r.current=i,Nt=2}}function tb(){if(Nt===2){Nt=0;var r=ta,i=qi,l=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||l){l=H.T,H.T=null;var u=Q.p;Q.p=2;var g=De;De|=4;try{_x(r,i.alternate,i)}finally{De=g,Q.p=u,H.T=l}}Nt=3}}function nb(){if(Nt===4||Nt===3){Nt=0,mt();var r=ta,i=qi,l=$i,u=Hx;(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?Nt=5:(Nt=0,qi=ta=null,rb(r,r.pendingLanes));var g=r.pendingLanes;if(g===0&&(ea=null),pd(l),i=i.stateNode,Ft&&typeof Ft.onCommitFiberRoot=="function")try{Ft.onCommitFiberRoot(Oo,i,void 0,(i.current.flags&128)===128)}catch{}if(u!==null){i=H.T,g=Q.p,Q.p=2,H.T=null;try{for(var y=r.onRecoverableError,O=0;O<u.length;O++){var E=u[O];y(E.value,{componentStack:E.stack})}}finally{H.T=i,Q.p=g}}($i&3)!==0&&sc(),Wn(r),g=r.pendingLanes,(l&4194090)!==0&&(g&42)!==0?r===Xf?cl++:(cl=0,Xf=r):cl=0,ul(0)}}function rb(r,i){(r.pooledCacheLanes&=i)===0&&(i=r.pooledCache,i!=null&&(r.pooledCache=null,Ho(i)))}function sc(r){return eb(),tb(),nb(),ab()}function ab(){if(Nt!==5)return!1;var r=ta,i=Gf;Gf=0;var l=pd($i),u=H.T,g=Q.p;try{Q.p=32>l?32:l,H.T=null,l=Vf,Vf=null;var y=ta,O=$i;if(Nt=0,qi=ta=null,$i=0,(De&6)!==0)throw Error(a(331));var E=De;if(De|=4,$x(y.current),Lx(y,y.current,O,l),De=E,ul(0,!1),Ft&&typeof Ft.onPostCommitFiberRoot=="function")try{Ft.onPostCommitFiberRoot(Oo,y)}catch{}return!0}finally{Q.p=g,H.T=u,rb(r,i)}}function ib(r,i,l){i=bn(l,i),i=kf(r.stateNode,i,2),r=Kr(r,i,2),r!==null&&(No(r,2),Wn(r))}function qe(r,i,l){if(r.tag===3)ib(r,r,l);else for(;i!==null;){if(i.tag===3){ib(i,r,l);break}else if(i.tag===1){var u=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(ea===null||!ea.has(u))){r=bn(l,r),l=cx(2),u=Kr(i,l,2),u!==null&&(ux(l,u,i,r),No(u,2),Wn(u));break}}i=i.return}}function Qf(r,i,l){var u=r.pingCache;if(u===null){u=r.pingCache=new pC;var g=new Set;u.set(i,g)}else g=u.get(i),g===void 0&&(g=new Set,u.set(i,g));g.has(l)||(If=!0,g.add(l),r=xC.bind(null,r,i,l),i.then(r,r))}function xC(r,i,l){var u=r.pingCache;u!==null&&u.delete(i),r.pingedLanes|=r.suspendedLanes&l,r.warmLanes&=~l,He===r&&(Ne&l)===l&&(Je===4||Je===3&&(Ne&62914560)===Ne&&300>it()-Kf?(De&2)===0&&Ii(r,0):Hf|=l,Ui===Ne&&(Ui=0)),Wn(r)}function ob(r,i){i===0&&(i=nv()),r=Ai(r,i),r!==null&&(No(r,i),Wn(r))}function bC(r){var i=r.memoizedState,l=0;i!==null&&(l=i.retryLane),ob(r,l)}function jC(r,i){var l=0;switch(r.tag){case 13:var u=r.stateNode,g=r.memoizedState;g!==null&&(l=g.retryLane);break;case 19:u=r.stateNode;break;case 22:u=r.stateNode._retryCache;break;default:throw Error(a(314))}u!==null&&u.delete(i),ob(r,l)}function wC(r,i){return at(r,i)}var cc=null,Yi=null,Jf=!1,uc=!1,eh=!1,La=0;function Wn(r){r!==Yi&&r.next===null&&(Yi===null?cc=Yi=r:Yi=Yi.next=r),uc=!0,Jf||(Jf=!0,AC())}function ul(r,i){if(!eh&&uc){eh=!0;do for(var l=!1,u=cc;u!==null;){if(r!==0){var g=u.pendingLanes;if(g===0)var y=0;else{var O=u.suspendedLanes,E=u.pingedLanes;y=(1<<31-Qt(42|r)+1)-1,y&=g&~(O&~E),y=y&201326741?y&201326741|1:y?y|2:0}y!==0&&(l=!0,ub(u,y))}else y=Ne,y=gs(u,u===He?y:0,u.cancelPendingCommit!==null||u.timeoutHandle!==-1),(y&3)===0||ko(u,y)||(l=!0,ub(u,y));u=u.next}while(l);eh=!1}}function SC(){lb()}function lb(){uc=Jf=!1;var r=0;La!==0&&(_C()&&(r=La),La=0);for(var i=it(),l=null,u=cc;u!==null;){var g=u.next,y=sb(u,i);y===0?(u.next=null,l===null?cc=g:l.next=g,g===null&&(Yi=l)):(l=u,(r!==0||(y&3)!==0)&&(uc=!0)),u=g}ul(r)}function sb(r,i){for(var l=r.suspendedLanes,u=r.pingedLanes,g=r.expirationTimes,y=r.pendingLanes&-62914561;0<y;){var O=31-Qt(y),E=1<<O,_=g[O];_===-1?((E&l)===0||(E&u)!==0)&&(g[O]=WN(E,i)):_<=i&&(r.expiredLanes|=E),y&=~E}if(i=He,l=Ne,l=gs(r,r===i?l:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),u=r.callbackNode,l===0||r===i&&(Pe===2||Pe===9)||r.cancelPendingCommit!==null)return u!==null&&u!==null&&Ee(u),r.callbackNode=null,r.callbackPriority=0;if((l&3)===0||ko(r,l)){if(i=l&-l,i===r.callbackPriority)return i;switch(u!==null&&Ee(u),pd(l)){case 2:case 8:l=Ao;break;case 32:l=hs;break;case 268435456:l=ev;break;default:l=hs}return u=cb.bind(null,r),l=at(l,u),r.callbackPriority=i,r.callbackNode=l,i}return u!==null&&u!==null&&Ee(u),r.callbackPriority=2,r.callbackNode=null,2}function cb(r,i){if(Nt!==0&&Nt!==5)return r.callbackNode=null,r.callbackPriority=0,null;var l=r.callbackNode;if(sc()&&r.callbackNode!==l)return null;var u=Ne;return u=gs(r,r===He?u:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),u===0?null:(Kx(r,u,i),sb(r,it()),r.callbackNode!=null&&r.callbackNode===l?cb.bind(null,r):null)}function ub(r,i){if(sc())return null;Kx(r,i,!0)}function AC(){PC(function(){(De&6)!==0?at(fs,SC):lb()})}function th(){return La===0&&(La=tv()),La}function db(r){return r==null||typeof r=="symbol"||typeof r=="boolean"?null:typeof r=="function"?r:js(""+r)}function fb(r,i){var l=i.ownerDocument.createElement("input");return l.name=i.name,l.value=i.value,r.id&&l.setAttribute("form",r.id),i.parentNode.insertBefore(l,i),r=new FormData(r),l.parentNode.removeChild(l),r}function OC(r,i,l,u,g){if(i==="submit"&&l&&l.stateNode===g){var y=db((g[$t]||null).action),O=u.submitter;O&&(i=(i=O[$t]||null)?db(i.formAction):O.getAttribute("formAction"),i!==null&&(y=i,O=null));var E=new Os("action","action",null,u,g);r.push({event:E,listeners:[{instance:null,listener:function(){if(u.defaultPrevented){if(La!==0){var _=O?fb(g,O):new FormData(g);jf(l,{pending:!0,data:_,method:g.method,action:y},null,_)}}else typeof y=="function"&&(E.preventDefault(),_=O?fb(g,O):new FormData(g),jf(l,{pending:!0,data:_,method:g.method,action:y},y,_))},currentTarget:g}]})}}for(var nh=0;nh<Ud.length;nh++){var rh=Ud[nh],kC=rh.toLowerCase(),NC=rh[0].toUpperCase()+rh.slice(1);Bn(kC,"on"+NC)}Bn(Kv,"onAnimationEnd"),Bn(Gv,"onAnimationIteration"),Bn(Vv,"onAnimationStart"),Bn("dblclick","onDoubleClick"),Bn("focusin","onFocus"),Bn("focusout","onBlur"),Bn(YE,"onTransitionRun"),Bn(KE,"onTransitionStart"),Bn(GE,"onTransitionCancel"),Bn(Xv,"onTransitionEnd"),pi("onMouseEnter",["mouseout","mouseover"]),pi("onMouseLeave",["mouseout","mouseover"]),pi("onPointerEnter",["pointerout","pointerover"]),pi("onPointerLeave",["pointerout","pointerover"]),wa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),wa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),wa("onBeforeInput",["compositionend","keypress","textInput","paste"]),wa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),wa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),wa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var dl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),EC=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(dl));function hb(r,i){i=(i&4)!==0;for(var l=0;l<r.length;l++){var u=r[l],g=u.event;u=u.listeners;e:{var y=void 0;if(i)for(var O=u.length-1;0<=O;O--){var E=u[O],_=E.instance,U=E.currentTarget;if(E=E.listener,_!==y&&g.isPropagationStopped())break e;y=E,g.currentTarget=U;try{y(g)}catch(G){Fs(G)}g.currentTarget=null,y=_}else for(O=0;O<u.length;O++){if(E=u[O],_=E.instance,U=E.currentTarget,E=E.listener,_!==y&&g.isPropagationStopped())break e;y=E,g.currentTarget=U;try{y(g)}catch(G){Fs(G)}g.currentTarget=null,y=_}}}}function ke(r,i){var l=i[md];l===void 0&&(l=i[md]=new Set);var u=r+"__bubble";l.has(u)||(pb(i,r,2,!1),l.add(u))}function ah(r,i,l){var u=0;i&&(u|=4),pb(l,r,u,i)}var dc="_reactListening"+Math.random().toString(36).slice(2);function ih(r){if(!r[dc]){r[dc]=!0,lv.forEach(function(l){l!=="selectionchange"&&(EC.has(l)||ah(l,!1,r),ah(l,!0,r))});var i=r.nodeType===9?r:r.ownerDocument;i===null||i[dc]||(i[dc]=!0,ah("selectionchange",!1,i))}}function pb(r,i,l,u){switch(Lb(i)){case 2:var g=t5;break;case 8:g=n5;break;default:g=xh}l=g.bind(null,i,l,r),g=void 0,!kd||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(g=!0),u?g!==void 0?r.addEventListener(i,l,{capture:!0,passive:g}):r.addEventListener(i,l,!0):g!==void 0?r.addEventListener(i,l,{passive:g}):r.addEventListener(i,l,!1)}function oh(r,i,l,u,g){var y=u;if((i&1)===0&&(i&2)===0&&u!==null)e:for(;;){if(u===null)return;var O=u.tag;if(O===3||O===4){var E=u.stateNode.containerInfo;if(E===g)break;if(O===4)for(O=u.return;O!==null;){var _=O.tag;if((_===3||_===4)&&O.stateNode.containerInfo===g)return;O=O.return}for(;E!==null;){if(O=di(E),O===null)return;if(_=O.tag,_===5||_===6||_===26||_===27){u=y=O;continue e}E=E.parentNode}}u=u.return}jv(function(){var U=y,G=Ad(l),X=[];e:{var $=Wv.get(r);if($!==void 0){var I=Os,ye=r;switch(r){case"keypress":if(Ss(l)===0)break e;case"keydown":case"keyup":I=wE;break;case"focusin":ye="focus",I=Td;break;case"focusout":ye="blur",I=Td;break;case"beforeblur":case"afterblur":I=Td;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":I=Av;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":I=uE;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":I=OE;break;case Kv:case Gv:case Vv:I=hE;break;case Xv:I=NE;break;case"scroll":case"scrollend":I=sE;break;case"wheel":I=CE;break;case"copy":case"cut":case"paste":I=mE;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":I=kv;break;case"toggle":case"beforetoggle":I=ME}var fe=(i&4)!==0,Le=!fe&&(r==="scroll"||r==="scrollend"),z=fe?$!==null?$+"Capture":null:$;fe=[];for(var P=U,L;P!==null;){var V=P;if(L=V.stateNode,V=V.tag,V!==5&&V!==26&&V!==27||L===null||z===null||(V=To(P,z),V!=null&&fe.push(fl(P,V,L))),Le)break;P=P.return}0<fe.length&&($=new I($,ye,null,l,G),X.push({event:$,listeners:fe}))}}if((i&7)===0){e:{if($=r==="mouseover"||r==="pointerover",I=r==="mouseout"||r==="pointerout",$&&l!==Sd&&(ye=l.relatedTarget||l.fromElement)&&(di(ye)||ye[ui]))break e;if((I||$)&&($=G.window===G?G:($=G.ownerDocument)?$.defaultView||$.parentWindow:window,I?(ye=l.relatedTarget||l.toElement,I=U,ye=ye?di(ye):null,ye!==null&&(Le=s(ye),fe=ye.tag,ye!==Le||fe!==5&&fe!==27&&fe!==6)&&(ye=null)):(I=null,ye=U),I!==ye)){if(fe=Av,V="onMouseLeave",z="onMouseEnter",P="mouse",(r==="pointerout"||r==="pointerover")&&(fe=kv,V="onPointerLeave",z="onPointerEnter",P="pointer"),Le=I==null?$:Co(I),L=ye==null?$:Co(ye),$=new fe(V,P+"leave",I,l,G),$.target=Le,$.relatedTarget=L,V=null,di(G)===U&&(fe=new fe(z,P+"enter",ye,l,G),fe.target=L,fe.relatedTarget=Le,V=fe),Le=V,I&&ye)t:{for(fe=I,z=ye,P=0,L=fe;L;L=Ki(L))P++;for(L=0,V=z;V;V=Ki(V))L++;for(;0<P-L;)fe=Ki(fe),P--;for(;0<L-P;)z=Ki(z),L--;for(;P--;){if(fe===z||z!==null&&fe===z.alternate)break t;fe=Ki(fe),z=Ki(z)}fe=null}else fe=null;I!==null&&mb(X,$,I,fe,!1),ye!==null&&Le!==null&&mb(X,Le,ye,fe,!0)}}e:{if($=U?Co(U):window,I=$.nodeName&&$.nodeName.toLowerCase(),I==="select"||I==="input"&&$.type==="file")var oe=Pv;else if(_v($))if(Rv)oe=$E;else{oe=UE;var Ae=LE}else I=$.nodeName,!I||I.toLowerCase()!=="input"||$.type!=="checkbox"&&$.type!=="radio"?U&&wd(U.elementType)&&(oe=Pv):oe=qE;if(oe&&(oe=oe(r,U))){Dv(X,oe,l,G);break e}Ae&&Ae(r,$,U),r==="focusout"&&U&&$.type==="number"&&U.memoizedProps.value!=null&&jd($,"number",$.value)}switch(Ae=U?Co(U):window,r){case"focusin":(_v(Ae)||Ae.contentEditable==="true")&&(ji=Ae,zd=U,Lo=null);break;case"focusout":Lo=zd=ji=null;break;case"mousedown":Bd=!0;break;case"contextmenu":case"mouseup":case"dragend":Bd=!1,Hv(X,l,G);break;case"selectionchange":if(HE)break;case"keydown":case"keyup":Hv(X,l,G)}var ce;if(_d)e:{switch(r){case"compositionstart":var he="onCompositionStart";break e;case"compositionend":he="onCompositionEnd";break e;case"compositionupdate":he="onCompositionUpdate";break e}he=void 0}else bi?Tv(r,l)&&(he="onCompositionEnd"):r==="keydown"&&l.keyCode===229&&(he="onCompositionStart");he&&(Nv&&l.locale!=="ko"&&(bi||he!=="onCompositionStart"?he==="onCompositionEnd"&&bi&&(ce=wv()):($r=G,Nd="value"in $r?$r.value:$r.textContent,bi=!0)),Ae=fc(U,he),0<Ae.length&&(he=new Ov(he,r,null,l,G),X.push({event:he,listeners:Ae}),ce?he.data=ce:(ce=Mv(l),ce!==null&&(he.data=ce)))),(ce=DE?PE(r,l):RE(r,l))&&(he=fc(U,"onBeforeInput"),0<he.length&&(Ae=new Ov("onBeforeInput","beforeinput",null,l,G),X.push({event:Ae,listeners:he}),Ae.data=ce)),OC(X,r,U,l,G)}hb(X,i)})}function fl(r,i,l){return{instance:r,listener:i,currentTarget:l}}function fc(r,i){for(var l=i+"Capture",u=[];r!==null;){var g=r,y=g.stateNode;if(g=g.tag,g!==5&&g!==26&&g!==27||y===null||(g=To(r,l),g!=null&&u.unshift(fl(r,g,y)),g=To(r,i),g!=null&&u.push(fl(r,g,y))),r.tag===3)return u;r=r.return}return[]}function Ki(r){if(r===null)return null;do r=r.return;while(r&&r.tag!==5&&r.tag!==27);return r||null}function mb(r,i,l,u,g){for(var y=i._reactName,O=[];l!==null&&l!==u;){var E=l,_=E.alternate,U=E.stateNode;if(E=E.tag,_!==null&&_===u)break;E!==5&&E!==26&&E!==27||U===null||(_=U,g?(U=To(l,y),U!=null&&O.unshift(fl(l,U,_))):g||(U=To(l,y),U!=null&&O.push(fl(l,U,_)))),l=l.return}O.length!==0&&r.push({event:i,listeners:O})}var CC=/\r\n?/g,TC=/\u0000|\uFFFD/g;function gb(r){return(typeof r=="string"?r:""+r).replace(CC,`
`).replace(TC,"")}function vb(r,i){return i=gb(i),gb(r)===i}function hc(){}function Be(r,i,l,u,g,y){switch(l){case"children":typeof u=="string"?i==="body"||i==="textarea"&&u===""||vi(r,u):(typeof u=="number"||typeof u=="bigint")&&i!=="body"&&vi(r,""+u);break;case"className":ys(r,"class",u);break;case"tabIndex":ys(r,"tabindex",u);break;case"dir":case"role":case"viewBox":case"width":case"height":ys(r,l,u);break;case"style":xv(r,u,y);break;case"data":if(i!=="object"){ys(r,"data",u);break}case"src":case"href":if(u===""&&(i!=="a"||l!=="href")){r.removeAttribute(l);break}if(u==null||typeof u=="function"||typeof u=="symbol"||typeof u=="boolean"){r.removeAttribute(l);break}u=js(""+u),r.setAttribute(l,u);break;case"action":case"formAction":if(typeof u=="function"){r.setAttribute(l,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof y=="function"&&(l==="formAction"?(i!=="input"&&Be(r,i,"name",g.name,g,null),Be(r,i,"formEncType",g.formEncType,g,null),Be(r,i,"formMethod",g.formMethod,g,null),Be(r,i,"formTarget",g.formTarget,g,null)):(Be(r,i,"encType",g.encType,g,null),Be(r,i,"method",g.method,g,null),Be(r,i,"target",g.target,g,null)));if(u==null||typeof u=="symbol"||typeof u=="boolean"){r.removeAttribute(l);break}u=js(""+u),r.setAttribute(l,u);break;case"onClick":u!=null&&(r.onclick=hc);break;case"onScroll":u!=null&&ke("scroll",r);break;case"onScrollEnd":u!=null&&ke("scrollend",r);break;case"dangerouslySetInnerHTML":if(u!=null){if(typeof u!="object"||!("__html"in u))throw Error(a(61));if(l=u.__html,l!=null){if(g.children!=null)throw Error(a(60));r.innerHTML=l}}break;case"multiple":r.multiple=u&&typeof u!="function"&&typeof u!="symbol";break;case"muted":r.muted=u&&typeof u!="function"&&typeof u!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(u==null||typeof u=="function"||typeof u=="boolean"||typeof u=="symbol"){r.removeAttribute("xlink:href");break}l=js(""+u),r.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",l);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":u!=null&&typeof u!="function"&&typeof u!="symbol"?r.setAttribute(l,""+u):r.removeAttribute(l);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":u&&typeof u!="function"&&typeof u!="symbol"?r.setAttribute(l,""):r.removeAttribute(l);break;case"capture":case"download":u===!0?r.setAttribute(l,""):u!==!1&&u!=null&&typeof u!="function"&&typeof u!="symbol"?r.setAttribute(l,u):r.removeAttribute(l);break;case"cols":case"rows":case"size":case"span":u!=null&&typeof u!="function"&&typeof u!="symbol"&&!isNaN(u)&&1<=u?r.setAttribute(l,u):r.removeAttribute(l);break;case"rowSpan":case"start":u==null||typeof u=="function"||typeof u=="symbol"||isNaN(u)?r.removeAttribute(l):r.setAttribute(l,u);break;case"popover":ke("beforetoggle",r),ke("toggle",r),vs(r,"popover",u);break;case"xlinkActuate":ir(r,"http://www.w3.org/1999/xlink","xlink:actuate",u);break;case"xlinkArcrole":ir(r,"http://www.w3.org/1999/xlink","xlink:arcrole",u);break;case"xlinkRole":ir(r,"http://www.w3.org/1999/xlink","xlink:role",u);break;case"xlinkShow":ir(r,"http://www.w3.org/1999/xlink","xlink:show",u);break;case"xlinkTitle":ir(r,"http://www.w3.org/1999/xlink","xlink:title",u);break;case"xlinkType":ir(r,"http://www.w3.org/1999/xlink","xlink:type",u);break;case"xmlBase":ir(r,"http://www.w3.org/XML/1998/namespace","xml:base",u);break;case"xmlLang":ir(r,"http://www.w3.org/XML/1998/namespace","xml:lang",u);break;case"xmlSpace":ir(r,"http://www.w3.org/XML/1998/namespace","xml:space",u);break;case"is":vs(r,"is",u);break;case"innerText":case"textContent":break;default:(!(2<l.length)||l[0]!=="o"&&l[0]!=="O"||l[1]!=="n"&&l[1]!=="N")&&(l=oE.get(l)||l,vs(r,l,u))}}function lh(r,i,l,u,g,y){switch(l){case"style":xv(r,u,y);break;case"dangerouslySetInnerHTML":if(u!=null){if(typeof u!="object"||!("__html"in u))throw Error(a(61));if(l=u.__html,l!=null){if(g.children!=null)throw Error(a(60));r.innerHTML=l}}break;case"children":typeof u=="string"?vi(r,u):(typeof u=="number"||typeof u=="bigint")&&vi(r,""+u);break;case"onScroll":u!=null&&ke("scroll",r);break;case"onScrollEnd":u!=null&&ke("scrollend",r);break;case"onClick":u!=null&&(r.onclick=hc);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!sv.hasOwnProperty(l))e:{if(l[0]==="o"&&l[1]==="n"&&(g=l.endsWith("Capture"),i=l.slice(2,g?l.length-7:void 0),y=r[$t]||null,y=y!=null?y[l]:null,typeof y=="function"&&r.removeEventListener(i,y,g),typeof u=="function")){typeof y!="function"&&y!==null&&(l in r?r[l]=null:r.hasAttribute(l)&&r.removeAttribute(l)),r.addEventListener(i,u,g);break e}l in r?r[l]=u:u===!0?r.setAttribute(l,""):vs(r,l,u)}}}function Et(r,i,l){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ke("error",r),ke("load",r);var u=!1,g=!1,y;for(y in l)if(l.hasOwnProperty(y)){var O=l[y];if(O!=null)switch(y){case"src":u=!0;break;case"srcSet":g=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Be(r,i,y,O,l,null)}}g&&Be(r,i,"srcSet",l.srcSet,l,null),u&&Be(r,i,"src",l.src,l,null);return;case"input":ke("invalid",r);var E=y=O=g=null,_=null,U=null;for(u in l)if(l.hasOwnProperty(u)){var G=l[u];if(G!=null)switch(u){case"name":g=G;break;case"type":O=G;break;case"checked":_=G;break;case"defaultChecked":U=G;break;case"value":y=G;break;case"defaultValue":E=G;break;case"children":case"dangerouslySetInnerHTML":if(G!=null)throw Error(a(137,i));break;default:Be(r,i,u,G,l,null)}}mv(r,y,E,_,U,O,g,!1),xs(r);return;case"select":ke("invalid",r),u=O=y=null;for(g in l)if(l.hasOwnProperty(g)&&(E=l[g],E!=null))switch(g){case"value":y=E;break;case"defaultValue":O=E;break;case"multiple":u=E;default:Be(r,i,g,E,l,null)}i=y,l=O,r.multiple=!!u,i!=null?gi(r,!!u,i,!1):l!=null&&gi(r,!!u,l,!0);return;case"textarea":ke("invalid",r),y=g=u=null;for(O in l)if(l.hasOwnProperty(O)&&(E=l[O],E!=null))switch(O){case"value":u=E;break;case"defaultValue":g=E;break;case"children":y=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(a(91));break;default:Be(r,i,O,E,l,null)}vv(r,u,g,y),xs(r);return;case"option":for(_ in l)if(l.hasOwnProperty(_)&&(u=l[_],u!=null))switch(_){case"selected":r.selected=u&&typeof u!="function"&&typeof u!="symbol";break;default:Be(r,i,_,u,l,null)}return;case"dialog":ke("beforetoggle",r),ke("toggle",r),ke("cancel",r),ke("close",r);break;case"iframe":case"object":ke("load",r);break;case"video":case"audio":for(u=0;u<dl.length;u++)ke(dl[u],r);break;case"image":ke("error",r),ke("load",r);break;case"details":ke("toggle",r);break;case"embed":case"source":case"link":ke("error",r),ke("load",r);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(U in l)if(l.hasOwnProperty(U)&&(u=l[U],u!=null))switch(U){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Be(r,i,U,u,l,null)}return;default:if(wd(i)){for(G in l)l.hasOwnProperty(G)&&(u=l[G],u!==void 0&&lh(r,i,G,u,l,void 0));return}}for(E in l)l.hasOwnProperty(E)&&(u=l[E],u!=null&&Be(r,i,E,u,l,null))}function MC(r,i,l,u){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var g=null,y=null,O=null,E=null,_=null,U=null,G=null;for(I in l){var X=l[I];if(l.hasOwnProperty(I)&&X!=null)switch(I){case"checked":break;case"value":break;case"defaultValue":_=X;default:u.hasOwnProperty(I)||Be(r,i,I,null,u,X)}}for(var $ in u){var I=u[$];if(X=l[$],u.hasOwnProperty($)&&(I!=null||X!=null))switch($){case"type":y=I;break;case"name":g=I;break;case"checked":U=I;break;case"defaultChecked":G=I;break;case"value":O=I;break;case"defaultValue":E=I;break;case"children":case"dangerouslySetInnerHTML":if(I!=null)throw Error(a(137,i));break;default:I!==X&&Be(r,i,$,I,u,X)}}bd(r,O,E,_,U,G,y,g);return;case"select":I=O=E=$=null;for(y in l)if(_=l[y],l.hasOwnProperty(y)&&_!=null)switch(y){case"value":break;case"multiple":I=_;default:u.hasOwnProperty(y)||Be(r,i,y,null,u,_)}for(g in u)if(y=u[g],_=l[g],u.hasOwnProperty(g)&&(y!=null||_!=null))switch(g){case"value":$=y;break;case"defaultValue":E=y;break;case"multiple":O=y;default:y!==_&&Be(r,i,g,y,u,_)}i=E,l=O,u=I,$!=null?gi(r,!!l,$,!1):!!u!=!!l&&(i!=null?gi(r,!!l,i,!0):gi(r,!!l,l?[]:"",!1));return;case"textarea":I=$=null;for(E in l)if(g=l[E],l.hasOwnProperty(E)&&g!=null&&!u.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Be(r,i,E,null,u,g)}for(O in u)if(g=u[O],y=l[O],u.hasOwnProperty(O)&&(g!=null||y!=null))switch(O){case"value":$=g;break;case"defaultValue":I=g;break;case"children":break;case"dangerouslySetInnerHTML":if(g!=null)throw Error(a(91));break;default:g!==y&&Be(r,i,O,g,u,y)}gv(r,$,I);return;case"option":for(var ye in l)if($=l[ye],l.hasOwnProperty(ye)&&$!=null&&!u.hasOwnProperty(ye))switch(ye){case"selected":r.selected=!1;break;default:Be(r,i,ye,null,u,$)}for(_ in u)if($=u[_],I=l[_],u.hasOwnProperty(_)&&$!==I&&($!=null||I!=null))switch(_){case"selected":r.selected=$&&typeof $!="function"&&typeof $!="symbol";break;default:Be(r,i,_,$,u,I)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var fe in l)$=l[fe],l.hasOwnProperty(fe)&&$!=null&&!u.hasOwnProperty(fe)&&Be(r,i,fe,null,u,$);for(U in u)if($=u[U],I=l[U],u.hasOwnProperty(U)&&$!==I&&($!=null||I!=null))switch(U){case"children":case"dangerouslySetInnerHTML":if($!=null)throw Error(a(137,i));break;default:Be(r,i,U,$,u,I)}return;default:if(wd(i)){for(var Le in l)$=l[Le],l.hasOwnProperty(Le)&&$!==void 0&&!u.hasOwnProperty(Le)&&lh(r,i,Le,void 0,u,$);for(G in u)$=u[G],I=l[G],!u.hasOwnProperty(G)||$===I||$===void 0&&I===void 0||lh(r,i,G,$,u,I);return}}for(var z in l)$=l[z],l.hasOwnProperty(z)&&$!=null&&!u.hasOwnProperty(z)&&Be(r,i,z,null,u,$);for(X in u)$=u[X],I=l[X],!u.hasOwnProperty(X)||$===I||$==null&&I==null||Be(r,i,X,$,u,I)}var sh=null,ch=null;function pc(r){return r.nodeType===9?r:r.ownerDocument}function yb(r){switch(r){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function xb(r,i){if(r===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return r===1&&i==="foreignObject"?0:r}function uh(r,i){return r==="textarea"||r==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var dh=null;function _C(){var r=window.event;return r&&r.type==="popstate"?r===dh?!1:(dh=r,!0):(dh=null,!1)}var bb=typeof setTimeout=="function"?setTimeout:void 0,DC=typeof clearTimeout=="function"?clearTimeout:void 0,jb=typeof Promise=="function"?Promise:void 0,PC=typeof queueMicrotask=="function"?queueMicrotask:typeof jb<"u"?function(r){return jb.resolve(null).then(r).catch(RC)}:bb;function RC(r){setTimeout(function(){throw r})}function ra(r){return r==="head"}function wb(r,i){var l=i,u=0,g=0;do{var y=l.nextSibling;if(r.removeChild(l),y&&y.nodeType===8)if(l=y.data,l==="/$"){if(0<u&&8>u){l=u;var O=r.ownerDocument;if(l&1&&hl(O.documentElement),l&2&&hl(O.body),l&4)for(l=O.head,hl(l),O=l.firstChild;O;){var E=O.nextSibling,_=O.nodeName;O[Eo]||_==="SCRIPT"||_==="STYLE"||_==="LINK"&&O.rel.toLowerCase()==="stylesheet"||l.removeChild(O),O=E}}if(g===0){r.removeChild(y),jl(i);return}g--}else l==="$"||l==="$?"||l==="$!"?g++:u=l.charCodeAt(0)-48;else u=0;l=y}while(l);jl(i)}function fh(r){var i=r.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var l=i;switch(i=i.nextSibling,l.nodeName){case"HTML":case"HEAD":case"BODY":fh(l),gd(l);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(l.rel.toLowerCase()==="stylesheet")continue}r.removeChild(l)}}function zC(r,i,l,u){for(;r.nodeType===1;){var g=l;if(r.nodeName.toLowerCase()!==i.toLowerCase()){if(!u&&(r.nodeName!=="INPUT"||r.type!=="hidden"))break}else if(u){if(!r[Eo])switch(i){case"meta":if(!r.hasAttribute("itemprop"))break;return r;case"link":if(y=r.getAttribute("rel"),y==="stylesheet"&&r.hasAttribute("data-precedence"))break;if(y!==g.rel||r.getAttribute("href")!==(g.href==null||g.href===""?null:g.href)||r.getAttribute("crossorigin")!==(g.crossOrigin==null?null:g.crossOrigin)||r.getAttribute("title")!==(g.title==null?null:g.title))break;return r;case"style":if(r.hasAttribute("data-precedence"))break;return r;case"script":if(y=r.getAttribute("src"),(y!==(g.src==null?null:g.src)||r.getAttribute("type")!==(g.type==null?null:g.type)||r.getAttribute("crossorigin")!==(g.crossOrigin==null?null:g.crossOrigin))&&y&&r.hasAttribute("async")&&!r.hasAttribute("itemprop"))break;return r;default:return r}}else if(i==="input"&&r.type==="hidden"){var y=g.name==null?null:""+g.name;if(g.type==="hidden"&&r.getAttribute("name")===y)return r}else return r;if(r=Un(r.nextSibling),r===null)break}return null}function BC(r,i,l){if(i==="")return null;for(;r.nodeType!==3;)if((r.nodeType!==1||r.nodeName!=="INPUT"||r.type!=="hidden")&&!l||(r=Un(r.nextSibling),r===null))return null;return r}function hh(r){return r.data==="$!"||r.data==="$?"&&r.ownerDocument.readyState==="complete"}function LC(r,i){var l=r.ownerDocument;if(r.data!=="$?"||l.readyState==="complete")i();else{var u=function(){i(),l.removeEventListener("DOMContentLoaded",u)};l.addEventListener("DOMContentLoaded",u),r._reactRetry=u}}function Un(r){for(;r!=null;r=r.nextSibling){var i=r.nodeType;if(i===1||i===3)break;if(i===8){if(i=r.data,i==="$"||i==="$!"||i==="$?"||i==="F!"||i==="F")break;if(i==="/$")return null}}return r}var ph=null;function Sb(r){r=r.previousSibling;for(var i=0;r;){if(r.nodeType===8){var l=r.data;if(l==="$"||l==="$!"||l==="$?"){if(i===0)return r;i--}else l==="/$"&&i++}r=r.previousSibling}return null}function Ab(r,i,l){switch(i=pc(l),r){case"html":if(r=i.documentElement,!r)throw Error(a(452));return r;case"head":if(r=i.head,!r)throw Error(a(453));return r;case"body":if(r=i.body,!r)throw Error(a(454));return r;default:throw Error(a(451))}}function hl(r){for(var i=r.attributes;i.length;)r.removeAttributeNode(i[0]);gd(r)}var kn=new Map,Ob=new Set;function mc(r){return typeof r.getRootNode=="function"?r.getRootNode():r.nodeType===9?r:r.ownerDocument}var xr=Q.d;Q.d={f:UC,r:qC,D:$C,C:IC,L:HC,m:YC,X:GC,S:KC,M:VC};function UC(){var r=xr.f(),i=oc();return r||i}function qC(r){var i=fi(r);i!==null&&i.tag===5&&i.type==="form"?Ky(i):xr.r(r)}var Gi=typeof document>"u"?null:document;function kb(r,i,l){var u=Gi;if(u&&typeof i=="string"&&i){var g=xn(i);g='link[rel="'+r+'"][href="'+g+'"]',typeof l=="string"&&(g+='[crossorigin="'+l+'"]'),Ob.has(g)||(Ob.add(g),r={rel:r,crossOrigin:l,href:i},u.querySelector(g)===null&&(i=u.createElement("link"),Et(i,"link",r),gt(i),u.head.appendChild(i)))}}function $C(r){xr.D(r),kb("dns-prefetch",r,null)}function IC(r,i){xr.C(r,i),kb("preconnect",r,i)}function HC(r,i,l){xr.L(r,i,l);var u=Gi;if(u&&r&&i){var g='link[rel="preload"][as="'+xn(i)+'"]';i==="image"&&l&&l.imageSrcSet?(g+='[imagesrcset="'+xn(l.imageSrcSet)+'"]',typeof l.imageSizes=="string"&&(g+='[imagesizes="'+xn(l.imageSizes)+'"]')):g+='[href="'+xn(r)+'"]';var y=g;switch(i){case"style":y=Vi(r);break;case"script":y=Xi(r)}kn.has(y)||(r=m({rel:"preload",href:i==="image"&&l&&l.imageSrcSet?void 0:r,as:i},l),kn.set(y,r),u.querySelector(g)!==null||i==="style"&&u.querySelector(pl(y))||i==="script"&&u.querySelector(ml(y))||(i=u.createElement("link"),Et(i,"link",r),gt(i),u.head.appendChild(i)))}}function YC(r,i){xr.m(r,i);var l=Gi;if(l&&r){var u=i&&typeof i.as=="string"?i.as:"script",g='link[rel="modulepreload"][as="'+xn(u)+'"][href="'+xn(r)+'"]',y=g;switch(u){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":y=Xi(r)}if(!kn.has(y)&&(r=m({rel:"modulepreload",href:r},i),kn.set(y,r),l.querySelector(g)===null)){switch(u){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(l.querySelector(ml(y)))return}u=l.createElement("link"),Et(u,"link",r),gt(u),l.head.appendChild(u)}}}function KC(r,i,l){xr.S(r,i,l);var u=Gi;if(u&&r){var g=hi(u).hoistableStyles,y=Vi(r);i=i||"default";var O=g.get(y);if(!O){var E={loading:0,preload:null};if(O=u.querySelector(pl(y)))E.loading=5;else{r=m({rel:"stylesheet",href:r,"data-precedence":i},l),(l=kn.get(y))&&mh(r,l);var _=O=u.createElement("link");gt(_),Et(_,"link",r),_._p=new Promise(function(U,G){_.onload=U,_.onerror=G}),_.addEventListener("load",function(){E.loading|=1}),_.addEventListener("error",function(){E.loading|=2}),E.loading|=4,gc(O,i,u)}O={type:"stylesheet",instance:O,count:1,state:E},g.set(y,O)}}}function GC(r,i){xr.X(r,i);var l=Gi;if(l&&r){var u=hi(l).hoistableScripts,g=Xi(r),y=u.get(g);y||(y=l.querySelector(ml(g)),y||(r=m({src:r,async:!0},i),(i=kn.get(g))&&gh(r,i),y=l.createElement("script"),gt(y),Et(y,"link",r),l.head.appendChild(y)),y={type:"script",instance:y,count:1,state:null},u.set(g,y))}}function VC(r,i){xr.M(r,i);var l=Gi;if(l&&r){var u=hi(l).hoistableScripts,g=Xi(r),y=u.get(g);y||(y=l.querySelector(ml(g)),y||(r=m({src:r,async:!0,type:"module"},i),(i=kn.get(g))&&gh(r,i),y=l.createElement("script"),gt(y),Et(y,"link",r),l.head.appendChild(y)),y={type:"script",instance:y,count:1,state:null},u.set(g,y))}}function Nb(r,i,l,u){var g=(g=de.current)?mc(g):null;if(!g)throw Error(a(446));switch(r){case"meta":case"title":return null;case"style":return typeof l.precedence=="string"&&typeof l.href=="string"?(i=Vi(l.href),l=hi(g).hoistableStyles,u=l.get(i),u||(u={type:"style",instance:null,count:0,state:null},l.set(i,u)),u):{type:"void",instance:null,count:0,state:null};case"link":if(l.rel==="stylesheet"&&typeof l.href=="string"&&typeof l.precedence=="string"){r=Vi(l.href);var y=hi(g).hoistableStyles,O=y.get(r);if(O||(g=g.ownerDocument||g,O={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},y.set(r,O),(y=g.querySelector(pl(r)))&&!y._p&&(O.instance=y,O.state.loading=5),kn.has(r)||(l={rel:"preload",as:"style",href:l.href,crossOrigin:l.crossOrigin,integrity:l.integrity,media:l.media,hrefLang:l.hrefLang,referrerPolicy:l.referrerPolicy},kn.set(r,l),y||XC(g,r,l,O.state))),i&&u===null)throw Error(a(528,""));return O}if(i&&u!==null)throw Error(a(529,""));return null;case"script":return i=l.async,l=l.src,typeof l=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(i=Xi(l),l=hi(g).hoistableScripts,u=l.get(i),u||(u={type:"script",instance:null,count:0,state:null},l.set(i,u)),u):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,r))}}function Vi(r){return'href="'+xn(r)+'"'}function pl(r){return'link[rel="stylesheet"]['+r+"]"}function Eb(r){return m({},r,{"data-precedence":r.precedence,precedence:null})}function XC(r,i,l,u){r.querySelector('link[rel="preload"][as="style"]['+i+"]")?u.loading=1:(i=r.createElement("link"),u.preload=i,i.addEventListener("load",function(){return u.loading|=1}),i.addEventListener("error",function(){return u.loading|=2}),Et(i,"link",l),gt(i),r.head.appendChild(i))}function Xi(r){return'[src="'+xn(r)+'"]'}function ml(r){return"script[async]"+r}function Cb(r,i,l){if(i.count++,i.instance===null)switch(i.type){case"style":var u=r.querySelector('style[data-href~="'+xn(l.href)+'"]');if(u)return i.instance=u,gt(u),u;var g=m({},l,{"data-href":l.href,"data-precedence":l.precedence,href:null,precedence:null});return u=(r.ownerDocument||r).createElement("style"),gt(u),Et(u,"style",g),gc(u,l.precedence,r),i.instance=u;case"stylesheet":g=Vi(l.href);var y=r.querySelector(pl(g));if(y)return i.state.loading|=4,i.instance=y,gt(y),y;u=Eb(l),(g=kn.get(g))&&mh(u,g),y=(r.ownerDocument||r).createElement("link"),gt(y);var O=y;return O._p=new Promise(function(E,_){O.onload=E,O.onerror=_}),Et(y,"link",u),i.state.loading|=4,gc(y,l.precedence,r),i.instance=y;case"script":return y=Xi(l.src),(g=r.querySelector(ml(y)))?(i.instance=g,gt(g),g):(u=l,(g=kn.get(y))&&(u=m({},l),gh(u,g)),r=r.ownerDocument||r,g=r.createElement("script"),gt(g),Et(g,"link",u),r.head.appendChild(g),i.instance=g);case"void":return null;default:throw Error(a(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(u=i.instance,i.state.loading|=4,gc(u,l.precedence,r));return i.instance}function gc(r,i,l){for(var u=l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),g=u.length?u[u.length-1]:null,y=g,O=0;O<u.length;O++){var E=u[O];if(E.dataset.precedence===i)y=E;else if(y!==g)break}y?y.parentNode.insertBefore(r,y.nextSibling):(i=l.nodeType===9?l.head:l,i.insertBefore(r,i.firstChild))}function mh(r,i){r.crossOrigin==null&&(r.crossOrigin=i.crossOrigin),r.referrerPolicy==null&&(r.referrerPolicy=i.referrerPolicy),r.title==null&&(r.title=i.title)}function gh(r,i){r.crossOrigin==null&&(r.crossOrigin=i.crossOrigin),r.referrerPolicy==null&&(r.referrerPolicy=i.referrerPolicy),r.integrity==null&&(r.integrity=i.integrity)}var vc=null;function Tb(r,i,l){if(vc===null){var u=new Map,g=vc=new Map;g.set(l,u)}else g=vc,u=g.get(l),u||(u=new Map,g.set(l,u));if(u.has(r))return u;for(u.set(r,null),l=l.getElementsByTagName(r),g=0;g<l.length;g++){var y=l[g];if(!(y[Eo]||y[Dt]||r==="link"&&y.getAttribute("rel")==="stylesheet")&&y.namespaceURI!=="http://www.w3.org/2000/svg"){var O=y.getAttribute(i)||"";O=r+O;var E=u.get(O);E?E.push(y):u.set(O,[y])}}return u}function Mb(r,i,l){r=r.ownerDocument||r,r.head.insertBefore(l,i==="title"?r.querySelector("head > title"):null)}function WC(r,i,l){if(l===1||i.itemProp!=null)return!1;switch(r){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;switch(i.rel){case"stylesheet":return r=i.disabled,typeof i.precedence=="string"&&r==null;default:return!0}case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function _b(r){return!(r.type==="stylesheet"&&(r.state.loading&3)===0)}var gl=null;function ZC(){}function FC(r,i,l){if(gl===null)throw Error(a(475));var u=gl;if(i.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var g=Vi(l.href),y=r.querySelector(pl(g));if(y){r=y._p,r!==null&&typeof r=="object"&&typeof r.then=="function"&&(u.count++,u=yc.bind(u),r.then(u,u)),i.state.loading|=4,i.instance=y,gt(y);return}y=r.ownerDocument||r,l=Eb(l),(g=kn.get(g))&&mh(l,g),y=y.createElement("link"),gt(y);var O=y;O._p=new Promise(function(E,_){O.onload=E,O.onerror=_}),Et(y,"link",l),i.instance=y}u.stylesheets===null&&(u.stylesheets=new Map),u.stylesheets.set(i,r),(r=i.state.preload)&&(i.state.loading&3)===0&&(u.count++,i=yc.bind(u),r.addEventListener("load",i),r.addEventListener("error",i))}}function QC(){if(gl===null)throw Error(a(475));var r=gl;return r.stylesheets&&r.count===0&&vh(r,r.stylesheets),0<r.count?function(i){var l=setTimeout(function(){if(r.stylesheets&&vh(r,r.stylesheets),r.unsuspend){var u=r.unsuspend;r.unsuspend=null,u()}},6e4);return r.unsuspend=i,function(){r.unsuspend=null,clearTimeout(l)}}:null}function yc(){if(this.count--,this.count===0){if(this.stylesheets)vh(this,this.stylesheets);else if(this.unsuspend){var r=this.unsuspend;this.unsuspend=null,r()}}}var xc=null;function vh(r,i){r.stylesheets=null,r.unsuspend!==null&&(r.count++,xc=new Map,i.forEach(JC,r),xc=null,yc.call(r))}function JC(r,i){if(!(i.state.loading&4)){var l=xc.get(r);if(l)var u=l.get(null);else{l=new Map,xc.set(r,l);for(var g=r.querySelectorAll("link[data-precedence],style[data-precedence]"),y=0;y<g.length;y++){var O=g[y];(O.nodeName==="LINK"||O.getAttribute("media")!=="not all")&&(l.set(O.dataset.precedence,O),u=O)}u&&l.set(null,u)}g=i.instance,O=g.getAttribute("data-precedence"),y=l.get(O)||u,y===u&&l.set(null,g),l.set(O,g),this.count++,u=yc.bind(this),g.addEventListener("load",u),g.addEventListener("error",u),y?y.parentNode.insertBefore(g,y.nextSibling):(r=r.nodeType===9?r.head:r,r.insertBefore(g,r.firstChild)),i.state.loading|=4}}var vl={$$typeof:C,Provider:null,Consumer:null,_currentValue:re,_currentValue2:re,_threadCount:0};function e5(r,i,l,u,g,y,O,E){this.tag=1,this.containerInfo=r,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fd(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fd(0),this.hiddenUpdates=fd(null),this.identifierPrefix=u,this.onUncaughtError=g,this.onCaughtError=y,this.onRecoverableError=O,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=E,this.incompleteTransitions=new Map}function Db(r,i,l,u,g,y,O,E,_,U,G,X){return r=new e5(r,i,l,O,E,_,U,X),i=1,y===!0&&(i|=24),y=en(3,null,null,i),r.current=y,y.stateNode=r,i=Fd(),i.refCount++,r.pooledCache=i,i.refCount++,y.memoizedState={element:u,isDehydrated:l,cache:i},tf(y),r}function Pb(r){return r?(r=Oi,r):Oi}function Rb(r,i,l,u,g,y){g=Pb(g),u.context===null?u.context=g:u.pendingContext=g,u=Yr(i),u.payload={element:l},y=y===void 0?null:y,y!==null&&(u.callback=y),l=Kr(r,u,i),l!==null&&(on(l,r,i),Vo(l,r,i))}function zb(r,i){if(r=r.memoizedState,r!==null&&r.dehydrated!==null){var l=r.retryLane;r.retryLane=l!==0&&l<i?l:i}}function yh(r,i){zb(r,i),(r=r.alternate)&&zb(r,i)}function Bb(r){if(r.tag===13){var i=Ai(r,67108864);i!==null&&on(i,r,67108864),yh(r,67108864)}}var bc=!0;function t5(r,i,l,u){var g=H.T;H.T=null;var y=Q.p;try{Q.p=2,xh(r,i,l,u)}finally{Q.p=y,H.T=g}}function n5(r,i,l,u){var g=H.T;H.T=null;var y=Q.p;try{Q.p=8,xh(r,i,l,u)}finally{Q.p=y,H.T=g}}function xh(r,i,l,u){if(bc){var g=bh(u);if(g===null)oh(r,i,u,jc,l),Ub(r,u);else if(a5(g,r,i,l,u))u.stopPropagation();else if(Ub(r,u),i&4&&-1<r5.indexOf(r)){for(;g!==null;){var y=fi(g);if(y!==null)switch(y.tag){case 3:if(y=y.stateNode,y.current.memoizedState.isDehydrated){var O=ja(y.pendingLanes);if(O!==0){var E=y;for(E.pendingLanes|=2,E.entangledLanes|=2;O;){var _=1<<31-Qt(O);E.entanglements[1]|=_,O&=~_}Wn(y),(De&6)===0&&(ac=it()+500,ul(0))}}break;case 13:E=Ai(y,2),E!==null&&on(E,y,2),oc(),yh(y,2)}if(y=bh(u),y===null&&oh(r,i,u,jc,l),y===g)break;g=y}g!==null&&u.stopPropagation()}else oh(r,i,u,null,l)}}function bh(r){return r=Ad(r),jh(r)}var jc=null;function jh(r){if(jc=null,r=di(r),r!==null){var i=s(r);if(i===null)r=null;else{var l=i.tag;if(l===13){if(r=d(i),r!==null)return r;r=null}else if(l===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;r=null}else i!==r&&(r=null)}}return jc=r,null}function Lb(r){switch(r){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ci()){case fs:return 2;case Ao:return 8;case hs:case HN:return 32;case ev:return 268435456;default:return 32}default:return 32}}var wh=!1,aa=null,ia=null,oa=null,yl=new Map,xl=new Map,la=[],r5="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Ub(r,i){switch(r){case"focusin":case"focusout":aa=null;break;case"dragenter":case"dragleave":ia=null;break;case"mouseover":case"mouseout":oa=null;break;case"pointerover":case"pointerout":yl.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":xl.delete(i.pointerId)}}function bl(r,i,l,u,g,y){return r===null||r.nativeEvent!==y?(r={blockedOn:i,domEventName:l,eventSystemFlags:u,nativeEvent:y,targetContainers:[g]},i!==null&&(i=fi(i),i!==null&&Bb(i)),r):(r.eventSystemFlags|=u,i=r.targetContainers,g!==null&&i.indexOf(g)===-1&&i.push(g),r)}function a5(r,i,l,u,g){switch(i){case"focusin":return aa=bl(aa,r,i,l,u,g),!0;case"dragenter":return ia=bl(ia,r,i,l,u,g),!0;case"mouseover":return oa=bl(oa,r,i,l,u,g),!0;case"pointerover":var y=g.pointerId;return yl.set(y,bl(yl.get(y)||null,r,i,l,u,g)),!0;case"gotpointercapture":return y=g.pointerId,xl.set(y,bl(xl.get(y)||null,r,i,l,u,g)),!0}return!1}function qb(r){var i=di(r.target);if(i!==null){var l=s(i);if(l!==null){if(i=l.tag,i===13){if(i=d(l),i!==null){r.blockedOn=i,FN(r.priority,function(){if(l.tag===13){var u=an();u=hd(u);var g=Ai(l,u);g!==null&&on(g,l,u),yh(l,u)}});return}}else if(i===3&&l.stateNode.current.memoizedState.isDehydrated){r.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}r.blockedOn=null}function wc(r){if(r.blockedOn!==null)return!1;for(var i=r.targetContainers;0<i.length;){var l=bh(r.nativeEvent);if(l===null){l=r.nativeEvent;var u=new l.constructor(l.type,l);Sd=u,l.target.dispatchEvent(u),Sd=null}else return i=fi(l),i!==null&&Bb(i),r.blockedOn=l,!1;i.shift()}return!0}function $b(r,i,l){wc(r)&&l.delete(i)}function i5(){wh=!1,aa!==null&&wc(aa)&&(aa=null),ia!==null&&wc(ia)&&(ia=null),oa!==null&&wc(oa)&&(oa=null),yl.forEach($b),xl.forEach($b)}function Sc(r,i){r.blockedOn===i&&(r.blockedOn=null,wh||(wh=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,i5)))}var Ac=null;function Ib(r){Ac!==r&&(Ac=r,e.unstable_scheduleCallback(e.unstable_NormalPriority,function(){Ac===r&&(Ac=null);for(var i=0;i<r.length;i+=3){var l=r[i],u=r[i+1],g=r[i+2];if(typeof u!="function"){if(jh(u||l)===null)continue;break}var y=fi(l);y!==null&&(r.splice(i,3),i-=3,jf(y,{pending:!0,data:g,method:l.method,action:u},u,g))}}))}function jl(r){function i(_){return Sc(_,r)}aa!==null&&Sc(aa,r),ia!==null&&Sc(ia,r),oa!==null&&Sc(oa,r),yl.forEach(i),xl.forEach(i);for(var l=0;l<la.length;l++){var u=la[l];u.blockedOn===r&&(u.blockedOn=null)}for(;0<la.length&&(l=la[0],l.blockedOn===null);)qb(l),l.blockedOn===null&&la.shift();if(l=(r.ownerDocument||r).$$reactFormReplay,l!=null)for(u=0;u<l.length;u+=3){var g=l[u],y=l[u+1],O=g[$t]||null;if(typeof y=="function")O||Ib(l);else if(O){var E=null;if(y&&y.hasAttribute("formAction")){if(g=y,O=y[$t]||null)E=O.formAction;else if(jh(g)!==null)continue}else E=O.action;typeof E=="function"?l[u+1]=E:(l.splice(u,3),u-=3),Ib(l)}}}function Sh(r){this._internalRoot=r}Oc.prototype.render=Sh.prototype.render=function(r){var i=this._internalRoot;if(i===null)throw Error(a(409));var l=i.current,u=an();Rb(l,u,r,i,null,null)},Oc.prototype.unmount=Sh.prototype.unmount=function(){var r=this._internalRoot;if(r!==null){this._internalRoot=null;var i=r.containerInfo;Rb(r.current,2,null,r,null,null),oc(),i[ui]=null}};function Oc(r){this._internalRoot=r}Oc.prototype.unstable_scheduleHydration=function(r){if(r){var i=iv();r={blockedOn:null,target:r,priority:i};for(var l=0;l<la.length&&i!==0&&i<la[l].priority;l++);la.splice(l,0,r),l===0&&qb(r)}};var Hb=t.version;if(Hb!=="19.1.0")throw Error(a(527,Hb,"19.1.0"));Q.findDOMNode=function(r){var i=r._reactInternals;if(i===void 0)throw typeof r.render=="function"?Error(a(188)):(r=Object.keys(r).join(","),Error(a(268,r)));return r=p(i),r=r!==null?h(r):null,r=r===null?null:r.stateNode,r};var o5={bundleType:0,version:"19.1.0",rendererPackageName:"react-dom",currentDispatcherRef:H,reconcilerVersion:"19.1.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var kc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!kc.isDisabled&&kc.supportsFiber)try{Oo=kc.inject(o5),Ft=kc}catch{}}return Sl.createRoot=function(r,i){if(!o(r))throw Error(a(299));var l=!1,u="",g=ix,y=ox,O=lx,E=null;return i!=null&&(i.unstable_strictMode===!0&&(l=!0),i.identifierPrefix!==void 0&&(u=i.identifierPrefix),i.onUncaughtError!==void 0&&(g=i.onUncaughtError),i.onCaughtError!==void 0&&(y=i.onCaughtError),i.onRecoverableError!==void 0&&(O=i.onRecoverableError),i.unstable_transitionCallbacks!==void 0&&(E=i.unstable_transitionCallbacks)),i=Db(r,1,!1,null,null,l,u,g,y,O,E,null),r[ui]=i.current,ih(r),new Sh(i)},Sl.hydrateRoot=function(r,i,l){if(!o(r))throw Error(a(299));var u=!1,g="",y=ix,O=ox,E=lx,_=null,U=null;return l!=null&&(l.unstable_strictMode===!0&&(u=!0),l.identifierPrefix!==void 0&&(g=l.identifierPrefix),l.onUncaughtError!==void 0&&(y=l.onUncaughtError),l.onCaughtError!==void 0&&(O=l.onCaughtError),l.onRecoverableError!==void 0&&(E=l.onRecoverableError),l.unstable_transitionCallbacks!==void 0&&(_=l.unstable_transitionCallbacks),l.formState!==void 0&&(U=l.formState)),i=Db(r,1,!0,i,l??null,u,g,y,O,E,_,U),i.context=Pb(null),l=i.current,u=an(),u=hd(u),g=Yr(u),g.callback=null,Kr(l,g,u),l=u,i.current.lanes=l,No(i,l),Wn(i),r[ui]=i.current,ih(r),new Oc(i)},Sl.version="19.1.0",Sl}var Jb;function v5(){if(Jb)return Nh.exports;Jb=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(t){console.error(t)}}return e(),Nh.exports=g5(),Nh.exports}var y5=v5();/**
 * react-router v7.7.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var e1="popstate";function x5(e={}){function t(a,o){let{pathname:s,search:d,hash:f}=a.location;return vm("",{pathname:s,search:d,hash:f},o.state&&o.state.usr||null,o.state&&o.state.key||"default")}function n(a,o){return typeof o=="string"?o:Bl(o)}return j5(t,n,null,e)}function Fe(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function Jn(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function b5(){return Math.random().toString(36).substring(2,10)}function t1(e,t){return{usr:e.state,key:e.key,idx:t}}function vm(e,t,n=null,a){return{pathname:typeof e=="string"?e:e.pathname,search:"",hash:"",...typeof t=="string"?mo(t):t,state:n,key:t&&t.key||a||b5()}}function Bl({pathname:e="/",search:t="",hash:n=""}){return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),n&&n!=="#"&&(e+=n.charAt(0)==="#"?n:"#"+n),e}function mo(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let a=e.indexOf("?");a>=0&&(t.search=e.substring(a),e=e.substring(0,a)),e&&(t.pathname=e)}return t}function j5(e,t,n,a={}){let{window:o=document.defaultView,v5Compat:s=!1}=a,d=o.history,f="POP",p=null,h=m();h==null&&(h=0,d.replaceState({...d.state,idx:h},""));function m(){return(d.state||{idx:null}).idx}function v(){f="POP";let A=m(),k=A==null?null:A-h;h=A,p&&p({action:f,location:j.location,delta:k})}function x(A,k){f="PUSH";let N=vm(j.location,A,k);h=m()+1;let C=t1(N,h),D=j.createHref(N);try{d.pushState(C,"",D)}catch(M){if(M instanceof DOMException&&M.name==="DataCloneError")throw M;o.location.assign(D)}s&&p&&p({action:f,location:j.location,delta:1})}function b(A,k){f="REPLACE";let N=vm(j.location,A,k);h=m();let C=t1(N,h),D=j.createHref(N);d.replaceState(C,"",D),s&&p&&p({action:f,location:j.location,delta:0})}function w(A){return w5(A)}let j={get action(){return f},get location(){return e(o,d)},listen(A){if(p)throw new Error("A history only accepts one active listener");return o.addEventListener(e1,v),p=A,()=>{o.removeEventListener(e1,v),p=null}},createHref(A){return t(o,A)},createURL:w,encodeLocation(A){let k=w(A);return{pathname:k.pathname,search:k.search,hash:k.hash}},push:x,replace:b,go(A){return d.go(A)}};return j}function w5(e,t=!1){let n="http://localhost";typeof window<"u"&&(n=window.location.origin!=="null"?window.location.origin:window.location.href),Fe(n,"No window.location.(origin|href) available to create URL");let a=typeof e=="string"?e:Bl(e);return a=a.replace(/ $/,"%20"),!t&&a.startsWith("//")&&(a=n+a),new URL(a,n)}function lS(e,t,n="/"){return S5(e,t,n,!1)}function S5(e,t,n,a){let o=typeof t=="string"?mo(t):t,s=Nr(o.pathname||"/",n);if(s==null)return null;let d=sS(e);A5(d);let f=null;for(let p=0;f==null&&p<d.length;++p){let h=R5(s);f=D5(d[p],h,a)}return f}function sS(e,t=[],n=[],a=""){let o=(s,d,f)=>{let p={relativePath:f===void 0?s.path||"":f,caseSensitive:s.caseSensitive===!0,childrenIndex:d,route:s};p.relativePath.startsWith("/")&&(Fe(p.relativePath.startsWith(a),`Absolute route path "${p.relativePath}" nested under path "${a}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),p.relativePath=p.relativePath.slice(a.length));let h=Ar([a,p.relativePath]),m=n.concat(p);s.children&&s.children.length>0&&(Fe(s.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${h}".`),sS(s.children,t,m,h)),!(s.path==null&&!s.index)&&t.push({path:h,score:M5(h,s.index),routesMeta:m})};return e.forEach((s,d)=>{var f;if(s.path===""||!((f=s.path)!=null&&f.includes("?")))o(s,d);else for(let p of cS(s.path))o(s,d,p)}),t}function cS(e){let t=e.split("/");if(t.length===0)return[];let[n,...a]=t,o=n.endsWith("?"),s=n.replace(/\?$/,"");if(a.length===0)return o?[s,""]:[s];let d=cS(a.join("/")),f=[];return f.push(...d.map(p=>p===""?s:[s,p].join("/"))),o&&f.push(...d),f.map(p=>e.startsWith("/")&&p===""?"/":p)}function A5(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:_5(t.routesMeta.map(a=>a.childrenIndex),n.routesMeta.map(a=>a.childrenIndex)))}var O5=/^:[\w-]+$/,k5=3,N5=2,E5=1,C5=10,T5=-2,n1=e=>e==="*";function M5(e,t){let n=e.split("/"),a=n.length;return n.some(n1)&&(a+=T5),t&&(a+=N5),n.filter(o=>!n1(o)).reduce((o,s)=>o+(O5.test(s)?k5:s===""?E5:C5),a)}function _5(e,t){return e.length===t.length&&e.slice(0,-1).every((a,o)=>a===t[o])?e[e.length-1]-t[t.length-1]:0}function D5(e,t,n=!1){let{routesMeta:a}=e,o={},s="/",d=[];for(let f=0;f<a.length;++f){let p=a[f],h=f===a.length-1,m=s==="/"?t:t.slice(s.length)||"/",v=Xc({path:p.relativePath,caseSensitive:p.caseSensitive,end:h},m),x=p.route;if(!v&&h&&n&&!a[a.length-1].route.index&&(v=Xc({path:p.relativePath,caseSensitive:p.caseSensitive,end:!1},m)),!v)return null;Object.assign(o,v.params),d.push({params:o,pathname:Ar([s,v.pathname]),pathnameBase:U5(Ar([s,v.pathnameBase])),route:x}),v.pathnameBase!=="/"&&(s=Ar([s,v.pathnameBase]))}return d}function Xc(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,a]=P5(e.path,e.caseSensitive,e.end),o=t.match(n);if(!o)return null;let s=o[0],d=s.replace(/(.)\/+$/,"$1"),f=o.slice(1);return{params:a.reduce((h,{paramName:m,isOptional:v},x)=>{if(m==="*"){let w=f[x]||"";d=s.slice(0,s.length-w.length).replace(/(.)\/+$/,"$1")}const b=f[x];return v&&!b?h[m]=void 0:h[m]=(b||"").replace(/%2F/g,"/"),h},{}),pathname:s,pathnameBase:d,pattern:e}}function P5(e,t=!1,n=!0){Jn(e==="*"||!e.endsWith("*")||e.endsWith("/*"),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,"/*")}".`);let a=[],o="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(d,f,p)=>(a.push({paramName:f,isOptional:p!=null}),p?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(a.push({paramName:"*"}),o+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?o+="\\/*$":e!==""&&e!=="/"&&(o+="(?:(?=\\/|$))"),[new RegExp(o,t?void 0:"i"),a]}function R5(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return Jn(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function Nr(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,a=e.charAt(n);return a&&a!=="/"?null:e.slice(n)||"/"}function z5(e,t="/"){let{pathname:n,search:a="",hash:o=""}=typeof e=="string"?mo(e):e;return{pathname:n?n.startsWith("/")?n:B5(n,t):t,search:q5(a),hash:$5(o)}}function B5(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(o=>{o===".."?n.length>1&&n.pop():o!=="."&&n.push(o)}),n.length>1?n.join("/"):"/"}function Mh(e,t,n,a){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(a)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function L5(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function uS(e){let t=L5(e);return t.map((n,a)=>a===t.length-1?n.pathname:n.pathnameBase)}function dS(e,t,n,a=!1){let o;typeof e=="string"?o=mo(e):(o={...e},Fe(!o.pathname||!o.pathname.includes("?"),Mh("?","pathname","search",o)),Fe(!o.pathname||!o.pathname.includes("#"),Mh("#","pathname","hash",o)),Fe(!o.search||!o.search.includes("#"),Mh("#","search","hash",o)));let s=e===""||o.pathname==="",d=s?"/":o.pathname,f;if(d==null)f=n;else{let v=t.length-1;if(!a&&d.startsWith("..")){let x=d.split("/");for(;x[0]==="..";)x.shift(),v-=1;o.pathname=x.join("/")}f=v>=0?t[v]:"/"}let p=z5(o,f),h=d&&d!=="/"&&d.endsWith("/"),m=(s||d===".")&&n.endsWith("/");return!p.pathname.endsWith("/")&&(h||m)&&(p.pathname+="/"),p}var Ar=e=>e.join("/").replace(/\/\/+/g,"/"),U5=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),q5=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,$5=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function I5(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}var fS=["POST","PUT","PATCH","DELETE"];new Set(fS);var H5=["GET",...fS];new Set(H5);var go=S.createContext(null);go.displayName="DataRouter";var _u=S.createContext(null);_u.displayName="DataRouterState";S.createContext(!1);var hS=S.createContext({isTransitioning:!1});hS.displayName="ViewTransition";var Y5=S.createContext(new Map);Y5.displayName="Fetchers";var K5=S.createContext(null);K5.displayName="Await";var rr=S.createContext(null);rr.displayName="Navigation";var Fl=S.createContext(null);Fl.displayName="Location";var Dr=S.createContext({outlet:null,matches:[],isDataRoute:!1});Dr.displayName="Route";var pg=S.createContext(null);pg.displayName="RouteError";function G5(e,{relative:t}={}){Fe(Ql(),"useHref() may be used only in the context of a <Router> component.");let{basename:n,navigator:a}=S.useContext(rr),{hash:o,pathname:s,search:d}=Jl(e,{relative:t}),f=s;return n!=="/"&&(f=s==="/"?n:Ar([n,s])),a.createHref({pathname:f,search:d,hash:o})}function Ql(){return S.useContext(Fl)!=null}function ni(){return Fe(Ql(),"useLocation() may be used only in the context of a <Router> component."),S.useContext(Fl).location}var pS="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function mS(e){S.useContext(rr).static||S.useLayoutEffect(e)}function ar(){let{isDataRoute:e}=S.useContext(Dr);return e?i3():V5()}function V5(){Fe(Ql(),"useNavigate() may be used only in the context of a <Router> component.");let e=S.useContext(go),{basename:t,navigator:n}=S.useContext(rr),{matches:a}=S.useContext(Dr),{pathname:o}=ni(),s=JSON.stringify(uS(a)),d=S.useRef(!1);return mS(()=>{d.current=!0}),S.useCallback((p,h={})=>{if(Jn(d.current,pS),!d.current)return;if(typeof p=="number"){n.go(p);return}let m=dS(p,JSON.parse(s),o,h.relative==="path");e==null&&t!=="/"&&(m.pathname=m.pathname==="/"?t:Ar([t,m.pathname])),(h.replace?n.replace:n.push)(m,h.state,h)},[t,n,s,o,e])}S.createContext(null);function Jl(e,{relative:t}={}){let{matches:n}=S.useContext(Dr),{pathname:a}=ni(),o=JSON.stringify(uS(n));return S.useMemo(()=>dS(e,JSON.parse(o),a,t==="path"),[e,o,a,t])}function X5(e,t){return gS(e,t)}function gS(e,t,n,a){var k;Fe(Ql(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:o}=S.useContext(rr),{matches:s}=S.useContext(Dr),d=s[s.length-1],f=d?d.params:{},p=d?d.pathname:"/",h=d?d.pathnameBase:"/",m=d&&d.route;{let N=m&&m.path||"";vS(p,!m||N.endsWith("*")||N.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${p}" (under <Route path="${N}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${N}"> to <Route path="${N==="/"?"*":`${N}/*`}">.`)}let v=ni(),x;if(t){let N=typeof t=="string"?mo(t):t;Fe(h==="/"||((k=N.pathname)==null?void 0:k.startsWith(h)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${h}" but pathname "${N.pathname}" was given in the \`location\` prop.`),x=N}else x=v;let b=x.pathname||"/",w=b;if(h!=="/"){let N=h.replace(/^\//,"").split("/");w="/"+b.replace(/^\//,"").split("/").slice(N.length).join("/")}let j=lS(e,{pathname:w});Jn(m||j!=null,`No routes matched location "${x.pathname}${x.search}${x.hash}" `),Jn(j==null||j[j.length-1].route.element!==void 0||j[j.length-1].route.Component!==void 0||j[j.length-1].route.lazy!==void 0,`Matched leaf route at location "${x.pathname}${x.search}${x.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let A=J5(j&&j.map(N=>Object.assign({},N,{params:Object.assign({},f,N.params),pathname:Ar([h,o.encodeLocation?o.encodeLocation(N.pathname).pathname:N.pathname]),pathnameBase:N.pathnameBase==="/"?h:Ar([h,o.encodeLocation?o.encodeLocation(N.pathnameBase).pathname:N.pathnameBase])})),s,n,a);return t&&A?S.createElement(Fl.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...x},navigationType:"POP"}},A):A}function W5(){let e=a3(),t=I5(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,a="rgba(200,200,200, 0.5)",o={padding:"0.5rem",backgroundColor:a},s={padding:"2px 4px",backgroundColor:a},d=null;return console.error("Error handled by React Router default ErrorBoundary:",e),d=S.createElement(S.Fragment,null,S.createElement("p",null,"💿 Hey developer 👋"),S.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",S.createElement("code",{style:s},"ErrorBoundary")," or"," ",S.createElement("code",{style:s},"errorElement")," prop on your route.")),S.createElement(S.Fragment,null,S.createElement("h2",null,"Unexpected Application Error!"),S.createElement("h3",{style:{fontStyle:"italic"}},t),n?S.createElement("pre",{style:o},n):null,d)}var Z5=S.createElement(W5,null),F5=class extends S.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){console.error("React Router caught the following error during render",e,t)}render(){return this.state.error!==void 0?S.createElement(Dr.Provider,{value:this.props.routeContext},S.createElement(pg.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function Q5({routeContext:e,match:t,children:n}){let a=S.useContext(go);return a&&a.static&&a.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(a.staticContext._deepestRenderedBoundaryId=t.route.id),S.createElement(Dr.Provider,{value:e},n)}function J5(e,t=[],n=null,a=null){if(e==null){if(!n)return null;if(n.errors)e=n.matches;else if(t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let o=e,s=n==null?void 0:n.errors;if(s!=null){let p=o.findIndex(h=>h.route.id&&(s==null?void 0:s[h.route.id])!==void 0);Fe(p>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(s).join(",")}`),o=o.slice(0,Math.min(o.length,p+1))}let d=!1,f=-1;if(n)for(let p=0;p<o.length;p++){let h=o[p];if((h.route.HydrateFallback||h.route.hydrateFallbackElement)&&(f=p),h.route.id){let{loaderData:m,errors:v}=n,x=h.route.loader&&!m.hasOwnProperty(h.route.id)&&(!v||v[h.route.id]===void 0);if(h.route.lazy||x){d=!0,f>=0?o=o.slice(0,f+1):o=[o[0]];break}}}return o.reduceRight((p,h,m)=>{let v,x=!1,b=null,w=null;n&&(v=s&&h.route.id?s[h.route.id]:void 0,b=h.route.errorElement||Z5,d&&(f<0&&m===0?(vS("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),x=!0,w=null):f===m&&(x=!0,w=h.route.hydrateFallbackElement||null)));let j=t.concat(o.slice(0,m+1)),A=()=>{let k;return v?k=b:x?k=w:h.route.Component?k=S.createElement(h.route.Component,null):h.route.element?k=h.route.element:k=p,S.createElement(Q5,{match:h,routeContext:{outlet:p,matches:j,isDataRoute:n!=null},children:k})};return n&&(h.route.ErrorBoundary||h.route.errorElement||m===0)?S.createElement(F5,{location:n.location,revalidation:n.revalidation,component:b,error:v,children:A(),routeContext:{outlet:null,matches:j,isDataRoute:!0}}):A()},null)}function mg(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function e3(e){let t=S.useContext(go);return Fe(t,mg(e)),t}function t3(e){let t=S.useContext(_u);return Fe(t,mg(e)),t}function n3(e){let t=S.useContext(Dr);return Fe(t,mg(e)),t}function gg(e){let t=n3(e),n=t.matches[t.matches.length-1];return Fe(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function r3(){return gg("useRouteId")}function a3(){var a;let e=S.useContext(pg),t=t3("useRouteError"),n=gg("useRouteError");return e!==void 0?e:(a=t.errors)==null?void 0:a[n]}function i3(){let{router:e}=e3("useNavigate"),t=gg("useNavigate"),n=S.useRef(!1);return mS(()=>{n.current=!0}),S.useCallback(async(o,s={})=>{Jn(n.current,pS),n.current&&(typeof o=="number"?e.navigate(o):await e.navigate(o,{fromRouteId:t,...s}))},[e,t])}var r1={};function vS(e,t,n){!t&&!r1[e]&&(r1[e]=!0,Jn(!1,n))}S.memo(o3);function o3({routes:e,future:t,state:n}){return gS(e,void 0,n,t)}function Zn(e){Fe(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function l3({basename:e="/",children:t=null,location:n,navigationType:a="POP",navigator:o,static:s=!1}){Fe(!Ql(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let d=e.replace(/^\/*/,"/"),f=S.useMemo(()=>({basename:d,navigator:o,static:s,future:{}}),[d,o,s]);typeof n=="string"&&(n=mo(n));let{pathname:p="/",search:h="",hash:m="",state:v=null,key:x="default"}=n,b=S.useMemo(()=>{let w=Nr(p,d);return w==null?null:{location:{pathname:w,search:h,hash:m,state:v,key:x},navigationType:a}},[d,p,h,m,v,x,a]);return Jn(b!=null,`<Router basename="${d}"> is not able to match the URL "${p}${h}${m}" because it does not start with the basename, so the <Router> won't render anything.`),b==null?null:S.createElement(rr.Provider,{value:f},S.createElement(Fl.Provider,{children:t,value:b}))}function s3({children:e,location:t}){return X5(ym(e),t)}function ym(e,t=[]){let n=[];return S.Children.forEach(e,(a,o)=>{if(!S.isValidElement(a))return;let s=[...t,o];if(a.type===S.Fragment){n.push.apply(n,ym(a.props.children,s));return}Fe(a.type===Zn,`[${typeof a.type=="string"?a.type:a.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Fe(!a.props.index||!a.props.children,"An index route cannot have child routes.");let d={id:a.props.id||s.join("-"),caseSensitive:a.props.caseSensitive,element:a.props.element,Component:a.props.Component,index:a.props.index,path:a.props.path,loader:a.props.loader,action:a.props.action,hydrateFallbackElement:a.props.hydrateFallbackElement,HydrateFallback:a.props.HydrateFallback,errorElement:a.props.errorElement,ErrorBoundary:a.props.ErrorBoundary,hasErrorBoundary:a.props.hasErrorBoundary===!0||a.props.ErrorBoundary!=null||a.props.errorElement!=null,shouldRevalidate:a.props.shouldRevalidate,handle:a.props.handle,lazy:a.props.lazy};a.props.children&&(d.children=ym(a.props.children,s)),n.push(d)}),n}var Kc="get",Gc="application/x-www-form-urlencoded";function Du(e){return e!=null&&typeof e.tagName=="string"}function c3(e){return Du(e)&&e.tagName.toLowerCase()==="button"}function u3(e){return Du(e)&&e.tagName.toLowerCase()==="form"}function d3(e){return Du(e)&&e.tagName.toLowerCase()==="input"}function f3(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function h3(e,t){return e.button===0&&(!t||t==="_self")&&!f3(e)}var Nc=null;function p3(){if(Nc===null)try{new FormData(document.createElement("form"),0),Nc=!1}catch{Nc=!0}return Nc}var m3=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function _h(e){return e!=null&&!m3.has(e)?(Jn(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Gc}"`),null):e}function g3(e,t){let n,a,o,s,d;if(u3(e)){let f=e.getAttribute("action");a=f?Nr(f,t):null,n=e.getAttribute("method")||Kc,o=_h(e.getAttribute("enctype"))||Gc,s=new FormData(e)}else if(c3(e)||d3(e)&&(e.type==="submit"||e.type==="image")){let f=e.form;if(f==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let p=e.getAttribute("formaction")||f.getAttribute("action");if(a=p?Nr(p,t):null,n=e.getAttribute("formmethod")||f.getAttribute("method")||Kc,o=_h(e.getAttribute("formenctype"))||_h(f.getAttribute("enctype"))||Gc,s=new FormData(f,e),!p3()){let{name:h,type:m,value:v}=e;if(m==="image"){let x=h?`${h}.`:"";s.append(`${x}x`,"0"),s.append(`${x}y`,"0")}else h&&s.append(h,v)}}else{if(Du(e))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');n=Kc,a=null,o=Gc,d=e}return s&&o==="text/plain"&&(d=s,s=void 0),{action:a,method:n.toLowerCase(),encType:o,formData:s,body:d}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function vg(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function v3(e,t,n){let a=typeof e=="string"?new URL(e,typeof window>"u"?"server://singlefetch/":window.location.origin):e;return a.pathname==="/"?a.pathname=`_root.${n}`:t&&Nr(a.pathname,t)==="/"?a.pathname=`${t.replace(/\/$/,"")}/_root.${n}`:a.pathname=`${a.pathname.replace(/\/$/,"")}.${n}`,a}async function y3(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch(n){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(n),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function x3(e){return e==null?!1:e.href==null?e.rel==="preload"&&typeof e.imageSrcSet=="string"&&typeof e.imageSizes=="string":typeof e.rel=="string"&&typeof e.href=="string"}async function b3(e,t,n){let a=await Promise.all(e.map(async o=>{let s=t.routes[o.route.id];if(s){let d=await y3(s,n);return d.links?d.links():[]}return[]}));return A3(a.flat(1).filter(x3).filter(o=>o.rel==="stylesheet"||o.rel==="preload").map(o=>o.rel==="stylesheet"?{...o,rel:"prefetch",as:"style"}:{...o,rel:"prefetch"}))}function a1(e,t,n,a,o,s){let d=(p,h)=>n[h]?p.route.id!==n[h].route.id:!0,f=(p,h)=>{var m;return n[h].pathname!==p.pathname||((m=n[h].route.path)==null?void 0:m.endsWith("*"))&&n[h].params["*"]!==p.params["*"]};return s==="assets"?t.filter((p,h)=>d(p,h)||f(p,h)):s==="data"?t.filter((p,h)=>{var v;let m=a.routes[p.route.id];if(!m||!m.hasLoader)return!1;if(d(p,h)||f(p,h))return!0;if(p.route.shouldRevalidate){let x=p.route.shouldRevalidate({currentUrl:new URL(o.pathname+o.search+o.hash,window.origin),currentParams:((v=n[0])==null?void 0:v.params)||{},nextUrl:new URL(e,window.origin),nextParams:p.params,defaultShouldRevalidate:!0});if(typeof x=="boolean")return x}return!0}):[]}function j3(e,t,{includeHydrateFallback:n}={}){return w3(e.map(a=>{let o=t.routes[a.route.id];if(!o)return[];let s=[o.module];return o.clientActionModule&&(s=s.concat(o.clientActionModule)),o.clientLoaderModule&&(s=s.concat(o.clientLoaderModule)),n&&o.hydrateFallbackModule&&(s=s.concat(o.hydrateFallbackModule)),o.imports&&(s=s.concat(o.imports)),s}).flat(1))}function w3(e){return[...new Set(e)]}function S3(e){let t={},n=Object.keys(e).sort();for(let a of n)t[a]=e[a];return t}function A3(e,t){let n=new Set;return new Set(t),e.reduce((a,o)=>{let s=JSON.stringify(S3(o));return n.has(s)||(n.add(s),a.push({key:s,link:o})),a},[])}function yS(){let e=S.useContext(go);return vg(e,"You must render this element inside a <DataRouterContext.Provider> element"),e}function O3(){let e=S.useContext(_u);return vg(e,"You must render this element inside a <DataRouterStateContext.Provider> element"),e}var yg=S.createContext(void 0);yg.displayName="FrameworkContext";function xS(){let e=S.useContext(yg);return vg(e,"You must render this element inside a <HydratedRouter> element"),e}function k3(e,t){let n=S.useContext(yg),[a,o]=S.useState(!1),[s,d]=S.useState(!1),{onFocus:f,onBlur:p,onMouseEnter:h,onMouseLeave:m,onTouchStart:v}=t,x=S.useRef(null);S.useEffect(()=>{if(e==="render"&&d(!0),e==="viewport"){let j=k=>{k.forEach(N=>{d(N.isIntersecting)})},A=new IntersectionObserver(j,{threshold:.5});return x.current&&A.observe(x.current),()=>{A.disconnect()}}},[e]),S.useEffect(()=>{if(a){let j=setTimeout(()=>{d(!0)},100);return()=>{clearTimeout(j)}}},[a]);let b=()=>{o(!0)},w=()=>{o(!1),d(!1)};return n?e!=="intent"?[s,x,{}]:[s,x,{onFocus:Al(f,b),onBlur:Al(p,w),onMouseEnter:Al(h,b),onMouseLeave:Al(m,w),onTouchStart:Al(v,b)}]:[!1,x,{}]}function Al(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function N3({page:e,...t}){let{router:n}=yS(),a=S.useMemo(()=>lS(n.routes,e,n.basename),[n.routes,e,n.basename]);return a?S.createElement(C3,{page:e,matches:a,...t}):null}function E3(e){let{manifest:t,routeModules:n}=xS(),[a,o]=S.useState([]);return S.useEffect(()=>{let s=!1;return b3(e,t,n).then(d=>{s||o(d)}),()=>{s=!0}},[e,t,n]),a}function C3({page:e,matches:t,...n}){let a=ni(),{manifest:o,routeModules:s}=xS(),{basename:d}=yS(),{loaderData:f,matches:p}=O3(),h=S.useMemo(()=>a1(e,t,p,o,a,"data"),[e,t,p,o,a]),m=S.useMemo(()=>a1(e,t,p,o,a,"assets"),[e,t,p,o,a]),v=S.useMemo(()=>{if(e===a.pathname+a.search+a.hash)return[];let w=new Set,j=!1;if(t.forEach(k=>{var C;let N=o.routes[k.route.id];!N||!N.hasLoader||(!h.some(D=>D.route.id===k.route.id)&&k.route.id in f&&((C=s[k.route.id])!=null&&C.shouldRevalidate)||N.hasClientLoader?j=!0:w.add(k.route.id))}),w.size===0)return[];let A=v3(e,d,"data");return j&&w.size>0&&A.searchParams.set("_routes",t.filter(k=>w.has(k.route.id)).map(k=>k.route.id).join(",")),[A.pathname+A.search]},[d,f,a,o,h,t,e,s]),x=S.useMemo(()=>j3(m,o),[m,o]),b=E3(m);return S.createElement(S.Fragment,null,v.map(w=>S.createElement("link",{key:w,rel:"prefetch",as:"fetch",href:w,...n})),x.map(w=>S.createElement("link",{key:w,rel:"modulepreload",href:w,...n})),b.map(({key:w,link:j})=>S.createElement("link",{key:w,...j})))}function T3(...e){return t=>{e.forEach(n=>{typeof n=="function"?n(t):n!=null&&(n.current=t)})}}var bS=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{bS&&(window.__reactRouterVersion="7.7.0")}catch{}function M3({basename:e,children:t,window:n}){let a=S.useRef();a.current==null&&(a.current=x5({window:n,v5Compat:!0}));let o=a.current,[s,d]=S.useState({action:o.action,location:o.location}),f=S.useCallback(p=>{S.startTransition(()=>d(p))},[d]);return S.useLayoutEffect(()=>o.listen(f),[o,f]),S.createElement(l3,{basename:e,children:t,location:s.location,navigationType:s.action,navigator:o})}var jS=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,wS=S.forwardRef(function({onClick:t,discover:n="render",prefetch:a="none",relative:o,reloadDocument:s,replace:d,state:f,target:p,to:h,preventScrollReset:m,viewTransition:v,...x},b){let{basename:w}=S.useContext(rr),j=typeof h=="string"&&jS.test(h),A,k=!1;if(typeof h=="string"&&j&&(A=h,bS))try{let W=new URL(window.location.href),se=h.startsWith("//")?new URL(W.protocol+h):new URL(h),ee=Nr(se.pathname,w);se.origin===W.origin&&ee!=null?h=ee+se.search+se.hash:k=!0}catch{Jn(!1,`<Link to="${h}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let N=G5(h,{relative:o}),[C,D,M]=k3(a,x),R=R3(h,{replace:d,state:f,target:p,preventScrollReset:m,relative:o,viewTransition:v});function B(W){t&&t(W),W.defaultPrevented||R(W)}let Z=S.createElement("a",{...x,...M,href:A||N,onClick:k||s?t:B,ref:T3(b,D),target:p,"data-discover":!j&&n==="render"?"true":void 0});return C&&!j?S.createElement(S.Fragment,null,Z,S.createElement(N3,{page:N})):Z});wS.displayName="Link";var _3=S.forwardRef(function({"aria-current":t="page",caseSensitive:n=!1,className:a="",end:o=!1,style:s,to:d,viewTransition:f,children:p,...h},m){let v=Jl(d,{relative:h.relative}),x=ni(),b=S.useContext(_u),{navigator:w,basename:j}=S.useContext(rr),A=b!=null&&q3(v)&&f===!0,k=w.encodeLocation?w.encodeLocation(v).pathname:v.pathname,N=x.pathname,C=b&&b.navigation&&b.navigation.location?b.navigation.location.pathname:null;n||(N=N.toLowerCase(),C=C?C.toLowerCase():null,k=k.toLowerCase()),C&&j&&(C=Nr(C,j)||C);const D=k!=="/"&&k.endsWith("/")?k.length-1:k.length;let M=N===k||!o&&N.startsWith(k)&&N.charAt(D)==="/",R=C!=null&&(C===k||!o&&C.startsWith(k)&&C.charAt(k.length)==="/"),B={isActive:M,isPending:R,isTransitioning:A},Z=M?t:void 0,W;typeof a=="function"?W=a(B):W=[a,M?"active":null,R?"pending":null,A?"transitioning":null].filter(Boolean).join(" ");let se=typeof s=="function"?s(B):s;return S.createElement(wS,{...h,"aria-current":Z,className:W,ref:m,style:se,to:d,viewTransition:f},typeof p=="function"?p(B):p)});_3.displayName="NavLink";var D3=S.forwardRef(({discover:e="render",fetcherKey:t,navigate:n,reloadDocument:a,replace:o,state:s,method:d=Kc,action:f,onSubmit:p,relative:h,preventScrollReset:m,viewTransition:v,...x},b)=>{let w=L3(),j=U3(f,{relative:h}),A=d.toLowerCase()==="get"?"get":"post",k=typeof f=="string"&&jS.test(f),N=C=>{if(p&&p(C),C.defaultPrevented)return;C.preventDefault();let D=C.nativeEvent.submitter,M=(D==null?void 0:D.getAttribute("formmethod"))||d;w(D||C.currentTarget,{fetcherKey:t,method:M,navigate:n,replace:o,state:s,relative:h,preventScrollReset:m,viewTransition:v})};return S.createElement("form",{ref:b,method:A,action:j,onSubmit:a?p:N,...x,"data-discover":!k&&e==="render"?"true":void 0})});D3.displayName="Form";function P3(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function SS(e){let t=S.useContext(go);return Fe(t,P3(e)),t}function R3(e,{target:t,replace:n,state:a,preventScrollReset:o,relative:s,viewTransition:d}={}){let f=ar(),p=ni(),h=Jl(e,{relative:s});return S.useCallback(m=>{if(h3(m,t)){m.preventDefault();let v=n!==void 0?n:Bl(p)===Bl(h);f(e,{replace:v,state:a,preventScrollReset:o,relative:s,viewTransition:d})}},[p,f,h,n,a,t,e,o,s,d])}var z3=0,B3=()=>`__${String(++z3)}__`;function L3(){let{router:e}=SS("useSubmit"),{basename:t}=S.useContext(rr),n=r3();return S.useCallback(async(a,o={})=>{let{action:s,method:d,encType:f,formData:p,body:h}=g3(a,t);if(o.navigate===!1){let m=o.fetcherKey||B3();await e.fetch(m,n,o.action||s,{preventScrollReset:o.preventScrollReset,formData:p,body:h,formMethod:o.method||d,formEncType:o.encType||f,flushSync:o.flushSync})}else await e.navigate(o.action||s,{preventScrollReset:o.preventScrollReset,formData:p,body:h,formMethod:o.method||d,formEncType:o.encType||f,replace:o.replace,state:o.state,fromRouteId:n,flushSync:o.flushSync,viewTransition:o.viewTransition})},[e,t,n])}function U3(e,{relative:t}={}){let{basename:n}=S.useContext(rr),a=S.useContext(Dr);Fe(a,"useFormAction must be used inside a RouteContext");let[o]=a.matches.slice(-1),s={...Jl(e||".",{relative:t})},d=ni();if(e==null){s.search=d.search;let f=new URLSearchParams(s.search),p=f.getAll("index");if(p.some(m=>m==="")){f.delete("index"),p.filter(v=>v).forEach(v=>f.append("index",v));let m=f.toString();s.search=m?`?${m}`:""}}return(!e||e===".")&&o.route.index&&(s.search=s.search?s.search.replace(/^\?/,"?index&"):"?index"),n!=="/"&&(s.pathname=s.pathname==="/"?n:Ar([n,s.pathname])),Bl(s)}function q3(e,t={}){let n=S.useContext(hS);Fe(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:a}=SS("useViewTransitionState"),o=Jl(e,{relative:t.relative});if(!n.isTransitioning)return!1;let s=Nr(n.currentLocation.pathname,a)||n.currentLocation.pathname,d=Nr(n.nextLocation.pathname,a)||n.nextLocation.pathname;return Xc(o.pathname,d)!=null||Xc(o.pathname,s)!=null}var AS=oS();function $3({title:e,titleId:t,...n},a){return S.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true","data-slot":"icon",ref:a,"aria-labelledby":t},n),e?S.createElement("title",{id:t},e):null,S.createElement("path",{fillRule:"evenodd",d:"M4.804 21.644A6.707 6.707 0 0 0 6 21.75a6.721 6.721 0 0 0 3.583-1.029c.774.182 1.584.279 2.417.279 5.322 0 9.75-3.97 9.75-9 0-5.03-4.428-9-9.75-9s-9.75 3.97-9.75 9c0 2.409 1.025 4.587 2.674 6.192.232.226.277.428.254.543a3.73 3.73 0 0 1-.814 1.686.75.75 0 0 0 .44 1.223ZM8.25 10.875a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25ZM10.875 12a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Zm4.875-1.125a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25Z",clipRule:"evenodd"}))}const I3=S.forwardRef($3),H3=c.jsx("svg",{className:"w-12 h-12",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"})}),Y3=c.jsx("svg",{className:"w-12 h-12",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M13 10V3L4 14h7v7l9-11h-7z"})}),K3=c.jsx("svg",{className:"w-12 h-12",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"})}),G3=c.jsx("svg",{className:"w-12 h-12",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"})}),V3=c.jsx("svg",{className:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M4 6h16M4 12h16M4 18h16"})}),X3=c.jsx("svg",{className:"w-4 h-4 ml-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M9 5l7 7-7 7"})}),W3=c.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M6 18L18 6M6 6l12 12"})}),Ec=({icon:e,title:t,description:n,link:a})=>c.jsxs("div",{className:"benefit-card",children:[e,c.jsx("h3",{className:"text-lg font-bold mb-4 text-gray-800",children:t}),c.jsx("p",{className:"text-gray-600 mb-4",children:n}),c.jsxs("a",{href:a,className:"inline-flex items-center font-bold text-orange-500 hover:text-orange-600",children:["Learn More ",X3]})]}),Z3=({images:e,interval:t=5e3})=>{const[n,a]=S.useState(0);return S.useEffect(()=>{const o=setInterval(()=>{a(s=>s===e.length-1?0:s+1)},t);return()=>clearInterval(o)},[e.length,t]),c.jsx("div",{className:"image-slider-container",children:e.map((o,s)=>c.jsx("div",{className:`image-slide ${s===n?"active":""}`,style:{backgroundImage:`url(${o})`}},s))})};function F3(){const e=ar(),[t,n]=S.useState(!1),[a,o]=S.useState(!1),[s,d]=S.useState([]),[f,p]=S.useState(""),h=["https://images.pexels.com/photos/315938/pexels-photo-315938.jpeg?cs=srgb&dl=pexels-pixabay-315938.jpg&fm=jpg","https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YnVzaW5lc3MlMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww"],m=A=>{A.preventDefault(),e("/login")},v=A=>{A.preventDefault(),e("/register")},x=()=>n(!t),b=()=>{o(!a),a||setTimeout(()=>{var A;return(A=document.getElementById("chat-input"))==null?void 0:A.focus()},0)},w=A=>{if(A.preventDefault(),!f.trim())return;const k={type:"user",text:f};d([...s,k]),p(""),setTimeout(()=>{const N=j(f);d(D=>[...D,{type:"bot",text:N}]);const C=document.getElementById("chat-messages");C&&(C.scrollTop=C.scrollHeight)},500)},j=A=>{const k=A.toLowerCase();return k.includes("loan")?"To apply for a loan, you'll need to provide your business registration documents, financial statements, and bank statements. Would you like to start an application?":k.includes("document")?"Required documents include: Business registration, 6 months of bank statements, financial statements, and tax clearance certificate. Need help with a specific document?":k.includes("qualify")?"Loan qualification depends on factors like business age (min. 2 years), annual revenue, and credit score. Would you like to check your eligibility?":k.includes("time")||k.includes("long")?"The loan application process typically takes 2-3 business days. Once approved, funds are disbursed within 24 hours.":"I'm here to help with your SME loan queries. You can ask about application requirements, qualification criteria, or documentation needed."};return c.jsxs("div",{className:"min-h-screen flex flex-col bg-white",children:[c.jsx("style",{children:`
        :root {
          --absa-maroon: #990000;
          --absa-dark-maroon: #660000;
          --absa-light-maroon: #cc3333;
          --absa-gray-light: #f9fafb;
          --absa-gray-medium: #f3f4f6;
          --absa-gray-dark: #e5e7eb;
          --absa-text-primary: #1f2937;
          --absa-text-secondary: #4b5563;
          --absa-border-color: #d1d5db;
        }

        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: #fff;
        }

        .login-header {
          background: #fff;
          padding: 10px 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
          border-bottom: 1px solid #e0e0e0;
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        .login-header-left {
          display: flex;
          align-items: center;
        }

        .login-logo-tagline {
          display: flex;
          flex-direction: column;
          font-weight: bold;
          font-size: 10px;
          line-height: 1.1;
          color: #4a4a4a;
          margin-right: 10px;
        }

        .login-absa-logo {
          height: 40px;
          width: 80px;
          background-image: url('https://tse1.mm.bing.net/th/id/OIP.XUskqKciWn_f90bwI07eowHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3');
          background-size: contain;
          background-repeat: no-repeat;
          background-position: center;
          margin-left: -23px;
        }

        .login-header-right {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .login-top-nav-link {
          display: flex;
          align-items: center;
          gap: 5px;
          text-decoration: none;
          color: #555;
          font-size: 13px;
          font-weight: 500;
          transition: color 0.3s ease;
        }
        .login-top-nav-link:hover {
          color: #800020;
        }
        .login-top-nav-link svg {
          color: #555;
          width: 16px;
          height: 16px;
        }

        .login-nav-links {
          display: flex;
          gap: 20px;
        }
        .login-nav-links a {
          text-decoration: none;
          color: #555;
          font-size: 13px;
          font-weight: 500;
          transition: color 0.3s ease;
        }
        .login-nav-links a:hover {
          color: #800020;
        }

        .login-button-group {
          display: flex;
          gap: 10px;
          margin-left: 20px;
        }

        .login-button-group button,
        .login-button-group a {
          border: 1px solid #ccc;
          background-color: #f8f8f8;
          padding: 8px 15px;
          border-radius: 4px;
          font-size: 13px;
          cursor: pointer;
          transition: background-color 0.3s ease, border-color 0.3s ease;
          text-decoration: none;
          color: #555;
          display: inline-flex;
          align-items: center;
        }
        .login-button-group a:hover,
        .login-button-group button:hover {
          background-color: #eee;
        }
        .login-button-group .active-btn {
          background-color: #800020;
          color: white;
          border-color: #800020;
        }
        .login-button-group .active-btn:hover {
          background-color: #600018;
        }

        .login-lang-select {
          font-size: 13px;
          color: #555;
        }
        .login-lang-select select {
          border: none;
          background: transparent;
          font-size: 13px;
          color: #555;
          cursor: pointer;
          padding: 2px 0;
        }
        .login-lang-select select:focus {
          outline: none;
        }

        .mobile-menu-button {
          display: none;
          color: #555;
        }
        .mobile-menu {
          display: none;
          background: #fff;
          padding: 10px 20px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        .mobile-menu a {
          display: block;
          padding: 8px 0;
          color: #555;
          font-size: 13px;
          font-weight: 500;
          text-decoration: none;
          transition: color 0.3s ease;
        }
        .mobile-menu a:hover {
          color: #800020;
        }
        .mobile-menu a.login-link {
          background-color: #800020;
          color: white;
          border-radius: 4px;
          padding: 8px 15px;
          margin-top: 8px;
          text-align: center;
        }
        .mobile-menu a.login-link:hover {
          background-color: #600018;
        }

        .hero-section-abs {
          position: relative;
          width: 100%;
          margin: 0;
          height: 600px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          text-align: right;
        }

        .image-slider-container {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }

        .image-slide {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          opacity: 0;
          transition: opacity 1s ease-in-out;
        }

        .image-slide.active {
          opacity: 1;
        }

        .hero-overlay-abs {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.4);
          z-index: 2;
        }

        .hero-content-abs {
          position: relative;
          z-index: 3;
          padding-right: 10%;
          color: white;
          max-width: 50%;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
        }

        .hero-content-abs h1 {
          font-size: 3rem;
          font-weight: bold;
          margin-bottom: 1rem;
          max-width: 500px;
        }

        .hero-content-abs p {
          font-size: 1.5rem;
          margin-bottom: 2rem;
          max-width: 500px;
        }

        .hero-content-abs .btn-orange {
          background-color: #ff5722;
          color: white;
          padding: 1rem 2rem;
          border-radius: 0.5rem;
          font-size: 1.125rem;
          font-weight: 600;
          text-decoration: none;
          transition: background-color 0.3s ease;
        }

        .hero-content-abs .btn-orange:hover {
          background-color: #e64a19;
        }

        .benefits-section {
          padding: 5rem 2.5rem;
          background-color: white;
        }
        .benefits-section h2 {
          font-size: 1.875rem;
          font-weight: bold;
          text-align: center;
          margin-bottom: 3rem;
          color: #333;
        }
        .benefits-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }
        .benefit-card {
          background: #fff;
          padding: 1.5rem;
          border-radius: 0.5rem;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .benefit-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
        .benefit-card svg {
          color: #800020;
          width: 3rem;
          height: 3rem;
          margin-bottom: 1rem;
        }
        .benefit-card h3 {
          font-size: 1.25rem;
          font-weight: bold;
          margin-bottom: 1rem;
          color: #333;
        }
        .benefit-card p {
          color: #555;
          margin-bottom: 1rem;
        }
        .benefit-card a {
          color: #ff5722;
          display: inline-flex;
          align-items: center;
          font-weight: bold;
        }
        .benefit-card a:hover {
          color: #e64a19;
        }

        footer {
          background-color: #1f2937;
          color: #d1d5db;
          padding: 2rem 1rem;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        footer h4 {
          font-size: 1.125rem;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 0.75rem;
        }
        footer ul {
          list-style: none;
          padding: 0;
        }
        footer ul li {
          margin-bottom: 0.5rem;
        }
        footer a {
          color: #d1d5db;
          text-decoration: none;
          transition: color 0.3s ease;
        }
        footer a:hover {
          color: #ffffff;
        }
        footer .footer-content {
          display: flex;
          justify-content: space-around;
          max-width: 1200px;
          margin: 0 auto;
          flex-wrap: wrap;
        }
        footer .footer-section {
          flex: 1;
          min-width: 200px;
          margin: 0 1rem 1rem;
        }
        footer .border-t {
          border-color: #4b5563;
          margin-top: 1.5rem;
          padding-top: 1rem;
          text-align: center;
          color: #9ca3af;
        }

        .chatbot-container {
          position: fixed;
          bottom: 100px;
          right: 20px;
          width: 350px;
          height: 450px;
          background-color: white;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          z-index: 1000;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .chatbot-header {
          background-color: #800020;
          color: white;
          padding: 15px;
          border-top-left-radius: 12px;
          border-top-right-radius: 12px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 1.1em;
          font-weight: 600;
        }

        .chatbot-close-button {
          background: none;
          border: none;
          color: white;
          cursor: pointer;
          font-size: 1.2em;
          padding: 5px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .chatbot-messages {
          flex-grow: 1;
          padding: 15px;
          overflow-y: auto;
          background-color: #f9fafb;
          border-bottom: 1px solid #e5e7eb;
        }

        .chat-message {
          margin-bottom: 10px;
          display: flex;
          max-width: 80%;
        }

        .chat-message.user {
          justify-content: flex-end;
          margin-left: auto;
        }

        .chat-message.bot {
          justify-content: flex-start;
          margin-right: auto;
        }

        .chat-message-text {
          padding: 10px 15px;
          border-radius: 18px;
          line-height: 1.4;
          font-size: 0.95em;
        }

        .chat-message.user .chat-message-text {
          background-color: #800020;
          color: white;
          border-bottom-right-radius: 2px;
        }

        .chat-message.bot .chat-message-text {
          background-color: #e5e7eb;
          color: #1f2937;
          border-bottom-left-radius: 2px;
        }

        .chatbot-input-form {
          padding: 15px;
          background-color: white;
          border-top: 1px solid #e5e7eb;
          display: flex;
          gap: 10px;
        }

        .chatbot-input-form input {
          flex-grow: 1;
          padding: 10px 15px;
          border: 1px solid #d1d5db;
          border-radius: 20px;
          font-size: 0.95em;
        }

        .chatbot-input-form input:focus {
          outline: none;
          border-color: #800020;
          box-shadow: 0 0 0 2px rgba(128, 0, 32, 0.2);
        }

        .chatbot-input-form button {
          background-color: #800020;
          color: white;
          border: none;
          border-radius: 20px;
          padding: 10px 20px;
          cursor: pointer;
          font-size: 0.95em;
          font-weight: 500;
          transition: background-color 0.3s ease;
        }

        .chatbot-input-form button:hover {
          background-color: #600018;
        }

        @media (max-width: 1024px) {
          .login-header {
            flex-direction: column;
            align-items: flex-start;
            padding: 10px 20px;
          }
          .login-header-right {
            margin-top: 10px;
            flex-wrap: wrap;
            gap: 10px;
          }
          .login-nav-links {
            display: none;
          }
          .mobile-menu-button {
            display: block;
          }
          .mobile-menu.hidden {
            display: none;
          }
          .mobile-menu {
            display: block;
            width: 100%;
          }
          .login-button-group {
            margin-left: 0;
          }
          .hero-section-abs {
            height: 400px;
          }
          .hero-content-abs h1 {
            font-size: 2.5rem;
          }
          .hero-content-abs p {
            font-size: 1.25rem;
          }
          .benefits-section {
            padding: 3rem 1.5rem;
          }
          .footer-content {
            flex-direction: column;
            align-items: center;
          }
          .footer-section {
            margin-bottom: 1.5rem;
          }

          .chatbot-container {
            width: 300px;
            height: 400px;
            bottom: 80px;
            right: 15px;
          }
        }

        @media (max-width: 768px) {
          .login-header {
            padding: 10px 15px;
          }
          .header-logo-text {
            display: none;
          }
          .hero-section-abs {
            height: 350px;
          }
          .hero-content-abs {
            padding-right: 5%;
            align-items: center;
            text-align: center;
            max-width: 90%;
          }
          .hero-content-abs h1 {
            font-size: 2rem;
          }
          .hero-content-abs p {
            font-size: 1rem;
          }
          .benefits-section h2 {
            font-size: 1.5rem;
          }
          .benefit-card {
            padding: 1.25rem;
          }

          .chatbot-container {
            width: 90%;
            max-width: 350px;
            height: 70vh;
            bottom: 15px;
            right: 15px;
            left: 5%;
            transform: translateX(0%);
          }
        }
      `}),c.jsxs("header",{className:"login-header",children:[c.jsxs("div",{className:"login-header-left",children:[c.jsxs("div",{className:"login-logo-tagline",children:[c.jsx("span",{children:"Your"}),c.jsx("span",{children:"Story"}),c.jsx("span",{children:"Matters"})]}),c.jsx("div",{className:"login-absa-logo"}),c.jsxs("nav",{className:"login-nav-links hidden md:flex ml-8",children:[c.jsx("a",{href:"#",children:"Home"}),c.jsx("a",{href:"#",children:"About"}),c.jsx("a",{href:"#",children:"Features"}),c.jsx("a",{href:"#",children:"How it works"}),c.jsx("a",{href:"#",children:"Education Hub"}),c.jsx("a",{href:"#",children:"Credit Scoring"}),c.jsx("a",{href:"#",children:"About Us"}),c.jsx("a",{href:"#",children:"Contact Us"})]})]}),c.jsxs("div",{className:"login-header-right",children:[c.jsxs("div",{className:"login-button-group",children:[c.jsx("a",{href:"#",onClick:m,children:"Login"}),c.jsx("a",{href:"#",onClick:v,children:"Register"})]}),c.jsx("button",{className:"mobile-menu-button md:hidden",onClick:x,children:V3})]})]}),c.jsxs("div",{className:`mobile-menu ${t?"":"hidden"} md:hidden`,children:[c.jsx("a",{href:"#",children:"Home"}),c.jsx("a",{href:"#",children:"About"}),c.jsx("a",{href:"#",children:"Features"}),c.jsx("a",{href:"#",children:"How it works"}),c.jsx("a",{href:"#",children:"Education Hub"}),c.jsx("a",{href:"#",children:"Credit Scoring"}),c.jsx("a",{href:"#",children:"About Us"}),c.jsx("a",{href:"#",children:"Contact Us"}),c.jsx("a",{href:"#",onClick:m,className:"login-link",children:"Login"}),c.jsx("a",{href:"#",onClick:v,className:"login-link",children:"Register"})]}),c.jsxs("section",{className:"hero-section-abs",children:[c.jsx(Z3,{images:h}),c.jsx("div",{className:"hero-overlay-abs"}),c.jsxs("div",{className:"hero-content-abs",children:[c.jsx("h1",{className:"text-white text-5xl font-bold mb-4",children:"Empowering SMEs with Fast, Accessible Loans"}),c.jsx("p",{className:"text-white text-2xl mb-8",children:"ABSA's Digital SME Loan Platform: Simplifying Financing for South Africa's Entrepreneurs"}),c.jsx("a",{href:"https://cib.absa.africa/home/insights-and-events/accelerating-transformative-infrastructure-development-for-long-term-impact/",className:"btn-orange",children:"Find out more"})]})]}),c.jsx("section",{className:"benefits-section",children:c.jsxs("div",{className:"container mx-auto px-4",children:[c.jsx("h2",{className:"text-3xl font-bold text-center mb-12",children:"Key Benefits"}),c.jsxs("div",{className:"benefits-grid",children:[c.jsx(Ec,{icon:H3,title:"Streamlined Application",description:"Quick and easy digital loan application process with minimal paperwork.",link:"#"}),c.jsx(Ec,{icon:Y3,title:"AI-Powered Credit Scoring",description:"Advanced algorithms for fair and comprehensive credit assessment.",link:"#"}),c.jsx(Ec,{icon:K3,title:"24/7 Digital Assistant",description:"Get instant answers to your questions anytime with our AI chatbot.",link:"#"}),c.jsx(Ec,{icon:G3,title:"Financial Education",description:"Access educational resources to improve your business finance knowledge.",link:"#"})]})]})}),c.jsxs("footer",{children:[c.jsxs("div",{className:"footer-content",children:[c.jsxs("div",{className:"footer-section",children:[c.jsx("h4",{children:"About ABSA"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"About Us"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Careers"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Media Centre"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Investor Relations"})})]})]}),c.jsxs("div",{className:"footer-section",children:[c.jsx("h4",{children:"Products"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"Business Loans"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Banking Solutions"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Insurance"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Investments"})})]})]}),c.jsxs("div",{className:"footer-section",children:[c.jsx("h4",{children:"Support"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"Help Centre"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Contact Us"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Security Centre"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Report Fraud"})})]})]}),c.jsxs("div",{className:"footer-section",children:[c.jsx("h4",{children:"Legal"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"Privacy Policy"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Terms of Service"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"POPI Act"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Disclaimers"})})]})]})]}),c.jsx("div",{className:"border-t mt-6 pt-4 text-center",children:c.jsx("p",{children:"© 2025 ABSA Bank. All rights reserved."})})]}),c.jsx("button",{onClick:b,className:"hover:bg-[#a8324a] text-white p-3 rounded-full shadow-lg transition-all z-50",style:{position:"fixed",width:"50px",height:"50px",bottom:"30px",right:"30px",border:"none",outline:"none",backgroundColor:"#800020",display:"flex",alignItems:"center",justifyContent:"center"},children:c.jsx(I3,{className:"w-8 h-8",style:{color:"white",filter:"drop-shadow(0 2px 6px rgba(128,0,32,0.18))"}})}),a&&c.jsxs("div",{className:"chatbot-container",children:[c.jsxs("div",{className:"chatbot-header",children:[c.jsx("span",{children:"ABSA SME Chatbot"}),c.jsx("button",{className:"chatbot-close-button",onClick:b,children:W3})]}),c.jsx("div",{id:"chat-messages",className:"chatbot-messages",children:s.map((A,k)=>c.jsx("div",{className:`chat-message ${A.type}`,children:c.jsx("div",{className:"chat-message-text",children:A.text})},k))}),c.jsxs("form",{className:"chatbot-input-form",onSubmit:w,children:[c.jsx("input",{type:"text",id:"chat-input",value:f,onChange:A=>p(A.target.value),placeholder:"Ask a question...",autoComplete:"off"}),c.jsx("button",{type:"submit",children:"Send"})]})]})]})}const Q3=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("circle",{cx:"12",cy:"12",r:"10"}),c.jsx("path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}),c.jsx("line",{x1:"12",y1:"17",x2:"12.01",y2:"17"})]}),J3=c.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:c.jsx("path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2 2.18 2 2 0 0 1 4.08 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-1.18 2.19l-.73.27a2 2 0 0 0-.96 1.07A10.51 10.51 0 0 0 12 22a10.51 10.51 0 0 0 4.09-1.37 2 2 0 0 0 1.07-.96l.27-.73A2 2 0 0 1 21.27 15.81a12.84 12.84 0 0 0 2.81.7H22z"})}),eT=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"}),c.jsx("circle",{cx:"12",cy:"7.5",r:"4.5"})]}),tT=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("rect",{x:"2",y:"7",width:"20",height:"15",rx:"2",ry:"2"}),c.jsx("line",{x1:"10",y1:"12",x2:"14",y2:"12"}),c.jsx("line",{x1:"12",y1:"17",x2:"12.01",y2:"17"}),c.jsx("line",{x1:"7",y1:"12",x2:"7.01",y2:"12"}),c.jsx("line",{x1:"17",y1:"12",x2:"17.01",y2:"12"}),c.jsx("line",{x1:"7",y1:"17",x2:"7.01",y2:"17"}),c.jsx("line",{x1:"17",y1:"17",x2:"17.01",y2:"17"})]}),nT=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("rect",{x:"3",y:"11",width:"18",height:"11",rx:"2",ry:"2"}),c.jsx("path",{d:"M7 11V7a5 5 0 0 1 10 0v4"})]}),rT=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12z"}),c.jsx("path",{d:"M12 22a2 2 0 0 0 2-2H10a2 2 0 0 0 2 2z"}),c.jsx("path",{d:"M15 12h2a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-2V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v2H7a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2"})]}),aT=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"}),c.jsx("line",{x1:"3",y1:"6",x2:"21",y2:"6"}),c.jsx("path",{d:"M16 10a4 4 0 0 1-8 0"})]}),iT=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("line",{x1:"3",y1:"22",x2:"21",y2:"22"}),c.jsx("path",{d:"M12 14.5V2L22 7V22H2V7L12 2V14.5"}),c.jsx("path",{d:"M9 12h6"})]}),oT=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("rect",{x:"1",y:"4",width:"22",height:"16",rx:"2",ry:"2"}),c.jsx("line",{x1:"1",y1:"10",x2:"23",y2:"10"})]}),lT=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2",ry:"2"}),c.jsx("line",{x1:"16",y1:"2",x2:"16",y2:"6"}),c.jsx("line",{x1:"8",y1:"2",x2:"8",y2:"6"}),c.jsx("line",{x1:"3",y1:"10",x2:"21",y2:"10"})]}),sT=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("circle",{cx:"12",cy:"12",r:"10"}),c.jsx("line",{x1:"12",y1:"8",x2:"12",y2:"16"}),c.jsx("line",{x1:"8",y1:"12",x2:"16",y2:"12"})]});function cT(){const e=ar(),t=n=>{n.preventDefault(),e("/dashboard")};return c.jsxs("div",{className:"login-page-container",children:[c.jsx("style",{children:`
                .login-page-container {
                    font-family: 'Arial', 'Helvetica Neue', Helvetica, sans-serif;
                    background-color: #f2f2f2; /* Light grey background for the whole page */
                    color: #333;
                    min-height: 100vh;
                    display: flex;
                    flex-direction: column;
                }

                /* Header */
                .login-header {
                    background: #fff;
                    padding: 10px 40px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
                    border-bottom: 1px solid #e0e0e0;
                }

                .login-header-left {
                    display: flex;
                    align-items: center;
                }

                .login-logo-tagline {
                    display: flex;
                    flex-direction: column;
                    font-weight: bold;
                    font-size: 10px;
                    line-height: 1.1;
                    color: #4a4a4a;
                    margin-right: 10px;
                    text-align: right; /* Add this line to align text to the right */
                }

                .login-absa-logo {
                    height: 40px;
                    width: 80px;
                    background-image: url('absa-logo.jpeg');
                    background-size: contain;
                    background-repeat: no-repeat;
                    background-position: center;
                    margin-left: -23px; /* Space from tagline */
                }

                .login-header-right {
                    display: flex;
                    align-items: center;
                    gap: 20px;
                }

                .login-top-nav-link {
                    display: flex;
                    align-items: center;
                    gap: 5px;
                    text-decoration: none;
                    color: #555;
                    font-size: 13px;
                    font-weight: 500;
                    transition: color 0.3s ease;
                }
                .login-top-nav-link:hover {
                    color: #800020;
                }
                .login-top-nav-link svg {
                    color: #555;
                }

                .login-button-group {
                    display: flex;
                    gap: 10px;
                    margin-left: 20px;
                }

                .login-button-group button {
                    border: 1px solid #ccc;
                    background-color: #f8f8f8;
                    padding: 8px 15px;
                    border-radius: 4px;
                    font-size: 13px;
                    cursor: pointer;
                    transition: background-color 0.3s ease, border-color 0.3s ease;
                }
                .login-button-group button:hover {
                    background-color: #eee;
                }
                .login-button-group .active-btn {
                    background-color: #800020; /* Burgundy */
                    color: white;
                    border-color: #800020;
                }
                .login-button-group .active-btn:hover {
                    background-color: #600018;
                }

                /* Language selection */
                .login-lang-select {
                    font-size: 13px;
                    color: #555;
                }
                .login-lang-select select {
                    border: none;
                    background: transparent;
                    font-size: 13px;
                    color: #555;
                    cursor: pointer;
                    padding: 2px 0;
                }
                .login-lang-select select:focus {
                    outline: none;
                }


                /* Main Content Area */
                .login-main-content {
                    display: flex;
                    padding: 30px 40px;
                    gap: 30px;
                    flex-grow: 1; /* Allows it to take up available space */
                }

                /* Left Section - Login Form */
                .login-left-panel {
                    flex: 1;
                    max-width: 400px; /* Constrain width */
                    background: #fff;
                    border-radius: 8px;
                    padding: 30px;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                    display: flex;
                    flex-direction: column;
                    gap: 20px;
                }

                .login-header-area {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                    margin-bottom: 20px;
                }
                .login-icon-box {
                    background-color: #f0f0f0;
                    border-radius: 50%;
                    width: 50px;
                    height: 50px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }
                .login-icon-box svg {
                    width: 24px;
                    height: 24px;
                    color: #800020; /* Burgundy */
                }
                .login-details-title {
                    font-size: 1.5rem;
                    font-weight: bold;
                    color: #333;
                }

                .login-virtual-keyboard {
                    display: flex;
                    align-items: center;
                    justify-content: flex-end;
                    gap: 8px;
                    color: #555;
                    font-size: 13px;
                    cursor: pointer;
                    margin-top: -15px; /* Adjust spacing */
                    margin-bottom: 20px;
                }
                .login-virtual-keyboard svg {
                    color: #800020;
                }

                .login-form-group {
                    margin-bottom: 15px;
                }
                .login-form-group label {
                    display: flex;
                    align-items: center;
                    font-weight: bold;
                    color: #555;
                    margin-bottom: 8px;
                    cursor: pointer; /* Makes labels clickable for their input */
                }
                .login-form-group label svg {
                    margin-right: 8px;
                    color: #800020;
                }
                .login-warning-text {
                    font-size: 15px;
                    color: #555;
                    text-align: center;
                    margin-top: 2px;
                    margin-bottom: 20px;
                }
                .login-form-group input {
                    width: 100%;
                    padding: 10px;
                    border: 1px solid #ccc;
                    border-radius: 4px;
                    font-size: 1rem;
                    box-sizing: border-box; /* Include padding in width */
                }
                .login-form-group input:focus {
                    outline: none;
                    border-color: #800020;
                    box-shadow: 0 0 0 2px rgba(128, 0, 32, 0.2);
                }

                .login-disclaimer {
                    font-size: 0.8rem;
                    color: #777;
                    margin-top: 5px;
                    margin-bottom: -10px;
                }

                .login-form-buttons {
                    display: flex;
                    flex-direction: column;
                    gap: 15px;
                    margin-top: 20px;
                }
                .login-form-buttons button {
                    width: 100%;
                    padding: 12px;
                    border: none;
                    border-radius: 5px;
                    font-size: 1rem;
                    font-weight: bold;
                    cursor: pointer;
                    transition: background-color 0.3s ease, box-shadow 0.3s ease;
                }
                .login-next-btn {
                    background-color: #ff5722; /* Orange-red from image */
                    color: white;
                }
                .login-next-btn:hover {
                    background-color: #e64a19;
                    box-shadow: 0 2px 5px rgba(0,0,0,0.2);
                }
                .login-forgot-pin-btn {
                    background-color: #f2f2f2;
                    color: #ff5722;
                    border: 1px solid #ff5722;
                }
                .login-forgot-pin-btn:hover {
                    background-color: #ffe0b2;
                    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
                }


                /* Right Section */
                .login-right-panel {
                    flex: 2;
                    display: flex;
                    flex-direction: column;
                    gap: 30px;
                    min-width: 500px;
                }

                .login-top-banner {
                    background-color: #800020; /* Burgundy */
                    color: white;
                    padding: 20px 30px;
                    border-radius: 8px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                .login-top-banner h2 {
                    font-size: 1.8rem;
                    margin: 0;
                }
                .login-top-banner p {
                    font-size: 0.9rem;
                    margin: 5px 0 0;
                    color: #f0f0f0;
                }
                .login-banner-image {
                    width: 120px; /* Adjust size as needed */
                    height: 80px;
                    background-color: #ff5722; /* Placeholder for banner image */
                    border-radius: 5px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-weight: bold;
                    font-size: 0.8rem;
                }

                .login-info-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 20px;
                    flex-grow: 1;
                }

                .login-info-section {
                    background: #fff;
                    border-radius: 8px;
                    padding: 25px;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                .login-info-section h3 {
                    font-size: 1.2rem;
                    color: #333;
                    margin-bottom: 20px;
                }
                .login-info-list {
                    list-style: none;
                    padding: 0;
                    margin: 0;
                }
                .login-info-item {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 12px 0;
                    border-bottom: 1px solid #eee;
                    font-size: 0.95rem;
                    color: #555;
                }
                .login-info-item:last-child {
                    border-bottom: none;
                }
                .login-info-item .icon-text {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }
                .login-info-item svg {
                    color: #800020; /* Burgundy */
                }
                .login-info-item .arrow-icon {
                    color: #888;
                }

                .login-bottom-cards {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 20px;
                }

                .login-card {
                    background-color: #800020; /* Burgundy */
                    color: white;
                    padding: 25px;
                    border-radius: 8px;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                    position: relative; /* For the graphic */
                    overflow: hidden;
                    min-height: 180px; /* Ensure sufficient height */
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                }
                .login-card h4 {
                    font-size: 1.2rem;
                    margin-top: 0;
                    margin-bottom: 15px;
                }
                .login-card p {
                    font-size: 0.9rem;
                    line-height: 1.5;
                    margin-bottom: 20px;
                    flex-grow: 1; /* Allow description to take space */
                }
                .login-card button {
                    background-color: white;
                    color: #800020;
                    border: none;
                    padding: 10px 20px;
                    border-radius: 5px;
                    font-weight: bold;
                    cursor: pointer;
                    transition: background-color 0.3s ease, transform 0.2s ease;
                    align-self: flex-start; /* Align button to start */
                }
                .login-card button:hover {
                    background-color: #f0f0f0;
                    transform: translateY(-2px);
                }

                .login-card-graphic {
                    position: absolute;
                    bottom: -20px;
                    right: -20px;
                    width: 150px;
                    height: 150px;
                    background-color: rgba(255, 255, 255, 0.1); /* Slightly transparent white */
                    border-radius: 50%; /* Circle shape */
                    opacity: 0.8;
                    display: flex;
                    align-items: flex-end;
                    justify-content: flex-end;
                }
                .login-card-graphic.left .graphic-inner {
                    width: 80px;
                    height: 120px;
                    background-color: #e64a19; /* Orange for the phone */
                    border-radius: 10px;
                    margin-right: 15px;
                    margin-bottom: 5px;
                }
                .login-card-graphic.right .graphic-inner {
                    width: 100px;
                    height: 100px;
                    background-color: #e64a19; /* Orange for the pie chart */
                    border-radius: 50%;
                    margin-right: 10px;
                    margin-bottom: 10px;
                }
                /* Simulating the chart slices - very basic */
                .login-card-graphic.right .graphic-inner::before {
                    content: '';
                    position: absolute;
                    width: 50%;
                    height: 50%;
                    background-color: #ffcc80; /* Lighter orange */
                    clip-path: polygon(0 0, 100% 0, 100% 100%, 0 50%); /* Simplified slice */
                    transform-origin: top left;
                    transform: rotate(-30deg);
                }
                .login-card-graphic.right .graphic-inner::after {
                    content: '';
                    position: absolute;
                    width: 50%;
                    height: 50%;
                    background-color: #ffd1d1; /* Even lighter */
                    clip-path: polygon(0 0, 100% 0, 100% 100%, 0 50%);
                    transform-origin: top left;
                    transform: rotate(60deg);
                }

                /* Responsive Adjustments */
                @media (max-width: 1024px) {
                    .login-main-content {
                        flex-direction: column;
                        align-items: center;
                        padding: 20px;
                    }
                    .login-left-panel, .login-right-panel {
                        max-width: 100%;
                        width: 100%;
                    }
                    .login-right-panel {
                        min-width: unset;
                    }
                    .login-info-grid, .login-bottom-cards {
                        grid-template-columns: 1fr;
                    }
                    .login-header {
                        flex-direction: column;
                        align-items: flex-start;
                        padding: 10px 20px;
                    }
                    .login-header-right {
                        margin-top: 10px;
                        flex-wrap: wrap;
                        gap: 10px;
                    }
                    .login-button-group {
                        margin-left: 0;
                    }
                }

                footer {
                    background-color: #1f2937;
                    color: #d1d5db;
                    padding: 2rem 1rem;
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                }
                footer h4 {
                    font-size: 1.125rem;
                    font-weight: 600;
                    color: #ffffff;
                    margin-bottom: 0.75rem;
                }
                footer ul {
                    list-style: none;
                    padding: 0;
                }
                footer ul li {
                    margin-bottom: 0.5rem;
                }
                footer a {
                    color: #d1d5db;
                    text-decoration: none;
                    transition: color 0.3s ease;
                }
                footer a:hover {
                    color: #ffffff;
                }
                footer .footer-content {
                    display: flex;
                    justify-content: space-around;
                    max-width: 1200px;
                    margin: 0 auto;
                    flex-wrap: wrap;
                }
                footer .footer-section {
                    flex: 1;
                    min-width: 200px;
                    margin: 0 1rem 1rem;
                }
                footer .border-t {
                    border-color: #4b5563;
                    margin-top: 1.5rem;
                    padding-top: 1rem;
                    text-align: center;
                    color: #9ca3af;
                }

                @media (max-width: 768px) {
                    .login-header {
                        padding: 10px 15px;
                    }
                    .login-main-content {
                        padding: 15px;
                    }
                    .login-left-panel, .login-info-section, .login-card {
                        padding: 20px;
                    }
                    .login-details-title {
                        font-size: 1.3rem;
                    }
                    .login-top-banner h2 {
                        font-size: 1.5rem;
                    }
                    .login-banner-image {
                        width: 100px;
                        height: 70px;
                    }
                        .footer-content {
                        flex-direction: column;
                        align-items: center;
                    }
                    .footer-section {
                        margin-bottom: 1.5rem;
                    }
                }
            `}),c.jsxs("header",{className:"login-header",children:[c.jsxs("div",{className:"login-header-left",children:[c.jsxs("div",{className:"login-logo-tagline",children:[c.jsx("span",{children:"Your"}),c.jsx("span",{children:"Story"}),c.jsx("span",{children:"Matters"})]}),c.jsx("div",{className:"login-absa-logo"}),c.jsx("span",{style:{marginLeft:"10px",fontSize:"14px",fontWeight:"bold",color:"#4a4a4a"},children:"Absa Online Banking"})]}),c.jsxs("div",{className:"login-header-right",children:[c.jsxs("a",{href:"#",className:"login-top-nav-link",children:[Q3," Get help with Online Banking"]}),c.jsxs("a",{href:"#",className:"login-top-nav-link",children:[J3," Contact us"]}),c.jsx("div",{className:"login-lang-select",children:c.jsxs("select",{children:[c.jsx("option",{value:"en",children:"Afrikaans"}),c.jsx("option",{value:"af",selected:!0,children:"English"})]})}),c.jsxs("div",{className:"login-button-group",children:[c.jsx("button",{className:"active-btn",children:"Login"}),c.jsx("button",{children:"Register"})]})]})]}),c.jsxs("main",{className:"login-main-content",children:[c.jsxs("div",{className:"login-left-panel",children:[c.jsxs("div",{className:"login-header-area",children:[c.jsx("div",{className:"login-icon-box",children:eT}),c.jsx("h2",{className:"login-details-title",children:"Login details"})]}),c.jsxs("div",{className:"login-virtual-keyboard",children:["Turn on virtual keyboard ",tT]}),c.jsx("p",{className:"login-warning-text",children:"Never share your login details with anyone"}),c.jsxs("div",{className:"login-form-group",children:[c.jsx("label",{htmlFor:"access-account-number",children:"Access account number"}),c.jsx("input",{type:"text",id:"access-account-number"}),c.jsx("p",{className:"login-disclaimer",children:"Account number used when you registered for Online Banking"})]}),c.jsxs("div",{className:"login-form-group",children:[c.jsx("label",{htmlFor:"pin-input",children:"PIN"}),c.jsx("input",{type:"password",id:"pin-input"})]}),c.jsxs("div",{className:"login-form-group",children:[c.jsx("label",{htmlFor:"user-number-input",children:"User Number"}),c.jsx("input",{type:"text",id:"user-number-input"})]}),c.jsxs("div",{className:"login-form-buttons",children:[c.jsx("button",{className:"login-next-btn",onClick:t,children:"Next"}),c.jsx("button",{className:"login-forgot-pin-btn",children:"Forgot PIN?"})]})]}),c.jsxs("div",{className:"login-right-panel",children:[c.jsxs("div",{className:"login-top-banner",children:[c.jsxs("div",{children:[c.jsx("h2",{children:"Absa Online login has a new look!"}),c.jsx("p",{children:"But don't worry, it still works the same way."})]}),c.jsx("div",{className:"login-banner-image",children:c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"60",height:"40",viewBox:"0 0 24 24",fill:"none",stroke:"white",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("polyline",{points:"20 6 9 17 4 12"}),c.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",ry:"2"}),c.jsx("line",{x1:"8",y1:"12",x2:"16",y2:"12"}),c.jsx("line",{x1:"8",y1:"16",x2:"16",y2:"16"}),c.jsx("line",{x1:"8",y1:"8",x2:"12",y2:"8"})]})})]}),c.jsxs("div",{className:"login-info-grid",children:[c.jsxs("div",{className:"login-info-section",children:[c.jsx("h3",{children:"Security centre"}),c.jsxs("ul",{className:"login-info-list",children:[c.jsxs("li",{className:"login-info-item",children:[c.jsxs("span",{className:"icon-text",children:[nT," Security measures and enhancements"]}),c.jsx("span",{className:"arrow-icon",children:">"})]}),c.jsxs("li",{className:"login-info-item",children:[c.jsxs("span",{className:"icon-text",children:[rT," Latest scams and schemes"]}),c.jsx("span",{className:"arrow-icon",children:">"})]}),c.jsxs("li",{className:"login-info-item",children:[c.jsxs("span",{className:"icon-text",children:[aT," Shop online with ease"]}),c.jsx("span",{className:"arrow-icon",children:">"})]})]})]}),c.jsxs("div",{className:"login-info-section",children:[c.jsx("h3",{children:"Useful information"}),c.jsxs("ul",{className:"login-info-list",children:[c.jsxs("li",{className:"login-info-item",children:[c.jsxs("span",{className:"icon-text",children:[iT," Grandmark International Pty Ltd"]}),c.jsx("span",{className:"arrow-icon",children:">"})]}),c.jsxs("li",{className:"login-info-item",children:[c.jsxs("span",{className:"icon-text",children:[oT," Explore more ways to do your banking"]}),c.jsx("span",{className:"arrow-icon",children:">"})]}),c.jsxs("li",{className:"login-info-item",children:[c.jsxs("span",{className:"icon-text",children:[sT," 2025 Benefits and Pricing"]}),c.jsx("span",{className:"arrow-icon",children:">"})]}),c.jsxs("li",{className:"login-info-item",children:[c.jsxs("span",{className:"icon-text",children:[lT," Next planned maintenance"]}),c.jsx("span",{className:"arrow-icon",children:">"})]})]})]})]}),c.jsxs("div",{className:"login-bottom-cards",children:[c.jsxs("div",{className:"login-card",children:[c.jsx("h4",{children:"#ProtectYourKeysToTheSafe"}),c.jsx("p",{children:"Keep your PINs, passwords and transaction verifications safe."}),c.jsx("button",{children:"Learn more"}),c.jsxs("div",{className:"login-card-graphic left",children:[c.jsx("div",{className:"graphic-inner"})," "]})]}),c.jsxs("div",{className:"login-card",children:[c.jsx("h4",{children:"2025 benefits and pricing"}),c.jsx("p",{children:"Free Rewards, better banking and more value."}),c.jsx("button",{children:"Learn more"}),c.jsxs("div",{className:"login-card-graphic right",children:[c.jsx("div",{className:"graphic-inner"})," "]})]})]})]})]}),c.jsxs("footer",{children:[c.jsxs("div",{className:"footer-content",children:[c.jsxs("div",{className:"footer-section",children:[c.jsx("h4",{children:"About ABSA"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"About Us"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Careers"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Media Centre"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Investor Relations"})})]})]}),c.jsxs("div",{className:"footer-section",children:[c.jsx("h4",{children:"Products"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"Business Loans"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Banking Solutions"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Insurance"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Investments"})})]})]}),c.jsxs("div",{className:"footer-section",children:[c.jsx("h4",{children:"Support"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"Help Centre"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Contact Us"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Security Centre"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Report Fraud"})})]})]}),c.jsxs("div",{className:"footer-section",children:[c.jsx("h4",{children:"Legal"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"Privacy Policy"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Terms of Service"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"POPI Act"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Disclaimers"})})]})]})]}),c.jsx("div",{className:"border-t mt-6 pt-4 text-center",children:c.jsx("p",{children:"© 2025 ABSA Bank. All rights reserved."})})]})]})}const uT=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"}),c.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]}),dT=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M5.52 19c.64-2.2 1.84-3.38 3.48-4.32 1.04-.6 2.15-.98 3.19-.98.81 0 1.59.21 2.3.51 1.64.7 2.84 1.82 3.48 4.02"}),c.jsx("circle",{cx:"12",cy:"7.5",r:"4.5"})]}),fT=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("line",{x1:"12",y1:"5",x2:"12",y2:"19"}),c.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"})]}),hT=c.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"48",height:"48",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1",strokeLinecap:"round",strokeLinejoin:"round",children:c.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"})}),pT=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"48",height:"48",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("circle",{cx:"12",cy:"12",r:"10"}),c.jsx("polyline",{points:"12 6 12 12 16 14"})]}),mT=c.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"48",height:"48",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1",strokeLinecap:"round",strokeLinejoin:"round",children:c.jsx("polyline",{points:"22 12 18 12 15 21 9 3 6 12 2 12"})}),Cc=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),c.jsx("polyline",{points:"12 5 19 12 12 19"})]}),gT=({color:e})=>c.jsx("svg",{width:"10",height:"10",viewBox:"0 0 10 10",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:c.jsx("circle",{cx:"5",cy:"5",r:"5",fill:e})});function vT(){const e=ar(),t=[{id:"L-20250214-001",purpose:"Expansion",amount:"R500,000",interest:"8.5%",status:"Active",action:"View"},{id:"L-20250214-042",purpose:"Equipment",amount:"R250,000",interest:"7.9%",status:"Active",action:"View"}],n=[{id:"L-20250214-089",purpose:"Working Capital",amount:"R250,000",interest:"8.2%",status:"Pending",action:"Track"}],a=[{stage:"Application Submitted",date:"May 10, 2025 - 10:23 AM",active:!0},{stage:"Initial Review",date:"May 10, 2025 - 11:30 AM",active:!0},{stage:"Documents Verified",date:"May 11, 2025 - 09:56 AM",active:!0},{stage:"Credit Assessment",date:"In Progress",active:!0,isCreditAssessment:!0},{stage:"Final Approval",date:"Pending",active:!1}],o=[{id:"L-20250214-001",dueDate:"Jun 15, 2025",amount:"R25,000",status:"Due",action:"Pay Now"},{id:"L-20250214-042",dueDate:"Jul 1, 2025",amount:"R12,500",status:"Upcoming",action:"View"}],s=()=>{e("/application")},d=()=>{e("/credit-score")};return c.jsxs("div",{className:"dashboard-container",children:[c.jsx("style",{children:`
                .dashboard-container {
                    font-family: 'Arial', 'Helvetica Neue', Helvetica, sans-serif;
                    background-color: #f2f2f2; /* Light grey background */
                    color: #333;
                    min-height: 100vh;
                    display: flex;
                    flex-direction: column;
                }

                /* Header Styles */
                .dashboard-header {
                    background: #fff;
                    padding: 10px 40px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
                    border-bottom: 1px solid #e0e0e0;
                }

                .dashboard-header-left {
                    display: flex;
                    align-items: center;
                    position: relative;
                }

                .dashboard-logo-tagline {
                    display: flex;
                    flex-direction: column;
                    font-weight: bold;
                    font-size: 10px;
                    line-height: 1.1;
                    color: #4a4a4a;
                    position: absolute;
                    right: 60px;
                    white-space: nowrap;
                    transform: rotate(0deg);
                    transform-origin: bottom right; 
                    text-align: right; /* Add this line to align text to the right */
                }

                .dashboard-absa-logo-img {
                    height: 35px;
                    width: 80px;
                    background-image: url('/absa-logo.jpeg');
                    background-size: contain;
                    background-repeat: no-repeat;
                    background-position: center;
                    margin-left: 10px; /* Space from tagline */
                }

                .dashboard-nav-links {
                    display: flex;
                    align-items: center;
                    gap: 25px;
                    margin-left: 30px;
                }
                .dashboard-nav-links a {
                    text-decoration: none;
                    color: #555;
                    font-size: 14px;
                    font-weight: 500;
                    padding: 5px 0;
                    transition: color 0.3s ease, border-bottom-color 0.3s ease;
                }
                .dashboard-nav-links a:hover, .dashboard-nav-links a.active {
                    color: #800020; /* Burgundy */
                    border-bottom: 2px solid #800020; /* Burgundy */
                }

                .dashboard-header-right {
                    display: flex;
                    align-items: center;
                    gap: 20px;
                }
                .dashboard-header-right .icon-btn {
                    background: none;
                    border: none;
                    cursor: pointer;
                    padding: 5px;
                    display: flex;
                    align-items: center;
                    color: #555;
                    transition: color 0.3s ease;
                }
                .dashboard-header-right .icon-btn:hover {
                    color: #800020;
                }
                .dashboard-user-info {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    font-size: 14px;
                    font-weight: bold;
                    color: #333;
                }
                .dashboard-user-info svg {
                    color: #800020; /* Burgundy */
                }

                /* Main Content */
                .dashboard-main-content {
                    padding: 30px 40px;
                    flex-grow: 1;
                }

                .dashboard-welcome-section {
                    background-color: #800020; /* Burgundy */
                    color: white;
                    padding: 25px 30px;
                    border-radius: 8px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 30px;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                .dashboard-welcome-section h1 {
                    font-size: 2rem;
                    margin: 0;
                    font-weight: bold;
                }
                .dashboard-welcome-section p {
                    font-size: 1rem;
                    margin: 5px 0 0;
                    color: #f0f0f0;
                }
                .dashboard-new-application-btn {
                    background-color: white;
                    color: #800020;
                    border: none;
                    padding: 10px 20px;
                    border-radius: 5px;
                    font-weight: bold;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 5px;
                    transition: background-color 0.3s ease, transform 0.2s ease;
                }
                .dashboard-new-application-btn:hover {
                    background-color: #f0f0f0;
                    transform: translateY(-2px);
                }
                .dashboard-new-application-btn svg {
                    color: #800020;
                }

                /* Summary Cards */
                .dashboard-summary-cards {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                    gap: 30px;
                    margin-bottom: 30px;
                }
                .dashboard-card {
                    background: #fff;
                    border-radius: 8px;
                    padding: 25px;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    position: relative;
                    overflow: hidden;
                }
                .dashboard-card h3 {
                    font-size: 1.2rem;
                    margin-top: 0;
                    margin-bottom: 10px;
                    color: #555;
                }
                .dashboard-card .main-value {
                    font-size: 2.5rem;
                    font-weight: bold;
                    color: #333;
                    margin-bottom: 10px;
                }
                .dashboard-card .sub-text {
                    font-size: 0.9rem;
                    color: #777;
                    margin-bottom: 20px;
                }
                .dashboard-card .view-details-link {
                    color: #800020;
                    text-decoration: none;
                    font-weight: bold;
                    font-size: 0.9rem;
                    display: flex;
                    align-items: center;
                    gap: 5px;
                }
                .dashboard-card .view-details-link:hover {
                    text-decoration: underline;
                }
                .dashboard-card .icon-background {
                    position: absolute;
                    top: 15px;
                    right: 15px;
                    color: rgba(128, 0, 32, 0.1); /* Light burgundy */
                    font-size: 60px; /* Adjust size of background icon */
                    line-height: 1;
                    pointer-events: none;
                    transform: rotate(-15deg);
                }
                .dashboard-card .icon-background svg {
                    width: 80px;
                    height: 80px;
                }
                .dashboard-card.credit-score .main-value {
                    color: #28a745; /* Green for excellent */
                }
                .dashboard-card.credit-score .sub-text span {
                    color: #28a745;
                    font-weight: bold;
                }


                /* Loan Overview & Recent Application Status */
                .dashboard-lower-sections {
                    display: grid;
                    grid-template-columns: 2fr 1fr; /* Loan Overview wider than Status */
                    gap: 30px;
                    margin-bottom: 30px;
                }

                .dashboard-table-section, .dashboard-status-section {
                    background: #fff;
                    border-radius: 8px;
                    padding: 25px;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                .dashboard-table-section h3, .dashboard-status-section h3 {
                    font-size: 1.2rem;
                    margin-top: 0;
                    margin-bottom: 20px;
                    color: #333;
                }

                /* Table Styling */
                .dashboard-table {
                    width: 100%;
                    border-collapse: collapse;
                    font-size: 0.9rem;
                }
                .dashboard-table th, .dashboard-table td {
                    padding: 12px 15px;
                    text-align: left;
                    border-bottom: 1px solid #eee;
                }
                .dashboard-table th {
                    background-color: #f8f8f8;
                    font-weight: bold;
                    color: #555;
                    text-transform: uppercase;
                }
                .dashboard-table tbody tr:last-child td {
                    border-bottom: none;
                }
                .dashboard-table .status-badge {
                    padding: 5px 10px;
                    border-radius: 4px;
                    font-weight: bold;
                    font-size: 0.8rem;
                    color: white;
                    display: inline-block;
                }
                .dashboard-table .status-active {
                    background-color: #28a745; /* Green */
                }
                .dashboard-table .status-pending {
                    background-color: #ffc107; /* Yellow */
                    color: #333;
                }
                .dashboard-table .action-link {
                    color: #800020;
                    text-decoration: none;
                    font-weight: bold;
                }
                .dashboard-table .action-link:hover {
                    text-decoration: underline;
                }

                /* Recent Application Status Styling */
                .dashboard-status-list {
                    list-style: none;
                    padding: 0;
                    margin: 0;
                }
                .dashboard-status-item {
                    display: flex;
                    align-items: flex-start;
                    margin-bottom: 15px;
                    font-size: 0.95rem;
                    color: #555;
                }
                .dashboard-status-item .status-dot {
                    margin-right: 10px;
                    margin-top: 5px; /* Align dot with text */
                    flex-shrink: 0;
                }
                .dashboard-status-item .status-text strong {
                    display: block;
                    color: #333;
                    font-weight: normal; /* Override default strong bold */
                }
                .dashboard-status-item .status-text .date {
                    font-size: 0.85rem;
                    color: #777;
                }
                .dashboard-status-item.active .status-text strong {
                    font-weight: bold;
                }
                .dashboard-status-item.pending .status-text {
                    opacity: 0.6; /* Dim pending items */
                }
                .dashboard-status-all-details {
                    color: #800020;
                    text-decoration: none;
                    font-weight: bold;
                    font-size: 0.9rem;
                    display: block;
                    margin-top: 20px;
                    text-align: right;
                }
                .dashboard-status-all-details:hover {
                    text-decoration: underline;
                }

                /* Upcoming Payments */
                .dashboard-upcoming-payments {
                    background: #fff;
                    border-radius: 8px;
                    padding: 25px;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                .dashboard-upcoming-payments h3 {
                    font-size: 1.2rem;
                    margin-top: 0;
                    margin-bottom: 20px;
                    color: #333;
                }

                /* Responsive Adjustments */
                @media (max-width: 1200px) {
                    .dashboard-header {
                        padding: 10px 20px;
                    }
                    .dashboard-nav-links {
                        gap: 15px;
                        margin-left: 15px;
                    }
                    .dashboard-main-content {
                        padding: 20px;
                    }
                    .dashboard-summary-cards, .dashboard-lower-sections, .dashboard-bottom-cards {
                        grid-template-columns: 1fr; /* Stack columns on smaller screens */
                    }
                    .dashboard-lower-sections {
                        grid-template-columns: 1fr;
                    }
                }

                @media (max-width: 768px) {
                    .dashboard-header {
                        flex-direction: column;
                        align-items: flex-start;
                        padding: 10px 15px;
                    }
                    .dashboard-header-left, .dashboard-header-right {
                        width: 100%;
                        justify-content: space-between;
                        margin-bottom: 10px;
                    }
                    .dashboard-logo-tagline {
                        position: static; /* Remove absolute positioning on small screens */
                        text-align: left;
                        margin-right: 0;
                        margin-bottom: 10px;
                        transform: none; /* Remove rotation */
                    }
                    .dashboard-absa-logo-img {
                        margin-left: 0;
                    }
                    .dashboard-nav-links {
                        flex-wrap: wrap;
                        justify-content: center;
                        margin-left: 0;
                        margin-top: 10px;
                    }
                    .dashboard-nav-links a {
                        font-size: 13px;
                        padding: 5px;
                    }
                    .dashboard-welcome-section {
                        flex-direction: column;
                        align-items: flex-start;
                        text-align: left;
                        padding: 20px;
                    }
                    .dashboard-new-application-btn {
                        margin-top: 15px;
                        width: 100%;
                        justify-content: center;
                    }
                    .dashboard-card, .dashboard-table-section, .dashboard-status-section, .dashboard-upcoming-payments {
                        padding: 20px;
                    }
                    .dashboard-table th, .dashboard-table td {
                        padding: 8px 10px;
                        font-size: 0.85rem;
                    }
                    .dashboard-table .status-badge {
                        padding: 3px 6px;
                        font-size: 0.7rem;
                    }
                }
                
                footer {
                    background-color: #1f2937;
                    color: #d1d5db;
                    padding: 2rem 1rem;
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                }
                footer h4 {
                    font-size: 1.125rem;
                    font-weight: 600;
                    color: #ffffff;
                    margin-bottom: 0.75rem;
                }
                footer ul {
                    list-style: none;
                    padding: 0;
                }
                footer ul li {
                    margin-bottom: 0.5rem;
                }
                footer a {
                    color: #d1d5db;
                    text-decoration: none;
                    transition: color 0.3s ease;
                }
                footer a:hover {
                    color: #ffffff;
                }
                footer .footer-content {
                    display: flex;
                    justify-content: space-around;
                    max-width: 1200px;
                    margin: 0 auto;
                    flex-wrap: wrap;
                }
                footer .footer-section {
                    flex: 1;
                    min-width: 200px;
                    margin: 0 1rem 1rem;
                }
                footer .border-t {
                    border-color: #4b5563;
                    margin-top: 1.5rem;
                    padding-top: 1rem;
                    text-align: center;
                    color: #9ca3af;
                }

                @media (max-width: 1024px) {
                    .login-header {
                        flex-direction: column;
                        align-items: flex-start;
                        padding: 10px 20px;
                    }
                    .login-header-right {
                        margin-top: 10px;
                        flex-wrap: wrap;
                        gap: 10px;
                    }
                    .login-nav-links {
                        display: none;
                    }
                    .mobile-menu-button {
                        display: block;
                    }
                    .mobile-menu.hidden {
                        display: none;
                    }
                    .mobile-menu {
                        display: block;
                        width: 100%;
                    }
                    .login-button-group {
                        margin-left: 0;
                    }
                    .hero-section {
                        padding: 3rem 1.5rem;
                    }
                    .hero-section h1 {
                        font-size: 2.5rem;
                    }
                    .hero-section p {
                        font-size: 1.125rem;
                    }
                    .benefits-section {
                        padding: 3rem 1.5rem;
                    }
                    .footer-content {
                        flex-direction: column;
                        align-items: center;
                    }
                    .footer-section {
                        margin-bottom: 1.5rem;
                    }
                }

                @media (max-width: 768px) {
                    .login-header {
                        padding: 10px 15px;
                    }
                    .header-logo-text {
                        display: none;
                    }
                    .hero-section h1 {
                        font-size: 2rem;
                    }
                    .hero-section p {
                        font-size: 1rem;
                    }
                    .hero-section .btn-container {
                        flex-direction: column;
                        gap: 1rem;
                    }
                    .benefits-section h2 {
                        font-size: 1.5rem;
                    }
                    .benefit-card {
                        padding: 1.25rem;
                    }
                }
            `}),c.jsxs("header",{className:"dashboard-header",children:[c.jsxs("div",{className:"dashboard-header-left",children:[c.jsxs("div",{className:"dashboard-logo-tagline",children:[c.jsx("span",{children:"Your"}),c.jsx("span",{children:"Story"}),c.jsx("span",{children:"Matters"})]}),c.jsx("div",{className:"dashboard-absa-logo-img"})]}),c.jsxs("nav",{className:"dashboard-nav-links",children:[c.jsx("a",{href:"/dashboard",className:"active",children:"Dashboard"}),c.jsx("a",{href:"/view",children:"Applications"}),c.jsx("a",{href:"/documents",children:"Documents"}),c.jsx("a",{href:"/payments",children:"Payments"}),c.jsx("a",{href:"/resources",children:"Resources"})]}),c.jsxs("div",{className:"dashboard-header-right",children:[c.jsx("button",{className:"icon-btn",children:uT}),c.jsxs("div",{className:"dashboard-user-info",children:[dT," Network Navigators"]})]})]}),c.jsxs("main",{className:"dashboard-main-content",children:[c.jsxs("section",{className:"dashboard-welcome-section",children:[c.jsxs("div",{children:[c.jsx("h1",{children:"Welcome, Network Navigators"}),c.jsx("p",{children:"Here's your SME loan application summary"})]}),c.jsxs("button",{className:"dashboard-new-application-btn",onClick:s,children:[fT," New Application"]})]}),c.jsxs("section",{className:"dashboard-summary-cards",children:[c.jsxs("div",{className:"dashboard-card",children:[c.jsx("h3",{children:"Active Loans"}),c.jsx("div",{className:"main-value",children:"2"}),c.jsx("p",{className:"sub-text",children:"Total value: R750,000"}),c.jsxs("a",{href:"#",className:"view-details-link",children:["View Details ",Cc]}),c.jsx("div",{className:"icon-background",children:hT})]}),c.jsxs("div",{className:"dashboard-card",children:[c.jsx("h3",{children:"Pending Applications"}),c.jsx("div",{className:"main-value",children:"1"}),c.jsx("p",{className:"sub-text",children:"Requested Amount: R250,000"}),c.jsxs("a",{href:"/view",className:"view-details-link",children:["View Details ",Cc]}),c.jsx("div",{className:"icon-background",children:pT})]}),c.jsxs("div",{className:"dashboard-card credit-score",children:[c.jsx("h3",{children:"Credit Score"}),c.jsx("div",{className:"main-value",children:"720"}),c.jsxs("p",{className:"sub-text",children:["Excellent ",c.jsx("span",{children:"+15"})]}),c.jsxs("a",{href:"#",onClick:d,className:"view-details-link",children:["View Details ",Cc]}),c.jsx("div",{className:"icon-background",children:mT})]})]}),c.jsxs("section",{className:"dashboard-lower-sections",children:[c.jsxs("div",{className:"dashboard-table-section",children:[c.jsx("h3",{children:"Loan Overview"}),c.jsxs("table",{className:"dashboard-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{children:"Loan ID"}),c.jsx("th",{children:"Purpose"}),c.jsx("th",{children:"Amount"}),c.jsx("th",{children:"Interest"}),c.jsx("th",{children:"Status"}),c.jsx("th",{children:"Action"})]})}),c.jsxs("tbody",{children:[t.map((f,p)=>c.jsxs("tr",{children:[c.jsx("td",{children:f.id}),c.jsx("td",{children:f.purpose}),c.jsx("td",{children:f.amount}),c.jsx("td",{children:f.interest}),c.jsx("td",{children:c.jsx("span",{className:`status-badge status-${f.status.toLowerCase()}`,children:f.status})}),c.jsx("td",{children:c.jsx("a",{href:"#",className:"action-link",children:f.action})})]},p)),n.map((f,p)=>c.jsxs("tr",{children:[c.jsx("td",{children:f.id}),c.jsx("td",{children:f.purpose}),c.jsx("td",{children:f.amount}),c.jsx("td",{children:f.interest}),c.jsx("td",{children:c.jsx("span",{className:`status-badge status-${f.status.toLowerCase()}`,children:f.status})}),c.jsx("td",{children:c.jsx("a",{href:"#",className:"action-link",children:f.action})})]},p))]})]})]}),c.jsxs("div",{className:"dashboard-status-section",children:[c.jsx("h3",{children:"Recent Application Status"}),c.jsx("ul",{className:"dashboard-status-list",children:a.map((f,p)=>c.jsxs("li",{className:`dashboard-status-item ${f.active?"active":"pending"}`,children:[c.jsx("span",{className:"status-dot",children:c.jsx(gT,{color:f.isCreditAssessment?"#ffc107":f.active?"#28a745":"#ccc"})}),c.jsxs("div",{className:"status-text",children:[c.jsx("strong",{children:f.stage}),c.jsx("span",{className:"date",children:f.date})]})]},p))}),c.jsxs("a",{href:"#",className:"dashboard-status-all-details",children:["View Full Details ",Cc]})]})]}),c.jsxs("section",{className:"dashboard-upcoming-payments",children:[c.jsx("h3",{children:"Upcoming Payments"}),c.jsxs("table",{className:"dashboard-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{children:"Loan ID"}),c.jsx("th",{children:"Due Date"}),c.jsx("th",{children:"Amount"}),c.jsx("th",{children:"Status"}),c.jsx("th",{children:"Action"})]})}),c.jsx("tbody",{children:o.map((f,p)=>c.jsxs("tr",{children:[c.jsx("td",{children:f.id}),c.jsx("td",{children:f.dueDate}),c.jsx("td",{children:f.amount}),c.jsx("td",{children:c.jsx("span",{className:`status-badge status-${f.status.toLowerCase().replace(" ","-")}`,children:f.status})}),c.jsx("td",{children:c.jsx("a",{href:"#",className:"action-link",children:f.action})})]},p))})]})]}),c.jsxs("footer",{children:[c.jsxs("div",{className:"footer-content",children:[c.jsxs("div",{className:"footer-section",children:[c.jsx("h4",{children:"About ABSA"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"About Us"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Careers"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Media Centre"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Investor Relations"})})]})]}),c.jsxs("div",{className:"footer-section",children:[c.jsx("h4",{children:"Products"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"Business Loans"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Banking Solutions"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Insurance"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Investments"})})]})]}),c.jsxs("div",{className:"footer-section",children:[c.jsx("h4",{children:"Support"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"Help Centre"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Contact Us"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Security Centre"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Report Fraud"})})]})]}),c.jsxs("div",{className:"footer-section",children:[c.jsx("h4",{children:"Legal"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"Privacy Policy"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Terms of Service"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"POPI Act"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Disclaimers"})})]})]})]}),c.jsx("div",{className:"border-t mt-6 pt-4 text-center",children:c.jsx("p",{children:"© 2025 ABSA Bank. All rights reserved."})})]})]})]})}const yT=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"}),c.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]}),xT=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M5.52 19c.64-2.2 1.84-3.38 3.48-4.32 1.04-.6 2.15-.98 3.19-.98.81 0 1.59.21 2.3.51 1.64.7 2.84 1.82 3.48 4.02"}),c.jsx("circle",{cx:"12",cy:"7.5",r:"4.5"})]});function bT(){const e=ar(),[t,n]=S.useState(1),[a,o]=S.useState({fundingAmount:"",fundingBridging:"",fundingAssets:"",fundingWorkingCapital:"",repaymentPeriod:"",contributionAmount:"",contributionDuration:"",contributionSource:"",items:[{item:"",cost:"",supplier:"",availability:""}],ownFunds:"",contributionFrom:"",businessDescription:"",contractingRegistered:"",pastContracts:"",privateContracts:"",contractTypes:{construction:!1,maintenance:!1,services:!1,supply:!1,other:""},onTimeCompletion:"",nonPerformance:"",subContracting:"",subContractTypes:{construction:!1,maintenance:!1,services:!1,supply:!1,other:""},subContactPerson:"",subContactDetails:"",subOnTime:"",otherIncome:"",otherIncomeValue:"",busyWithContracts:"",contractDetails:[{authority:"",income:"",totalValue:"",startDate:"",endDate:"",amountDue:""}],financeName:"",financeContractNumber:"",financePhone:"",financePosition:"",financeDateApproved:"",financeStartDate:"",financeTerm:"",financeDescription:"",prevWork:"",capacityChange:"",pricingTender:"",costOfCapital:"",termsStartDate:"",termsPaymentPeriods:"",termsRetention:"",termsQualityControl:"",termsPreconditions:"",termsContractAvailable:"",termsPaymentRequest:"",termsWorkCertified:"",termsPaymentFrequency:"",termsPenaltyClauses:"",termsGuarantees:"",termsPerformanceApplied:"",termsPerformanceDetails:"",termsClaim:""}),[s,d]=S.useState({}),f=5,p=["Funding Requirements","Contracting History","Contracting Finance","Finance & Banking","Terms & Conditions"],h=()=>e("/dashboard"),m=()=>t>1&&n(t-1),v=()=>{j(t)&&(t<f?n(t+1):alert(`Application submitted! Reference: ABS${Math.random().toString(36).substr(2,9).toUpperCase()}`))},x=k=>{const{name:N,value:C,type:D,checked:M}=k.target;o(R=>({...R,[N]:D==="checkbox"?M:C,contractTypes:N.startsWith("contractTypes")?{...R.contractTypes,[N.split(".")[1]]:M}:R.contractTypes,subContractTypes:N.startsWith("subContractTypes")?{...R.subContractTypes,[N.split(".")[1]]:M}:R.subContractTypes}))},b=(k,N,C)=>{const D=[...a.items];D[N][C]=k.target.value,o(M=>({...M,items:D}))},w=(k,N,C)=>{const D=[...a.contractDetails];D[N][C]=k.target.value,o(M=>({...M,contractDetails:D}))},j=k=>{const N={1:["fundingAmount","repaymentPeriod","items"],2:["contractingRegistered","pastContracts","privateContracts","contractTypes","onTimeCompletion","subContracting","subContractTypes","subOnTime"],3:["financeName","financeContractNumber","financePhone","financeDateApproved","financeStartDate","financeTerm","financeDescription","prevWork"],4:["otherIncome","busyWithContracts"],5:["termsStartDate","termsPaymentPeriods","termsRetention","termsQualityControl","termsContractAvailable"]}[k]||[],C={};return N.forEach(D=>{!a[D]&&D!=="items"&&D!=="contractTypes"&&D!=="subContractTypes"&&D!=="contractDetails"?C[D]="This field is required.":D==="items"&&a.items.some(M=>!M.item||!M.cost||!M.supplier)?C.items="All items must have a name, cost, and supplier.":D==="contractTypes"&&!Object.values(a.contractTypes).some(M=>M)?C.contractTypes="At least one contract type is required.":D==="subContractTypes"&&a.subContracting==="yes"&&!Object.values(a.subContractTypes).some(M=>M)?C.subContractTypes="At least one subcontract type is required.":D==="contractDetails"&&a.busyWithContracts==="yes"&&a.contractDetails.length===0&&(C.contractDetails="Contract details are required.")}),d(C),Object.keys(C).length===0},A=()=>{switch(t){case 1:return c.jsxs("div",{className:"form-grid",children:[c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"required",children:"Amount of Funding Required (R)"}),c.jsx("input",{type:"number",name:"fundingAmount",value:a.fundingAmount,onChange:x,min:"0"}),s.fundingAmount&&c.jsx("span",{className:"error-message",children:s.fundingAmount})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"required",children:"Repayment Period (Months)"}),c.jsx("input",{type:"number",name:"repaymentPeriod",value:a.repaymentPeriod,onChange:x,min:"1"}),s.repaymentPeriod&&c.jsx("span",{className:"error-message",children:s.repaymentPeriod})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{children:"Bridging Finance (R)"}),c.jsx("input",{type:"number",name:"fundingBridging",value:a.fundingBridging,onChange:x,min:"0"})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{children:"Acquisition of Business Assets (R)"}),c.jsx("input",{type:"number",name:"fundingAssets",value:a.fundingAssets,onChange:x,min:"0"})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{children:"Working Capital (R)"}),c.jsx("input",{type:"number",name:"fundingWorkingCapital",value:a.fundingWorkingCapital,onChange:x,min:"0"})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{children:"Own Contribution Amount (R)"}),c.jsx("input",{type:"number",name:"contributionAmount",value:a.contributionAmount,onChange:x,min:"0"})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{children:"Duration of Contribution (Months)"}),c.jsx("input",{type:"number",name:"contributionDuration",value:a.contributionDuration,onChange:x,min:"0"})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{children:"Contribution Source"}),c.jsxs("select",{name:"contributionSource",value:a.contributionSource,onChange:x,children:[c.jsx("option",{value:"",children:"Select"}),c.jsx("option",{value:"profit",children:"Profit from previous contracts"}),c.jsx("option",{value:"borrowed",children:"Borrowed from elsewhere"}),c.jsx("option",{value:"savings",children:"Personal savings"}),c.jsx("option",{value:"other",children:"Other"})]})]}),c.jsxs("div",{className:"form-group",style:{gridColumn:"1 / -1"},children:[c.jsx("label",{className:"required",children:"Detailed Utilisation of Funds"}),a.items.map((k,N)=>c.jsxs("div",{style:{display:"flex",gap:"20px",marginBottom:"10px"},children:[c.jsx("input",{type:"text",placeholder:"Item",value:k.item,onChange:C=>b(C,N,"item")}),c.jsx("input",{type:"number",placeholder:"Cost (R)",value:k.cost,onChange:C=>b(C,N,"cost"),min:"0"}),c.jsx("input",{type:"text",placeholder:"Supplier(s)",value:k.supplier,onChange:C=>b(C,N,"supplier")}),c.jsxs("select",{value:k.availability,onChange:C=>b(C,N,"availability"),children:[c.jsx("option",{value:"",children:"Select"}),c.jsx("option",{value:"good",children:"Good"}),c.jsx("option",{value:"poor",children:"Poor"}),c.jsx("option",{value:"not_sure",children:"Not sure"})]})]},N)),s.items&&c.jsx("span",{className:"error-message",children:s.items})]}),c.jsxs("div",{className:"form-group",style:{gridColumn:"1 / -1"},children:[c.jsx("label",{children:"Business Description"}),c.jsx("textarea",{name:"businessDescription",value:a.businessDescription,onChange:x})]})]});case 2:return c.jsxs("div",{className:"form-grid",children:[c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"required",children:"Are you registered with the relevant contracting bodies?"}),c.jsxs("div",{className:"radio-group",children:[c.jsxs("label",{className:"radio-item",children:[c.jsx("input",{type:"radio",name:"contractingRegistered",value:"yes",checked:a.contractingRegistered==="yes",onChange:x}),"Yes"]}),c.jsxs("label",{className:"radio-item",children:[c.jsx("input",{type:"radio",name:"contractingRegistered",value:"no",checked:a.contractingRegistered==="no",onChange:x}),"No"]})]}),s.contractingRegistered&&c.jsx("span",{className:"error-message",children:s.contractingRegistered})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"required",children:"How many government contracts have you completed in the past 2 years?"}),c.jsx("input",{type:"number",name:"pastContracts",value:a.pastContracts,onChange:x,min:"0"}),s.pastContracts&&c.jsx("span",{className:"error-message",children:s.pastContracts})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"required",children:"How many private sector contracts have you completed in the last 2 years?"}),c.jsx("input",{type:"number",name:"privateContracts",value:a.privateContracts,onChange:x,min:"0"}),s.privateContracts&&c.jsx("span",{className:"error-message",children:s.privateContracts})]}),c.jsxs("div",{className:"form-group",style:{gridColumn:"1 / -1"},children:[c.jsx("label",{className:"required",children:"What type of contracts were these?"}),c.jsxs("div",{className:"checkbox-group",children:[c.jsxs("label",{className:"checkbox-item",children:[c.jsx("input",{type:"checkbox",name:"contractTypes.construction",checked:a.contractTypes.construction,onChange:x}),"Construction"]}),c.jsxs("label",{className:"checkbox-item",children:[c.jsx("input",{type:"checkbox",name:"contractTypes.maintenance",checked:a.contractTypes.maintenance,onChange:x}),"Maintenance and repairs"]}),c.jsxs("label",{className:"checkbox-item",children:[c.jsx("input",{type:"checkbox",name:"contractTypes.services",checked:a.contractTypes.services,onChange:x}),"Services"]}),c.jsxs("label",{className:"checkbox-item",children:[c.jsx("input",{type:"checkbox",name:"contractTypes.supply",checked:a.contractTypes.supply,onChange:x}),"Supply of goods"]}),c.jsxs("label",{className:"checkbox-item",children:[c.jsx("input",{type:"checkbox",name:"contractTypes.other",checked:a.contractTypes.other,onChange:x}),"Other",c.jsx("input",{type:"text",name:"contractTypes.other",value:a.contractTypes.other,onChange:x,style:{marginLeft:"10px"}})]})]}),s.contractTypes&&c.jsx("span",{className:"error-message",children:s.contractTypes})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"required",children:"Were they completed on time?"}),c.jsxs("div",{className:"radio-group",children:[c.jsxs("label",{className:"radio-item",children:[c.jsx("input",{type:"radio",name:"onTimeCompletion",value:"yes",checked:a.onTimeCompletion==="yes",onChange:x}),"Yes"]}),c.jsxs("label",{className:"radio-item",children:[c.jsx("input",{type:"radio",name:"onTimeCompletion",value:"no",checked:a.onTimeCompletion==="no",onChange:x}),"No"]})]}),s.onTimeCompletion&&c.jsx("span",{className:"error-message",children:s.onTimeCompletion})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"required",children:"Have you ever lost retention fees because of non-performance?"}),c.jsxs("div",{className:"radio-group",children:[c.jsxs("label",{className:"radio-item",children:[c.jsx("input",{type:"radio",name:"nonPerformance",value:"yes",checked:a.nonPerformance==="yes",onChange:x}),"Yes"]}),c.jsxs("label",{className:"radio-item",children:[c.jsx("input",{type:"radio",name:"nonPerformance",value:"no",checked:a.nonPerformance==="no",onChange:x}),"No"]})]}),s.nonPerformance&&c.jsx("span",{className:"error-message",children:s.nonPerformance})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"required",children:"How many subcontracting jobs have you done in the past 2 years?"}),c.jsx("input",{type:"number",name:"subContracting",value:a.subContracting,onChange:x,min:"0"}),s.subContracting&&c.jsx("span",{className:"error-message",children:s.subContracting})]}),c.jsxs("div",{className:"form-group",style:{gridColumn:"1 / -1"},children:[c.jsx("label",{className:"required",children:"What type of subcontracts were these?"}),c.jsxs("div",{className:"checkbox-group",children:[c.jsxs("label",{className:"checkbox-item",children:[c.jsx("input",{type:"checkbox",name:"subContractTypes.construction",checked:a.subContractTypes.construction,onChange:x}),"Construction"]}),c.jsxs("label",{className:"checkbox-item",children:[c.jsx("input",{type:"checkbox",name:"subContractTypes.maintenance",checked:a.subContractTypes.maintenance,onChange:x}),"Maintenance and repairs"]}),c.jsxs("label",{className:"checkbox-item",children:[c.jsx("input",{type:"checkbox",name:"subContractTypes.services",checked:a.subContractTypes.services,onChange:x}),"Services"]}),c.jsxs("label",{className:"checkbox-item",children:[c.jsx("input",{type:"checkbox",name:"subContractTypes.supply",checked:a.subContractTypes.supply,onChange:x}),"Supply of goods"]}),c.jsxs("label",{className:"checkbox-item",children:[c.jsx("input",{type:"checkbox",name:"subContractTypes.other",checked:a.subContractTypes.other,onChange:x}),"Other",c.jsx("input",{type:"text",name:"subContractTypes.other",value:a.subContractTypes.other,onChange:x,style:{marginLeft:"10px"}})]})]}),s.subContractTypes&&c.jsx("span",{className:"error-message",children:s.subContractTypes})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{children:"Who did you sub-contract for?"}),c.jsx("input",{type:"text",name:"subContactPerson",value:a.subContactPerson,onChange:x})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{children:"Contact Details"}),c.jsx("input",{type:"text",name:"subContactDetails",value:a.subContactDetails,onChange:x})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{children:"Were they completed on time?"}),c.jsxs("div",{className:"radio-group",children:[c.jsxs("label",{className:"radio-item",children:[c.jsx("input",{type:"radio",name:"subOnTime",value:"yes",checked:a.subOnTime==="yes",onChange:x}),"Yes"]}),c.jsxs("label",{className:"radio-item",children:[c.jsx("input",{type:"radio",name:"subOnTime",value:"no",checked:a.subOnTime==="no",onChange:x}),"No"]})]}),s.subOnTime&&c.jsx("span",{className:"error-message",children:s.subOnTime})]})]});case 3:return c.jsxs("div",{className:"form-grid",children:[c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"required",children:"Name of Contracting Authority"}),c.jsx("input",{type:"text",name:"financeName",value:a.financeName,onChange:x}),s.financeName&&c.jsx("span",{className:"error-message",children:s.financeName})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"required",children:"Contract Number"}),c.jsx("input",{type:"text",name:"financeContractNumber",value:a.financeContractNumber,onChange:x}),s.financeContractNumber&&c.jsx("span",{className:"error-message",children:s.financeContractNumber})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"required",children:"Telephone (Telkom)"}),c.jsx("input",{type:"tel",name:"financePhone",value:a.financePhone,onChange:x}),s.financePhone&&c.jsx("span",{className:"error-message",children:s.financePhone})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{children:"Cell Position"}),c.jsx("input",{type:"text",name:"financePosition",value:a.financePosition,onChange:x})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"required",children:"Date Contract Approved"}),c.jsx("input",{type:"date",name:"financeDateApproved",value:a.financeDateApproved,onChange:x,max:"2025-07-28"}),s.financeDateApproved&&c.jsx("span",{className:"error-message",children:s.financeDateApproved})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"required",children:"Starting Date of Contract"}),c.jsx("input",{type:"date",name:"financeStartDate",value:a.financeStartDate,onChange:x,max:"2025-07-28"}),s.financeStartDate&&c.jsx("span",{className:"error-message",children:s.financeStartDate})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"required",children:"Term of Contract (Months)"}),c.jsx("input",{type:"number",name:"financeTerm",value:a.financeTerm,onChange:x,min:"1"}),s.financeTerm&&c.jsx("span",{className:"error-message",children:s.financeTerm})]}),c.jsxs("div",{className:"form-group",style:{gridColumn:"1 / -1"},children:[c.jsx("label",{className:"required",children:"Brief Description of Contract and Work to be Done"}),c.jsx("textarea",{name:"financeDescription",value:a.financeDescription,onChange:x}),s.financeDescription&&c.jsx("span",{className:"error-message",children:s.financeDescription})]}),c.jsxs("div",{className:"form-group",style:{gridColumn:"1 / -1"},children:[c.jsx("label",{className:"required",children:"Has your business done this kind of work before?"}),c.jsxs("div",{className:"radio-group",children:[c.jsxs("label",{className:"radio-item",children:[c.jsx("input",{type:"radio",name:"prevWork",value:"yes",checked:a.prevWork==="yes",onChange:x}),"Yes"]}),c.jsxs("label",{className:"radio-item",children:[c.jsx("input",{type:"radio",name:"prevWork",value:"no",checked:a.prevWork==="no",onChange:x}),"No"]})]}),s.prevWork&&c.jsx("span",{className:"error-message",children:s.prevWork})]}),c.jsxs("div",{className:"form-group",style:{gridColumn:"1 / -1"},children:[c.jsx("label",{children:'If "Yes" to (1) or (2), please explain how you plan to cope with the changes in the capacity of your business.'}),c.jsx("textarea",{name:"capacityChange",value:a.capacityChange,onChange:x})]})]});case 4:return c.jsxs("div",{className:"form-grid",children:[c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"required",children:"Have you had any other sources of income coming into your business over the past 12 (twelve) months besides these contracts/subcontracts?"}),c.jsxs("div",{className:"radio-group",children:[c.jsxs("label",{className:"radio-item",children:[c.jsx("input",{type:"radio",name:"otherIncome",value:"yes",checked:a.otherIncome==="yes",onChange:x}),"Yes"]}),c.jsxs("label",{className:"radio-item",children:[c.jsx("input",{type:"radio",name:"otherIncome",value:"no",checked:a.otherIncome==="no",onChange:x}),"No"]})]}),s.otherIncome&&c.jsx("span",{className:"error-message",children:s.otherIncome})]}),a.otherIncome==="yes"&&c.jsxs("div",{className:"form-group",children:[c.jsx("label",{children:'If "Yes", what was the value of the work done? (R)'}),c.jsx("input",{type:"number",name:"otherIncomeValue",value:a.otherIncomeValue,onChange:x,min:"0"})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"required",children:"Are you busy with any other contracts at the moment?"}),c.jsxs("div",{className:"radio-group",children:[c.jsxs("label",{className:"radio-item",children:[c.jsx("input",{type:"radio",name:"busyWithContracts",value:"yes",checked:a.busyWithContracts==="yes",onChange:x}),"Yes"]}),c.jsxs("label",{className:"radio-item",children:[c.jsx("input",{type:"radio",name:"busyWithContracts",value:"no",checked:a.busyWithContracts==="no",onChange:x}),"No"]})]}),s.busyWithContracts&&c.jsx("span",{className:"error-message",children:s.busyWithContracts})]}),a.busyWithContracts==="yes"&&c.jsxs("div",{className:"form-group",style:{gridColumn:"1 / -1"},children:[c.jsx("label",{children:"Contract Details"}),a.contractDetails.map((k,N)=>c.jsxs("div",{style:{display:"flex",gap:"20px",marginBottom:"10px"},children:[c.jsx("input",{type:"text",placeholder:"Authority",value:k.authority,onChange:C=>w(C,N,"authority")}),c.jsx("input",{type:"number",placeholder:"Monthly Income (R)",value:k.income,onChange:C=>w(C,N,"income"),min:"0"}),c.jsx("input",{type:"number",placeholder:"Total Value (R)",value:k.totalValue,onChange:C=>w(C,N,"totalValue"),min:"0"}),c.jsx("input",{type:"date",placeholder:"Start Date",value:k.startDate,onChange:C=>w(C,N,"startDate"),max:"2025-07-28"}),c.jsx("input",{type:"date",placeholder:"End Date",value:k.endDate,onChange:C=>w(C,N,"endDate"),max:"2025-07-28"}),c.jsx("input",{type:"number",placeholder:"Amount Due (R)",value:k.amountDue,onChange:C=>w(C,N,"amountDue"),min:"0"})]},N)),s.contractDetails&&c.jsx("span",{className:"error-message",children:s.contractDetails})]})]});case 5:return c.jsxs("div",{className:"form-grid",children:[c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"required",children:"Starting Date"}),c.jsx("input",{type:"date",name:"termsStartDate",value:a.termsStartDate,onChange:x,max:"2025-07-28"}),s.termsStartDate&&c.jsx("span",{className:"error-message",children:s.termsStartDate})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"required",children:"Payment Periods"}),c.jsx("input",{type:"text",name:"termsPaymentPeriods",value:a.termsPaymentPeriods,onChange:x}),s.termsPaymentPeriods&&c.jsx("span",{className:"error-message",children:s.termsPaymentPeriods})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"required",children:"Retention Guarantee (R)"}),c.jsx("input",{type:"number",name:"termsRetention",value:a.termsRetention,onChange:x,min:"0"}),s.termsRetention&&c.jsx("span",{className:"error-message",children:s.termsRetention})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"required",children:"Quality Control Process"}),c.jsx("input",{type:"text",name:"termsQualityControl",value:a.termsQualityControl,onChange:x}),s.termsQualityControl&&c.jsx("span",{className:"error-message",children:s.termsQualityControl})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"required",children:"Is the contract available?"}),c.jsxs("div",{className:"radio-group",children:[c.jsxs("label",{className:"radio-item",children:[c.jsx("input",{type:"radio",name:"termsContractAvailable",value:"yes",checked:a.termsContractAvailable==="yes",onChange:x}),"Yes"]}),c.jsxs("label",{className:"radio-item",children:[c.jsx("input",{type:"radio",name:"termsContractAvailable",value:"no",checked:a.termsContractAvailable==="no",onChange:x}),"No"]})]}),s.termsContractAvailable&&c.jsx("span",{className:"error-message",children:s.termsContractAvailable})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{children:"What procedure(s) must you follow to request payment for work done?"}),c.jsx("textarea",{name:"termsPaymentRequest",value:a.termsPaymentRequest,onChange:x})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{children:"Will work be certified and by whom?"}),c.jsx("input",{type:"text",name:"termsWorkCertified",value:a.termsWorkCertified,onChange:x})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{children:"How often can you request payments?"}),c.jsx("input",{type:"text",name:"termsPaymentFrequency",value:a.termsPaymentFrequency,onChange:x})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{children:"Are there any penalty clauses for late delivery?"}),c.jsxs("div",{className:"radio-group",children:[c.jsxs("label",{className:"radio-item",children:[c.jsx("input",{type:"radio",name:"termsPenaltyClauses",value:"yes",checked:a.termsPenaltyClauses==="yes",onChange:x}),"Yes"]}),c.jsxs("label",{className:"radio-item",children:[c.jsx("input",{type:"radio",name:"termsPenaltyClauses",value:"no",checked:a.termsPenaltyClauses==="no",onChange:x}),"No"]})]})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{children:"What guarantees are required?"}),c.jsx("input",{type:"text",name:"termsGuarantees",value:a.termsGuarantees,onChange:x})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{children:"Have you applied for performance guarantees before?"}),c.jsxs("div",{className:"radio-group",children:[c.jsxs("label",{className:"radio-item",children:[c.jsx("input",{type:"radio",name:"termsPerformanceApplied",value:"yes",checked:a.termsPerformanceApplied==="yes",onChange:x}),"Yes"]}),c.jsxs("label",{className:"radio-item",children:[c.jsx("input",{type:"radio",name:"termsPerformanceApplied",value:"no",checked:a.termsPerformanceApplied==="no",onChange:x}),"No"]})]})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{children:'If "Yes", who supplied these and how much were they for?'}),c.jsx("input",{type:"text",name:"termsPerformanceDetails",value:a.termsPerformanceDetails,onChange:x})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{children:"Have you had a claim under a performance guarantee?"}),c.jsxs("div",{className:"radio-group",children:[c.jsxs("label",{className:"radio-item",children:[c.jsx("input",{type:"radio",name:"termsClaim",value:"yes",checked:a.termsClaim==="yes",onChange:x}),"Yes"]}),c.jsxs("label",{className:"radio-item",children:[c.jsx("input",{type:"radio",name:"termsClaim",value:"no",checked:a.termsClaim==="no",onChange:x}),"No"]})]})]})]});default:return null}};return c.jsxs("div",{className:"application-page-container",children:[c.jsx("style",{children:`
                .application-page-container {
                    font-family: 'Arial', 'Helvetica Neue', Helvetica, sans-serif;
                    background-color: #f2f2f2;
                    color: #333;
                    min-height: 100vh;
                    display: flex;
                    flex-direction: column;
                }
                .app-header {
                    background: #fff;
                    padding: 10px 40px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
                    border-bottom: 1px solid #e0e0e0;
                }
                .app-header-left {
                    display: flex;
                    align-items: center;
                }
                .app-logo-tagline {
                    display: flex;
                    flex-direction: column;
                    font-weight: bold;
                    font-size: 10px;
                    line-height: 1.1;
                    color: #4a4a4a;
                    margin-right: 10px;
                }
                .app-absa-logo {
                    height: 35px;
                    width: 80px;
                    background-image: url('/absa-logo.jpeg');
                    background-size: contain;
                    background-repeat: no-repeat;
                    background-position: center;
                    margin-left: -27px;
                }
                .app-nav-links {
                    display: flex;
                    align-items: center;
                    gap: 25px;
                    margin-left: 30px;
                }
                .app-nav-links a {
                    text-decoration: none;
                    color: #555;
                    font-size: 14px;
                    font-weight: 500;
                    padding: 5px 0;
                    transition: color 0.3s ease, border-bottom-color 0.3s ease;
                }
                .app-nav-links a:hover, .app-nav-links a.active {
                    color: #800020;
                    border-bottom: 2px solid #800020;
                }
                .app-header-right {
                    display: flex;
                    align-items: center;
                    gap: 20px;
                }
                .app-header-right .icon-btn {
                    background: none;
                    border: none;
                    cursor: pointer;
                    padding: 5px;
                    display: flex;
                    align-items: center;
                    color: #555;
                    transition: color 0.3s ease;
                }
                .app-header-right .icon-btn:hover {
                    color: #800020;
                }
                .app-user-info {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    font-size: 14px;
                    font-weight: bold;
                    color: #333;
                }
                .app-user-info svg {
                    color: #800020;
                }
                .app-back-to-home {
                    color: #800020;
                    text-decoration: none;
                    font-size: 13px;
                    font-weight: bold;
                    margin-left: 15px;
                }
                .app-back-to-home:hover {
                    text-decoration: underline;
                }
                .progress-steps {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    background-color: #fff;
                    padding: 20px 40px;
                    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
                    margin-bottom: 30px;
                    flex-wrap: wrap;
                }
                .step-item {
                    display: flex;
                    align-items: center;
                    flex-direction: column;
                    text-align: center;
                    position: relative;
                    flex: 1;
                    min-width: 120px;
                }
                .step-item:not(:last-child)::after {
                    content: '';
                    position: absolute;
                    top: 18px;
                    left: calc(50% + 20px);
                    width: calc(100% - 40px);
                    height: 2px;
                    background-color: #e0e0e0;
                    z-index: 0;
                }
                .step-circle {
                    width: 36px;
                    height: 36px;
                    border-radius: 50%;
                    background-color: #e0e0e0;
                    color: #888;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-weight: bold;
                    font-size: 1.1rem;
                    z-index: 1;
                    position: relative;
                    margin-bottom: 8px;
                }
                .step-circle.active {
                    background-color: #800020;
                    color: white;
                }
                .step-circle.completed {
                    background-color: #28a745;
                    color: white;
                }
                .step-title {
                    font-size: 0.9rem;
                    color: #555;
                    font-weight: 500;
                }
                .step-title.active {
                    color: #800020;
                    font-weight: bold;
                }
                .app-main-content {
                    padding: 0 40px 40px;
                    flex-grow: 1;
                }
                .form-section {
                    background-color: #fff;
                    border-radius: 8px;
                    padding: 30px;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                .form-section h2 {
                    font-size: 1.5rem;
                    color: #333;
                    margin-bottom: 25px;
                    font-weight: bold;
                }
                .form-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 25px 40px;
                }
                .form-group {
                    display: flex;
                    flex-direction: column;
                }
                .form-group label {
                    font-size: 0.9rem;
                    color: #555;
                    margin-bottom: 8px;
                    font-weight: 500;
                }
                .form-group input[type="text"],
                .form-group input[type="tel"],
                .form-group input[type="number"],
                .form-group input[type="date"],
                .form-group textarea,
                .form-group select {
                    padding: 10px 12px;
                    border: 1px solid #ccc;
                    border-radius: 4px;
                    font-size: 1rem;
                    box-sizing: border-box;
                }
                .form-group input:focus,
                .form-group textarea:focus,
                .form-group select:focus {
                    outline: none;
                    border-color: #800020;
                    box-shadow: 0 0 0 2px rgba(128, 0, 32, 0.2);
                }
                .form-group textarea {
                    min-height: 100px;
                    resize: vertical;
                }
                .form-group .required::after {
                    content: '*';
                    color: #ff5722;
                    margin-left: 4px;
                }
                .radio-group {
                    display: flex;
                    gap: 20px;
                    margin-top: 10px;
                    margin-bottom: 15px;
                }
                .radio-item {
                    display: flex;
                    align-items: center;
                    cursor: pointer;
                    font-size: 0.95rem;
                    color: #333;
                }
                .radio-item input[type="radio"] {
                    margin-right: 8px;
                    width: 18px;
                    height: 18px;
                    accent-color: #800020;
                }
                .checkbox-group {
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    margin-top: 10px;
                    margin-bottom: 15px;
                }
                .checkbox-item {
                    display: flex;
                    align-items: center;
                    cursor: pointer;
                    font-size: 0.95rem;
                    color: #333;
                }
                .checkbox-item input[type="checkbox"] {
                    margin-right: 8px;
                    width: 18px;
                    height: 18px;
                    accent-color: #800020;
                }
                .form-actions {
                    display: flex;
                    justify-content: space-between;
                    margin-top: 40px;
                    gap: 20px;
                }
                .form-actions button {
                    padding: 12px 25px;
                    border: none;
                    border-radius: 5px;
                    font-size: 1rem;
                    font-weight: bold;
                    cursor: pointer;
                    transition: background-color 0.3s ease, box-shadow 0.3s ease;
                }
                .form-actions .prev-btn {
                    background-color: #f0f0f0;
                    color: #555;
                    border: 1px solid #ccc;
                }
                .form-actions .prev-btn:hover {
                    background-color: #e0e0e0;
                }
                .form-actions .cancel-btn {
                    background: none;
                    color: #800020;
                    border: none;
                    text-decoration: underline;
                    font-weight: normal;
                }
                .form-actions .cancel-btn:hover {
                    color: #600018;
                }
                .form-actions .next-btn {
                    background-color: #800020;
                    color: white;
                }
                .form-actions .next-btn:hover {
                    background-color: #600018;
                    box-shadow: 0 2px 5px rgba(0,0,0,0.2);
                }
                .error-message {
                    color: #ff5722;
                    font-size: 0.8rem;
                    margin-top: 5px;
                }
                @media (max-width: 1200px) {
                    .form-grid {
                        grid-template-columns: 1fr;
                    }
                }
                @media (max-width: 768px) {
                    .app-header {
                        flex-direction: column;
                        align-items: flex-start;
                    }
                    .app-nav-links {
                        flex-wrap: wrap;
                        justify-content: center;
                        margin-left: 0;
                        margin-top: 10px;
                    }
                    .form-actions {
                        flex-direction: column;
                        gap: 15px;
                    }
                    .form-actions button {
                        width: 100%;
                    }
                }
            `}),c.jsxs("header",{className:"app-header",children:[c.jsxs("div",{className:"app-header-left",children:[c.jsxs("div",{className:"app-logo-tagline",children:[c.jsx("span",{children:"Your"}),c.jsx("span",{children:"Story"}),c.jsx("span",{children:"Matters"})]}),c.jsx("div",{className:"app-absa-logo"})]}),c.jsxs("nav",{className:"app-nav-links",children:[c.jsx("a",{href:"/dashboard",children:"Dashboard"}),c.jsx("a",{href:"/application",className:"active",children:"Application"}),c.jsx("a",{href:"#",children:"Documents"}),c.jsx("a",{href:"#",children:"Payments"}),c.jsx("a",{href:"#",children:"Resources"})]}),c.jsxs("div",{className:"app-header-right",children:[c.jsx("button",{className:"icon-btn",children:yT}),c.jsxs("div",{className:"app-user-info",children:[xT," Network Navigators"]})]})]}),c.jsx("div",{className:"progress-steps",children:p.map((k,N)=>c.jsxs("div",{className:"step-item",children:[c.jsx("div",{className:`step-circle ${t>N+1?"completed":t===N+1?"active":""}`,children:N+1}),c.jsx("div",{className:`step-title ${t===N+1?"active":""}`,children:k})]},N))}),c.jsx("main",{className:"app-main-content",children:c.jsxs("div",{className:"form-section",children:[c.jsxs("h2",{children:["Step ",t,": ",p[t-1]]}),A(),c.jsxs("div",{className:"form-actions",children:[c.jsx("button",{type:"button",className:"prev-btn",onClick:m,disabled:t===1,children:"Previous"}),c.jsx("button",{type:"button",className:"cancel-btn",onClick:h,children:"Cancel"}),c.jsx("button",{type:"button",className:"next-btn",onClick:v,children:t===f?"Submit":"Next"})]})]})})]})}const jT=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"}),c.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]}),wT=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M5.52 19c.64-2.2 1.84-3.38 3.48-4.32 1.04-.6 2.15-.98 3.19-.98.81 0 1.59.21 2.3.51 1.64.7 2.84 1.82 3.48 4.02"}),c.jsx("circle",{cx:"12",cy:"7.5",r:"4.5"})]}),ST=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("line",{x1:"12",y1:"5",x2:"12",y2:"19"}),c.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"})]}),AT=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("circle",{cx:"11",cy:"11",r:"8"}),c.jsx("line",{x1:"21",y1:"21",x2:"16.65",y2:"16.65"})]}),OT=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"}),c.jsx("circle",{cx:"12",cy:"12",r:"3"})]}),kT=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("circle",{cx:"12",cy:"12",r:"10"}),c.jsx("line",{x1:"15",y1:"9",x2:"9",y2:"15"}),c.jsx("line",{x1:"9",y1:"9",x2:"15",y2:"15"})]}),NT=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"}),c.jsx("polyline",{points:"14 2 14 8 20 8"}),c.jsx("line",{x1:"12",y1:"18",x2:"12",y2:"12"}),c.jsx("line",{x1:"9",y1:"15",x2:"15",y2:"15"})]});function ET(){const e=ar(),t=[{id:"APP-20250310-089",date:"Mar 10, 2025",purpose:"Working Capital",amount:"R250,000",term:"36 months",status:"Pending",action:"X"},{id:"APP-20250214-001",date:"Feb 14, 2025",purpose:"Business Expansion",amount:"R500,000",term:"48 months",status:"Approved",action:"View"},{id:"APP-20240807-042",date:"Aug 07, 2024",purpose:"Equipment Purchase",amount:"R250,000",term:"36 months",status:"Active",action:"View"},{id:"APP-20240425-033",date:"Apr 25, 2024",purpose:"Inventory Finance",amount:"R150,000",term:"24 months",status:"Completed",action:"View"},{id:"APP-20240318-022",date:"Mar 18, 2024",purpose:"Working Capital",amount:"R300,000",term:"36 months",status:"Rejected",action:"+"}],n=()=>{e("/application")};return c.jsxs("div",{className:"view-applications-container",children:[c.jsx("style",{children:`
                .view-applications-container {
                    font-family: 'Arial', 'Helvetica Neue', Helvetica, sans-serif;
                    background-color: #f2f2f2; /* Light grey background */
                    color: #333;
                    min-height: 100vh;
                    display: flex;
                    flex-direction: column;
                }

                /* Header Styles (reused from Dashboard/ApplicationPage) */
                .app-header {
                    background: #fff;
                    padding: 10px 40px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
                    border-bottom: 1px solid #e0e0e0;
                }

                .app-header-left {
                    display: flex;
                    align-items: center;
                }

                .app-logo-tagline {
                    display: flex;
                    flex-direction: column;
                    font-weight: bold;
                    font-size: 10px;
                    line-height: 1.1;
                    color: #4a4a4a;
                    position: absolute;
                    right: 1435px;
                    white-space: nowrap;
                    transform: rotate(0deg);
                    transform-origin: bottom right; 
                    text-align: right; /* Add this line to align text to the right */
                }

                .app-absa-logo-img {
                    height: 35px;
                    width: 80px;
                    background-image: url('/absa-logo.jpeg');
                    background-size: contain;
                    background-repeat: no-repeat;
                    background-position: center;
                    margin-left: 10px; /* Space from tagline */
                }

                .app-nav-links {
                    display: flex;
                    align-items: center;
                    gap: 25px;
                    margin-left: 30px;
                }
                .app-nav-links a {
                    text-decoration: none;
                    color: #555;
                    font-size: 14px;
                    font-weight: 500;
                    padding: 5px 0;
                    transition: color 0.3s ease, border-bottom-color 0.3s ease;
                }
                .app-nav-links a:hover, .app-nav-links a.active {
                    color: #800020; /* Burgundy */
                    border-bottom: 2px solid #800020; /* Burgundy */
                }

                .app-header-right {
                    display: flex;
                    align-items: center;
                    gap: 20px;
                }
                .app-header-right .icon-btn {
                    background: none;
                    border: none;
                    cursor: pointer;
                    padding: 5px;
                    display: flex;
                    align-items: center;
                    color: #555;
                    transition: color 0.3s ease;
                }
                .app-header-right .icon-btn:hover {
                    color: #800020;
                }
                .app-user-info {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    font-size: 14px;
                    font-weight: bold;
                    color: #333;
                }
                .app-user-info svg {
                    color: #800020; /* Burgundy */
                }
                .app-back-to-home {
                    color: #800020;
                    text-decoration: none;
                    font-size: 13px;
                    font-weight: bold;
                    margin-left: 15px;
                }
                .app-back-to-home:hover {
                    text-decoration: underline;
                }

                /* New: Main content wrapper for consistent horizontal padding */
                .view-applications-main-content {
                    padding: 30px 40px; /* Consistent padding with dashboard */
                    flex-grow: 1;
                }

                /* Loan Applications Banner */
                .loan-applications-banner {
                    background-color: #800020; /* Burgundy */
                    color: white;
                    padding: 25px 30px; /* Adjusted padding */
                    border-radius: 8px; /* Added border-radius for consistency */
                    margin-bottom: 30px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                .loan-applications-banner h1 {
                    font-size: 2rem;
                    margin: 0;
                    font-weight: bold;
                }
                .loan-applications-banner p {
                    font-size: 1rem;
                    margin: 5px 0 0;
                    color: #f0f0f0;
                }
                .loan-applications-banner .new-application-btn {
                    background-color: white;
                    color: #800020;
                    border: none;
                    padding: 10px 20px;
                    border-radius: 5px;
                    font-weight: bold;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 5px;
                    transition: background-color 0.3s ease, transform 0.2s ease;
                }
                .loan-applications-banner .new-application-btn:hover {
                    background-color: #f0f0f0;
                    transform: translateY(-2px);
                }
                .loan-applications-banner .new-application-btn svg {
                    color: #800020;
                }

                /* Filter Section */
                .filter-section {
                    background-color: #fff;
                    border-radius: 8px;
                    padding: 25px 30px; /* Adjusted padding */
                    margin-bottom: 30px; /* Removed horizontal margin */
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                .filter-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 20px;
                }
                .filter-header h2 {
                    font-size: 1.2rem;
                    margin: 0;
                    color: #333;
                }
                .search-bar {
                    display: flex;
                    align-items: center;
                    border: 1px solid #ccc;
                    border-radius: 5px;
                    padding: 5px 10px;
                    width: 250px; /* Adjust as needed */
                }
                .search-bar input {
                    border: none;
                    outline: none;
                    flex-grow: 1;
                    padding: 5px;
                    font-size: 0.9rem;
                }
                .search-bar button {
                    background: none;
                    border: none;
                    cursor: pointer;
                    padding: 0 5px;
                    color: #555;
                }

                .filter-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 20px;
                    margin-bottom: 25px;
                }
                .filter-group label {
                    display: block;
                    font-size: 0.85rem;
                    color: #555;
                    margin-bottom: 8px;
                }
                .filter-group select {
                    width: 100%;
                    padding: 10px;
                    border: 1px solid #ccc;
                    border-radius: 4px;
                    background-color: #f8f8f8;
                    font-size: 0.9rem;
                    cursor: pointer;
                }

                .filter-actions {
                    display: flex;
                    justify-content: flex-end;
                    gap: 15px;
                }
                .filter-actions button {
                    padding: 10px 20px;
                    border: none;
                    border-radius: 5px;
                    font-weight: bold;
                    cursor: pointer;
                    font-size: 0.9rem;
                    transition: background-color 0.3s ease, box-shadow 0.3s ease;
                }
                .filter-actions .reset-btn {
                    background-color: #f0f0f0;
                    color: #555;
                    border: 1px solid #ccc;
                }
                .filter-actions .reset-btn:hover {
                    background-color: #e0e0e0;
                }
                .filter-actions .apply-btn {
                    background-color: #800020; /* Burgundy */
                    color: white;
                }
                .filter-actions .apply-btn:hover {
                    background-color: #600018;
                    box-shadow: 0 2px 5px rgba(0,0,0,0.2);
                }

                /* All Applications Table */
                .all-applications-section {
                    background-color: #fff;
                    border-radius: 8px;
                    padding: 25px 30px; /* Adjusted padding */
                    margin-bottom: 30px; /* Removed horizontal margin */
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                .all-applications-section h2 {
                    font-size: 1.2rem;
                    margin-top: 0;
                    margin-bottom: 10px;
                    color: #333;
                }
                .applications-count {
                    font-size: 0.9rem;
                    color: #777;
                    margin-bottom: 20px;
                }

                .applications-table {
                    width: 100%;
                    border-collapse: collapse;
                    font-size: 0.9rem;
                    margin-bottom: 20px;
                }
                .applications-table th, .applications-table td {
                    padding: 12px 15px;
                    text-align: left;
                    border-bottom: 1px solid #eee;
                }
                .applications-table th {
                    background-color: #f8f8f8;
                    font-weight: bold;
                    color: #555;
                    text-transform: uppercase;
                }
                .applications-table tbody tr:last-child td {
                    border-bottom: none;
                }
                .applications-table .status-badge {
                    padding: 5px 10px;
                    border-radius: 4px;
                    font-weight: bold;
                    font-size: 0.8rem;
                    color: white;
                    display: inline-block;
                }
                .applications-table .status-pending { background-color: #ffc107; color: #333; } /* Yellow */
                .applications-table .status-approved { background-color: #28a745; } /* Green */
                .applications-table .status-active { background-color: #17a2b8; } /* Info blue */
                .applications-table .status-completed { background-color: #6c757d; } /* Grey */
                .applications-table .status-rejected { background-color: #dc3545; } /* Red */

                .applications-table .action-buttons {
                    display: flex;
                    gap: 5px;
                }
                .applications-table .action-buttons button {
                    background: none;
                    border: none;
                    cursor: pointer;
                    color: #800020;
                    padding: 5px;
                    transition: color 0.3s ease;
                }
                .applications-table .action-buttons button:hover {
                    color: #600018;
                }
                .applications-table .action-buttons button svg {
                    width: 18px;
                    height: 18px;
                }

                /* Pagination */
                .pagination-controls {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    font-size: 0.9rem;
                    color: #555;
                }
                .pagination-controls .page-info {
                    margin-right: 20px;
                }
                .pagination-buttons button {
                    background-color: #f0f0f0;
                    border: 1px solid #ccc;
                    padding: 8px 12px;
                    border-radius: 4px;
                    cursor: pointer;
                    margin-left: 5px;
                    font-weight: bold;
                    transition: background-color 0.3s ease;
                }
                .pagination-buttons button:hover:not(:disabled) {
                    background-color: #e0e0e0;
                }
                .pagination-buttons button:disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                }
                .pagination-buttons button.active {
                    background-color: #800020;
                    color: white;
                    border-color: #800020;
                }
                .pagination-buttons button.active:hover {
                    background-color: #600018;
                }


                /* Responsive Adjustments */
                @media (max-width: 1200px) {
                    .app-header {
                        padding-left: 20px;
                        padding-right: 20px;
                    }
                    .view-applications-main-content {
                        padding-left: 20px;
                        padding-right: 20px;
                    }
                    .filter-grid {
                        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
                    }
                    .applications-table {
                        overflow-x: auto; /* Enable horizontal scroll for table */
                        display: block;
                        white-space: nowrap; /* Prevent text wrapping in cells */
                    }
                    .applications-table thead, .applications-table tbody, .applications-table tr {
                        display: inline-block; /* Helps with horizontal scrolling */
                        width: 100%;
                    }
                    .applications-table th, .applications-table td {
                        width: auto; /* Let content dictate width */
                    }
                }

                @media (max-width: 768px) {
                    .app-header {
                        flex-direction: column;
                        align-items: flex-start;
                        padding: 10px 15px;
                    }
                    .app-header-left, .app-header-right {
                        width: 100%;
                        justify-content: space-between;
                        margin-bottom: 10px;
                    }
                    .app-nav-links {
                        flex-wrap: wrap;
                        justify-content: center;
                        margin-left: 0;
                        margin-top: 10px;
                    }
                    .app-nav-links a {
                        font-size: 13px;
                        padding: 5px;
                    }
                    .app-back-to-home {
                        margin-left: 0;
                        margin-top: 5px;
                    }
                    .loan-applications-banner {
                        flex-direction: column;
                        align-items: flex-start;
                        text-align: left;
                        padding: 20px;
                    }
                    .loan-applications-banner .new-application-btn {
                        margin-top: 15px;
                        width: 100%;
                        justify-content: center;
                    }
                    .filter-section, .all-applications-section {
                        padding: 20px;
                    }
                    .filter-header {
                        flex-direction: column;
                        align-items: flex-start;
                        gap: 15px;
                    }
                    .search-bar {
                        width: 100%;
                    }
                    .filter-grid {
                        grid-template-columns: 1fr;
                    }
                    .filter-actions {
                        flex-direction: column;
                        align-items: center;
                        gap: 10px;
                    }
                    .filter-actions button {
                        width: 100%;
                    }
                    .pagination-controls {
                        flex-direction: column;
                        gap: 10px;
                    }
                    .pagination-buttons {
                        display: flex;
                        justify-content: center;
                        width: 100%;
                    }
                }

                footer {
                    background-color: #1f2937;
                    color: #d1d5db;
                    padding: 2rem 1rem;
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                }
                footer h4 {
                    font-size: 1.125rem;
                    font-weight: 600;
                    color: #ffffff;
                    margin-bottom: 0.75rem;
                }
                footer ul {
                    list-style: none;
                    padding: 0;
                }
                footer ul li {
                    margin-bottom: 0.5rem;
                }
                footer a {
                    color: #d1d5db;
                    text-decoration: none;
                    transition: color 0.3s ease;
                }
                footer a:hover {
                    color: #ffffff;
                }
                footer .footer-content {
                    display: flex;
                    justify-content: space-around;
                    max-width: 1200px;
                    margin: 0 auto;
                    flex-wrap: wrap;
                }
                footer .footer-section {
                    flex: 1;
                    min-width: 200px;
                    margin: 0 1rem 1rem;
                }
                footer .border-t {
                    border-color: #4b5563;
                    margin-top: 1.5rem;
                    padding-top: 1rem;
                    text-align: center;
                    color: #9ca3af;
                }

                @media (max-width: 1024px) {
                    .login-header {
                        flex-direction: column;
                        align-items: flex-start;
                        padding: 10px 20px;
                    }
                    .login-header-right {
                        margin-top: 10px;
                        flex-wrap: wrap;
                        gap: 10px;
                    }
                    .login-nav-links {
                        display: none;
                    }
                    .mobile-menu-button {
                        display: block;
                    }
                    .mobile-menu.hidden {
                        display: none;
                    }
                    .mobile-menu {
                        display: block;
                        width: 100%;
                    }
                    .login-button-group {
                        margin-left: 0;
                    }
                    .hero-section {
                        padding: 3rem 1.5rem;
                    }
                    .hero-section h1 {
                        font-size: 2.5rem;
                    }
                    .hero-section p {
                        font-size: 1.125rem;
                    }
                    .benefits-section {
                        padding: 3rem 1.5rem;
                    }
                    .footer-content {
                        flex-direction: column;
                        align-items: center;
                    }
                    .footer-section {
                        margin-bottom: 1.5rem;
                    }
                }

                @media (max-width: 768px) {
                    .login-header {
                        padding: 10px 15px;
                    }
                    .header-logo-text {
                        display: none;
                    }
                    .hero-section h1 {
                        font-size: 2rem;
                    }
                    .hero-section p {
                        font-size: 1rem;
                    }
                    .hero-section .btn-container {
                        flex-direction: column;
                        gap: 1rem;
                    }
                    .benefits-section h2 {
                        font-size: 1.5rem;
                    }
                    .benefit-card {
                        padding: 1.25rem;
                    }
                }
            `}),c.jsxs("header",{className:"app-header",children:[c.jsxs("div",{className:"app-header-left",children:[c.jsxs("div",{className:"app-logo-tagline",children:[c.jsx("span",{children:"Your"}),c.jsx("span",{children:"Story"}),c.jsx("span",{children:"Matters"})]}),c.jsx("div",{className:"app-absa-logo-img"})]}),c.jsxs("nav",{className:"app-nav-links",children:[c.jsx("a",{href:"/dashboard",children:"Dashboard"}),c.jsx("a",{href:"/view-applications",className:"active",children:"Applications"}),c.jsx("a",{href:"/documents",children:"Documents"}),c.jsx("a",{href:"/payments",children:"Payments"}),c.jsx("a",{href:"/resources",children:"Resources"})]}),c.jsxs("div",{className:"app-header-right",children:[c.jsx("button",{className:"icon-btn",children:jT}),c.jsxs("div",{className:"app-user-info",children:[wT," Network Navigators"]})]})]}),c.jsxs("main",{className:"view-applications-main-content",children:[c.jsxs("section",{className:"loan-applications-banner",children:[c.jsxs("div",{children:[c.jsx("h1",{children:"Loan Applications"}),c.jsx("p",{children:"Manage and track all your SME loan applications"})]}),c.jsxs("button",{className:"new-application-btn",onClick:n,children:[ST," New Application"]})]}),c.jsxs("section",{className:"filter-section",children:[c.jsxs("div",{className:"filter-header",children:[c.jsx("h2",{children:"Filter Applications"}),c.jsxs("div",{className:"search-bar",children:[c.jsx("input",{type:"text",placeholder:"Search applications..."}),c.jsx("button",{children:AT})]})]}),c.jsxs("div",{className:"filter-grid",children:[c.jsxs("div",{className:"filter-group",children:[c.jsx("label",{htmlFor:"status-filter",children:"Status"}),c.jsxs("select",{id:"status-filter",children:[c.jsx("option",{children:"All Statuses"}),c.jsx("option",{children:"Pending"}),c.jsx("option",{children:"Approved"}),c.jsx("option",{children:"Active"}),c.jsx("option",{children:"Completed"}),c.jsx("option",{children:"Rejected"})]})]}),c.jsxs("div",{className:"filter-group",children:[c.jsx("label",{htmlFor:"date-range-filter",children:"Date Range"}),c.jsxs("select",{id:"date-range-filter",children:[c.jsx("option",{children:"All Time"}),c.jsx("option",{children:"Last 7 Days"}),c.jsx("option",{children:"Last 30 Days"}),c.jsx("option",{children:"This Year"})]})]}),c.jsxs("div",{className:"filter-group",children:[c.jsx("label",{htmlFor:"amount-range-filter",children:"Amount Range"}),c.jsxs("select",{id:"amount-range-filter",children:[c.jsx("option",{children:"All Amounts"}),c.jsx("option",{children:"R0 - R100,000"}),c.jsx("option",{children:"R100,001 - R500,000"}),c.jsx("option",{children:"R500,001+"})]})]}),c.jsxs("div",{className:"filter-group",children:[c.jsx("label",{htmlFor:"purpose-filter",children:"Purpose"}),c.jsxs("select",{id:"purpose-filter",children:[c.jsx("option",{children:"All Purposes"}),c.jsx("option",{children:"Working Capital"}),c.jsx("option",{children:"Business Expansion"}),c.jsx("option",{children:"Equipment Purchase"}),c.jsx("option",{children:"Inventory Finance"})]})]})]}),c.jsxs("div",{className:"filter-actions",children:[c.jsx("button",{className:"reset-btn",children:"Reset Filters"}),c.jsx("button",{className:"apply-btn",children:"Apply Filters"})]})]}),c.jsxs("section",{className:"all-applications-section",children:[c.jsx("h2",{children:"All Applications"}),c.jsxs("p",{className:"applications-count",children:["Showing ",t.length," of ",t.length," applications"]}),c.jsxs("div",{style:{overflowX:"auto"},children:[" ",c.jsxs("table",{className:"applications-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{children:"Application ID"}),c.jsx("th",{children:"Date"}),c.jsx("th",{children:"Purpose"}),c.jsx("th",{children:"Amount"}),c.jsx("th",{children:"Term"}),c.jsx("th",{children:"Status"}),c.jsx("th",{children:"Action"})]})}),c.jsx("tbody",{children:t.map((a,o)=>c.jsxs("tr",{children:[c.jsx("td",{children:a.id}),c.jsx("td",{children:a.date}),c.jsx("td",{children:a.purpose}),c.jsx("td",{children:a.amount}),c.jsx("td",{children:a.term}),c.jsx("td",{children:c.jsx("span",{className:`status-badge status-${a.status.toLowerCase().replace(" ","-")}`,children:a.status})}),c.jsx("td",{children:c.jsx("div",{className:"action-buttons",children:a.action==="X"?c.jsx("button",{title:"Cancel",children:kT}):a.action==="+"?c.jsx("button",{title:"Add More",children:NT}):c.jsx("button",{title:"View Details",children:OT})})})]},o))})]})]}),c.jsxs("div",{className:"pagination-controls",children:[c.jsxs("span",{className:"page-info",children:["Showing 1 to ",t.length," of ",t.length," entries"]}),c.jsxs("div",{className:"pagination-buttons",children:[c.jsx("button",{disabled:!0,children:"Previous"}),c.jsx("button",{className:"active",children:"1"}),c.jsx("button",{disabled:!0,children:"Next"})]})]})]}),c.jsxs("footer",{children:[c.jsxs("div",{className:"footer-content",children:[c.jsxs("div",{className:"footer-section",children:[c.jsx("h4",{children:"About ABSA"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"About Us"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Careers"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Media Centre"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Investor Relations"})})]})]}),c.jsxs("div",{className:"footer-section",children:[c.jsx("h4",{children:"Products"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"Business Loans"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Banking Solutions"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Insurance"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Investments"})})]})]}),c.jsxs("div",{className:"footer-section",children:[c.jsx("h4",{children:"Support"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"Help Centre"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Contact Us"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Security Centre"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Report Fraud"})})]})]}),c.jsxs("div",{className:"footer-section",children:[c.jsx("h4",{children:"Legal"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"Privacy Policy"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Terms of Service"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"POPI Act"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Disclaimers"})})]})]})]}),c.jsx("div",{className:"border-t mt-6 pt-4 text-center",children:c.jsx("p",{children:"© 2025 ABSA Bank. All rights reserved."})})]})]})]})}const CT=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"}),c.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]}),TT=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M5.52 19c.64-2.2 1.84-3.38 3.48-4.32 1.04-.6 2.15-.98 3.19-.98.81 0 1.59.21 2.3.51 1.64.7 2.84 1.82 3.48 4.02"}),c.jsx("circle",{cx:"12",cy:"7.5",r:"4.5"})]}),MT=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"48",height:"48",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"}),c.jsx("polyline",{points:"14 2 14 8 20 8"})]}),_T=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"48",height:"48",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("circle",{cx:"12",cy:"12",r:"10"}),c.jsx("polyline",{points:"12 6 12 12 16 14"})]}),DT=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"48",height:"48",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("circle",{cx:"12",cy:"12",r:"10"}),c.jsx("line",{x1:"12",y1:"8",x2:"12",y2:"12"}),c.jsx("line",{x1:"12",y1:"16",x2:"12.01",y2:"16"})]}),Dh=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),c.jsx("polyline",{points:"12 5 19 12 12 19"})]}),PT=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),c.jsx("polyline",{points:"17 8 12 3 7 8"}),c.jsx("line",{x1:"12",y1:"3",x2:"12",y2:"15"})]}),RT=()=>{ar();const[e,t]=S.useState(""),[n,a]=S.useState(null),o=p=>{p.preventDefault();let h=!0;e||(alert("Please select a document type."),h=!1),h&&!n&&(alert("Please select a file to upload."),h=!1),h&&(alert("Document uploaded successfully!"),t(""),a(null))},s=p=>{const h=document.getElementById(p);h&&h.scrollIntoView({behavior:"smooth"})},d=[{value:"financialStatements",label:"Financial Statements"},{value:"bankStatements",label:"Bank Statements"},{value:"taxClearance",label:"Tax Clearance Certificate"},{value:"businessRegistration",label:"Business Registration Documents"},{value:"directorId",label:"Director ID Copy"},{value:"contract",label:"Contract / Order"},{value:"cv",label:"CV"},{value:"other",label:"Other Supporting Document"}],f=[{name:"Financial Statements - 2024_Final.pdf",type:"Financial Statements",uploadDate:"2025-03-15",status:"Verified",statusColor:"verified"},{name:"Bank Statement - Feb 2025_NetworkNav.pdf",type:"Bank Statements",uploadDate:"2025-03-10",status:"Pending",statusColor:"pending"},{name:"CIPC_Reg_Cert.pdf",type:"Business Registration",uploadDate:"2025-03-05",status:"Verified",statusColor:"verified"},{name:"Director_ID_Copy_Obscured.jpg",type:"Director ID",uploadDate:"2025-03-01",status:"Action Required",statusColor:"action"}];return c.jsxs("div",{className:"dashboard-container",children:[c.jsx("style",{children:`
        .dashboard-container {
          font-family: 'Arial', 'Helvetica Neue', Helvetica, sans-serif;
          background-color: #f2f2f2;
          color: #333;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        /* Header Styles */
        .dashboard-header {
          background: #fff;
          padding: 10px 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
          border-bottom: 1px solid #e0e0e0;
        }

        .dashboard-header-left {
          display: flex;
          align-items: center;
          position: relative;
        }

        .dashboard-logo-tagline {
          display: flex;
          flex-direction: column;
          font-weight: bold;
          font-size: 10px;
          line-height: 1.1;
          color: #4a4a4a;
          position: absolute;
          right: 60px;
          white-space: nowrap;
          text-align: right; /* Add this line to align text to the right */
        }

        .dashboard-absa-logo-img {
          height: 35px;
          width: 80px;
          background-image: url('/absa-logo.jpeg');
          background-size: contain;
          background-repeat: no-repeat;
          background-position: center;
          margin-left: 10px;
        }

        .dashboard-nav-links {
          display: flex;
          align-items: center;
          gap: 25px;
          margin-left: 30px;
        }

        .dashboard-nav-links a {
          text-decoration: none;
          color: #555;
          font-size: 14px;
          font-weight: 500;
          padding: 5px 0;
          transition: color 0.3s ease, border-bottom-color 0.3s ease;
        }

        .dashboard-nav-links a:hover, .dashboard-nav-links a.active {
          color: #800020;
          border-bottom: 2px solid #800020;
        }

        .dashboard-header-right {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .icon-btn {
          background: none;
          border: none;
          cursor: pointer;
          padding: 5px;
          display: flex;
          align-items: center;
          color: #555;
          transition: color 0.3s ease;
        }

        .icon-btn:hover {
          color: #800020;
        }

        .dashboard-user-info {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
          font-weight: bold;
          color: #333;
        }

        .dashboard-user-info svg {
          color: #800020;
        }

        /* Main Content */
        .dashboard-main-content {
          padding: 30px 40px;
          flex-grow: 1;
        }

        .dashboard-welcome-section {
          background-color: #800020;
          color: white;
          padding: 25px 30px;
          border-radius: 8px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .dashboard-welcome-section h1 {
          font-size: 2rem;
          margin: 0;
          font-weight: bold;
        }

        .dashboard-welcome-section p {
          font-size: 1rem;
          margin: 5px 0 0;
          color: #f0f0f0;
        }

        /* Summary Cards */
        .dashboard-summary-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 30px;
          margin-bottom: 30px;
        }

        .dashboard-card {
          background: #fff;
          border-radius: 8px;
          padding: 25px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
          overflow: hidden;
        }

        .dashboard-card h3 {
          font-size: 1.2rem;
          margin-top: 0;
          margin-bottom: 10px;
          color: #555;
        }

        .dashboard-card .main-value {
          font-size: 2.5rem;
          font-weight: bold;
          color: #333;
          margin-bottom: 10px;
        }

        .dashboard-card .sub-text {
          font-size: 0.9rem;
          color: #777;
          margin-bottom: 20px;
        }

        .dashboard-card .view-details-link {
          color: #800020;
          text-decoration: none;
          font-weight: bold;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .dashboard-card .view-details-link:hover {
          text-decoration: underline;
        }

        .dashboard-card .icon-background {
          position: absolute;
          top: 15px;
          right: 15px;
          color: rgba(128, 0, 32, 0.1);
          pointer-events: none;
          transform: rotate(-15deg);
        }

        .dashboard-card .icon-background svg {
          width: 80px;
          height: 80px;
        }

        /* Sections */
        .dashboard-section {
          background: #fff;
          border-radius: 8px;
          padding: 25px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          margin-bottom: 30px;
        }

        .dashboard-section h3 {
          font-size: 1.2rem;
          margin-top: 0;
          margin-bottom: 20px;
          color: #333;
        }

        /* Form Styles */
        .upload-form {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
        }

        .form-group label {
          font-size: 0.9rem;
          font-weight: bold;
          color: #555;
          margin-bottom: 5px;
        }

        .form-group select, .form-group input[type="file"] {
          padding: 10px;
          border: 1px solid #e0e0e0;
          border-radius: 5px;
          font-size: 0.9rem;
          color: #333;
          background: #fff;
        }

        .upload-button {
          background-color: #800020;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 5px;
          font-weight: bold;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 5px;
          transition: background-color 0.3s ease, transform 0.2s ease;
        }

        .upload-button:hover {
          background-color: #600018;
          transform: translateY(-2px);
        }

        /* Table Styles */
        .dashboard-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.9rem;
        }

        .dashboard-table th, .dashboard-table td {
          padding: 12px 15px;
          text-align: left;
          border-bottom: 1px solid #eee;
        }

        .dashboard-table th {
          background-color: #f8f8f8;
          font-weight: bold;
          color: #555;
          text-transform: uppercase;
        }

        .dashboard-table .status-badge {
          padding: 5px 10px;
          border-radius: 4px;
          font-weight: bold;
          font-size: 0.8rem;
          display: inline-block;
        }

        .status-verified {
          background-color: #28a745;
          color: white;
        }

        .status-pending {
          background-color: #ffc107;
          color: #333;
        }

        .status-action {
          background-color: #dc3545;
          color: white;
        }

        /* Responsive Adjustments */
        @media (max-width: 1200px) {
          .dashboard-header {
            padding: 10px 20px;
          }
          .dashboard-nav-links {
            gap: 15px;
            margin-left: 15px;
          }
          .dashboard-main-content {
            padding: 20px;
          }
        }

        @media (max-width: 768px) {
          .dashboard-header {
            flex-direction: column;
            align-items: flex-start;
            padding: 10px 15px;
          }
          .dashboard-header-left, .dashboard-header-right {
            width: 100%;
            justify-content: space-between;
            margin-bottom: 10px;
          }
          .dashboard-logo-tagline {
            position: static;
            text-align: left;
            margin-right: 0;
            margin-bottom: 10px;
          }
          .dashboard-absa-logo-img {
            margin-left: 0;
          }
          .dashboard-nav-links {
            flex-wrap: wrap;
            justify-content: center;
            margin-left: 0;
            margin-top: 10px;
          }
          .dashboard-nav-links a {
            font-size: 13px;
            padding: 5px;
          }
          .dashboard-welcome-section {
            flex-direction: column;
            align-items: flex-start;
            text-align: left;
            padding: 20px;
          }
          .upload-form {
            grid-template-columns: 1fr;
          }
        }

        footer {
                    background-color: #1f2937;
                    color: #d1d5db;
                    padding: 2rem 1rem;
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                }
                footer h4 {
                    font-size: 1.125rem;
                    font-weight: 600;
                    color: #ffffff;
                    margin-bottom: 0.75rem;
                }
                footer ul {
                    list-style: none;
                    padding: 0;
                }
                footer ul li {
                    margin-bottom: 0.5rem;
                }
                footer a {
                    color: #d1d5db;
                    text-decoration: none;
                    transition: color 0.3s ease;
                }
                footer a:hover {
                    color: #ffffff;
                }
                footer .footer-content {
                    display: flex;
                    justify-content: space-around;
                    max-width: 1200px;
                    margin: 0 auto;
                    flex-wrap: wrap;
                }
                footer .footer-section {
                    flex: 1;
                    min-width: 200px;
                    margin: 0 1rem 1rem;
                }
                footer .border-t {
                    border-color: #4b5563;
                    margin-top: 1.5rem;
                    padding-top: 1rem;
                    text-align: center;
                    color: #9ca3af;
                }

                @media (max-width: 1024px) {
                    .login-header {
                        flex-direction: column;
                        align-items: flex-start;
                        padding: 10px 20px;
                    }
                    .login-header-right {
                        margin-top: 10px;
                        flex-wrap: wrap;
                        gap: 10px;
                    }
                    .login-nav-links {
                        display: none;
                    }
                    .mobile-menu-button {
                        display: block;
                    }
                    .mobile-menu.hidden {
                        display: none;
                    }
                    .mobile-menu {
                        display: block;
                        width: 100%;
                    }
                    .login-button-group {
                        margin-left: 0;
                    }
                    .hero-section {
                        padding: 3rem 1.5rem;
                    }
                    .hero-section h1 {
                        font-size: 2.5rem;
                    }
                    .hero-section p {
                        font-size: 1.125rem;
                    }
                    .benefits-section {
                        padding: 3rem 1.5rem;
                    }
                    .footer-content {
                        flex-direction: column;
                        align-items: center;
                    }
                    .footer-section {
                        margin-bottom: 1.5rem;
                    }
                }

                @media (max-width: 768px) {
                    .login-header {
                        padding: 10px 15px;
                    }
                    .header-logo-text {
                        display: none;
                    }
                    .hero-section h1 {
                        font-size: 2rem;
                    }
                    .hero-section p {
                        font-size: 1rem;
                    }
                    .hero-section .btn-container {
                        flex-direction: column;
                        gap: 1rem;
                    }
                    .benefits-section h2 {
                        font-size: 1.5rem;
                    }
                    .benefit-card {
                        padding: 1.25rem;
                    }
                }
      `}),c.jsxs("header",{className:"dashboard-header",children:[c.jsxs("div",{className:"dashboard-header-left",children:[c.jsxs("div",{className:"dashboard-logo-tagline",children:[c.jsx("span",{children:"Your"}),c.jsx("span",{children:"Story"}),c.jsx("span",{children:"Matters"})]}),c.jsx("div",{className:"dashboard-absa-logo-img"})]}),c.jsxs("nav",{className:"dashboard-nav-links",children:[c.jsx("a",{href:"/dashboard",children:"Dashboard"}),c.jsx("a",{href:"/view",children:"Applications"}),c.jsx("a",{href:"/documents",className:"active",children:"Documents"}),c.jsx("a",{href:"/payments",children:"Payments"}),c.jsx("a",{href:"/resources",children:"Resources"})]}),c.jsxs("div",{className:"dashboard-header-right",children:[c.jsx("button",{className:"icon-btn",children:CT}),c.jsxs("div",{className:"dashboard-user-info",children:[TT," Network Navigators"]})]})]}),c.jsxs("main",{className:"dashboard-main-content",children:[c.jsx("section",{className:"dashboard-welcome-section",children:c.jsxs("div",{children:[c.jsx("h1",{children:"Documents Center"}),c.jsx("p",{children:"Manage and upload your required SME loan documents with ease."})]})}),c.jsxs("section",{className:"dashboard-summary-cards",children:[c.jsxs("div",{className:"dashboard-card",children:[c.jsx("h3",{children:"Total Uploaded"}),c.jsx("div",{className:"main-value",children:"15"}),c.jsx("p",{className:"sub-text",children:"Documents received"}),c.jsxs("a",{href:"#",className:"view-details-link",onClick:()=>s("uploaded-documents-table"),children:["View all ",Dh]}),c.jsx("div",{className:"icon-background",children:MT})]}),c.jsxs("div",{className:"dashboard-card",children:[c.jsx("h3",{children:"Pending Verification"}),c.jsx("div",{className:"main-value",children:"3"}),c.jsx("p",{className:"sub-text",children:"Awaiting verification"}),c.jsxs("a",{href:"#",className:"view-details-link",onClick:()=>s("uploaded-documents-table"),children:["See pending ",Dh]}),c.jsx("div",{className:"icon-background",children:_T})]}),c.jsxs("div",{className:"dashboard-card",children:[c.jsx("h3",{children:"Action Required"}),c.jsx("div",{className:"main-value",children:"1"}),c.jsx("p",{className:"sub-text",children:"Needs attention"}),c.jsxs("a",{href:"#",className:"view-details-link",onClick:()=>s("uploaded-documents-table"),children:["Review now ",Dh]}),c.jsx("div",{className:"icon-background",children:DT})]})]}),c.jsxs("section",{className:"dashboard-section",id:"upload-document-section",children:[c.jsx("h3",{children:"Upload a Document"}),c.jsxs("form",{className:"upload-form",onSubmit:o,children:[c.jsxs("div",{className:"form-group",children:[c.jsx("label",{htmlFor:"docType",children:"Document Type"}),c.jsxs("select",{id:"docType",value:e,onChange:p=>t(p.target.value),required:!0,children:[c.jsx("option",{value:"",children:"Select type..."}),d.map(p=>c.jsx("option",{value:p.value,children:p.label},p.value))]})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{htmlFor:"fileUpload",children:"Choose File"}),c.jsx("input",{id:"fileUpload",type:"file",onChange:p=>a(p.target.files[0]),required:!0})]}),c.jsxs("button",{type:"submit",className:"upload-button",children:[PT," Upload"]})]})]}),c.jsxs("section",{className:"dashboard-section",id:"uploaded-documents-table",children:[c.jsx("h3",{children:"Uploaded Documents"}),c.jsxs("table",{className:"dashboard-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{children:"File Name"}),c.jsx("th",{children:"Type"}),c.jsx("th",{children:"Uploaded"}),c.jsx("th",{children:"Status"})]})}),c.jsx("tbody",{children:f.map((p,h)=>c.jsxs("tr",{children:[c.jsx("td",{children:p.name}),c.jsx("td",{children:p.type}),c.jsx("td",{children:p.uploadDate}),c.jsx("td",{children:c.jsx("span",{className:`status-badge status-${p.statusColor}`,children:p.status})})]},h))})]})]}),c.jsxs("footer",{children:[c.jsxs("div",{className:"footer-content",children:[c.jsxs("div",{className:"footer-section",children:[c.jsx("h4",{children:"About ABSA"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"About Us"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Careers"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Media Centre"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Investor Relations"})})]})]}),c.jsxs("div",{className:"footer-section",children:[c.jsx("h4",{children:"Products"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"Business Loans"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Banking Solutions"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Insurance"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Investments"})})]})]}),c.jsxs("div",{className:"footer-section",children:[c.jsx("h4",{children:"Support"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"Help Centre"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Contact Us"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Security Centre"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Report Fraud"})})]})]}),c.jsxs("div",{className:"footer-section",children:[c.jsx("h4",{children:"Legal"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"Privacy Policy"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Terms of Service"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"POPI Act"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Disclaimers"})})]})]})]}),c.jsx("div",{className:"border-t mt-6 pt-4 text-center",children:c.jsx("p",{children:"© 2025 ABSA Bank. All rights reserved."})})]})]})]})};function OS(e){var t,n,a="";if(typeof e=="string"||typeof e=="number")a+=e;else if(typeof e=="object")if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(n=OS(e[t]))&&(a&&(a+=" "),a+=n)}else for(n in e)e[n]&&(a&&(a+=" "),a+=n);return a}function Ke(){for(var e,t,n=0,a="",o=arguments.length;n<o;n++)(e=arguments[n])&&(t=OS(e))&&(a&&(a+=" "),a+=t);return a}var Ph={},Rh={},i1;function zT(){return i1||(i1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==="__proto__"}e.isUnsafeProperty=t}(Rh)),Rh}var zh={},o1;function kS(){return o1||(o1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){switch(typeof n){case"number":case"symbol":return!1;case"string":return n.includes(".")||n.includes("[")||n.includes("]")}}e.isDeepKey=t}(zh)),zh}var Bh={},l1;function NS(){return l1||(l1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){var a;return typeof n=="string"||typeof n=="symbol"?n:Object.is((a=n==null?void 0:n.valueOf)==null?void 0:a.call(n),-0)?"-0":String(n)}e.toKey=t}(Bh)),Bh}var Lh={},s1;function xg(){return s1||(s1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){const a=[],o=n.length;if(o===0)return a;let s=0,d="",f="",p=!1;for(n.charCodeAt(0)===46&&(a.push(""),s++);s<o;){const h=n[s];f?h==="\\"&&s+1<o?(s++,d+=n[s]):h===f?f="":d+=h:p?h==='"'||h==="'"?f=h:h==="]"?(p=!1,a.push(d),d=""):d+=h:h==="["?(p=!0,d&&(a.push(d),d="")):h==="."?d&&(a.push(d),d=""):d+=h,s++}return d&&a.push(d),a}e.toPath=t}(Lh)),Lh}var c1;function bg(){return c1||(c1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=zT(),n=kS(),a=NS(),o=xg();function s(f,p,h){if(f==null)return h;switch(typeof p){case"string":{if(t.isUnsafeProperty(p))return h;const m=f[p];return m===void 0?n.isDeepKey(p)?s(f,o.toPath(p),h):h:m}case"number":case"symbol":{typeof p=="number"&&(p=a.toKey(p));const m=f[p];return m===void 0?h:m}default:{if(Array.isArray(p))return d(f,p,h);if(Object.is(p==null?void 0:p.valueOf(),-0)?p="-0":p=String(p),t.isUnsafeProperty(p))return h;const m=f[p];return m===void 0?h:m}}}function d(f,p,h){if(p.length===0)return h;let m=f;for(let v=0;v<p.length;v++){if(m==null||t.isUnsafeProperty(p[v]))return h;m=m[p[v]]}return m===void 0?h:m}e.get=s}(Ph)),Ph}var Uh,u1;function BT(){return u1||(u1=1,Uh=bg().get),Uh}var LT=BT();const Qa=_r(LT);var qh={exports:{}},Ue={};/**
 * @license React
 * react-is.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var d1;function UT(){if(d1)return Ue;d1=1;var e=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),s=Symbol.for("react.consumer"),d=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),h=Symbol.for("react.suspense_list"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),x=Symbol.for("react.view_transition"),b=Symbol.for("react.client.reference");function w(j){if(typeof j=="object"&&j!==null){var A=j.$$typeof;switch(A){case e:switch(j=j.type,j){case n:case o:case a:case p:case h:case x:return j;default:switch(j=j&&j.$$typeof,j){case d:case f:case v:case m:return j;case s:return j;default:return A}}case t:return A}}}return Ue.ContextConsumer=s,Ue.ContextProvider=d,Ue.Element=e,Ue.ForwardRef=f,Ue.Fragment=n,Ue.Lazy=v,Ue.Memo=m,Ue.Portal=t,Ue.Profiler=o,Ue.StrictMode=a,Ue.Suspense=p,Ue.SuspenseList=h,Ue.isContextConsumer=function(j){return w(j)===s},Ue.isContextProvider=function(j){return w(j)===d},Ue.isElement=function(j){return typeof j=="object"&&j!==null&&j.$$typeof===e},Ue.isForwardRef=function(j){return w(j)===f},Ue.isFragment=function(j){return w(j)===n},Ue.isLazy=function(j){return w(j)===v},Ue.isMemo=function(j){return w(j)===m},Ue.isPortal=function(j){return w(j)===t},Ue.isProfiler=function(j){return w(j)===o},Ue.isStrictMode=function(j){return w(j)===a},Ue.isSuspense=function(j){return w(j)===p},Ue.isSuspenseList=function(j){return w(j)===h},Ue.isValidElementType=function(j){return typeof j=="string"||typeof j=="function"||j===n||j===o||j===a||j===p||j===h||typeof j=="object"&&j!==null&&(j.$$typeof===v||j.$$typeof===m||j.$$typeof===d||j.$$typeof===s||j.$$typeof===f||j.$$typeof===b||j.getModuleId!==void 0)},Ue.typeOf=w,Ue}var f1;function qT(){return f1||(f1=1,qh.exports=UT()),qh.exports}var $T=qT(),Vt=e=>e===0?0:e>0?1:-1,pn=e=>typeof e=="number"&&e!=+e,Ia=e=>typeof e=="string"&&e.indexOf("%")===e.length-1,le=e=>(typeof e=="number"||e instanceof Number)&&!pn(e),er=e=>le(e)||typeof e=="string",IT=0,Ll=e=>{var t=++IT;return"".concat(e||"").concat(t)},Hn=function(t,n){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,o=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!1;if(!le(t)&&typeof t!="string")return a;var s;if(Ia(t)){if(n==null)return a;var d=t.indexOf("%");s=n*parseFloat(t.slice(0,d))/100}else s=+t;return pn(s)&&(s=a),o&&n!=null&&s>n&&(s=n),s},ES=e=>{if(!Array.isArray(e))return!1;for(var t=e.length,n={},a=0;a<t;a++)if(!n[e[a]])n[e[a]]=!0;else return!0;return!1},Wi=(e,t)=>le(e)&&le(t)?n=>e+n*(t-e):()=>t;function HT(e,t,n){if(!(!e||!e.length))return e.find(a=>a&&(typeof t=="function"?t(a):Qa(a,t))===n)}var ct=e=>e===null||typeof e>"u",es=e=>ct(e)?e:"".concat(e.charAt(0).toUpperCase()).concat(e.slice(1)),YT=["viewBox","children"],KT=["aria-activedescendant","aria-atomic","aria-autocomplete","aria-busy","aria-checked","aria-colcount","aria-colindex","aria-colspan","aria-controls","aria-current","aria-describedby","aria-details","aria-disabled","aria-errormessage","aria-expanded","aria-flowto","aria-haspopup","aria-hidden","aria-invalid","aria-keyshortcuts","aria-label","aria-labelledby","aria-level","aria-live","aria-modal","aria-multiline","aria-multiselectable","aria-orientation","aria-owns","aria-placeholder","aria-posinset","aria-pressed","aria-readonly","aria-relevant","aria-required","aria-roledescription","aria-rowcount","aria-rowindex","aria-rowspan","aria-selected","aria-setsize","aria-sort","aria-valuemax","aria-valuemin","aria-valuenow","aria-valuetext","className","color","height","id","lang","max","media","method","min","name","style","target","width","role","tabIndex","accentHeight","accumulate","additive","alignmentBaseline","allowReorder","alphabetic","amplitude","arabicForm","ascent","attributeName","attributeType","autoReverse","azimuth","baseFrequency","baselineShift","baseProfile","bbox","begin","bias","by","calcMode","capHeight","clip","clipPath","clipPathUnits","clipRule","colorInterpolation","colorInterpolationFilters","colorProfile","colorRendering","contentScriptType","contentStyleType","cursor","cx","cy","d","decelerate","descent","diffuseConstant","direction","display","divisor","dominantBaseline","dur","dx","dy","edgeMode","elevation","enableBackground","end","exponent","externalResourcesRequired","fill","fillOpacity","fillRule","filter","filterRes","filterUnits","floodColor","floodOpacity","focusable","fontFamily","fontSize","fontSizeAdjust","fontStretch","fontStyle","fontVariant","fontWeight","format","from","fx","fy","g1","g2","glyphName","glyphOrientationHorizontal","glyphOrientationVertical","glyphRef","gradientTransform","gradientUnits","hanging","horizAdvX","horizOriginX","href","ideographic","imageRendering","in2","in","intercept","k1","k2","k3","k4","k","kernelMatrix","kernelUnitLength","kerning","keyPoints","keySplines","keyTimes","lengthAdjust","letterSpacing","lightingColor","limitingConeAngle","local","markerEnd","markerHeight","markerMid","markerStart","markerUnits","markerWidth","mask","maskContentUnits","maskUnits","mathematical","mode","numOctaves","offset","opacity","operator","order","orient","orientation","origin","overflow","overlinePosition","overlineThickness","paintOrder","panose1","pathLength","patternContentUnits","patternTransform","patternUnits","pointerEvents","pointsAtX","pointsAtY","pointsAtZ","preserveAlpha","preserveAspectRatio","primitiveUnits","r","radius","refX","refY","renderingIntent","repeatCount","repeatDur","requiredExtensions","requiredFeatures","restart","result","rotate","rx","ry","seed","shapeRendering","slope","spacing","specularConstant","specularExponent","speed","spreadMethod","startOffset","stdDeviation","stemh","stemv","stitchTiles","stopColor","stopOpacity","strikethroughPosition","strikethroughThickness","string","stroke","strokeDasharray","strokeDashoffset","strokeLinecap","strokeLinejoin","strokeMiterlimit","strokeOpacity","strokeWidth","surfaceScale","systemLanguage","tableValues","targetX","targetY","textAnchor","textDecoration","textLength","textRendering","to","transform","u1","u2","underlinePosition","underlineThickness","unicode","unicodeBidi","unicodeRange","unitsPerEm","vAlphabetic","values","vectorEffect","version","vertAdvY","vertOriginX","vertOriginY","vHanging","vIdeographic","viewTarget","visibility","vMathematical","widths","wordSpacing","writingMode","x1","x2","x","xChannelSelector","xHeight","xlinkActuate","xlinkArcrole","xlinkHref","xlinkRole","xlinkShow","xlinkTitle","xlinkType","xmlBase","xmlLang","xmlns","xmlnsXlink","xmlSpace","y1","y2","y","yChannelSelector","z","zoomAndPan","ref","key","angle"],h1=["points","pathLength"],$h={svg:YT,polygon:h1,polyline:h1},jg=["dangerouslySetInnerHTML","onCopy","onCopyCapture","onCut","onCutCapture","onPaste","onPasteCapture","onCompositionEnd","onCompositionEndCapture","onCompositionStart","onCompositionStartCapture","onCompositionUpdate","onCompositionUpdateCapture","onFocus","onFocusCapture","onBlur","onBlurCapture","onChange","onChangeCapture","onBeforeInput","onBeforeInputCapture","onInput","onInputCapture","onReset","onResetCapture","onSubmit","onSubmitCapture","onInvalid","onInvalidCapture","onLoad","onLoadCapture","onError","onErrorCapture","onKeyDown","onKeyDownCapture","onKeyPress","onKeyPressCapture","onKeyUp","onKeyUpCapture","onAbort","onAbortCapture","onCanPlay","onCanPlayCapture","onCanPlayThrough","onCanPlayThroughCapture","onDurationChange","onDurationChangeCapture","onEmptied","onEmptiedCapture","onEncrypted","onEncryptedCapture","onEnded","onEndedCapture","onLoadedData","onLoadedDataCapture","onLoadedMetadata","onLoadedMetadataCapture","onLoadStart","onLoadStartCapture","onPause","onPauseCapture","onPlay","onPlayCapture","onPlaying","onPlayingCapture","onProgress","onProgressCapture","onRateChange","onRateChangeCapture","onSeeked","onSeekedCapture","onSeeking","onSeekingCapture","onStalled","onStalledCapture","onSuspend","onSuspendCapture","onTimeUpdate","onTimeUpdateCapture","onVolumeChange","onVolumeChangeCapture","onWaiting","onWaitingCapture","onAuxClick","onAuxClickCapture","onClick","onClickCapture","onContextMenu","onContextMenuCapture","onDoubleClick","onDoubleClickCapture","onDrag","onDragCapture","onDragEnd","onDragEndCapture","onDragEnter","onDragEnterCapture","onDragExit","onDragExitCapture","onDragLeave","onDragLeaveCapture","onDragOver","onDragOverCapture","onDragStart","onDragStartCapture","onDrop","onDropCapture","onMouseDown","onMouseDownCapture","onMouseEnter","onMouseLeave","onMouseMove","onMouseMoveCapture","onMouseOut","onMouseOutCapture","onMouseOver","onMouseOverCapture","onMouseUp","onMouseUpCapture","onSelect","onSelectCapture","onTouchCancel","onTouchCancelCapture","onTouchEnd","onTouchEndCapture","onTouchMove","onTouchMoveCapture","onTouchStart","onTouchStartCapture","onPointerDown","onPointerDownCapture","onPointerMove","onPointerMoveCapture","onPointerUp","onPointerUpCapture","onPointerCancel","onPointerCancelCapture","onPointerEnter","onPointerEnterCapture","onPointerLeave","onPointerLeaveCapture","onPointerOver","onPointerOverCapture","onPointerOut","onPointerOutCapture","onGotPointerCapture","onGotPointerCaptureCapture","onLostPointerCapture","onLostPointerCaptureCapture","onScroll","onScrollCapture","onWheel","onWheelCapture","onAnimationStart","onAnimationStartCapture","onAnimationEnd","onAnimationEndCapture","onAnimationIteration","onAnimationIterationCapture","onTransitionEnd","onTransitionEndCapture"],GT=(e,t)=>{if(!e||typeof e=="function"||typeof e=="boolean")return null;var n=e;if(S.isValidElement(e)&&(n=e.props),typeof n!="object"&&typeof n!="function")return null;var a={};return Object.keys(n).forEach(o=>{jg.includes(o)&&(a[o]=s=>n[o](n,s))}),a},VT=(e,t,n)=>a=>(e(t,n,a),null),Pu=(e,t,n)=>{if(e===null||typeof e!="object"&&typeof e!="function")return null;var a=null;return Object.keys(e).forEach(o=>{var s=e[o];jg.includes(o)&&typeof s=="function"&&(a||(a={}),a[o]=VT(s,t,n))}),a},p1=e=>typeof e=="string"?e:e?e.displayName||e.name||"Component":"",m1=null,Ih=null,CS=e=>{if(e===m1&&Array.isArray(Ih))return Ih;var t=[];return S.Children.forEach(e,n=>{ct(n)||($T.isFragment(n)?t=t.concat(CS(n.props.children)):t.push(n))}),Ih=t,m1=e,t};function wg(e,t){var n=[],a=[];return Array.isArray(t)?a=t.map(o=>p1(o)):a=[p1(t)],CS(e).forEach(o=>{var s=Qa(o,"type.displayName")||Qa(o,"type.name");a.indexOf(s)!==-1&&n.push(o)}),n}var XT=(e,t,n,a)=>{var o,s=(o=a&&($h==null?void 0:$h[a]))!==null&&o!==void 0?o:[];return t.startsWith("data-")||typeof e!="function"&&(a&&s.includes(t)||KT.includes(t))||n&&jg.includes(t)},Xe=(e,t,n)=>{if(!e||typeof e=="function"||typeof e=="boolean")return null;var a=e;if(S.isValidElement(e)&&(a=e.props),typeof a!="object"&&typeof a!="function")return null;var o={};return Object.keys(a).forEach(s=>{var d;XT((d=a)===null||d===void 0?void 0:d[s],s,t,n)&&(o[s]=a[s])}),o},WT=["children","width","height","viewBox","className","style","title","desc"];function xm(){return xm=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},xm.apply(null,arguments)}function ZT(e,t){if(e==null)return{};var n,a,o=FT(e,t);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function FT(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var Sg=S.forwardRef((e,t)=>{var{children:n,width:a,height:o,viewBox:s,className:d,style:f,title:p,desc:h}=e,m=ZT(e,WT),v=s||{width:a,height:o,x:0,y:0},x=Ke("recharts-surface",d);return S.createElement("svg",xm({},Xe(m,!0,"svg"),{className:x,width:a,height:o,style:f,viewBox:"".concat(v.x," ").concat(v.y," ").concat(v.width," ").concat(v.height),ref:t}),S.createElement("title",null,p),S.createElement("desc",null,h),n)}),QT=["children","className"];function bm(){return bm=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},bm.apply(null,arguments)}function JT(e,t){if(e==null)return{};var n,a,o=eM(e,t);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function eM(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var tr=S.forwardRef((e,t)=>{var{children:n,className:a}=e,o=JT(e,QT),s=Ke("recharts-layer",a);return S.createElement("g",bm({className:s},Xe(o,!0),{ref:t}),n)}),TS=S.createContext(null),tM=()=>S.useContext(TS);function Ye(e){return function(){return e}}const MS=Math.cos,Wc=Math.sin,Yn=Math.sqrt,Zc=Math.PI,Ru=2*Zc,jm=Math.PI,wm=2*jm,Ua=1e-6,nM=wm-Ua;function _S(e){this._+=e[0];for(let t=1,n=e.length;t<n;++t)this._+=arguments[t]+e[t]}function rM(e){let t=Math.floor(e);if(!(t>=0))throw new Error(`invalid digits: ${e}`);if(t>15)return _S;const n=10**t;return function(a){this._+=a[0];for(let o=1,s=a.length;o<s;++o)this._+=Math.round(arguments[o]*n)/n+a[o]}}class aM{constructor(t){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=t==null?_S:rM(t)}moveTo(t,n){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(t,n){this._append`L${this._x1=+t},${this._y1=+n}`}quadraticCurveTo(t,n,a,o){this._append`Q${+t},${+n},${this._x1=+a},${this._y1=+o}`}bezierCurveTo(t,n,a,o,s,d){this._append`C${+t},${+n},${+a},${+o},${this._x1=+s},${this._y1=+d}`}arcTo(t,n,a,o,s){if(t=+t,n=+n,a=+a,o=+o,s=+s,s<0)throw new Error(`negative radius: ${s}`);let d=this._x1,f=this._y1,p=a-t,h=o-n,m=d-t,v=f-n,x=m*m+v*v;if(this._x1===null)this._append`M${this._x1=t},${this._y1=n}`;else if(x>Ua)if(!(Math.abs(v*p-h*m)>Ua)||!s)this._append`L${this._x1=t},${this._y1=n}`;else{let b=a-d,w=o-f,j=p*p+h*h,A=b*b+w*w,k=Math.sqrt(j),N=Math.sqrt(x),C=s*Math.tan((jm-Math.acos((j+x-A)/(2*k*N)))/2),D=C/N,M=C/k;Math.abs(D-1)>Ua&&this._append`L${t+D*m},${n+D*v}`,this._append`A${s},${s},0,0,${+(v*b>m*w)},${this._x1=t+M*p},${this._y1=n+M*h}`}}arc(t,n,a,o,s,d){if(t=+t,n=+n,a=+a,d=!!d,a<0)throw new Error(`negative radius: ${a}`);let f=a*Math.cos(o),p=a*Math.sin(o),h=t+f,m=n+p,v=1^d,x=d?o-s:s-o;this._x1===null?this._append`M${h},${m}`:(Math.abs(this._x1-h)>Ua||Math.abs(this._y1-m)>Ua)&&this._append`L${h},${m}`,a&&(x<0&&(x=x%wm+wm),x>nM?this._append`A${a},${a},0,1,${v},${t-f},${n-p}A${a},${a},0,1,${v},${this._x1=h},${this._y1=m}`:x>Ua&&this._append`A${a},${a},0,${+(x>=jm)},${v},${this._x1=t+a*Math.cos(s)},${this._y1=n+a*Math.sin(s)}`)}rect(t,n,a,o){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}h${a=+a}v${+o}h${-a}Z`}toString(){return this._}}function Ag(e){let t=3;return e.digits=function(n){if(!arguments.length)return t;if(n==null)t=null;else{const a=Math.floor(n);if(!(a>=0))throw new RangeError(`invalid digits: ${n}`);t=a}return e},()=>new aM(t)}function Og(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function DS(e){this._context=e}DS.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:this._context.lineTo(e,t);break}}};function zu(e){return new DS(e)}function PS(e){return e[0]}function RS(e){return e[1]}function zS(e,t){var n=Ye(!0),a=null,o=zu,s=null,d=Ag(f);e=typeof e=="function"?e:e===void 0?PS:Ye(e),t=typeof t=="function"?t:t===void 0?RS:Ye(t);function f(p){var h,m=(p=Og(p)).length,v,x=!1,b;for(a==null&&(s=o(b=d())),h=0;h<=m;++h)!(h<m&&n(v=p[h],h,p))===x&&((x=!x)?s.lineStart():s.lineEnd()),x&&s.point(+e(v,h,p),+t(v,h,p));if(b)return s=null,b+""||null}return f.x=function(p){return arguments.length?(e=typeof p=="function"?p:Ye(+p),f):e},f.y=function(p){return arguments.length?(t=typeof p=="function"?p:Ye(+p),f):t},f.defined=function(p){return arguments.length?(n=typeof p=="function"?p:Ye(!!p),f):n},f.curve=function(p){return arguments.length?(o=p,a!=null&&(s=o(a)),f):o},f.context=function(p){return arguments.length?(p==null?a=s=null:s=o(a=p),f):a},f}function Tc(e,t,n){var a=null,o=Ye(!0),s=null,d=zu,f=null,p=Ag(h);e=typeof e=="function"?e:e===void 0?PS:Ye(+e),t=typeof t=="function"?t:Ye(t===void 0?0:+t),n=typeof n=="function"?n:n===void 0?RS:Ye(+n);function h(v){var x,b,w,j=(v=Og(v)).length,A,k=!1,N,C=new Array(j),D=new Array(j);for(s==null&&(f=d(N=p())),x=0;x<=j;++x){if(!(x<j&&o(A=v[x],x,v))===k)if(k=!k)b=x,f.areaStart(),f.lineStart();else{for(f.lineEnd(),f.lineStart(),w=x-1;w>=b;--w)f.point(C[w],D[w]);f.lineEnd(),f.areaEnd()}k&&(C[x]=+e(A,x,v),D[x]=+t(A,x,v),f.point(a?+a(A,x,v):C[x],n?+n(A,x,v):D[x]))}if(N)return f=null,N+""||null}function m(){return zS().defined(o).curve(d).context(s)}return h.x=function(v){return arguments.length?(e=typeof v=="function"?v:Ye(+v),a=null,h):e},h.x0=function(v){return arguments.length?(e=typeof v=="function"?v:Ye(+v),h):e},h.x1=function(v){return arguments.length?(a=v==null?null:typeof v=="function"?v:Ye(+v),h):a},h.y=function(v){return arguments.length?(t=typeof v=="function"?v:Ye(+v),n=null,h):t},h.y0=function(v){return arguments.length?(t=typeof v=="function"?v:Ye(+v),h):t},h.y1=function(v){return arguments.length?(n=v==null?null:typeof v=="function"?v:Ye(+v),h):n},h.lineX0=h.lineY0=function(){return m().x(e).y(t)},h.lineY1=function(){return m().x(e).y(n)},h.lineX1=function(){return m().x(a).y(t)},h.defined=function(v){return arguments.length?(o=typeof v=="function"?v:Ye(!!v),h):o},h.curve=function(v){return arguments.length?(d=v,s!=null&&(f=d(s)),h):d},h.context=function(v){return arguments.length?(v==null?s=f=null:f=d(s=v),h):s},h}class BS{constructor(t,n){this._context=t,this._x=n}areaStart(){this._line=0}areaEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line}point(t,n){switch(t=+t,n=+n,this._point){case 0:{this._point=1,this._line?this._context.lineTo(t,n):this._context.moveTo(t,n);break}case 1:this._point=2;default:{this._x?this._context.bezierCurveTo(this._x0=(this._x0+t)/2,this._y0,this._x0,n,t,n):this._context.bezierCurveTo(this._x0,this._y0=(this._y0+n)/2,t,this._y0,t,n);break}}this._x0=t,this._y0=n}}function iM(e){return new BS(e,!0)}function oM(e){return new BS(e,!1)}const kg={draw(e,t){const n=Yn(t/Zc);e.moveTo(n,0),e.arc(0,0,n,0,Ru)}},lM={draw(e,t){const n=Yn(t/5)/2;e.moveTo(-3*n,-n),e.lineTo(-n,-n),e.lineTo(-n,-3*n),e.lineTo(n,-3*n),e.lineTo(n,-n),e.lineTo(3*n,-n),e.lineTo(3*n,n),e.lineTo(n,n),e.lineTo(n,3*n),e.lineTo(-n,3*n),e.lineTo(-n,n),e.lineTo(-3*n,n),e.closePath()}},LS=Yn(1/3),sM=LS*2,cM={draw(e,t){const n=Yn(t/sM),a=n*LS;e.moveTo(0,-n),e.lineTo(a,0),e.lineTo(0,n),e.lineTo(-a,0),e.closePath()}},uM={draw(e,t){const n=Yn(t),a=-n/2;e.rect(a,a,n,n)}},dM=.8908130915292852,US=Wc(Zc/10)/Wc(7*Zc/10),fM=Wc(Ru/10)*US,hM=-MS(Ru/10)*US,pM={draw(e,t){const n=Yn(t*dM),a=fM*n,o=hM*n;e.moveTo(0,-n),e.lineTo(a,o);for(let s=1;s<5;++s){const d=Ru*s/5,f=MS(d),p=Wc(d);e.lineTo(p*n,-f*n),e.lineTo(f*a-p*o,p*a+f*o)}e.closePath()}},Hh=Yn(3),mM={draw(e,t){const n=-Yn(t/(Hh*3));e.moveTo(0,n*2),e.lineTo(-Hh*n,-n),e.lineTo(Hh*n,-n),e.closePath()}},Nn=-.5,En=Yn(3)/2,Sm=1/Yn(12),gM=(Sm/2+1)*3,vM={draw(e,t){const n=Yn(t/gM),a=n/2,o=n*Sm,s=a,d=n*Sm+n,f=-s,p=d;e.moveTo(a,o),e.lineTo(s,d),e.lineTo(f,p),e.lineTo(Nn*a-En*o,En*a+Nn*o),e.lineTo(Nn*s-En*d,En*s+Nn*d),e.lineTo(Nn*f-En*p,En*f+Nn*p),e.lineTo(Nn*a+En*o,Nn*o-En*a),e.lineTo(Nn*s+En*d,Nn*d-En*s),e.lineTo(Nn*f+En*p,Nn*p-En*f),e.closePath()}};function yM(e,t){let n=null,a=Ag(o);e=typeof e=="function"?e:Ye(e||kg),t=typeof t=="function"?t:Ye(t===void 0?64:+t);function o(){let s;if(n||(n=s=a()),e.apply(this,arguments).draw(n,+t.apply(this,arguments)),s)return n=null,s+""||null}return o.type=function(s){return arguments.length?(e=typeof s=="function"?s:Ye(s),o):e},o.size=function(s){return arguments.length?(t=typeof s=="function"?s:Ye(+s),o):t},o.context=function(s){return arguments.length?(n=s??null,o):n},o}function Fc(){}function Qc(e,t,n){e._context.bezierCurveTo((2*e._x0+e._x1)/3,(2*e._y0+e._y1)/3,(e._x0+2*e._x1)/3,(e._y0+2*e._y1)/3,(e._x0+4*e._x1+t)/6,(e._y0+4*e._y1+n)/6)}function qS(e){this._context=e}qS.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:Qc(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:Qc(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function xM(e){return new qS(e)}function $S(e){this._context=e}$S.prototype={areaStart:Fc,areaEnd:Fc,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._y0=this._y1=this._y2=this._y3=this._y4=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x2,this._y2),this._context.closePath();break}case 2:{this._context.moveTo((this._x2+2*this._x3)/3,(this._y2+2*this._y3)/3),this._context.lineTo((this._x3+2*this._x2)/3,(this._y3+2*this._y2)/3),this._context.closePath();break}case 3:{this.point(this._x2,this._y2),this.point(this._x3,this._y3),this.point(this._x4,this._y4);break}}},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._x2=e,this._y2=t;break;case 1:this._point=2,this._x3=e,this._y3=t;break;case 2:this._point=3,this._x4=e,this._y4=t,this._context.moveTo((this._x0+4*this._x1+e)/6,(this._y0+4*this._y1+t)/6);break;default:Qc(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function bM(e){return new $S(e)}function IS(e){this._context=e}IS.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3;var n=(this._x0+4*this._x1+e)/6,a=(this._y0+4*this._y1+t)/6;this._line?this._context.lineTo(n,a):this._context.moveTo(n,a);break;case 3:this._point=4;default:Qc(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function jM(e){return new IS(e)}function HS(e){this._context=e}HS.prototype={areaStart:Fc,areaEnd:Fc,lineStart:function(){this._point=0},lineEnd:function(){this._point&&this._context.closePath()},point:function(e,t){e=+e,t=+t,this._point?this._context.lineTo(e,t):(this._point=1,this._context.moveTo(e,t))}};function wM(e){return new HS(e)}function g1(e){return e<0?-1:1}function v1(e,t,n){var a=e._x1-e._x0,o=t-e._x1,s=(e._y1-e._y0)/(a||o<0&&-0),d=(n-e._y1)/(o||a<0&&-0),f=(s*o+d*a)/(a+o);return(g1(s)+g1(d))*Math.min(Math.abs(s),Math.abs(d),.5*Math.abs(f))||0}function y1(e,t){var n=e._x1-e._x0;return n?(3*(e._y1-e._y0)/n-t)/2:t}function Yh(e,t,n){var a=e._x0,o=e._y0,s=e._x1,d=e._y1,f=(s-a)/3;e._context.bezierCurveTo(a+f,o+f*t,s-f,d-f*n,s,d)}function Jc(e){this._context=e}Jc.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:Yh(this,this._t0,y1(this,this._t0));break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){var n=NaN;if(e=+e,t=+t,!(e===this._x1&&t===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,Yh(this,y1(this,n=v1(this,e,t)),n);break;default:Yh(this,this._t0,n=v1(this,e,t));break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t,this._t0=n}}};function YS(e){this._context=new KS(e)}(YS.prototype=Object.create(Jc.prototype)).point=function(e,t){Jc.prototype.point.call(this,t,e)};function KS(e){this._context=e}KS.prototype={moveTo:function(e,t){this._context.moveTo(t,e)},closePath:function(){this._context.closePath()},lineTo:function(e,t){this._context.lineTo(t,e)},bezierCurveTo:function(e,t,n,a,o,s){this._context.bezierCurveTo(t,e,a,n,s,o)}};function SM(e){return new Jc(e)}function AM(e){return new YS(e)}function GS(e){this._context=e}GS.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=[],this._y=[]},lineEnd:function(){var e=this._x,t=this._y,n=e.length;if(n)if(this._line?this._context.lineTo(e[0],t[0]):this._context.moveTo(e[0],t[0]),n===2)this._context.lineTo(e[1],t[1]);else for(var a=x1(e),o=x1(t),s=0,d=1;d<n;++s,++d)this._context.bezierCurveTo(a[0][s],o[0][s],a[1][s],o[1][s],e[d],t[d]);(this._line||this._line!==0&&n===1)&&this._context.closePath(),this._line=1-this._line,this._x=this._y=null},point:function(e,t){this._x.push(+e),this._y.push(+t)}};function x1(e){var t,n=e.length-1,a,o=new Array(n),s=new Array(n),d=new Array(n);for(o[0]=0,s[0]=2,d[0]=e[0]+2*e[1],t=1;t<n-1;++t)o[t]=1,s[t]=4,d[t]=4*e[t]+2*e[t+1];for(o[n-1]=2,s[n-1]=7,d[n-1]=8*e[n-1]+e[n],t=1;t<n;++t)a=o[t]/s[t-1],s[t]-=a,d[t]-=a*d[t-1];for(o[n-1]=d[n-1]/s[n-1],t=n-2;t>=0;--t)o[t]=(d[t]-o[t+1])/s[t];for(s[n-1]=(e[n]+o[n-1])/2,t=0;t<n-1;++t)s[t]=2*e[t+1]-o[t+1];return[o,s]}function OM(e){return new GS(e)}function Bu(e,t){this._context=e,this._t=t}Bu.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=this._y=NaN,this._point=0},lineEnd:function(){0<this._t&&this._t<1&&this._point===2&&this._context.lineTo(this._x,this._y),(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line>=0&&(this._t=1-this._t,this._line=1-this._line)},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:{if(this._t<=0)this._context.lineTo(this._x,t),this._context.lineTo(e,t);else{var n=this._x*(1-this._t)+e*this._t;this._context.lineTo(n,this._y),this._context.lineTo(n,t)}break}}this._x=e,this._y=t}};function kM(e){return new Bu(e,.5)}function NM(e){return new Bu(e,0)}function EM(e){return new Bu(e,1)}function ro(e,t){if((d=e.length)>1)for(var n=1,a,o,s=e[t[0]],d,f=s.length;n<d;++n)for(o=s,s=e[t[n]],a=0;a<f;++a)s[a][1]+=s[a][0]=isNaN(o[a][1])?o[a][0]:o[a][1]}function Am(e){for(var t=e.length,n=new Array(t);--t>=0;)n[t]=t;return n}function CM(e,t){return e[t]}function TM(e){const t=[];return t.key=e,t}function MM(){var e=Ye([]),t=Am,n=ro,a=CM;function o(s){var d=Array.from(e.apply(this,arguments),TM),f,p=d.length,h=-1,m;for(const v of s)for(f=0,++h;f<p;++f)(d[f][h]=[0,+a(v,d[f].key,h,s)]).data=v;for(f=0,m=Og(t(d));f<p;++f)d[m[f]].index=f;return n(d,m),d}return o.keys=function(s){return arguments.length?(e=typeof s=="function"?s:Ye(Array.from(s)),o):e},o.value=function(s){return arguments.length?(a=typeof s=="function"?s:Ye(+s),o):a},o.order=function(s){return arguments.length?(t=s==null?Am:typeof s=="function"?s:Ye(Array.from(s)),o):t},o.offset=function(s){return arguments.length?(n=s??ro,o):n},o}function _M(e,t){if((a=e.length)>0){for(var n,a,o=0,s=e[0].length,d;o<s;++o){for(d=n=0;n<a;++n)d+=e[n][o][1]||0;if(d)for(n=0;n<a;++n)e[n][o][1]/=d}ro(e,t)}}function DM(e,t){if((o=e.length)>0){for(var n=0,a=e[t[0]],o,s=a.length;n<s;++n){for(var d=0,f=0;d<o;++d)f+=e[d][n][1]||0;a[n][1]+=a[n][0]=-f/2}ro(e,t)}}function PM(e,t){if(!(!((d=e.length)>0)||!((s=(o=e[t[0]]).length)>0))){for(var n=0,a=1,o,s,d;a<s;++a){for(var f=0,p=0,h=0;f<d;++f){for(var m=e[t[f]],v=m[a][1]||0,x=m[a-1][1]||0,b=(v-x)/2,w=0;w<f;++w){var j=e[t[w]],A=j[a][1]||0,k=j[a-1][1]||0;b+=A-k}p+=v,h+=b*v}o[a-1][1]+=o[a-1][0]=n,p&&(n-=h/p)}o[a-1][1]+=o[a-1][0]=n,ro(e,t)}}var RM=["type","size","sizeType"];function Om(){return Om=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Om.apply(null,arguments)}function b1(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function j1(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?b1(Object(n),!0).forEach(function(a){zM(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):b1(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function zM(e,t,n){return(t=BM(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function BM(e){var t=LM(e,"string");return typeof t=="symbol"?t:t+""}function LM(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function UM(e,t){if(e==null)return{};var n,a,o=qM(e,t);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function qM(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var VS={symbolCircle:kg,symbolCross:lM,symbolDiamond:cM,symbolSquare:uM,symbolStar:pM,symbolTriangle:mM,symbolWye:vM},$M=Math.PI/180,IM=e=>{var t="symbol".concat(es(e));return VS[t]||kg},HM=(e,t,n)=>{if(t==="area")return e;switch(n){case"cross":return 5*e*e/9;case"diamond":return .5*e*e/Math.sqrt(3);case"square":return e*e;case"star":{var a=18*$M;return 1.25*e*e*(Math.tan(a)-Math.tan(a*2)*Math.tan(a)**2)}case"triangle":return Math.sqrt(3)*e*e/4;case"wye":return(21-10*Math.sqrt(3))*e*e/8;default:return Math.PI*e*e/4}},YM=(e,t)=>{VS["symbol".concat(es(e))]=t},Ng=e=>{var{type:t="circle",size:n=64,sizeType:a="area"}=e,o=UM(e,RM),s=j1(j1({},o),{},{type:t,size:n,sizeType:a}),d=()=>{var v=IM(t),x=yM().type(v).size(HM(n,a,t));return x()},{className:f,cx:p,cy:h}=s,m=Xe(s,!0);return p===+p&&h===+h&&n===+n?S.createElement("path",Om({},m,{className:Ke("recharts-symbols",f),transform:"translate(".concat(p,", ").concat(h,")"),d:d()})):null};Ng.registerSymbol=YM;function km(){return km=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},km.apply(null,arguments)}function w1(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function KM(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?w1(Object(n),!0).forEach(function(a){Eg(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):w1(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function Eg(e,t,n){return(t=GM(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function GM(e){var t=VM(e,"string");return typeof t=="symbol"?t:t+""}function VM(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var qn=32;class Cg extends S.PureComponent{renderIcon(t,n){var{inactiveColor:a}=this.props,o=qn/2,s=qn/6,d=qn/3,f=t.inactive?a:t.color,p=n??t.type;if(p==="none")return null;if(p==="plainline")return S.createElement("line",{strokeWidth:4,fill:"none",stroke:f,strokeDasharray:t.payload.strokeDasharray,x1:0,y1:o,x2:qn,y2:o,className:"recharts-legend-icon"});if(p==="line")return S.createElement("path",{strokeWidth:4,fill:"none",stroke:f,d:"M0,".concat(o,"h").concat(d,`
            A`).concat(s,",").concat(s,",0,1,1,").concat(2*d,",").concat(o,`
            H`).concat(qn,"M").concat(2*d,",").concat(o,`
            A`).concat(s,",").concat(s,",0,1,1,").concat(d,",").concat(o),className:"recharts-legend-icon"});if(p==="rect")return S.createElement("path",{stroke:"none",fill:f,d:"M0,".concat(qn/8,"h").concat(qn,"v").concat(qn*3/4,"h").concat(-32,"z"),className:"recharts-legend-icon"});if(S.isValidElement(t.legendIcon)){var h=KM({},t);return delete h.legendIcon,S.cloneElement(t.legendIcon,h)}return S.createElement(Ng,{fill:f,cx:o,cy:o,size:qn,sizeType:"diameter",type:p})}renderItems(){var{payload:t,iconSize:n,layout:a,formatter:o,inactiveColor:s,iconType:d}=this.props,f={x:0,y:0,width:qn,height:qn},p={display:a==="horizontal"?"inline-block":"block",marginRight:10},h={display:"inline-block",verticalAlign:"middle",marginRight:4};return t.map((m,v)=>{var x=m.formatter||o,b=Ke({"recharts-legend-item":!0,["legend-item-".concat(v)]:!0,inactive:m.inactive});if(m.type==="none")return null;var w=m.inactive?s:m.color,j=x?x(m.value,m,v):m.value;return S.createElement("li",km({className:b,style:p,key:"legend-item-".concat(v)},Pu(this.props,m,v)),S.createElement(Sg,{width:n,height:n,viewBox:f,style:h,"aria-label":"".concat(j," legend icon")},this.renderIcon(m,d)),S.createElement("span",{className:"recharts-legend-item-text",style:{color:w}},j))})}render(){var{payload:t,layout:n,align:a}=this.props;if(!t||!t.length)return null;var o={padding:0,margin:0,textAlign:n==="horizontal"?a:"left"};return S.createElement("ul",{className:"recharts-default-legend",style:o},this.renderItems())}}Eg(Cg,"displayName","Legend");Eg(Cg,"defaultProps",{align:"center",iconSize:14,inactiveColor:"#ccc",layout:"horizontal",verticalAlign:"middle"});var Kh={},Gh={},S1;function XM(){return S1||(S1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a){const o=new Map;for(let s=0;s<n.length;s++){const d=n[s],f=a(d);o.has(f)||o.set(f,d)}return Array.from(o.values())}e.uniqBy=t}(Gh)),Gh}var Vh={},A1;function XS(){return A1||(A1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n}e.identity=t}(Vh)),Vh}var Xh={},Wh={},Zh={},O1;function WM(){return O1||(O1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Number.isSafeInteger(n)&&n>=0}e.isLength=t}(Zh)),Zh}var k1;function Tg(){return k1||(k1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=WM();function n(a){return a!=null&&typeof a!="function"&&t.isLength(a.length)}e.isArrayLike=n}(Wh)),Wh}var Fh={},N1;function ZM(){return N1||(N1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="object"&&n!==null}e.isObjectLike=t}(Fh)),Fh}var E1;function FM(){return E1||(E1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Tg(),n=ZM();function a(o){return n.isObjectLike(o)&&t.isArrayLike(o)}e.isArrayLikeObject=a}(Xh)),Xh}var Qh={},Jh={},C1;function QM(){return C1||(C1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=bg();function n(a){return function(o){return t.get(o,a)}}e.property=n}(Jh)),Jh}var ep={},tp={},np={},rp={},T1;function WS(){return T1||(T1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n!==null&&(typeof n=="object"||typeof n=="function")}e.isObject=t}(rp)),rp}var ap={},M1;function ZS(){return M1||(M1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==null||typeof n!="object"&&typeof n!="function"}e.isPrimitive=t}(ap)),ap}var ip={},_1;function Mg(){return _1||(_1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a){return n===a||Number.isNaN(n)&&Number.isNaN(a)}e.eq=t}(ip)),ip}var D1;function JM(){return D1||(D1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=_g(),n=WS(),a=ZS(),o=Mg();function s(v,x,b){return typeof b!="function"?t.isMatch(v,x):d(v,x,function w(j,A,k,N,C,D){const M=b(j,A,k,N,C,D);return M!==void 0?!!M:d(j,A,w,D)},new Map)}function d(v,x,b,w){if(x===v)return!0;switch(typeof x){case"object":return f(v,x,b,w);case"function":return Object.keys(x).length>0?d(v,{...x},b,w):o.eq(v,x);default:return n.isObject(v)?typeof x=="string"?x==="":!0:o.eq(v,x)}}function f(v,x,b,w){if(x==null)return!0;if(Array.isArray(x))return h(v,x,b,w);if(x instanceof Map)return p(v,x,b,w);if(x instanceof Set)return m(v,x,b,w);const j=Object.keys(x);if(v==null)return j.length===0;if(j.length===0)return!0;if(w&&w.has(x))return w.get(x)===v;w&&w.set(x,v);try{for(let A=0;A<j.length;A++){const k=j[A];if(!a.isPrimitive(v)&&!(k in v)||x[k]===void 0&&v[k]!==void 0||x[k]===null&&v[k]!==null||!b(v[k],x[k],k,v,x,w))return!1}return!0}finally{w&&w.delete(x)}}function p(v,x,b,w){if(x.size===0)return!0;if(!(v instanceof Map))return!1;for(const[j,A]of x.entries()){const k=v.get(j);if(b(k,A,j,v,x,w)===!1)return!1}return!0}function h(v,x,b,w){if(x.length===0)return!0;if(!Array.isArray(v))return!1;const j=new Set;for(let A=0;A<x.length;A++){const k=x[A];let N=!1;for(let C=0;C<v.length;C++){if(j.has(C))continue;const D=v[C];let M=!1;if(b(D,k,A,v,x,w)&&(M=!0),M){j.add(C),N=!0;break}}if(!N)return!1}return!0}function m(v,x,b,w){return x.size===0?!0:v instanceof Set?h([...v],[...x],b,w):!1}e.isMatchWith=s,e.isSetMatch=m}(np)),np}var P1;function _g(){return P1||(P1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=JM();function n(a,o){return t.isMatchWith(a,o,()=>{})}e.isMatch=n}(tp)),tp}var op={},lp={},sp={},R1;function FS(){return R1||(R1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Object.getOwnPropertySymbols(n).filter(a=>Object.prototype.propertyIsEnumerable.call(n,a))}e.getSymbols=t}(sp)),sp}var cp={},z1;function Dg(){return z1||(z1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==null?n===void 0?"[object Undefined]":"[object Null]":Object.prototype.toString.call(n)}e.getTag=t}(cp)),cp}var up={},B1;function Pg(){return B1||(B1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t="[object RegExp]",n="[object String]",a="[object Number]",o="[object Boolean]",s="[object Arguments]",d="[object Symbol]",f="[object Date]",p="[object Map]",h="[object Set]",m="[object Array]",v="[object Function]",x="[object ArrayBuffer]",b="[object Object]",w="[object Error]",j="[object DataView]",A="[object Uint8Array]",k="[object Uint8ClampedArray]",N="[object Uint16Array]",C="[object Uint32Array]",D="[object BigUint64Array]",M="[object Int8Array]",R="[object Int16Array]",B="[object Int32Array]",Z="[object BigInt64Array]",W="[object Float32Array]",se="[object Float64Array]";e.argumentsTag=s,e.arrayBufferTag=x,e.arrayTag=m,e.bigInt64ArrayTag=Z,e.bigUint64ArrayTag=D,e.booleanTag=o,e.dataViewTag=j,e.dateTag=f,e.errorTag=w,e.float32ArrayTag=W,e.float64ArrayTag=se,e.functionTag=v,e.int16ArrayTag=R,e.int32ArrayTag=B,e.int8ArrayTag=M,e.mapTag=p,e.numberTag=a,e.objectTag=b,e.regexpTag=t,e.setTag=h,e.stringTag=n,e.symbolTag=d,e.uint16ArrayTag=N,e.uint32ArrayTag=C,e.uint8ArrayTag=A,e.uint8ClampedArrayTag=k}(up)),up}var dp={},L1;function e_(){return L1||(L1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}e.isTypedArray=t}(dp)),dp}var U1;function QS(){return U1||(U1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=FS(),n=Dg(),a=Pg(),o=ZS(),s=e_();function d(m,v){return f(m,void 0,m,new Map,v)}function f(m,v,x,b=new Map,w=void 0){const j=w==null?void 0:w(m,v,x,b);if(j!=null)return j;if(o.isPrimitive(m))return m;if(b.has(m))return b.get(m);if(Array.isArray(m)){const A=new Array(m.length);b.set(m,A);for(let k=0;k<m.length;k++)A[k]=f(m[k],k,x,b,w);return Object.hasOwn(m,"index")&&(A.index=m.index),Object.hasOwn(m,"input")&&(A.input=m.input),A}if(m instanceof Date)return new Date(m.getTime());if(m instanceof RegExp){const A=new RegExp(m.source,m.flags);return A.lastIndex=m.lastIndex,A}if(m instanceof Map){const A=new Map;b.set(m,A);for(const[k,N]of m)A.set(k,f(N,k,x,b,w));return A}if(m instanceof Set){const A=new Set;b.set(m,A);for(const k of m)A.add(f(k,void 0,x,b,w));return A}if(typeof Buffer<"u"&&Buffer.isBuffer(m))return m.subarray();if(s.isTypedArray(m)){const A=new(Object.getPrototypeOf(m)).constructor(m.length);b.set(m,A);for(let k=0;k<m.length;k++)A[k]=f(m[k],k,x,b,w);return A}if(m instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&m instanceof SharedArrayBuffer)return m.slice(0);if(m instanceof DataView){const A=new DataView(m.buffer.slice(0),m.byteOffset,m.byteLength);return b.set(m,A),p(A,m,x,b,w),A}if(typeof File<"u"&&m instanceof File){const A=new File([m],m.name,{type:m.type});return b.set(m,A),p(A,m,x,b,w),A}if(m instanceof Blob){const A=new Blob([m],{type:m.type});return b.set(m,A),p(A,m,x,b,w),A}if(m instanceof Error){const A=new m.constructor;return b.set(m,A),A.message=m.message,A.name=m.name,A.stack=m.stack,A.cause=m.cause,p(A,m,x,b,w),A}if(typeof m=="object"&&h(m)){const A=Object.create(Object.getPrototypeOf(m));return b.set(m,A),p(A,m,x,b,w),A}return m}function p(m,v,x=m,b,w){const j=[...Object.keys(v),...t.getSymbols(v)];for(let A=0;A<j.length;A++){const k=j[A],N=Object.getOwnPropertyDescriptor(m,k);(N==null||N.writable)&&(m[k]=f(v[k],k,x,b,w))}}function h(m){switch(n.getTag(m)){case a.argumentsTag:case a.arrayTag:case a.arrayBufferTag:case a.dataViewTag:case a.booleanTag:case a.dateTag:case a.float32ArrayTag:case a.float64ArrayTag:case a.int8ArrayTag:case a.int16ArrayTag:case a.int32ArrayTag:case a.mapTag:case a.numberTag:case a.objectTag:case a.regexpTag:case a.setTag:case a.stringTag:case a.symbolTag:case a.uint8ArrayTag:case a.uint8ClampedArrayTag:case a.uint16ArrayTag:case a.uint32ArrayTag:return!0;default:return!1}}e.cloneDeepWith=d,e.cloneDeepWithImpl=f,e.copyProperties=p}(lp)),lp}var q1;function t_(){return q1||(q1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=QS();function n(a){return t.cloneDeepWithImpl(a,void 0,a,new Map,void 0)}e.cloneDeep=n}(op)),op}var $1;function n_(){return $1||($1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=_g(),n=t_();function a(o){return o=n.cloneDeep(o),s=>t.isMatch(s,o)}e.matches=a}(ep)),ep}var fp={},hp={},pp={},I1;function r_(){return I1||(I1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=QS(),n=Pg();function a(o,s){return t.cloneDeepWith(o,(d,f,p,h)=>{const m=s==null?void 0:s(d,f,p,h);if(m!=null)return m;if(typeof o=="object")switch(Object.prototype.toString.call(o)){case n.numberTag:case n.stringTag:case n.booleanTag:{const v=new o.constructor(o==null?void 0:o.valueOf());return t.copyProperties(v,o),v}case n.argumentsTag:{const v={};return t.copyProperties(v,o),v.length=o.length,v[Symbol.iterator]=o[Symbol.iterator],v}default:return}})}e.cloneDeepWith=a}(pp)),pp}var H1;function a_(){return H1||(H1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=r_();function n(a){return t.cloneDeepWith(a)}e.cloneDeep=n}(hp)),hp}var mp={},gp={},Y1;function JS(){return Y1||(Y1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=/^(?:0|[1-9]\d*)$/;function n(a,o=Number.MAX_SAFE_INTEGER){switch(typeof a){case"number":return Number.isInteger(a)&&a>=0&&a<o;case"symbol":return!1;case"string":return t.test(a)}}e.isIndex=n}(gp)),gp}var vp={},K1;function i_(){return K1||(K1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Dg();function n(a){return a!==null&&typeof a=="object"&&t.getTag(a)==="[object Arguments]"}e.isArguments=n}(vp)),vp}var G1;function o_(){return G1||(G1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=kS(),n=JS(),a=i_(),o=xg();function s(d,f){let p;if(Array.isArray(f)?p=f:typeof f=="string"&&t.isDeepKey(f)&&(d==null?void 0:d[f])==null?p=o.toPath(f):p=[f],p.length===0)return!1;let h=d;for(let m=0;m<p.length;m++){const v=p[m];if((h==null||!Object.hasOwn(h,v))&&!((Array.isArray(h)||a.isArguments(h))&&n.isIndex(v)&&v<h.length))return!1;h=h[v]}return!0}e.has=s}(mp)),mp}var V1;function l_(){return V1||(V1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=_g(),n=NS(),a=a_(),o=bg(),s=o_();function d(f,p){switch(typeof f){case"object":{Object.is(f==null?void 0:f.valueOf(),-0)&&(f="-0");break}case"number":{f=n.toKey(f);break}}return p=a.cloneDeep(p),function(h){const m=o.get(h,f);return m===void 0?s.has(h,f):p===void 0?m===void 0:t.isMatch(m,p)}}e.matchesProperty=d}(fp)),fp}var X1;function s_(){return X1||(X1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=XS(),n=QM(),a=n_(),o=l_();function s(d){if(d==null)return t.identity;switch(typeof d){case"function":return d;case"object":return Array.isArray(d)&&d.length===2?o.matchesProperty(d[0],d[1]):a.matches(d);case"string":case"symbol":case"number":return n.property(d)}}e.iteratee=s}(Qh)),Qh}var W1;function c_(){return W1||(W1=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=XM(),n=XS(),a=FM(),o=s_();function s(d,f=n.identity){return a.isArrayLikeObject(d)?t.uniqBy(Array.from(d),o.iteratee(f)):[]}e.uniqBy=s}(Kh)),Kh}var yp,Z1;function u_(){return Z1||(Z1=1,yp=c_().uniqBy),yp}var d_=u_();const F1=_r(d_);function eA(e,t,n){return t===!0?F1(e,n):typeof t=="function"?F1(e,t):e}var xp={exports:{}},bp={},jp={exports:{}},wp={};/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Q1;function f_(){if(Q1)return wp;Q1=1;var e=po();function t(v,x){return v===x&&(v!==0||1/v===1/x)||v!==v&&x!==x}var n=typeof Object.is=="function"?Object.is:t,a=e.useState,o=e.useEffect,s=e.useLayoutEffect,d=e.useDebugValue;function f(v,x){var b=x(),w=a({inst:{value:b,getSnapshot:x}}),j=w[0].inst,A=w[1];return s(function(){j.value=b,j.getSnapshot=x,p(j)&&A({inst:j})},[v,b,x]),o(function(){return p(j)&&A({inst:j}),v(function(){p(j)&&A({inst:j})})},[v]),d(b),b}function p(v){var x=v.getSnapshot;v=v.value;try{var b=x();return!n(v,b)}catch{return!0}}function h(v,x){return x()}var m=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?h:f;return wp.useSyncExternalStore=e.useSyncExternalStore!==void 0?e.useSyncExternalStore:m,wp}var J1;function h_(){return J1||(J1=1,jp.exports=f_()),jp.exports}/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var e2;function p_(){if(e2)return bp;e2=1;var e=po(),t=h_();function n(h,m){return h===m&&(h!==0||1/h===1/m)||h!==h&&m!==m}var a=typeof Object.is=="function"?Object.is:n,o=t.useSyncExternalStore,s=e.useRef,d=e.useEffect,f=e.useMemo,p=e.useDebugValue;return bp.useSyncExternalStoreWithSelector=function(h,m,v,x,b){var w=s(null);if(w.current===null){var j={hasValue:!1,value:null};w.current=j}else j=w.current;w=f(function(){function k(R){if(!N){if(N=!0,C=R,R=x(R),b!==void 0&&j.hasValue){var B=j.value;if(b(B,R))return D=B}return D=R}if(B=D,a(C,R))return B;var Z=x(R);return b!==void 0&&b(B,Z)?(C=R,B):(C=R,D=Z)}var N=!1,C,D,M=v===void 0?null:v;return[function(){return k(m())},M===null?void 0:function(){return k(M())}]},[m,v,x,b]);var A=o(h,w[0],w[1]);return d(function(){j.hasValue=!0,j.value=A},[A]),p(A),A},bp}var t2;function m_(){return t2||(t2=1,xp.exports=p_()),xp.exports}var g_=m_(),Rg=S.createContext(null),v_=e=>e,rt=()=>{var e=S.useContext(Rg);return e?e.store.dispatch:v_},Vc=()=>{},y_=()=>Vc,x_=(e,t)=>e===t;function ue(e){var t=S.useContext(Rg);return g_.useSyncExternalStoreWithSelector(t?t.subscription.addNestedSub:y_,t?t.store.getState:Vc,t?t.store.getState:Vc,t?e:Vc,x_)}function b_(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function j_(e,t=`expected an object, instead received ${typeof e}`){if(typeof e!="object")throw new TypeError(t)}function w_(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(n=>typeof n=="function")){const n=e.map(a=>typeof a=="function"?`function ${a.name||"unnamed"}()`:typeof a).join(", ");throw new TypeError(`${t}[${n}]`)}}var n2=e=>Array.isArray(e)?e:[e];function S_(e){const t=Array.isArray(e[0])?e[0]:e;return w_(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function A_(e,t){const n=[],{length:a}=e;for(let o=0;o<a;o++)n.push(e[o].apply(null,t));return n}var O_=class{constructor(e){this.value=e}deref(){return this.value}},k_=typeof WeakRef<"u"?WeakRef:O_,N_=0,r2=1;function Mc(){return{s:N_,v:void 0,o:null,p:null}}function tA(e,t={}){let n=Mc();const{resultEqualityCheck:a}=t;let o,s=0;function d(){var v;let f=n;const{length:p}=arguments;for(let x=0,b=p;x<b;x++){const w=arguments[x];if(typeof w=="function"||typeof w=="object"&&w!==null){let j=f.o;j===null&&(f.o=j=new WeakMap);const A=j.get(w);A===void 0?(f=Mc(),j.set(w,f)):f=A}else{let j=f.p;j===null&&(f.p=j=new Map);const A=j.get(w);A===void 0?(f=Mc(),j.set(w,f)):f=A}}const h=f;let m;if(f.s===r2)m=f.v;else if(m=e.apply(null,arguments),s++,a){const x=((v=o==null?void 0:o.deref)==null?void 0:v.call(o))??o;x!=null&&a(x,m)&&(m=x,s!==0&&s--),o=typeof m=="object"&&m!==null||typeof m=="function"?new k_(m):m}return h.s=r2,h.v=m,m}return d.clearCache=()=>{n=Mc(),d.resetResultsCount()},d.resultsCount=()=>s,d.resetResultsCount=()=>{s=0},d}function E_(e,...t){const n=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,a=(...o)=>{let s=0,d=0,f,p={},h=o.pop();typeof h=="object"&&(p=h,h=o.pop()),b_(h,`createSelector expects an output function after the inputs, but received: [${typeof h}]`);const m={...n,...p},{memoize:v,memoizeOptions:x=[],argsMemoize:b=tA,argsMemoizeOptions:w=[]}=m,j=n2(x),A=n2(w),k=S_(o),N=v(function(){return s++,h.apply(null,arguments)},...j),C=b(function(){d++;const M=A_(k,arguments);return f=N.apply(null,M),f},...A);return Object.assign(C,{resultFunc:h,memoizedResultFunc:N,dependencies:k,dependencyRecomputations:()=>d,resetDependencyRecomputations:()=>{d=0},lastResult:()=>f,recomputations:()=>s,resetRecomputations:()=>{s=0},memoize:v,argsMemoize:b})};return Object.assign(a,{withTypes:()=>a}),a}var K=E_(tA),C_=Object.assign((e,t=K)=>{j_(e,`createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof e}`);const n=Object.keys(e),a=n.map(s=>e[s]);return t(a,(...s)=>s.reduce((d,f,p)=>(d[n[p]]=f,d),{}))},{withTypes:()=>C_}),Sp={},Ap={},Op={},a2;function T_(){return a2||(a2=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(a){return typeof a=="symbol"?1:a===null?2:a===void 0?3:a!==a?4:0}const n=(a,o,s)=>{if(a!==o){const d=t(a),f=t(o);if(d===f&&d===0){if(a<o)return s==="desc"?1:-1;if(a>o)return s==="desc"?-1:1}return s==="desc"?f-d:d-f}return 0};e.compareValues=n}(Op)),Op}var kp={},Np={},i2;function nA(){return i2||(i2=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="symbol"||n instanceof Symbol}e.isSymbol=t}(Np)),Np}var o2;function M_(){return o2||(o2=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=nA(),n=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,a=/^\w*$/;function o(s,d){return Array.isArray(s)?!1:typeof s=="number"||typeof s=="boolean"||s==null||t.isSymbol(s)?!0:typeof s=="string"&&(a.test(s)||!n.test(s))||d!=null&&Object.hasOwn(d,s)}e.isKey=o}(kp)),kp}var l2;function __(){return l2||(l2=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=T_(),n=M_(),a=xg();function o(s,d,f,p){if(s==null)return[];f=p?void 0:f,Array.isArray(s)||(s=Object.values(s)),Array.isArray(d)||(d=d==null?[null]:[d]),d.length===0&&(d=[null]),Array.isArray(f)||(f=f==null?[]:[f]),f=f.map(b=>String(b));const h=(b,w)=>{let j=b;for(let A=0;A<w.length&&j!=null;++A)j=j[w[A]];return j},m=(b,w)=>w==null||b==null?w:typeof b=="object"&&"key"in b?Object.hasOwn(w,b.key)?w[b.key]:h(w,b.path):typeof b=="function"?b(w):Array.isArray(b)?h(w,b):typeof w=="object"?w[b]:w,v=d.map(b=>(Array.isArray(b)&&b.length===1&&(b=b[0]),b==null||typeof b=="function"||Array.isArray(b)||n.isKey(b)?b:{key:b,path:a.toPath(b)}));return s.map(b=>({original:b,criteria:v.map(w=>m(w,b))})).slice().sort((b,w)=>{for(let j=0;j<v.length;j++){const A=t.compareValues(b.criteria[j],w.criteria[j],f[j]);if(A!==0)return A}return 0}).map(b=>b.original)}e.orderBy=o}(Ap)),Ap}var Ep={},s2;function D_(){return s2||(s2=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a=1){const o=[],s=Math.floor(a),d=(f,p)=>{for(let h=0;h<f.length;h++){const m=f[h];Array.isArray(m)&&p<s?d(m,p+1):o.push(m)}};return d(n,0),o}e.flatten=t}(Ep)),Ep}var Cp={},c2;function rA(){return c2||(c2=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=JS(),n=Tg(),a=WS(),o=Mg();function s(d,f,p){return a.isObject(p)&&(typeof f=="number"&&n.isArrayLike(p)&&t.isIndex(f)&&f<p.length||typeof f=="string"&&f in p)?o.eq(p[f],d):!1}e.isIterateeCall=s}(Cp)),Cp}var u2;function P_(){return u2||(u2=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=__(),n=D_(),a=rA();function o(s,...d){const f=d.length;return f>1&&a.isIterateeCall(s,d[0],d[1])?d=[]:f>2&&a.isIterateeCall(d[0],d[1],d[2])&&(d=[d[0]]),t.orderBy(s,n.flatten(d),["asc"])}e.sortBy=o}(Sp)),Sp}var Tp,d2;function R_(){return d2||(d2=1,Tp=P_().sortBy),Tp}var z_=R_();const Lu=_r(z_);var aA=e=>e.legend.settings,B_=e=>e.legend.size,L_=e=>e.legend.payload,U_=K([L_,aA],(e,t)=>{var{itemSorter:n}=t,a=e.flat(1);return n?Lu(a,n):a});function q_(){return ue(U_)}var _c=1;function iA(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[],[t,n]=S.useState({height:0,left:0,top:0,width:0}),a=S.useCallback(o=>{if(o!=null){var s=o.getBoundingClientRect(),d={height:s.height,left:s.left,top:s.top,width:s.width};(Math.abs(d.height-t.height)>_c||Math.abs(d.left-t.left)>_c||Math.abs(d.top-t.top)>_c||Math.abs(d.width-t.width)>_c)&&n({height:d.height,left:d.left,top:d.top,width:d.width})}},[t.width,t.height,t.top,t.left,...e]);return[t,a]}function Ct(e){return`Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var $_=typeof Symbol=="function"&&Symbol.observable||"@@observable",f2=$_,Mp=()=>Math.random().toString(36).substring(7).split("").join("."),I_={INIT:`@@redux/INIT${Mp()}`,REPLACE:`@@redux/REPLACE${Mp()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${Mp()}`},eu=I_;function zg(e){if(typeof e!="object"||e===null)return!1;let t=e;for(;Object.getPrototypeOf(t)!==null;)t=Object.getPrototypeOf(t);return Object.getPrototypeOf(e)===t||Object.getPrototypeOf(e)===null}function oA(e,t,n){if(typeof e!="function")throw new Error(Ct(2));if(typeof t=="function"&&typeof n=="function"||typeof n=="function"&&typeof arguments[3]=="function")throw new Error(Ct(0));if(typeof t=="function"&&typeof n>"u"&&(n=t,t=void 0),typeof n<"u"){if(typeof n!="function")throw new Error(Ct(1));return n(oA)(e,t)}let a=e,o=t,s=new Map,d=s,f=0,p=!1;function h(){d===s&&(d=new Map,s.forEach((A,k)=>{d.set(k,A)}))}function m(){if(p)throw new Error(Ct(3));return o}function v(A){if(typeof A!="function")throw new Error(Ct(4));if(p)throw new Error(Ct(5));let k=!0;h();const N=f++;return d.set(N,A),function(){if(k){if(p)throw new Error(Ct(6));k=!1,h(),d.delete(N),s=null}}}function x(A){if(!zg(A))throw new Error(Ct(7));if(typeof A.type>"u")throw new Error(Ct(8));if(typeof A.type!="string")throw new Error(Ct(17));if(p)throw new Error(Ct(9));try{p=!0,o=a(o,A)}finally{p=!1}return(s=d).forEach(N=>{N()}),A}function b(A){if(typeof A!="function")throw new Error(Ct(10));a=A,x({type:eu.REPLACE})}function w(){const A=v;return{subscribe(k){if(typeof k!="object"||k===null)throw new Error(Ct(11));function N(){const D=k;D.next&&D.next(m())}return N(),{unsubscribe:A(N)}},[f2](){return this}}}return x({type:eu.INIT}),{dispatch:x,subscribe:v,getState:m,replaceReducer:b,[f2]:w}}function H_(e){Object.keys(e).forEach(t=>{const n=e[t];if(typeof n(void 0,{type:eu.INIT})>"u")throw new Error(Ct(12));if(typeof n(void 0,{type:eu.PROBE_UNKNOWN_ACTION()})>"u")throw new Error(Ct(13))})}function lA(e){const t=Object.keys(e),n={};for(let s=0;s<t.length;s++){const d=t[s];typeof e[d]=="function"&&(n[d]=e[d])}const a=Object.keys(n);let o;try{H_(n)}catch(s){o=s}return function(d={},f){if(o)throw o;let p=!1;const h={};for(let m=0;m<a.length;m++){const v=a[m],x=n[v],b=d[v],w=x(b,f);if(typeof w>"u")throw f&&f.type,new Error(Ct(14));h[v]=w,p=p||w!==b}return p=p||a.length!==Object.keys(d).length,p?h:d}}function tu(...e){return e.length===0?t=>t:e.length===1?e[0]:e.reduce((t,n)=>(...a)=>t(n(...a)))}function Y_(...e){return t=>(n,a)=>{const o=t(n,a);let s=()=>{throw new Error(Ct(15))};const d={getState:o.getState,dispatch:(p,...h)=>s(p,...h)},f=e.map(p=>p(d));return s=tu(...f)(o.dispatch),{...o,dispatch:s}}}function sA(e){return zg(e)&&"type"in e&&typeof e.type=="string"}var cA=Symbol.for("immer-nothing"),h2=Symbol.for("immer-draftable"),mn=Symbol.for("immer-state");function $n(e,...t){throw new Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`)}var ao=Object.getPrototypeOf;function Ja(e){return!!e&&!!e[mn]}function Er(e){var t;return e?uA(e)||Array.isArray(e)||!!e[h2]||!!((t=e.constructor)!=null&&t[h2])||qu(e)||$u(e):!1}var K_=Object.prototype.constructor.toString();function uA(e){if(!e||typeof e!="object")return!1;const t=ao(e);if(t===null)return!0;const n=Object.hasOwnProperty.call(t,"constructor")&&t.constructor;return n===Object?!0:typeof n=="function"&&Function.toString.call(n)===K_}function nu(e,t){Uu(e)===0?Reflect.ownKeys(e).forEach(n=>{t(n,e[n],e)}):e.forEach((n,a)=>t(a,n,e))}function Uu(e){const t=e[mn];return t?t.type_:Array.isArray(e)?1:qu(e)?2:$u(e)?3:0}function Nm(e,t){return Uu(e)===2?e.has(t):Object.prototype.hasOwnProperty.call(e,t)}function dA(e,t,n){const a=Uu(e);a===2?e.set(t,n):a===3?e.add(n):e[t]=n}function G_(e,t){return e===t?e!==0||1/e===1/t:e!==e&&t!==t}function qu(e){return e instanceof Map}function $u(e){return e instanceof Set}function qa(e){return e.copy_||e.base_}function Em(e,t){if(qu(e))return new Map(e);if($u(e))return new Set(e);if(Array.isArray(e))return Array.prototype.slice.call(e);const n=uA(e);if(t===!0||t==="class_only"&&!n){const a=Object.getOwnPropertyDescriptors(e);delete a[mn];let o=Reflect.ownKeys(a);for(let s=0;s<o.length;s++){const d=o[s],f=a[d];f.writable===!1&&(f.writable=!0,f.configurable=!0),(f.get||f.set)&&(a[d]={configurable:!0,writable:!0,enumerable:f.enumerable,value:e[d]})}return Object.create(ao(e),a)}else{const a=ao(e);if(a!==null&&n)return{...e};const o=Object.create(a);return Object.assign(o,e)}}function Bg(e,t=!1){return Iu(e)||Ja(e)||!Er(e)||(Uu(e)>1&&(e.set=e.add=e.clear=e.delete=V_),Object.freeze(e),t&&Object.entries(e).forEach(([n,a])=>Bg(a,!0))),e}function V_(){$n(2)}function Iu(e){return Object.isFrozen(e)}var X_={};function ei(e){const t=X_[e];return t||$n(0,e),t}var Ul;function fA(){return Ul}function W_(e,t){return{drafts_:[],parent_:e,immer_:t,canAutoFreeze_:!0,unfinalizedDrafts_:0}}function p2(e,t){t&&(ei("Patches"),e.patches_=[],e.inversePatches_=[],e.patchListener_=t)}function Cm(e){Tm(e),e.drafts_.forEach(Z_),e.drafts_=null}function Tm(e){e===Ul&&(Ul=e.parent_)}function m2(e){return Ul=W_(Ul,e)}function Z_(e){const t=e[mn];t.type_===0||t.type_===1?t.revoke_():t.revoked_=!0}function g2(e,t){t.unfinalizedDrafts_=t.drafts_.length;const n=t.drafts_[0];return e!==void 0&&e!==n?(n[mn].modified_&&(Cm(t),$n(4)),Er(e)&&(e=ru(t,e),t.parent_||au(t,e)),t.patches_&&ei("Patches").generateReplacementPatches_(n[mn].base_,e,t.patches_,t.inversePatches_)):e=ru(t,n,[]),Cm(t),t.patches_&&t.patchListener_(t.patches_,t.inversePatches_),e!==cA?e:void 0}function ru(e,t,n){if(Iu(t))return t;const a=t[mn];if(!a)return nu(t,(o,s)=>v2(e,a,t,o,s,n)),t;if(a.scope_!==e)return t;if(!a.modified_)return au(e,a.base_,!0),a.base_;if(!a.finalized_){a.finalized_=!0,a.scope_.unfinalizedDrafts_--;const o=a.copy_;let s=o,d=!1;a.type_===3&&(s=new Set(o),o.clear(),d=!0),nu(s,(f,p)=>v2(e,a,o,f,p,n,d)),au(e,o,!1),n&&e.patches_&&ei("Patches").generatePatches_(a,n,e.patches_,e.inversePatches_)}return a.copy_}function v2(e,t,n,a,o,s,d){if(Ja(o)){const f=s&&t&&t.type_!==3&&!Nm(t.assigned_,a)?s.concat(a):void 0,p=ru(e,o,f);if(dA(n,a,p),Ja(p))e.canAutoFreeze_=!1;else return}else d&&n.add(o);if(Er(o)&&!Iu(o)){if(!e.immer_.autoFreeze_&&e.unfinalizedDrafts_<1)return;ru(e,o),(!t||!t.scope_.parent_)&&typeof a!="symbol"&&Object.prototype.propertyIsEnumerable.call(n,a)&&au(e,o)}}function au(e,t,n=!1){!e.parent_&&e.immer_.autoFreeze_&&e.canAutoFreeze_&&Bg(t,n)}function F_(e,t){const n=Array.isArray(e),a={type_:n?1:0,scope_:t?t.scope_:fA(),modified_:!1,finalized_:!1,assigned_:{},parent_:t,base_:e,draft_:null,copy_:null,revoke_:null,isManual_:!1};let o=a,s=Lg;n&&(o=[a],s=ql);const{revoke:d,proxy:f}=Proxy.revocable(o,s);return a.draft_=f,a.revoke_=d,f}var Lg={get(e,t){if(t===mn)return e;const n=qa(e);if(!Nm(n,t))return Q_(e,n,t);const a=n[t];return e.finalized_||!Er(a)?a:a===_p(e.base_,t)?(Dp(e),e.copy_[t]=_m(a,e)):a},has(e,t){return t in qa(e)},ownKeys(e){return Reflect.ownKeys(qa(e))},set(e,t,n){const a=hA(qa(e),t);if(a!=null&&a.set)return a.set.call(e.draft_,n),!0;if(!e.modified_){const o=_p(qa(e),t),s=o==null?void 0:o[mn];if(s&&s.base_===n)return e.copy_[t]=n,e.assigned_[t]=!1,!0;if(G_(n,o)&&(n!==void 0||Nm(e.base_,t)))return!0;Dp(e),Mm(e)}return e.copy_[t]===n&&(n!==void 0||t in e.copy_)||Number.isNaN(n)&&Number.isNaN(e.copy_[t])||(e.copy_[t]=n,e.assigned_[t]=!0),!0},deleteProperty(e,t){return _p(e.base_,t)!==void 0||t in e.base_?(e.assigned_[t]=!1,Dp(e),Mm(e)):delete e.assigned_[t],e.copy_&&delete e.copy_[t],!0},getOwnPropertyDescriptor(e,t){const n=qa(e),a=Reflect.getOwnPropertyDescriptor(n,t);return a&&{writable:!0,configurable:e.type_!==1||t!=="length",enumerable:a.enumerable,value:n[t]}},defineProperty(){$n(11)},getPrototypeOf(e){return ao(e.base_)},setPrototypeOf(){$n(12)}},ql={};nu(Lg,(e,t)=>{ql[e]=function(){return arguments[0]=arguments[0][0],t.apply(this,arguments)}});ql.deleteProperty=function(e,t){return ql.set.call(this,e,t,void 0)};ql.set=function(e,t,n){return Lg.set.call(this,e[0],t,n,e[0])};function _p(e,t){const n=e[mn];return(n?qa(n):e)[t]}function Q_(e,t,n){var o;const a=hA(t,n);return a?"value"in a?a.value:(o=a.get)==null?void 0:o.call(e.draft_):void 0}function hA(e,t){if(!(t in e))return;let n=ao(e);for(;n;){const a=Object.getOwnPropertyDescriptor(n,t);if(a)return a;n=ao(n)}}function Mm(e){e.modified_||(e.modified_=!0,e.parent_&&Mm(e.parent_))}function Dp(e){e.copy_||(e.copy_=Em(e.base_,e.scope_.immer_.useStrictShallowCopy_))}var J_=class{constructor(e){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.produce=(t,n,a)=>{if(typeof t=="function"&&typeof n!="function"){const s=n;n=t;const d=this;return function(p=s,...h){return d.produce(p,m=>n.call(this,m,...h))}}typeof n!="function"&&$n(6),a!==void 0&&typeof a!="function"&&$n(7);let o;if(Er(t)){const s=m2(this),d=_m(t,void 0);let f=!0;try{o=n(d),f=!1}finally{f?Cm(s):Tm(s)}return p2(s,a),g2(o,s)}else if(!t||typeof t!="object"){if(o=n(t),o===void 0&&(o=t),o===cA&&(o=void 0),this.autoFreeze_&&Bg(o,!0),a){const s=[],d=[];ei("Patches").generateReplacementPatches_(t,o,s,d),a(s,d)}return o}else $n(1,t)},this.produceWithPatches=(t,n)=>{if(typeof t=="function")return(d,...f)=>this.produceWithPatches(d,p=>t(p,...f));let a,o;return[this.produce(t,n,(d,f)=>{a=d,o=f}),a,o]},typeof(e==null?void 0:e.autoFreeze)=="boolean"&&this.setAutoFreeze(e.autoFreeze),typeof(e==null?void 0:e.useStrictShallowCopy)=="boolean"&&this.setUseStrictShallowCopy(e.useStrictShallowCopy)}createDraft(e){Er(e)||$n(8),Ja(e)&&(e=Or(e));const t=m2(this),n=_m(e,void 0);return n[mn].isManual_=!0,Tm(t),n}finishDraft(e,t){const n=e&&e[mn];(!n||!n.isManual_)&&$n(9);const{scope_:a}=n;return p2(a,t),g2(void 0,a)}setAutoFreeze(e){this.autoFreeze_=e}setUseStrictShallowCopy(e){this.useStrictShallowCopy_=e}applyPatches(e,t){let n;for(n=t.length-1;n>=0;n--){const o=t[n];if(o.path.length===0&&o.op==="replace"){e=o.value;break}}n>-1&&(t=t.slice(n+1));const a=ei("Patches").applyPatches_;return Ja(e)?a(e,t):this.produce(e,o=>a(o,t))}};function _m(e,t){const n=qu(e)?ei("MapSet").proxyMap_(e,t):$u(e)?ei("MapSet").proxySet_(e,t):F_(e,t);return(t?t.scope_:fA()).drafts_.push(n),n}function Or(e){return Ja(e)||$n(10,e),pA(e)}function pA(e){if(!Er(e)||Iu(e))return e;const t=e[mn];let n;if(t){if(!t.modified_)return t.base_;t.finalized_=!0,n=Em(e,t.scope_.immer_.useStrictShallowCopy_)}else n=Em(e,!0);return nu(n,(a,o)=>{dA(n,a,pA(o))}),t&&(t.finalized_=!1),n}var gn=new J_,mA=gn.produce;gn.produceWithPatches.bind(gn);gn.setAutoFreeze.bind(gn);gn.setUseStrictShallowCopy.bind(gn);gn.applyPatches.bind(gn);gn.createDraft.bind(gn);gn.finishDraft.bind(gn);function gA(e){return({dispatch:n,getState:a})=>o=>s=>typeof s=="function"?s(n,a,e):o(s)}var e4=gA(),t4=gA,n4=typeof window<"u"&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(arguments.length!==0)return typeof arguments[0]=="object"?tu:tu.apply(null,arguments)};function _n(e,t){function n(...a){if(t){let o=t(...a);if(!o)throw new Error(fn(0));return{type:e,payload:o.payload,..."meta"in o&&{meta:o.meta},..."error"in o&&{error:o.error}}}return{type:e,payload:a[0]}}return n.toString=()=>`${e}`,n.type=e,n.match=a=>sA(a)&&a.type===e,n}var vA=class Dl extends Array{constructor(...t){super(...t),Object.setPrototypeOf(this,Dl.prototype)}static get[Symbol.species](){return Dl}concat(...t){return super.concat.apply(this,t)}prepend(...t){return t.length===1&&Array.isArray(t[0])?new Dl(...t[0].concat(this)):new Dl(...t.concat(this))}};function y2(e){return Er(e)?mA(e,()=>{}):e}function Dc(e,t,n){return e.has(t)?e.get(t):e.set(t,n(t)).get(t)}function r4(e){return typeof e=="boolean"}var a4=()=>function(t){const{thunk:n=!0,immutableCheck:a=!0,serializableCheck:o=!0,actionCreatorCheck:s=!0}=t??{};let d=new vA;return n&&(r4(n)?d.push(e4):d.push(t4(n.extraArgument))),d},i4="RTK_autoBatch",x2=e=>t=>{setTimeout(t,e)},o4=(e={type:"raf"})=>t=>(...n)=>{const a=t(...n);let o=!0,s=!1,d=!1;const f=new Set,p=e.type==="tick"?queueMicrotask:e.type==="raf"?typeof window<"u"&&window.requestAnimationFrame?window.requestAnimationFrame:x2(10):e.type==="callback"?e.queueNotification:x2(e.timeout),h=()=>{d=!1,s&&(s=!1,f.forEach(m=>m()))};return Object.assign({},a,{subscribe(m){const v=()=>o&&m(),x=a.subscribe(v);return f.add(m),()=>{x(),f.delete(m)}},dispatch(m){var v;try{return o=!((v=m==null?void 0:m.meta)!=null&&v[i4]),s=!o,s&&(d||(d=!0,p(h))),a.dispatch(m)}finally{o=!0}}})},l4=e=>function(n){const{autoBatch:a=!0}=n??{};let o=new vA(e);return a&&o.push(o4(typeof a=="object"?a:void 0)),o};function s4(e){const t=a4(),{reducer:n=void 0,middleware:a,devTools:o=!0,preloadedState:s=void 0,enhancers:d=void 0}=e||{};let f;if(typeof n=="function")f=n;else if(zg(n))f=lA(n);else throw new Error(fn(1));let p;typeof a=="function"?p=a(t):p=t();let h=tu;o&&(h=n4({trace:!1,...typeof o=="object"&&o}));const m=Y_(...p),v=l4(m);let x=typeof d=="function"?d(v):v();const b=h(...x);return oA(f,s,b)}function yA(e){const t={},n=[];let a;const o={addCase(s,d){const f=typeof s=="string"?s:s.type;if(!f)throw new Error(fn(28));if(f in t)throw new Error(fn(29));return t[f]=d,o},addMatcher(s,d){return n.push({matcher:s,reducer:d}),o},addDefaultCase(s){return a=s,o}};return e(o),[t,n,a]}function c4(e){return typeof e=="function"}function u4(e,t){let[n,a,o]=yA(t),s;if(c4(e))s=()=>y2(e());else{const f=y2(e);s=()=>f}function d(f=s(),p){let h=[n[p.type],...a.filter(({matcher:m})=>m(p)).map(({reducer:m})=>m)];return h.filter(m=>!!m).length===0&&(h=[o]),h.reduce((m,v)=>{if(v)if(Ja(m)){const b=v(m,p);return b===void 0?m:b}else{if(Er(m))return mA(m,x=>v(x,p));{const x=v(m,p);if(x===void 0){if(m===null)return m;throw Error("A case reducer on a non-draftable value must not return undefined")}return x}}return m},f)}return d.getInitialState=s,d}var d4="ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW",f4=(e=21)=>{let t="",n=e;for(;n--;)t+=d4[Math.random()*64|0];return t},h4=Symbol.for("rtk-slice-createasyncthunk");function p4(e,t){return`${e}/${t}`}function m4({creators:e}={}){var n;const t=(n=e==null?void 0:e.asyncThunk)==null?void 0:n[h4];return function(o){const{name:s,reducerPath:d=s}=o;if(!s)throw new Error(fn(11));const f=(typeof o.reducers=="function"?o.reducers(v4()):o.reducers)||{},p=Object.keys(f),h={sliceCaseReducersByName:{},sliceCaseReducersByType:{},actionCreators:{},sliceMatchers:[]},m={addCase(D,M){const R=typeof D=="string"?D:D.type;if(!R)throw new Error(fn(12));if(R in h.sliceCaseReducersByType)throw new Error(fn(13));return h.sliceCaseReducersByType[R]=M,m},addMatcher(D,M){return h.sliceMatchers.push({matcher:D,reducer:M}),m},exposeAction(D,M){return h.actionCreators[D]=M,m},exposeCaseReducer(D,M){return h.sliceCaseReducersByName[D]=M,m}};p.forEach(D=>{const M=f[D],R={reducerName:D,type:p4(s,D),createNotation:typeof o.reducers=="function"};x4(M)?j4(R,M,m,t):y4(R,M,m)});function v(){const[D={},M=[],R=void 0]=typeof o.extraReducers=="function"?yA(o.extraReducers):[o.extraReducers],B={...D,...h.sliceCaseReducersByType};return u4(o.initialState,Z=>{for(let W in B)Z.addCase(W,B[W]);for(let W of h.sliceMatchers)Z.addMatcher(W.matcher,W.reducer);for(let W of M)Z.addMatcher(W.matcher,W.reducer);R&&Z.addDefaultCase(R)})}const x=D=>D,b=new Map,w=new WeakMap;let j;function A(D,M){return j||(j=v()),j(D,M)}function k(){return j||(j=v()),j.getInitialState()}function N(D,M=!1){function R(Z){let W=Z[D];return typeof W>"u"&&M&&(W=Dc(w,R,k)),W}function B(Z=x){const W=Dc(b,M,()=>new WeakMap);return Dc(W,Z,()=>{const se={};for(const[ee,te]of Object.entries(o.selectors??{}))se[ee]=g4(te,Z,()=>Dc(w,Z,k),M);return se})}return{reducerPath:D,getSelectors:B,get selectors(){return B(R)},selectSlice:R}}const C={name:s,reducer:A,actions:h.actionCreators,caseReducers:h.sliceCaseReducersByName,getInitialState:k,...N(d),injectInto(D,{reducerPath:M,...R}={}){const B=M??d;return D.inject({reducerPath:B,reducer:A},R),{...C,...N(B,!0)}}};return C}}function g4(e,t,n,a){function o(s,...d){let f=t(s);return typeof f>"u"&&a&&(f=n()),e(f,...d)}return o.unwrapped=e,o}var Pn=m4();function v4(){function e(t,n){return{_reducerDefinitionType:"asyncThunk",payloadCreator:t,...n}}return e.withTypes=()=>e,{reducer(t){return Object.assign({[t.name](...n){return t(...n)}}[t.name],{_reducerDefinitionType:"reducer"})},preparedReducer(t,n){return{_reducerDefinitionType:"reducerWithPrepare",prepare:t,reducer:n}},asyncThunk:e}}function y4({type:e,reducerName:t,createNotation:n},a,o){let s,d;if("reducer"in a){if(n&&!b4(a))throw new Error(fn(17));s=a.reducer,d=a.prepare}else s=a;o.addCase(e,s).exposeCaseReducer(t,s).exposeAction(t,d?_n(e,d):_n(e))}function x4(e){return e._reducerDefinitionType==="asyncThunk"}function b4(e){return e._reducerDefinitionType==="reducerWithPrepare"}function j4({type:e,reducerName:t},n,a,o){if(!o)throw new Error(fn(18));const{payloadCreator:s,fulfilled:d,pending:f,rejected:p,settled:h,options:m}=n,v=o(e,s,m);a.exposeAction(t,v),d&&a.addCase(v.fulfilled,d),f&&a.addCase(v.pending,f),p&&a.addCase(v.rejected,p),h&&a.addMatcher(v.settled,h),a.exposeCaseReducer(t,{fulfilled:d||Pc,pending:f||Pc,rejected:p||Pc,settled:h||Pc})}function Pc(){}var w4="task",xA="listener",bA="completed",Ug="cancelled",S4=`task-${Ug}`,A4=`task-${bA}`,Dm=`${xA}-${Ug}`,O4=`${xA}-${bA}`,Hu=class{constructor(e){Ah(this,"name","TaskAbortError");Ah(this,"message");this.code=e,this.message=`${w4} ${Ug} (reason: ${e})`}},qg=(e,t)=>{if(typeof e!="function")throw new TypeError(fn(32))},iu=()=>{},jA=(e,t=iu)=>(e.catch(t),e),wA=(e,t)=>(e.addEventListener("abort",t,{once:!0}),()=>e.removeEventListener("abort",t)),Va=(e,t)=>{const n=e.signal;n.aborted||("reason"in n||Object.defineProperty(n,"reason",{enumerable:!0,value:t,configurable:!0,writable:!0}),e.abort(t))},Xa=e=>{if(e.aborted){const{reason:t}=e;throw new Hu(t)}};function SA(e,t){let n=iu;return new Promise((a,o)=>{const s=()=>o(new Hu(e.reason));if(e.aborted){s();return}n=wA(e,s),t.finally(()=>n()).then(a,o)}).finally(()=>{n=iu})}var k4=async(e,t)=>{try{return await Promise.resolve(),{status:"ok",value:await e()}}catch(n){return{status:n instanceof Hu?"cancelled":"rejected",error:n}}finally{t==null||t()}},ou=e=>t=>jA(SA(e,t).then(n=>(Xa(e),n))),AA=e=>{const t=ou(e);return n=>t(new Promise(a=>setTimeout(a,n)))},{assign:to}=Object,b2={},Yu="listenerMiddleware",N4=(e,t)=>{const n=a=>wA(e,()=>Va(a,e.reason));return(a,o)=>{qg(a);const s=new AbortController;n(s);const d=k4(async()=>{Xa(e),Xa(s.signal);const f=await a({pause:ou(s.signal),delay:AA(s.signal),signal:s.signal});return Xa(s.signal),f},()=>Va(s,A4));return o!=null&&o.autoJoin&&t.push(d.catch(iu)),{result:ou(e)(d),cancel(){Va(s,S4)}}}},E4=(e,t)=>{const n=async(a,o)=>{Xa(t);let s=()=>{};const f=[new Promise((p,h)=>{let m=e({predicate:a,effect:(v,x)=>{x.unsubscribe(),p([v,x.getState(),x.getOriginalState()])}});s=()=>{m(),h()}})];o!=null&&f.push(new Promise(p=>setTimeout(p,o,null)));try{const p=await SA(t,Promise.race(f));return Xa(t),p}finally{s()}};return(a,o)=>jA(n(a,o))},OA=e=>{let{type:t,actionCreator:n,matcher:a,predicate:o,effect:s}=e;if(t)o=_n(t).match;else if(n)t=n.type,o=n.match;else if(a)o=a;else if(!o)throw new Error(fn(21));return qg(s),{predicate:o,type:t,effect:s}},kA=to(e=>{const{type:t,predicate:n,effect:a}=OA(e);return{id:f4(),effect:a,type:t,predicate:n,pending:new Set,unsubscribe:()=>{throw new Error(fn(22))}}},{withTypes:()=>kA}),j2=(e,t)=>{const{type:n,effect:a,predicate:o}=OA(t);return Array.from(e.values()).find(s=>(typeof n=="string"?s.type===n:s.predicate===o)&&s.effect===a)},Pm=e=>{e.pending.forEach(t=>{Va(t,Dm)})},C4=e=>()=>{e.forEach(Pm),e.clear()},w2=(e,t,n)=>{try{e(t,n)}catch(a){setTimeout(()=>{throw a},0)}},NA=to(_n(`${Yu}/add`),{withTypes:()=>NA}),T4=_n(`${Yu}/removeAll`),EA=to(_n(`${Yu}/remove`),{withTypes:()=>EA}),M4=(...e)=>{console.error(`${Yu}/error`,...e)},ts=(e={})=>{const t=new Map,{extra:n,onError:a=M4}=e;qg(a);const o=m=>(m.unsubscribe=()=>t.delete(m.id),t.set(m.id,m),v=>{m.unsubscribe(),v!=null&&v.cancelActive&&Pm(m)}),s=m=>{const v=j2(t,m)??kA(m);return o(v)};to(s,{withTypes:()=>s});const d=m=>{const v=j2(t,m);return v&&(v.unsubscribe(),m.cancelActive&&Pm(v)),!!v};to(d,{withTypes:()=>d});const f=async(m,v,x,b)=>{const w=new AbortController,j=E4(s,w.signal),A=[];try{m.pending.add(w),await Promise.resolve(m.effect(v,to({},x,{getOriginalState:b,condition:(k,N)=>j(k,N).then(Boolean),take:j,delay:AA(w.signal),pause:ou(w.signal),extra:n,signal:w.signal,fork:N4(w.signal,A),unsubscribe:m.unsubscribe,subscribe:()=>{t.set(m.id,m)},cancelActiveListeners:()=>{m.pending.forEach((k,N,C)=>{k!==w&&(Va(k,Dm),C.delete(k))})},cancel:()=>{Va(w,Dm),m.pending.delete(w)},throwIfCancelled:()=>{Xa(w.signal)}})))}catch(k){k instanceof Hu||w2(a,k,{raisedBy:"effect"})}finally{await Promise.all(A),Va(w,O4),m.pending.delete(w)}},p=C4(t);return{middleware:m=>v=>x=>{if(!sA(x))return v(x);if(NA.match(x))return s(x.payload);if(T4.match(x)){p();return}if(EA.match(x))return d(x.payload);let b=m.getState();const w=()=>{if(b===b2)throw new Error(fn(23));return b};let j;try{if(j=v(x),t.size>0){const A=m.getState(),k=Array.from(t.values());for(const N of k){let C=!1;try{C=N.predicate(x,A,b)}catch(D){C=!1,w2(a,D,{raisedBy:"predicate"})}C&&f(N,x,m,w)}}}finally{b=b2}return j},startListening:s,stopListening:d,clearListeners:p}};function fn(e){return`Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var _4={layoutType:"horizontal",width:0,height:0,margin:{top:5,right:5,bottom:5,left:5},scale:1},CA=Pn({name:"chartLayout",initialState:_4,reducers:{setLayout(e,t){e.layoutType=t.payload},setChartSize(e,t){e.width=t.payload.width,e.height=t.payload.height},setMargin(e,t){e.margin.top=t.payload.top,e.margin.right=t.payload.right,e.margin.bottom=t.payload.bottom,e.margin.left=t.payload.left},setScale(e,t){e.scale=t.payload}}}),{setMargin:D4,setLayout:P4,setChartSize:R4,setScale:z4}=CA.actions,B4=CA.reducer;function S2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function A2(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?S2(Object(n),!0).forEach(function(a){L4(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):S2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function L4(e,t,n){return(t=U4(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function U4(e){var t=q4(e,"string");return typeof t=="symbol"?t:t+""}function q4(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var lu=Math.PI/180,$4=e=>e*180/Math.PI,Mt=(e,t,n,a)=>({x:e+Math.cos(-lu*a)*n,y:t+Math.sin(-lu*a)*n}),I4=function(t,n){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{top:0,right:0,bottom:0,left:0};return Math.min(Math.abs(t-(a.left||0)-(a.right||0)),Math.abs(n-(a.top||0)-(a.bottom||0)))/2},H4=(e,t)=>{var{x:n,y:a}=e,{x:o,y:s}=t;return Math.sqrt((n-o)**2+(a-s)**2)},Y4=(e,t)=>{var{x:n,y:a}=e,{cx:o,cy:s}=t,d=H4({x:n,y:a},{x:o,y:s});if(d<=0)return{radius:d,angle:0};var f=(n-o)/d,p=Math.acos(f);return a>s&&(p=2*Math.PI-p),{radius:d,angle:$4(p),angleInRadian:p}},K4=e=>{var{startAngle:t,endAngle:n}=e,a=Math.floor(t/360),o=Math.floor(n/360),s=Math.min(a,o);return{startAngle:t-s*360,endAngle:n-s*360}},G4=(e,t)=>{var{startAngle:n,endAngle:a}=t,o=Math.floor(n/360),s=Math.floor(a/360),d=Math.min(o,s);return e+d*360},V4=(e,t)=>{var{x:n,y:a}=e,{radius:o,angle:s}=Y4({x:n,y:a},t),{innerRadius:d,outerRadius:f}=t;if(o<d||o>f||o===0)return null;var{startAngle:p,endAngle:h}=K4(t),m=s,v;if(p<=h){for(;m>h;)m-=360;for(;m<p;)m+=360;v=m>=p&&m<=h}else{for(;m>p;)m-=360;for(;m<h;)m+=360;v=m>=h&&m<=p}return v?A2(A2({},t),{},{radius:o,angle:G4(m,t)}):null};function O2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Tn(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?O2(Object(n),!0).forEach(function(a){X4(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):O2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function X4(e,t,n){return(t=W4(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function W4(e){var t=Z4(e,"string");return typeof t=="symbol"?t:t+""}function Z4(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function hn(e,t,n){return ct(e)||ct(t)?n:er(t)?Qa(e,t,n):typeof t=="function"?t(e):n}var F4=(e,t,n,a,o)=>{var s,d=-1,f=(s=t==null?void 0:t.length)!==null&&s!==void 0?s:0;if(f<=1||e==null)return 0;if(a==="angleAxis"&&o!=null&&Math.abs(Math.abs(o[1]-o[0])-360)<=1e-6)for(var p=0;p<f;p++){var h=p>0?n[p-1].coordinate:n[f-1].coordinate,m=n[p].coordinate,v=p>=f-1?n[0].coordinate:n[p+1].coordinate,x=void 0;if(Vt(m-h)!==Vt(v-m)){var b=[];if(Vt(v-m)===Vt(o[1]-o[0])){x=v;var w=m+o[1]-o[0];b[0]=Math.min(w,(w+h)/2),b[1]=Math.max(w,(w+h)/2)}else{x=h;var j=v+o[1]-o[0];b[0]=Math.min(m,(j+m)/2),b[1]=Math.max(m,(j+m)/2)}var A=[Math.min(m,(x+m)/2),Math.max(m,(x+m)/2)];if(e>A[0]&&e<=A[1]||e>=b[0]&&e<=b[1]){({index:d}=n[p]);break}}else{var k=Math.min(h,v),N=Math.max(h,v);if(e>(k+m)/2&&e<=(N+m)/2){({index:d}=n[p]);break}}}else if(t){for(var C=0;C<f;C++)if(C===0&&e<=(t[C].coordinate+t[C+1].coordinate)/2||C>0&&C<f-1&&e>(t[C].coordinate+t[C-1].coordinate)/2&&e<=(t[C].coordinate+t[C+1].coordinate)/2||C===f-1&&e>(t[C].coordinate+t[C-1].coordinate)/2){({index:d}=t[C]);break}}return d},Q4=(e,t,n)=>{if(t&&n){var{width:a,height:o}=n,{align:s,verticalAlign:d,layout:f}=t;if((f==="vertical"||f==="horizontal"&&d==="middle")&&s!=="center"&&le(e[s]))return Tn(Tn({},e),{},{[s]:e[s]+(a||0)});if((f==="horizontal"||f==="vertical"&&s==="center")&&d!=="middle"&&le(e[d]))return Tn(Tn({},e),{},{[d]:e[d]+(o||0)})}return e},ri=(e,t)=>e==="horizontal"&&t==="xAxis"||e==="vertical"&&t==="yAxis"||e==="centric"&&t==="angleAxis"||e==="radial"&&t==="radiusAxis",TA=(e,t,n,a)=>{if(a)return e.map(f=>f.coordinate);var o,s,d=e.map(f=>(f.coordinate===t&&(o=!0),f.coordinate===n&&(s=!0),f.coordinate));return o||d.push(t),s||d.push(n),d},MA=(e,t,n)=>{if(!e)return null;var{duplicateDomain:a,type:o,range:s,scale:d,realScaleType:f,isCategorical:p,categoricalDomain:h,tickCount:m,ticks:v,niceTicks:x,axisType:b}=e;if(!d)return null;var w=f==="scaleBand"&&d.bandwidth?d.bandwidth()/2:2,j=o==="category"&&d.bandwidth?d.bandwidth()/w:0;if(j=b==="angleAxis"&&s&&s.length>=2?Vt(s[0]-s[1])*2*j:j,v||x){var A=(v||x||[]).map((k,N)=>{var C=a?a.indexOf(k):k;return{coordinate:d(C)+j,value:k,offset:j,index:N}});return A.filter(k=>!pn(k.coordinate))}return p&&h?h.map((k,N)=>({coordinate:d(k)+j,value:k,index:N,offset:j})):d.ticks&&m!=null?d.ticks(m).map((k,N)=>({coordinate:d(k)+j,value:k,offset:j,index:N})):d.domain().map((k,N)=>({coordinate:d(k)+j,value:a?a[k]:k,index:N,offset:j}))},k2=1e-4,J4=e=>{var t=e.domain();if(!(!t||t.length<=2)){var n=t.length,a=e.range(),o=Math.min(a[0],a[1])-k2,s=Math.max(a[0],a[1])+k2,d=e(t[0]),f=e(t[n-1]);(d<o||d>s||f<o||f>s)&&e.domain([t[0],t[n-1]])}},eD=(e,t)=>{if(!t||t.length!==2||!le(t[0])||!le(t[1]))return e;var n=Math.min(t[0],t[1]),a=Math.max(t[0],t[1]),o=[e[0],e[1]];return(!le(e[0])||e[0]<n)&&(o[0]=n),(!le(e[1])||e[1]>a)&&(o[1]=a),o[0]>a&&(o[0]=a),o[1]<n&&(o[1]=n),o},tD=e=>{var t=e.length;if(!(t<=0))for(var n=0,a=e[0].length;n<a;++n)for(var o=0,s=0,d=0;d<t;++d){var f=pn(e[d][n][1])?e[d][n][0]:e[d][n][1];f>=0?(e[d][n][0]=o,e[d][n][1]=o+f,o=e[d][n][1]):(e[d][n][0]=s,e[d][n][1]=s+f,s=e[d][n][1])}},nD=e=>{var t=e.length;if(!(t<=0))for(var n=0,a=e[0].length;n<a;++n)for(var o=0,s=0;s<t;++s){var d=pn(e[s][n][1])?e[s][n][0]:e[s][n][1];d>=0?(e[s][n][0]=o,e[s][n][1]=o+d,o=e[s][n][1]):(e[s][n][0]=0,e[s][n][1]=0)}},rD={sign:tD,expand:_M,none:ro,silhouette:DM,wiggle:PM,positive:nD},aD=(e,t,n)=>{var a=rD[n],o=MM().keys(t).value((s,d)=>+hn(s,d,0)).order(Am).offset(a);return o(e)};function _A(e){return e==null?void 0:String(e)}var N2=e=>{var{axis:t,ticks:n,offset:a,bandSize:o,entry:s,index:d}=e;if(t.type==="category")return n[d]?n[d].coordinate+a:null;var f=hn(s,t.dataKey,t.scale.domain()[d]);return ct(f)?null:t.scale(f)-o/2+a},iD=e=>{var{numericAxis:t}=e,n=t.scale.domain();if(t.type==="number"){var a=Math.min(n[0],n[1]),o=Math.max(n[0],n[1]);return a<=0&&o>=0?0:o<0?o:a}return n[0]},oD=e=>{var t=e.flat(2).filter(le);return[Math.min(...t),Math.max(...t)]},lD=e=>[e[0]===1/0?0:e[0],e[1]===-1/0?0:e[1]],sD=(e,t,n)=>{if(e!=null)return lD(Object.keys(e).reduce((a,o)=>{var s=e[o],{stackedData:d}=s,f=d.reduce((p,h)=>{var m=oD(h.slice(t,n+1));return[Math.min(p[0],m[0]),Math.max(p[1],m[1])]},[1/0,-1/0]);return[Math.min(f[0],a[0]),Math.max(f[1],a[1])]},[1/0,-1/0]))},E2=/^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,C2=/^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,$g=(e,t,n)=>{if(e&&e.scale&&e.scale.bandwidth){var a=e.scale.bandwidth();if(!n||a>0)return a}if(e&&t&&t.length>=2){for(var o=Lu(t,m=>m.coordinate),s=1/0,d=1,f=o.length;d<f;d++){var p=o[d],h=o[d-1];s=Math.min((p.coordinate||0)-(h.coordinate||0),s)}return s===1/0?0:s}return n?void 0:0};function T2(e){var{tooltipEntrySettings:t,dataKey:n,payload:a,value:o,name:s}=e;return Tn(Tn({},t),{},{dataKey:n,payload:a,value:o,name:s})}function DA(e,t){if(e)return String(e);if(typeof t=="string")return t}function cD(e,t,n,a,o){if(n==="horizontal"||n==="vertical"){var s=e>=o.left&&e<=o.left+o.width&&t>=o.top&&t<=o.top+o.height;return s?{x:e,y:t}:null}return a?V4({x:e,y:t},a):null}var uD=(e,t,n,a)=>{var o=t.find(h=>h&&h.index===n);if(o){if(e==="horizontal")return{x:o.coordinate,y:a.y};if(e==="vertical")return{x:a.x,y:o.coordinate};if(e==="centric"){var s=o.coordinate,{radius:d}=a;return Tn(Tn(Tn({},a),Mt(a.cx,a.cy,d,s)),{},{angle:s,radius:d})}var f=o.coordinate,{angle:p}=a;return Tn(Tn(Tn({},a),Mt(a.cx,a.cy,f,p)),{},{angle:p,radius:f})}return{x:0,y:0}},dD=(e,t)=>t==="horizontal"?e.x:t==="vertical"?e.y:t==="centric"?e.angle:e.radius,Pr=e=>e.layout.width,Rr=e=>e.layout.height,fD=e=>e.layout.scale,PA=e=>e.layout.margin,Ig=K(e=>e.cartesianAxis.xAxis,e=>Object.values(e)),Hg=K(e=>e.cartesianAxis.yAxis,e=>Object.values(e)),hD="data-recharts-item-index",pD="data-recharts-item-data-key",Ku=60;function M2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function ca(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?M2(Object(n),!0).forEach(function(a){mD(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):M2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function mD(e,t,n){return(t=gD(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function gD(e){var t=vD(e,"string");return typeof t=="symbol"?t:t+""}function vD(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var yD=e=>e.brush.height,jt=K([Pr,Rr,PA,yD,Ig,Hg,aA,B_],(e,t,n,a,o,s,d,f)=>{var p=s.reduce((w,j)=>{var{orientation:A}=j;if(!j.mirror&&!j.hide){var k=typeof j.width=="number"?j.width:Ku;return ca(ca({},w),{},{[A]:w[A]+k})}return w},{left:n.left||0,right:n.right||0}),h=o.reduce((w,j)=>{var{orientation:A}=j;return!j.mirror&&!j.hide?ca(ca({},w),{},{[A]:Qa(w,"".concat(A))+j.height}):w},{top:n.top||0,bottom:n.bottom||0}),m=ca(ca({},h),p),v=m.bottom;m.bottom+=a,m=Q4(m,d,f);var x=e-m.left-m.right,b=t-m.top-m.bottom;return ca(ca({brushBottom:v},m),{},{width:Math.max(x,0),height:Math.max(b,0)})}),xD=K(jt,e=>({x:e.left,y:e.top,width:e.width,height:e.height})),RA=K(Pr,Rr,(e,t)=>({x:0,y:0,width:e,height:t})),bD=S.createContext(null),Wt=()=>S.useContext(bD)!=null,Gu=e=>e.brush,Vu=K([Gu,jt,PA],(e,t,n)=>({height:e.height,x:le(e.x)?e.x:t.left,y:le(e.y)?e.y:t.top+t.height+t.brushBottom-((n==null?void 0:n.bottom)||0),width:le(e.width)?e.width:t.width})),Yg=()=>{var e,t=Wt(),n=ue(xD),a=ue(Vu),o=(e=ue(Gu))===null||e===void 0?void 0:e.padding;return!t||!a||!o?n:{width:a.width-o.left-o.right,height:a.height-o.top-o.bottom,x:o.left,y:o.top}},jD={top:0,bottom:0,left:0,right:0,width:0,height:0,brushBottom:0},zA=()=>{var e;return(e=ue(jt))!==null&&e!==void 0?e:jD},Kg=()=>ue(Pr),Gg=()=>ue(Rr),wD={top:0,right:0,bottom:0,left:0},SD=()=>{var e;return(e=ue(t=>t.layout.margin))!==null&&e!==void 0?e:wD},Ie=e=>e.layout.layoutType,Vg=()=>ue(Ie),AD={settings:{layout:"horizontal",align:"center",verticalAlign:"middle",itemSorter:"value"},size:{width:0,height:0},payload:[]},BA=Pn({name:"legend",initialState:AD,reducers:{setLegendSize(e,t){e.size.width=t.payload.width,e.size.height=t.payload.height},setLegendSettings(e,t){e.settings.align=t.payload.align,e.settings.layout=t.payload.layout,e.settings.verticalAlign=t.payload.verticalAlign,e.settings.itemSorter=t.payload.itemSorter},addLegendPayload(e,t){e.payload.push(t.payload)},removeLegendPayload(e,t){var n=Or(e).payload.indexOf(t.payload);n>-1&&e.payload.splice(n,1)}}}),{setLegendSize:_2,setLegendSettings:OD,addLegendPayload:kD,removeLegendPayload:ND}=BA.actions,ED=BA.reducer,CD=["contextPayload"];function Rm(){return Rm=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Rm.apply(null,arguments)}function D2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function io(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?D2(Object(n),!0).forEach(function(a){Xg(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):D2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function Xg(e,t,n){return(t=TD(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function TD(e){var t=MD(e,"string");return typeof t=="symbol"?t:t+""}function MD(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function _D(e,t){if(e==null)return{};var n,a,o=DD(e,t);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function DD(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function PD(e){return e.value}function RD(e){var{contextPayload:t}=e,n=_D(e,CD),a=eA(t,e.payloadUniqBy,PD),o=io(io({},n),{},{payload:a});return S.isValidElement(e.content)?S.cloneElement(e.content,o):typeof e.content=="function"?S.createElement(e.content,o):S.createElement(Cg,o)}function zD(e,t,n,a,o,s){var{layout:d,align:f,verticalAlign:p}=t,h,m;return(!e||(e.left===void 0||e.left===null)&&(e.right===void 0||e.right===null))&&(f==="center"&&d==="vertical"?h={left:((a||0)-s.width)/2}:h=f==="right"?{right:n&&n.right||0}:{left:n&&n.left||0}),(!e||(e.top===void 0||e.top===null)&&(e.bottom===void 0||e.bottom===null))&&(p==="middle"?m={top:((o||0)-s.height)/2}:m=p==="bottom"?{bottom:n&&n.bottom||0}:{top:n&&n.top||0}),io(io({},h),m)}function BD(e){var t=rt();return S.useEffect(()=>{t(OD(e))},[t,e]),null}function LD(e){var t=rt();return S.useEffect(()=>(t(_2(e)),()=>{t(_2({width:0,height:0}))}),[t,e]),null}function UD(e){var t=q_(),n=tM(),a=SD(),{width:o,height:s,wrapperStyle:d,portal:f}=e,[p,h]=iA([t]),m=Kg(),v=Gg(),x=m-(a.left||0)-(a.right||0),b=$l.getWidthOrHeight(e.layout,s,o,x),w=f?d:io(io({position:"absolute",width:(b==null?void 0:b.width)||o||"auto",height:(b==null?void 0:b.height)||s||"auto"},zD(d,e,a,m,v,p)),d),j=f??n;if(j==null)return null;var A=S.createElement("div",{className:"recharts-legend-wrapper",style:w,ref:h},S.createElement(BD,{layout:e.layout,align:e.align,verticalAlign:e.verticalAlign,itemSorter:e.itemSorter}),S.createElement(LD,{width:p.width,height:p.height}),S.createElement(RD,Rm({},e,b,{margin:a,chartWidth:m,chartHeight:v,contextPayload:t})));return AS.createPortal(A,j)}class $l extends S.PureComponent{static getWidthOrHeight(t,n,a,o){return t==="vertical"&&le(n)?{height:n}:t==="horizontal"?{width:a||o}:null}render(){return S.createElement(UD,this.props)}}Xg($l,"displayName","Legend");Xg($l,"defaultProps",{align:"center",iconSize:14,itemSorter:"value",layout:"horizontal",verticalAlign:"bottom"});function zm(){return zm=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},zm.apply(null,arguments)}function P2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Pp(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?P2(Object(n),!0).forEach(function(a){qD(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):P2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function qD(e,t,n){return(t=$D(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function $D(e){var t=ID(e,"string");return typeof t=="symbol"?t:t+""}function ID(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function HD(e){return Array.isArray(e)&&er(e[0])&&er(e[1])?e.join(" ~ "):e}var YD=e=>{var{separator:t=" : ",contentStyle:n={},itemStyle:a={},labelStyle:o={},payload:s,formatter:d,itemSorter:f,wrapperClassName:p,labelClassName:h,label:m,labelFormatter:v,accessibilityLayer:x=!1}=e,b=()=>{if(s&&s.length){var M={padding:0,margin:0},R=(f?Lu(s,f):s).map((B,Z)=>{if(B.type==="none")return null;var W=B.formatter||d||HD,{value:se,name:ee}=B,te=se,ve=ee;if(W){var be=W(se,ee,B,Z,s);if(Array.isArray(be))[te,ve]=be;else if(be!=null)te=be;else return null}var pe=Pp({display:"block",paddingTop:4,paddingBottom:4,color:B.color||"#000"},a);return S.createElement("li",{className:"recharts-tooltip-item",key:"tooltip-item-".concat(Z),style:pe},er(ve)?S.createElement("span",{className:"recharts-tooltip-item-name"},ve):null,er(ve)?S.createElement("span",{className:"recharts-tooltip-item-separator"},t):null,S.createElement("span",{className:"recharts-tooltip-item-value"},te),S.createElement("span",{className:"recharts-tooltip-item-unit"},B.unit||""))});return S.createElement("ul",{className:"recharts-tooltip-item-list",style:M},R)}return null},w=Pp({margin:0,padding:10,backgroundColor:"#fff",border:"1px solid #ccc",whiteSpace:"nowrap"},n),j=Pp({margin:0},o),A=!ct(m),k=A?m:"",N=Ke("recharts-default-tooltip",p),C=Ke("recharts-tooltip-label",h);A&&v&&s!==void 0&&s!==null&&(k=v(m,s));var D=x?{role:"status","aria-live":"assertive"}:{};return S.createElement("div",zm({className:N,style:w},D),S.createElement("p",{className:C,style:j},S.isValidElement(k)?k:"".concat(k)),b())},Ol="recharts-tooltip-wrapper",KD={visibility:"hidden"};function GD(e){var{coordinate:t,translateX:n,translateY:a}=e;return Ke(Ol,{["".concat(Ol,"-right")]:le(n)&&t&&le(t.x)&&n>=t.x,["".concat(Ol,"-left")]:le(n)&&t&&le(t.x)&&n<t.x,["".concat(Ol,"-bottom")]:le(a)&&t&&le(t.y)&&a>=t.y,["".concat(Ol,"-top")]:le(a)&&t&&le(t.y)&&a<t.y})}function R2(e){var{allowEscapeViewBox:t,coordinate:n,key:a,offsetTopLeft:o,position:s,reverseDirection:d,tooltipDimension:f,viewBox:p,viewBoxDimension:h}=e;if(s&&le(s[a]))return s[a];var m=n[a]-f-(o>0?o:0),v=n[a]+o;if(t[a])return d[a]?m:v;var x=p[a];if(x==null)return 0;if(d[a]){var b=m,w=x;return b<w?Math.max(v,x):Math.max(m,x)}if(h==null)return 0;var j=v+f,A=x+h;return j>A?Math.max(m,x):Math.max(v,x)}function VD(e){var{translateX:t,translateY:n,useTranslate3d:a}=e;return{transform:a?"translate3d(".concat(t,"px, ").concat(n,"px, 0)"):"translate(".concat(t,"px, ").concat(n,"px)")}}function XD(e){var{allowEscapeViewBox:t,coordinate:n,offsetTopLeft:a,position:o,reverseDirection:s,tooltipBox:d,useTranslate3d:f,viewBox:p}=e,h,m,v;return d.height>0&&d.width>0&&n?(m=R2({allowEscapeViewBox:t,coordinate:n,key:"x",offsetTopLeft:a,position:o,reverseDirection:s,tooltipDimension:d.width,viewBox:p,viewBoxDimension:p.width}),v=R2({allowEscapeViewBox:t,coordinate:n,key:"y",offsetTopLeft:a,position:o,reverseDirection:s,tooltipDimension:d.height,viewBox:p,viewBoxDimension:p.height}),h=VD({translateX:m,translateY:v,useTranslate3d:f})):h=KD,{cssProperties:h,cssClasses:GD({translateX:m,translateY:v,coordinate:n})}}function z2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Rc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?z2(Object(n),!0).forEach(function(a){Bm(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):z2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function Bm(e,t,n){return(t=WD(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function WD(e){var t=ZD(e,"string");return typeof t=="symbol"?t:t+""}function ZD(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class FD extends S.PureComponent{constructor(){super(...arguments),Bm(this,"state",{dismissed:!1,dismissedAtCoordinate:{x:0,y:0}}),Bm(this,"handleKeyDown",t=>{if(t.key==="Escape"){var n,a,o,s;this.setState({dismissed:!0,dismissedAtCoordinate:{x:(n=(a=this.props.coordinate)===null||a===void 0?void 0:a.x)!==null&&n!==void 0?n:0,y:(o=(s=this.props.coordinate)===null||s===void 0?void 0:s.y)!==null&&o!==void 0?o:0}})}})}componentDidMount(){document.addEventListener("keydown",this.handleKeyDown)}componentWillUnmount(){document.removeEventListener("keydown",this.handleKeyDown)}componentDidUpdate(){var t,n;this.state.dismissed&&(((t=this.props.coordinate)===null||t===void 0?void 0:t.x)!==this.state.dismissedAtCoordinate.x||((n=this.props.coordinate)===null||n===void 0?void 0:n.y)!==this.state.dismissedAtCoordinate.y)&&(this.state.dismissed=!1)}render(){var{active:t,allowEscapeViewBox:n,animationDuration:a,animationEasing:o,children:s,coordinate:d,hasPayload:f,isAnimationActive:p,offset:h,position:m,reverseDirection:v,useTranslate3d:x,viewBox:b,wrapperStyle:w,lastBoundingBox:j,innerRef:A,hasPortalFromProps:k}=this.props,{cssClasses:N,cssProperties:C}=XD({allowEscapeViewBox:n,coordinate:d,offsetTopLeft:h,position:m,reverseDirection:v,tooltipBox:{height:j.height,width:j.width},useTranslate3d:x,viewBox:b}),D=k?{}:Rc(Rc({transition:p&&t?"transform ".concat(a,"ms ").concat(o):void 0},C),{},{pointerEvents:"none",visibility:!this.state.dismissed&&t&&f?"visible":"hidden",position:"absolute",top:0,left:0}),M=Rc(Rc({},D),{},{visibility:!this.state.dismissed&&t&&f?"visible":"hidden"},w);return S.createElement("div",{xmlns:"http://www.w3.org/1999/xhtml",tabIndex:-1,className:N,style:M,ref:A},s)}}var QD=()=>!(typeof window<"u"&&window.document&&window.document.createElement&&window.setTimeout),ns={isSsr:QD()},LA=()=>ue(e=>e.rootProps.accessibilityLayer);function vn(e){return Number.isFinite(e)}function su(e){return typeof e=="number"&&e>0&&Number.isFinite(e)}function Lm(){return Lm=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Lm.apply(null,arguments)}function B2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function L2(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?B2(Object(n),!0).forEach(function(a){JD(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):B2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function JD(e,t,n){return(t=e8(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function e8(e){var t=t8(e,"string");return typeof t=="symbol"?t:t+""}function t8(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var U2={curveBasisClosed:bM,curveBasisOpen:jM,curveBasis:xM,curveBumpX:iM,curveBumpY:oM,curveLinearClosed:wM,curveLinear:zu,curveMonotoneX:SM,curveMonotoneY:AM,curveNatural:OM,curveStep:kM,curveStepAfter:EM,curveStepBefore:NM},zc=e=>vn(e.x)&&vn(e.y),kl=e=>e.x,Nl=e=>e.y,n8=(e,t)=>{if(typeof e=="function")return e;var n="curve".concat(es(e));return(n==="curveMonotone"||n==="curveBump")&&t?U2["".concat(n).concat(t==="vertical"?"Y":"X")]:U2[n]||zu},r8=e=>{var{type:t="linear",points:n=[],baseLine:a,layout:o,connectNulls:s=!1}=e,d=n8(t,o),f=s?n.filter(zc):n,p;if(Array.isArray(a)){var h=s?a.filter(v=>zc(v)):a,m=f.map((v,x)=>L2(L2({},v),{},{base:h[x]}));return o==="vertical"?p=Tc().y(Nl).x1(kl).x0(v=>v.base.x):p=Tc().x(kl).y1(Nl).y0(v=>v.base.y),p.defined(zc).curve(d),p(m)}return o==="vertical"&&le(a)?p=Tc().y(Nl).x1(kl).x0(a):le(a)?p=Tc().x(kl).y1(Nl).y0(a):p=zS().x(kl).y(Nl),p.defined(zc).curve(d),p(f)},a8=e=>{var{className:t,points:n,path:a,pathRef:o}=e;if((!n||!n.length)&&!a)return null;var s=n&&n.length?r8(e):a;return S.createElement("path",Lm({},Xe(e,!1),GT(e),{className:Ke("recharts-curve",t),d:s===null?void 0:s,ref:o}))},i8=["x","y","top","left","width","height","className"];function Um(){return Um=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Um.apply(null,arguments)}function q2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function o8(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?q2(Object(n),!0).forEach(function(a){l8(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):q2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function l8(e,t,n){return(t=s8(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function s8(e){var t=c8(e,"string");return typeof t=="symbol"?t:t+""}function c8(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function u8(e,t){if(e==null)return{};var n,a,o=d8(e,t);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function d8(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var f8=(e,t,n,a,o,s)=>"M".concat(e,",").concat(o,"v").concat(a,"M").concat(s,",").concat(t,"h").concat(n),h8=e=>{var{x:t=0,y:n=0,top:a=0,left:o=0,width:s=0,height:d=0,className:f}=e,p=u8(e,i8),h=o8({x:t,y:n,top:a,left:o,width:s,height:d},p);return!le(t)||!le(n)||!le(s)||!le(d)||!le(a)||!le(o)?null:S.createElement("path",Um({},Xe(h,!0),{className:Ke("recharts-cross",f),d:f8(t,n,s,d,a,o)}))};function p8(e,t,n,a){var o=a/2;return{stroke:"none",fill:"#ccc",x:e==="horizontal"?t.x-o:n.left+.5,y:e==="horizontal"?n.top+.5:t.y-o,width:e==="horizontal"?a:n.width-1,height:e==="horizontal"?n.height-1:a}}function $2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function m8(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?$2(Object(n),!0).forEach(function(a){g8(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):$2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function g8(e,t,n){return(t=v8(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function v8(e){var t=y8(e,"string");return typeof t=="symbol"?t:t+""}function y8(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function ga(e,t){var n=m8({},e),a=t,o=Object.keys(t),s=o.reduce((d,f)=>(d[f]===void 0&&a[f]!==void 0&&(d[f]=a[f]),d),n);return s}var Rp={},zp={},Bp={},I2;function x8(){return I2||(I2=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){if(!n||typeof n!="object")return!1;const a=Object.getPrototypeOf(n);return a===null||a===Object.prototype||Object.getPrototypeOf(a)===null?Object.prototype.toString.call(n)==="[object Object]":!1}e.isPlainObject=t}(Bp)),Bp}var H2;function b8(){return H2||(H2=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=x8(),n=FS(),a=Dg(),o=Pg(),s=Mg();function d(h,m,v){return f(h,m,void 0,void 0,void 0,void 0,v)}function f(h,m,v,x,b,w,j){const A=j(h,m,v,x,b,w);if(A!==void 0)return A;if(typeof h==typeof m)switch(typeof h){case"bigint":case"string":case"boolean":case"symbol":case"undefined":return h===m;case"number":return h===m||Object.is(h,m);case"function":return h===m;case"object":return p(h,m,w,j)}return p(h,m,w,j)}function p(h,m,v,x){if(Object.is(h,m))return!0;let b=a.getTag(h),w=a.getTag(m);if(b===o.argumentsTag&&(b=o.objectTag),w===o.argumentsTag&&(w=o.objectTag),b!==w)return!1;switch(b){case o.stringTag:return h.toString()===m.toString();case o.numberTag:{const k=h.valueOf(),N=m.valueOf();return s.eq(k,N)}case o.booleanTag:case o.dateTag:case o.symbolTag:return Object.is(h.valueOf(),m.valueOf());case o.regexpTag:return h.source===m.source&&h.flags===m.flags;case o.functionTag:return h===m}v=v??new Map;const j=v.get(h),A=v.get(m);if(j!=null&&A!=null)return j===m;v.set(h,m),v.set(m,h);try{switch(b){case o.mapTag:{if(h.size!==m.size)return!1;for(const[k,N]of h.entries())if(!m.has(k)||!f(N,m.get(k),k,h,m,v,x))return!1;return!0}case o.setTag:{if(h.size!==m.size)return!1;const k=Array.from(h.values()),N=Array.from(m.values());for(let C=0;C<k.length;C++){const D=k[C],M=N.findIndex(R=>f(D,R,void 0,h,m,v,x));if(M===-1)return!1;N.splice(M,1)}return!0}case o.arrayTag:case o.uint8ArrayTag:case o.uint8ClampedArrayTag:case o.uint16ArrayTag:case o.uint32ArrayTag:case o.bigUint64ArrayTag:case o.int8ArrayTag:case o.int16ArrayTag:case o.int32ArrayTag:case o.bigInt64ArrayTag:case o.float32ArrayTag:case o.float64ArrayTag:{if(typeof Buffer<"u"&&Buffer.isBuffer(h)!==Buffer.isBuffer(m)||h.length!==m.length)return!1;for(let k=0;k<h.length;k++)if(!f(h[k],m[k],k,h,m,v,x))return!1;return!0}case o.arrayBufferTag:return h.byteLength!==m.byteLength?!1:p(new Uint8Array(h),new Uint8Array(m),v,x);case o.dataViewTag:return h.byteLength!==m.byteLength||h.byteOffset!==m.byteOffset?!1:p(new Uint8Array(h),new Uint8Array(m),v,x);case o.errorTag:return h.name===m.name&&h.message===m.message;case o.objectTag:{if(!(p(h.constructor,m.constructor,v,x)||t.isPlainObject(h)&&t.isPlainObject(m)))return!1;const N=[...Object.keys(h),...n.getSymbols(h)],C=[...Object.keys(m),...n.getSymbols(m)];if(N.length!==C.length)return!1;for(let D=0;D<N.length;D++){const M=N[D],R=h[M];if(!Object.hasOwn(m,M))return!1;const B=m[M];if(!f(R,B,M,h,m,v,x))return!1}return!0}default:return!1}}finally{v.delete(h),v.delete(m)}}e.isEqualWith=d}(zp)),zp}var Lp={},Y2;function j8(){return Y2||(Y2=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(){}e.noop=t}(Lp)),Lp}var K2;function w8(){return K2||(K2=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=b8(),n=j8();function a(o,s){return t.isEqualWith(o,s,n.noop)}e.isEqual=a}(Rp)),Rp}var Up,G2;function S8(){return G2||(G2=1,Up=w8().isEqual),Up}var A8=S8();const O8=_r(A8);function k8(e){var t={},n=()=>null,a=!1,o=null,s=d=>{if(!a){if(Array.isArray(d)){if(!d.length)return;var f=d,[p,...h]=f;if(typeof p=="number"){o=e.setTimeout(s.bind(null,h),p);return}s(p),o=e.setTimeout(s.bind(null,h));return}typeof d=="object"&&(t=d,n(t)),typeof d=="function"&&d()}};return{stop:()=>{a=!0},start:d=>{a=!1,o&&(o(),o=null),s(d)},subscribe:d=>(n=d,()=>{n=()=>null}),getTimeoutController:()=>e}}var cu=1e-4,UA=(e,t)=>[0,3*e,3*t-6*e,3*e-3*t+1],qA=(e,t)=>e.map((n,a)=>n*t**a).reduce((n,a)=>n+a),V2=(e,t)=>n=>{var a=UA(e,t);return qA(a,n)},N8=(e,t)=>n=>{var a=UA(e,t),o=[...a.map((s,d)=>s*d).slice(1),0];return qA(o,n)},X2=function(){for(var t,n,a,o,s=arguments.length,d=new Array(s),f=0;f<s;f++)d[f]=arguments[f];if(d.length===1)switch(d[0]){case"linear":[t,a,n,o]=[0,0,1,1];break;case"ease":[t,a,n,o]=[.25,.1,.25,1];break;case"ease-in":[t,a,n,o]=[.42,0,1,1];break;case"ease-out":[t,a,n,o]=[.42,0,.58,1];break;case"ease-in-out":[t,a,n,o]=[0,0,.58,1];break;default:{var p=d[0].split("(");p[0]==="cubic-bezier"&&p[1].split(")")[0].split(",").length===4&&([t,a,n,o]=p[1].split(")")[0].split(",").map(w=>parseFloat(w)))}}else d.length===4&&([t,a,n,o]=d);var h=V2(t,n),m=V2(a,o),v=N8(t,n),x=w=>w>1?1:w<0?0:w,b=w=>{for(var j=w>1?1:w,A=j,k=0;k<8;++k){var N=h(A)-j,C=v(A);if(Math.abs(N-j)<cu||C<cu)return m(A);A=x(A-N/C)}return m(A)};return b.isStepper=!1,b},E8=function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},{stiff:n=100,damping:a=8,dt:o=17}=t,s=(d,f,p)=>{var h=-(d-f)*n,m=p*a,v=p+(h-m)*o/1e3,x=p*o/1e3+d;return Math.abs(x-f)<cu&&Math.abs(v)<cu?[f,0]:[x,v]};return s.isStepper=!0,s.dt=o,s},C8=e=>{if(typeof e=="string")switch(e){case"ease":case"ease-in-out":case"ease-out":case"ease-in":case"linear":return X2(e);case"spring":return E8();default:if(e.split("(")[0]==="cubic-bezier")return X2(e)}return typeof e=="function"?e:null};function W2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Z2(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?W2(Object(n),!0).forEach(function(a){T8(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):W2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function T8(e,t,n){return(t=M8(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function M8(e){var t=_8(e,"string");return typeof t=="symbol"?t:t+""}function _8(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var D8=e=>e.replace(/([A-Z])/g,t=>"-".concat(t.toLowerCase())),P8=(e,t,n)=>e.map(a=>"".concat(D8(a)," ").concat(t,"ms ").concat(n)).join(","),R8=(e,t)=>[Object.keys(e),Object.keys(t)].reduce((n,a)=>n.filter(o=>a.includes(o))),Il=(e,t)=>Object.keys(t).reduce((n,a)=>Z2(Z2({},n),{},{[a]:e(a,t[a])}),{});function F2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Tt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?F2(Object(n),!0).forEach(function(a){z8(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):F2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function z8(e,t,n){return(t=B8(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function B8(e){var t=L8(e,"string");return typeof t=="symbol"?t:t+""}function L8(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var uu=(e,t,n)=>e+(t-e)*n,qm=e=>{var{from:t,to:n}=e;return t!==n},$A=(e,t,n)=>{var a=Il((o,s)=>{if(qm(s)){var[d,f]=e(s.from,s.to,s.velocity);return Tt(Tt({},s),{},{from:d,velocity:f})}return s},t);return n<1?Il((o,s)=>qm(s)?Tt(Tt({},s),{},{velocity:uu(s.velocity,a[o].velocity,n),from:uu(s.from,a[o].from,n)}):s,t):$A(e,a,n-1)};function U8(e,t,n,a,o,s){var d,f=a.reduce((x,b)=>Tt(Tt({},x),{},{[b]:{from:e[b],velocity:0,to:t[b]}}),{}),p=()=>Il((x,b)=>b.from,f),h=()=>!Object.values(f).filter(qm).length,m=null,v=x=>{d||(d=x);var b=x-d,w=b/n.dt;f=$A(n,f,w),o(Tt(Tt(Tt({},e),t),p())),d=x,h()||(m=s.setTimeout(v))};return()=>(m=s.setTimeout(v),()=>{m()})}function q8(e,t,n,a,o,s,d){var f=null,p=o.reduce((v,x)=>Tt(Tt({},v),{},{[x]:[e[x],t[x]]}),{}),h,m=v=>{h||(h=v);var x=(v-h)/a,b=Il((j,A)=>uu(...A,n(x)),p);if(s(Tt(Tt(Tt({},e),t),b)),x<1)f=d.setTimeout(m);else{var w=Il((j,A)=>uu(...A,n(1)),p);s(Tt(Tt(Tt({},e),t),w))}};return()=>(f=d.setTimeout(m),()=>{f()})}const $8=(e,t,n,a,o,s)=>{var d=R8(e,t);return n.isStepper===!0?U8(e,t,n,d,o,s):q8(e,t,n,a,d,o,s)};class I8{setTimeout(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,a=performance.now(),o=null,s=d=>{d-a>=n?t(d):typeof requestAnimationFrame=="function"&&(o=requestAnimationFrame(s))};return o=requestAnimationFrame(s),()=>{cancelAnimationFrame(o)}}}var H8=["children","begin","duration","attributeName","easing","isActive","from","to","canBegin","onAnimationEnd","shouldReAnimate","onAnimationReStart","animationManager"];function $m(){return $m=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},$m.apply(null,arguments)}function Y8(e,t){if(e==null)return{};var n,a,o=K8(e,t);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function K8(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function Q2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function ua(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Q2(Object(n),!0).forEach(function(a){Ha(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Q2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function Ha(e,t,n){return(t=G8(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function G8(e){var t=V8(e,"string");return typeof t=="symbol"?t:t+""}function V8(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function X8(){return k8(new I8)}class Wg extends S.PureComponent{constructor(t,n){super(t,n),Ha(this,"mounted",!1),Ha(this,"manager",null),Ha(this,"stopJSAnimation",null),Ha(this,"unSubscribe",null);var{isActive:a,attributeName:o,from:s,to:d,children:f,duration:p,animationManager:h}=this.props;if(this.manager=h,this.handleStyleChange=this.handleStyleChange.bind(this),this.changeStyle=this.changeStyle.bind(this),!a||p<=0){this.state={style:{}},typeof f=="function"&&(this.state={style:d});return}if(s){if(typeof f=="function"){this.state={style:s};return}this.state={style:o?{[o]:s}:s}}else this.state={style:{}}}componentDidMount(){var{isActive:t,canBegin:n}=this.props;this.mounted=!0,!(!t||!n)&&this.runAnimation(this.props)}componentDidUpdate(t){var{isActive:n,canBegin:a,attributeName:o,shouldReAnimate:s,to:d,from:f}=this.props,{style:p}=this.state;if(a){if(!n){var h={style:o?{[o]:d}:d};this.state&&p&&(o&&p[o]!==d||!o&&p!==d)&&this.setState(h);return}if(!(O8(t.to,d)&&t.canBegin&&t.isActive)){var m=!t.canBegin||!t.isActive;this.manager.stop(),this.stopJSAnimation&&this.stopJSAnimation();var v=m||s?f:t.to;if(this.state&&p){var x={style:o?{[o]:v}:v};(o&&p[o]!==v||!o&&p!==v)&&this.setState(x)}this.runAnimation(ua(ua({},this.props),{},{from:v,begin:0}))}}}componentWillUnmount(){this.mounted=!1;var{onAnimationEnd:t}=this.props;this.unSubscribe&&this.unSubscribe(),this.manager.stop(),this.stopJSAnimation&&this.stopJSAnimation(),t&&t()}handleStyleChange(t){this.changeStyle(t)}changeStyle(t){this.mounted&&this.setState({style:t})}runJSAnimation(t){var{from:n,to:a,duration:o,easing:s,begin:d,onAnimationEnd:f,onAnimationStart:p}=t,h=$8(n,a,C8(s),o,this.changeStyle,this.manager.getTimeoutController()),m=()=>{this.stopJSAnimation=h()};this.manager.start([p,d,m,o,f])}runAnimation(t){var{begin:n,duration:a,attributeName:o,to:s,easing:d,onAnimationStart:f,onAnimationEnd:p,children:h}=t;if(this.unSubscribe=this.manager.subscribe(this.handleStyleChange),typeof d=="function"||typeof h=="function"||d==="spring"){this.runJSAnimation(t);return}var m=o?{[o]:s}:s,v=P8(Object.keys(m),a,d);this.manager.start([f,n,ua(ua({},m),{},{transition:v}),a,p])}render(){var t=this.props,{children:n,begin:a,duration:o,attributeName:s,easing:d,isActive:f,from:p,to:h,canBegin:m,onAnimationEnd:v,shouldReAnimate:x,onAnimationReStart:b,animationManager:w}=t,j=Y8(t,H8),A=S.Children.count(n),k=this.state.style;if(typeof n=="function")return n(k);if(!f||A===0||o<=0)return n;var N=C=>{var{style:D={},className:M}=C.props,R=S.cloneElement(C,ua(ua({},j),{},{style:ua(ua({},D),k),className:M}));return R};return A===1?N(S.Children.only(n)):S.createElement("div",null,S.Children.map(n,C=>N(C)))}}Ha(Wg,"displayName","Animate");Ha(Wg,"defaultProps",{begin:0,duration:1e3,attributeName:"",easing:"ease",isActive:!0,canBegin:!0,onAnimationEnd:()=>{},onAnimationStart:()=>{}});var W8=S.createContext(null);function oo(e){var t,n,a=S.useContext(W8);return S.createElement(Wg,$m({},e,{animationManager:(t=(n=e.animationManager)!==null&&n!==void 0?n:a)!==null&&t!==void 0?t:X8()}))}function du(){return du=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},du.apply(null,arguments)}var J2=(e,t,n,a,o)=>{var s=Math.min(Math.abs(n)/2,Math.abs(a)/2),d=a>=0?1:-1,f=n>=0?1:-1,p=a>=0&&n>=0||a<0&&n<0?1:0,h;if(s>0&&o instanceof Array){for(var m=[0,0,0,0],v=0,x=4;v<x;v++)m[v]=o[v]>s?s:o[v];h="M".concat(e,",").concat(t+d*m[0]),m[0]>0&&(h+="A ".concat(m[0],",").concat(m[0],",0,0,").concat(p,",").concat(e+f*m[0],",").concat(t)),h+="L ".concat(e+n-f*m[1],",").concat(t),m[1]>0&&(h+="A ".concat(m[1],",").concat(m[1],",0,0,").concat(p,`,
        `).concat(e+n,",").concat(t+d*m[1])),h+="L ".concat(e+n,",").concat(t+a-d*m[2]),m[2]>0&&(h+="A ".concat(m[2],",").concat(m[2],",0,0,").concat(p,`,
        `).concat(e+n-f*m[2],",").concat(t+a)),h+="L ".concat(e+f*m[3],",").concat(t+a),m[3]>0&&(h+="A ".concat(m[3],",").concat(m[3],",0,0,").concat(p,`,
        `).concat(e,",").concat(t+a-d*m[3])),h+="Z"}else if(s>0&&o===+o&&o>0){var b=Math.min(s,o);h="M ".concat(e,",").concat(t+d*b,`
            A `).concat(b,",").concat(b,",0,0,").concat(p,",").concat(e+f*b,",").concat(t,`
            L `).concat(e+n-f*b,",").concat(t,`
            A `).concat(b,",").concat(b,",0,0,").concat(p,",").concat(e+n,",").concat(t+d*b,`
            L `).concat(e+n,",").concat(t+a-d*b,`
            A `).concat(b,",").concat(b,",0,0,").concat(p,",").concat(e+n-f*b,",").concat(t+a,`
            L `).concat(e+f*b,",").concat(t+a,`
            A `).concat(b,",").concat(b,",0,0,").concat(p,",").concat(e,",").concat(t+a-d*b," Z")}else h="M ".concat(e,",").concat(t," h ").concat(n," v ").concat(a," h ").concat(-n," Z");return h},Z8={x:0,y:0,width:0,height:0,radius:0,isAnimationActive:!1,isUpdateAnimationActive:!1,animationBegin:0,animationDuration:1500,animationEasing:"ease"},IA=e=>{var t=ga(e,Z8),n=S.useRef(null),[a,o]=S.useState(-1);S.useEffect(()=>{if(n.current&&n.current.getTotalLength)try{var k=n.current.getTotalLength();k&&o(k)}catch{}},[]);var{x:s,y:d,width:f,height:p,radius:h,className:m}=t,{animationEasing:v,animationDuration:x,animationBegin:b,isAnimationActive:w,isUpdateAnimationActive:j}=t;if(s!==+s||d!==+d||f!==+f||p!==+p||f===0||p===0)return null;var A=Ke("recharts-rectangle",m);return j?S.createElement(oo,{canBegin:a>0,from:{width:f,height:p,x:s,y:d},to:{width:f,height:p,x:s,y:d},duration:x,animationEasing:v,isActive:j},k=>{var{width:N,height:C,x:D,y:M}=k;return S.createElement(oo,{canBegin:a>0,from:"0px ".concat(a===-1?1:a,"px"),to:"".concat(a,"px 0px"),attributeName:"strokeDasharray",begin:b,duration:x,isActive:w,easing:v},S.createElement("path",du({},Xe(t,!0),{className:A,d:J2(D,M,N,C,h),ref:n})))}):S.createElement("path",du({},Xe(t,!0),{className:A,d:J2(s,d,f,p,h)}))};function HA(e){var{cx:t,cy:n,radius:a,startAngle:o,endAngle:s}=e,d=Mt(t,n,a,o),f=Mt(t,n,a,s);return{points:[d,f],cx:t,cy:n,radius:a,startAngle:o,endAngle:s}}function Im(){return Im=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Im.apply(null,arguments)}var F8=(e,t)=>{var n=Vt(t-e),a=Math.min(Math.abs(t-e),359.999);return n*a},Bc=e=>{var{cx:t,cy:n,radius:a,angle:o,sign:s,isExternal:d,cornerRadius:f,cornerIsExternal:p}=e,h=f*(d?1:-1)+a,m=Math.asin(f/h)/lu,v=p?o:o+s*m,x=Mt(t,n,h,v),b=Mt(t,n,a,v),w=p?o-s*m:o,j=Mt(t,n,h*Math.cos(m*lu),w);return{center:x,circleTangency:b,lineTangency:j,theta:m}},YA=e=>{var{cx:t,cy:n,innerRadius:a,outerRadius:o,startAngle:s,endAngle:d}=e,f=F8(s,d),p=s+f,h=Mt(t,n,o,s),m=Mt(t,n,o,p),v="M ".concat(h.x,",").concat(h.y,`
    A `).concat(o,",").concat(o,`,0,
    `).concat(+(Math.abs(f)>180),",").concat(+(s>p),`,
    `).concat(m.x,",").concat(m.y,`
  `);if(a>0){var x=Mt(t,n,a,s),b=Mt(t,n,a,p);v+="L ".concat(b.x,",").concat(b.y,`
            A `).concat(a,",").concat(a,`,0,
            `).concat(+(Math.abs(f)>180),",").concat(+(s<=p),`,
            `).concat(x.x,",").concat(x.y," Z")}else v+="L ".concat(t,",").concat(n," Z");return v},Q8=e=>{var{cx:t,cy:n,innerRadius:a,outerRadius:o,cornerRadius:s,forceCornerRadius:d,cornerIsExternal:f,startAngle:p,endAngle:h}=e,m=Vt(h-p),{circleTangency:v,lineTangency:x,theta:b}=Bc({cx:t,cy:n,radius:o,angle:p,sign:m,cornerRadius:s,cornerIsExternal:f}),{circleTangency:w,lineTangency:j,theta:A}=Bc({cx:t,cy:n,radius:o,angle:h,sign:-m,cornerRadius:s,cornerIsExternal:f}),k=f?Math.abs(p-h):Math.abs(p-h)-b-A;if(k<0)return d?"M ".concat(x.x,",").concat(x.y,`
        a`).concat(s,",").concat(s,",0,0,1,").concat(s*2,`,0
        a`).concat(s,",").concat(s,",0,0,1,").concat(-s*2,`,0
      `):YA({cx:t,cy:n,innerRadius:a,outerRadius:o,startAngle:p,endAngle:h});var N="M ".concat(x.x,",").concat(x.y,`
    A`).concat(s,",").concat(s,",0,0,").concat(+(m<0),",").concat(v.x,",").concat(v.y,`
    A`).concat(o,",").concat(o,",0,").concat(+(k>180),",").concat(+(m<0),",").concat(w.x,",").concat(w.y,`
    A`).concat(s,",").concat(s,",0,0,").concat(+(m<0),",").concat(j.x,",").concat(j.y,`
  `);if(a>0){var{circleTangency:C,lineTangency:D,theta:M}=Bc({cx:t,cy:n,radius:a,angle:p,sign:m,isExternal:!0,cornerRadius:s,cornerIsExternal:f}),{circleTangency:R,lineTangency:B,theta:Z}=Bc({cx:t,cy:n,radius:a,angle:h,sign:-m,isExternal:!0,cornerRadius:s,cornerIsExternal:f}),W=f?Math.abs(p-h):Math.abs(p-h)-M-Z;if(W<0&&s===0)return"".concat(N,"L").concat(t,",").concat(n,"Z");N+="L".concat(B.x,",").concat(B.y,`
      A`).concat(s,",").concat(s,",0,0,").concat(+(m<0),",").concat(R.x,",").concat(R.y,`
      A`).concat(a,",").concat(a,",0,").concat(+(W>180),",").concat(+(m>0),",").concat(C.x,",").concat(C.y,`
      A`).concat(s,",").concat(s,",0,0,").concat(+(m<0),",").concat(D.x,",").concat(D.y,"Z")}else N+="L".concat(t,",").concat(n,"Z");return N},J8={cx:0,cy:0,innerRadius:0,outerRadius:0,startAngle:0,endAngle:0,cornerRadius:0,forceCornerRadius:!1,cornerIsExternal:!1},KA=e=>{var t=ga(e,J8),{cx:n,cy:a,innerRadius:o,outerRadius:s,cornerRadius:d,forceCornerRadius:f,cornerIsExternal:p,startAngle:h,endAngle:m,className:v}=t;if(s<o||h===m)return null;var x=Ke("recharts-sector",v),b=s-o,w=Hn(d,b,0,!0),j;return w>0&&Math.abs(h-m)<360?j=Q8({cx:n,cy:a,innerRadius:o,outerRadius:s,cornerRadius:Math.min(w,b/2),forceCornerRadius:f,cornerIsExternal:p,startAngle:h,endAngle:m}):j=YA({cx:n,cy:a,innerRadius:o,outerRadius:s,startAngle:h,endAngle:m}),S.createElement("path",Im({},Xe(t,!0),{className:x,d:j}))};function eP(e,t,n){var a,o,s,d;if(e==="horizontal")a=t.x,s=a,o=n.top,d=n.top+n.height;else if(e==="vertical")o=t.y,d=o,a=n.left,s=n.left+n.width;else if(t.cx!=null&&t.cy!=null)if(e==="centric"){var{cx:f,cy:p,innerRadius:h,outerRadius:m,angle:v}=t,x=Mt(f,p,h,v),b=Mt(f,p,m,v);a=x.x,o=x.y,s=b.x,d=b.y}else return HA(t);return[{x:a,y:o},{x:s,y:d}]}var qp={},$p={},Ip={},ej;function tP(){return ej||(ej=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=nA();function n(a){return t.isSymbol(a)?NaN:Number(a)}e.toNumber=n}(Ip)),Ip}var tj;function nP(){return tj||(tj=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=tP();function n(a){return a?(a=t.toNumber(a),a===1/0||a===-1/0?(a<0?-1:1)*Number.MAX_VALUE:a===a?a:0):a===0?a:0}e.toFinite=n}($p)),$p}var nj;function rP(){return nj||(nj=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=rA(),n=nP();function a(o,s,d){d&&typeof d!="number"&&t.isIterateeCall(o,s,d)&&(s=d=void 0),o=n.toFinite(o),s===void 0?(s=o,o=0):s=n.toFinite(s),d=d===void 0?o<s?1:-1:n.toFinite(d);const f=Math.max(Math.ceil((s-o)/(d||1)),0),p=new Array(f);for(let h=0;h<f;h++)p[h]=o,o+=d;return p}e.range=a}(qp)),qp}var Hp,rj;function aP(){return rj||(rj=1,Hp=rP().range),Hp}var iP=aP();const GA=_r(iP);function pa(e,t){return e==null||t==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function oP(e,t){return e==null||t==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function Zg(e){let t,n,a;e.length!==2?(t=pa,n=(f,p)=>pa(e(f),p),a=(f,p)=>e(f)-p):(t=e===pa||e===oP?e:lP,n=e,a=e);function o(f,p,h=0,m=f.length){if(h<m){if(t(p,p)!==0)return m;do{const v=h+m>>>1;n(f[v],p)<0?h=v+1:m=v}while(h<m)}return h}function s(f,p,h=0,m=f.length){if(h<m){if(t(p,p)!==0)return m;do{const v=h+m>>>1;n(f[v],p)<=0?h=v+1:m=v}while(h<m)}return h}function d(f,p,h=0,m=f.length){const v=o(f,p,h,m-1);return v>h&&a(f[v-1],p)>-a(f[v],p)?v-1:v}return{left:o,center:d,right:s}}function lP(){return 0}function VA(e){return e===null?NaN:+e}function*sP(e,t){for(let n of e)n!=null&&(n=+n)>=n&&(yield n)}const cP=Zg(pa),rs=cP.right;Zg(VA).center;class aj extends Map{constructor(t,n=fP){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:n}}),t!=null)for(const[a,o]of t)this.set(a,o)}get(t){return super.get(ij(this,t))}has(t){return super.has(ij(this,t))}set(t,n){return super.set(uP(this,t),n)}delete(t){return super.delete(dP(this,t))}}function ij({_intern:e,_key:t},n){const a=t(n);return e.has(a)?e.get(a):n}function uP({_intern:e,_key:t},n){const a=t(n);return e.has(a)?e.get(a):(e.set(a,n),n)}function dP({_intern:e,_key:t},n){const a=t(n);return e.has(a)&&(n=e.get(a),e.delete(a)),n}function fP(e){return e!==null&&typeof e=="object"?e.valueOf():e}function hP(e=pa){if(e===pa)return XA;if(typeof e!="function")throw new TypeError("compare is not a function");return(t,n)=>{const a=e(t,n);return a||a===0?a:(e(n,n)===0)-(e(t,t)===0)}}function XA(e,t){return(e==null||!(e>=e))-(t==null||!(t>=t))||(e<t?-1:e>t?1:0)}const pP=Math.sqrt(50),mP=Math.sqrt(10),gP=Math.sqrt(2);function fu(e,t,n){const a=(t-e)/Math.max(0,n),o=Math.floor(Math.log10(a)),s=a/Math.pow(10,o),d=s>=pP?10:s>=mP?5:s>=gP?2:1;let f,p,h;return o<0?(h=Math.pow(10,-o)/d,f=Math.round(e*h),p=Math.round(t*h),f/h<e&&++f,p/h>t&&--p,h=-h):(h=Math.pow(10,o)*d,f=Math.round(e/h),p=Math.round(t/h),f*h<e&&++f,p*h>t&&--p),p<f&&.5<=n&&n<2?fu(e,t,n*2):[f,p,h]}function Hm(e,t,n){if(t=+t,e=+e,n=+n,!(n>0))return[];if(e===t)return[e];const a=t<e,[o,s,d]=a?fu(t,e,n):fu(e,t,n);if(!(s>=o))return[];const f=s-o+1,p=new Array(f);if(a)if(d<0)for(let h=0;h<f;++h)p[h]=(s-h)/-d;else for(let h=0;h<f;++h)p[h]=(s-h)*d;else if(d<0)for(let h=0;h<f;++h)p[h]=(o+h)/-d;else for(let h=0;h<f;++h)p[h]=(o+h)*d;return p}function Ym(e,t,n){return t=+t,e=+e,n=+n,fu(e,t,n)[2]}function Km(e,t,n){t=+t,e=+e,n=+n;const a=t<e,o=a?Ym(t,e,n):Ym(e,t,n);return(a?-1:1)*(o<0?1/-o:o)}function oj(e,t){let n;for(const a of e)a!=null&&(n<a||n===void 0&&a>=a)&&(n=a);return n}function lj(e,t){let n;for(const a of e)a!=null&&(n>a||n===void 0&&a>=a)&&(n=a);return n}function WA(e,t,n=0,a=1/0,o){if(t=Math.floor(t),n=Math.floor(Math.max(0,n)),a=Math.floor(Math.min(e.length-1,a)),!(n<=t&&t<=a))return e;for(o=o===void 0?XA:hP(o);a>n;){if(a-n>600){const p=a-n+1,h=t-n+1,m=Math.log(p),v=.5*Math.exp(2*m/3),x=.5*Math.sqrt(m*v*(p-v)/p)*(h-p/2<0?-1:1),b=Math.max(n,Math.floor(t-h*v/p+x)),w=Math.min(a,Math.floor(t+(p-h)*v/p+x));WA(e,t,b,w,o)}const s=e[t];let d=n,f=a;for(El(e,n,t),o(e[a],s)>0&&El(e,n,a);d<f;){for(El(e,d,f),++d,--f;o(e[d],s)<0;)++d;for(;o(e[f],s)>0;)--f}o(e[n],s)===0?El(e,n,f):(++f,El(e,f,a)),f<=t&&(n=f+1),t<=f&&(a=f-1)}return e}function El(e,t,n){const a=e[t];e[t]=e[n],e[n]=a}function vP(e,t,n){if(e=Float64Array.from(sP(e)),!(!(a=e.length)||isNaN(t=+t))){if(t<=0||a<2)return lj(e);if(t>=1)return oj(e);var a,o=(a-1)*t,s=Math.floor(o),d=oj(WA(e,s).subarray(0,s+1)),f=lj(e.subarray(s+1));return d+(f-d)*(o-s)}}function yP(e,t,n=VA){if(!(!(a=e.length)||isNaN(t=+t))){if(t<=0||a<2)return+n(e[0],0,e);if(t>=1)return+n(e[a-1],a-1,e);var a,o=(a-1)*t,s=Math.floor(o),d=+n(e[s],s,e),f=+n(e[s+1],s+1,e);return d+(f-d)*(o-s)}}function xP(e,t,n){e=+e,t=+t,n=(o=arguments.length)<2?(t=e,e=0,1):o<3?1:+n;for(var a=-1,o=Math.max(0,Math.ceil((t-e)/n))|0,s=new Array(o);++a<o;)s[a]=e+a*n;return s}function Rn(e,t){switch(arguments.length){case 0:break;case 1:this.range(e);break;default:this.range(t).domain(e);break}return this}function zr(e,t){switch(arguments.length){case 0:break;case 1:{typeof e=="function"?this.interpolator(e):this.range(e);break}default:{this.domain(e),typeof t=="function"?this.interpolator(t):this.range(t);break}}return this}const Gm=Symbol("implicit");function Fg(){var e=new aj,t=[],n=[],a=Gm;function o(s){let d=e.get(s);if(d===void 0){if(a!==Gm)return a;e.set(s,d=t.push(s)-1)}return n[d%n.length]}return o.domain=function(s){if(!arguments.length)return t.slice();t=[],e=new aj;for(const d of s)e.has(d)||e.set(d,t.push(d)-1);return o},o.range=function(s){return arguments.length?(n=Array.from(s),o):n.slice()},o.unknown=function(s){return arguments.length?(a=s,o):a},o.copy=function(){return Fg(t,n).unknown(a)},Rn.apply(o,arguments),o}function Qg(){var e=Fg().unknown(void 0),t=e.domain,n=e.range,a=0,o=1,s,d,f=!1,p=0,h=0,m=.5;delete e.unknown;function v(){var x=t().length,b=o<a,w=b?o:a,j=b?a:o;s=(j-w)/Math.max(1,x-p+h*2),f&&(s=Math.floor(s)),w+=(j-w-s*(x-p))*m,d=s*(1-p),f&&(w=Math.round(w),d=Math.round(d));var A=xP(x).map(function(k){return w+s*k});return n(b?A.reverse():A)}return e.domain=function(x){return arguments.length?(t(x),v()):t()},e.range=function(x){return arguments.length?([a,o]=x,a=+a,o=+o,v()):[a,o]},e.rangeRound=function(x){return[a,o]=x,a=+a,o=+o,f=!0,v()},e.bandwidth=function(){return d},e.step=function(){return s},e.round=function(x){return arguments.length?(f=!!x,v()):f},e.padding=function(x){return arguments.length?(p=Math.min(1,h=+x),v()):p},e.paddingInner=function(x){return arguments.length?(p=Math.min(1,x),v()):p},e.paddingOuter=function(x){return arguments.length?(h=+x,v()):h},e.align=function(x){return arguments.length?(m=Math.max(0,Math.min(1,x)),v()):m},e.copy=function(){return Qg(t(),[a,o]).round(f).paddingInner(p).paddingOuter(h).align(m)},Rn.apply(v(),arguments)}function ZA(e){var t=e.copy;return e.padding=e.paddingOuter,delete e.paddingInner,delete e.paddingOuter,e.copy=function(){return ZA(t())},e}function bP(){return ZA(Qg.apply(null,arguments).paddingInner(1))}function Jg(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function FA(e,t){var n=Object.create(e.prototype);for(var a in t)n[a]=t[a];return n}function as(){}var Hl=.7,hu=1/Hl,no="\\s*([+-]?\\d+)\\s*",Yl="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Qn="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",jP=/^#([0-9a-f]{3,8})$/,wP=new RegExp(`^rgb\\(${no},${no},${no}\\)$`),SP=new RegExp(`^rgb\\(${Qn},${Qn},${Qn}\\)$`),AP=new RegExp(`^rgba\\(${no},${no},${no},${Yl}\\)$`),OP=new RegExp(`^rgba\\(${Qn},${Qn},${Qn},${Yl}\\)$`),kP=new RegExp(`^hsl\\(${Yl},${Qn},${Qn}\\)$`),NP=new RegExp(`^hsla\\(${Yl},${Qn},${Qn},${Yl}\\)$`),sj={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Jg(as,Kl,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:cj,formatHex:cj,formatHex8:EP,formatHsl:CP,formatRgb:uj,toString:uj});function cj(){return this.rgb().formatHex()}function EP(){return this.rgb().formatHex8()}function CP(){return QA(this).formatHsl()}function uj(){return this.rgb().formatRgb()}function Kl(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=jP.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?dj(t):n===3?new Xt(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?Lc(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?Lc(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=wP.exec(e))?new Xt(t[1],t[2],t[3],1):(t=SP.exec(e))?new Xt(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=AP.exec(e))?Lc(t[1],t[2],t[3],t[4]):(t=OP.exec(e))?Lc(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=kP.exec(e))?pj(t[1],t[2]/100,t[3]/100,1):(t=NP.exec(e))?pj(t[1],t[2]/100,t[3]/100,t[4]):sj.hasOwnProperty(e)?dj(sj[e]):e==="transparent"?new Xt(NaN,NaN,NaN,0):null}function dj(e){return new Xt(e>>16&255,e>>8&255,e&255,1)}function Lc(e,t,n,a){return a<=0&&(e=t=n=NaN),new Xt(e,t,n,a)}function TP(e){return e instanceof as||(e=Kl(e)),e?(e=e.rgb(),new Xt(e.r,e.g,e.b,e.opacity)):new Xt}function Vm(e,t,n,a){return arguments.length===1?TP(e):new Xt(e,t,n,a??1)}function Xt(e,t,n,a){this.r=+e,this.g=+t,this.b=+n,this.opacity=+a}Jg(Xt,Vm,FA(as,{brighter(e){return e=e==null?hu:Math.pow(hu,e),new Xt(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?Hl:Math.pow(Hl,e),new Xt(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new Xt(Wa(this.r),Wa(this.g),Wa(this.b),pu(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:fj,formatHex:fj,formatHex8:MP,formatRgb:hj,toString:hj}));function fj(){return`#${Ya(this.r)}${Ya(this.g)}${Ya(this.b)}`}function MP(){return`#${Ya(this.r)}${Ya(this.g)}${Ya(this.b)}${Ya((isNaN(this.opacity)?1:this.opacity)*255)}`}function hj(){const e=pu(this.opacity);return`${e===1?"rgb(":"rgba("}${Wa(this.r)}, ${Wa(this.g)}, ${Wa(this.b)}${e===1?")":`, ${e})`}`}function pu(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function Wa(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function Ya(e){return e=Wa(e),(e<16?"0":"")+e.toString(16)}function pj(e,t,n,a){return a<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new In(e,t,n,a)}function QA(e){if(e instanceof In)return new In(e.h,e.s,e.l,e.opacity);if(e instanceof as||(e=Kl(e)),!e)return new In;if(e instanceof In)return e;e=e.rgb();var t=e.r/255,n=e.g/255,a=e.b/255,o=Math.min(t,n,a),s=Math.max(t,n,a),d=NaN,f=s-o,p=(s+o)/2;return f?(t===s?d=(n-a)/f+(n<a)*6:n===s?d=(a-t)/f+2:d=(t-n)/f+4,f/=p<.5?s+o:2-s-o,d*=60):f=p>0&&p<1?0:d,new In(d,f,p,e.opacity)}function _P(e,t,n,a){return arguments.length===1?QA(e):new In(e,t,n,a??1)}function In(e,t,n,a){this.h=+e,this.s=+t,this.l=+n,this.opacity=+a}Jg(In,_P,FA(as,{brighter(e){return e=e==null?hu:Math.pow(hu,e),new In(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Hl:Math.pow(Hl,e),new In(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,a=n+(n<.5?n:1-n)*t,o=2*n-a;return new Xt(Yp(e>=240?e-240:e+120,o,a),Yp(e,o,a),Yp(e<120?e+240:e-120,o,a),this.opacity)},clamp(){return new In(mj(this.h),Uc(this.s),Uc(this.l),pu(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){const e=pu(this.opacity);return`${e===1?"hsl(":"hsla("}${mj(this.h)}, ${Uc(this.s)*100}%, ${Uc(this.l)*100}%${e===1?")":`, ${e})`}`}}));function mj(e){return e=(e||0)%360,e<0?e+360:e}function Uc(e){return Math.max(0,Math.min(1,e||0))}function Yp(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}const e0=e=>()=>e;function DP(e,t){return function(n){return e+n*t}}function PP(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(a){return Math.pow(e+a*t,n)}}function RP(e){return(e=+e)==1?JA:function(t,n){return n-t?PP(t,n,e):e0(isNaN(t)?n:t)}}function JA(e,t){var n=t-e;return n?DP(e,n):e0(isNaN(e)?t:e)}const gj=function e(t){var n=RP(t);function a(o,s){var d=n((o=Vm(o)).r,(s=Vm(s)).r),f=n(o.g,s.g),p=n(o.b,s.b),h=JA(o.opacity,s.opacity);return function(m){return o.r=d(m),o.g=f(m),o.b=p(m),o.opacity=h(m),o+""}}return a.gamma=e,a}(1);function zP(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,a=t.slice(),o;return function(s){for(o=0;o<n;++o)a[o]=e[o]*(1-s)+t[o]*s;return a}}function BP(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function LP(e,t){var n=t?t.length:0,a=e?Math.min(n,e.length):0,o=new Array(a),s=new Array(n),d;for(d=0;d<a;++d)o[d]=vo(e[d],t[d]);for(;d<n;++d)s[d]=t[d];return function(f){for(d=0;d<a;++d)s[d]=o[d](f);return s}}function UP(e,t){var n=new Date;return e=+e,t=+t,function(a){return n.setTime(e*(1-a)+t*a),n}}function mu(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function qP(e,t){var n={},a={},o;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(o in t)o in e?n[o]=vo(e[o],t[o]):a[o]=t[o];return function(s){for(o in n)a[o]=n[o](s);return a}}var Xm=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Kp=new RegExp(Xm.source,"g");function $P(e){return function(){return e}}function IP(e){return function(t){return e(t)+""}}function HP(e,t){var n=Xm.lastIndex=Kp.lastIndex=0,a,o,s,d=-1,f=[],p=[];for(e=e+"",t=t+"";(a=Xm.exec(e))&&(o=Kp.exec(t));)(s=o.index)>n&&(s=t.slice(n,s),f[d]?f[d]+=s:f[++d]=s),(a=a[0])===(o=o[0])?f[d]?f[d]+=o:f[++d]=o:(f[++d]=null,p.push({i:d,x:mu(a,o)})),n=Kp.lastIndex;return n<t.length&&(s=t.slice(n),f[d]?f[d]+=s:f[++d]=s),f.length<2?p[0]?IP(p[0].x):$P(t):(t=p.length,function(h){for(var m=0,v;m<t;++m)f[(v=p[m]).i]=v.x(h);return f.join("")})}function vo(e,t){var n=typeof t,a;return t==null||n==="boolean"?e0(t):(n==="number"?mu:n==="string"?(a=Kl(t))?(t=a,gj):HP:t instanceof Kl?gj:t instanceof Date?UP:BP(t)?zP:Array.isArray(t)?LP:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?qP:mu)(e,t)}function t0(e,t){return e=+e,t=+t,function(n){return Math.round(e*(1-n)+t*n)}}function YP(e,t){t===void 0&&(t=e,e=vo);for(var n=0,a=t.length-1,o=t[0],s=new Array(a<0?0:a);n<a;)s[n]=e(o,o=t[++n]);return function(d){var f=Math.max(0,Math.min(a-1,Math.floor(d*=a)));return s[f](d-f)}}function KP(e){return function(){return e}}function gu(e){return+e}var vj=[0,1];function qt(e){return e}function Wm(e,t){return(t-=e=+e)?function(n){return(n-e)/t}:KP(isNaN(t)?NaN:.5)}function GP(e,t){var n;return e>t&&(n=e,e=t,t=n),function(a){return Math.max(e,Math.min(t,a))}}function VP(e,t,n){var a=e[0],o=e[1],s=t[0],d=t[1];return o<a?(a=Wm(o,a),s=n(d,s)):(a=Wm(a,o),s=n(s,d)),function(f){return s(a(f))}}function XP(e,t,n){var a=Math.min(e.length,t.length)-1,o=new Array(a),s=new Array(a),d=-1;for(e[a]<e[0]&&(e=e.slice().reverse(),t=t.slice().reverse());++d<a;)o[d]=Wm(e[d],e[d+1]),s[d]=n(t[d],t[d+1]);return function(f){var p=rs(e,f,1,a)-1;return s[p](o[p](f))}}function is(e,t){return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown())}function Xu(){var e=vj,t=vj,n=vo,a,o,s,d=qt,f,p,h;function m(){var x=Math.min(e.length,t.length);return d!==qt&&(d=GP(e[0],e[x-1])),f=x>2?XP:VP,p=h=null,v}function v(x){return x==null||isNaN(x=+x)?s:(p||(p=f(e.map(a),t,n)))(a(d(x)))}return v.invert=function(x){return d(o((h||(h=f(t,e.map(a),mu)))(x)))},v.domain=function(x){return arguments.length?(e=Array.from(x,gu),m()):e.slice()},v.range=function(x){return arguments.length?(t=Array.from(x),m()):t.slice()},v.rangeRound=function(x){return t=Array.from(x),n=t0,m()},v.clamp=function(x){return arguments.length?(d=x?!0:qt,m()):d!==qt},v.interpolate=function(x){return arguments.length?(n=x,m()):n},v.unknown=function(x){return arguments.length?(s=x,v):s},function(x,b){return a=x,o=b,m()}}function n0(){return Xu()(qt,qt)}function WP(e){return Math.abs(e=Math.round(e))>=1e21?e.toLocaleString("en").replace(/,/g,""):e.toString(10)}function vu(e,t){if((n=(e=t?e.toExponential(t-1):e.toExponential()).indexOf("e"))<0)return null;var n,a=e.slice(0,n);return[a.length>1?a[0]+a.slice(2):a,+e.slice(n+1)]}function lo(e){return e=vu(Math.abs(e)),e?e[1]:NaN}function ZP(e,t){return function(n,a){for(var o=n.length,s=[],d=0,f=e[0],p=0;o>0&&f>0&&(p+f+1>a&&(f=Math.max(1,a-p)),s.push(n.substring(o-=f,o+f)),!((p+=f+1)>a));)f=e[d=(d+1)%e.length];return s.reverse().join(t)}}function FP(e){return function(t){return t.replace(/[0-9]/g,function(n){return e[+n]})}}var QP=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function Gl(e){if(!(t=QP.exec(e)))throw new Error("invalid format: "+e);var t;return new r0({fill:t[1],align:t[2],sign:t[3],symbol:t[4],zero:t[5],width:t[6],comma:t[7],precision:t[8]&&t[8].slice(1),trim:t[9],type:t[10]})}Gl.prototype=r0.prototype;function r0(e){this.fill=e.fill===void 0?" ":e.fill+"",this.align=e.align===void 0?">":e.align+"",this.sign=e.sign===void 0?"-":e.sign+"",this.symbol=e.symbol===void 0?"":e.symbol+"",this.zero=!!e.zero,this.width=e.width===void 0?void 0:+e.width,this.comma=!!e.comma,this.precision=e.precision===void 0?void 0:+e.precision,this.trim=!!e.trim,this.type=e.type===void 0?"":e.type+""}r0.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function JP(e){e:for(var t=e.length,n=1,a=-1,o;n<t;++n)switch(e[n]){case".":a=o=n;break;case"0":a===0&&(a=n),o=n;break;default:if(!+e[n])break e;a>0&&(a=0);break}return a>0?e.slice(0,a)+e.slice(o+1):e}var eO;function eR(e,t){var n=vu(e,t);if(!n)return e+"";var a=n[0],o=n[1],s=o-(eO=Math.max(-8,Math.min(8,Math.floor(o/3)))*3)+1,d=a.length;return s===d?a:s>d?a+new Array(s-d+1).join("0"):s>0?a.slice(0,s)+"."+a.slice(s):"0."+new Array(1-s).join("0")+vu(e,Math.max(0,t+s-1))[0]}function yj(e,t){var n=vu(e,t);if(!n)return e+"";var a=n[0],o=n[1];return o<0?"0."+new Array(-o).join("0")+a:a.length>o+1?a.slice(0,o+1)+"."+a.slice(o+1):a+new Array(o-a.length+2).join("0")}const xj={"%":(e,t)=>(e*100).toFixed(t),b:e=>Math.round(e).toString(2),c:e=>e+"",d:WP,e:(e,t)=>e.toExponential(t),f:(e,t)=>e.toFixed(t),g:(e,t)=>e.toPrecision(t),o:e=>Math.round(e).toString(8),p:(e,t)=>yj(e*100,t),r:yj,s:eR,X:e=>Math.round(e).toString(16).toUpperCase(),x:e=>Math.round(e).toString(16)};function bj(e){return e}var jj=Array.prototype.map,wj=["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];function tR(e){var t=e.grouping===void 0||e.thousands===void 0?bj:ZP(jj.call(e.grouping,Number),e.thousands+""),n=e.currency===void 0?"":e.currency[0]+"",a=e.currency===void 0?"":e.currency[1]+"",o=e.decimal===void 0?".":e.decimal+"",s=e.numerals===void 0?bj:FP(jj.call(e.numerals,String)),d=e.percent===void 0?"%":e.percent+"",f=e.minus===void 0?"−":e.minus+"",p=e.nan===void 0?"NaN":e.nan+"";function h(v){v=Gl(v);var x=v.fill,b=v.align,w=v.sign,j=v.symbol,A=v.zero,k=v.width,N=v.comma,C=v.precision,D=v.trim,M=v.type;M==="n"?(N=!0,M="g"):xj[M]||(C===void 0&&(C=12),D=!0,M="g"),(A||x==="0"&&b==="=")&&(A=!0,x="0",b="=");var R=j==="$"?n:j==="#"&&/[boxX]/.test(M)?"0"+M.toLowerCase():"",B=j==="$"?a:/[%p]/.test(M)?d:"",Z=xj[M],W=/[defgprs%]/.test(M);C=C===void 0?6:/[gprs]/.test(M)?Math.max(1,Math.min(21,C)):Math.max(0,Math.min(20,C));function se(ee){var te=R,ve=B,be,pe,H;if(M==="c")ve=Z(ee)+ve,ee="";else{ee=+ee;var Q=ee<0||1/ee<0;if(ee=isNaN(ee)?p:Z(Math.abs(ee),C),D&&(ee=JP(ee)),Q&&+ee==0&&w!=="+"&&(Q=!1),te=(Q?w==="("?w:f:w==="-"||w==="("?"":w)+te,ve=(M==="s"?wj[8+eO/3]:"")+ve+(Q&&w==="("?")":""),W){for(be=-1,pe=ee.length;++be<pe;)if(H=ee.charCodeAt(be),48>H||H>57){ve=(H===46?o+ee.slice(be+1):ee.slice(be))+ve,ee=ee.slice(0,be);break}}}N&&!A&&(ee=t(ee,1/0));var re=te.length+ee.length+ve.length,me=re<k?new Array(k-re+1).join(x):"";switch(N&&A&&(ee=t(me+ee,me.length?k-ve.length:1/0),me=""),b){case"<":ee=te+ee+ve+me;break;case"=":ee=te+me+ee+ve;break;case"^":ee=me.slice(0,re=me.length>>1)+te+ee+ve+me.slice(re);break;default:ee=me+te+ee+ve;break}return s(ee)}return se.toString=function(){return v+""},se}function m(v,x){var b=h((v=Gl(v),v.type="f",v)),w=Math.max(-8,Math.min(8,Math.floor(lo(x)/3)))*3,j=Math.pow(10,-w),A=wj[8+w/3];return function(k){return b(j*k)+A}}return{format:h,formatPrefix:m}}var qc,a0,tO;nR({thousands:",",grouping:[3],currency:["$",""]});function nR(e){return qc=tR(e),a0=qc.format,tO=qc.formatPrefix,qc}function rR(e){return Math.max(0,-lo(Math.abs(e)))}function aR(e,t){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(lo(t)/3)))*3-lo(Math.abs(e)))}function iR(e,t){return e=Math.abs(e),t=Math.abs(t)-e,Math.max(0,lo(t)-lo(e))+1}function nO(e,t,n,a){var o=Km(e,t,n),s;switch(a=Gl(a??",f"),a.type){case"s":{var d=Math.max(Math.abs(e),Math.abs(t));return a.precision==null&&!isNaN(s=aR(o,d))&&(a.precision=s),tO(a,d)}case"":case"e":case"g":case"p":case"r":{a.precision==null&&!isNaN(s=iR(o,Math.max(Math.abs(e),Math.abs(t))))&&(a.precision=s-(a.type==="e"));break}case"f":case"%":{a.precision==null&&!isNaN(s=rR(o))&&(a.precision=s-(a.type==="%")*2);break}}return a0(a)}function va(e){var t=e.domain;return e.ticks=function(n){var a=t();return Hm(a[0],a[a.length-1],n??10)},e.tickFormat=function(n,a){var o=t();return nO(o[0],o[o.length-1],n??10,a)},e.nice=function(n){n==null&&(n=10);var a=t(),o=0,s=a.length-1,d=a[o],f=a[s],p,h,m=10;for(f<d&&(h=d,d=f,f=h,h=o,o=s,s=h);m-- >0;){if(h=Ym(d,f,n),h===p)return a[o]=d,a[s]=f,t(a);if(h>0)d=Math.floor(d/h)*h,f=Math.ceil(f/h)*h;else if(h<0)d=Math.ceil(d*h)/h,f=Math.floor(f*h)/h;else break;p=h}return e},e}function rO(){var e=n0();return e.copy=function(){return is(e,rO())},Rn.apply(e,arguments),va(e)}function aO(e){var t;function n(a){return a==null||isNaN(a=+a)?t:a}return n.invert=n,n.domain=n.range=function(a){return arguments.length?(e=Array.from(a,gu),n):e.slice()},n.unknown=function(a){return arguments.length?(t=a,n):t},n.copy=function(){return aO(e).unknown(t)},e=arguments.length?Array.from(e,gu):[0,1],va(n)}function iO(e,t){e=e.slice();var n=0,a=e.length-1,o=e[n],s=e[a],d;return s<o&&(d=n,n=a,a=d,d=o,o=s,s=d),e[n]=t.floor(o),e[a]=t.ceil(s),e}function Sj(e){return Math.log(e)}function Aj(e){return Math.exp(e)}function oR(e){return-Math.log(-e)}function lR(e){return-Math.exp(-e)}function sR(e){return isFinite(e)?+("1e"+e):e<0?0:e}function cR(e){return e===10?sR:e===Math.E?Math.exp:t=>Math.pow(e,t)}function uR(e){return e===Math.E?Math.log:e===10&&Math.log10||e===2&&Math.log2||(e=Math.log(e),t=>Math.log(t)/e)}function Oj(e){return(t,n)=>-e(-t,n)}function i0(e){const t=e(Sj,Aj),n=t.domain;let a=10,o,s;function d(){return o=uR(a),s=cR(a),n()[0]<0?(o=Oj(o),s=Oj(s),e(oR,lR)):e(Sj,Aj),t}return t.base=function(f){return arguments.length?(a=+f,d()):a},t.domain=function(f){return arguments.length?(n(f),d()):n()},t.ticks=f=>{const p=n();let h=p[0],m=p[p.length-1];const v=m<h;v&&([h,m]=[m,h]);let x=o(h),b=o(m),w,j;const A=f==null?10:+f;let k=[];if(!(a%1)&&b-x<A){if(x=Math.floor(x),b=Math.ceil(b),h>0){for(;x<=b;++x)for(w=1;w<a;++w)if(j=x<0?w/s(-x):w*s(x),!(j<h)){if(j>m)break;k.push(j)}}else for(;x<=b;++x)for(w=a-1;w>=1;--w)if(j=x>0?w/s(-x):w*s(x),!(j<h)){if(j>m)break;k.push(j)}k.length*2<A&&(k=Hm(h,m,A))}else k=Hm(x,b,Math.min(b-x,A)).map(s);return v?k.reverse():k},t.tickFormat=(f,p)=>{if(f==null&&(f=10),p==null&&(p=a===10?"s":","),typeof p!="function"&&(!(a%1)&&(p=Gl(p)).precision==null&&(p.trim=!0),p=a0(p)),f===1/0)return p;const h=Math.max(1,a*f/t.ticks().length);return m=>{let v=m/s(Math.round(o(m)));return v*a<a-.5&&(v*=a),v<=h?p(m):""}},t.nice=()=>n(iO(n(),{floor:f=>s(Math.floor(o(f))),ceil:f=>s(Math.ceil(o(f)))})),t}function oO(){const e=i0(Xu()).domain([1,10]);return e.copy=()=>is(e,oO()).base(e.base()),Rn.apply(e,arguments),e}function kj(e){return function(t){return Math.sign(t)*Math.log1p(Math.abs(t/e))}}function Nj(e){return function(t){return Math.sign(t)*Math.expm1(Math.abs(t))*e}}function o0(e){var t=1,n=e(kj(t),Nj(t));return n.constant=function(a){return arguments.length?e(kj(t=+a),Nj(t)):t},va(n)}function lO(){var e=o0(Xu());return e.copy=function(){return is(e,lO()).constant(e.constant())},Rn.apply(e,arguments)}function Ej(e){return function(t){return t<0?-Math.pow(-t,e):Math.pow(t,e)}}function dR(e){return e<0?-Math.sqrt(-e):Math.sqrt(e)}function fR(e){return e<0?-e*e:e*e}function l0(e){var t=e(qt,qt),n=1;function a(){return n===1?e(qt,qt):n===.5?e(dR,fR):e(Ej(n),Ej(1/n))}return t.exponent=function(o){return arguments.length?(n=+o,a()):n},va(t)}function s0(){var e=l0(Xu());return e.copy=function(){return is(e,s0()).exponent(e.exponent())},Rn.apply(e,arguments),e}function hR(){return s0.apply(null,arguments).exponent(.5)}function Cj(e){return Math.sign(e)*e*e}function pR(e){return Math.sign(e)*Math.sqrt(Math.abs(e))}function sO(){var e=n0(),t=[0,1],n=!1,a;function o(s){var d=pR(e(s));return isNaN(d)?a:n?Math.round(d):d}return o.invert=function(s){return e.invert(Cj(s))},o.domain=function(s){return arguments.length?(e.domain(s),o):e.domain()},o.range=function(s){return arguments.length?(e.range((t=Array.from(s,gu)).map(Cj)),o):t.slice()},o.rangeRound=function(s){return o.range(s).round(!0)},o.round=function(s){return arguments.length?(n=!!s,o):n},o.clamp=function(s){return arguments.length?(e.clamp(s),o):e.clamp()},o.unknown=function(s){return arguments.length?(a=s,o):a},o.copy=function(){return sO(e.domain(),t).round(n).clamp(e.clamp()).unknown(a)},Rn.apply(o,arguments),va(o)}function cO(){var e=[],t=[],n=[],a;function o(){var d=0,f=Math.max(1,t.length);for(n=new Array(f-1);++d<f;)n[d-1]=yP(e,d/f);return s}function s(d){return d==null||isNaN(d=+d)?a:t[rs(n,d)]}return s.invertExtent=function(d){var f=t.indexOf(d);return f<0?[NaN,NaN]:[f>0?n[f-1]:e[0],f<n.length?n[f]:e[e.length-1]]},s.domain=function(d){if(!arguments.length)return e.slice();e=[];for(let f of d)f!=null&&!isNaN(f=+f)&&e.push(f);return e.sort(pa),o()},s.range=function(d){return arguments.length?(t=Array.from(d),o()):t.slice()},s.unknown=function(d){return arguments.length?(a=d,s):a},s.quantiles=function(){return n.slice()},s.copy=function(){return cO().domain(e).range(t).unknown(a)},Rn.apply(s,arguments)}function uO(){var e=0,t=1,n=1,a=[.5],o=[0,1],s;function d(p){return p!=null&&p<=p?o[rs(a,p,0,n)]:s}function f(){var p=-1;for(a=new Array(n);++p<n;)a[p]=((p+1)*t-(p-n)*e)/(n+1);return d}return d.domain=function(p){return arguments.length?([e,t]=p,e=+e,t=+t,f()):[e,t]},d.range=function(p){return arguments.length?(n=(o=Array.from(p)).length-1,f()):o.slice()},d.invertExtent=function(p){var h=o.indexOf(p);return h<0?[NaN,NaN]:h<1?[e,a[0]]:h>=n?[a[n-1],t]:[a[h-1],a[h]]},d.unknown=function(p){return arguments.length&&(s=p),d},d.thresholds=function(){return a.slice()},d.copy=function(){return uO().domain([e,t]).range(o).unknown(s)},Rn.apply(va(d),arguments)}function dO(){var e=[.5],t=[0,1],n,a=1;function o(s){return s!=null&&s<=s?t[rs(e,s,0,a)]:n}return o.domain=function(s){return arguments.length?(e=Array.from(s),a=Math.min(e.length,t.length-1),o):e.slice()},o.range=function(s){return arguments.length?(t=Array.from(s),a=Math.min(e.length,t.length-1),o):t.slice()},o.invertExtent=function(s){var d=t.indexOf(s);return[e[d-1],e[d]]},o.unknown=function(s){return arguments.length?(n=s,o):n},o.copy=function(){return dO().domain(e).range(t).unknown(n)},Rn.apply(o,arguments)}const Gp=new Date,Vp=new Date;function pt(e,t,n,a){function o(s){return e(s=arguments.length===0?new Date:new Date(+s)),s}return o.floor=s=>(e(s=new Date(+s)),s),o.ceil=s=>(e(s=new Date(s-1)),t(s,1),e(s),s),o.round=s=>{const d=o(s),f=o.ceil(s);return s-d<f-s?d:f},o.offset=(s,d)=>(t(s=new Date(+s),d==null?1:Math.floor(d)),s),o.range=(s,d,f)=>{const p=[];if(s=o.ceil(s),f=f==null?1:Math.floor(f),!(s<d)||!(f>0))return p;let h;do p.push(h=new Date(+s)),t(s,f),e(s);while(h<s&&s<d);return p},o.filter=s=>pt(d=>{if(d>=d)for(;e(d),!s(d);)d.setTime(d-1)},(d,f)=>{if(d>=d)if(f<0)for(;++f<=0;)for(;t(d,-1),!s(d););else for(;--f>=0;)for(;t(d,1),!s(d););}),n&&(o.count=(s,d)=>(Gp.setTime(+s),Vp.setTime(+d),e(Gp),e(Vp),Math.floor(n(Gp,Vp))),o.every=s=>(s=Math.floor(s),!isFinite(s)||!(s>0)?null:s>1?o.filter(a?d=>a(d)%s===0:d=>o.count(0,d)%s===0):o)),o}const yu=pt(()=>{},(e,t)=>{e.setTime(+e+t)},(e,t)=>t-e);yu.every=e=>(e=Math.floor(e),!isFinite(e)||!(e>0)?null:e>1?pt(t=>{t.setTime(Math.floor(t/e)*e)},(t,n)=>{t.setTime(+t+n*e)},(t,n)=>(n-t)/e):yu);yu.range;const wr=1e3,Mn=wr*60,Sr=Mn*60,Cr=Sr*24,c0=Cr*7,Tj=Cr*30,Xp=Cr*365,Ka=pt(e=>{e.setTime(e-e.getMilliseconds())},(e,t)=>{e.setTime(+e+t*wr)},(e,t)=>(t-e)/wr,e=>e.getUTCSeconds());Ka.range;const u0=pt(e=>{e.setTime(e-e.getMilliseconds()-e.getSeconds()*wr)},(e,t)=>{e.setTime(+e+t*Mn)},(e,t)=>(t-e)/Mn,e=>e.getMinutes());u0.range;const d0=pt(e=>{e.setUTCSeconds(0,0)},(e,t)=>{e.setTime(+e+t*Mn)},(e,t)=>(t-e)/Mn,e=>e.getUTCMinutes());d0.range;const f0=pt(e=>{e.setTime(e-e.getMilliseconds()-e.getSeconds()*wr-e.getMinutes()*Mn)},(e,t)=>{e.setTime(+e+t*Sr)},(e,t)=>(t-e)/Sr,e=>e.getHours());f0.range;const h0=pt(e=>{e.setUTCMinutes(0,0,0)},(e,t)=>{e.setTime(+e+t*Sr)},(e,t)=>(t-e)/Sr,e=>e.getUTCHours());h0.range;const os=pt(e=>e.setHours(0,0,0,0),(e,t)=>e.setDate(e.getDate()+t),(e,t)=>(t-e-(t.getTimezoneOffset()-e.getTimezoneOffset())*Mn)/Cr,e=>e.getDate()-1);os.range;const Wu=pt(e=>{e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCDate(e.getUTCDate()+t)},(e,t)=>(t-e)/Cr,e=>e.getUTCDate()-1);Wu.range;const fO=pt(e=>{e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCDate(e.getUTCDate()+t)},(e,t)=>(t-e)/Cr,e=>Math.floor(e/Cr));fO.range;function ai(e){return pt(t=>{t.setDate(t.getDate()-(t.getDay()+7-e)%7),t.setHours(0,0,0,0)},(t,n)=>{t.setDate(t.getDate()+n*7)},(t,n)=>(n-t-(n.getTimezoneOffset()-t.getTimezoneOffset())*Mn)/c0)}const Zu=ai(0),xu=ai(1),mR=ai(2),gR=ai(3),so=ai(4),vR=ai(5),yR=ai(6);Zu.range;xu.range;mR.range;gR.range;so.range;vR.range;yR.range;function ii(e){return pt(t=>{t.setUTCDate(t.getUTCDate()-(t.getUTCDay()+7-e)%7),t.setUTCHours(0,0,0,0)},(t,n)=>{t.setUTCDate(t.getUTCDate()+n*7)},(t,n)=>(n-t)/c0)}const Fu=ii(0),bu=ii(1),xR=ii(2),bR=ii(3),co=ii(4),jR=ii(5),wR=ii(6);Fu.range;bu.range;xR.range;bR.range;co.range;jR.range;wR.range;const p0=pt(e=>{e.setDate(1),e.setHours(0,0,0,0)},(e,t)=>{e.setMonth(e.getMonth()+t)},(e,t)=>t.getMonth()-e.getMonth()+(t.getFullYear()-e.getFullYear())*12,e=>e.getMonth());p0.range;const m0=pt(e=>{e.setUTCDate(1),e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCMonth(e.getUTCMonth()+t)},(e,t)=>t.getUTCMonth()-e.getUTCMonth()+(t.getUTCFullYear()-e.getUTCFullYear())*12,e=>e.getUTCMonth());m0.range;const Tr=pt(e=>{e.setMonth(0,1),e.setHours(0,0,0,0)},(e,t)=>{e.setFullYear(e.getFullYear()+t)},(e,t)=>t.getFullYear()-e.getFullYear(),e=>e.getFullYear());Tr.every=e=>!isFinite(e=Math.floor(e))||!(e>0)?null:pt(t=>{t.setFullYear(Math.floor(t.getFullYear()/e)*e),t.setMonth(0,1),t.setHours(0,0,0,0)},(t,n)=>{t.setFullYear(t.getFullYear()+n*e)});Tr.range;const Mr=pt(e=>{e.setUTCMonth(0,1),e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCFullYear(e.getUTCFullYear()+t)},(e,t)=>t.getUTCFullYear()-e.getUTCFullYear(),e=>e.getUTCFullYear());Mr.every=e=>!isFinite(e=Math.floor(e))||!(e>0)?null:pt(t=>{t.setUTCFullYear(Math.floor(t.getUTCFullYear()/e)*e),t.setUTCMonth(0,1),t.setUTCHours(0,0,0,0)},(t,n)=>{t.setUTCFullYear(t.getUTCFullYear()+n*e)});Mr.range;function hO(e,t,n,a,o,s){const d=[[Ka,1,wr],[Ka,5,5*wr],[Ka,15,15*wr],[Ka,30,30*wr],[s,1,Mn],[s,5,5*Mn],[s,15,15*Mn],[s,30,30*Mn],[o,1,Sr],[o,3,3*Sr],[o,6,6*Sr],[o,12,12*Sr],[a,1,Cr],[a,2,2*Cr],[n,1,c0],[t,1,Tj],[t,3,3*Tj],[e,1,Xp]];function f(h,m,v){const x=m<h;x&&([h,m]=[m,h]);const b=v&&typeof v.range=="function"?v:p(h,m,v),w=b?b.range(h,+m+1):[];return x?w.reverse():w}function p(h,m,v){const x=Math.abs(m-h)/v,b=Zg(([,,A])=>A).right(d,x);if(b===d.length)return e.every(Km(h/Xp,m/Xp,v));if(b===0)return yu.every(Math.max(Km(h,m,v),1));const[w,j]=d[x/d[b-1][2]<d[b][2]/x?b-1:b];return w.every(j)}return[f,p]}const[SR,AR]=hO(Mr,m0,Fu,fO,h0,d0),[OR,kR]=hO(Tr,p0,Zu,os,f0,u0);function Wp(e){if(0<=e.y&&e.y<100){var t=new Date(-1,e.m,e.d,e.H,e.M,e.S,e.L);return t.setFullYear(e.y),t}return new Date(e.y,e.m,e.d,e.H,e.M,e.S,e.L)}function Zp(e){if(0<=e.y&&e.y<100){var t=new Date(Date.UTC(-1,e.m,e.d,e.H,e.M,e.S,e.L));return t.setUTCFullYear(e.y),t}return new Date(Date.UTC(e.y,e.m,e.d,e.H,e.M,e.S,e.L))}function Cl(e,t,n){return{y:e,m:t,d:n,H:0,M:0,S:0,L:0}}function NR(e){var t=e.dateTime,n=e.date,a=e.time,o=e.periods,s=e.days,d=e.shortDays,f=e.months,p=e.shortMonths,h=Tl(o),m=Ml(o),v=Tl(s),x=Ml(s),b=Tl(d),w=Ml(d),j=Tl(f),A=Ml(f),k=Tl(p),N=Ml(p),C={a:Q,A:re,b:me,B:T,c:null,d:zj,e:zj,f:ZR,g:o6,G:s6,H:VR,I:XR,j:WR,L:pO,m:FR,M:QR,p:q,q:Y,Q:Uj,s:qj,S:JR,u:e6,U:t6,V:n6,w:r6,W:a6,x:null,X:null,y:i6,Y:l6,Z:c6,"%":Lj},D={a:F,A:ie,b:ge,B:de,c:null,d:Bj,e:Bj,f:h6,g:S6,G:O6,H:u6,I:d6,j:f6,L:gO,m:p6,M:m6,p:et,q:_e,Q:Uj,s:qj,S:g6,u:v6,U:y6,V:x6,w:b6,W:j6,x:null,X:null,y:w6,Y:A6,Z:k6,"%":Lj},M={a:se,A:ee,b:te,B:ve,c:be,d:Pj,e:Pj,f:HR,g:Dj,G:_j,H:Rj,I:Rj,j:UR,L:IR,m:LR,M:qR,p:W,q:BR,Q:KR,s:GR,S:$R,u:_R,U:DR,V:PR,w:MR,W:RR,x:pe,X:H,y:Dj,Y:_j,Z:zR,"%":YR};C.x=R(n,C),C.X=R(a,C),C.c=R(t,C),D.x=R(n,D),D.X=R(a,D),D.c=R(t,D);function R(ne,xe){return function(we){var J=[],at=-1,Ee=0,Ot=ne.length,mt,it,ci;for(we instanceof Date||(we=new Date(+we));++at<Ot;)ne.charCodeAt(at)===37&&(J.push(ne.slice(Ee,at)),(it=Mj[mt=ne.charAt(++at)])!=null?mt=ne.charAt(++at):it=mt==="e"?" ":"0",(ci=xe[mt])&&(mt=ci(we,it)),J.push(mt),Ee=at+1);return J.push(ne.slice(Ee,at)),J.join("")}}function B(ne,xe){return function(we){var J=Cl(1900,void 0,1),at=Z(J,ne,we+="",0),Ee,Ot;if(at!=we.length)return null;if("Q"in J)return new Date(J.Q);if("s"in J)return new Date(J.s*1e3+("L"in J?J.L:0));if(xe&&!("Z"in J)&&(J.Z=0),"p"in J&&(J.H=J.H%12+J.p*12),J.m===void 0&&(J.m="q"in J?J.q:0),"V"in J){if(J.V<1||J.V>53)return null;"w"in J||(J.w=1),"Z"in J?(Ee=Zp(Cl(J.y,0,1)),Ot=Ee.getUTCDay(),Ee=Ot>4||Ot===0?bu.ceil(Ee):bu(Ee),Ee=Wu.offset(Ee,(J.V-1)*7),J.y=Ee.getUTCFullYear(),J.m=Ee.getUTCMonth(),J.d=Ee.getUTCDate()+(J.w+6)%7):(Ee=Wp(Cl(J.y,0,1)),Ot=Ee.getDay(),Ee=Ot>4||Ot===0?xu.ceil(Ee):xu(Ee),Ee=os.offset(Ee,(J.V-1)*7),J.y=Ee.getFullYear(),J.m=Ee.getMonth(),J.d=Ee.getDate()+(J.w+6)%7)}else("W"in J||"U"in J)&&("w"in J||(J.w="u"in J?J.u%7:"W"in J?1:0),Ot="Z"in J?Zp(Cl(J.y,0,1)).getUTCDay():Wp(Cl(J.y,0,1)).getDay(),J.m=0,J.d="W"in J?(J.w+6)%7+J.W*7-(Ot+5)%7:J.w+J.U*7-(Ot+6)%7);return"Z"in J?(J.H+=J.Z/100|0,J.M+=J.Z%100,Zp(J)):Wp(J)}}function Z(ne,xe,we,J){for(var at=0,Ee=xe.length,Ot=we.length,mt,it;at<Ee;){if(J>=Ot)return-1;if(mt=xe.charCodeAt(at++),mt===37){if(mt=xe.charAt(at++),it=M[mt in Mj?xe.charAt(at++):mt],!it||(J=it(ne,we,J))<0)return-1}else if(mt!=we.charCodeAt(J++))return-1}return J}function W(ne,xe,we){var J=h.exec(xe.slice(we));return J?(ne.p=m.get(J[0].toLowerCase()),we+J[0].length):-1}function se(ne,xe,we){var J=b.exec(xe.slice(we));return J?(ne.w=w.get(J[0].toLowerCase()),we+J[0].length):-1}function ee(ne,xe,we){var J=v.exec(xe.slice(we));return J?(ne.w=x.get(J[0].toLowerCase()),we+J[0].length):-1}function te(ne,xe,we){var J=k.exec(xe.slice(we));return J?(ne.m=N.get(J[0].toLowerCase()),we+J[0].length):-1}function ve(ne,xe,we){var J=j.exec(xe.slice(we));return J?(ne.m=A.get(J[0].toLowerCase()),we+J[0].length):-1}function be(ne,xe,we){return Z(ne,t,xe,we)}function pe(ne,xe,we){return Z(ne,n,xe,we)}function H(ne,xe,we){return Z(ne,a,xe,we)}function Q(ne){return d[ne.getDay()]}function re(ne){return s[ne.getDay()]}function me(ne){return p[ne.getMonth()]}function T(ne){return f[ne.getMonth()]}function q(ne){return o[+(ne.getHours()>=12)]}function Y(ne){return 1+~~(ne.getMonth()/3)}function F(ne){return d[ne.getUTCDay()]}function ie(ne){return s[ne.getUTCDay()]}function ge(ne){return p[ne.getUTCMonth()]}function de(ne){return f[ne.getUTCMonth()]}function et(ne){return o[+(ne.getUTCHours()>=12)]}function _e(ne){return 1+~~(ne.getUTCMonth()/3)}return{format:function(ne){var xe=R(ne+="",C);return xe.toString=function(){return ne},xe},parse:function(ne){var xe=B(ne+="",!1);return xe.toString=function(){return ne},xe},utcFormat:function(ne){var xe=R(ne+="",D);return xe.toString=function(){return ne},xe},utcParse:function(ne){var xe=B(ne+="",!0);return xe.toString=function(){return ne},xe}}}var Mj={"-":"",_:" ",0:"0"},wt=/^\s*\d+/,ER=/^%/,CR=/[\\^$*+?|[\]().{}]/g;function Te(e,t,n){var a=e<0?"-":"",o=(a?-e:e)+"",s=o.length;return a+(s<n?new Array(n-s+1).join(t)+o:o)}function TR(e){return e.replace(CR,"\\$&")}function Tl(e){return new RegExp("^(?:"+e.map(TR).join("|")+")","i")}function Ml(e){return new Map(e.map((t,n)=>[t.toLowerCase(),n]))}function MR(e,t,n){var a=wt.exec(t.slice(n,n+1));return a?(e.w=+a[0],n+a[0].length):-1}function _R(e,t,n){var a=wt.exec(t.slice(n,n+1));return a?(e.u=+a[0],n+a[0].length):-1}function DR(e,t,n){var a=wt.exec(t.slice(n,n+2));return a?(e.U=+a[0],n+a[0].length):-1}function PR(e,t,n){var a=wt.exec(t.slice(n,n+2));return a?(e.V=+a[0],n+a[0].length):-1}function RR(e,t,n){var a=wt.exec(t.slice(n,n+2));return a?(e.W=+a[0],n+a[0].length):-1}function _j(e,t,n){var a=wt.exec(t.slice(n,n+4));return a?(e.y=+a[0],n+a[0].length):-1}function Dj(e,t,n){var a=wt.exec(t.slice(n,n+2));return a?(e.y=+a[0]+(+a[0]>68?1900:2e3),n+a[0].length):-1}function zR(e,t,n){var a=/^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(n,n+6));return a?(e.Z=a[1]?0:-(a[2]+(a[3]||"00")),n+a[0].length):-1}function BR(e,t,n){var a=wt.exec(t.slice(n,n+1));return a?(e.q=a[0]*3-3,n+a[0].length):-1}function LR(e,t,n){var a=wt.exec(t.slice(n,n+2));return a?(e.m=a[0]-1,n+a[0].length):-1}function Pj(e,t,n){var a=wt.exec(t.slice(n,n+2));return a?(e.d=+a[0],n+a[0].length):-1}function UR(e,t,n){var a=wt.exec(t.slice(n,n+3));return a?(e.m=0,e.d=+a[0],n+a[0].length):-1}function Rj(e,t,n){var a=wt.exec(t.slice(n,n+2));return a?(e.H=+a[0],n+a[0].length):-1}function qR(e,t,n){var a=wt.exec(t.slice(n,n+2));return a?(e.M=+a[0],n+a[0].length):-1}function $R(e,t,n){var a=wt.exec(t.slice(n,n+2));return a?(e.S=+a[0],n+a[0].length):-1}function IR(e,t,n){var a=wt.exec(t.slice(n,n+3));return a?(e.L=+a[0],n+a[0].length):-1}function HR(e,t,n){var a=wt.exec(t.slice(n,n+6));return a?(e.L=Math.floor(a[0]/1e3),n+a[0].length):-1}function YR(e,t,n){var a=ER.exec(t.slice(n,n+1));return a?n+a[0].length:-1}function KR(e,t,n){var a=wt.exec(t.slice(n));return a?(e.Q=+a[0],n+a[0].length):-1}function GR(e,t,n){var a=wt.exec(t.slice(n));return a?(e.s=+a[0],n+a[0].length):-1}function zj(e,t){return Te(e.getDate(),t,2)}function VR(e,t){return Te(e.getHours(),t,2)}function XR(e,t){return Te(e.getHours()%12||12,t,2)}function WR(e,t){return Te(1+os.count(Tr(e),e),t,3)}function pO(e,t){return Te(e.getMilliseconds(),t,3)}function ZR(e,t){return pO(e,t)+"000"}function FR(e,t){return Te(e.getMonth()+1,t,2)}function QR(e,t){return Te(e.getMinutes(),t,2)}function JR(e,t){return Te(e.getSeconds(),t,2)}function e6(e){var t=e.getDay();return t===0?7:t}function t6(e,t){return Te(Zu.count(Tr(e)-1,e),t,2)}function mO(e){var t=e.getDay();return t>=4||t===0?so(e):so.ceil(e)}function n6(e,t){return e=mO(e),Te(so.count(Tr(e),e)+(Tr(e).getDay()===4),t,2)}function r6(e){return e.getDay()}function a6(e,t){return Te(xu.count(Tr(e)-1,e),t,2)}function i6(e,t){return Te(e.getFullYear()%100,t,2)}function o6(e,t){return e=mO(e),Te(e.getFullYear()%100,t,2)}function l6(e,t){return Te(e.getFullYear()%1e4,t,4)}function s6(e,t){var n=e.getDay();return e=n>=4||n===0?so(e):so.ceil(e),Te(e.getFullYear()%1e4,t,4)}function c6(e){var t=e.getTimezoneOffset();return(t>0?"-":(t*=-1,"+"))+Te(t/60|0,"0",2)+Te(t%60,"0",2)}function Bj(e,t){return Te(e.getUTCDate(),t,2)}function u6(e,t){return Te(e.getUTCHours(),t,2)}function d6(e,t){return Te(e.getUTCHours()%12||12,t,2)}function f6(e,t){return Te(1+Wu.count(Mr(e),e),t,3)}function gO(e,t){return Te(e.getUTCMilliseconds(),t,3)}function h6(e,t){return gO(e,t)+"000"}function p6(e,t){return Te(e.getUTCMonth()+1,t,2)}function m6(e,t){return Te(e.getUTCMinutes(),t,2)}function g6(e,t){return Te(e.getUTCSeconds(),t,2)}function v6(e){var t=e.getUTCDay();return t===0?7:t}function y6(e,t){return Te(Fu.count(Mr(e)-1,e),t,2)}function vO(e){var t=e.getUTCDay();return t>=4||t===0?co(e):co.ceil(e)}function x6(e,t){return e=vO(e),Te(co.count(Mr(e),e)+(Mr(e).getUTCDay()===4),t,2)}function b6(e){return e.getUTCDay()}function j6(e,t){return Te(bu.count(Mr(e)-1,e),t,2)}function w6(e,t){return Te(e.getUTCFullYear()%100,t,2)}function S6(e,t){return e=vO(e),Te(e.getUTCFullYear()%100,t,2)}function A6(e,t){return Te(e.getUTCFullYear()%1e4,t,4)}function O6(e,t){var n=e.getUTCDay();return e=n>=4||n===0?co(e):co.ceil(e),Te(e.getUTCFullYear()%1e4,t,4)}function k6(){return"+0000"}function Lj(){return"%"}function Uj(e){return+e}function qj(e){return Math.floor(+e/1e3)}var Zi,yO,xO;N6({dateTime:"%x, %X",date:"%-m/%-d/%Y",time:"%-I:%M:%S %p",periods:["AM","PM"],days:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],shortDays:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],months:["January","February","March","April","May","June","July","August","September","October","November","December"],shortMonths:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]});function N6(e){return Zi=NR(e),yO=Zi.format,Zi.parse,xO=Zi.utcFormat,Zi.utcParse,Zi}function E6(e){return new Date(e)}function C6(e){return e instanceof Date?+e:+new Date(+e)}function g0(e,t,n,a,o,s,d,f,p,h){var m=n0(),v=m.invert,x=m.domain,b=h(".%L"),w=h(":%S"),j=h("%I:%M"),A=h("%I %p"),k=h("%a %d"),N=h("%b %d"),C=h("%B"),D=h("%Y");function M(R){return(p(R)<R?b:f(R)<R?w:d(R)<R?j:s(R)<R?A:a(R)<R?o(R)<R?k:N:n(R)<R?C:D)(R)}return m.invert=function(R){return new Date(v(R))},m.domain=function(R){return arguments.length?x(Array.from(R,C6)):x().map(E6)},m.ticks=function(R){var B=x();return e(B[0],B[B.length-1],R??10)},m.tickFormat=function(R,B){return B==null?M:h(B)},m.nice=function(R){var B=x();return(!R||typeof R.range!="function")&&(R=t(B[0],B[B.length-1],R??10)),R?x(iO(B,R)):m},m.copy=function(){return is(m,g0(e,t,n,a,o,s,d,f,p,h))},m}function T6(){return Rn.apply(g0(OR,kR,Tr,p0,Zu,os,f0,u0,Ka,yO).domain([new Date(2e3,0,1),new Date(2e3,0,2)]),arguments)}function M6(){return Rn.apply(g0(SR,AR,Mr,m0,Fu,Wu,h0,d0,Ka,xO).domain([Date.UTC(2e3,0,1),Date.UTC(2e3,0,2)]),arguments)}function Qu(){var e=0,t=1,n,a,o,s,d=qt,f=!1,p;function h(v){return v==null||isNaN(v=+v)?p:d(o===0?.5:(v=(s(v)-n)*o,f?Math.max(0,Math.min(1,v)):v))}h.domain=function(v){return arguments.length?([e,t]=v,n=s(e=+e),a=s(t=+t),o=n===a?0:1/(a-n),h):[e,t]},h.clamp=function(v){return arguments.length?(f=!!v,h):f},h.interpolator=function(v){return arguments.length?(d=v,h):d};function m(v){return function(x){var b,w;return arguments.length?([b,w]=x,d=v(b,w),h):[d(0),d(1)]}}return h.range=m(vo),h.rangeRound=m(t0),h.unknown=function(v){return arguments.length?(p=v,h):p},function(v){return s=v,n=v(e),a=v(t),o=n===a?0:1/(a-n),h}}function ya(e,t){return t.domain(e.domain()).interpolator(e.interpolator()).clamp(e.clamp()).unknown(e.unknown())}function bO(){var e=va(Qu()(qt));return e.copy=function(){return ya(e,bO())},zr.apply(e,arguments)}function jO(){var e=i0(Qu()).domain([1,10]);return e.copy=function(){return ya(e,jO()).base(e.base())},zr.apply(e,arguments)}function wO(){var e=o0(Qu());return e.copy=function(){return ya(e,wO()).constant(e.constant())},zr.apply(e,arguments)}function v0(){var e=l0(Qu());return e.copy=function(){return ya(e,v0()).exponent(e.exponent())},zr.apply(e,arguments)}function _6(){return v0.apply(null,arguments).exponent(.5)}function SO(){var e=[],t=qt;function n(a){if(a!=null&&!isNaN(a=+a))return t((rs(e,a,1)-1)/(e.length-1))}return n.domain=function(a){if(!arguments.length)return e.slice();e=[];for(let o of a)o!=null&&!isNaN(o=+o)&&e.push(o);return e.sort(pa),n},n.interpolator=function(a){return arguments.length?(t=a,n):t},n.range=function(){return e.map((a,o)=>t(o/(e.length-1)))},n.quantiles=function(a){return Array.from({length:a+1},(o,s)=>vP(e,s/a))},n.copy=function(){return SO(t).domain(e)},zr.apply(n,arguments)}function Ju(){var e=0,t=.5,n=1,a=1,o,s,d,f,p,h=qt,m,v=!1,x;function b(j){return isNaN(j=+j)?x:(j=.5+((j=+m(j))-s)*(a*j<a*s?f:p),h(v?Math.max(0,Math.min(1,j)):j))}b.domain=function(j){return arguments.length?([e,t,n]=j,o=m(e=+e),s=m(t=+t),d=m(n=+n),f=o===s?0:.5/(s-o),p=s===d?0:.5/(d-s),a=s<o?-1:1,b):[e,t,n]},b.clamp=function(j){return arguments.length?(v=!!j,b):v},b.interpolator=function(j){return arguments.length?(h=j,b):h};function w(j){return function(A){var k,N,C;return arguments.length?([k,N,C]=A,h=YP(j,[k,N,C]),b):[h(0),h(.5),h(1)]}}return b.range=w(vo),b.rangeRound=w(t0),b.unknown=function(j){return arguments.length?(x=j,b):x},function(j){return m=j,o=j(e),s=j(t),d=j(n),f=o===s?0:.5/(s-o),p=s===d?0:.5/(d-s),a=s<o?-1:1,b}}function AO(){var e=va(Ju()(qt));return e.copy=function(){return ya(e,AO())},zr.apply(e,arguments)}function OO(){var e=i0(Ju()).domain([.1,1,10]);return e.copy=function(){return ya(e,OO()).base(e.base())},zr.apply(e,arguments)}function kO(){var e=o0(Ju());return e.copy=function(){return ya(e,kO()).constant(e.constant())},zr.apply(e,arguments)}function y0(){var e=l0(Ju());return e.copy=function(){return ya(e,y0()).exponent(e.exponent())},zr.apply(e,arguments)}function D6(){return y0.apply(null,arguments).exponent(.5)}const Pl=Object.freeze(Object.defineProperty({__proto__:null,scaleBand:Qg,scaleDiverging:AO,scaleDivergingLog:OO,scaleDivergingPow:y0,scaleDivergingSqrt:D6,scaleDivergingSymlog:kO,scaleIdentity:aO,scaleImplicit:Gm,scaleLinear:rO,scaleLog:oO,scaleOrdinal:Fg,scalePoint:bP,scalePow:s0,scaleQuantile:cO,scaleQuantize:uO,scaleRadial:sO,scaleSequential:bO,scaleSequentialLog:jO,scaleSequentialPow:v0,scaleSequentialQuantile:SO,scaleSequentialSqrt:_6,scaleSequentialSymlog:wO,scaleSqrt:hR,scaleSymlog:lO,scaleThreshold:dO,scaleTime:T6,scaleUtc:M6,tickFormat:nO},Symbol.toStringTag,{value:"Module"}));var oi=e=>e.chartData,P6=K([oi],e=>{var t=e.chartData!=null?e.chartData.length-1:0;return{chartData:e.chartData,computedData:e.computedData,dataEndIndex:t,dataStartIndex:0}}),NO=(e,t,n,a)=>a?P6(e):oi(e);function uo(e){if(Array.isArray(e)&&e.length===2){var[t,n]=e;if(vn(t)&&vn(n))return!0}return!1}function $j(e,t,n){return n?e:[Math.min(e[0],t[0]),Math.max(e[1],t[1])]}function R6(e,t){if(t&&typeof e!="function"&&Array.isArray(e)&&e.length===2){var[n,a]=e,o,s;if(vn(n))o=n;else if(typeof n=="function")return;if(vn(a))s=a;else if(typeof a=="function")return;var d=[o,s];if(uo(d))return d}}function z6(e,t,n){if(!(!n&&t==null)){if(typeof e=="function"&&t!=null)try{var a=e(t,n);if(uo(a))return $j(a,t,n)}catch{}if(Array.isArray(e)&&e.length===2){var[o,s]=e,d,f;if(o==="auto")t!=null&&(d=Math.min(...t));else if(le(o))d=o;else if(typeof o=="function")try{t!=null&&(d=o(t==null?void 0:t[0]))}catch{}else if(typeof o=="string"&&E2.test(o)){var p=E2.exec(o);if(p==null||t==null)d=void 0;else{var h=+p[1];d=t[0]-h}}else d=t==null?void 0:t[0];if(s==="auto")t!=null&&(f=Math.max(...t));else if(le(s))f=s;else if(typeof s=="function")try{t!=null&&(f=s(t==null?void 0:t[1]))}catch{}else if(typeof s=="string"&&C2.test(s)){var m=C2.exec(s);if(m==null||t==null)f=void 0;else{var v=+m[1];f=t[1]+v}}else f=t==null?void 0:t[1];var x=[d,f];if(uo(x))return t==null?x:$j(x,t,n)}}}var yo=1e9,B6={precision:20,rounding:4,toExpNeg:-7,toExpPos:21,LN10:"2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"},b0,We=!0,Dn="[DecimalError] ",Za=Dn+"Invalid argument: ",x0=Dn+"Exponent out of range: ",xo=Math.floor,$a=Math.pow,L6=/^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,dn,bt=1e7,Ge=7,EO=9007199254740991,ju=xo(EO/Ge),ae={};ae.absoluteValue=ae.abs=function(){var e=new this.constructor(this);return e.s&&(e.s=1),e};ae.comparedTo=ae.cmp=function(e){var t,n,a,o,s=this;if(e=new s.constructor(e),s.s!==e.s)return s.s||-e.s;if(s.e!==e.e)return s.e>e.e^s.s<0?1:-1;for(a=s.d.length,o=e.d.length,t=0,n=a<o?a:o;t<n;++t)if(s.d[t]!==e.d[t])return s.d[t]>e.d[t]^s.s<0?1:-1;return a===o?0:a>o^s.s<0?1:-1};ae.decimalPlaces=ae.dp=function(){var e=this,t=e.d.length-1,n=(t-e.e)*Ge;if(t=e.d[t],t)for(;t%10==0;t/=10)n--;return n<0?0:n};ae.dividedBy=ae.div=function(e){return kr(this,new this.constructor(e))};ae.dividedToIntegerBy=ae.idiv=function(e){var t=this,n=t.constructor;return $e(kr(t,new n(e),0,1),n.precision)};ae.equals=ae.eq=function(e){return!this.cmp(e)};ae.exponent=function(){return ut(this)};ae.greaterThan=ae.gt=function(e){return this.cmp(e)>0};ae.greaterThanOrEqualTo=ae.gte=function(e){return this.cmp(e)>=0};ae.isInteger=ae.isint=function(){return this.e>this.d.length-2};ae.isNegative=ae.isneg=function(){return this.s<0};ae.isPositive=ae.ispos=function(){return this.s>0};ae.isZero=function(){return this.s===0};ae.lessThan=ae.lt=function(e){return this.cmp(e)<0};ae.lessThanOrEqualTo=ae.lte=function(e){return this.cmp(e)<1};ae.logarithm=ae.log=function(e){var t,n=this,a=n.constructor,o=a.precision,s=o+5;if(e===void 0)e=new a(10);else if(e=new a(e),e.s<1||e.eq(dn))throw Error(Dn+"NaN");if(n.s<1)throw Error(Dn+(n.s?"NaN":"-Infinity"));return n.eq(dn)?new a(0):(We=!1,t=kr(Vl(n,s),Vl(e,s),s),We=!0,$e(t,o))};ae.minus=ae.sub=function(e){var t=this;return e=new t.constructor(e),t.s==e.s?MO(t,e):CO(t,(e.s=-e.s,e))};ae.modulo=ae.mod=function(e){var t,n=this,a=n.constructor,o=a.precision;if(e=new a(e),!e.s)throw Error(Dn+"NaN");return n.s?(We=!1,t=kr(n,e,0,1).times(e),We=!0,n.minus(t)):$e(new a(n),o)};ae.naturalExponential=ae.exp=function(){return TO(this)};ae.naturalLogarithm=ae.ln=function(){return Vl(this)};ae.negated=ae.neg=function(){var e=new this.constructor(this);return e.s=-e.s||0,e};ae.plus=ae.add=function(e){var t=this;return e=new t.constructor(e),t.s==e.s?CO(t,e):MO(t,(e.s=-e.s,e))};ae.precision=ae.sd=function(e){var t,n,a,o=this;if(e!==void 0&&e!==!!e&&e!==1&&e!==0)throw Error(Za+e);if(t=ut(o)+1,a=o.d.length-1,n=a*Ge+1,a=o.d[a],a){for(;a%10==0;a/=10)n--;for(a=o.d[0];a>=10;a/=10)n++}return e&&t>n?t:n};ae.squareRoot=ae.sqrt=function(){var e,t,n,a,o,s,d,f=this,p=f.constructor;if(f.s<1){if(!f.s)return new p(0);throw Error(Dn+"NaN")}for(e=ut(f),We=!1,o=Math.sqrt(+f),o==0||o==1/0?(t=Fn(f.d),(t.length+e)%2==0&&(t+="0"),o=Math.sqrt(t),e=xo((e+1)/2)-(e<0||e%2),o==1/0?t="5e"+e:(t=o.toExponential(),t=t.slice(0,t.indexOf("e")+1)+e),a=new p(t)):a=new p(o.toString()),n=p.precision,o=d=n+3;;)if(s=a,a=s.plus(kr(f,s,d+2)).times(.5),Fn(s.d).slice(0,d)===(t=Fn(a.d)).slice(0,d)){if(t=t.slice(d-3,d+1),o==d&&t=="4999"){if($e(s,n+1,0),s.times(s).eq(f)){a=s;break}}else if(t!="9999")break;d+=4}return We=!0,$e(a,n)};ae.times=ae.mul=function(e){var t,n,a,o,s,d,f,p,h,m=this,v=m.constructor,x=m.d,b=(e=new v(e)).d;if(!m.s||!e.s)return new v(0);for(e.s*=m.s,n=m.e+e.e,p=x.length,h=b.length,p<h&&(s=x,x=b,b=s,d=p,p=h,h=d),s=[],d=p+h,a=d;a--;)s.push(0);for(a=h;--a>=0;){for(t=0,o=p+a;o>a;)f=s[o]+b[a]*x[o-a-1]+t,s[o--]=f%bt|0,t=f/bt|0;s[o]=(s[o]+t)%bt|0}for(;!s[--d];)s.pop();return t?++n:s.shift(),e.d=s,e.e=n,We?$e(e,v.precision):e};ae.toDecimalPlaces=ae.todp=function(e,t){var n=this,a=n.constructor;return n=new a(n),e===void 0?n:(nr(e,0,yo),t===void 0?t=a.rounding:nr(t,0,8),$e(n,e+ut(n)+1,t))};ae.toExponential=function(e,t){var n,a=this,o=a.constructor;return e===void 0?n=ti(a,!0):(nr(e,0,yo),t===void 0?t=o.rounding:nr(t,0,8),a=$e(new o(a),e+1,t),n=ti(a,!0,e+1)),n};ae.toFixed=function(e,t){var n,a,o=this,s=o.constructor;return e===void 0?ti(o):(nr(e,0,yo),t===void 0?t=s.rounding:nr(t,0,8),a=$e(new s(o),e+ut(o)+1,t),n=ti(a.abs(),!1,e+ut(a)+1),o.isneg()&&!o.isZero()?"-"+n:n)};ae.toInteger=ae.toint=function(){var e=this,t=e.constructor;return $e(new t(e),ut(e)+1,t.rounding)};ae.toNumber=function(){return+this};ae.toPower=ae.pow=function(e){var t,n,a,o,s,d,f=this,p=f.constructor,h=12,m=+(e=new p(e));if(!e.s)return new p(dn);if(f=new p(f),!f.s){if(e.s<1)throw Error(Dn+"Infinity");return f}if(f.eq(dn))return f;if(a=p.precision,e.eq(dn))return $e(f,a);if(t=e.e,n=e.d.length-1,d=t>=n,s=f.s,d){if((n=m<0?-m:m)<=EO){for(o=new p(dn),t=Math.ceil(a/Ge+4),We=!1;n%2&&(o=o.times(f),Hj(o.d,t)),n=xo(n/2),n!==0;)f=f.times(f),Hj(f.d,t);return We=!0,e.s<0?new p(dn).div(o):$e(o,a)}}else if(s<0)throw Error(Dn+"NaN");return s=s<0&&e.d[Math.max(t,n)]&1?-1:1,f.s=1,We=!1,o=e.times(Vl(f,a+h)),We=!0,o=TO(o),o.s=s,o};ae.toPrecision=function(e,t){var n,a,o=this,s=o.constructor;return e===void 0?(n=ut(o),a=ti(o,n<=s.toExpNeg||n>=s.toExpPos)):(nr(e,1,yo),t===void 0?t=s.rounding:nr(t,0,8),o=$e(new s(o),e,t),n=ut(o),a=ti(o,e<=n||n<=s.toExpNeg,e)),a};ae.toSignificantDigits=ae.tosd=function(e,t){var n=this,a=n.constructor;return e===void 0?(e=a.precision,t=a.rounding):(nr(e,1,yo),t===void 0?t=a.rounding:nr(t,0,8)),$e(new a(n),e,t)};ae.toString=ae.valueOf=ae.val=ae.toJSON=ae[Symbol.for("nodejs.util.inspect.custom")]=function(){var e=this,t=ut(e),n=e.constructor;return ti(e,t<=n.toExpNeg||t>=n.toExpPos)};function CO(e,t){var n,a,o,s,d,f,p,h,m=e.constructor,v=m.precision;if(!e.s||!t.s)return t.s||(t=new m(e)),We?$e(t,v):t;if(p=e.d,h=t.d,d=e.e,o=t.e,p=p.slice(),s=d-o,s){for(s<0?(a=p,s=-s,f=h.length):(a=h,o=d,f=p.length),d=Math.ceil(v/Ge),f=d>f?d+1:f+1,s>f&&(s=f,a.length=1),a.reverse();s--;)a.push(0);a.reverse()}for(f=p.length,s=h.length,f-s<0&&(s=f,a=h,h=p,p=a),n=0;s;)n=(p[--s]=p[s]+h[s]+n)/bt|0,p[s]%=bt;for(n&&(p.unshift(n),++o),f=p.length;p[--f]==0;)p.pop();return t.d=p,t.e=o,We?$e(t,v):t}function nr(e,t,n){if(e!==~~e||e<t||e>n)throw Error(Za+e)}function Fn(e){var t,n,a,o=e.length-1,s="",d=e[0];if(o>0){for(s+=d,t=1;t<o;t++)a=e[t]+"",n=Ge-a.length,n&&(s+=da(n)),s+=a;d=e[t],a=d+"",n=Ge-a.length,n&&(s+=da(n))}else if(d===0)return"0";for(;d%10===0;)d/=10;return s+d}var kr=function(){function e(a,o){var s,d=0,f=a.length;for(a=a.slice();f--;)s=a[f]*o+d,a[f]=s%bt|0,d=s/bt|0;return d&&a.unshift(d),a}function t(a,o,s,d){var f,p;if(s!=d)p=s>d?1:-1;else for(f=p=0;f<s;f++)if(a[f]!=o[f]){p=a[f]>o[f]?1:-1;break}return p}function n(a,o,s){for(var d=0;s--;)a[s]-=d,d=a[s]<o[s]?1:0,a[s]=d*bt+a[s]-o[s];for(;!a[0]&&a.length>1;)a.shift()}return function(a,o,s,d){var f,p,h,m,v,x,b,w,j,A,k,N,C,D,M,R,B,Z,W=a.constructor,se=a.s==o.s?1:-1,ee=a.d,te=o.d;if(!a.s)return new W(a);if(!o.s)throw Error(Dn+"Division by zero");for(p=a.e-o.e,B=te.length,M=ee.length,b=new W(se),w=b.d=[],h=0;te[h]==(ee[h]||0);)++h;if(te[h]>(ee[h]||0)&&--p,s==null?N=s=W.precision:d?N=s+(ut(a)-ut(o))+1:N=s,N<0)return new W(0);if(N=N/Ge+2|0,h=0,B==1)for(m=0,te=te[0],N++;(h<M||m)&&N--;h++)C=m*bt+(ee[h]||0),w[h]=C/te|0,m=C%te|0;else{for(m=bt/(te[0]+1)|0,m>1&&(te=e(te,m),ee=e(ee,m),B=te.length,M=ee.length),D=B,j=ee.slice(0,B),A=j.length;A<B;)j[A++]=0;Z=te.slice(),Z.unshift(0),R=te[0],te[1]>=bt/2&&++R;do m=0,f=t(te,j,B,A),f<0?(k=j[0],B!=A&&(k=k*bt+(j[1]||0)),m=k/R|0,m>1?(m>=bt&&(m=bt-1),v=e(te,m),x=v.length,A=j.length,f=t(v,j,x,A),f==1&&(m--,n(v,B<x?Z:te,x))):(m==0&&(f=m=1),v=te.slice()),x=v.length,x<A&&v.unshift(0),n(j,v,A),f==-1&&(A=j.length,f=t(te,j,B,A),f<1&&(m++,n(j,B<A?Z:te,A))),A=j.length):f===0&&(m++,j=[0]),w[h++]=m,f&&j[0]?j[A++]=ee[D]||0:(j=[ee[D]],A=1);while((D++<M||j[0]!==void 0)&&N--)}return w[0]||w.shift(),b.e=p,$e(b,d?s+ut(b)+1:s)}}();function TO(e,t){var n,a,o,s,d,f,p=0,h=0,m=e.constructor,v=m.precision;if(ut(e)>16)throw Error(x0+ut(e));if(!e.s)return new m(dn);for(We=!1,f=v,d=new m(.03125);e.abs().gte(.1);)e=e.times(d),h+=5;for(a=Math.log($a(2,h))/Math.LN10*2+5|0,f+=a,n=o=s=new m(dn),m.precision=f;;){if(o=$e(o.times(e),f),n=n.times(++p),d=s.plus(kr(o,n,f)),Fn(d.d).slice(0,f)===Fn(s.d).slice(0,f)){for(;h--;)s=$e(s.times(s),f);return m.precision=v,t==null?(We=!0,$e(s,v)):s}s=d}}function ut(e){for(var t=e.e*Ge,n=e.d[0];n>=10;n/=10)t++;return t}function Fp(e,t,n){if(t>e.LN10.sd())throw We=!0,n&&(e.precision=n),Error(Dn+"LN10 precision limit exceeded");return $e(new e(e.LN10),t)}function da(e){for(var t="";e--;)t+="0";return t}function Vl(e,t){var n,a,o,s,d,f,p,h,m,v=1,x=10,b=e,w=b.d,j=b.constructor,A=j.precision;if(b.s<1)throw Error(Dn+(b.s?"NaN":"-Infinity"));if(b.eq(dn))return new j(0);if(t==null?(We=!1,h=A):h=t,b.eq(10))return t==null&&(We=!0),Fp(j,h);if(h+=x,j.precision=h,n=Fn(w),a=n.charAt(0),s=ut(b),Math.abs(s)<15e14){for(;a<7&&a!=1||a==1&&n.charAt(1)>3;)b=b.times(e),n=Fn(b.d),a=n.charAt(0),v++;s=ut(b),a>1?(b=new j("0."+n),s++):b=new j(a+"."+n.slice(1))}else return p=Fp(j,h+2,A).times(s+""),b=Vl(new j(a+"."+n.slice(1)),h-x).plus(p),j.precision=A,t==null?(We=!0,$e(b,A)):b;for(f=d=b=kr(b.minus(dn),b.plus(dn),h),m=$e(b.times(b),h),o=3;;){if(d=$e(d.times(m),h),p=f.plus(kr(d,new j(o),h)),Fn(p.d).slice(0,h)===Fn(f.d).slice(0,h))return f=f.times(2),s!==0&&(f=f.plus(Fp(j,h+2,A).times(s+""))),f=kr(f,new j(v),h),j.precision=A,t==null?(We=!0,$e(f,A)):f;f=p,o+=2}}function Ij(e,t){var n,a,o;for((n=t.indexOf("."))>-1&&(t=t.replace(".","")),(a=t.search(/e/i))>0?(n<0&&(n=a),n+=+t.slice(a+1),t=t.substring(0,a)):n<0&&(n=t.length),a=0;t.charCodeAt(a)===48;)++a;for(o=t.length;t.charCodeAt(o-1)===48;)--o;if(t=t.slice(a,o),t){if(o-=a,n=n-a-1,e.e=xo(n/Ge),e.d=[],a=(n+1)%Ge,n<0&&(a+=Ge),a<o){for(a&&e.d.push(+t.slice(0,a)),o-=Ge;a<o;)e.d.push(+t.slice(a,a+=Ge));t=t.slice(a),a=Ge-t.length}else a-=o;for(;a--;)t+="0";if(e.d.push(+t),We&&(e.e>ju||e.e<-ju))throw Error(x0+n)}else e.s=0,e.e=0,e.d=[0];return e}function $e(e,t,n){var a,o,s,d,f,p,h,m,v=e.d;for(d=1,s=v[0];s>=10;s/=10)d++;if(a=t-d,a<0)a+=Ge,o=t,h=v[m=0];else{if(m=Math.ceil((a+1)/Ge),s=v.length,m>=s)return e;for(h=s=v[m],d=1;s>=10;s/=10)d++;a%=Ge,o=a-Ge+d}if(n!==void 0&&(s=$a(10,d-o-1),f=h/s%10|0,p=t<0||v[m+1]!==void 0||h%s,p=n<4?(f||p)&&(n==0||n==(e.s<0?3:2)):f>5||f==5&&(n==4||p||n==6&&(a>0?o>0?h/$a(10,d-o):0:v[m-1])%10&1||n==(e.s<0?8:7))),t<1||!v[0])return p?(s=ut(e),v.length=1,t=t-s-1,v[0]=$a(10,(Ge-t%Ge)%Ge),e.e=xo(-t/Ge)||0):(v.length=1,v[0]=e.e=e.s=0),e;if(a==0?(v.length=m,s=1,m--):(v.length=m+1,s=$a(10,Ge-a),v[m]=o>0?(h/$a(10,d-o)%$a(10,o)|0)*s:0),p)for(;;)if(m==0){(v[0]+=s)==bt&&(v[0]=1,++e.e);break}else{if(v[m]+=s,v[m]!=bt)break;v[m--]=0,s=1}for(a=v.length;v[--a]===0;)v.pop();if(We&&(e.e>ju||e.e<-ju))throw Error(x0+ut(e));return e}function MO(e,t){var n,a,o,s,d,f,p,h,m,v,x=e.constructor,b=x.precision;if(!e.s||!t.s)return t.s?t.s=-t.s:t=new x(e),We?$e(t,b):t;if(p=e.d,v=t.d,a=t.e,h=e.e,p=p.slice(),d=h-a,d){for(m=d<0,m?(n=p,d=-d,f=v.length):(n=v,a=h,f=p.length),o=Math.max(Math.ceil(b/Ge),f)+2,d>o&&(d=o,n.length=1),n.reverse(),o=d;o--;)n.push(0);n.reverse()}else{for(o=p.length,f=v.length,m=o<f,m&&(f=o),o=0;o<f;o++)if(p[o]!=v[o]){m=p[o]<v[o];break}d=0}for(m&&(n=p,p=v,v=n,t.s=-t.s),f=p.length,o=v.length-f;o>0;--o)p[f++]=0;for(o=v.length;o>d;){if(p[--o]<v[o]){for(s=o;s&&p[--s]===0;)p[s]=bt-1;--p[s],p[o]+=bt}p[o]-=v[o]}for(;p[--f]===0;)p.pop();for(;p[0]===0;p.shift())--a;return p[0]?(t.d=p,t.e=a,We?$e(t,b):t):new x(0)}function ti(e,t,n){var a,o=ut(e),s=Fn(e.d),d=s.length;return t?(n&&(a=n-d)>0?s=s.charAt(0)+"."+s.slice(1)+da(a):d>1&&(s=s.charAt(0)+"."+s.slice(1)),s=s+(o<0?"e":"e+")+o):o<0?(s="0."+da(-o-1)+s,n&&(a=n-d)>0&&(s+=da(a))):o>=d?(s+=da(o+1-d),n&&(a=n-o-1)>0&&(s=s+"."+da(a))):((a=o+1)<d&&(s=s.slice(0,a)+"."+s.slice(a)),n&&(a=n-d)>0&&(o+1===d&&(s+="."),s+=da(a))),e.s<0?"-"+s:s}function Hj(e,t){if(e.length>t)return e.length=t,!0}function _O(e){var t,n,a;function o(s){var d=this;if(!(d instanceof o))return new o(s);if(d.constructor=o,s instanceof o){d.s=s.s,d.e=s.e,d.d=(s=s.d)?s.slice():s;return}if(typeof s=="number"){if(s*0!==0)throw Error(Za+s);if(s>0)d.s=1;else if(s<0)s=-s,d.s=-1;else{d.s=0,d.e=0,d.d=[0];return}if(s===~~s&&s<1e7){d.e=0,d.d=[s];return}return Ij(d,s.toString())}else if(typeof s!="string")throw Error(Za+s);if(s.charCodeAt(0)===45?(s=s.slice(1),d.s=-1):d.s=1,L6.test(s))Ij(d,s);else throw Error(Za+s)}if(o.prototype=ae,o.ROUND_UP=0,o.ROUND_DOWN=1,o.ROUND_CEIL=2,o.ROUND_FLOOR=3,o.ROUND_HALF_UP=4,o.ROUND_HALF_DOWN=5,o.ROUND_HALF_EVEN=6,o.ROUND_HALF_CEIL=7,o.ROUND_HALF_FLOOR=8,o.clone=_O,o.config=o.set=U6,e===void 0&&(e={}),e)for(a=["precision","rounding","toExpNeg","toExpPos","LN10"],t=0;t<a.length;)e.hasOwnProperty(n=a[t++])||(e[n]=this[n]);return o.config(e),o}function U6(e){if(!e||typeof e!="object")throw Error(Dn+"Object expected");var t,n,a,o=["precision",1,yo,"rounding",0,8,"toExpNeg",-1/0,0,"toExpPos",0,1/0];for(t=0;t<o.length;t+=3)if((a=e[n=o[t]])!==void 0)if(xo(a)===a&&a>=o[t+1]&&a<=o[t+2])this[n]=a;else throw Error(Za+n+": "+a);if((a=e[n="LN10"])!==void 0)if(a==Math.LN10)this[n]=new this(a);else throw Error(Za+n+": "+a);return this}var b0=_O(B6);dn=new b0(1);const Re=b0;var q6=e=>e,DO={},PO=e=>e===DO,Yj=e=>function t(){return arguments.length===0||arguments.length===1&&PO(arguments.length<=0?void 0:arguments[0])?t:e(...arguments)},RO=(e,t)=>e===1?t:Yj(function(){for(var n=arguments.length,a=new Array(n),o=0;o<n;o++)a[o]=arguments[o];var s=a.filter(d=>d!==DO).length;return s>=e?t(...a):RO(e-s,Yj(function(){for(var d=arguments.length,f=new Array(d),p=0;p<d;p++)f[p]=arguments[p];var h=a.map(m=>PO(m)?f.shift():m);return t(...h,...f)}))}),ed=e=>RO(e.length,e),Zm=(e,t)=>{for(var n=[],a=e;a<t;++a)n[a-e]=a;return n},$6=ed((e,t)=>Array.isArray(t)?t.map(e):Object.keys(t).map(n=>t[n]).map(e)),I6=function(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];if(!n.length)return q6;var o=n.reverse(),s=o[0],d=o.slice(1);return function(){return d.reduce((f,p)=>p(f),s(...arguments))}},Fm=e=>Array.isArray(e)?e.reverse():e.split("").reverse().join(""),zO=e=>{var t=null,n=null;return function(){for(var a=arguments.length,o=new Array(a),s=0;s<a;s++)o[s]=arguments[s];return t&&o.every((d,f)=>{var p;return d===((p=t)===null||p===void 0?void 0:p[f])})||(t=o,n=e(...o)),n}};function BO(e){var t;return e===0?t=1:t=Math.floor(new Re(e).abs().log(10).toNumber())+1,t}function LO(e,t,n){for(var a=new Re(e),o=0,s=[];a.lt(t)&&o<1e5;)s.push(a.toNumber()),a=a.add(n),o++;return s}ed((e,t,n)=>{var a=+e,o=+t;return a+n*(o-a)});ed((e,t,n)=>{var a=t-+e;return a=a||1/0,(n-e)/a});ed((e,t,n)=>{var a=t-+e;return a=a||1/0,Math.max(0,Math.min(1,(n-e)/a))});var UO=e=>{var[t,n]=e,[a,o]=[t,n];return t>n&&([a,o]=[n,t]),[a,o]},qO=(e,t,n)=>{if(e.lte(0))return new Re(0);var a=BO(e.toNumber()),o=new Re(10).pow(a),s=e.div(o),d=a!==1?.05:.1,f=new Re(Math.ceil(s.div(d).toNumber())).add(n).mul(d),p=f.mul(o);return t?new Re(p.toNumber()):new Re(Math.ceil(p.toNumber()))},H6=(e,t,n)=>{var a=new Re(1),o=new Re(e);if(!o.isint()&&n){var s=Math.abs(e);s<1?(a=new Re(10).pow(BO(e)-1),o=new Re(Math.floor(o.div(a).toNumber())).mul(a)):s>1&&(o=new Re(Math.floor(e)))}else e===0?o=new Re(Math.floor((t-1)/2)):n||(o=new Re(Math.floor(e)));var d=Math.floor((t-1)/2),f=I6($6(p=>o.add(new Re(p-d).mul(a)).toNumber()),Zm);return f(0,t)},$O=function(t,n,a,o){var s=arguments.length>4&&arguments[4]!==void 0?arguments[4]:0;if(!Number.isFinite((n-t)/(a-1)))return{step:new Re(0),tickMin:new Re(0),tickMax:new Re(0)};var d=qO(new Re(n).sub(t).div(a-1),o,s),f;t<=0&&n>=0?f=new Re(0):(f=new Re(t).add(n).div(2),f=f.sub(new Re(f).mod(d)));var p=Math.ceil(f.sub(t).div(d).toNumber()),h=Math.ceil(new Re(n).sub(f).div(d).toNumber()),m=p+h+1;return m>a?$O(t,n,a,o,s+1):(m<a&&(h=n>0?h+(a-m):h,p=n>0?p:p+(a-m)),{step:d,tickMin:f.sub(new Re(p).mul(d)),tickMax:f.add(new Re(h).mul(d))})};function Y6(e){var[t,n]=e,a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:6,o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,s=Math.max(a,2),[d,f]=UO([t,n]);if(d===-1/0||f===1/0){var p=f===1/0?[d,...Zm(0,a-1).map(()=>1/0)]:[...Zm(0,a-1).map(()=>-1/0),f];return t>n?Fm(p):p}if(d===f)return H6(d,a,o);var{step:h,tickMin:m,tickMax:v}=$O(d,f,s,o,0),x=LO(m,v.add(new Re(.1).mul(h)),h);return t>n?Fm(x):x}function K6(e,t){var[n,a]=e,o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,[s,d]=UO([n,a]);if(s===-1/0||d===1/0)return[n,a];if(s===d)return[s];var f=Math.max(t,2),p=qO(new Re(d).sub(s).div(f-1),o,0),h=[...LO(new Re(s),new Re(d),p),d];return o===!1&&(h=h.map(m=>Math.round(m))),n>a?Fm(h):h}var G6=zO(Y6),V6=zO(K6),IO=e=>e.rootProps.maxBarSize,X6=e=>e.rootProps.barGap,HO=e=>e.rootProps.barCategoryGap,W6=e=>e.rootProps.barSize,td=e=>e.rootProps.stackOffset,j0=e=>e.options.chartName,w0=e=>e.rootProps.syncId,YO=e=>e.rootProps.syncMethod,S0=e=>e.options.eventEmitter,br={allowDuplicatedCategory:!0,angleAxisId:0,reversed:!1,scale:"auto",tick:!0,type:"category"},cn={allowDataOverflow:!1,allowDuplicatedCategory:!0,radiusAxisId:0,scale:"auto",tick:!0,tickCount:5,type:"number"},nd=(e,t)=>{if(!(!e||!t))return e!=null&&e.reversed?[t[1],t[0]]:t},Z6={allowDataOverflow:!1,allowDecimals:!1,allowDuplicatedCategory:!1,dataKey:void 0,domain:void 0,id:br.angleAxisId,includeHidden:!1,name:void 0,reversed:br.reversed,scale:br.scale,tick:br.tick,tickCount:void 0,ticks:void 0,type:br.type,unit:void 0},F6={allowDataOverflow:cn.allowDataOverflow,allowDecimals:!1,allowDuplicatedCategory:cn.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:cn.radiusAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:cn.scale,tick:cn.tick,tickCount:cn.tickCount,ticks:void 0,type:cn.type,unit:void 0},Q6={allowDataOverflow:!1,allowDecimals:!1,allowDuplicatedCategory:br.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:br.angleAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:br.scale,tick:br.tick,tickCount:void 0,ticks:void 0,type:"number",unit:void 0},J6={allowDataOverflow:cn.allowDataOverflow,allowDecimals:!1,allowDuplicatedCategory:cn.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:cn.radiusAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:cn.scale,tick:cn.tick,tickCount:cn.tickCount,ticks:void 0,type:"category",unit:void 0},A0=(e,t)=>e.polarAxis.angleAxis[t]!=null?e.polarAxis.angleAxis[t]:e.layout.layoutType==="radial"?Q6:Z6,O0=(e,t)=>e.polarAxis.radiusAxis[t]!=null?e.polarAxis.radiusAxis[t]:e.layout.layoutType==="radial"?J6:F6,rd=e=>e.polarOptions,k0=K([Pr,Rr,jt],I4),KO=K([rd,k0],(e,t)=>{if(e!=null)return Hn(e.innerRadius,t,0)}),GO=K([rd,k0],(e,t)=>{if(e!=null)return Hn(e.outerRadius,t,t*.8)}),ez=e=>{if(e==null)return[0,0];var{startAngle:t,endAngle:n}=e;return[t,n]},VO=K([rd],ez);K([A0,VO],nd);var XO=K([k0,KO,GO],(e,t,n)=>{if(!(e==null||t==null||n==null))return[t,n]});K([O0,XO],nd);var tz=K([Ie,rd,KO,GO,Pr,Rr],(e,t,n,a,o,s)=>{if(!(e!=="centric"&&e!=="radial"||t==null||n==null||a==null)){var{cx:d,cy:f,startAngle:p,endAngle:h}=t;return{cx:Hn(d,o,o/2),cy:Hn(f,s,s/2),innerRadius:n,outerRadius:a,startAngle:p,endAngle:h,clockWise:!1}}}),St=(e,t)=>t,ad=(e,t,n)=>n;function Kj(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function wu(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Kj(Object(n),!0).forEach(function(a){nz(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Kj(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function nz(e,t,n){return(t=rz(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function rz(e){var t=az(e,"string");return typeof t=="symbol"?t:t+""}function az(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Qm=[0,"auto"],ln={allowDataOverflow:!1,allowDecimals:!0,allowDuplicatedCategory:!0,angle:0,dataKey:void 0,domain:void 0,height:30,hide:!0,id:0,includeHidden:!1,interval:"preserveEnd",minTickGap:5,mirror:!1,name:void 0,orientation:"bottom",padding:{left:0,right:0},reversed:!1,scale:"auto",tick:!0,tickCount:5,tickFormatter:void 0,ticks:void 0,type:"category",unit:void 0},Br=(e,t)=>{var n=e.cartesianAxis.xAxis[t];return n??ln},sn={allowDataOverflow:!1,allowDecimals:!0,allowDuplicatedCategory:!0,angle:0,dataKey:void 0,domain:Qm,hide:!0,id:0,includeHidden:!1,interval:"preserveEnd",minTickGap:5,mirror:!1,name:void 0,orientation:"left",padding:{top:0,bottom:0},reversed:!1,scale:"auto",tick:!0,tickCount:5,tickFormatter:void 0,ticks:void 0,type:"number",unit:void 0,width:Ku},xa=(e,t)=>{var n=e.cartesianAxis.yAxis[t];return n??sn},iz={domain:[0,"auto"],includeHidden:!1,reversed:!1,allowDataOverflow:!1,allowDuplicatedCategory:!1,dataKey:void 0,id:0,name:"",range:[64,64],scale:"auto",type:"number",unit:""},N0=(e,t)=>{var n=e.cartesianAxis.zAxis[t];return n??iz},Zt=(e,t,n)=>{switch(t){case"xAxis":return Br(e,n);case"yAxis":return xa(e,n);case"zAxis":return N0(e,n);case"angleAxis":return A0(e,n);case"radiusAxis":return O0(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},oz=(e,t,n)=>{switch(t){case"xAxis":return Br(e,n);case"yAxis":return xa(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},ls=(e,t,n)=>{switch(t){case"xAxis":return Br(e,n);case"yAxis":return xa(e,n);case"angleAxis":return A0(e,n);case"radiusAxis":return O0(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},WO=e=>e.graphicalItems.countOfBars>0;function ZO(e,t){return n=>{switch(e){case"xAxis":return"xAxisId"in n&&n.xAxisId===t;case"yAxis":return"yAxisId"in n&&n.yAxisId===t;case"zAxis":return"zAxisId"in n&&n.zAxisId===t;case"angleAxis":return"angleAxisId"in n&&n.angleAxisId===t;case"radiusAxis":return"radiusAxisId"in n&&n.radiusAxisId===t;default:return!1}}}var E0=e=>e.graphicalItems.cartesianItems,lz=K([St,ad],ZO),FO=(e,t,n)=>e.filter(n).filter(a=>(t==null?void 0:t.includeHidden)===!0?!0:!a.hide),ss=K([E0,Zt,lz],FO),QO=e=>e.filter(t=>t.stackId===void 0),sz=K([ss],QO),JO=e=>e.map(t=>t.data).filter(Boolean).flat(1),cz=K([ss],JO),ek=(e,t)=>{var{chartData:n=[],dataStartIndex:a,dataEndIndex:o}=t;return e.length>0?e:n.slice(a,o+1)},id=K([cz,NO],ek),tk=(e,t,n)=>(t==null?void 0:t.dataKey)!=null?e.map(a=>({value:hn(a,t.dataKey)})):n.length>0?n.map(a=>a.dataKey).flatMap(a=>e.map(o=>({value:hn(o,a)}))):e.map(a=>({value:a})),od=K([id,Zt,ss],tk);function nk(e,t){switch(e){case"xAxis":return t.direction==="x";case"yAxis":return t.direction==="y";default:return!1}}function li(e){return e.filter(t=>er(t)||t instanceof Date).map(Number).filter(t=>pn(t)===!1)}function uz(e,t,n){return!n||typeof t!="number"||pn(t)?[]:n.length?li(n.flatMap(a=>{var o=hn(e,a.dataKey),s,d;if(Array.isArray(o)?[s,d]=o:s=d=o,!(!vn(s)||!vn(d)))return[t-s,t+d]})):[]}var rk=(e,t,n)=>{var a={},o=t.reduce((s,d)=>(d.stackId==null||(s[d.stackId]==null&&(s[d.stackId]=[]),s[d.stackId].push(d)),s),a);return Object.fromEntries(Object.entries(o).map(s=>{var[d,f]=s,p=f.map(h=>h.dataKey);return[d,{stackedData:aD(e,p,n),graphicalItems:f}]}))},Jm=K([id,ss,td],rk),ak=(e,t,n)=>{var{dataStartIndex:a,dataEndIndex:o}=t;if(n!=="zAxis"){var s=sD(e,a,o);if(!(s!=null&&s[0]===0&&s[1]===0))return s}},dz=K([Jm,oi,St],ak),ik=(e,t,n,a)=>n.length>0?e.flatMap(o=>n.flatMap(s=>{var d,f,p=(d=s.errorBars)===null||d===void 0?void 0:d.filter(m=>nk(a,m)),h=hn(o,(f=t.dataKey)!==null&&f!==void 0?f:s.dataKey);return{value:h,errorDomain:uz(o,h,p)}})).filter(Boolean):(t==null?void 0:t.dataKey)!=null?e.map(o=>({value:hn(o,t.dataKey),errorDomain:[]})):e.map(o=>({value:o,errorDomain:[]})),fz=K(id,Zt,sz,St,ik);function hz(e){var{value:t}=e;if(er(t)||t instanceof Date)return t}var pz=e=>{var t=e.flatMap(a=>[a.value,a.errorDomain]).flat(1),n=li(t);if(n.length!==0)return[Math.min(...n),Math.max(...n)]},mz=(e,t,n)=>{var a=e.map(hz).filter(o=>o!=null);return n&&(t.dataKey==null||t.allowDuplicatedCategory&&ES(a))?GA(0,e.length):t.allowDuplicatedCategory?a:Array.from(new Set(a))},C0=e=>{var t;if(e==null||!("domain"in e))return Qm;if(e.domain!=null)return e.domain;if(e.ticks!=null){if(e.type==="number"){var n=li(e.ticks);return[Math.min(...n),Math.max(...n)]}if(e.type==="category")return e.ticks.map(String)}return(t=e==null?void 0:e.domain)!==null&&t!==void 0?t:Qm},T0=function(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];var o=n.filter(Boolean);if(o.length!==0){var s=o.flat(),d=Math.min(...s),f=Math.max(...s);return[d,f]}},ok=e=>e.referenceElements.dots,bo=(e,t,n)=>e.filter(a=>a.ifOverflow==="extendDomain").filter(a=>t==="xAxis"?a.xAxisId===n:a.yAxisId===n),gz=K([ok,St,ad],bo),lk=e=>e.referenceElements.areas,vz=K([lk,St,ad],bo),sk=e=>e.referenceElements.lines,yz=K([sk,St,ad],bo),ck=(e,t)=>{var n=li(e.map(a=>t==="xAxis"?a.x:a.y));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},xz=K(gz,St,ck),uk=(e,t)=>{var n=li(e.flatMap(a=>[t==="xAxis"?a.x1:a.y1,t==="xAxis"?a.x2:a.y2]));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},bz=K([vz,St],uk),dk=(e,t)=>{var n=li(e.map(a=>t==="xAxis"?a.x:a.y));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},jz=K(yz,St,dk),wz=K(xz,jz,bz,(e,t,n)=>T0(e,n,t)),Sz=K([Zt],C0),fk=(e,t,n,a,o)=>{var s=R6(t,e.allowDataOverflow);return s??z6(t,T0(n,o,pz(a)),e.allowDataOverflow)},Az=K([Zt,Sz,dz,fz,wz],fk),Oz=[0,1],hk=(e,t,n,a,o,s,d)=>{if(!(e==null||n==null||n.length===0)){var{dataKey:f,type:p}=e,h=ri(t,s);return h&&f==null?GA(0,n.length):p==="category"?mz(a,e,h):o==="expand"?Oz:d}},M0=K([Zt,Ie,id,od,td,St,Az],hk),pk=(e,t,n,a,o)=>{if(e!=null){var{scale:s,type:d}=e;if(s==="auto")return t==="radial"&&o==="radiusAxis"?"band":t==="radial"&&o==="angleAxis"?"linear":d==="category"&&a&&(a.indexOf("LineChart")>=0||a.indexOf("AreaChart")>=0||a.indexOf("ComposedChart")>=0&&!n)?"point":d==="category"?"band":"linear";if(typeof s=="string"){var f="scale".concat(es(s));return f in Pl?f:"point"}}},cs=K([Zt,Ie,WO,j0,St],pk);function kz(e){if(e!=null){if(e in Pl)return Pl[e]();var t="scale".concat(es(e));if(t in Pl)return Pl[t]()}}function _0(e,t,n,a){if(!(n==null||a==null)){if(typeof e.scale=="function")return e.scale.copy().domain(n).range(a);var o=kz(t);if(o!=null){var s=o.domain(n).range(a);return J4(s),s}}}var mk=(e,t,n)=>{var a=C0(t);if(!(n!=="auto"&&n!=="linear")){if(t!=null&&t.tickCount&&Array.isArray(a)&&(a[0]==="auto"||a[1]==="auto")&&uo(e))return G6(e,t.tickCount,t.allowDecimals);if(t!=null&&t.tickCount&&t.type==="number"&&uo(e))return V6(e,t.tickCount,t.allowDecimals)}},D0=K([M0,ls,cs],mk),gk=(e,t,n,a)=>{if(a!=="angleAxis"&&(e==null?void 0:e.type)==="number"&&uo(t)&&Array.isArray(n)&&n.length>0){var o=t[0],s=n[0],d=t[1],f=n[n.length-1];return[Math.min(o,s),Math.max(d,f)]}return t},Nz=K([Zt,M0,D0,St],gk),Ez=K(od,Zt,(e,t)=>{if(!(!t||t.type!=="number")){var n=1/0,a=Array.from(li(e.map(f=>f.value))).sort((f,p)=>f-p);if(a.length<2)return 1/0;var o=a[a.length-1]-a[0];if(o===0)return 1/0;for(var s=0;s<a.length-1;s++){var d=a[s+1]-a[s];n=Math.min(n,d)}return n/o}}),vk=K(Ez,Ie,HO,jt,(e,t,n,a)=>a,(e,t,n,a,o)=>{if(!vn(e))return 0;var s=t==="vertical"?a.height:a.width;if(o==="gap")return e*s/2;if(o==="no-gap"){var d=Hn(n,e*s),f=e*s/2;return f-d-(f-d)/s*d}return 0}),Cz=(e,t)=>{var n=Br(e,t);return n==null||typeof n.padding!="string"?0:vk(e,"xAxis",t,n.padding)},Tz=(e,t)=>{var n=xa(e,t);return n==null||typeof n.padding!="string"?0:vk(e,"yAxis",t,n.padding)},Mz=K(Br,Cz,(e,t)=>{var n,a;if(e==null)return{left:0,right:0};var{padding:o}=e;return typeof o=="string"?{left:t,right:t}:{left:((n=o.left)!==null&&n!==void 0?n:0)+t,right:((a=o.right)!==null&&a!==void 0?a:0)+t}}),_z=K(xa,Tz,(e,t)=>{var n,a;if(e==null)return{top:0,bottom:0};var{padding:o}=e;return typeof o=="string"?{top:t,bottom:t}:{top:((n=o.top)!==null&&n!==void 0?n:0)+t,bottom:((a=o.bottom)!==null&&a!==void 0?a:0)+t}}),Dz=K([jt,Mz,Vu,Gu,(e,t,n)=>n],(e,t,n,a,o)=>{var{padding:s}=a;return o?[s.left,n.width-s.right]:[e.left+t.left,e.left+e.width-t.right]}),Pz=K([jt,Ie,_z,Vu,Gu,(e,t,n)=>n],(e,t,n,a,o,s)=>{var{padding:d}=o;return s?[a.height-d.bottom,d.top]:t==="horizontal"?[e.top+e.height-n.bottom,e.top+n.top]:[e.top+n.top,e.top+e.height-n.bottom]}),us=(e,t,n,a)=>{var o;switch(t){case"xAxis":return Dz(e,n,a);case"yAxis":return Pz(e,n,a);case"zAxis":return(o=N0(e,n))===null||o===void 0?void 0:o.range;case"angleAxis":return VO(e);case"radiusAxis":return XO(e,n);default:return}},yk=K([Zt,us],nd),jo=K([Zt,cs,Nz,yk],_0);K(ss,St,(e,t)=>e.flatMap(n=>{var a;return(a=n.errorBars)!==null&&a!==void 0?a:[]}).filter(n=>nk(t,n)));function xk(e,t){return e.id<t.id?-1:e.id>t.id?1:0}var ld=(e,t)=>t,sd=(e,t,n)=>n,Rz=K(Ig,ld,sd,(e,t,n)=>e.filter(a=>a.orientation===t).filter(a=>a.mirror===n).sort(xk)),zz=K(Hg,ld,sd,(e,t,n)=>e.filter(a=>a.orientation===t).filter(a=>a.mirror===n).sort(xk)),bk=(e,t)=>({width:e.width,height:t.height}),Bz=(e,t)=>{var n=typeof t.width=="number"?t.width:Ku;return{width:n,height:e.height}},jk=K(jt,Br,bk),Lz=(e,t,n)=>{switch(t){case"top":return e.top;case"bottom":return n-e.bottom;default:return 0}},Uz=(e,t,n)=>{switch(t){case"left":return e.left;case"right":return n-e.right;default:return 0}},qz=K(Rr,jt,Rz,ld,sd,(e,t,n,a,o)=>{var s={},d;return n.forEach(f=>{var p=bk(t,f);d==null&&(d=Lz(t,a,e));var h=a==="top"&&!o||a==="bottom"&&o;s[f.id]=d-Number(h)*p.height,d+=(h?-1:1)*p.height}),s}),$z=K(Pr,jt,zz,ld,sd,(e,t,n,a,o)=>{var s={},d;return n.forEach(f=>{var p=Bz(t,f);d==null&&(d=Uz(t,a,e));var h=a==="left"&&!o||a==="right"&&o;s[f.id]=d-Number(h)*p.width,d+=(h?-1:1)*p.width}),s}),Iz=(e,t)=>{var n=jt(e),a=Br(e,t);if(a!=null){var o=qz(e,a.orientation,a.mirror),s=o[t];return s==null?{x:n.left,y:0}:{x:n.left,y:s}}},Hz=(e,t)=>{var n=jt(e),a=xa(e,t);if(a!=null){var o=$z(e,a.orientation,a.mirror),s=o[t];return s==null?{x:0,y:n.top}:{x:s,y:n.top}}},wk=K(jt,xa,(e,t)=>{var n=typeof t.width=="number"?t.width:Ku;return{width:n,height:e.height}}),Gj=(e,t,n)=>{switch(t){case"xAxis":return jk(e,n).width;case"yAxis":return wk(e,n).height;default:return}},Sk=(e,t,n,a)=>{if(n!=null){var{allowDuplicatedCategory:o,type:s,dataKey:d}=n,f=ri(e,a),p=t.map(h=>h.value);if(d&&f&&s==="category"&&o&&ES(p))return p}},P0=K([Ie,od,Zt,St],Sk),Ak=(e,t,n,a)=>{if(!(n==null||n.dataKey==null)){var{type:o,scale:s}=n,d=ri(e,a);if(d&&(o==="number"||s!=="auto"))return t.map(f=>f.value)}},R0=K([Ie,od,ls,St],Ak),Vj=K([Ie,oz,cs,jo,P0,R0,us,D0,St],(e,t,n,a,o,s,d,f,p)=>{if(t==null)return null;var h=ri(e,p);return{angle:t.angle,interval:t.interval,minTickGap:t.minTickGap,orientation:t.orientation,tick:t.tick,tickCount:t.tickCount,tickFormatter:t.tickFormatter,ticks:t.ticks,type:t.type,unit:t.unit,axisType:p,categoricalDomain:s,duplicateDomain:o,isCategorical:h,niceTicks:f,range:d,realScaleType:n,scale:a}}),Yz=(e,t,n,a,o,s,d,f,p)=>{if(!(t==null||a==null)){var h=ri(e,p),{type:m,ticks:v,tickCount:x}=t,b=n==="scaleBand"&&typeof a.bandwidth=="function"?a.bandwidth()/2:2,w=m==="category"&&a.bandwidth?a.bandwidth()/b:0;w=p==="angleAxis"&&s!=null&&s.length>=2?Vt(s[0]-s[1])*2*w:w;var j=v||o;if(j){var A=j.map((k,N)=>{var C=d?d.indexOf(k):k;return{index:N,coordinate:a(C)+w,value:k,offset:w}});return A.filter(k=>!pn(k.coordinate))}return h&&f?f.map((k,N)=>({coordinate:a(k)+w,value:k,index:N,offset:w})):a.ticks?a.ticks(x).map(k=>({coordinate:a(k)+w,value:k,offset:w})):a.domain().map((k,N)=>({coordinate:a(k)+w,value:d?d[k]:k,index:N,offset:w}))}},Ok=K([Ie,ls,cs,jo,D0,us,P0,R0,St],Yz),Kz=(e,t,n,a,o,s,d)=>{if(!(t==null||n==null||a==null||a[0]===a[1])){var f=ri(e,d),{tickCount:p}=t,h=0;return h=d==="angleAxis"&&(a==null?void 0:a.length)>=2?Vt(a[0]-a[1])*2*h:h,f&&s?s.map((m,v)=>({coordinate:n(m)+h,value:m,index:v,offset:h})):n.ticks?n.ticks(p).map(m=>({coordinate:n(m)+h,value:m,offset:h})):n.domain().map((m,v)=>({coordinate:n(m)+h,value:o?o[m]:m,index:v,offset:h}))}},fo=K([Ie,ls,jo,us,P0,R0,St],Kz),ma=K(Zt,jo,(e,t)=>{if(!(e==null||t==null))return wu(wu({},e),{},{scale:t})}),Gz=K([Zt,cs,M0,yk],_0);K((e,t,n)=>N0(e,n),Gz,(e,t)=>{if(!(e==null||t==null))return wu(wu({},e),{},{scale:t})});var Vz=K([Ie,Ig,Hg],(e,t,n)=>{switch(e){case"horizontal":return t.some(a=>a.reversed)?"right-to-left":"left-to-right";case"vertical":return n.some(a=>a.reversed)?"bottom-to-top":"top-to-bottom";case"centric":case"radial":return"left-to-right";default:return}}),kk=e=>e.options.defaultTooltipEventType,Nk=e=>e.options.validateTooltipEventTypes;function Ek(e,t,n){if(e==null)return t;var a=e?"axis":"item";return n==null?t:n.includes(a)?a:t}function z0(e,t){var n=kk(e),a=Nk(e);return Ek(t,n,a)}function Xz(e){return ue(t=>z0(t,e))}var Ck=(e,t)=>{var n,a=Number(t);if(!(pn(a)||t==null))return a>=0?e==null||(n=e[a])===null||n===void 0?void 0:n.value:void 0},Wz=e=>e.tooltip.settings,ha={active:!1,index:null,dataKey:void 0,coordinate:void 0},Zz={itemInteraction:{click:ha,hover:ha},axisInteraction:{click:ha,hover:ha},keyboardInteraction:ha,syncInteraction:{active:!1,index:null,dataKey:void 0,label:void 0,coordinate:void 0},tooltipItemPayloads:[],settings:{shared:void 0,trigger:"hover",axisId:0,active:!1,defaultIndex:void 0}},Tk=Pn({name:"tooltip",initialState:Zz,reducers:{addTooltipEntrySettings(e,t){e.tooltipItemPayloads.push(t.payload)},removeTooltipEntrySettings(e,t){var n=Or(e).tooltipItemPayloads.indexOf(t.payload);n>-1&&e.tooltipItemPayloads.splice(n,1)},setTooltipSettingsState(e,t){e.settings=t.payload},setActiveMouseOverItemIndex(e,t){e.syncInteraction.active=!1,e.keyboardInteraction.active=!1,e.itemInteraction.hover.active=!0,e.itemInteraction.hover.index=t.payload.activeIndex,e.itemInteraction.hover.dataKey=t.payload.activeDataKey,e.itemInteraction.hover.coordinate=t.payload.activeCoordinate},mouseLeaveChart(e){e.itemInteraction.hover.active=!1,e.axisInteraction.hover.active=!1},mouseLeaveItem(e){e.itemInteraction.hover.active=!1},setActiveClickItemIndex(e,t){e.syncInteraction.active=!1,e.itemInteraction.click.active=!0,e.keyboardInteraction.active=!1,e.itemInteraction.click.index=t.payload.activeIndex,e.itemInteraction.click.dataKey=t.payload.activeDataKey,e.itemInteraction.click.coordinate=t.payload.activeCoordinate},setMouseOverAxisIndex(e,t){e.syncInteraction.active=!1,e.axisInteraction.hover.active=!0,e.keyboardInteraction.active=!1,e.axisInteraction.hover.index=t.payload.activeIndex,e.axisInteraction.hover.dataKey=t.payload.activeDataKey,e.axisInteraction.hover.coordinate=t.payload.activeCoordinate},setMouseClickAxisIndex(e,t){e.syncInteraction.active=!1,e.keyboardInteraction.active=!1,e.axisInteraction.click.active=!0,e.axisInteraction.click.index=t.payload.activeIndex,e.axisInteraction.click.dataKey=t.payload.activeDataKey,e.axisInteraction.click.coordinate=t.payload.activeCoordinate},setSyncInteraction(e,t){e.syncInteraction=t.payload},setKeyboardInteraction(e,t){e.keyboardInteraction.active=t.payload.active,e.keyboardInteraction.index=t.payload.activeIndex,e.keyboardInteraction.coordinate=t.payload.activeCoordinate,e.keyboardInteraction.dataKey=t.payload.activeDataKey}}}),{addTooltipEntrySettings:Fz,removeTooltipEntrySettings:Qz,setTooltipSettingsState:Jz,setActiveMouseOverItemIndex:Mk,mouseLeaveItem:eB,mouseLeaveChart:_k,setActiveClickItemIndex:tB,setMouseOverAxisIndex:Dk,setMouseClickAxisIndex:nB,setSyncInteraction:eg,setKeyboardInteraction:tg}=Tk.actions,rB=Tk.reducer;function Xj(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function $c(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Xj(Object(n),!0).forEach(function(a){aB(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Xj(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function aB(e,t,n){return(t=iB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function iB(e){var t=oB(e,"string");return typeof t=="symbol"?t:t+""}function oB(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function lB(e,t,n){return t==="axis"?n==="click"?e.axisInteraction.click:e.axisInteraction.hover:n==="click"?e.itemInteraction.click:e.itemInteraction.hover}function sB(e){return e.index!=null}var Pk=(e,t,n,a)=>{if(t==null)return ha;var o=lB(e,t,n);if(o==null)return ha;if(o.active)return o;if(e.keyboardInteraction.active)return e.keyboardInteraction;if(e.syncInteraction.active&&e.syncInteraction.index!=null)return e.syncInteraction;var s=e.settings.active===!0;if(sB(o)){if(s)return $c($c({},o),{},{active:!0})}else if(a!=null)return{active:!0,coordinate:void 0,dataKey:void 0,index:a};return $c($c({},ha),{},{coordinate:o.coordinate})},B0=(e,t)=>{var n=e==null?void 0:e.index;if(n==null)return null;var a=Number(n);if(!vn(a))return n;var o=0,s=1/0;return t.length>0&&(s=t.length-1),String(Math.max(o,Math.min(a,s)))},Rk=(e,t,n,a,o,s,d,f)=>{if(!(s==null||f==null)){var p=d[0],h=p==null?void 0:f(p.positions,s);if(h!=null)return h;var m=o==null?void 0:o[Number(s)];if(m)switch(n){case"horizontal":return{x:m.coordinate,y:(a.top+t)/2};default:return{x:(a.left+e)/2,y:m.coordinate}}}},zk=(e,t,n,a)=>{if(t==="axis")return e.tooltipItemPayloads;if(e.tooltipItemPayloads.length===0)return[];var o;return n==="hover"?o=e.itemInteraction.hover.dataKey:o=e.itemInteraction.click.dataKey,o==null&&a!=null?[e.tooltipItemPayloads[0]]:e.tooltipItemPayloads.filter(s=>{var d;return((d=s.settings)===null||d===void 0?void 0:d.dataKey)===o})},ds=e=>e.options.tooltipPayloadSearcher,wo=e=>e.tooltip;function Wj(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Zj(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Wj(Object(n),!0).forEach(function(a){cB(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Wj(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function cB(e,t,n){return(t=uB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function uB(e){var t=dB(e,"string");return typeof t=="symbol"?t:t+""}function dB(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function fB(e,t,n){return Array.isArray(e)&&e&&t+n!==0?e.slice(t,n+1):e}function hB(e,t){return e??t}var Bk=(e,t,n,a,o,s,d)=>{if(!(t==null||s==null)){var{chartData:f,computedData:p,dataStartIndex:h,dataEndIndex:m}=n,v=[];return e.reduce((x,b)=>{var w,{dataDefinedOnItem:j,settings:A}=b,k=hB(j,f),N=fB(k,h,m),C=(w=A==null?void 0:A.dataKey)!==null&&w!==void 0?w:a==null?void 0:a.dataKey,D=A==null?void 0:A.nameKey,M;if(a!=null&&a.dataKey&&Array.isArray(N)&&!Array.isArray(N[0])&&d==="axis"?M=HT(N,a.dataKey,o):M=s(N,t,p,D),Array.isArray(M))M.forEach(B=>{var Z=Zj(Zj({},A),{},{name:B.name,unit:B.unit,color:void 0,fill:void 0});x.push(T2({tooltipEntrySettings:Z,dataKey:B.dataKey,payload:B.payload,value:hn(B.payload,B.dataKey),name:B.name}))});else{var R;x.push(T2({tooltipEntrySettings:A,dataKey:C,payload:M,value:hn(M,C),name:(R=hn(M,D))!==null&&R!==void 0?R:A==null?void 0:A.name}))}return x},v)}},At=e=>{var t=Ie(e);return t==="horizontal"?"xAxis":t==="vertical"?"yAxis":t==="centric"?"angleAxis":"radiusAxis"},So=e=>e.tooltip.settings.axisId,_t=e=>{var t=At(e),n=So(e);return ls(e,t,n)},L0=K([_t,Ie,WO,j0,At],pk),pB=K([e=>e.graphicalItems.cartesianItems,e=>e.graphicalItems.polarItems],(e,t)=>[...e,...t]),mB=K([At,So],ZO),cd=K([pB,_t,mB],FO),gB=K([cd],JO),si=K([gB,oi],ek),U0=K([si,_t,cd],tk),vB=K([_t],C0),yB=K([si,cd,td],rk),xB=K([yB,oi,At],ak),bB=K([cd],QO),jB=K([si,_t,bB,At],ik),wB=K([ok,At,So],bo),SB=K([wB,At],ck),AB=K([lk,At,So],bo),OB=K([AB,At],uk),kB=K([sk,At,So],bo),NB=K([kB,At],dk),EB=K([SB,NB,OB],T0),CB=K([_t,vB,xB,jB,EB],fk),Lk=K([_t,Ie,si,U0,td,At,CB],hk),TB=K([Lk,_t,L0],mk),MB=K([_t,Lk,TB,At],gk),Uk=e=>{var t=At(e),n=So(e),a=!1;return us(e,t,n,a)},qk=K([_t,Uk],nd),$k=K([_t,L0,MB,qk],_0),_B=K([Ie,U0,_t,At],Sk),DB=K([Ie,U0,_t,At],Ak),PB=(e,t,n,a,o,s,d,f)=>{if(t){var{type:p}=t,h=ri(e,f);if(a){var m=n==="scaleBand"&&a.bandwidth?a.bandwidth()/2:2,v=p==="category"&&a.bandwidth?a.bandwidth()/m:0;return v=f==="angleAxis"&&o!=null&&(o==null?void 0:o.length)>=2?Vt(o[0]-o[1])*2*v:v,h&&d?d.map((x,b)=>({coordinate:a(x)+v,value:x,index:b,offset:v})):a.domain().map((x,b)=>({coordinate:a(x)+v,value:s?s[x]:x,index:b,offset:v}))}}},Lr=K([Ie,_t,L0,$k,Uk,_B,DB,At],PB),q0=K([kk,Nk,Wz],(e,t,n)=>Ek(n.shared,e,t)),Ik=e=>e.tooltip.settings.trigger,$0=e=>e.tooltip.settings.defaultIndex,ud=K([wo,q0,Ik,$0],Pk),ho=K([ud,si],B0),Hk=K([Lr,ho],Ck),Yk=K([ud],e=>{if(e)return e.dataKey}),Kk=K([wo,q0,Ik,$0],zk),RB=K([Pr,Rr,Ie,jt,Lr,$0,Kk,ds],Rk),zB=K([ud,RB],(e,t)=>e!=null&&e.coordinate?e.coordinate:t),BB=K([ud],e=>e.active),LB=K([Kk,ho,oi,_t,Hk,ds,q0],Bk);K([LB],e=>{if(e!=null){var t=e.map(n=>n.payload).filter(n=>n!=null);return Array.from(new Set(t))}});function Fj(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Qj(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Fj(Object(n),!0).forEach(function(a){UB(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Fj(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function UB(e,t,n){return(t=qB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function qB(e){var t=$B(e,"string");return typeof t=="symbol"?t:t+""}function $B(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var IB=()=>ue(_t),HB=()=>{var e=IB(),t=ue(Lr),n=ue($k);return $g(Qj(Qj({},e),{},{scale:n}),t)},YB=()=>ue(j0),I0=(e,t)=>t,Gk=(e,t,n)=>n,H0=(e,t,n,a)=>a,KB=K(Lr,e=>Lu(e,t=>t.coordinate)),Y0=K([wo,I0,Gk,H0],Pk),Vk=K([Y0,si],B0),GB=(e,t,n)=>{if(t!=null){var a=wo(e);return t==="axis"?n==="hover"?a.axisInteraction.hover.dataKey:a.axisInteraction.click.dataKey:n==="hover"?a.itemInteraction.hover.dataKey:a.itemInteraction.click.dataKey}},Xk=K([wo,I0,Gk,H0],zk),Su=K([Pr,Rr,Ie,jt,Lr,H0,Xk,ds],Rk),VB=K([Y0,Su],(e,t)=>{var n;return(n=e.coordinate)!==null&&n!==void 0?n:t}),Wk=K(Lr,Vk,Ck),XB=K([Xk,Vk,oi,_t,Wk,ds,I0],Bk),WB=K([Y0],e=>({isActive:e.active,activeIndex:e.index})),ZB=(e,t,n,a,o,s,d,f)=>{if(!(!e||!t||!a||!o||!s)){var p=cD(e.chartX,e.chartY,t,n,f);if(p){var h=dD(p,t),m=F4(h,d,s,a,o),v=uD(t,s,m,p);return{activeIndex:String(m),activeCoordinate:v}}}};function ng(){return ng=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},ng.apply(null,arguments)}function Jj(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Ic(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Jj(Object(n),!0).forEach(function(a){FB(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Jj(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function FB(e,t,n){return(t=QB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function QB(e){var t=JB(e,"string");return typeof t=="symbol"?t:t+""}function JB(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function eL(e){var{coordinate:t,payload:n,index:a,offset:o,tooltipAxisBandSize:s,layout:d,cursor:f,tooltipEventType:p,chartName:h}=e,m=t,v=n,x=a;if(!f||!m||h!=="ScatterChart"&&p!=="axis")return null;var b,w;if(h==="ScatterChart")b=m,w=h8;else if(h==="BarChart")b=p8(d,m,o,s),w=IA;else if(d==="radial"){var{cx:j,cy:A,radius:k,startAngle:N,endAngle:C}=HA(m);b={cx:j,cy:A,startAngle:N,endAngle:C,innerRadius:k,outerRadius:k},w=KA}else b={points:eP(d,m,o)},w=a8;var D=typeof f=="object"&&"className"in f?f.className:void 0,M=Ic(Ic(Ic(Ic({stroke:"#ccc",pointerEvents:"none"},o),b),Xe(f,!1)),{},{payload:v,payloadIndex:x,className:Ke("recharts-tooltip-cursor",D)});return S.isValidElement(f)?S.cloneElement(f,M):S.createElement(w,M)}function tL(e){var t=HB(),n=zA(),a=Vg(),o=YB();return S.createElement(eL,ng({},e,{coordinate:e.coordinate,index:e.index,payload:e.payload,offset:n,layout:a,tooltipAxisBandSize:t,chartName:o}))}var Zk=S.createContext(null),nL=()=>S.useContext(Zk),Qp={exports:{}},ew;function rL(){return ew||(ew=1,function(e){var t=Object.prototype.hasOwnProperty,n="~";function a(){}Object.create&&(a.prototype=Object.create(null),new a().__proto__||(n=!1));function o(p,h,m){this.fn=p,this.context=h,this.once=m||!1}function s(p,h,m,v,x){if(typeof m!="function")throw new TypeError("The listener must be a function");var b=new o(m,v||p,x),w=n?n+h:h;return p._events[w]?p._events[w].fn?p._events[w]=[p._events[w],b]:p._events[w].push(b):(p._events[w]=b,p._eventsCount++),p}function d(p,h){--p._eventsCount===0?p._events=new a:delete p._events[h]}function f(){this._events=new a,this._eventsCount=0}f.prototype.eventNames=function(){var h=[],m,v;if(this._eventsCount===0)return h;for(v in m=this._events)t.call(m,v)&&h.push(n?v.slice(1):v);return Object.getOwnPropertySymbols?h.concat(Object.getOwnPropertySymbols(m)):h},f.prototype.listeners=function(h){var m=n?n+h:h,v=this._events[m];if(!v)return[];if(v.fn)return[v.fn];for(var x=0,b=v.length,w=new Array(b);x<b;x++)w[x]=v[x].fn;return w},f.prototype.listenerCount=function(h){var m=n?n+h:h,v=this._events[m];return v?v.fn?1:v.length:0},f.prototype.emit=function(h,m,v,x,b,w){var j=n?n+h:h;if(!this._events[j])return!1;var A=this._events[j],k=arguments.length,N,C;if(A.fn){switch(A.once&&this.removeListener(h,A.fn,void 0,!0),k){case 1:return A.fn.call(A.context),!0;case 2:return A.fn.call(A.context,m),!0;case 3:return A.fn.call(A.context,m,v),!0;case 4:return A.fn.call(A.context,m,v,x),!0;case 5:return A.fn.call(A.context,m,v,x,b),!0;case 6:return A.fn.call(A.context,m,v,x,b,w),!0}for(C=1,N=new Array(k-1);C<k;C++)N[C-1]=arguments[C];A.fn.apply(A.context,N)}else{var D=A.length,M;for(C=0;C<D;C++)switch(A[C].once&&this.removeListener(h,A[C].fn,void 0,!0),k){case 1:A[C].fn.call(A[C].context);break;case 2:A[C].fn.call(A[C].context,m);break;case 3:A[C].fn.call(A[C].context,m,v);break;case 4:A[C].fn.call(A[C].context,m,v,x);break;default:if(!N)for(M=1,N=new Array(k-1);M<k;M++)N[M-1]=arguments[M];A[C].fn.apply(A[C].context,N)}}return!0},f.prototype.on=function(h,m,v){return s(this,h,m,v,!1)},f.prototype.once=function(h,m,v){return s(this,h,m,v,!0)},f.prototype.removeListener=function(h,m,v,x){var b=n?n+h:h;if(!this._events[b])return this;if(!m)return d(this,b),this;var w=this._events[b];if(w.fn)w.fn===m&&(!x||w.once)&&(!v||w.context===v)&&d(this,b);else{for(var j=0,A=[],k=w.length;j<k;j++)(w[j].fn!==m||x&&!w[j].once||v&&w[j].context!==v)&&A.push(w[j]);A.length?this._events[b]=A.length===1?A[0]:A:d(this,b)}return this},f.prototype.removeAllListeners=function(h){var m;return h?(m=n?n+h:h,this._events[m]&&d(this,m)):(this._events=new a,this._eventsCount=0),this},f.prototype.off=f.prototype.removeListener,f.prototype.addListener=f.prototype.on,f.prefixed=n,f.EventEmitter=f,e.exports=f}(Qp)),Qp.exports}var aL=rL();const iL=_r(aL);var Xl=new iL,rg="recharts.syncEvent.tooltip",tw="recharts.syncEvent.brush";function oL(e,t){if(t){var n=Number.parseInt(t,10);if(!pn(n))return e==null?void 0:e[n]}}var lL={chartName:"",tooltipPayloadSearcher:void 0,eventEmitter:void 0,defaultTooltipEventType:"axis"},Fk=Pn({name:"options",initialState:lL,reducers:{createEventEmitter:e=>{e.eventEmitter==null&&(e.eventEmitter=Symbol("rechartsEventEmitter"))}}}),sL=Fk.reducer,{createEventEmitter:cL}=Fk.actions;function uL(e){return e.tooltip.syncInteraction}var dL={chartData:void 0,computedData:void 0,dataStartIndex:0,dataEndIndex:0},Qk=Pn({name:"chartData",initialState:dL,reducers:{setChartData(e,t){if(e.chartData=t.payload,t.payload==null){e.dataStartIndex=0,e.dataEndIndex=0;return}t.payload.length>0&&e.dataEndIndex!==t.payload.length-1&&(e.dataEndIndex=t.payload.length-1)},setComputedData(e,t){e.computedData=t.payload},setDataStartEndIndexes(e,t){var{startIndex:n,endIndex:a}=t.payload;n!=null&&(e.dataStartIndex=n),a!=null&&(e.dataEndIndex=a)}}}),{setChartData:nw,setDataStartEndIndexes:fL,setComputedData:kI}=Qk.actions,hL=Qk.reducer,Jk=()=>{};function pL(){var e=ue(w0),t=ue(S0),n=rt(),a=ue(YO),o=ue(Lr),s=Vg(),d=Yg(),f=ue(p=>p.rootProps.className);S.useEffect(()=>{if(e==null)return Jk;var p=(h,m,v)=>{if(t!==v&&e===h){if(a==="index"){n(m);return}if(o!=null){var x;if(typeof a=="function"){var b={activeTooltipIndex:m.payload.index==null?void 0:Number(m.payload.index),isTooltipActive:m.payload.active,activeIndex:m.payload.index==null?void 0:Number(m.payload.index),activeLabel:m.payload.label,activeDataKey:m.payload.dataKey,activeCoordinate:m.payload.coordinate},w=a(o,b);x=o[w]}else a==="value"&&(x=o.find(R=>String(R.value)===m.payload.label));var{coordinate:j}=m.payload;if(x==null||m.payload.active===!1||j==null||d==null){n(eg({active:!1,coordinate:void 0,dataKey:void 0,index:null,label:void 0}));return}var{x:A,y:k}=j,N=Math.min(A,d.x+d.width),C=Math.min(k,d.y+d.height),D={x:s==="horizontal"?x.coordinate:N,y:s==="horizontal"?C:x.coordinate},M=eg({active:m.payload.active,coordinate:D,dataKey:m.payload.dataKey,index:String(x.index),label:m.payload.label});n(M)}}};return Xl.on(rg,p),()=>{Xl.off(rg,p)}},[f,n,t,e,a,o,s,d])}function mL(){var e=ue(w0),t=ue(S0),n=rt();S.useEffect(()=>{if(e==null)return Jk;var a=(o,s,d)=>{t!==d&&e===o&&n(fL(s))};return Xl.on(tw,a),()=>{Xl.off(tw,a)}},[n,t,e])}function gL(){var e=rt();S.useEffect(()=>{e(cL())},[e]),pL(),mL()}function vL(e,t,n,a,o,s){var d=ue(x=>GB(x,e,t)),f=ue(S0),p=ue(w0),h=ue(YO),m=ue(uL),v=m==null?void 0:m.active;S.useEffect(()=>{if(!v&&p!=null&&f!=null){var x=eg({active:s,coordinate:n,dataKey:d,index:o,label:typeof a=="number"?String(a):a});Xl.emit(rg,p,x,f)}},[v,n,d,o,a,f,p,h,s])}function rw(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function aw(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?rw(Object(n),!0).forEach(function(a){yL(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):rw(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function yL(e,t,n){return(t=xL(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function xL(e){var t=bL(e,"string");return typeof t=="symbol"?t:t+""}function bL(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function jL(e){return e.dataKey}function wL(e,t){return S.isValidElement(e)?S.cloneElement(e,t):typeof e=="function"?S.createElement(e,t):S.createElement(YD,t)}var iw=[],SL={allowEscapeViewBox:{x:!1,y:!1},animationDuration:400,animationEasing:"ease",axisId:0,contentStyle:{},cursor:!0,filterNull:!0,isAnimationActive:!ns.isSsr,itemSorter:"name",itemStyle:{},labelStyle:{},offset:10,reverseDirection:{x:!1,y:!1},separator:" : ",trigger:"hover",useTranslate3d:!1,wrapperStyle:{}};function ow(e){var t=ga(e,SL),{active:n,allowEscapeViewBox:a,animationDuration:o,animationEasing:s,content:d,filterNull:f,isAnimationActive:p,offset:h,payloadUniqBy:m,position:v,reverseDirection:x,useTranslate3d:b,wrapperStyle:w,cursor:j,shared:A,trigger:k,defaultIndex:N,portal:C,axisId:D}=t,M=rt(),R=typeof N=="number"?String(N):N;S.useEffect(()=>{M(Jz({shared:A,trigger:k,axisId:D,active:n,defaultIndex:R}))},[M,A,k,D,n,R]);var B=Yg(),Z=LA(),W=Xz(A),{activeIndex:se,isActive:ee}=ue(ge=>WB(ge,W,k,R)),te=ue(ge=>XB(ge,W,k,R)),ve=ue(ge=>Wk(ge,W,k,R)),be=ue(ge=>VB(ge,W,k,R)),pe=te,H=nL(),Q=n??ee,[re,me]=iA([pe,Q]),T=W==="axis"?ve:void 0;vL(W,k,be,T,se,Q);var q=C??H;if(q==null)return null;var Y=pe??iw;Q||(Y=iw),f&&Y.length&&(Y=eA(pe.filter(ge=>ge.value!=null&&(ge.hide!==!0||t.includeHidden)),m,jL));var F=Y.length>0,ie=S.createElement(FD,{allowEscapeViewBox:a,animationDuration:o,animationEasing:s,isAnimationActive:p,active:Q,coordinate:be,hasPayload:F,offset:h,position:v,reverseDirection:x,useTranslate3d:b,viewBox:B,wrapperStyle:w,lastBoundingBox:re,innerRef:me,hasPortalFromProps:!!C},wL(d,aw(aw({},t),{},{payload:Y,label:T,active:Q,coordinate:be,accessibilityLayer:Z})));return S.createElement(S.Fragment,null,AS.createPortal(ie,q),Q&&S.createElement(tL,{cursor:j,tooltipEventType:W,coordinate:be,payload:pe,index:se}))}var Jp={},em={},tm={},lw;function AL(){return lw||(lw=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a,{signal:o,edges:s}={}){let d,f=null;const p=s!=null&&s.includes("leading"),h=s==null||s.includes("trailing"),m=()=>{f!==null&&(n.apply(d,f),d=void 0,f=null)},v=()=>{h&&m(),j()};let x=null;const b=()=>{x!=null&&clearTimeout(x),x=setTimeout(()=>{x=null,v()},a)},w=()=>{x!==null&&(clearTimeout(x),x=null)},j=()=>{w(),d=void 0,f=null},A=()=>{m()},k=function(...N){if(o!=null&&o.aborted)return;d=this,f=N;const C=x==null;b(),p&&C&&m()};return k.schedule=b,k.cancel=j,k.flush=A,o==null||o.addEventListener("abort",j,{once:!0}),k}e.debounce=t}(tm)),tm}var sw;function OL(){return sw||(sw=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=AL();function n(a,o=0,s={}){typeof s!="object"&&(s={});const{leading:d=!1,trailing:f=!0,maxWait:p}=s,h=Array(2);d&&(h[0]="leading"),f&&(h[1]="trailing");let m,v=null;const x=t.debounce(function(...j){m=a.apply(this,j),v=null},o,{edges:h}),b=function(...j){return p!=null&&(v===null&&(v=Date.now()),Date.now()-v>=p)?(m=a.apply(this,j),v=Date.now(),x.cancel(),x.schedule(),m):(x.apply(this,j),m)},w=()=>(x.flush(),m);return b.cancel=x.cancel,b.flush=w,b}e.debounce=n}(em)),em}var cw;function kL(){return cw||(cw=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=OL();function n(a,o=0,s={}){const{leading:d=!0,trailing:f=!0}=s;return t.debounce(a,o,{leading:d,maxWait:o,trailing:f})}e.throttle=n}(Jp)),Jp}var nm,uw;function NL(){return uw||(uw=1,nm=kL().throttle),nm}var EL=NL();const CL=_r(EL);var Rl=function(t,n){for(var a=arguments.length,o=new Array(a>2?a-2:0),s=2;s<a;s++)o[s-2]=arguments[s]};function dw(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function rm(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?dw(Object(n),!0).forEach(function(a){TL(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):dw(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function TL(e,t,n){return(t=ML(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function ML(e){var t=_L(e,"string");return typeof t=="symbol"?t:t+""}function _L(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var fw=S.forwardRef((e,t)=>{var{aspect:n,initialDimension:a={width:-1,height:-1},width:o="100%",height:s="100%",minWidth:d=0,minHeight:f,maxHeight:p,children:h,debounce:m=0,id:v,className:x,onResize:b,style:w={}}=e,j=S.useRef(null),A=S.useRef();A.current=b,S.useImperativeHandle(t,()=>j.current);var[k,N]=S.useState({containerWidth:a.width,containerHeight:a.height}),C=S.useCallback((M,R)=>{N(B=>{var Z=Math.round(M),W=Math.round(R);return B.containerWidth===Z&&B.containerHeight===W?B:{containerWidth:Z,containerHeight:W}})},[]);S.useEffect(()=>{var M=W=>{var se,{width:ee,height:te}=W[0].contentRect;C(ee,te),(se=A.current)===null||se===void 0||se.call(A,ee,te)};m>0&&(M=CL(M,m,{trailing:!0,leading:!1}));var R=new ResizeObserver(M),{width:B,height:Z}=j.current.getBoundingClientRect();return C(B,Z),R.observe(j.current),()=>{R.disconnect()}},[C,m]);var D=S.useMemo(()=>{var{containerWidth:M,containerHeight:R}=k;if(M<0||R<0)return null;Rl(Ia(o)||Ia(s),`The width(%s) and height(%s) are both fixed numbers,
       maybe you don't need to use a ResponsiveContainer.`,o,s),Rl(!n||n>0,"The aspect(%s) must be greater than zero.",n);var B=Ia(o)?M:o,Z=Ia(s)?R:s;return n&&n>0&&(B?Z=B/n:Z&&(B=Z*n),p&&Z>p&&(Z=p)),Rl(B>0||Z>0,`The width(%s) and height(%s) of chart should be greater than 0,
       please check the style of container, or the props width(%s) and height(%s),
       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the
       height and width.`,B,Z,o,s,d,f,n),S.Children.map(h,W=>S.cloneElement(W,{width:B,height:Z,style:rm({width:B,height:Z},W.props.style)}))},[n,h,s,p,f,d,k,o]);return S.createElement("div",{id:v?"".concat(v):void 0,className:Ke("recharts-responsive-container",x),style:rm(rm({},w),{},{width:o,height:s,minWidth:d,minHeight:f,maxHeight:p}),ref:j},S.createElement("div",{style:{width:0,height:0,overflow:"visible"}},D))}),eN=e=>null;eN.displayName="Cell";function hw(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function ag(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?hw(Object(n),!0).forEach(function(a){DL(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):hw(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function DL(e,t,n){return(t=PL(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function PL(e){var t=RL(e,"string");return typeof t=="symbol"?t:t+""}function RL(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Fi={widthCache:{},cacheCount:0},zL=2e3,BL={position:"absolute",top:"-20000px",left:0,padding:0,margin:0,border:"none",whiteSpace:"pre"},pw="recharts_measurement_span";function LL(e){var t=ag({},e);return Object.keys(t).forEach(n=>{t[n]||delete t[n]}),t}var zl=function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(t==null||ns.isSsr)return{width:0,height:0};var a=LL(n),o=JSON.stringify({text:t,copyStyle:a});if(Fi.widthCache[o])return Fi.widthCache[o];try{var s=document.getElementById(pw);s||(s=document.createElement("span"),s.setAttribute("id",pw),s.setAttribute("aria-hidden","true"),document.body.appendChild(s));var d=ag(ag({},BL),a);Object.assign(s.style,d),s.textContent="".concat(t);var f=s.getBoundingClientRect(),p={width:f.width,height:f.height};return Fi.widthCache[o]=p,++Fi.cacheCount>zL&&(Fi.cacheCount=0,Fi.widthCache={}),p}catch{return{width:0,height:0}}},mw=/(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,gw=/(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,UL=/^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,qL=/(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,tN={cm:96/2.54,mm:96/25.4,pt:96/72,pc:96/6,in:96,Q:96/(2.54*40),px:1},$L=Object.keys(tN),Ji="NaN";function IL(e,t){return e*tN[t]}class Gt{static parse(t){var n,[,a,o]=(n=qL.exec(t))!==null&&n!==void 0?n:[];return new Gt(parseFloat(a),o??"")}constructor(t,n){this.num=t,this.unit=n,this.num=t,this.unit=n,pn(t)&&(this.unit=""),n!==""&&!UL.test(n)&&(this.num=NaN,this.unit=""),$L.includes(n)&&(this.num=IL(t,n),this.unit="px")}add(t){return this.unit!==t.unit?new Gt(NaN,""):new Gt(this.num+t.num,this.unit)}subtract(t){return this.unit!==t.unit?new Gt(NaN,""):new Gt(this.num-t.num,this.unit)}multiply(t){return this.unit!==""&&t.unit!==""&&this.unit!==t.unit?new Gt(NaN,""):new Gt(this.num*t.num,this.unit||t.unit)}divide(t){return this.unit!==""&&t.unit!==""&&this.unit!==t.unit?new Gt(NaN,""):new Gt(this.num/t.num,this.unit||t.unit)}toString(){return"".concat(this.num).concat(this.unit)}isNaN(){return pn(this.num)}}function nN(e){if(e.includes(Ji))return Ji;for(var t=e;t.includes("*")||t.includes("/");){var n,[,a,o,s]=(n=mw.exec(t))!==null&&n!==void 0?n:[],d=Gt.parse(a??""),f=Gt.parse(s??""),p=o==="*"?d.multiply(f):d.divide(f);if(p.isNaN())return Ji;t=t.replace(mw,p.toString())}for(;t.includes("+")||/.-\d+(?:\.\d+)?/.test(t);){var h,[,m,v,x]=(h=gw.exec(t))!==null&&h!==void 0?h:[],b=Gt.parse(m??""),w=Gt.parse(x??""),j=v==="+"?b.add(w):b.subtract(w);if(j.isNaN())return Ji;t=t.replace(gw,j.toString())}return t}var vw=/\(([^()]*)\)/;function HL(e){for(var t=e,n;(n=vw.exec(t))!=null;){var[,a]=n;t=t.replace(vw,nN(a))}return t}function YL(e){var t=e.replace(/\s+/g,"");return t=HL(t),t=nN(t),t}function KL(e){try{return YL(e)}catch{return Ji}}function am(e){var t=KL(e.slice(5,-1));return t===Ji?"":t}var GL=["x","y","lineHeight","capHeight","scaleToFit","textAnchor","verticalAnchor","fill"],VL=["dx","dy","angle","className","breakAll"];function ig(){return ig=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},ig.apply(null,arguments)}function yw(e,t){if(e==null)return{};var n,a,o=XL(e,t);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function XL(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var rN=/[ \f\n\r\t\v\u2028\u2029]+/,aN=e=>{var{children:t,breakAll:n,style:a}=e;try{var o=[];ct(t)||(n?o=t.toString().split(""):o=t.toString().split(rN));var s=o.map(f=>({word:f,width:zl(f,a).width})),d=n?0:zl(" ",a).width;return{wordsWithComputedWidth:s,spaceWidth:d}}catch{return null}},WL=(e,t,n,a,o)=>{var{maxLines:s,children:d,style:f,breakAll:p}=e,h=le(s),m=d,v=function(){var ee=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[];return ee.reduce((te,ve)=>{var{word:be,width:pe}=ve,H=te[te.length-1];if(H&&(a==null||o||H.width+pe+n<Number(a)))H.words.push(be),H.width+=pe+n;else{var Q={words:[be],width:pe};te.push(Q)}return te},[])},x=v(t),b=se=>se.reduce((ee,te)=>ee.width>te.width?ee:te);if(!h||o)return x;var w=x.length>s||b(x).width>Number(a);if(!w)return x;for(var j="…",A=se=>{var ee=m.slice(0,se),te=aN({breakAll:p,style:f,children:ee+j}).wordsWithComputedWidth,ve=v(te),be=ve.length>s||b(ve).width>Number(a);return[be,ve]},k=0,N=m.length-1,C=0,D;k<=N&&C<=m.length-1;){var M=Math.floor((k+N)/2),R=M-1,[B,Z]=A(R),[W]=A(M);if(!B&&!W&&(k=M+1),B&&W&&(N=M-1),!B&&W){D=Z;break}C++}return D||x},xw=e=>{var t=ct(e)?[]:e.toString().split(rN);return[{words:t}]},ZL=e=>{var{width:t,scaleToFit:n,children:a,style:o,breakAll:s,maxLines:d}=e;if((t||n)&&!ns.isSsr){var f,p,h=aN({breakAll:s,children:a,style:o});if(h){var{wordsWithComputedWidth:m,spaceWidth:v}=h;f=m,p=v}else return xw(a);return WL({breakAll:s,children:a,maxLines:d,style:o},f,p,t,n)}return xw(a)},bw="#808080",K0=S.forwardRef((e,t)=>{var{x:n=0,y:a=0,lineHeight:o="1em",capHeight:s="0.71em",scaleToFit:d=!1,textAnchor:f="start",verticalAnchor:p="end",fill:h=bw}=e,m=yw(e,GL),v=S.useMemo(()=>ZL({breakAll:m.breakAll,children:m.children,maxLines:m.maxLines,scaleToFit:d,style:m.style,width:m.width}),[m.breakAll,m.children,m.maxLines,d,m.style,m.width]),{dx:x,dy:b,angle:w,className:j,breakAll:A}=m,k=yw(m,VL);if(!er(n)||!er(a))return null;var N=n+(le(x)?x:0),C=a+(le(b)?b:0),D;switch(p){case"start":D=am("calc(".concat(s,")"));break;case"middle":D=am("calc(".concat((v.length-1)/2," * -").concat(o," + (").concat(s," / 2))"));break;default:D=am("calc(".concat(v.length-1," * -").concat(o,")"));break}var M=[];if(d){var R=v[0].width,{width:B}=m;M.push("scale(".concat(le(B)?B/R:1,")"))}return w&&M.push("rotate(".concat(w,", ").concat(N,", ").concat(C,")")),M.length&&(k.transform=M.join(" ")),S.createElement("text",ig({},Xe(k,!0),{ref:t,x:N,y:C,className:Ke("recharts-text",j),textAnchor:f,fill:h.includes("url")?bw:h}),v.map((Z,W)=>{var se=Z.words.join(A?"":" ");return S.createElement("tspan",{x:N,dy:W===0?D:o,key:"".concat(se,"-").concat(W)},se)}))});K0.displayName="Text";var FL=["offset"],QL=["labelRef"];function jw(e,t){if(e==null)return{};var n,a,o=JL(e,t);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function JL(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function ww(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function st(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?ww(Object(n),!0).forEach(function(a){e7(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):ww(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function e7(e,t,n){return(t=t7(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function t7(e){var t=n7(e,"string");return typeof t=="symbol"?t:t+""}function n7(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function jr(){return jr=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},jr.apply(null,arguments)}var r7=e=>{var{value:t,formatter:n}=e,a=ct(e.children)?t:e.children;return typeof n=="function"?n(a):a},G0=e=>e!=null&&typeof e=="function",a7=(e,t)=>{var n=Vt(t-e),a=Math.min(Math.abs(t-e),360);return n*a},i7=(e,t,n)=>{var{position:a,viewBox:o,offset:s,className:d}=e,{cx:f,cy:p,innerRadius:h,outerRadius:m,startAngle:v,endAngle:x,clockWise:b}=o,w=(h+m)/2,j=a7(v,x),A=j>=0?1:-1,k,N;a==="insideStart"?(k=v+A*s,N=b):a==="insideEnd"?(k=x-A*s,N=!b):a==="end"&&(k=x+A*s,N=b),N=j<=0?N:!N;var C=Mt(f,p,w,k),D=Mt(f,p,w,k+(N?1:-1)*359),M="M".concat(C.x,",").concat(C.y,`
    A`).concat(w,",").concat(w,",0,1,").concat(N?0:1,`,
    `).concat(D.x,",").concat(D.y),R=ct(e.id)?Ll("recharts-radial-line-"):e.id;return S.createElement("text",jr({},n,{dominantBaseline:"central",className:Ke("recharts-radial-bar-label",d)}),S.createElement("defs",null,S.createElement("path",{id:R,d:M})),S.createElement("textPath",{xlinkHref:"#".concat(R)},t))},o7=e=>{var{viewBox:t,offset:n,position:a}=e,{cx:o,cy:s,innerRadius:d,outerRadius:f,startAngle:p,endAngle:h}=t,m=(p+h)/2;if(a==="outside"){var{x:v,y:x}=Mt(o,s,f+n,m);return{x:v,y:x,textAnchor:v>=o?"start":"end",verticalAnchor:"middle"}}if(a==="center")return{x:o,y:s,textAnchor:"middle",verticalAnchor:"middle"};if(a==="centerTop")return{x:o,y:s,textAnchor:"middle",verticalAnchor:"start"};if(a==="centerBottom")return{x:o,y:s,textAnchor:"middle",verticalAnchor:"end"};var b=(d+f)/2,{x:w,y:j}=Mt(o,s,b,m);return{x:w,y:j,textAnchor:"middle",verticalAnchor:"middle"}},l7=(e,t)=>{var{parentViewBox:n,offset:a,position:o}=e,{x:s,y:d,width:f,height:p}=t,h=p>=0?1:-1,m=h*a,v=h>0?"end":"start",x=h>0?"start":"end",b=f>=0?1:-1,w=b*a,j=b>0?"end":"start",A=b>0?"start":"end";if(o==="top"){var k={x:s+f/2,y:d-h*a,textAnchor:"middle",verticalAnchor:v};return st(st({},k),n?{height:Math.max(d-n.y,0),width:f}:{})}if(o==="bottom"){var N={x:s+f/2,y:d+p+m,textAnchor:"middle",verticalAnchor:x};return st(st({},N),n?{height:Math.max(n.y+n.height-(d+p),0),width:f}:{})}if(o==="left"){var C={x:s-w,y:d+p/2,textAnchor:j,verticalAnchor:"middle"};return st(st({},C),n?{width:Math.max(C.x-n.x,0),height:p}:{})}if(o==="right"){var D={x:s+f+w,y:d+p/2,textAnchor:A,verticalAnchor:"middle"};return st(st({},D),n?{width:Math.max(n.x+n.width-D.x,0),height:p}:{})}var M=n?{width:f,height:p}:{};return o==="insideLeft"?st({x:s+w,y:d+p/2,textAnchor:A,verticalAnchor:"middle"},M):o==="insideRight"?st({x:s+f-w,y:d+p/2,textAnchor:j,verticalAnchor:"middle"},M):o==="insideTop"?st({x:s+f/2,y:d+m,textAnchor:"middle",verticalAnchor:x},M):o==="insideBottom"?st({x:s+f/2,y:d+p-m,textAnchor:"middle",verticalAnchor:v},M):o==="insideTopLeft"?st({x:s+w,y:d+m,textAnchor:A,verticalAnchor:x},M):o==="insideTopRight"?st({x:s+f-w,y:d+m,textAnchor:j,verticalAnchor:x},M):o==="insideBottomLeft"?st({x:s+w,y:d+p-m,textAnchor:A,verticalAnchor:v},M):o==="insideBottomRight"?st({x:s+f-w,y:d+p-m,textAnchor:j,verticalAnchor:v},M):o&&typeof o=="object"&&(le(o.x)||Ia(o.x))&&(le(o.y)||Ia(o.y))?st({x:s+Hn(o.x,f),y:d+Hn(o.y,p),textAnchor:"end",verticalAnchor:"end"},M):st({x:s+f/2,y:d+p/2,textAnchor:"middle",verticalAnchor:"middle"},M)},s7=e=>"cx"in e&&le(e.cx);function un(e){var{offset:t=5}=e,n=jw(e,FL),a=st({offset:t},n),{viewBox:o,position:s,value:d,children:f,content:p,className:h="",textBreakAll:m,labelRef:v}=a,x=Yg(),b=o||x;if(!b||ct(d)&&ct(f)&&!S.isValidElement(p)&&typeof p!="function")return null;if(S.isValidElement(p)){var{labelRef:w}=a,j=jw(a,QL);return S.cloneElement(p,j)}var A;if(typeof p=="function"){if(A=S.createElement(p,a),S.isValidElement(A))return A}else A=r7(a);var k=s7(b),N=Xe(a,!0);if(k&&(s==="insideStart"||s==="insideEnd"||s==="end"))return i7(a,A,N);var C=k?o7(a):l7(a,b);return S.createElement(K0,jr({ref:v,className:Ke("recharts-label",h)},N,C,{breakAll:m}),A)}un.displayName="Label";var iN=e=>{var{cx:t,cy:n,angle:a,startAngle:o,endAngle:s,r:d,radius:f,innerRadius:p,outerRadius:h,x:m,y:v,top:x,left:b,width:w,height:j,clockWise:A,labelViewBox:k}=e;if(k)return k;if(le(w)&&le(j)){if(le(m)&&le(v))return{x:m,y:v,width:w,height:j};if(le(x)&&le(b))return{x,y:b,width:w,height:j}}if(le(m)&&le(v))return{x:m,y:v,width:0,height:0};if(le(t)&&le(n))return{cx:t,cy:n,startAngle:o||a||0,endAngle:s||a||0,innerRadius:p||0,outerRadius:h||f||d||0,clockWise:A};if(e.viewBox)return e.viewBox},c7=(e,t,n)=>{if(!e)return null;var a={viewBox:t,labelRef:n};return e===!0?S.createElement(un,jr({key:"label-implicit"},a)):er(e)?S.createElement(un,jr({key:"label-implicit",value:e},a)):S.isValidElement(e)?e.type===un?S.cloneElement(e,st({key:"label-implicit"},a)):S.createElement(un,jr({key:"label-implicit",content:e},a)):G0(e)?S.createElement(un,jr({key:"label-implicit",content:e},a)):e&&typeof e=="object"?S.createElement(un,jr({},e,{key:"label-implicit"},a)):null},u7=function(t,n){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0;if(!t||!t.children&&a&&!t.label)return null;var{children:o,labelRef:s}=t,d=iN(t),f=wg(o,un).map((h,m)=>S.cloneElement(h,{viewBox:n||d,key:"label-".concat(m)}));if(!a)return f;var p=c7(t.label,n||d,s);return[p,...f]};un.parseViewBox=iN;un.renderCallByParent=u7;var im={},om={},Sw;function d7(){return Sw||(Sw=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n[n.length-1]}e.last=t}(om)),om}var lm={},Aw;function f7(){return Aw||(Aw=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Array.isArray(n)?n:Array.from(n)}e.toArray=t}(lm)),lm}var Ow;function h7(){return Ow||(Ow=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=d7(),n=f7(),a=Tg();function o(s){if(a.isArrayLike(s))return t.last(n.toArray(s))}e.last=o}(im)),im}var sm,kw;function p7(){return kw||(kw=1,sm=h7().last),sm}var m7=p7();const g7=_r(m7);var v7=["valueAccessor"],y7=["data","dataKey","clockWise","id","textBreakAll"];function Au(){return Au=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Au.apply(null,arguments)}function Nw(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Ew(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Nw(Object(n),!0).forEach(function(a){x7(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Nw(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function x7(e,t,n){return(t=b7(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function b7(e){var t=j7(e,"string");return typeof t=="symbol"?t:t+""}function j7(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Cw(e,t){if(e==null)return{};var n,a,o=w7(e,t);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function w7(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var S7=e=>Array.isArray(e.value)?g7(e.value):e.value;function Fa(e){var{valueAccessor:t=S7}=e,n=Cw(e,v7),{data:a,dataKey:o,clockWise:s,id:d,textBreakAll:f}=n,p=Cw(n,y7);return!a||!a.length?null:S.createElement(tr,{className:"recharts-label-list"},a.map((h,m)=>{var v=ct(o)?t(h,m):hn(h&&h.payload,o),x=ct(d)?{}:{id:"".concat(d,"-").concat(m)};return S.createElement(un,Au({},Xe(h,!0),p,x,{parentViewBox:h.parentViewBox,value:v,textBreakAll:f,viewBox:un.parseViewBox(ct(s)?h:Ew(Ew({},h),{},{clockWise:s})),key:"label-".concat(m),index:m}))}))}Fa.displayName="LabelList";function A7(e,t){return e?e===!0?S.createElement(Fa,{key:"labelList-implicit",data:t}):S.isValidElement(e)||G0(e)?S.createElement(Fa,{key:"labelList-implicit",data:t,content:e}):typeof e=="object"?S.createElement(Fa,Au({data:t},e,{key:"labelList-implicit"})):null:null}function O7(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0;if(!e||!e.children&&n&&!e.label)return null;var{children:a}=e,o=wg(a,Fa).map((d,f)=>S.cloneElement(d,{data:t,key:"labelList-".concat(f)}));if(!n)return o;var s=A7(e.label,t);return[s,...o]}Fa.renderCallByParent=O7;var k7={radiusAxis:{},angleAxis:{}},oN=Pn({name:"polarAxis",initialState:k7,reducers:{addRadiusAxis(e,t){e.radiusAxis[t.payload.id]=t.payload},removeRadiusAxis(e,t){delete e.radiusAxis[t.payload.id]},addAngleAxis(e,t){e.angleAxis[t.payload.id]=t.payload},removeAngleAxis(e,t){delete e.angleAxis[t.payload.id]}}}),{addRadiusAxis:NI,removeRadiusAxis:EI,addAngleAxis:CI,removeAngleAxis:TI}=oN.actions,N7=oN.reducer,E7={countOfBars:0,cartesianItems:[],polarItems:[]},lN=Pn({name:"graphicalItems",initialState:E7,reducers:{addBar(e){e.countOfBars+=1},removeBar(e){e.countOfBars-=1},addCartesianGraphicalItem(e,t){e.cartesianItems.push(t.payload)},replaceCartesianGraphicalItem(e,t){var{prev:n,next:a}=t.payload,o=Or(e).cartesianItems.indexOf(n);o>-1&&(e.cartesianItems[o]=a)},removeCartesianGraphicalItem(e,t){var n=Or(e).cartesianItems.indexOf(t.payload);n>-1&&e.cartesianItems.splice(n,1)},addPolarGraphicalItem(e,t){e.polarItems.push(t.payload)},removePolarGraphicalItem(e,t){var n=Or(e).polarItems.indexOf(t.payload);n>-1&&e.polarItems.splice(n,1)}}}),{addBar:C7,removeBar:T7,addCartesianGraphicalItem:M7,replaceCartesianGraphicalItem:_7,removeCartesianGraphicalItem:D7,addPolarGraphicalItem:MI,removePolarGraphicalItem:_I}=lN.actions,P7=lN.reducer;function Tw(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Mw(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Tw(Object(n),!0).forEach(function(a){R7(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Tw(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function R7(e,t,n){return(t=z7(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function z7(e){var t=B7(e,"string");return typeof t=="symbol"?t:t+""}function B7(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function L7(e){var t=rt(),n=S.useRef(null);return S.useEffect(()=>{var a=Mw(Mw({},e),{},{stackId:_A(e.stackId)});n.current===null?t(M7(a)):n.current!==a&&t(_7({prev:n.current,next:a})),n.current=a},[t,e]),S.useEffect(()=>()=>{n.current&&(t(D7(n.current)),n.current=null)},[t]),null}var cm={},_w;function U7(){return _w||(_w=1,function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){var o;if(typeof n!="object"||n==null)return!1;if(Object.getPrototypeOf(n)===null)return!0;if(Object.prototype.toString.call(n)!=="[object Object]"){const s=n[Symbol.toStringTag];return s==null||!((o=Object.getOwnPropertyDescriptor(n,Symbol.toStringTag))!=null&&o.writable)?!1:n.toString()===`[object ${s}]`}let a=n;for(;Object.getPrototypeOf(a)!==null;)a=Object.getPrototypeOf(a);return Object.getPrototypeOf(n)===a}e.isPlainObject=t}(cm)),cm}var um,Dw;function q7(){return Dw||(Dw=1,um=U7().isPlainObject),um}var $7=q7();const I7=_r($7);function Ou(){return Ou=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Ou.apply(null,arguments)}var Pw=(e,t,n,a,o)=>{var s=n-a,d;return d="M ".concat(e,",").concat(t),d+="L ".concat(e+n,",").concat(t),d+="L ".concat(e+n-s/2,",").concat(t+o),d+="L ".concat(e+n-s/2-a,",").concat(t+o),d+="L ".concat(e,",").concat(t," Z"),d},H7={x:0,y:0,upperWidth:0,lowerWidth:0,height:0,isUpdateAnimationActive:!1,animationBegin:0,animationDuration:1500,animationEasing:"ease"},Y7=e=>{var t=ga(e,H7),n=S.useRef(),[a,o]=S.useState(-1);S.useEffect(()=>{if(n.current&&n.current.getTotalLength)try{var A=n.current.getTotalLength();A&&o(A)}catch{}},[]);var{x:s,y:d,upperWidth:f,lowerWidth:p,height:h,className:m}=t,{animationEasing:v,animationDuration:x,animationBegin:b,isUpdateAnimationActive:w}=t;if(s!==+s||d!==+d||f!==+f||p!==+p||h!==+h||f===0&&p===0||h===0)return null;var j=Ke("recharts-trapezoid",m);return w?S.createElement(oo,{canBegin:a>0,from:{upperWidth:0,lowerWidth:0,height:h,x:s,y:d},to:{upperWidth:f,lowerWidth:p,height:h,x:s,y:d},duration:x,animationEasing:v,isActive:w},A=>{var{upperWidth:k,lowerWidth:N,height:C,x:D,y:M}=A;return S.createElement(oo,{canBegin:a>0,from:"0px ".concat(a===-1?1:a,"px"),to:"".concat(a,"px 0px"),attributeName:"strokeDasharray",begin:b,duration:x,easing:v},S.createElement("path",Ou({},Xe(t,!0),{className:j,d:Pw(D,M,k,N,C),ref:n})))}):S.createElement("g",null,S.createElement("path",Ou({},Xe(t,!0),{className:j,d:Pw(s,d,f,p,h)})))},K7=["option","shapeType","propTransformer","activeClassName","isActive"];function G7(e,t){if(e==null)return{};var n,a,o=V7(e,t);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function V7(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function Rw(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function ku(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Rw(Object(n),!0).forEach(function(a){X7(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Rw(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function X7(e,t,n){return(t=W7(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function W7(e){var t=Z7(e,"string");return typeof t=="symbol"?t:t+""}function Z7(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function F7(e,t){return ku(ku({},t),e)}function Q7(e,t){return e==="symbols"}function zw(e){var{shapeType:t,elementProps:n}=e;switch(t){case"rectangle":return S.createElement(IA,n);case"trapezoid":return S.createElement(Y7,n);case"sector":return S.createElement(KA,n);case"symbols":if(Q7(t))return S.createElement(Ng,n);break;default:return null}}function J7(e){return S.isValidElement(e)?e.props:e}function e9(e){var{option:t,shapeType:n,propTransformer:a=F7,activeClassName:o="recharts-active-shape",isActive:s}=e,d=G7(e,K7),f;if(S.isValidElement(t))f=S.cloneElement(t,ku(ku({},d),J7(t)));else if(typeof t=="function")f=t(d);else if(I7(t)&&typeof t!="boolean"){var p=a(t,d);f=S.createElement(zw,{shapeType:n,elementProps:p})}else{var h=d;f=S.createElement(zw,{shapeType:n,elementProps:h})}return s?S.createElement(tr,{className:o},f):f}var sN=(e,t)=>{var n=rt();return(a,o)=>s=>{e==null||e(a,o,s),n(Mk({activeIndex:String(o),activeDataKey:t,activeCoordinate:a.tooltipPosition}))}},cN=e=>{var t=rt();return(n,a)=>o=>{e==null||e(n,a,o),t(eB())}},uN=(e,t)=>{var n=rt();return(a,o)=>s=>{e==null||e(a,o,s),n(tB({activeIndex:String(o),activeDataKey:t,activeCoordinate:a.tooltipPosition}))}};function t9(e){var{fn:t,args:n}=e,a=rt(),o=Wt();return S.useEffect(()=>{if(!o){var s=t(n);return a(Fz(s)),()=>{a(Qz(s))}}},[t,n,a,o]),null}var n9=()=>{};function r9(e){var{legendPayload:t}=e,n=rt(),a=Wt();return S.useEffect(()=>a?n9:(n(kD(t)),()=>{n(ND(t))}),[n,a,t]),null}function a9(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"animation-",n=S.useRef(Ll(t)),a=S.useRef(e);return a.current!==e&&(n.current=Ll(t),a.current=e),n.current}var i9=K([jt],e=>{if(e)return{top:e.top,bottom:e.bottom,left:e.left,right:e.right}}),o9=K([i9,Pr,Rr],(e,t,n)=>{if(!(!e||t==null||n==null))return{x:e.left,y:e.top,width:Math.max(0,t-e.left-e.right),height:Math.max(0,n-e.top-e.bottom)}}),l9=e=>{var t=Wt();return ue(n=>ma(n,"xAxis",e,t))},s9=e=>{var t=Wt();return ue(n=>ma(n,"yAxis",e,t))},dN=()=>ue(o9),c9=()=>{var e=rt();return S.useEffect(()=>(e(C7()),()=>{e(T7())})),null},u9=["children"];function d9(e,t){if(e==null)return{};var n,a,o=f9(e,t);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function f9(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var Bw=()=>{},fN=S.createContext({addErrorBar:Bw,removeErrorBar:Bw}),h9={data:[],xAxisId:"xAxis-0",yAxisId:"yAxis-0",dataPointFormatter:()=>({x:0,y:0,value:0}),errorBarOffset:0},hN=S.createContext(h9);function p9(e){var{children:t}=e,n=d9(e,u9);return S.createElement(hN.Provider,{value:n},t)}var m9=()=>S.useContext(hN),g9=e=>{var{children:t,xAxisId:n,yAxisId:a,zAxisId:o,dataKey:s,data:d,stackId:f,hide:p,type:h,barSize:m}=e,[v,x]=S.useState([]),b=S.useCallback(A=>{x(k=>[...k,A])},[x]),w=S.useCallback(A=>{x(k=>k.filter(N=>N!==A))},[x]),j=Wt();return S.createElement(fN.Provider,{value:{addErrorBar:b,removeErrorBar:w}},S.createElement(L7,{type:h,data:d,xAxisId:n,yAxisId:a,zAxisId:o,dataKey:s,errorBars:v,stackId:f,hide:p,barSize:m,isPanorama:j}),t)};function v9(e){var{addErrorBar:t,removeErrorBar:n}=S.useContext(fN);return S.useEffect(()=>(t(e),()=>{n(e)}),[t,n,e]),null}var y9=["direction","width","dataKey","isAnimationActive","animationBegin","animationDuration","animationEasing"];function pN(e,t,n){return(t=x9(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function x9(e){var t=b9(e,"string");return typeof t=="symbol"?t:t+""}function b9(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Wl(){return Wl=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Wl.apply(null,arguments)}function j9(e,t){if(e==null)return{};var n,a,o=w9(e,t);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function w9(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function S9(e){var{direction:t,width:n,dataKey:a,isAnimationActive:o,animationBegin:s,animationDuration:d,animationEasing:f}=e,p=j9(e,y9),h=Xe(p,!1),{data:m,dataPointFormatter:v,xAxisId:x,yAxisId:b,errorBarOffset:w}=m9(),j=l9(x),A=s9(b);if((j==null?void 0:j.scale)==null||(A==null?void 0:A.scale)==null||m==null||t==="x"&&j.type!=="number")return null;var k=m.map(N=>{var{x:C,y:D,value:M,errorVal:R}=v(N,a,t);if(!R)return null;var B=[],Z,W;if(Array.isArray(R)?[Z,W]=R:Z=W=R,t==="x"){var{scale:se}=j,ee=D+w,te=ee+n,ve=ee-n,be=se(M-Z),pe=se(M+W);B.push({x1:pe,y1:te,x2:pe,y2:ve}),B.push({x1:be,y1:ee,x2:pe,y2:ee}),B.push({x1:be,y1:te,x2:be,y2:ve})}else if(t==="y"){var{scale:H}=A,Q=C+w,re=Q-n,me=Q+n,T=H(M-Z),q=H(M+W);B.push({x1:re,y1:q,x2:me,y2:q}),B.push({x1:Q,y1:T,x2:Q,y2:q}),B.push({x1:re,y1:T,x2:me,y2:T})}var Y="".concat(C+w,"px ").concat(D+w,"px");return S.createElement(tr,Wl({className:"recharts-errorBar",key:"bar-".concat(B.map(F=>"".concat(F.x1,"-").concat(F.x2,"-").concat(F.y1,"-").concat(F.y2)))},h),B.map(F=>{var ie=o?{transformOrigin:"".concat(F.x1-5,"px")}:void 0;return S.createElement(oo,{from:{transform:"scaleY(0)",transformOrigin:Y},to:{transform:"scaleY(1)",transformOrigin:Y},begin:s,easing:f,isActive:o,duration:d,key:"line-".concat(F.x1,"-").concat(F.x2,"-").concat(F.y1,"-").concat(F.y2),style:{transformOrigin:Y}},S.createElement("line",Wl({},F,{style:ie})))}))});return S.createElement(tr,{className:"recharts-errorBars"},k)}var mN=S.createContext(void 0);function A9(e){var t=S.useContext(mN);return e??t??"x"}function O9(e){var{direction:t,children:n}=e;return S.createElement(mN.Provider,{value:t},n)}var gN={stroke:"black",strokeWidth:1.5,width:5,offset:0,isAnimationActive:!0,animationBegin:0,animationDuration:400,animationEasing:"ease-in-out"};function k9(e){var t=A9(e.direction),{width:n,isAnimationActive:a,animationBegin:o,animationDuration:s,animationEasing:d}=ga(e,gN);return S.createElement(S.Fragment,null,S.createElement(v9,{dataKey:e.dataKey,direction:t}),S.createElement(S9,Wl({},e,{direction:t,width:n,isAnimationActive:a,animationBegin:o,animationDuration:s,animationEasing:d})))}class vN extends S.Component{render(){return S.createElement(k9,this.props)}}pN(vN,"defaultProps",gN);pN(vN,"displayName","ErrorBar");var N9="Invariant failed";function E9(e,t){throw new Error(N9)}var C9=["x","y"];function og(){return og=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},og.apply(null,arguments)}function Lw(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function _l(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Lw(Object(n),!0).forEach(function(a){T9(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Lw(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function T9(e,t,n){return(t=M9(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function M9(e){var t=_9(e,"string");return typeof t=="symbol"?t:t+""}function _9(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function D9(e,t){if(e==null)return{};var n,a,o=P9(e,t);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function P9(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function R9(e,t){var{x:n,y:a}=e,o=D9(e,C9),s="".concat(n),d=parseInt(s,10),f="".concat(a),p=parseInt(f,10),h="".concat(t.height||o.height),m=parseInt(h,10),v="".concat(t.width||o.width),x=parseInt(v,10);return _l(_l(_l(_l(_l({},t),o),d?{x:d}:{}),p?{y:p}:{}),{},{height:m,width:x,name:t.name,radius:t.radius})}function yN(e){return S.createElement(e9,og({shapeType:"rectangle",propTransformer:R9,activeClassName:"recharts-active-bar"},e))}var z9=function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return(a,o)=>{if(le(t))return t;var s=le(a)||ct(a);return s?t(a,o):(s||E9(),n)}};function xN(e,t){var n,a,o=ue(h=>Br(h,e)),s=ue(h=>xa(h,t)),d=(n=o==null?void 0:o.allowDataOverflow)!==null&&n!==void 0?n:ln.allowDataOverflow,f=(a=s==null?void 0:s.allowDataOverflow)!==null&&a!==void 0?a:sn.allowDataOverflow,p=d||f;return{needClip:p,needClipX:d,needClipY:f}}function B9(e){var{xAxisId:t,yAxisId:n,clipPathId:a}=e,o=dN(),{needClipX:s,needClipY:d,needClip:f}=xN(t,n);if(!f)return null;var{x:p,y:h,width:m,height:v}=o;return S.createElement("clipPath",{id:"clipPath-".concat(a)},S.createElement("rect",{x:s?p:p-m/2,y:d?h:h-v/2,width:s?m:m*2,height:d?v:v*2}))}var L9=["onMouseEnter","onMouseLeave","onClick"],U9=["value","background","tooltipPosition"],q9=["onMouseEnter","onClick","onMouseLeave"];function Zl(){return Zl=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Zl.apply(null,arguments)}function Uw(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Bt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Uw(Object(n),!0).forEach(function(a){dd(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Uw(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function dd(e,t,n){return(t=$9(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function $9(e){var t=I9(e,"string");return typeof t=="symbol"?t:t+""}function I9(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function lg(e,t){if(e==null)return{};var n,a,o=H9(e,t);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function H9(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var Y9=e=>{var{dataKey:t,name:n,fill:a,legendType:o,hide:s}=e;return[{inactive:s,dataKey:t,type:o,color:a,value:DA(n,t),payload:e}]};function K9(e){var{dataKey:t,stroke:n,strokeWidth:a,fill:o,name:s,hide:d,unit:f}=e;return{dataDefinedOnItem:void 0,positions:void 0,settings:{stroke:n,strokeWidth:a,fill:o,dataKey:t,nameKey:void 0,name:DA(s,t),hide:d,type:e.tooltipType,color:e.fill,unit:f}}}function G9(e){var t=ue(ho),{data:n,dataKey:a,background:o,allOtherBarProps:s}=e,{onMouseEnter:d,onMouseLeave:f,onClick:p}=s,h=lg(s,L9),m=sN(d,a),v=cN(f),x=uN(p,a);if(!o||n==null)return null;var b=Xe(o,!1);return S.createElement(S.Fragment,null,n.map((w,j)=>{var{value:A,background:k,tooltipPosition:N}=w,C=lg(w,U9);if(!k)return null;var D=m(w,j),M=v(w,j),R=x(w,j),B=Bt(Bt(Bt(Bt(Bt({option:o,isActive:String(j)===t},C),{},{fill:"#eee"},k),b),Pu(h,w,j)),{},{onMouseEnter:D,onMouseLeave:M,onClick:R,dataKey:a,index:j,className:"recharts-bar-background-rectangle"});return S.createElement(yN,Zl({key:"background-bar-".concat(j)},B))}))}function bN(e){var{data:t,props:n,showLabels:a}=e,o=Xe(n,!1),{shape:s,dataKey:d,activeBar:f}=n,p=ue(ho),h=ue(Yk),{onMouseEnter:m,onClick:v,onMouseLeave:x}=n,b=lg(n,q9),w=sN(m,d),j=cN(x),A=uN(v,d);return t?S.createElement(S.Fragment,null,t.map((k,N)=>{var C=f&&String(N)===p&&(h==null||d===h),D=C?f:s,M=Bt(Bt(Bt({},o),k),{},{isActive:C,option:D,index:N,dataKey:d});return S.createElement(tr,Zl({className:"recharts-bar-rectangle"},Pu(b,k,N),{onMouseEnter:w(k,N),onMouseLeave:j(k,N),onClick:A(k,N),key:"rectangle-".concat(k==null?void 0:k.x,"-").concat(k==null?void 0:k.y,"-").concat(k==null?void 0:k.value,"-").concat(N)}),S.createElement(yN,M))}),a&&Fa.renderCallByParent(n,t)):null}function V9(e){var{props:t,previousRectanglesRef:n}=e,{data:a,layout:o,isAnimationActive:s,animationBegin:d,animationDuration:f,animationEasing:p,onAnimationEnd:h,onAnimationStart:m}=t,v=n.current,x=a9(t,"recharts-bar-"),[b,w]=S.useState(!1),j=S.useCallback(()=>{typeof h=="function"&&h(),w(!1)},[h]),A=S.useCallback(()=>{typeof m=="function"&&m(),w(!0)},[m]);return S.createElement(oo,{begin:d,duration:f,isActive:s,easing:p,from:{t:0},to:{t:1},onAnimationEnd:j,onAnimationStart:A,key:x},k=>{var{t:N}=k,C=N===1?a:a.map((D,M)=>{var R=v&&v[M];if(R){var B=Wi(R.x,D.x),Z=Wi(R.y,D.y),W=Wi(R.width,D.width),se=Wi(R.height,D.height);return Bt(Bt({},D),{},{x:B(N),y:Z(N),width:W(N),height:se(N)})}if(o==="horizontal"){var ee=Wi(0,D.height),te=ee(N);return Bt(Bt({},D),{},{y:D.y+D.height-te,height:te})}var ve=Wi(0,D.width),be=ve(N);return Bt(Bt({},D),{},{width:be})});return N>0&&(n.current=C),S.createElement(tr,null,S.createElement(bN,{props:t,data:C,showLabels:!b}))})}function X9(e){var{data:t,isAnimationActive:n}=e,a=S.useRef(null);return n&&t&&t.length&&(a.current==null||a.current!==t)?S.createElement(V9,{previousRectanglesRef:a,props:e}):S.createElement(bN,{props:e,data:t,showLabels:!0})}var jN=0,W9=(e,t)=>{var n=Array.isArray(e.value)?e.value[1]:e.value;return{x:e.x,y:e.y,value:n,errorVal:hn(e,t)}};class Z9 extends S.PureComponent{constructor(){super(...arguments),dd(this,"id",Ll("recharts-bar-"))}render(){var{hide:t,data:n,dataKey:a,className:o,xAxisId:s,yAxisId:d,needClip:f,background:p,id:h,layout:m}=this.props;if(t)return null;var v=Ke("recharts-bar",o),x=ct(h)?this.id:h;return S.createElement(tr,{className:v},f&&S.createElement("defs",null,S.createElement(B9,{clipPathId:x,xAxisId:s,yAxisId:d})),S.createElement(tr,{className:"recharts-bar-rectangles",clipPath:f?"url(#clipPath-".concat(x,")"):null},S.createElement(G9,{data:n,dataKey:a,background:p,allOtherBarProps:this.props}),S.createElement(X9,this.props)),S.createElement(O9,{direction:m==="horizontal"?"y":"x"},this.props.children))}}var wN={activeBar:!1,animationBegin:0,animationDuration:400,animationEasing:"ease",hide:!1,isAnimationActive:!ns.isSsr,legendType:"rect",minPointSize:jN,xAxisId:0,yAxisId:0};function F9(e){var{xAxisId:t,yAxisId:n,hide:a,legendType:o,minPointSize:s,activeBar:d,animationBegin:f,animationDuration:p,animationEasing:h,isAnimationActive:m}=ga(e,wN),{needClip:v}=xN(t,n),x=Vg(),b=Wt(),w=S.useMemo(()=>({barSize:e.barSize,data:void 0,dataKey:e.dataKey,maxBarSize:e.maxBarSize,minPointSize:s,stackId:_A(e.stackId)}),[e.barSize,e.dataKey,e.maxBarSize,s,e.stackId]),j=wg(e.children,eN),A=ue(C=>OU(C,t,n,b,w,j));if(x!=="vertical"&&x!=="horizontal")return null;var k,N=A==null?void 0:A[0];return N==null||N.height==null||N.width==null?k=0:k=x==="vertical"?N.height/2:N.width/2,S.createElement(p9,{xAxisId:t,yAxisId:n,data:A,dataPointFormatter:W9,errorBarOffset:k},S.createElement(Z9,Zl({},e,{layout:x,needClip:v,data:A,xAxisId:t,yAxisId:n,hide:a,legendType:o,minPointSize:s,activeBar:d,animationBegin:f,animationDuration:p,animationEasing:h,isAnimationActive:m})))}function Q9(e){var{layout:t,barSettings:{dataKey:n,minPointSize:a},pos:o,bandSize:s,xAxis:d,yAxis:f,xAxisTicks:p,yAxisTicks:h,stackedData:m,displayedData:v,offset:x,cells:b}=e,w=t==="horizontal"?f:d,j=m?w.scale.domain():null,A=iD({numericAxis:w});return v.map((k,N)=>{var C,D,M,R,B,Z;m?C=eD(m[N],j):(C=hn(k,n),Array.isArray(C)||(C=[A,C]));var W=z9(a,jN)(C[1],N);if(t==="horizontal"){var se,[ee,te]=[f.scale(C[0]),f.scale(C[1])];D=N2({axis:d,ticks:p,bandSize:s,offset:o.offset,entry:k,index:N}),M=(se=te??ee)!==null&&se!==void 0?se:void 0,R=o.size;var ve=ee-te;if(B=pn(ve)?0:ve,Z={x:D,y:x.top,width:R,height:x.height},Math.abs(W)>0&&Math.abs(B)<Math.abs(W)){var be=Vt(B||W)*(Math.abs(W)-Math.abs(B));M-=be,B+=be}}else{var[pe,H]=[d.scale(C[0]),d.scale(C[1])];if(D=pe,M=N2({axis:f,ticks:h,bandSize:s,offset:o.offset,entry:k,index:N}),R=H-pe,B=o.size,Z={x:x.left,y:M,width:x.width,height:B},Math.abs(W)>0&&Math.abs(R)<Math.abs(W)){var Q=Vt(R||W)*(Math.abs(W)-Math.abs(R));R+=Q}}var re=Bt(Bt({},k),{},{x:D,y:M,width:R,height:B,value:m?C:C[1],payload:k,background:Z,tooltipPosition:{x:D+R/2,y:M+B/2}},b&&b[N]&&b[N].props);return re})}class fa extends S.PureComponent{render(){return S.createElement(g9,{type:"bar",data:null,xAxisId:this.props.xAxisId,yAxisId:this.props.yAxisId,zAxisId:0,dataKey:this.props.dataKey,stackId:this.props.stackId,hide:this.props.hide,barSize:this.props.barSize},S.createElement(c9,null),S.createElement(r9,{legendPayload:Y9(this.props)}),S.createElement(t9,{fn:K9,args:this.props}),S.createElement(F9,this.props))}}dd(fa,"displayName","Bar");dd(fa,"defaultProps",wN);function qw(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Hc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?qw(Object(n),!0).forEach(function(a){J9(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):qw(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function J9(e,t,n){return(t=eU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function eU(e){var t=tU(e,"string");return typeof t=="symbol"?t:t+""}function tU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var nU=(e,t)=>t,rU=(e,t,n)=>n,aU=(e,t,n,a)=>a,V0=(e,t,n,a,o)=>o,iU=(e,t,n,a,o)=>o.maxBarSize,oU=(e,t,n,a,o,s)=>s,$w=(e,t,n)=>{var a=n??e;if(!ct(a))return Hn(a,t,0)},lU=K([Ie,E0,nU,rU,aU],(e,t,n,a,o)=>t.filter(s=>e==="horizontal"?s.xAxisId===n:s.yAxisId===a).filter(s=>s.isPanorama===o).filter(s=>s.hide===!1).filter(s=>s.type==="bar")),sU=(e,t,n,a)=>{var o=Ie(e);return o==="horizontal"?Jm(e,"yAxis",n,a):Jm(e,"xAxis",t,a)},cU=(e,t,n)=>{var a=Ie(e);return a==="horizontal"?Gj(e,"xAxis",t):Gj(e,"yAxis",n)};function uU(e){return e.stackId!=null&&e.dataKey!=null}var dU=(e,t,n)=>{var a={},o=e.filter(uU),s=e.filter(h=>h.stackId==null),d=o.reduce((h,m)=>(h[m.stackId]||(h[m.stackId]=[]),h[m.stackId].push(m),h),a),f=Object.entries(d).map(h=>{var[m,v]=h,x=v.map(w=>w.dataKey),b=$w(t,n,v[0].barSize);return{stackId:m,dataKeys:x,barSize:b}}),p=s.map(h=>{var m=[h.dataKey].filter(x=>x!=null),v=$w(t,n,h.barSize);return{stackId:void 0,dataKeys:m,barSize:v}});return[...f,...p]},fU=K([lU,W6,cU],dU),hU=(e,t,n,a,o)=>{var s,d,f=Ie(e),p=IO(e),{maxBarSize:h}=o,m=ct(h)?p:h,v,x;return f==="horizontal"?(v=ma(e,"xAxis",t,a),x=fo(e,"xAxis",t,a)):(v=ma(e,"yAxis",n,a),x=fo(e,"yAxis",n,a)),(s=(d=$g(v,x,!0))!==null&&d!==void 0?d:m)!==null&&s!==void 0?s:0},SN=(e,t,n,a)=>{var o=Ie(e),s,d;return o==="horizontal"?(s=ma(e,"xAxis",t,a),d=fo(e,"xAxis",t,a)):(s=ma(e,"yAxis",n,a),d=fo(e,"yAxis",n,a)),$g(s,d)};function pU(e,t,n,a,o){var s=a.length;if(!(s<1)){var d=Hn(e,n,0,!0),f,p=[];if(vn(a[0].barSize)){var h=!1,m=n/s,v=a.reduce((k,N)=>k+(N.barSize||0),0);v+=(s-1)*d,v>=n&&(v-=(s-1)*d,d=0),v>=n&&m>0&&(h=!0,m*=.9,v=s*m);var x=(n-v)/2>>0,b={offset:x-d,size:0};f=a.reduce((k,N)=>{var C,D={stackId:N.stackId,dataKeys:N.dataKeys,position:{offset:b.offset+b.size+d,size:h?m:(C=N.barSize)!==null&&C!==void 0?C:0}},M=[...k,D];return b=M[M.length-1].position,M},p)}else{var w=Hn(t,n,0,!0);n-2*w-(s-1)*d<=0&&(d=0);var j=(n-2*w-(s-1)*d)/s;j>1&&(j>>=0);var A=vn(o)?Math.min(j,o):j;f=a.reduce((k,N,C)=>[...k,{stackId:N.stackId,dataKeys:N.dataKeys,position:{offset:w+(j+d)*C+(j-A)/2,size:A}}],p)}return f}}var mU=(e,t,n,a,o,s,d)=>{var f=ct(d)?t:d,p=pU(n,a,o!==s?o:s,e,f);return o!==s&&p!=null&&(p=p.map(h=>Hc(Hc({},h),{},{position:Hc(Hc({},h.position),{},{offset:h.position.offset-o/2})}))),p},gU=K([fU,IO,X6,HO,hU,SN,iU],mU),vU=(e,t,n,a)=>ma(e,"xAxis",t,a),yU=(e,t,n,a)=>ma(e,"yAxis",n,a),xU=(e,t,n,a)=>fo(e,"xAxis",t,a),bU=(e,t,n,a)=>fo(e,"yAxis",n,a),jU=K([gU,V0],(e,t)=>{if(e!=null){var n=e.find(a=>a.stackId===t.stackId&&a.dataKeys.includes(t.dataKey));if(n!=null)return n.position}}),wU=(e,t)=>{if(!(!e||(t==null?void 0:t.dataKey)==null)){var{stackId:n}=t;if(n!=null){var a=e[n];if(a){var{stackedData:o}=a;if(o){var s=o.find(d=>d.key===t.dataKey);return s}}}}},SU=K([E0,V0],(e,t)=>{if(e.some(n=>n.type==="bar"&&t.dataKey===n.dataKey&&t.stackId===n.stackId&&t.stackId===n.stackId))return t}),AU=K([sU,V0],wU),OU=K([jt,vU,yU,xU,bU,jU,Ie,NO,SN,AU,SU,oU],(e,t,n,a,o,s,d,f,p,h,m,v)=>{var{chartData:x,dataStartIndex:b,dataEndIndex:w}=f;if(!(m==null||s==null||d!=="horizontal"&&d!=="vertical"||t==null||n==null||a==null||o==null||p==null)){var{data:j}=m,A;if(j!=null&&j.length>0?A=j:A=x==null?void 0:x.slice(b,w+1),A!=null)return Q9({layout:d,barSettings:m,pos:s,bandSize:p,xAxis:t,yAxis:n,xAxisTicks:a,yAxisTicks:o,stackedData:h,displayedData:A,offset:e,cells:v})}}),kU=e=>{var{chartData:t}=e,n=rt(),a=Wt();return S.useEffect(()=>a?()=>{}:(n(nw(t)),()=>{n(nw(void 0))}),[t,n,a]),null},Iw={x:0,y:0,width:0,height:0,padding:{top:0,right:0,bottom:0,left:0}},AN=Pn({name:"brush",initialState:Iw,reducers:{setBrushSettings(e,t){return t.payload==null?Iw:t.payload}}}),{setBrushSettings:DI}=AN.actions,NU=AN.reducer;function EU(e,t,n){return(t=CU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function CU(e){var t=TU(e,"string");return typeof t=="symbol"?t:t+""}function TU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class X0{static create(t){return new X0(t)}constructor(t){this.scale=t}get domain(){return this.scale.domain}get range(){return this.scale.range}get rangeMin(){return this.range()[0]}get rangeMax(){return this.range()[1]}get bandwidth(){return this.scale.bandwidth}apply(t){var{bandAware:n,position:a}=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(t!==void 0){if(a)switch(a){case"start":return this.scale(t);case"middle":{var o=this.bandwidth?this.bandwidth()/2:0;return this.scale(t)+o}case"end":{var s=this.bandwidth?this.bandwidth():0;return this.scale(t)+s}default:return this.scale(t)}if(n){var d=this.bandwidth?this.bandwidth()/2:0;return this.scale(t)+d}return this.scale(t)}}isInRange(t){var n=this.range(),a=n[0],o=n[n.length-1];return a<=o?t>=a&&t<=o:t>=o&&t<=a}}EU(X0,"EPS",1e-4);function MU(e){return(e%180+180)%180}var _U=function(t){var{width:n,height:a}=t,o=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,s=MU(o),d=s*Math.PI/180,f=Math.atan(a/n),p=d>f&&d<Math.PI-f?a/Math.sin(d):n/Math.cos(d);return Math.abs(p)},DU={dots:[],areas:[],lines:[]},ON=Pn({name:"referenceElements",initialState:DU,reducers:{addDot:(e,t)=>{e.dots.push(t.payload)},removeDot:(e,t)=>{var n=Or(e).dots.findIndex(a=>a===t.payload);n!==-1&&e.dots.splice(n,1)},addArea:(e,t)=>{e.areas.push(t.payload)},removeArea:(e,t)=>{var n=Or(e).areas.findIndex(a=>a===t.payload);n!==-1&&e.areas.splice(n,1)},addLine:(e,t)=>{e.lines.push(t.payload)},removeLine:(e,t)=>{var n=Or(e).lines.findIndex(a=>a===t.payload);n!==-1&&e.lines.splice(n,1)}}}),{addDot:PI,removeDot:RI,addArea:zI,removeArea:BI,addLine:LI,removeLine:UI}=ON.actions,PU=ON.reducer,RU=S.createContext(void 0),zU=e=>{var{children:t}=e,[n]=S.useState("".concat(Ll("recharts"),"-clip")),a=dN();if(a==null)return null;var{x:o,y:s,width:d,height:f}=a;return S.createElement(RU.Provider,{value:n},S.createElement("defs",null,S.createElement("clipPath",{id:n},S.createElement("rect",{x:o,y:s,height:f,width:d}))),t)};function dm(e,t){for(var n in e)if({}.hasOwnProperty.call(e,n)&&(!{}.hasOwnProperty.call(t,n)||e[n]!==t[n]))return!1;for(var a in t)if({}.hasOwnProperty.call(t,a)&&!{}.hasOwnProperty.call(e,a))return!1;return!0}function kN(e,t,n){if(t<1)return[];if(t===1&&n===void 0)return e;for(var a=[],o=0;o<e.length;o+=t)a.push(e[o]);return a}function BU(e,t,n){var a={width:e.width+t.width,height:e.height+t.height};return _U(a,n)}function LU(e,t,n){var a=n==="width",{x:o,y:s,width:d,height:f}=e;return t===1?{start:a?o:s,end:a?o+d:s+f}:{start:a?o+d:s+f,end:a?o:s}}function Nu(e,t,n,a,o){if(e*t<e*a||e*t>e*o)return!1;var s=n();return e*(t-e*s/2-a)>=0&&e*(t+e*s/2-o)<=0}function UU(e,t){return kN(e,t+1)}function qU(e,t,n,a,o){for(var s=(a||[]).slice(),{start:d,end:f}=t,p=0,h=1,m=d,v=function(){var w=a==null?void 0:a[p];if(w===void 0)return{v:kN(a,h)};var j=p,A,k=()=>(A===void 0&&(A=n(w,j)),A),N=w.coordinate,C=p===0||Nu(e,N,k,m,f);C||(p=0,m=d,h+=1),C&&(m=N+e*(k()/2+o),p+=h)},x;h<=s.length;)if(x=v(),x)return x.v;return[]}function Hw(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function zt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Hw(Object(n),!0).forEach(function(a){$U(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Hw(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function $U(e,t,n){return(t=IU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function IU(e){var t=HU(e,"string");return typeof t=="symbol"?t:t+""}function HU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function YU(e,t,n,a,o){for(var s=(a||[]).slice(),d=s.length,{start:f}=t,{end:p}=t,h=function(x){var b=s[x],w,j=()=>(w===void 0&&(w=n(b,x)),w);if(x===d-1){var A=e*(b.coordinate+e*j()/2-p);s[x]=b=zt(zt({},b),{},{tickCoord:A>0?b.coordinate-A*e:b.coordinate})}else s[x]=b=zt(zt({},b),{},{tickCoord:b.coordinate});var k=Nu(e,b.tickCoord,j,f,p);k&&(p=b.tickCoord-e*(j()/2+o),s[x]=zt(zt({},b),{},{isShow:!0}))},m=d-1;m>=0;m--)h(m);return s}function KU(e,t,n,a,o,s){var d=(a||[]).slice(),f=d.length,{start:p,end:h}=t;if(s){var m=a[f-1],v=n(m,f-1),x=e*(m.coordinate+e*v/2-h);d[f-1]=m=zt(zt({},m),{},{tickCoord:x>0?m.coordinate-x*e:m.coordinate});var b=Nu(e,m.tickCoord,()=>v,p,h);b&&(h=m.tickCoord-e*(v/2+o),d[f-1]=zt(zt({},m),{},{isShow:!0}))}for(var w=s?f-1:f,j=function(N){var C=d[N],D,M=()=>(D===void 0&&(D=n(C,N)),D);if(N===0){var R=e*(C.coordinate-e*M()/2-p);d[N]=C=zt(zt({},C),{},{tickCoord:R<0?C.coordinate-R*e:C.coordinate})}else d[N]=C=zt(zt({},C),{},{tickCoord:C.coordinate});var B=Nu(e,C.tickCoord,M,p,h);B&&(p=C.tickCoord+e*(M()/2+o),d[N]=zt(zt({},C),{},{isShow:!0}))},A=0;A<w;A++)j(A);return d}function W0(e,t,n){var{tick:a,ticks:o,viewBox:s,minTickGap:d,orientation:f,interval:p,tickFormatter:h,unit:m,angle:v}=e;if(!o||!o.length||!a)return[];if(le(p)||ns.isSsr){var x;return(x=UU(o,le(p)?p:0))!==null&&x!==void 0?x:[]}var b=[],w=f==="top"||f==="bottom"?"width":"height",j=m&&w==="width"?zl(m,{fontSize:t,letterSpacing:n}):{width:0,height:0},A=(C,D)=>{var M=typeof h=="function"?h(C.value,D):C.value;return w==="width"?BU(zl(M,{fontSize:t,letterSpacing:n}),j,v):zl(M,{fontSize:t,letterSpacing:n})[w]},k=o.length>=2?Vt(o[1].coordinate-o[0].coordinate):1,N=LU(s,k,w);return p==="equidistantPreserveStart"?qU(k,N,A,o,d):(p==="preserveStart"||p==="preserveStartEnd"?b=KU(k,N,A,o,d,p==="preserveStartEnd"):b=YU(k,N,A,o,d),b.filter(C=>C.isShow))}var GU=["viewBox"],VU=["viewBox"];function eo(){return eo=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},eo.apply(null,arguments)}function Yw(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function ht(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Yw(Object(n),!0).forEach(function(a){Z0(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Yw(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function Kw(e,t){if(e==null)return{};var n,a,o=XU(e,t);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function XU(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function Z0(e,t,n){return(t=WU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function WU(e){var t=ZU(e,"string");return typeof t=="symbol"?t:t+""}function ZU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class ba extends S.Component{constructor(t){super(t),this.tickRefs=S.createRef(),this.tickRefs.current=[],this.state={fontSize:"",letterSpacing:""}}shouldComponentUpdate(t,n){var{viewBox:a}=t,o=Kw(t,GU),s=this.props,{viewBox:d}=s,f=Kw(s,VU);return!dm(a,d)||!dm(o,f)||!dm(n,this.state)}getTickLineCoord(t){var{x:n,y:a,width:o,height:s,orientation:d,tickSize:f,mirror:p,tickMargin:h}=this.props,m,v,x,b,w,j,A=p?-1:1,k=t.tickSize||f,N=le(t.tickCoord)?t.tickCoord:t.coordinate;switch(d){case"top":m=v=t.coordinate,b=a+ +!p*s,x=b-A*k,j=x-A*h,w=N;break;case"left":x=b=t.coordinate,v=n+ +!p*o,m=v-A*k,w=m-A*h,j=N;break;case"right":x=b=t.coordinate,v=n+ +p*o,m=v+A*k,w=m+A*h,j=N;break;default:m=v=t.coordinate,b=a+ +p*s,x=b+A*k,j=x+A*h,w=N;break}return{line:{x1:m,y1:x,x2:v,y2:b},tick:{x:w,y:j}}}getTickTextAnchor(){var{orientation:t,mirror:n}=this.props,a;switch(t){case"left":a=n?"start":"end";break;case"right":a=n?"end":"start";break;default:a="middle";break}return a}getTickVerticalAnchor(){var{orientation:t,mirror:n}=this.props;switch(t){case"left":case"right":return"middle";case"top":return n?"start":"end";default:return n?"end":"start"}}renderAxisLine(){var{x:t,y:n,width:a,height:o,orientation:s,mirror:d,axisLine:f}=this.props,p=ht(ht(ht({},Xe(this.props,!1)),Xe(f,!1)),{},{fill:"none"});if(s==="top"||s==="bottom"){var h=+(s==="top"&&!d||s==="bottom"&&d);p=ht(ht({},p),{},{x1:t,y1:n+h*o,x2:t+a,y2:n+h*o})}else{var m=+(s==="left"&&!d||s==="right"&&d);p=ht(ht({},p),{},{x1:t+m*a,y1:n,x2:t+m*a,y2:n+o})}return S.createElement("line",eo({},p,{className:Ke("recharts-cartesian-axis-line",Qa(f,"className"))}))}static renderTickItem(t,n,a){var o,s=Ke(n.className,"recharts-cartesian-axis-tick-value");if(S.isValidElement(t))o=S.cloneElement(t,ht(ht({},n),{},{className:s}));else if(typeof t=="function")o=t(ht(ht({},n),{},{className:s}));else{var d="recharts-cartesian-axis-tick-value";typeof t!="boolean"&&(d=Ke(d,t.className)),o=S.createElement(K0,eo({},n,{className:d}),a)}return o}renderTicks(t,n){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:[],{tickLine:o,stroke:s,tick:d,tickFormatter:f,unit:p}=this.props,h=W0(ht(ht({},this.props),{},{ticks:a}),t,n),m=this.getTickTextAnchor(),v=this.getTickVerticalAnchor(),x=Xe(this.props,!1),b=Xe(d,!1),w=ht(ht({},x),{},{fill:"none"},Xe(o,!1)),j=h.map((A,k)=>{var{line:N,tick:C}=this.getTickLineCoord(A),D=ht(ht(ht(ht({textAnchor:m,verticalAnchor:v},x),{},{stroke:"none",fill:s},b),C),{},{index:k,payload:A,visibleTicksCount:h.length,tickFormatter:f});return S.createElement(tr,eo({className:"recharts-cartesian-axis-tick",key:"tick-".concat(A.value,"-").concat(A.coordinate,"-").concat(A.tickCoord)},Pu(this.props,A,k)),o&&S.createElement("line",eo({},w,N,{className:Ke("recharts-cartesian-axis-tick-line",Qa(o,"className"))})),d&&ba.renderTickItem(d,D,"".concat(typeof f=="function"?f(A.value,k):A.value).concat(p||"")))});return j.length>0?S.createElement("g",{className:"recharts-cartesian-axis-ticks"},j):null}render(){var{axisLine:t,width:n,height:a,className:o,hide:s}=this.props;if(s)return null;var{ticks:d}=this.props;return n!=null&&n<=0||a!=null&&a<=0?null:S.createElement(tr,{className:Ke("recharts-cartesian-axis",o),ref:f=>{if(f){var p=f.getElementsByClassName("recharts-cartesian-axis-tick-value");this.tickRefs.current=Array.from(p);var h=p[0];if(h){var m=window.getComputedStyle(h).fontSize,v=window.getComputedStyle(h).letterSpacing;(m!==this.state.fontSize||v!==this.state.letterSpacing)&&this.setState({fontSize:window.getComputedStyle(h).fontSize,letterSpacing:window.getComputedStyle(h).letterSpacing})}}}},t&&this.renderAxisLine(),this.renderTicks(this.state.fontSize,this.state.letterSpacing,d),un.renderCallByParent(this.props))}}Z0(ba,"displayName","CartesianAxis");Z0(ba,"defaultProps",{x:0,y:0,width:0,height:0,viewBox:{x:0,y:0,width:0,height:0},orientation:"bottom",ticks:[],stroke:"#666",tickLine:!0,axisLine:!0,tick:!0,mirror:!1,minTickGap:5,tickSize:6,tickMargin:2,interval:"preserveEnd"});var FU=["x1","y1","x2","y2","key"],QU=["offset"],JU=["xAxisId","yAxisId"],eq=["xAxisId","yAxisId"];function Gw(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Lt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Gw(Object(n),!0).forEach(function(a){tq(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Gw(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function tq(e,t,n){return(t=nq(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function nq(e){var t=rq(e,"string");return typeof t=="symbol"?t:t+""}function rq(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Ga(){return Ga=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Ga.apply(null,arguments)}function Eu(e,t){if(e==null)return{};var n,a,o=aq(e,t);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function aq(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var iq=e=>{var{fill:t}=e;if(!t||t==="none")return null;var{fillOpacity:n,x:a,y:o,width:s,height:d,ry:f}=e;return S.createElement("rect",{x:a,y:o,ry:f,width:s,height:d,stroke:"none",fill:t,fillOpacity:n,className:"recharts-cartesian-grid-bg"})};function NN(e,t){var n;if(S.isValidElement(e))n=S.cloneElement(e,t);else if(typeof e=="function")n=e(t);else{var{x1:a,y1:o,x2:s,y2:d,key:f}=t,p=Eu(t,FU),h=Xe(p,!1),{offset:m}=h,v=Eu(h,QU);n=S.createElement("line",Ga({},v,{x1:a,y1:o,x2:s,y2:d,fill:"none",key:f}))}return n}function oq(e){var{x:t,width:n,horizontal:a=!0,horizontalPoints:o}=e;if(!a||!o||!o.length)return null;var{xAxisId:s,yAxisId:d}=e,f=Eu(e,JU),p=o.map((h,m)=>{var v=Lt(Lt({},f),{},{x1:t,y1:h,x2:t+n,y2:h,key:"line-".concat(m),index:m});return NN(a,v)});return S.createElement("g",{className:"recharts-cartesian-grid-horizontal"},p)}function lq(e){var{y:t,height:n,vertical:a=!0,verticalPoints:o}=e;if(!a||!o||!o.length)return null;var{xAxisId:s,yAxisId:d}=e,f=Eu(e,eq),p=o.map((h,m)=>{var v=Lt(Lt({},f),{},{x1:h,y1:t,x2:h,y2:t+n,key:"line-".concat(m),index:m});return NN(a,v)});return S.createElement("g",{className:"recharts-cartesian-grid-vertical"},p)}function sq(e){var{horizontalFill:t,fillOpacity:n,x:a,y:o,width:s,height:d,horizontalPoints:f,horizontal:p=!0}=e;if(!p||!t||!t.length)return null;var h=f.map(v=>Math.round(v+o-o)).sort((v,x)=>v-x);o!==h[0]&&h.unshift(0);var m=h.map((v,x)=>{var b=!h[x+1],w=b?o+d-v:h[x+1]-v;if(w<=0)return null;var j=x%t.length;return S.createElement("rect",{key:"react-".concat(x),y:v,x:a,height:w,width:s,stroke:"none",fill:t[j],fillOpacity:n,className:"recharts-cartesian-grid-bg"})});return S.createElement("g",{className:"recharts-cartesian-gridstripes-horizontal"},m)}function cq(e){var{vertical:t=!0,verticalFill:n,fillOpacity:a,x:o,y:s,width:d,height:f,verticalPoints:p}=e;if(!t||!n||!n.length)return null;var h=p.map(v=>Math.round(v+o-o)).sort((v,x)=>v-x);o!==h[0]&&h.unshift(0);var m=h.map((v,x)=>{var b=!h[x+1],w=b?o+d-v:h[x+1]-v;if(w<=0)return null;var j=x%n.length;return S.createElement("rect",{key:"react-".concat(x),x:v,y:s,width:w,height:f,stroke:"none",fill:n[j],fillOpacity:a,className:"recharts-cartesian-grid-bg"})});return S.createElement("g",{className:"recharts-cartesian-gridstripes-vertical"},m)}var uq=(e,t)=>{var{xAxis:n,width:a,height:o,offset:s}=e;return TA(W0(Lt(Lt(Lt({},ba.defaultProps),n),{},{ticks:MA(n),viewBox:{x:0,y:0,width:a,height:o}})),s.left,s.left+s.width,t)},dq=(e,t)=>{var{yAxis:n,width:a,height:o,offset:s}=e;return TA(W0(Lt(Lt(Lt({},ba.defaultProps),n),{},{ticks:MA(n),viewBox:{x:0,y:0,width:a,height:o}})),s.top,s.top+s.height,t)},fq={horizontal:!0,vertical:!0,horizontalPoints:[],verticalPoints:[],stroke:"#ccc",fill:"none",verticalFill:[],horizontalFill:[],xAxisId:0,yAxisId:0};function sg(e){var t=Kg(),n=Gg(),a=zA(),o=Lt(Lt({},ga(e,fq)),{},{x:le(e.x)?e.x:a.left,y:le(e.y)?e.y:a.top,width:le(e.width)?e.width:a.width,height:le(e.height)?e.height:a.height}),{xAxisId:s,yAxisId:d,x:f,y:p,width:h,height:m,syncWithTicks:v,horizontalValues:x,verticalValues:b}=o,w=Wt(),j=ue(W=>Vj(W,"xAxis",s,w)),A=ue(W=>Vj(W,"yAxis",d,w));if(!le(h)||h<=0||!le(m)||m<=0||!le(f)||f!==+f||!le(p)||p!==+p)return null;var k=o.verticalCoordinatesGenerator||uq,N=o.horizontalCoordinatesGenerator||dq,{horizontalPoints:C,verticalPoints:D}=o;if((!C||!C.length)&&typeof N=="function"){var M=x&&x.length,R=N({yAxis:A?Lt(Lt({},A),{},{ticks:M?x:A.ticks}):void 0,width:t,height:n,offset:a},M?!0:v);Rl(Array.isArray(R),"horizontalCoordinatesGenerator should return Array but instead it returned [".concat(typeof R,"]")),Array.isArray(R)&&(C=R)}if((!D||!D.length)&&typeof k=="function"){var B=b&&b.length,Z=k({xAxis:j?Lt(Lt({},j),{},{ticks:B?b:j.ticks}):void 0,width:t,height:n,offset:a},B?!0:v);Rl(Array.isArray(Z),"verticalCoordinatesGenerator should return Array but instead it returned [".concat(typeof Z,"]")),Array.isArray(Z)&&(D=Z)}return S.createElement("g",{className:"recharts-cartesian-grid"},S.createElement(iq,{fill:o.fill,fillOpacity:o.fillOpacity,x:o.x,y:o.y,width:o.width,height:o.height,ry:o.ry}),S.createElement(sq,Ga({},o,{horizontalPoints:C})),S.createElement(cq,Ga({},o,{verticalPoints:D})),S.createElement(oq,Ga({},o,{offset:a,horizontalPoints:C,xAxis:j,yAxis:A})),S.createElement(lq,Ga({},o,{offset:a,verticalPoints:D,xAxis:j,yAxis:A})))}sg.displayName="CartesianGrid";function Vw(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Xw(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Vw(Object(n),!0).forEach(function(a){hq(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Vw(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function hq(e,t,n){return(t=pq(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function pq(e){var t=mq(e,"string");return typeof t=="symbol"?t:t+""}function mq(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var gq={xAxis:{},yAxis:{},zAxis:{}},EN=Pn({name:"cartesianAxis",initialState:gq,reducers:{addXAxis(e,t){e.xAxis[t.payload.id]=t.payload},removeXAxis(e,t){delete e.xAxis[t.payload.id]},addYAxis(e,t){e.yAxis[t.payload.id]=t.payload},removeYAxis(e,t){delete e.yAxis[t.payload.id]},addZAxis(e,t){e.zAxis[t.payload.id]=t.payload},removeZAxis(e,t){delete e.zAxis[t.payload.id]},updateYAxisWidth(e,t){var{id:n,width:a}=t.payload;e.yAxis[n]&&(e.yAxis[n]=Xw(Xw({},e.yAxis[n]),{},{width:a}))}}}),{addXAxis:vq,removeXAxis:yq,addYAxis:xq,removeYAxis:bq,addZAxis:qI,removeZAxis:$I,updateYAxisWidth:jq}=EN.actions,wq=EN.reducer,Sq=["children"],Aq=["dangerouslySetInnerHTML","ticks"];function CN(e,t,n){return(t=Oq(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Oq(e){var t=kq(e,"string");return typeof t=="symbol"?t:t+""}function kq(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function cg(){return cg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},cg.apply(null,arguments)}function TN(e,t){if(e==null)return{};var n,a,o=Nq(e,t);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function Nq(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function Eq(e){var t=rt(),n=S.useMemo(()=>{var{children:s}=e,d=TN(e,Sq);return d},[e]),a=ue(s=>Br(s,n.id)),o=n===a;return S.useEffect(()=>(t(vq(n)),()=>{t(yq(n))}),[n,t]),o?e.children:null}var Cq=e=>{var{xAxisId:t,className:n}=e,a=ue(RA),o=Wt(),s="xAxis",d=ue(b=>jo(b,s,t,o)),f=ue(b=>Ok(b,s,t,o)),p=ue(b=>jk(b,t)),h=ue(b=>Iz(b,t));if(p==null||h==null)return null;var{dangerouslySetInnerHTML:m,ticks:v}=e,x=TN(e,Aq);return S.createElement(ba,cg({},x,{scale:d,x:h.x,y:h.y,width:p.width,height:p.height,className:Ke("recharts-".concat(s," ").concat(s),n),viewBox:a,ticks:f}))},Tq=e=>{var t,n,a,o,s;return S.createElement(Eq,{interval:(t=e.interval)!==null&&t!==void 0?t:"preserveEnd",id:e.xAxisId,scale:e.scale,type:e.type,padding:e.padding,allowDataOverflow:e.allowDataOverflow,domain:e.domain,dataKey:e.dataKey,allowDuplicatedCategory:e.allowDuplicatedCategory,allowDecimals:e.allowDecimals,tickCount:e.tickCount,includeHidden:(n=e.includeHidden)!==null&&n!==void 0?n:!1,reversed:e.reversed,ticks:e.ticks,height:e.height,orientation:e.orientation,mirror:e.mirror,hide:e.hide,unit:e.unit,name:e.name,angle:(a=e.angle)!==null&&a!==void 0?a:0,minTickGap:(o=e.minTickGap)!==null&&o!==void 0?o:5,tick:(s=e.tick)!==null&&s!==void 0?s:!0,tickFormatter:e.tickFormatter},S.createElement(Cq,e))};class Cu extends S.Component{render(){return S.createElement(Tq,this.props)}}CN(Cu,"displayName","XAxis");CN(Cu,"defaultProps",{allowDataOverflow:ln.allowDataOverflow,allowDecimals:ln.allowDecimals,allowDuplicatedCategory:ln.allowDuplicatedCategory,height:ln.height,hide:!1,mirror:ln.mirror,orientation:ln.orientation,padding:ln.padding,reversed:ln.reversed,scale:ln.scale,tickCount:ln.tickCount,type:ln.type,xAxisId:0});var Mq=e=>{var{ticks:t,label:n,labelGapWithTick:a=5,tickSize:o=0,tickMargin:s=0}=e,d=0;if(t){t.forEach(m=>{if(m){var v=m.getBoundingClientRect();v.width>d&&(d=v.width)}});var f=n?n.getBoundingClientRect().width:0,p=o+s,h=d+p+f+(n?a:0);return Math.round(h)}return 0},_q=["dangerouslySetInnerHTML","ticks"];function MN(e,t,n){return(t=Dq(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Dq(e){var t=Pq(e,"string");return typeof t=="symbol"?t:t+""}function Pq(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function ug(){return ug=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},ug.apply(null,arguments)}function Rq(e,t){if(e==null)return{};var n,a,o=zq(e,t);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function zq(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function Bq(e){var t=rt();return S.useEffect(()=>(t(xq(e)),()=>{t(bq(e))}),[e,t]),null}var Lq=e=>{var t,{yAxisId:n,className:a,width:o,label:s}=e,d=S.useRef(null),f=S.useRef(null),p=ue(RA),h=Wt(),m=rt(),v="yAxis",x=ue(C=>jo(C,v,n,h)),b=ue(C=>wk(C,n)),w=ue(C=>Hz(C,n)),j=ue(C=>Ok(C,v,n,h));if(S.useLayoutEffect(()=>{var C;if(!(o!=="auto"||!b||G0(s)||S.isValidElement(s))){var D=d.current,M=D==null||(C=D.tickRefs)===null||C===void 0?void 0:C.current,{tickSize:R,tickMargin:B}=D.props,Z=Mq({ticks:M,label:f.current,labelGapWithTick:5,tickSize:R,tickMargin:B});Math.round(b.width)!==Math.round(Z)&&m(jq({id:n,width:Z}))}},[d,d==null||(t=d.current)===null||t===void 0||(t=t.tickRefs)===null||t===void 0?void 0:t.current,b==null?void 0:b.width,b,m,s,n,o]),b==null||w==null)return null;var{dangerouslySetInnerHTML:A,ticks:k}=e,N=Rq(e,_q);return S.createElement(ba,ug({},N,{ref:d,labelRef:f,scale:x,x:w.x,y:w.y,width:b.width,height:b.height,className:Ke("recharts-".concat(v," ").concat(v),a),viewBox:p,ticks:j}))},Uq=e=>{var t,n,a,o,s;return S.createElement(S.Fragment,null,S.createElement(Bq,{interval:(t=e.interval)!==null&&t!==void 0?t:"preserveEnd",id:e.yAxisId,scale:e.scale,type:e.type,domain:e.domain,allowDataOverflow:e.allowDataOverflow,dataKey:e.dataKey,allowDuplicatedCategory:e.allowDuplicatedCategory,allowDecimals:e.allowDecimals,tickCount:e.tickCount,padding:e.padding,includeHidden:(n=e.includeHidden)!==null&&n!==void 0?n:!1,reversed:e.reversed,ticks:e.ticks,width:e.width,orientation:e.orientation,mirror:e.mirror,hide:e.hide,unit:e.unit,name:e.name,angle:(a=e.angle)!==null&&a!==void 0?a:0,minTickGap:(o=e.minTickGap)!==null&&o!==void 0?o:5,tick:(s=e.tick)!==null&&s!==void 0?s:!0,tickFormatter:e.tickFormatter}),S.createElement(Lq,e))},qq={allowDataOverflow:sn.allowDataOverflow,allowDecimals:sn.allowDecimals,allowDuplicatedCategory:sn.allowDuplicatedCategory,hide:!1,mirror:sn.mirror,orientation:sn.orientation,padding:sn.padding,reversed:sn.reversed,scale:sn.scale,tickCount:sn.tickCount,type:sn.type,width:sn.width,yAxisId:0};class Tu extends S.Component{render(){return S.createElement(Uq,this.props)}}MN(Tu,"displayName","YAxis");MN(Tu,"defaultProps",qq);var fm={exports:{}},hm={};/**
 * @license React
 * use-sync-external-store-with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ww;function $q(){if(Ww)return hm;Ww=1;var e=po();function t(p,h){return p===h&&(p!==0||1/p===1/h)||p!==p&&h!==h}var n=typeof Object.is=="function"?Object.is:t,a=e.useSyncExternalStore,o=e.useRef,s=e.useEffect,d=e.useMemo,f=e.useDebugValue;return hm.useSyncExternalStoreWithSelector=function(p,h,m,v,x){var b=o(null);if(b.current===null){var w={hasValue:!1,value:null};b.current=w}else w=b.current;b=d(function(){function A(M){if(!k){if(k=!0,N=M,M=v(M),x!==void 0&&w.hasValue){var R=w.value;if(x(R,M))return C=R}return C=M}if(R=C,n(N,M))return R;var B=v(M);return x!==void 0&&x(R,B)?(N=M,R):(N=M,C=B)}var k=!1,N,C,D=m===void 0?null:m;return[function(){return A(h())},D===null?void 0:function(){return A(D())}]},[h,m,v,x]);var j=a(p,b[0],b[1]);return s(function(){w.hasValue=!0,w.value=j},[j]),f(j),j},hm}var Zw;function Iq(){return Zw||(Zw=1,fm.exports=$q()),fm.exports}Iq();function Hq(e){e()}function Yq(){let e=null,t=null;return{clear(){e=null,t=null},notify(){Hq(()=>{let n=e;for(;n;)n.callback(),n=n.next})},get(){const n=[];let a=e;for(;a;)n.push(a),a=a.next;return n},subscribe(n){let a=!0;const o=t={callback:n,next:null,prev:t};return o.prev?o.prev.next=o:e=o,function(){!a||e===null||(a=!1,o.next?o.next.prev=o.prev:t=o.prev,o.prev?o.prev.next=o.next:e=o.next)}}}}var Fw={notify(){},get:()=>[]};function Kq(e,t){let n,a=Fw,o=0,s=!1;function d(j){m();const A=a.subscribe(j);let k=!1;return()=>{k||(k=!0,A(),v())}}function f(){a.notify()}function p(){w.onStateChange&&w.onStateChange()}function h(){return s}function m(){o++,n||(n=e.subscribe(p),a=Yq())}function v(){o--,n&&o===0&&(n(),n=void 0,a.clear(),a=Fw)}function x(){s||(s=!0,m())}function b(){s&&(s=!1,v())}const w={addNestedSub:d,notifyNestedSubs:f,handleChangeWrapper:p,isSubscribed:h,trySubscribe:x,tryUnsubscribe:b,getListeners:()=>a};return w}var Gq=()=>typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",Vq=Gq(),Xq=()=>typeof navigator<"u"&&navigator.product==="ReactNative",Wq=Xq(),Zq=()=>Vq||Wq?S.useLayoutEffect:S.useEffect,Fq=Zq(),pm=Symbol.for("react-redux-context"),mm=typeof globalThis<"u"?globalThis:{};function Qq(){if(!S.createContext)return{};const e=mm[pm]??(mm[pm]=new Map);let t=e.get(S.createContext);return t||(t=S.createContext(null),e.set(S.createContext,t)),t}var Jq=Qq();function e$(e){const{children:t,context:n,serverState:a,store:o}=e,s=S.useMemo(()=>{const p=Kq(o);return{store:o,subscription:p,getServerState:a?()=>a:void 0}},[o,a]),d=S.useMemo(()=>o.getState(),[o]);Fq(()=>{const{subscription:p}=s;return p.onStateChange=p.notifyNestedSubs,p.trySubscribe(),d!==o.getState()&&p.notifyNestedSubs(),()=>{p.tryUnsubscribe(),p.onStateChange=void 0}},[s,d]);const f=n||Jq;return S.createElement(f.Provider,{value:s},t)}var t$=e$,n$=(e,t)=>t,F0=K([n$,Ie,tz,At,qk,Lr,KB,jt],ZB),Q0=e=>{var t=e.currentTarget.getBoundingClientRect(),n=t.width/e.currentTarget.offsetWidth,a=t.height/e.currentTarget.offsetHeight;return{chartX:Math.round((e.clientX-t.left)/n),chartY:Math.round((e.clientY-t.top)/a)}},_N=_n("mouseClick"),DN=ts();DN.startListening({actionCreator:_N,effect:(e,t)=>{var n=e.payload,a=F0(t.getState(),Q0(n));(a==null?void 0:a.activeIndex)!=null&&t.dispatch(nB({activeIndex:a.activeIndex,activeDataKey:void 0,activeCoordinate:a.activeCoordinate}))}});var dg=_n("mouseMove"),PN=ts();PN.startListening({actionCreator:dg,effect:(e,t)=>{var n=e.payload,a=t.getState(),o=z0(a,a.tooltip.settings.shared),s=F0(a,Q0(n));o==="axis"&&((s==null?void 0:s.activeIndex)!=null?t.dispatch(Dk({activeIndex:s.activeIndex,activeDataKey:void 0,activeCoordinate:s.activeCoordinate})):t.dispatch(_k()))}});function r$(e,t){return t instanceof HTMLElement?"HTMLElement <".concat(t.tagName,' class="').concat(t.className,'">'):t===window?"global.window":t}var Qw={accessibilityLayer:!0,barCategoryGap:"10%",barGap:4,barSize:void 0,className:void 0,maxBarSize:void 0,stackOffset:"none",syncId:void 0,syncMethod:"index"},RN=Pn({name:"rootProps",initialState:Qw,reducers:{updateOptions:(e,t)=>{var n;e.accessibilityLayer=t.payload.accessibilityLayer,e.barCategoryGap=t.payload.barCategoryGap,e.barGap=(n=t.payload.barGap)!==null&&n!==void 0?n:Qw.barGap,e.barSize=t.payload.barSize,e.maxBarSize=t.payload.maxBarSize,e.stackOffset=t.payload.stackOffset,e.syncId=t.payload.syncId,e.syncMethod=t.payload.syncMethod,e.className=t.payload.className}}}),a$=RN.reducer,{updateOptions:i$}=RN.actions,zN=Pn({name:"polarOptions",initialState:null,reducers:{updatePolarOptions:(e,t)=>t.payload}}),{updatePolarOptions:II}=zN.actions,o$=zN.reducer,BN=_n("keyDown"),LN=_n("focus"),J0=ts();J0.startListening({actionCreator:BN,effect:(e,t)=>{var n=t.getState(),a=n.rootProps.accessibilityLayer!==!1;if(a){var{keyboardInteraction:o}=n.tooltip,s=e.payload;if(!(s!=="ArrowRight"&&s!=="ArrowLeft"&&s!=="Enter")){var d=Number(B0(o,si(n))),f=Lr(n);if(s==="Enter"){var p=Su(n,"axis","hover",String(o.index));t.dispatch(tg({active:!o.active,activeIndex:o.index,activeDataKey:o.dataKey,activeCoordinate:p}));return}var h=Vz(n),m=h==="left-to-right"?1:-1,v=s==="ArrowRight"?1:-1,x=d+v*m;if(!(f==null||x>=f.length||x<0)){var b=Su(n,"axis","hover",String(x));t.dispatch(tg({active:!0,activeIndex:x.toString(),activeDataKey:void 0,activeCoordinate:b}))}}}}});J0.startListening({actionCreator:LN,effect:(e,t)=>{var n=t.getState(),a=n.rootProps.accessibilityLayer!==!1;if(a){var{keyboardInteraction:o}=n.tooltip;if(!o.active&&o.index==null){var s="0",d=Su(n,"axis","hover",String(s));t.dispatch(tg({activeDataKey:void 0,active:!0,activeIndex:s,activeCoordinate:d}))}}}});var Cn=_n("externalEvent"),UN=ts();UN.startListening({actionCreator:Cn,effect:(e,t)=>{if(e.payload.handler!=null){var n=t.getState(),a={activeCoordinate:zB(n),activeDataKey:Yk(n),activeIndex:ho(n),activeLabel:Hk(n),activeTooltipIndex:ho(n),isTooltipActive:BB(n)};e.payload.handler(a,e.payload.reactEvent)}}});var l$=K([wo],e=>e.tooltipItemPayloads),s$=K([l$,ds,(e,t,n)=>t,(e,t,n)=>n],(e,t,n,a)=>{var o=e.find(f=>f.settings.dataKey===a);if(o!=null){var{positions:s}=o;if(s!=null){var d=t(s,n);return d}}}),qN=_n("touchMove"),$N=ts();$N.startListening({actionCreator:qN,effect:(e,t)=>{var n=e.payload,a=t.getState(),o=z0(a,a.tooltip.settings.shared);if(o==="axis"){var s=F0(a,Q0({clientX:n.touches[0].clientX,clientY:n.touches[0].clientY,currentTarget:n.currentTarget}));(s==null?void 0:s.activeIndex)!=null&&t.dispatch(Dk({activeIndex:s.activeIndex,activeDataKey:void 0,activeCoordinate:s.activeCoordinate}))}else if(o==="item"){var d,f=n.touches[0],p=document.elementFromPoint(f.clientX,f.clientY);if(!p||!p.getAttribute)return;var h=p.getAttribute(hD),m=(d=p.getAttribute(pD))!==null&&d!==void 0?d:void 0,v=s$(t.getState(),h,m);t.dispatch(Mk({activeDataKey:m,activeIndex:h,activeCoordinate:v}))}}});var c$=lA({brush:NU,cartesianAxis:wq,chartData:hL,graphicalItems:P7,layout:B4,legend:ED,options:sL,polarAxis:N7,polarOptions:o$,referenceElements:PU,rootProps:a$,tooltip:rB}),u$=function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"Chart";return s4({reducer:c$,preloadedState:t,middleware:a=>a({serializableCheck:!1}).concat([DN.middleware,PN.middleware,J0.middleware,UN.middleware,$N.middleware]),devTools:{serialize:{replacer:r$},name:"recharts-".concat(n)}})};function d$(e){var{preloadedState:t,children:n,reduxStoreName:a}=e,o=Wt(),s=S.useRef(null);if(o)return n;s.current==null&&(s.current=u$(t,a));var d=Rg;return S.createElement(t$,{context:d,store:s.current},n)}function f$(e){var{layout:t,width:n,height:a,margin:o}=e,s=rt(),d=Wt();return S.useEffect(()=>{d||(s(P4(t)),s(R4({width:n,height:a})),s(D4(o)))},[s,d,t,n,a,o]),null}function h$(e){var t=rt();return S.useEffect(()=>{t(i$(e))},[t,e]),null}var p$=["children"];function m$(e,t){if(e==null)return{};var n,a,o=g$(e,t);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function g$(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function Mu(){return Mu=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Mu.apply(null,arguments)}var v$={width:"100%",height:"100%"},y$=S.forwardRef((e,t)=>{var n=Kg(),a=Gg(),o=LA();if(!su(n)||!su(a))return null;var{children:s,otherAttributes:d,title:f,desc:p}=e,h,m;return typeof d.tabIndex=="number"?h=d.tabIndex:h=o?0:void 0,typeof d.role=="string"?m=d.role:m=o?"application":void 0,S.createElement(Sg,Mu({},d,{title:f,desc:p,role:m,tabIndex:h,width:n,height:a,style:v$,ref:t}),s)}),x$=e=>{var{children:t}=e,n=ue(Vu);if(!n)return null;var{width:a,height:o,y:s,x:d}=n;return S.createElement(Sg,{width:a,height:o,x:d,y:s},t)},Jw=S.forwardRef((e,t)=>{var{children:n}=e,a=m$(e,p$),o=Wt();return o?S.createElement(x$,null,n):S.createElement(y$,Mu({ref:t},a),n)});function b$(){var e=rt(),[t,n]=S.useState(null),a=ue(fD);return S.useEffect(()=>{if(t!=null){var o=t.getBoundingClientRect(),s=o.width/t.offsetWidth;vn(s)&&s!==a&&e(z4(s))}},[t,e,a]),n}function eS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function j$(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?eS(Object(n),!0).forEach(function(a){w$(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):eS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function w$(e,t,n){return(t=S$(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function S$(e){var t=A$(e,"string");return typeof t=="symbol"?t:t+""}function A$(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var O$=S.forwardRef((e,t)=>{var{children:n,className:a,height:o,onClick:s,onContextMenu:d,onDoubleClick:f,onMouseDown:p,onMouseEnter:h,onMouseLeave:m,onMouseMove:v,onMouseUp:x,onTouchEnd:b,onTouchMove:w,onTouchStart:j,style:A,width:k}=e,N=rt(),[C,D]=S.useState(null),[M,R]=S.useState(null);gL();var B=b$(),Z=S.useCallback(Y=>{B(Y),typeof t=="function"&&t(Y),D(Y),R(Y)},[B,t,D,R]),W=S.useCallback(Y=>{N(_N(Y)),N(Cn({handler:s,reactEvent:Y}))},[N,s]),se=S.useCallback(Y=>{N(dg(Y)),N(Cn({handler:h,reactEvent:Y}))},[N,h]),ee=S.useCallback(Y=>{N(_k()),N(Cn({handler:m,reactEvent:Y}))},[N,m]),te=S.useCallback(Y=>{N(dg(Y)),N(Cn({handler:v,reactEvent:Y}))},[N,v]),ve=S.useCallback(()=>{N(LN())},[N]),be=S.useCallback(Y=>{N(BN(Y.key))},[N]),pe=S.useCallback(Y=>{N(Cn({handler:d,reactEvent:Y}))},[N,d]),H=S.useCallback(Y=>{N(Cn({handler:f,reactEvent:Y}))},[N,f]),Q=S.useCallback(Y=>{N(Cn({handler:p,reactEvent:Y}))},[N,p]),re=S.useCallback(Y=>{N(Cn({handler:x,reactEvent:Y}))},[N,x]),me=S.useCallback(Y=>{N(Cn({handler:j,reactEvent:Y}))},[N,j]),T=S.useCallback(Y=>{N(qN(Y)),N(Cn({handler:w,reactEvent:Y}))},[N,w]),q=S.useCallback(Y=>{N(Cn({handler:b,reactEvent:Y}))},[N,b]);return S.createElement(Zk.Provider,{value:C},S.createElement(TS.Provider,{value:M},S.createElement("div",{className:Ke("recharts-wrapper",a),style:j$({position:"relative",cursor:"default",width:k,height:o},A),onClick:W,onContextMenu:pe,onDoubleClick:H,onFocus:ve,onKeyDown:be,onMouseDown:Q,onMouseEnter:se,onMouseLeave:ee,onMouseMove:te,onMouseUp:re,onTouchEnd:q,onTouchMove:T,onTouchStart:me,ref:Z},n)))}),k$=["children","className","width","height","style","compact","title","desc"];function N$(e,t){if(e==null)return{};var n,a,o=E$(e,t);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function E$(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var C$=S.forwardRef((e,t)=>{var{children:n,className:a,width:o,height:s,style:d,compact:f,title:p,desc:h}=e,m=N$(e,k$),v=Xe(m,!1);return f?S.createElement(Jw,{otherAttributes:v,title:p,desc:h},n):S.createElement(O$,{className:a,style:d,width:o,height:s,onClick:e.onClick,onMouseLeave:e.onMouseLeave,onMouseEnter:e.onMouseEnter,onMouseMove:e.onMouseMove,onMouseDown:e.onMouseDown,onMouseUp:e.onMouseUp,onContextMenu:e.onContextMenu,onDoubleClick:e.onDoubleClick,onTouchStart:e.onTouchStart,onTouchMove:e.onTouchMove,onTouchEnd:e.onTouchEnd},S.createElement(Jw,{otherAttributes:v,title:p,desc:h,ref:t},S.createElement(zU,null,n)))}),T$=["width","height"];function fg(){return fg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},fg.apply(null,arguments)}function M$(e,t){if(e==null)return{};var n,a,o=_$(e,t);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function _$(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var D$={top:5,right:5,bottom:5,left:5},P$={accessibilityLayer:!0,layout:"horizontal",stackOffset:"none",barCategoryGap:"10%",barGap:4,margin:D$,reverseStackOrder:!1,syncMethod:"index"},R$=S.forwardRef(function(t,n){var a,o=ga(t.categoricalChartProps,P$),{width:s,height:d}=o,f=M$(o,T$);if(!su(s)||!su(d))return null;var{chartName:p,defaultTooltipEventType:h,validateTooltipEventTypes:m,tooltipPayloadSearcher:v,categoricalChartProps:x}=t,b={chartName:p,defaultTooltipEventType:h,validateTooltipEventTypes:m,tooltipPayloadSearcher:v,eventEmitter:void 0};return S.createElement(d$,{preloadedState:{options:b},reduxStoreName:(a=x.id)!==null&&a!==void 0?a:p},S.createElement(kU,{chartData:x.data}),S.createElement(f$,{width:s,height:d,layout:o.layout,margin:o.margin}),S.createElement(h$,{accessibilityLayer:o.accessibilityLayer,barCategoryGap:o.barCategoryGap,maxBarSize:o.maxBarSize,stackOffset:o.stackOffset,barGap:o.barGap,barSize:o.barSize,syncId:o.syncId,syncMethod:o.syncMethod,className:o.className}),S.createElement(C$,fg({},f,{width:s,height:d,ref:n})))}),z$=["axis","item"],tS=S.forwardRef((e,t)=>S.createElement(R$,{chartName:"BarChart",defaultTooltipEventType:"axis",validateTooltipEventTypes:z$,tooltipPayloadSearcher:oL,categoricalChartProps:e,ref:t}));const B$=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"}),c.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]}),nS=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M5.52 19c.64-2.2 1.84-3.38 3.48-4.32 1.04-.6 2.15-.98 3.19-.98.81 0 1.59.21 2.3.51 1.64.7 2.84 1.82 3.48 4.02"}),c.jsx("circle",{cx:"12",cy:"7.5",r:"4.5"})]}),L$=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),c.jsx("polyline",{points:"12 5 19 12 12 19"})]}),U$=c.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"32",height:"32",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1",strokeLinecap:"round",strokeLinejoin:"round",children:c.jsx("polyline",{points:"22 12 18 12 15 21 9 3 6 12 2 12"})}),q$=()=>{const e=ar(),[t,n]=S.useState(!1),[a,o]=S.useState([]),[s,d]=S.useState(0),[f,p]=S.useState(null),[h,m]=S.useState(!0),[v,x]=S.useState(null),[b,w]=S.useState("credit-score"),[j,A]=S.useState({industryAvg:0,excellenceStd:0}),[k,N]=S.useState({annualRevenue:"",timeInBusiness:"",loanHistory:"",industry:"Technology Solutions",existingDebt:"",creditUtilization:""});S.useEffect(()=>{(async()=>{try{const q=await fetch("http://127.0.0.1:5000/get_credit_scores");if(!q.ok)throw new Error(`HTTP error! status: ${q.status}`);const Y=await q.json();if(Y&&Array.isArray(Y.credit_scores)&&Y.credit_scores.length>0){o(Y.credit_scores);const F=Y.credit_scores,ie=Math.round(F.reduce((de,et)=>de+et,0)/F.length),ge=Math.round([...F].sort((de,et)=>et-de)[Math.floor(F.length*.1)]);A({industryAvg:ie,excellenceStd:ge}),m(!1)}else x("No credit scores found or invalid data format."),m(!1)}catch(q){console.error("Failed to fetch credit scores:",q),x("Failed to connect to the model. Please ensure the Flask backend is running."),m(!1)}})()},[]),S.useEffect(()=>{let T;if(a.length>0){const q=a[0];p(q),C(q),d(0),a.length>1&&(T=setInterval(()=>{d(Y=>{const F=(Y+1)%a.length,ie=a[F];return p(ie),C(ie),F})},15e3))}return()=>{T&&clearInterval(T)}},[a]);const C=T=>{let q={annualRevenue:"",timeInBusiness:"",loanHistory:"",industry:"Technology Solutions",existingDebt:"",creditUtilization:""};T>=830?q={annualRevenue:"R1,345,436",timeInBusiness:"12",loanHistory:"No defaults, 100% on-time payments",industry:"Technology Solutions",existingDebt:"R750,000",creditUtilization:"10"}:T>=790?q={annualRevenue:"R8,500,000",timeInBusiness:"8",loanHistory:"One minor delay, no defaults",industry:"Technology Solutions",existingDebt:"R1,800,000",creditUtilization:"15"}:T>=740?q={annualRevenue:"R6,200,000",timeInBusiness:"6",loanHistory:"Two minor delays, no defaults",industry:"Technology Solutions",existingDebt:"R2,300,000",creditUtilization:"20"}:T>=690?q={annualRevenue:"R3,800,000",timeInBusiness:"4",loanHistory:"One default, some delays",industry:"Technology Solutions",existingDebt:"R3,200,000",creditUtilization:"30"}:q={annualRevenue:"R1,500,000",timeInBusiness:"2",loanHistory:"Multiple defaults, frequent delays",industry:"Technology Solutions",existingDebt:"R4,500,000",creditUtilization:"40"},N(q)},D=f||650,M=T=>T>=800?"#28a745":T>=740?"#32CD32":T>=670?"#ffc107":T>=580?"#FF9800":"#F44336",R=T=>T>=800?"Excellent credit score. Highly likely to be approved for loans with favorable terms.":T>=740?"Very good credit score. Strong chance of loan approval.":T>=670?"Good credit score. Good chance of loan approval.":T>=580?"Fair credit score. Loan approval might be possible with conditions.":"Poor credit score. Loan approval may be challenging. Consider improving financial health.",[B,Z]=S.useState({paymentHistory:80,creditUtilization:20,businessAge:5,cashFlowStability:70,industryRiskManagement:60,existingDebt:2e5,loanHistory:"Good",annualRevenue:5e6}),[W,se]=S.useState(D),ee=()=>{const{paymentHistory:T,creditUtilization:q,businessAge:Y,cashFlowStability:F,industryRiskManagement:ie,existingDebt:ge,loanHistory:de,annualRevenue:et}=B,_e=300,ne=850,xe={paymentHistory:35,creditUtilization:30,businessAge:10,cashFlowStability:10,industryRiskManagement:5,debtToRevenue:5},we=T/100*xe.paymentHistory,J=(1-q/100)*xe.creditUtilization,at=Y/20*xe.businessAge,Ee=F/100*xe.cashFlowStability,Ot=ie/100*xe.industryRiskManagement,mt=ge/(et||1)*100,it=Math.max(0,(1-mt/100)*xe.debtToRevenue),ci=de==="Good"?5:de==="Fair"?2.5:0,fs=we+J+at+Ee+Ot+it+ci,Ao=_e+fs/100*(ne-_e);T<50||q>70||mt>50||de==="Poor"?se(Math.min(Math.max(Math.round(Ao*.9),300),850)):se(Math.min(Math.max(Math.round(Ao),300),850))};S.useEffect(()=>{ee()},[B]);const te=()=>{e("/dashboard")},ve=()=>{e("/view")},be=()=>{e("/documents")},pe=["Debt-to-Revenue Ratio (%)","Credit Utilization (%)"],H=[{metric:"Credit Score",your:D,industry:j.industryAvg,excellent:j.excellenceStd},{metric:"Debt-to-Revenue Ratio (%)",your:25,industry:30,excellent:10},{metric:"Payment History (%)",your:85,industry:80,excellent:95},{metric:"Credit Utilization (%)",your:20,industry:25,excellent:15}],Q=(T,q,Y,F)=>F?q<Y?`Your ${T} is ${q}%, which is better (lower) than the industry average of ${Y}%.`:`Your ${T} is ${q}%, which is worse (higher) than the industry average of ${Y}%.`:q>Y?`Your ${T} is ${q}%, which is better (higher) than the industry average of ${Y}%.`:`Your ${T} is ${q}%, which is worse (lower) than the industry average of ${Y}%.`,re=H.filter(T=>pe.includes(T.metric)?T.your<T.industry:T.your>T.industry),me=H.filter(T=>pe.includes(T.metric)?T.your>T.industry:T.your<T.industry);return c.jsxs("div",{className:"font-arial min-h-screen bg-gray-100 text-gray-800",children:[c.jsx("style",{children:`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes progress {
                    from { stroke-dasharray: 0 283; }
                    to { stroke-dasharray: ${(D-300)/550*283} 283; }
                }
                .font-arial {
                    font-family: 'Arial', 'Helvetica Neue', Helvetica, sans-serif;
                }
                .credit-score-header {
                    background: #fff;
                    padding: 12px 40px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                    border-bottom: 1px solid #e0e0e0;
                    animation: fadeIn 0.5s ease-out;
                }
                .credit-score-header-left {
                    display: flex;
                    align-items: center;
                    position: relative;
                }
                .credit-score-logo-tagline {
                    display: flex;
                    flex-direction: column;
                    font-weight: bold;
                    font-size: 10px;
                    line-height: 1.1;
                    color: #4a4a4a;
                    position: absolute;
                    right: 60px;
                    white-space: nowrap;
                    transition: transform 0.3s ease;
                }
                .credit-score-logo-tagline:hover {
                    transform: translateY(-2px);
                }
                .credit-score-absa-logo-img {
                    height: 35px;
                    width: 80px;
                    background-image: url('/absa-logo.jpeg');
                    background-size: contain;
                    background-repeat: no-repeat;
                    background-position: center;
                    margin-left: 10px;
                    transition: transform 0.3s ease;
                }
                .credit-score-absa-logo-img:hover {
                    transform: scale(1.05);
                }
                .credit-score-nav-links {
                    display: flex;
                    align-items: center;
                    gap: 25px;
                    flex-grow: 1;
                    justify-content: center;
                }
                .credit-score-nav-links a {
                    text-decoration: none;
                    color: #555;
                    font-size: 14px;
                    font-weight: 500;
                    padding: 5px 0;
                    transition: color 0.3s ease, border-bottom-color 0.3s ease, transform 0.2s ease;
                }
                .credit-score-nav-links a:hover, .credit-score-nav-links a.active {
                    color: #800020;
                    border-bottom: 2px solid #800020;
                    transform: translateY(-2px);
                }
                .credit-score-header-right {
                    display: flex;
                    align-items: center;
                    gap: 20px;
                }
                .credit-score-header-right .icon-btn {
                    background: none;
                    border: none;
                    cursor: pointer;
                    padding: 5px;
                    display: flex;
                    align-items: center;
                    color: #555;
                    transition: color 0.3s ease, transform 0.2s ease;
                }
                .credit-score-header-right .icon-btn:hover {
                    color: #800020;
                    transform: scale(1.1);
                }
                .credit-score-user-info {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    font-size: 14px;
                    font-weight: bold;
                    color: #333;
                    transition: color 0.3s ease;
                }
                .credit-score-user-info:hover {
                    color: #800020;
                }
                .credit-score-user-info svg {
                    color: #800020;
                    transition: transform 0.3s ease;
                }
                .credit-score-user-info:hover svg {
                    transform: rotate(10deg);
                }
                .credit-score-main-content {
                    padding: 30px 40px;
                    flex-grow: 1;
                    animation: fadeIn 0.7s ease-out;
                    max-width: 1200px;
                    margin: 20px auto;
                    width: 100%;
                }
                .credit-score-breadcrumb {
                    display: flex;
                    align-items: center;
                    font-size: 0.9rem;
                    color: #777;
                    margin-bottom: 20px;
                    animation: fadeIn 0.5s ease-out;
                }
                .credit-score-breadcrumb a {
                    color: #555;
                    text-decoration: none;
                    transition: color 0.3s ease;
                }
                .credit-score-breadcrumb a:hover {
                    color: #800020;
                }
                .credit-score-breadcrumb span {
                    color: #333;
                    font-weight: bold;
                }
                .credit-score-breadcrumb svg {
                    margin: 0 10px;
                    color: #777;
                }
                .credit-score-form-section {
                    background: #fff;
                    border-radius: 8px;
                    padding: 25px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                    margin-bottom: 30px;
                    position: relative;
                    overflow: hidden;
                    animation: fadeIn 0.8s ease-out;
                }
                .credit-score-form-section .icon-background {
                    position: absolute;
                    top: 15px;
                    right: 15px;
                    color: rgba(128, 0, 32, 0.1);
                    pointer-events: none;
                    transform: rotate(-15deg);
                }
                .credit-score-form-section .icon-background svg {
                    width: 64px;
                    height: 64px;
                }
                .credit-score-form-section h2 {
                    font-size: 1.8rem;
                    font-weight: bold;
                    color: #333;
                    margin-bottom: 10px;
                }
                .credit-score-form-section p {
                    font-size: 1rem;
                    color: #777;
                    margin-bottom: 20px;
                }
                .credit-score-form-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                    gap: 30px;
                    margin-bottom: 30px;
                }
                .credit-score-form-group {
                    animation: fadeIn 0.5s ease-out;
                }
                .credit-score-form-group label {
                    display: block;
                    font-size: 0.9rem;
                    font-weight: bold;
                    color: #555;
                    margin-bottom: 8px;
                    transition: color 0.3s ease;
                }
                .credit-score-form-group:hover label {
                    color: #800020;
                }
                .credit-score-form-group .read-only-input {
                    width: 100%;
                    padding: 12px;
                    border: 1px solid #e0e0e0;
                    border-radius: 5px;
                    font-size: 0.9rem;
                    color: #333;
                    background: #f9f9f9;
                    cursor: default;
                    box-shadow: inset 0 1px 3px rgba(0,0,0,0.05);
                    transition: border-color 0.3s ease, box-shadow 0.3s ease;
                }
                .credit-score-form-group .read-only-input:focus {
                    outline: none;
                    border-color: #e0e0e0;
                    box-shadow: inset 0 1px 3px rgba(0,0,0,0.05);
                }
                .credit-score-tabs {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 4px;
                    background: #f0f0f0;
                    border-radius: 8px;
                    margin-bottom: 25px;
                    position: sticky;
                    top: 60px;
                    z-index: 10;
                    box-shadow: 0 2px 6px rgba(0,0,0,0.05);
                    padding: 2px;
                }
                .credit-score-tab {
                    flex: 1;
                    padding: 12px 20px;
                    text-align: center;
                    background: #fff;
                    cursor: pointer;
                    border-radius: 6px;
                    transition: background 0.3s ease, color 0.3s ease, transform 0.2s ease, box-shadow 0.2s ease;
                }
                .credit-score-tab:hover {
                    background: #f9f9f9;
                    transform: translateY(-2px);
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                }
                .credit-score-tab.active {
                    background: #800020;
                    color: #fff;
                    font-weight: 500;
                    transform: translateY(-2px);
                }
                .credit-score-tab-content {
                    display: none;
                    padding: 20px;
                    background: #fff;
                    border-radius: 8px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                    transition: opacity 0.3s ease;
                }
                .credit-score-tab-content.active {
                    display: block;
                    animation: fadeIn 0.5s ease-out;
                }
                .credit-score-card {
                    background: #fff;
                    border-radius: 8px;
                    padding: 20px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                    margin-bottom: 20px;
                }
                .credit-score-card h3 {
                    font-size: 1.5rem;
                    font-weight: bold;
                    color: #333;
                    margin-bottom: 10px;
                    text-align: center;
                }
                .credit-score-card p {
                    font-size: 0.9rem;
                    color: #777;
                    margin-bottom: 15px;
                    text-align: center;
                }
                .credit-score-slider-container {
                    margin-bottom: 20px;
                }
                .credit-score-slider {
                    width: 100%;
                    height: 6px;
                    background: linear-gradient(to right, #e0e0e0, #e0e0e0);
                    border-radius: 3px;
                    appearance: none;
                    outline: none;
                    cursor: pointer;
                }
                .credit-score-slider::-webkit-slider-runnable-track {
                    background: linear-gradient(to right, #800020 0%, #800020 var(--filled-width, 0%), #e8e8e8 var(--filled-width, 0%), #e8e8e8 100%);
                    border-radius: 3px;
                    height: 6px;
                }
                .credit-score-slider::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    width: 14px;
                    height: 14px;
                    background: #800020;
                    border: 2px solid #fff;
                    border-radius: 50%;
                    box-shadow: 0 0 6px rgba(0,0,0,0.2);
                    cursor: pointer;
                    transition: transform 0.2s ease;
                }
                .credit-score-slider::-webkit-slider-thumb:hover {
                    transform: scale(1.2);
                }
                .credit-score-slider::-moz-range-track {
                    background: linear-gradient(to right, #800020 0%, #800020 var(--filled-width, 0%), #e8e8e8 var(--filled-width, 0%), #e8e8e8 100%);
                    border-radius: 3px;
                    height: 6px;
                }
                .credit-score-slider::-moz-range-thumb {
                    width: 14px;
                    height: 14px;
                    background: #800020;
                    border: 2px solid #fff;
                    border-radius: 50%;
                    box-shadow: 0 0 6px rgba(0,0,0,0.2);
                    cursor: pointer;
                }
                .credit-score-slider-value {
                    display: flex;
                    justify-content: space-between;
                    font-size: 0.85rem;
                    color: #555;
                    margin-top: 6px;
                }
                .credit-score-select {
                    width: 100%;
                    padding: 12px;
                    border: 1px solid #e0e0e0;
                    border-radius: 5px;
                    font-size: 0.9rem;
                    color: #333;
                    background: #fff;
                    box-shadow: inset 0 1px 3px rgba(0,0,0,0.05);
                    appearance: none;
                    cursor: pointer;
                    transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.2s ease;
                }
                .credit-score-select:hover {
                    border-color: #d0d0d0;
                    transform: translateY(-1px);
                }
                .credit-score-select:focus {
                    outline: none;
                    border-color: #800020;
                    box-shadow: 0 0 5px rgba(128, 0, 32, 0.3);
                }
                .credit-score-circular-bar {
                    position: relative;
                    width: 200px;
                    height: 200px;
                    margin: 0 auto;
                }
                .credit-score-circular-bar svg {
                    transform: rotate(-90deg);
                }
                .credit-score-circular-bar .background-circle {
                    fill: none;
                    stroke: #e0e0e0;
                    stroke-width: 15;
                }
                .credit-score-circular-bar .progress-circle {
                    fill: none;
                    stroke: ${M(D)};
                    stroke-width: 15;
                    stroke-linecap: round;
                    stroke-dasharray: 283;
                    stroke-dashoffset: ${283-(D-300)/550*283};
                    transition: stroke-dashoffset 0.5s ease-out;
                }
                .credit-score-circular-bar .center-text {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    font-size: 2rem;
                    font-weight: bold;
                    color: ${M(D)};
                }
                .simulation-circular-bar {
                    position: relative;
                    width: 200px;
                    height: 200px;
                    margin: 0 auto;
                }
                .simulation-circular-bar svg {
                    transform: rotate(-90deg);
                }
                .simulation-circular-bar .background-circle {
                    fill: none;
                    stroke: #e0e0e0;
                    stroke-width: 15;
                }
                .simulation-circular-bar .progress-circle {
                    fill: none;
                    stroke: ${M(W)};
                    stroke-width: 15;
                    stroke-linecap: round;
                    stroke-dasharray: 283;
                    stroke-dashoffset: ${283-(W-300)/550*283};
                    transition: stroke-dashoffset 0.5s ease-out;
                }
                .simulation-circular-bar .center-text {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    font-size: 2rem;
                    font-weight: bold;
                    color: ${M(W)};
                }
                .slider-grid {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 25px;
                    margin-bottom: 30px;
                }
                @media (max-width: 1200px) {
                    .credit-score-header {
                        padding: 12px 20px;
                    }
                    .credit-score-nav-links {
                        gap: 15px;
                    }
                    .credit-score-main-content {
                        padding: 20px;
                    }
                    .credit-score-form-grid {
                        grid-template-columns: 1fr;
                    }
                    .slider-grid {
                        grid-template-columns: 1fr;
                    }
                }
                @media (max-width: 768px) {
                    .credit-score-header {
                        flex-direction: column;
                        align-items: flex-start;
                        padding: 12px 15px;
                    }
                    .credit-score-header-left, .credit-score-header-right {
                        width: 100%;
                        justify-content: space-between;
                        margin-bottom: 10px;
                    }
                    .credit-score-logo-tagline {
                        position: static;
                        text-align: left;
                        margin-right: 0;
                        margin-bottom: 10px;
                    }
                    .credit-score-absa-logo-img {
                        margin-left: 0;
                    }
                    .credit-score-nav-links {
                        display: none;
                    }
                    .credit-score-form-section {
                        padding: 20px;
                    }
                    .credit-score-tabs {
                        flex-direction: column;
                        top: 50px;
                    }
                    .credit-score-tab {
                        width: 100%;
                    }
                    .slider-grid {
                        grid-template-columns: 1fr;
                    }
                    .credit-score-circular-bar, .simulation-circular-bar {
                        width: 150px;
                        height: 150px;
                    }
                    .credit-score-circular-bar .center-text, .simulation-circular-bar .center-text {
                        font-size: 1.5rem;
                    Ascendant: 1;
                    }
                }
                table {
                    border: 1px solid #e0e0e0;
                    border-radius: 5px;
                    overflow: hidden;
                }
                th, td {
                    padding: 12px;
                    border-bottom: 1px solid #e0e0e0;
                }
                th {
                    background: #f0f0f0;
                    font-weight: bold;
                }
                tr:last-child td {
                    border-bottom: none;
                }
            `}),c.jsxs("header",{className:"credit-score-header",children:[c.jsxs("div",{className:"credit-score-header-left",children:[c.jsxs("div",{className:"credit-score-logo-tagline",children:[c.jsx("span",{children:"Your"}),c.jsx("span",{children:"Story"}),c.jsx("span",{children:"Matters"})]}),c.jsx("div",{className:"credit-score-absa-logo-img"})]}),c.jsxs("nav",{className:"credit-score-nav-links",children:[c.jsx("a",{href:"#",onClick:te,children:"Dashboard"}),c.jsx("a",{href:"#",onClick:ve,children:"Applications"}),c.jsx("a",{href:"#",onClick:be,children:"Documents"}),c.jsx("a",{href:"#",children:"Payments"}),c.jsx("a",{href:"#",children:"Resources"})]}),c.jsxs("div",{className:"credit-score-header-right",children:[c.jsx("button",{className:"icon-btn",children:B$}),c.jsxs("div",{className:"credit-score-user-info",children:[nS," Network Navigators"]}),c.jsx("button",{className:"md:hidden icon-btn",onClick:()=>n(!t),children:c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("line",{x1:"3",y1:"12",x2:"21",y2:"12"}),c.jsx("line",{x1:"3",y1:"6",x2:"21",y2:"6"}),c.jsx("line",{x1:"3",y1:"18",x2:"21",y2:"18"})]})})]})]}),t&&c.jsx("div",{className:"credit-score-mobile-menu md:hidden",children:c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",onClick:te,children:"Dashboard"})}),c.jsx("li",{children:c.jsx("a",{href:"#",onClick:ve,children:"Applications"})}),c.jsx("li",{children:c.jsx("a",{href:"#",onClick:be,className:"active",children:"Documents"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Payments"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Resources"})}),c.jsxs("li",{className:"user-info",children:[nS," Network Navigators"]})]})}),c.jsxs("main",{className:"credit-score-main-content",children:[c.jsxs("div",{className:"credit-score-breadcrumb",children:[c.jsx("a",{href:"#",onClick:te,children:"Dashboard"}),L$,c.jsx("span",{children:"Credit Score"})]}),c.jsxs("div",{className:"credit-score-tabs",children:[c.jsx("div",{className:`credit-score-tab ${b==="credit-score"?"active":""}`,onClick:()=>w("credit-score"),children:"Credit Score"}),c.jsx("div",{className:`credit-score-tab ${b==="simulation"?"active":""}`,onClick:()=>w("simulation"),children:"What-If Simulation"}),c.jsx("div",{className:`credit-score-tab ${b==="benchmarks"?"active":""}`,onClick:()=>w("benchmarks"),children:"Benchmarks"})]}),c.jsxs("div",{className:"credit-score-tab-content active",style:{display:b==="credit-score"?"block":"none"},children:[h&&c.jsx("p",{children:"Loading credit score..."}),v&&c.jsx("p",{className:"text-red-500",children:v}),!h&&!v&&c.jsxs("section",{className:"credit-score-form-section",children:[c.jsx("h2",{children:"AI-Powered SME Credit Score Assessment"}),c.jsx("p",{children:"This live demonstration displays a dynamically updated credit score calculated by our advanced AI model, based on a sample of South African SME data from our dataset."}),c.jsxs("div",{className:"credit-score-form-grid",children:[c.jsxs("div",{className:"credit-score-form-group",children:[c.jsx("label",{children:"Annual Business Revenue (ZAR)"}),c.jsx("input",{type:"text",name:"annualRevenue",value:k.annualRevenue,readOnly:!0,className:"read-only-input"})]}),c.jsxs("div",{className:"credit-score-form-group",children:[c.jsx("label",{children:"Time in Business (Years)"}),c.jsx("input",{type:"text",name:"timeInBusiness",value:k.timeInBusiness,readOnly:!0,className:"read-only-input"})]}),c.jsxs("div",{className:"credit-score-form-group",children:[c.jsx("label",{children:"Previous Loan Repayment History"}),c.jsx("input",{type:"text",name:"loanHistory",value:k.loanHistory,readOnly:!0,className:"read-only-input"})]}),c.jsxs("div",{className:"credit-score-form-group",children:[c.jsx("label",{children:"Industry"}),c.jsx("input",{type:"text",name:"industry",value:k.industry,readOnly:!0,className:"read-only-input"})]}),c.jsxs("div",{className:"credit-score-form-group",children:[c.jsx("label",{children:"Total Existing Business Debt (ZAR)"}),c.jsx("input",{type:"text",name:"existingDebt",value:k.existingDebt,readOnly:!0,className:"read-only-input"})]}),c.jsxs("div",{className:"credit-score-form-group",children:[c.jsx("label",{children:"Credit Utilization Ratio (%)"}),c.jsx("input",{type:"text",name:"creditUtilization",value:k.creditUtilization,readOnly:!0,className:"read-only-input"})]})]}),c.jsx("div",{className:"text-center text-gray-500 text-sm italic",children:"The fields above represent typical data points analyzed by our model for SME credit assessment."}),c.jsx("div",{className:"icon-background",children:U$})]}),!h&&!v&&c.jsxs("div",{className:"credit-score-card",children:[c.jsx("h3",{children:"Current Credit Score"}),c.jsx("p",{children:"Your current SME credit score"}),c.jsxs("div",{className:"credit-score-circular-bar",children:[c.jsxs("svg",{width:"200",height:"200",children:[c.jsx("defs",{children:c.jsxs("linearGradient",{id:"gradient",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[c.jsx("stop",{offset:"0%",style:{stopColor:M(D),stopOpacity:1}}),c.jsx("stop",{offset:"100%",style:{stopColor:M(D),stopOpacity:.2}})]})}),c.jsx("circle",{className:"background-circle",cx:"100",cy:"100",r:"90"}),c.jsx("circle",{className:"progress-circle",cx:"100",cy:"100",r:"90",style:{transition:"stroke-dashoffset 0.5s ease-out"}})]}),c.jsx("div",{className:"center-text",children:Math.round(D).toString().replace(/,/g,"")})]}),c.jsx("p",{className:"text-center text-lg font-semibold",style:{color:M(D)},children:R(D)})]})]}),c.jsx("div",{className:"credit-score-tab-content",style:{display:b==="simulation"?"block":"none"},children:c.jsxs("div",{className:"credit-score-card",children:[c.jsx("h3",{children:"What-If Simulation"}),c.jsx("p",{children:"Test how different factors might affect your credit score"}),c.jsxs("div",{className:"slider-grid",children:[c.jsxs("div",{className:"credit-score-slider-container",style:{"--filled-width":`${B.paymentHistory/100*100}%`},children:[c.jsx("label",{className:"text-sm font-medium",children:"Payment History (%)"}),c.jsx("input",{type:"range",min:"0",max:"100",step:"5",value:B.paymentHistory,onChange:T=>Z(q=>({...q,paymentHistory:parseInt(T.target.value)})),className:"credit-score-slider"}),c.jsxs("div",{className:"credit-score-slider-value",children:[c.jsx("span",{children:"0%"}),c.jsxs("span",{children:[B.paymentHistory,"%"]}),c.jsx("span",{children:"100%"})]})]}),c.jsxs("div",{className:"credit-score-slider-container",style:{"--filled-width":`${B.creditUtilization/100*100}%`},children:[c.jsx("label",{className:"text-sm font-medium",children:"Credit Utilization (%)"}),c.jsx("input",{type:"range",min:"0",max:"100",step:"5",value:B.creditUtilization,onChange:T=>Z(q=>({...q,creditUtilization:parseInt(T.target.value)})),className:"credit-score-slider"}),c.jsxs("div",{className:"credit-score-slider-value",children:[c.jsx("span",{children:"0%"}),c.jsxs("span",{children:[B.creditUtilization,"%"]}),c.jsx("span",{children:"100%"})]})]}),c.jsxs("div",{className:"credit-score-slider-container",style:{"--filled-width":`${B.businessAge/20*100}%`},children:[c.jsx("label",{className:"text-sm font-medium",children:"Business Age (Years)"}),c.jsx("input",{type:"range",min:"0",max:"20",step:"1",value:B.businessAge,onChange:T=>Z(q=>({...q,businessAge:parseInt(T.target.value)})),className:"credit-score-slider"}),c.jsxs("div",{className:"credit-score-slider-value",children:[c.jsx("span",{children:"0"}),c.jsx("span",{children:B.businessAge}),c.jsx("span",{children:"20"})]})]}),c.jsxs("div",{className:"credit-score-slider-container",style:{"--filled-width":`${B.cashFlowStability/100*100}%`},children:[c.jsx("label",{className:"text-sm font-medium",children:"Cash Flow Stability (%)"}),c.jsx("input",{type:"range",min:"0",max:"100",step:"5",value:B.cashFlowStability,onChange:T=>Z(q=>({...q,cashFlowStability:parseInt(T.target.value)})),className:"credit-score-slider"}),c.jsxs("div",{className:"credit-score-slider-value",children:[c.jsx("span",{children:"0%"}),c.jsxs("span",{children:[B.cashFlowStability,"%"]}),c.jsx("span",{children:"100%"})]})]}),c.jsxs("div",{className:"credit-score-slider-container",style:{"--filled-width":`${B.industryRiskManagement/100*100}%`},children:[c.jsx("label",{className:"text-sm font-medium",children:"Industry Risk Management (%)"}),c.jsx("input",{type:"range",min:"0",max:"100",step:"5",value:B.industryRiskManagement,onChange:T=>Z(q=>({...q,industryRiskManagement:parseInt(T.target.value)})),className:"credit-score-slider"}),c.jsxs("div",{className:"credit-score-slider-value",children:[c.jsx("span",{children:"0%"}),c.jsxs("span",{children:[B.industryRiskManagement,"%"]}),c.jsx("span",{children:"100%"})]})]}),c.jsxs("div",{className:"credit-score-slider-container",style:{"--filled-width":`${B.existingDebt/3e7*100}%`},children:[c.jsx("label",{className:"text-sm font-medium",children:"Total Existing Debt (ZAR)"}),c.jsx("input",{type:"range",min:"0",max:"30000000",step:"100000",value:B.existingDebt,onChange:T=>Z(q=>({...q,existingDebt:parseFloat(T.target.value)})),className:"credit-score-slider"}),c.jsxs("div",{className:"credit-score-slider-value",children:[c.jsx("span",{children:"0"}),c.jsx("span",{children:B.existingDebt.toLocaleString()}),c.jsx("span",{children:"30M"})]})]}),c.jsxs("div",{className:"credit-score-slider-container",children:[c.jsx("label",{className:"text-sm font-medium",children:"Loan Repayment History"}),c.jsxs("select",{value:B.loanHistory,onChange:T=>Z(q=>({...q,loanHistory:T.target.value})),className:"credit-score-select",children:[c.jsx("option",{value:"Poor",children:"Poor"}),c.jsx("option",{value:"Fair",children:"Fair"}),c.jsx("option",{value:"Good",children:"Good"})]})]}),c.jsxs("div",{className:"credit-score-slider-container",style:{"--filled-width":`${B.annualRevenue/3e7*100}%`},children:[c.jsx("label",{className:"text-sm font-medium",children:"Annual Revenue (ZAR)"}),c.jsx("input",{type:"range",min:"0",max:"30000000",step:"500000",value:B.annualRevenue,onChange:T=>Z(q=>({...q,annualRevenue:parseFloat(T.target.value)})),className:"credit-score-slider"}),c.jsxs("div",{className:"credit-score-slider-value",children:[c.jsx("span",{children:"0"}),c.jsx("span",{children:B.annualRevenue.toLocaleString()}),c.jsx("span",{children:"30M"})]})]})]}),c.jsxs("div",{className:"mt-6 text-center",children:[c.jsxs("div",{className:"simulation-circular-bar",children:[c.jsxs("svg",{width:"200",height:"200",children:[c.jsx("defs",{children:c.jsxs("linearGradient",{id:"simulation-gradient",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[c.jsx("stop",{offset:"0%",style:{stopColor:M(W),stopOpacity:1}}),c.jsx("stop",{offset:"100%",style:{stopColor:M(W),stopOpacity:.2}})]})}),c.jsx("circle",{className:"background-circle",cx:"100",cy:"100",r:"90"}),c.jsx("circle",{className:"progress-circle",cx:"100",cy:"100",r:"90",style:{transition:"stroke-dashoffset 0.5s ease-out"}})]}),c.jsx("div",{className:"center-text",children:Math.round(W).toString().replace(/,/g,"")})]}),c.jsx("p",{className:"text-center text-lg font-semibold",style:{color:M(W)},children:R(W)})]})]})}),c.jsx("div",{className:"credit-score-tab-content",style:{display:b==="benchmarks"?"block":"none"},children:h?c.jsx("p",{children:"Loading benchmarks..."}):v?c.jsx("p",{className:"text-red-500",children:v}):c.jsxs("div",{className:"credit-score-card",children:[c.jsx("h3",{children:"Industry Benchmarking"}),c.jsx("p",{children:"Compare your performance against industry averages and excellence standards based on model data"}),c.jsx("div",{className:"h-96 mb-6",children:c.jsx(fw,{width:"100%",height:"100%",children:c.jsxs(tS,{data:H,margin:{top:20,right:30,left:20,bottom:5},children:[c.jsx(sg,{strokeDasharray:"3 3"}),c.jsx(Cu,{dataKey:"metric"}),c.jsx(Tu,{}),c.jsx(ow,{}),c.jsx($l,{}),c.jsx(fa,{dataKey:"your",fill:"#3B82F6",name:"Your Score"}),c.jsx(fa,{dataKey:"industry",fill:"#9CA3AF",name:"Industry Average"}),c.jsx(fa,{dataKey:"excellent",fill:"#10B981",name:"Excellence Standard"})]})})}),c.jsx("div",{style:{height:"400px"},children:c.jsx(fw,{width:"100%",height:"100%",children:c.jsxs(tS,{data:H,children:[c.jsx(sg,{strokeDasharray:"3 3"}),c.jsx(Cu,{dataKey:"metric"}),c.jsx(Tu,{}),c.jsx(ow,{}),c.jsx($l,{}),c.jsx(fa,{dataKey:"your",fill:"#3B82F6",name:"Your Score"}),c.jsx(fa,{dataKey:"industry",fill:"#9CA3AF",name:"Industry Average"}),c.jsx(fa,{dataKey:"excellent",fill:"#10B981",name:"Excellence Standard"})]})})}),c.jsxs("div",{children:[c.jsx("h4",{className:"text-lg font-semibold text-gray-800 mt-4",children:"Performance Summary"}),c.jsxs("p",{className:"text-gray-700 mb-4",children:["You have ",re.length," strengths and ",me.length," areas for improvement compared to the industry average."]}),c.jsx("h4",{className:"text-lg font-semibold text-gray-800 mt-4",children:"Strengths"}),c.jsx("ul",{className:"mb-4",children:re.map(T=>c.jsx("li",{className:"text-green-600 mb-2",children:Q(T.metric,T.your,T.industry,pe.includes(T.metric))},T.metric))}),c.jsx("h4",{className:"text-lg font-semibold text-gray-800 mt-4",children:"Areas for Improvement"}),c.jsx("ul",{children:me.map(T=>c.jsxs("li",{className:"text-orange-600 mb-2",children:[Q(T.metric,T.your,T.industry,pe.includes(T.metric)),"Aim for ",pe.includes(T.metric)?"lower":"higher"," values to reach excellence (",T.excellent,"%)."]},T.metric))})]})]})})]})]})};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $$=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),I$=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,n,a)=>a?a.toUpperCase():n.toLowerCase()),rS=e=>{const t=I$(e);return t.charAt(0).toUpperCase()+t.slice(1)},IN=(...e)=>e.filter((t,n,a)=>!!t&&t.trim()!==""&&a.indexOf(t)===n).join(" ").trim(),H$=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Y$={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K$=S.forwardRef(({color:e="currentColor",size:t=24,strokeWidth:n=2,absoluteStrokeWidth:a,className:o="",children:s,iconNode:d,...f},p)=>S.createElement("svg",{ref:p,...Y$,width:t,height:t,stroke:e,strokeWidth:a?Number(n)*24/Number(t):n,className:IN("lucide",o),...!s&&!H$(f)&&{"aria-hidden":"true"},...f},[...d.map(([h,m])=>S.createElement(h,m)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zn=(e,t)=>{const n=S.forwardRef(({className:a,...o},s)=>S.createElement(K$,{ref:s,iconNode:t,className:IN(`lucide-${$$(rS(e))}`,`lucide-${e}`,a),...o}));return n.displayName=rS(e),n};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G$=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],gm=zn("arrow-right",G$);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V$=[["path",{d:"M15 13a3 3 0 1 0-6 0",key:"10j68g"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",key:"k3hazp"}],["circle",{cx:"12",cy:"8",r:"2",key:"1822b1"}]],X$=zn("book-user",V$);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W$=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]],hg=zn("calculator",W$);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z$=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polygon",{points:"10 8 16 12 10 16 10 8",key:"1cimsy"}]],F$=zn("circle-play",Z$);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q$=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],Qi=zn("file-text",Q$);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J$=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m14.5 12.5-5 5",key:"b62r18"}],["path",{d:"m9.5 12.5 5 5",key:"1rk7el"}]],eI=zn("file-x",J$);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tI=[["path",{d:"M10 18v-7",key:"wt116b"}],["path",{d:"M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z",key:"1m329m"}],["path",{d:"M14 18v-7",key:"vav6t3"}],["path",{d:"M18 18v-7",key:"aexdmj"}],["path",{d:"M3 22h18",key:"8prr45"}],["path",{d:"M6 18v-7",key:"1ivflk"}]],nI=zn("landmark",tI);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rI=[["path",{d:"m3 11 18-5v12L3 14v-3z",key:"n962bs"}],["path",{d:"M11.6 16.8a3 3 0 1 1-5.8-1.6",key:"1yl0tm"}]],aI=zn("megaphone",rI);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iI=[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]],oI=zn("message-square",iI);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lI=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],sI=zn("user",lI);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cI=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",key:"ftymec"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2",key:"158x01"}]],aS=zn("video",cI);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uI=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]],dI=zn("wrench",uI),fI=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"}),c.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]}),hI=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M5.52 19c.64-2.2 1.84-3.38 3.48-4.32 1.04-.6 2.15-.98 3.19-.98.81 0 1.59.21 2.3.51 1.64.7 2.84 1.82 3.48 4.02"}),c.jsx("circle",{cx:"12",cy:"7.5",r:"4.5"})]}),pI=()=>{const e=ar();return c.jsxs("header",{className:"dashboard-header",children:[c.jsxs("div",{className:"dashboard-header-left",children:[c.jsxs("div",{className:"dashboard-logo-tagline",children:[c.jsx("span",{children:"Your"}),c.jsx("span",{children:"Story"}),c.jsx("span",{children:"Matters"})]}),c.jsx("div",{className:"dashboard-absa-logo-img"})]}),c.jsxs("nav",{className:"dashboard-nav-links",children:[c.jsx("a",{href:"/dashboard",children:"Dashboard"}),c.jsx("a",{href:"/view",children:"Applications"}),c.jsx("a",{href:"/documents",children:"Documents"}),c.jsx("a",{href:"/payments",children:"Payments"}),c.jsx("a",{href:"/resources",className:"active",onClick:()=>e("/resources"),children:"Resources"})]}),c.jsxs("div",{className:"dashboard-header-right",children:[c.jsx("button",{className:"icon-btn",children:fI}),c.jsxs("div",{className:"dashboard-user-info",children:[hI," Network Navigators"]})]})]})},mI=[{title:"Business Planning",icon:c.jsx(nI,{className:"w-5 h-5 text-gray-600"}),description:"Strategic resources to help you plan for growth and success.",links:[{name:"Business Plan Template",icon:c.jsx(Qi,{size:18,className:"text-[#800020]"})},{name:"SWOT Analysis Guide",icon:c.jsx(Qi,{size:18,className:"text-[#800020]"})},{name:"Strategic Planning Video",icon:c.jsx(aS,{size:18,className:"text-[#800020]"})}]},{title:"Financial Management",icon:c.jsx(hg,{className:"w-5 h-5 text-gray-600"}),description:"Tools and guides to help manage your business finances effectively.",links:[{name:"Cash Flow Template",icon:c.jsx(Qi,{size:18,className:"text-[#800020]"})},{name:"Tax Planning Guide",icon:c.jsx(Qi,{size:18,className:"text-[#800020]"})},{name:"ROI Calculator",icon:c.jsx(hg,{size:18,className:"text-[#800020]"})}]},{title:"Marketing & Sales",icon:c.jsx(aI,{className:"w-5 h-5 text-gray-600"}),description:"Resources to help you attract customers and grow your business.",links:[{name:"Digital Marketing Guide",icon:c.jsx(Qi,{size:18,className:"text-[#800020]"})},{name:"Sales Strategy Template",icon:c.jsx(Qi,{size:18,className:"text-[#800020]"})},{name:"Customer Acquisition Webinar",icon:c.jsx(aS,{size:18,className:"text-[#800020]"})}]}],gI=[{icon:c.jsx(F$,{size:32,className:"text-[#800020]"}),title:"SME Growth Strategies",description:"Learn effective strategies for scaling your business sustainably.",tags:[{text:"Webinar",bg:"bg-red-100",text_color:"#800020"},{text:"45 min",bg:"bg-gray-200",text_color:"text-gray-800"}]},{icon:c.jsx(dI,{size:32,className:"text-[#800020]"}),title:"Cash Flow Management Guide",description:"Essential strategies for maintaining healthy business cash flow.",tags:[{text:"Guide",bg:"bg-blue-100",text_color:"text-blue-800"},{text:"24 pages",bg:"bg-gray-200",text_color:"text-gray-800"}]},{icon:c.jsx(hg,{size:32,className:"text-[#800020]"}),title:"Business Loan Calculator",description:"Interactive tool to plan your loan repayments and budget effectively.",tags:[{text:"Tool",bg:"bg-green-100",text_color:"text-green-800"},{text:"Interactive",bg:"bg-gray-200",text_color:"text-gray-800"}]},{icon:c.jsx(eI,{size:32,className:"text-[#800020]"}),title:"Financial Projection Template",description:"Excel template to forecast your business financials.",tags:[{text:"Template",bg:"bg-purple-100",text_color:"text-purple-800"},{text:"Excel file",bg:"bg-gray-200",text_color:"text-gray-800"}]}],vI=[{topic:"Tax Planning for SMEs",date:"Apr 05, 2025",time:"10:00 AM",speaker:"Sarah Ndlovu, Tax Specialist"},{topic:"Digital Marketing Essentials",date:"Apr 12, 2025",time:"02:00 PM",speaker:"Michael Chen, Marketing Consultant"},{topic:"Navigating Business Funding",date:"Apr 20, 2025",time:"11:00 AM",speaker:"Thabo Molefe, ABSA Business Banker"}];function yI(){return c.jsxs("div",{className:"dashboard-container",children:[c.jsx("style",{children:`
          .dashboard-container {
            font-family: 'Arial', 'Helvetica Neue', Helvetica, sans-serif;
            background-color: #f2f2f2; /* Light grey background */
            color: #333;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
          }

          /* Header Styles (Copied from Dashboard) */
          .dashboard-header {
            background: #fff;
            padding: 10px 40px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
            border-bottom: 1px solid #e0e0e0;
          }

          .dashboard-header-left {
            display: flex;
            align-items: center;
            position: relative;
          }

          .dashboard-logo-tagline {
            display: flex;
            flex-direction: column;
            font-weight: bold;
            font-size: 10px;
            line-height: 1.1;
            color: #4a4a4a;
            position: absolute;
            right: 60px;
            white-space: nowrap;
            transform: rotate(0deg);
            transform-origin: bottom right;
            text-align: right; /* Add this line to align text to the right */
          }

          .dashboard-absa-logo-img {
            height: 35px;
            width: 80px;
            background-image: url('/absa-logo.jpeg'); /* Assuming logo is in public folder */
            background-size: contain;
            background-repeat: no-repeat;
            background-position: center;
            margin-left: 10px; /* Space from tagline */
          }

          .dashboard-nav-links {
            display: flex;
            align-items: center;
            gap: 25px;
            margin-left: 30px;
          }
          .dashboard-nav-links a {
            text-decoration: none;
            color: #555;
            font-size: 14px;
            font-weight: 500;
            padding: 5px 0;
            transition: color 0.3s ease, border-bottom-color 0.3s ease;
          }
          .dashboard-nav-links a:hover, .dashboard-nav-links a.active {
            color: #800020; /* Burgundy */
            border-bottom: 2px solid #800020; /* Burgundy */
          }

          .dashboard-header-right {
            display: flex;
            align-items: center;
            gap: 20px;
          }
          .dashboard-header-right .icon-btn {
            background: none;
            border: none;
            cursor: pointer;
            padding: 5px;
            display: flex;
            align-items: center;
            color: #555;
            transition: color 0.3s ease;
          }
          .dashboard-header-right .icon-btn:hover {
            color: #800020;
          }
          .dashboard-user-info {
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 14px;
            font-weight: bold;
            color: #333;
          }
          .dashboard-user-info svg {
            color: #800020; /* Burgundy */
          }

          /* Main Content */
          .dashboard-main-content {
            padding: 30px 40px;
            flex-grow: 1;
          }

          /* Hero Section */
          .resources-hero {
            background-color: #800020;
            color: white;
            border-radius: 8px;
            padding: 25px 30px;
            margin-bottom: 30px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            display: flex; /* Enable flex layout */
            justify-content: space-between; /* Space out content and button */
            align-items: center; /* Vertically align items */
          }

          .resources-hero-content {
            display: flex;
            flex-direction: column;
            gap: 15px;
          }

          .resources-hero-content h1 {
            font-size: 2rem;
            margin: 0;
            font-weight: bold;
          }

          .resources-hero-content p {
            font-size: 1rem;
            color: #f0f0f0;
            margin: 0;
          }

          .resources-hero-button {
            background-color: white;
            color: #800020;
            border: none;
            padding: 10px 20px;
            border-radius: 5px;
            font-weight: bold;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 5px;
            transition: background-color 0.3s ease, transform 0.2s ease;
          }

          .resources-hero-button:hover {
            background-color: #f0f0f0;
            transform: translateY(-2px);
          }

          /* Resource Categories */
          .resource-categories-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 30px;
            margin-bottom: 30px;
          }

          .resource-category-card {
            background: #fff;
            border-radius: 8px;
            padding: 25px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            display: flex;
            flex-direction: column;
            justify-content: space-between;
          }

          .resource-category-card-header {
            display: flex;
            align-items: center;
            margin-bottom: 15px;
          }

          .resource-category-card-header svg {
            margin-right: 10px;
            color: #555;
          }

          .resource-category-card-header h3 {
            font-size: 1.2rem;
            margin: 0;
            color: #333;
            font-weight: bold;
          }

          .resource-category-card p {
            font-size: 0.95rem;
            color: #555;
            margin-bottom: 15px;
            flex-grow: 1;
          }

          .resource-category-card ul {
            list-style: none;
            padding: 0;
            margin: 0;
            margin-bottom: 20px;
          }

          .resource-category-card ul li {
            margin-bottom: 10px;
          }

          .resource-category-card ul li a {
            display: flex;
            align-items: center;
            text-decoration: none;
            color: #555;
            transition: color 0.3s ease;
            font-weight: medium;
          }

          .resource-category-card ul li a svg {
            margin-right: 10px;
            color: #800020;
          }

          .resource-category-card .view-all-link {
            color: #800020;
            text-decoration: none;
            font-weight: bold;
            display: flex;
            align-items: center;
            gap: 5px;
          }

          .resource-category-card .view-all-link:hover {
            text-decoration: underline;
          }

          /* Featured Resources */
          .featured-resources-section h2 {
            font-size: 1.5rem;
            margin-top: 0;
            margin-bottom: 10px;
            color: #333;
            font-weight: bold;
          }

          .featured-resources-section .section-divider {
            width: 30px;
            height: 2px;
            background-color: #800020;
            margin-bottom: 20px;
          }

          .featured-resources-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 30px;
            margin-bottom: 30px;
          }

          .featured-resource-card {
            background: #fff;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            overflow: hidden;
            display: flex;
            flex-direction: column;
          }

          .featured-resource-card-icon-bg {
            background-color: #f8f8f8;
            padding: 20px;
            display: flex;
            justify-content: center;
            align-items: center;
            border-bottom: 1px solid #eee;
          }

          .featured-resource-card-icon-bg svg {
            color: #800020;
          }

          .featured-resource-card-content {
            padding: 20px;
            flex-grow: 1;
            display: flex;
            flex-direction: column;
          }

          .featured-resource-card-content h3 {
            font-size: 1.1rem;
            margin-top: 0;
            margin-bottom: 10px;
            color: #333;
            font-weight: bold;
          }

          .featured-resource-card-content p {
            font-size: 0.9rem;
            color: #555; /* Changed back to gray for main text */
            margin-bottom: 5px;
            flex-grow: 1;
          }

          .featured-resource-card-footer {
            display: flex;
            align-items: center;
            gap: 8px;
            padding-top: 15px;
            border-top: 1px solid #eee;
          }

          .featured-resource-card-footer span {
            background-color: #e0e0e0;
            color: #555;
            font-size: 0.8rem;
            font-weight: bold;
            padding: 5px 10px;
            border-radius: 4px;
          }

          /* Upcoming Webinars */
          .upcoming-webinars-section h2 {
            font-size: 1.5rem;
            margin-top: 0;
            margin-bottom: 10px;
            color: #333;
            font-weight: bold;
          }

          .upcoming-webinars-section .section-divider {
            width: 30px;
            height: 2px;
            background-color: #800020;
            margin-bottom: 20px;
          }

          .upcoming-webinars-table-container {
            background: #fff;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            overflow-x: auto;
          }

          .upcoming-webinars-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 0.9rem;
          }

          .upcoming-webinars-table th, .upcoming-webinars-table td {
            padding: 12px 15px;
            text-align: left;
            border-bottom: 1px solid #eee;
          }

          .upcoming-webinars-table th {
            background-color: #f8f8f8;
            font-weight: bold;
            color: #555;
            text-transform: uppercase;
          }

          .upcoming-webinars-table tbody tr:last-child td {
            border-bottom: none;
          }

          .upcoming-webinars-table .register-link {
            color: #800020;
            text-decoration: none;
            font-weight: bold;
          }

          .upcoming-webinars-table .register-link:hover {
            text-decoration: underline;
          }

          /* Expert Advice Section */
          .expert-advice-section {
            padding: 30px 0;
            margin-bottom: 30px;
          }

          .expert-advice-section h2 {
            font-size: 1.5rem;
            margin-top: 0;
            margin-bottom: 10px;
            color: #333;
            font-weight: bold;
          }

          .expert-advice-section .section-divider {
            width: 30px;
            height: 2px;
            background-color: #800020;
            margin-bottom: 20px;
          }

          .expert-advice-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 20px;
          }

          .expert-advice-card {
            background-color: #fff;
            border-radius: 8px;
            padding: 20px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            display: flex;
            align-items: center;
            gap: 15px;
          }

          .expert-advice-card svg {
            width: 40px;
            height: 40px;
            color: #800020;
          }

          .expert-advice-card-content {
            h3 {
              font-size: 1.1rem;
              margin-top: 0;
              margin-bottom: 5px;
              color: #333;
              font-weight: bold;
            }
            p {
              font-size: 0.9rem;
              color: #555; /* Main text is gray */
              margin: 0;
              margin-bottom: 5px;
            }
            .author {
              font-size: 0.8rem; /* Slightly smaller font for author */
              color: #555;
              margin-bottom: 10px;
              font-style: italic;
            }
            a {
              color: #800020; /* Burgundy link color */
              text-decoration: none;
              font-weight: bold;
              font-size: 0.85rem;
              display: flex;
              align-items: center;
              gap: 3px; /* Space for the arrow */
            }
            a:hover {
              text-decoration: underline;
            }
          }

          /* Personalized Support Section */
          .personalized-support-section {
            padding: 30px 0;
            background-color: #f8f8f8;
            border-radius: 8px;
            padding: 30px;
            margin-bottom: 30px;
          }

          .personalized-support-section h2 {
            font-size: 1.5rem;
            margin-top: 0;
            margin-bottom: 15px;
            color: #333;
            font-weight: bold;
          }

          .personalized-support-section p {
            font-size: 1rem;
            color: #555;
            margin-bottom: 20px;
          }

          .personalized-support-button {
            background-color: #800020;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 5px;
            font-weight: bold;
            cursor: pointer;
            transition: background-color 0.3s ease;
          }

          .personalized-support-button:hover {
            background-color: #600015;
          }

          /* Responsive Adjustments (Copied from Dashboard - adjust as needed for this layout) */
          @media (max-width: 1200px) {
            .dashboard-header {
              padding: 10px 20px;
            }
            .dashboard-nav-links {
              gap: 15px;
              margin-left: 15px;
            }
            .dashboard-main-content {
              padding: 20px;
            }
            .resource-categories-grid, .featured-resources-grid, .expert-advice-grid {
              grid-template-columns: 1fr; /* Stack columns on smaller screens */
            }
          }

          @media (max-width: 768px) {
            .dashboard-header {
              flex-direction: column;
              align-items: flex-start;
              padding: 10px 15px;
            }
            .dashboard-header-left, .dashboard-header-right {
              width: 100%;
              justify-content: space-between;
              margin-bottom: 10px;
            }
            .dashboard-logo-tagline {
              position: static; /* Remove absolute positioning on small screens */
              text-align: left;
              margin-right: 0;
              margin-bottom: 10px;
              transform: none; /* Remove rotation */
            }
            .dashboard-absa-logo-img {
              margin-left: 0;
            }
            .dashboard-nav-links {
              flex-wrap: wrap;
              justify-content: center;
              margin-left: 0;
              margin-top: 10px;
            }
            .dashboard-nav-links a {
              font-size: 13px;
              padding: 5px;
            }
            .resources-hero {
              padding: 20px;
              flex-direction: column; /* Stack on smaller screens */
              align-items: flex-start;
            }
            .resources-hero-content {
              align-items: flex-start;
            }
            .resources-hero button {
              width: 100%;
              margin-top: 15px;
              justify-content: center;
            }
            .resource-category-card, .featured-resource-card, .upcoming-webinars-table-container, .expert-advice-card {
              padding: 20px;
            }
            .upcoming-webinars-table th, .upcoming-webinars-table td {
              padding: 8px 10px;
              font-size: 0.85rem;
            }
            .personalized-support-section {
              padding: 20px;
              text-align: center;
            }
          }

          footer {
                    background-color: #1f2937;
                    color: #d1d5db;
                    padding: 2rem 1rem;
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                }
                footer h4 {
                    font-size: 1.125rem;
                    font-weight: 600;
                    color: #ffffff;
                    margin-bottom: 0.75rem;
                }
                footer ul {
                    list-style: none;
                    padding: 0;
                }
                footer ul li {
                    margin-bottom: 0.5rem;
                }
                footer a {
                    color: #d1d5db;
                    text-decoration: none;
                    transition: color 0.3s ease;
                }
                footer a:hover {
                    color: #ffffff;
                }
                footer .footer-content {
                    display: flex;
                    justify-content: space-around;
                    max-width: 1200px;
                    margin: 0 auto;
                    flex-wrap: wrap;
                }
                footer .footer-section {
                    flex: 1;
                    min-width: 200px;
                    margin: 0 1rem 1rem;
                }
                footer .border-t {
                    border-color: #4b5563;
                    margin-top: 1.5rem;
                    padding-top: 1rem;
                    text-align: center;
                    color: #9ca3af;
                }

                @media (max-width: 1024px) {
                    .login-header {
                        flex-direction: column;
                        align-items: flex-start;
                        padding: 10px 20px;
                    }
                    .login-header-right {
                        margin-top: 10px;
                        flex-wrap: wrap;
                        gap: 10px;
                    }
                    .login-nav-links {
                        display: none;
                    }
                    .mobile-menu-button {
                        display: block;
                    }
                    .mobile-menu.hidden {
                        display: none;
                    }
                    .mobile-menu {
                        display: block;
                        width: 100%;
                    }
                    .login-button-group {
                        margin-left: 0;
                    }
                    .hero-section {
                        padding: 3rem 1.5rem;
                    }
                    .hero-section h1 {
                        font-size: 2.5rem;
                    }
                    .hero-section p {
                        font-size: 1.125rem;
                    }
                    .benefits-section {
                        padding: 3rem 1.5rem;
                    }
                    .footer-content {
                        flex-direction: column;
                        align-items: center;
                    }
                    .footer-section {
                        margin-bottom: 1.5rem;
                    }
                }

                @media (max-width: 768px) {
                    .login-header {
                        padding: 10px 15px;
                    }
                    .header-logo-text {
                        display: none;
                    }
                    .hero-section h1 {
                        font-size: 2rem;
                    }
                    .hero-section p {
                        font-size: 1rem;
                    }
                    .hero-section .btn-container {
                        flex-direction: column;
                        gap: 1rem;
                    }
                    .benefits-section h2 {
                        font-size: 1.5rem;
                    }
                    .benefit-card {
                        padding: 1.25rem;
                    }
                }
        `}),c.jsx(pI,{}),c.jsxs("main",{className:"dashboard-main-content",children:[c.jsxs("section",{className:"resources-hero",children:[c.jsxs("div",{className:"resources-hero-content",children:[c.jsx("h1",{className:"text-4xl font-bold mb-2",children:"Business Resources"}),c.jsx("p",{className:"text-lg text-gray-200",children:"Access guides, tools, and expert advice to grow your business."})]}),c.jsxs("button",{className:"resources-hero-button",children:[c.jsx(X$,{className:"w-5 h-5 mr-2"}),"Book Consultation"]})]}),c.jsx("section",{className:"resource-categories-grid",children:mI.map((e,t)=>c.jsxs("div",{className:"resource-category-card",children:[c.jsxs("div",{className:"resource-category-card-header",children:[e.icon,c.jsx("h3",{children:e.title})]}),c.jsx("p",{children:e.description}),c.jsx("ul",{children:e.links.map((n,a)=>c.jsx("li",{children:c.jsxs("a",{href:"#",className:"flex items-center text-gray-700 hover:text-[#800020] transition duration-300",children:[n.icon,c.jsx("span",{className:"ml-3 font-medium",children:n.name})]})},a))}),c.jsxs("a",{href:"#",className:"view-all-link",children:["View all resources ",c.jsx(gm,{size:16})]})]},t))}),c.jsxs("section",{className:"featured-resources-section",children:[c.jsx("h2",{children:"Featured Resources"}),c.jsx("div",{className:"section-divider"}),c.jsx("div",{className:"featured-resources-grid",children:gI.map((e,t)=>c.jsxs("div",{className:"featured-resource-card",children:[c.jsx("div",{className:"featured-resource-card-icon-bg",children:c.jsx("div",{className:"bg-gray-200 rounded-full p-4",children:e.icon})}),c.jsxs("div",{className:"featured-resource-card-content",children:[c.jsx("h3",{children:e.title}),c.jsx("p",{children:e.description}),c.jsx("div",{className:"featured-resource-card-footer",children:e.tags.map((n,a)=>c.jsx("span",{className:`${n.bg} ${n.text_color}`,children:n.text},a))})]})]},t))})]}),c.jsxs("section",{className:"upcoming-webinars-section",children:[c.jsx("h2",{children:"Upcoming Webinars"}),c.jsx("div",{className:"section-divider"}),c.jsx("div",{className:"upcoming-webinars-table-container",children:c.jsxs("table",{className:"upcoming-webinars-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{children:"Topic"}),c.jsx("th",{children:"Date"}),c.jsx("th",{children:"Time"}),c.jsx("th",{children:"Speaker"}),c.jsx("th",{children:"Action"})]})}),c.jsx("tbody",{children:vI.map((e,t)=>c.jsxs("tr",{children:[c.jsx("td",{children:e.topic}),c.jsx("td",{children:e.date}),c.jsx("td",{children:e.time}),c.jsx("td",{children:e.speaker}),c.jsx("td",{children:c.jsx("a",{href:"#",className:"register-link",children:"Register"})})]},t))})]})})]}),c.jsxs("section",{className:"expert-advice-section",children:[c.jsx("h2",{children:"Expert Advice"}),c.jsx("div",{className:"section-divider"}),c.jsxs("div",{className:"expert-advice-grid",children:[c.jsxs("div",{className:"expert-advice-card",children:[c.jsx(sI,{className:"text-[#800020]"}),c.jsxs("div",{className:"expert-advice-card-content",children:[c.jsx("h3",{children:"5 Ways to Improve Your Business Credit Score"}),c.jsx("p",{children:"Building a strong credit profile is essential for accessing better financing options for your business."}),c.jsx("p",{className:"author",children:"By Lerato Khumalo, Financial Advisor"}),c.jsxs("a",{href:"#",className:"view-all-link",children:["Read article ",c.jsx(gm,{size:16})]})]})]}),c.jsxs("div",{className:"expert-advice-card",children:[c.jsx(oI,{className:"text-[#800020]"}),c.jsxs("div",{className:"expert-advice-card-content",children:[c.jsx("h3",{children:"Digitizing Your Small Business: A Step-by-Step Guide"}),c.jsx("p",{children:"Learn how to leverage technology to streamline operations and reach more customers."}),c.jsx("p",{className:"author",children:"By Priya Naidoo, Digital Transformation Consultant"}),c.jsxs("a",{href:"#",className:"view-all-link",children:["Read article ",c.jsx(gm,{size:1})]})]})]})]})]}),c.jsxs("section",{className:"personalized-support-section",children:[c.jsx("h2",{children:"Need Personalized Support?"}),c.jsx("p",{children:"Our team is here to provide you with the assistance you need to navigate your business journey. Whether you need help with your application, understanding resources, or something else, we're just a click away."}),c.jsx("button",{className:"personalized-support-button",children:"Book a Consultation"})]}),c.jsxs("footer",{children:[c.jsxs("div",{className:"footer-content",children:[c.jsxs("div",{className:"footer-section",children:[c.jsx("h4",{children:"About ABSA"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"About Us"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Careers"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Media Centre"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Investor Relations"})})]})]}),c.jsxs("div",{className:"footer-section",children:[c.jsx("h4",{children:"Products"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"Business Loans"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Banking Solutions"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Insurance"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Investments"})})]})]}),c.jsxs("div",{className:"footer-section",children:[c.jsx("h4",{children:"Support"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"Help Centre"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Contact Us"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Security Centre"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Report Fraud"})})]})]}),c.jsxs("div",{className:"footer-section",children:[c.jsx("h4",{children:"Legal"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"Privacy Policy"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Terms of Service"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"POPI Act"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Disclaimers"})})]})]})]}),c.jsx("div",{className:"border-t mt-6 pt-4 text-center",children:c.jsx("p",{children:"© 2025 ABSA Bank. All rights reserved."})})]})]})]})}const xI=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"}),c.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]}),bI=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M5.52 19c.64-2.2 1.84-3.38 3.48-4.32 1.04-.6 2.15-.98 3.19-.98.81 0 1.59.21 2.3.51 1.64.7 2.84 1.82 3.48 4.02"}),c.jsx("circle",{cx:"12",cy:"7.5",r:"4.5"})]}),jI=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"48",height:"48",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2",ry:"2"}),c.jsx("line",{x1:"16",y1:"2",x2:"16",y2:"6"}),c.jsx("line",{x1:"8",y1:"2",x2:"8",y2:"6"}),c.jsx("line",{x1:"3",y1:"10",x2:"21",y2:"10"})]}),wI=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"48",height:"48",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M17 5H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z"}),c.jsx("path",{d:"M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"})]}),SI=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"48",height:"48",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M22 11.08V12a10 10 0 1 1-5.93-9.14"}),c.jsx("polyline",{points:"22 4 12 14.01 9 11.01"})]}),iS=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M3 21h18"}),c.jsx("path",{d:"M3 10h18"}),c.jsx("path",{d:"M5 6l7-3 7 3"}),c.jsx("path",{d:"M4 10v11"}),c.jsx("path",{d:"M20 10v11"}),c.jsx("path",{d:"M8 14v7"}),c.jsx("path",{d:"M12 14v7"}),c.jsx("path",{d:"M16 14v7"})]}),Yc=c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("rect",{x:"1",y:"4",width:"22",height:"16",rx:"2",ry:"2"}),c.jsx("line",{x1:"1",y1:"10",x2:"23",y2:"10"})]}),AI=()=>{const e=ar(),[t,n]=S.useState(!1),a=[{id:"L-20250214-001",dueDate:"Apr 01, 2025",amount:"R12,500",principal:"R8,340",interest:"R4,160",status:"Upcoming",action:"Pay Now"},{id:"L-20240807-042",dueDate:"Apr 07, 2025",amount:"R6,250",principal:"R4,570",interest:"R1,680",status:"Upcoming",action:"Pay Now"},{id:"L-20250214-001",dueDate:"May 01, 2025",amount:"R12,500",principal:"R8,410",interest:"R4,090",status:"Scheduled",action:"Details"}],o=[{id:"L-20250214-001",paymentDate:"Mar 01, 2025",amount:"R12,500",method:"EFT",reference:"PAY-7891254",status:"Completed",action:"Receipt"},{id:"L-20240807-042",paymentDate:"Mar 07, 2025",amount:"R6,250",method:"Debit Order",reference:"PAY-7892156",status:"Completed",action:"Receipt"},{id:"L-20250214-001",paymentDate:"Feb 01, 2025",amount:"R12,500",method:"EFT",reference:"PAY-7742315",status:"Completed",action:"Receipt"},{id:"L-20240807-042",paymentDate:"Feb 07, 2025",amount:"R6,250",method:"Debit Order",reference:"PAY-7745697",status:"Completed",action:"Receipt"}],s=d=>{e(d),n(!1)};return c.jsxs("div",{className:"dashboard-container",children:[c.jsx("style",{children:`
          .dashboard-container {
            font-family: 'Arial', 'Helvetica Neue', Helvetica, sans-serif;
            background-color: #f2f2f2;
            color: #333;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
          }

          /* Header Styles */
                .dashboard-header {
                    background: #fff;
                    padding: 10px 40px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
                    border-bottom: 1px solid #e0e0e0;
                }

                .dashboard-header-left {
                    display: flex;
                    align-items: center;
                    position: relative;
                }

                .dashboard-logo-tagline {
                    display: flex;
                    flex-direction: column;
                    font-weight: bold;
                    font-size: 10px;
                    line-height: 1.1;
                    color: #4a4a4a;
                    position: absolute;
                    right: 60px;
                    white-space: nowrap;
                    transform: rotate(0deg);
                    transform-origin: bottom right; 
                    text-align: right; /* Add this line to align text to the right */
                }

                .dashboard-absa-logo-img {
                    height: 35px;
                    width: 80px;
                    background-image: url('/absa-logo.jpeg');
                    background-size: contain;
                    background-repeat: no-repeat;
                    background-position: center;
                    margin-left: 10px; /* Space from tagline */
                }

                .dashboard-nav-links {
                    display: flex;
                    align-items: center;
                    gap: 25px;
                    margin-left: 30px;
                }
                .dashboard-nav-links a {
                    text-decoration: none;
                    color: #555;
                    font-size: 14px;
                    font-weight: 500;
                    padding: 5px 0;
                    transition: color 0.3s ease, border-bottom-color 0.3s ease;
                }
                .dashboard-nav-links a:hover, .dashboard-nav-links a.active {
                    color: #800020; /* Burgundy */
                    border-bottom: 2px solid #800020; /* Burgundy */
                }

                .dashboard-header-right {
                    display: flex;
                    align-items: center;
                    gap: 20px;
                }
                .dashboard-header-right .icon-btn {
                    background: none;
                    border: none;
                    cursor: pointer;
                    padding: 5px;
                    display: flex;
                    align-items: center;
                    color: #555;
                    transition: color 0.3s ease;
                }
                .dashboard-header-right .icon-btn:hover {
                    color: #800020;
                }
                .dashboard-user-info {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    font-size: 14px;
                    font-weight: bold;
                    color: #333;
                }
                .dashboard-user-info svg {
                    color: #800020; /* Burgundy */
                }

          /* Mobile Menu */
          .dashboard-mobile-menu {
            background-color: #800020;
            padding: 0.5rem 1rem 0.75rem;
          }

          .dashboard-mobile-menu ul {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            flex-direction: column;
            gap: 0.25rem;
          }

          .dashboard-mobile-menu a {
            display: block;
            padding: 0.5rem 0.75rem;
            color: #fff;
            text-decoration: none;
            border-radius: 0.25rem;
            font-weight: 500;
          }

          .dashboard-mobile-menu a:hover {
            background-color: #a00028;
          }

          .dashboard-mobile-menu a.active {
            background-color: #a00028;
            font-weight: 700;
          }

          .dashboard-mobile-menu .user-info {
            display: flex;
            align-items: center;
            padding: 0.5rem 0.75rem;
            border-top: 1px solid #a00028;
            margin-top: 0.5rem;
            gap: 0.5rem;
            color: #fff;
          }

          /* Main Content */
          .dashboard-main-content {
            padding: 2rem 2.5rem;
            flex-grow: 1;
          }

          .dashboard-welcome-section {
            background-color: #800020;
            color: #fff;
            padding: 1.5rem 1.875rem;
            border-radius: 0.5rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 2rem;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          }

          .dashboard-welcome-section h1 {
            font-size: 1.875rem;
            font-weight: 700;
            margin: 0 0 0.5rem;
          }

          .dashboard-welcome-section p {
            font-size: 1rem;
            margin: 0;
            color: #f0f0f0;
          }

          .dashboard-new-application-btn {
            background-color: #fff;
            color: #800020;
            border: none;
            padding: 0.625rem 1.25rem;
            border-radius: 0.3125rem;
            font-weight: 700;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 0.3125rem;
            transition: background-color 0.3s ease, transform 0.2s ease;
          }

          .dashboard-new-application-btn:hover {
            background-color: #f0f0f0;
            transform: translateY(-2px);
          }

          /* Summary Cards */
          .dashboard-summary-cards {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(17.5rem, 1fr));
            gap: 1.875rem;
            margin-bottom: 2rem;
          }

          .dashboard-card {
            background: #fff;
            border-radius: 0.5rem;
            padding: 1.5625rem;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            position: relative;
            overflow: hidden;
          }

          .dashboard-card h3 {
            font-size: 1.125rem;
            margin: 0 0 0.625rem;
            color: #555;
            font-weight: 600;
          }

          .dashboard-card .main-value {
            font-size: 2rem;
            font-weight: 700;
            color: #333;
            margin-bottom: 0.625rem;
          }

          .dashboard-card .sub-text {
            font-size: 0.875rem;
            color: #777;
            margin-bottom: 1.25rem;
          }

          .dashboard-card .view-details-link {
            color: #800020;
            text-decoration: none;
            font-weight: 600;
            font-size: 0.875rem;
            display: flex;
            align-items: center;
            gap: 0.3125rem;
            border-top: 1px solid #eee;
            padding-top: 1rem;
            margin-top: 1rem;
          }

          .dashboard-card .view-details-link:hover {
            text-decoration: underline;
          }

          .dashboard-card .icon-background {
            position: absolute;
            top: 0.9375rem;
            right: 0.9375rem;
            color: rgba(128, 0, 32, 0.1);
            pointer-events: none;
          }

          /* Tables */
          .dashboard-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 0.875rem;
            background: #fff;
            border-radius: 0.5rem;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            margin-bottom: 2rem;
            padding: 1.5625rem;
          }

          .dashboard-table h2 {
            font-size: 1.25rem;
            font-weight: 700;
            color: #333;
            margin: 0 0 1rem;
          }

          .dashboard-table th, .dashboard-table td {
            padding: 0.75rem 0.9375rem;
            text-align: left;
            border-bottom: 1px solid #eee;
          }

          .dashboard-table th {
            background-color: #f8f8f8;
            font-weight: 700;
            color: #555;
            text-transform: uppercase;
          }

          .dashboard-table tr:hover {
            background-color: #f9f9f9;
          }

          .status-badge {
            padding: 0.3125rem 0.625rem;
            border-radius: 0.25rem;
            font-weight: 600;
            font-size: 0.75rem;
          }

          .status-upcoming { background-color: #dbeafe; color: #1e40af; }
          .status-scheduled { background-color: #e5e7eb; color: #4b5563; }
          .status-completed { background-color: #dcfce7; color: #166534; }

          .action-link {
            color: #800020;
            text-decoration: none;
            font-weight: 600;
          }

          .action-link:hover {
            text-decoration: underline;
          }

          .pagination {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: 1rem;
            padding-top: 1rem;
            border-top: 1px solid #eee;
          }

          .pagination a {
            padding: 0.25rem 0.75rem;
            border-radius: 0.25rem;
            text-decoration: none;
            color: #333;
            background-color: #e5e7eb;
          }

          .pagination a:hover {
            background-color: #d1d5db;
          }

          .pagination a.active {
            background-color: #800020;
            color: #fff;
          }

          /* Payment Methods and Settings */
          .payment-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr));
            gap: 1.5rem;
            margin-bottom: 2rem;
          }

          .payment-section {
            background: #fff;
            padding: 1.5625rem;
            border-radius: 0.5rem;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          }

          .payment-section h2 {
            font-size: 1.25rem;
            font-weight: 700;
            color: #333;
            margin: 0 0 1rem;
          }

          .payment-method, .payment-setting {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem;
            border: 1px solid #eee;
            border-radius: 0.5rem;
            margin-bottom: 1rem;
          }

          .payment-method .icon {
            background-color: #dbeafe;
            color: #1e40af;
            padding: 0.5rem;
            border-radius: 50%;
            margin-right: 0.75rem;
          }

          .payment-setting {
            border-bottom: 1px solid #eee;
            padding-bottom: 0.75rem;
            margin-bottom: 0;
          }

          .toggle-switch {
            position: relative;
            display: inline-flex;
            align-items: center;
          }

          .toggle-switch input {
            opacity: 0;
            width: 0;
            height: 0;
          }

          .toggle-slider {
            width: 2.75rem;
            height: 1.5rem;
            background-color: #d1d5db;
            border-radius: 9999px;
            position: relative;
            cursor: pointer;
            transition: background-color 0.3s;
          }

          .toggle-slider::after {
            content: '';
            position: absolute;
            width: 1.25rem;
            height: 1.25rem;
            left: 0.125rem;
            top: 0.125rem;
            background-color: #fff;
            border-radius: 50%;
            border: 1px solid #d1d5db;
            transition: transform 0.3s;
          }

          .toggle-switch input:checked + .toggle-slider {
            background-color: #800020;
          }

          .toggle-switch input:checked + .toggle-slider::after {
            transform: translateX(1.25rem);
            border-color: #fff;
          }

        footer {
                    background-color: #1f2937;
                    color: #d1d5db;
                    padding: 2rem 1rem;
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                }
                footer h4 {
                    font-size: 1.125rem;
                    font-weight: 600;
                    color: #ffffff;
                    margin-bottom: 0.75rem;
                }
                footer ul {
                    list-style: none;
                    padding: 0;
                }
                footer ul li {
                    margin-bottom: 0.5rem;
                }
                footer a {
                    color: #d1d5db;
                    text-decoration: none;
                    transition: color 0.3s ease;
                }
                footer a:hover {
                    color: #ffffff;
                }
                footer .footer-content {
                    display: flex;
                    justify-content: space-around;
                    max-width: 1200px;
                    margin: 0 auto;
                    flex-wrap: wrap;
                }
                footer .footer-section {
                    flex: 1;
                    min-width: 200px;
                    margin: 0 1rem 1rem;
                }
                footer .border-t {
                    border-color: #4b5563;
                    margin-top: 1.5rem;
                    padding-top: 1rem;
                    text-align: center;
                    color: #9ca3af;
                }

                @media (max-width: 1024px) {
                    .login-header {
                        flex-direction: column;
                        align-items: flex-start;
                        padding: 10px 20px;
                    }
                    .login-header-right {
                        margin-top: 10px;
                        flex-wrap: wrap;
                        gap: 10px;
                    }
                    .login-nav-links {
                        display: none;
                    }
                    .mobile-menu-button {
                        display: block;
                    }
                    .mobile-menu.hidden {
                        display: none;
                    }
                    .mobile-menu {
                        display: block;
                        width: 100%;
                    }
                    .login-button-group {
                        margin-left: 0;
                    }
                    .hero-section {
                        padding: 3rem 1.5rem;
                    }
                    .hero-section h1 {
                        font-size: 2.5rem;
                    }
                    .hero-section p {
                        font-size: 1.125rem;
                    }
                    .benefits-section {
                        padding: 3rem 1.5rem;
                    }
                    .footer-content {
                        flex-direction: column;
                        align-items: center;
                    }
                    .footer-section {
                        margin-bottom: 1.5rem;
                    }
                }

                @media (max-width: 768px) {
                    .login-header {
                        padding: 10px 15px;
                    }
                    .header-logo-text {
                        display: none;
                    }
                    .hero-section h1 {
                        font-size: 2rem;
                    }
                    .hero-section p {
                        font-size: 1rem;
                    }
                    .hero-section .btn-container {
                        flex-direction: column;
                        gap: 1rem;
                    }
                    .benefits-section h2 {
                        font-size: 1.5rem;
                    }
                    .benefit-card {
                        padding: 1.25rem;
                    }
                }
        `}),c.jsxs("header",{className:"dashboard-header",children:[c.jsxs("div",{className:"dashboard-header-left",children:[c.jsxs("div",{className:"dashboard-logo-tagline",children:[c.jsx("span",{children:"Your"}),c.jsx("span",{children:"Story"}),c.jsx("span",{children:"Matters"})]}),c.jsx("div",{className:"dashboard-absa-logo-img"})]}),c.jsxs("nav",{className:"dashboard-nav-links",children:[c.jsx("a",{href:"/dashboard",children:"Dashboard"}),c.jsx("a",{href:"/view",children:"Applications"}),c.jsx("a",{href:"/documents",children:"Documents"}),c.jsx("a",{href:"/payments",className:"active",children:"Payments"}),c.jsx("a",{href:"/resources",children:"Resources"})]}),c.jsxs("div",{className:"dashboard-header-right",children:[c.jsx("button",{className:"icon-btn",children:xI}),c.jsxs("div",{className:"dashboard-user-info",children:[bI," Network Navigators"]})]})]}),t&&c.jsxs("div",{className:"dashboard-mobile-menu lg:hidden",children:[c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",onClick:()=>s("/dashboard"),children:"Dashboard"})}),c.jsx("li",{children:c.jsx("a",{href:"#",onClick:()=>s("/applications"),children:"Applications"})}),c.jsx("li",{children:c.jsx("a",{href:"#",onClick:()=>s("/documents"),children:"Documents"})}),c.jsx("li",{children:c.jsx("a",{href:"#",onClick:()=>s("/payments"),className:"active",children:"Payments"})}),c.jsx("li",{children:c.jsx("a",{href:"#",onClick:()=>s("/resources"),children:"Resources"})})]}),c.jsxs("div",{className:"user-info",children:[c.jsx("div",{className:"user-icon",children:iS}),c.jsxs("div",{children:[c.jsx("p",{className:"font-semibold",children:"Network Navigators"}),c.jsx("p",{className:"text-xs",children:"Premium Account"})]})]})]}),c.jsxs("main",{className:"dashboard-main-content",children:[c.jsxs("section",{className:"dashboard-welcome-section",children:[c.jsxs("div",{children:[c.jsx("h1",{children:"Payment Center"}),c.jsx("p",{children:"Manage all your loan repayments in one place"})]}),c.jsxs("button",{className:"dashboard-new-application-btn",children:[Yc,"Make a Payment"]})]}),c.jsxs("section",{className:"dashboard-summary-cards",children:[c.jsxs("div",{className:"dashboard-card",children:[c.jsx("h3",{children:"Next Payment Due"}),c.jsx("div",{className:"main-value",children:"Apr 01, 2025"}),c.jsx("p",{className:"sub-text",children:"Amount: R12,500"}),c.jsxs("a",{href:"#",className:"view-details-link",children:["Pay now",c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),c.jsx("polyline",{points:"12 5 19 12 12 19"})]})]}),c.jsx("div",{className:"icon-background",children:jI})]}),c.jsxs("div",{className:"dashboard-card",children:[c.jsx("h3",{children:"Total Outstanding"}),c.jsx("div",{className:"main-value",children:"R682,500"}),c.jsx("p",{className:"sub-text",children:"Across all active loans"}),c.jsxs("a",{href:"#",className:"view-details-link",children:["View details",c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),c.jsx("polyline",{points:"12 5 19 12 12 19"})]})]}),c.jsx("div",{className:"icon-background",children:wI})]}),c.jsxs("div",{className:"dashboard-card",children:[c.jsx("h3",{children:"Payment History"}),c.jsx("div",{className:"main-value",children:"6"}),c.jsx("p",{className:"sub-text",children:"Payments made this year"}),c.jsxs("a",{href:"#",className:"view-details-link",children:["View history",c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),c.jsx("polyline",{points:"12 5 19 12 12 19"})]})]}),c.jsx("div",{className:"icon-background",children:SI})]})]}),c.jsxs("section",{className:"dashboard-table",children:[c.jsx("h2",{children:"Upcoming Payments"}),c.jsxs("table",{children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{children:"Loan ID"}),c.jsx("th",{children:"Due Date"}),c.jsx("th",{children:"Amount"}),c.jsx("th",{children:"Principal"}),c.jsx("th",{children:"Interest"}),c.jsx("th",{children:"Status"}),c.jsx("th",{children:"Action"})]})}),c.jsx("tbody",{children:a.map((d,f)=>c.jsxs("tr",{children:[c.jsx("td",{children:d.id}),c.jsx("td",{children:d.dueDate}),c.jsx("td",{children:d.amount}),c.jsx("td",{children:d.principal}),c.jsx("td",{children:d.interest}),c.jsx("td",{children:c.jsx("span",{className:`status-badge status-${d.status.toLowerCase()}`,children:d.status})}),c.jsx("td",{children:c.jsx("a",{href:"#",className:"action-link",children:d.action})})]},f))})]})]}),c.jsxs("section",{className:"dashboard-table",children:[c.jsx("h2",{children:"Payment History"}),c.jsxs("table",{children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{children:"Loan ID"}),c.jsx("th",{children:"Payment Date"}),c.jsx("th",{children:"Amount"}),c.jsx("th",{children:"Payment Method"}),c.jsx("th",{children:"Reference"}),c.jsx("th",{children:"Status"}),c.jsx("th",{children:"Action"})]})}),c.jsx("tbody",{children:o.map((d,f)=>c.jsxs("tr",{children:[c.jsx("td",{children:d.id}),c.jsx("td",{children:d.paymentDate}),c.jsx("td",{children:d.amount}),c.jsx("td",{children:d.method}),c.jsx("td",{children:d.reference}),c.jsx("td",{children:c.jsx("span",{className:`status-badge status-${d.status.toLowerCase()}`,children:d.status})}),c.jsx("td",{children:c.jsx("a",{href:"#",className:"action-link",children:d.action})})]},f))})]}),c.jsxs("div",{className:"pagination",children:[c.jsx("span",{className:"text-sm text-gray-600",children:"Showing 4 of 24 payments"}),c.jsxs("div",{className:"flex gap-0.5",children:[c.jsx("a",{href:"#",className:"",children:"1"}),c.jsx("a",{href:"#",className:"active",children:"2"}),c.jsx("a",{href:"#",className:"",children:"3"}),c.jsx("a",{href:"#",className:"",children:"..."}),c.jsx("a",{href:"#",className:"",children:"6"})]})]})]}),c.jsxs("section",{className:"payment-grid",children:[c.jsxs("div",{className:"payment-section",children:[c.jsxs("div",{className:"flex justify-between items-center mb-4",children:[c.jsx("h2",{children:"Payment Methods"}),c.jsx("a",{href:"#",className:"action-link text-sm",children:"+ Add new"})]}),c.jsxs("div",{className:"payment-method",children:[c.jsxs("div",{className:"flex items-center",children:[c.jsx("span",{className:"icon",children:iS}),c.jsxs("div",{children:[c.jsx("p",{className:"font-medium",children:"ABSA Business Account"}),c.jsx("p",{className:"text-sm text-gray-500",children:"**** **** **** 3542"})]})]}),c.jsxs("div",{className:"flex gap-2",children:[c.jsx("span",{className:"text-green-600 text-sm bg-green-100 px-2 py-1 rounded",children:"Default"}),c.jsx("a",{href:"#",className:"text-gray-500 hover:text-gray-700",children:Yc})]})]}),c.jsxs("div",{className:"payment-method",children:[c.jsxs("div",{className:"flex items-center",children:[c.jsx("span",{className:"icon",children:Yc}),c.jsxs("div",{children:[c.jsx("p",{className:"font-medium",children:"Business Credit Card"}),c.jsx("p",{className:"text-sm text-gray-500",children:"**** **** **** 7891"})]})]}),c.jsx("a",{href:"#",className:"text-gray-500 hover:text-gray-700",children:Yc})]})]}),c.jsxs("div",{className:"payment-section",children:[c.jsx("h2",{children:"Payment Settings"}),c.jsxs("div",{className:"payment-setting",children:[c.jsxs("div",{children:[c.jsx("p",{className:"font-medium",children:"Automatic Payments"}),c.jsx("p",{className:"text-sm text-gray-500",children:"Debit orders for all loans"})]}),c.jsxs("label",{className:"toggle-switch",children:[c.jsx("input",{type:"checkbox",checked:!0,readOnly:!0}),c.jsx("span",{className:"toggle-slider"})]})]}),c.jsxs("div",{className:"payment-setting",children:[c.jsxs("div",{children:[c.jsx("p",{className:"font-medium",children:"Payment Reminders"}),c.jsx("p",{className:"text-sm text-gray-500",children:"Email and SMS notifications"})]}),c.jsxs("label",{className:"toggle-switch",children:[c.jsx("input",{type:"checkbox",checked:!0,readOnly:!0}),c.jsx("span",{className:"toggle-slider"})]})]}),c.jsxs("div",{className:"payment-setting",children:[c.jsxs("div",{children:[c.jsx("p",{className:"font-medium",children:"Early Payment Options"}),c.jsx("p",{className:"text-sm text-gray-500",children:"Enable early repayment"})]}),c.jsxs("label",{className:"toggle-switch",children:[c.jsx("input",{type:"checkbox",checked:!0,readOnly:!0}),c.jsx("span",{className:"toggle-slider"})]})]}),c.jsxs("div",{className:"payment-setting",children:[c.jsxs("div",{children:[c.jsx("p",{className:"font-medium",children:"Payment Receipts"}),c.jsx("p",{className:"text-sm text-gray-500",children:"Auto-generate PDF receipts"})]}),c.jsxs("label",{className:"toggle-switch",children:[c.jsx("input",{type:"checkbox",checked:!0,readOnly:!0}),c.jsx("span",{className:"toggle-slider"})]})]})]})]}),c.jsx("footer",{className:"dashboard-footer",children:c.jsxs("div",{className:"container mx-auto px-4",children:[c.jsxs("div",{className:"footer-grid",children:[c.jsxs("div",{children:[c.jsx("h4",{children:"About ABSA"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"About Us"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Careers"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Media Centre"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Investor Relations"})})]})]}),c.jsxs("div",{children:[c.jsx("h4",{children:"Products"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"Business Loans"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Banking Solutions"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Insurance"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Investments"})})]})]}),c.jsxs("div",{children:[c.jsx("h4",{children:"Support"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"Help Centre"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Contact Us"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Security Centre"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Report Fraud"})})]})]}),c.jsxs("div",{children:[c.jsx("h4",{children:"Legal"}),c.jsxs("ul",{children:[c.jsx("li",{children:c.jsx("a",{href:"#",children:"Privacy Policy"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Terms of Service"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"POPI Act"})}),c.jsx("li",{children:c.jsx("a",{href:"#",children:"Disclaimers"})})]})]})]}),c.jsx("div",{className:"border-t border-gray-800 mt-8 pt-8 text-center",children:c.jsx("p",{children:"© 2025 ABSA Bank. All rights reserved."})})]})})]})]})};y5.createRoot(document.getElementById("root")).render(c.jsx(S.StrictMode,{children:c.jsx(M3,{children:c.jsxs(s3,{children:[c.jsx(Zn,{path:"/",element:c.jsx(F3,{})}),c.jsx(Zn,{path:"/login",element:c.jsx(cT,{})}),c.jsx(Zn,{path:"/dashboard",element:c.jsx(vT,{})}),c.jsx(Zn,{path:"/application",element:c.jsx(bT,{})}),c.jsx(Zn,{path:"/view",element:c.jsx(ET,{})}),c.jsx(Zn,{path:"/documents",element:c.jsx(RT,{})}),c.jsx(Zn,{path:"/credit-score",element:c.jsx(q$,{})}),c.jsx(Zn,{path:"/resources",element:c.jsx(yI,{})}),c.jsx(Zn,{path:"/payments",element:c.jsx(AI,{})})]})})}));
