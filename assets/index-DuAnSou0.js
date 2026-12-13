(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const nh="160",fm=0,jh=1,pm=2,of=1,mm=2,Pi=3,Hi=0,wn=1,pn=2,us=0,Ir=1,zs=2,Yh=3,Kh=4,gm=5,Cs=100,xm=101,_m=102,Zh=103,Jh=104,vm=200,Mm=201,bm=202,ym=203,Ll=204,Pl=205,Sm=206,Em=207,Tm=208,wm=209,Am=210,Rm=211,Cm=212,Lm=213,Pm=214,Im=0,Dm=1,Um=2,Jo=3,Nm=4,km=5,Fm=6,Om=7,ih=0,zm=1,Bm=2,ds=0,Hm=1,Gm=2,Vm=3,Wm=4,Xm=5,$m=6,Qh="attached",qm="detached",cf=300,zr=301,Br=302,Il=303,Dl=304,_c=306,xs=1e3,Wn=1001,Qo=1002,qt=1003,Ul=1004,$o=1005,En=1006,lf=1007,Bs=1008,fs=1009,jm=1010,Ym=1011,sh=1012,hf=1013,as=1014,Ui=1015,La=1016,uf=1017,df=1018,Us=1020,Km=1021,Xn=1023,Zm=1024,Jm=1025,Ns=1026,Hr=1027,Qm=1028,ff=1029,e0=1030,pf=1031,mf=1033,Bc=33776,Hc=33777,Gc=33778,Vc=33779,eu=35840,tu=35841,nu=35842,iu=35843,gf=36196,su=37492,ru=37496,au=37808,ou=37809,cu=37810,lu=37811,hu=37812,uu=37813,du=37814,fu=37815,pu=37816,mu=37817,gu=37818,xu=37819,_u=37820,vu=37821,Wc=36492,Mu=36494,bu=36495,t0=36283,yu=36284,Su=36285,Eu=36286,n0=2200,i0=2201,s0=2202,Pa=2300,Gr=2301,Xc=2302,Tr=2400,wr=2401,ec=2402,rh=2500,r0=2501,a0=0,xf=1,Nl=2,_f=3e3,ks=3001,o0=3200,c0=3201,ah=0,l0=1,$n="",St="srgb",Yt="srgb-linear",oh="display-p3",vc="display-p3-linear",tc="linear",Et="srgb",nc="rec709",ic="p3",Js=7680,Tu=519,h0=512,u0=513,d0=514,vf=515,f0=516,p0=517,m0=518,g0=519,kl=35044,Dr=35048,wu="300 es",Fl=1035,Ni=2e3,sc=2001;class js{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Au=1234567;const ya=Math.PI/180,Vr=180/Math.PI;function ni(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function ln(n,e,t){return Math.max(e,Math.min(t,n))}function ch(n,e){return(n%e+e)%e}function x0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function _0(n,e,t){return n!==e?(t-n)/(e-n):0}function Sa(n,e,t){return(1-t)*n+t*e}function v0(n,e,t,i){return Sa(n,e,1-Math.exp(-t*i))}function M0(n,e=1){return e-Math.abs(ch(n,e*2)-e)}function b0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function y0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function S0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function E0(n,e){return n+Math.random()*(e-n)}function T0(n){return n*(.5-Math.random())}function w0(n){n!==void 0&&(Au=n);let e=Au+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function A0(n){return n*ya}function R0(n){return n*Vr}function Ol(n){return(n&n-1)===0&&n!==0}function C0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function rc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function L0(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),x=a((i-e)/2);switch(s){case"XYX":n.set(o*h,c*u,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*x,c*f,o*l);break;case"YXY":n.set(c*f,o*h,c*x,o*l);break;case"ZYZ":n.set(c*x,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const P0={DEG2RAD:ya,RAD2DEG:Vr,generateUUID:ni,clamp:ln,euclideanModulo:ch,mapLinear:x0,inverseLerp:_0,lerp:Sa,damp:v0,pingpong:M0,smoothstep:b0,smootherstep:y0,randInt:S0,randFloat:E0,randFloatSpread:T0,seededRandom:w0,degToRad:A0,radToDeg:R0,isPowerOfTwo:Ol,ceilPowerOfTwo:C0,floorPowerOfTwo:rc,setQuaternionFromProperEuler:L0,normalize:pt,denormalize:fi};class ke{constructor(e=0,t=0){ke.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ln(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class tt{constructor(e,t,i,s,r,a,o,c,l){tt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],x=i[8],g=s[0],m=s[3],p=s[6],v=s[1],M=s[4],S=s[7],N=s[2],R=s[5],L=s[8];return r[0]=a*g+o*v+c*N,r[3]=a*m+o*M+c*R,r[6]=a*p+o*S+c*L,r[1]=l*g+h*v+u*N,r[4]=l*m+h*M+u*R,r[7]=l*p+h*S+u*L,r[2]=d*g+f*v+x*N,r[5]=d*m+f*M+x*R,r[8]=d*p+f*S+x*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,x=t*u+i*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/x;return e[0]=u*g,e[1]=(s*l-h*i)*g,e[2]=(o*i-s*a)*g,e[3]=d*g,e[4]=(h*t-s*c)*g,e[5]=(s*r-o*t)*g,e[6]=f*g,e[7]=(i*c-l*t)*g,e[8]=(a*t-i*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply($c.makeScale(e,t)),this}rotate(e){return this.premultiply($c.makeRotation(-e)),this}translate(e,t){return this.premultiply($c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const $c=new tt;function Mf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function I0(){const n=Ia("canvas");return n.style.display="block",n}const Ru={};function Ea(n){n in Ru||(Ru[n]=!0,console.warn(n))}const Cu=new tt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Lu=new tt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ro={[Yt]:{transfer:tc,primaries:nc,toReference:n=>n,fromReference:n=>n},[St]:{transfer:Et,primaries:nc,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[vc]:{transfer:tc,primaries:ic,toReference:n=>n.applyMatrix3(Lu),fromReference:n=>n.applyMatrix3(Cu)},[oh]:{transfer:Et,primaries:ic,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Lu),fromReference:n=>n.applyMatrix3(Cu).convertLinearToSRGB()}},D0=new Set([Yt,vc]),ht={enabled:!0,_workingColorSpace:Yt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!D0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;const i=ro[e].toReference,s=ro[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return ro[n].primaries},getTransfer:function(n){return n===$n?tc:ro[n].transfer}};function Ur(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Qs;class bf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Qs===void 0&&(Qs=Ia("canvas")),Qs.width=e.width,Qs.height=e.height;const i=Qs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Qs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ia("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ur(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ur(t[i]/255)*255):t[i]=Ur(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let U0=0;class yf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=ni(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jc(s[a].image)):r.push(jc(s[a]))}else r=jc(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function jc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let N0=0;class jt extends js{constructor(e=jt.DEFAULT_IMAGE,t=jt.DEFAULT_MAPPING,i=Wn,s=Wn,r=En,a=Bs,o=Xn,c=fs,l=jt.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=ni(),this.name="",this.source=new yf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Ea("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ks?St:$n),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xs:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case Qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xs:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case Qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ea("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===St?ks:_f}set encoding(e){Ea("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ks?St:$n}}jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=cf;jt.DEFAULT_ANISOTROPY=1;class _t{constructor(e=0,t=0,i=0,s=1){_t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],x=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,S=(f+1)/2,N=(p+1)/2,R=(h+d)/4,L=(u+g)/4,q=(x+m)/4;return M>S&&M>N?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=R/i,r=L/i):S>N?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=R/s,r=q/s):N<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),i=L/r,s=q/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(u-g)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class k0 extends js{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);const s={width:e,height:t,depth:1};i.encoding!==void 0&&(Ea("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===ks?St:$n),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new jt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new yf(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hs extends k0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Sf extends jt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class F0 extends jt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qt{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3];const d=r[a+0],f=r[a+1],x=r[a+2],g=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=x,e[t+3]=g;return}if(u!==g||c!==d||l!==f||h!==x){let m=1-o;const p=c*d+l*f+h*x+u*g,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const N=Math.sqrt(M),R=Math.atan2(N,p*v);m=Math.sin(m*R)/N,o=Math.sin(o*R)/N}const S=o*v;if(c=c*m+d*S,l=l*m+f*S,h=h*m+x*S,u=u*m+g*S,m===1-o){const N=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=N,l*=N,h*=N,u*=N}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return e[t]=o*x+h*u+c*f-l*d,e[t+1]=c*x+h*d+l*u-o*f,e[t+2]=l*x+h*f+o*d-c*u,e[t+3]=h*x-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),f=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"YZX":this._x=d*h*u+l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u-d*f*x;break;case"XZY":this._x=d*h*u-l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ln(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,i=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yc.copy(this).projectOnVector(e),this.sub(Yc)}reflect(e){return this.sub(Yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ln(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Yc=new F,Pu=new Qt;class Wi{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ao.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ao.copy(i.boundingBox)),ao.applyMatrix4(e.matrixWorld),this.union(ao)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ca),oo.subVectors(this.max,ca),er.subVectors(e.a,ca),tr.subVectors(e.b,ca),nr.subVectors(e.c,ca),qi.subVectors(tr,er),ji.subVectors(nr,tr),ys.subVectors(er,nr);let t=[0,-qi.z,qi.y,0,-ji.z,ji.y,0,-ys.z,ys.y,qi.z,0,-qi.x,ji.z,0,-ji.x,ys.z,0,-ys.x,-qi.y,qi.x,0,-ji.y,ji.x,0,-ys.y,ys.x,0];return!Kc(t,er,tr,nr,oo)||(t=[1,0,0,0,1,0,0,0,1],!Kc(t,er,tr,nr,oo))?!1:(co.crossVectors(qi,ji),t=[co.x,co.y,co.z],Kc(t,er,tr,nr,oo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ti=[new F,new F,new F,new F,new F,new F,new F,new F],Jn=new F,ao=new Wi,er=new F,tr=new F,nr=new F,qi=new F,ji=new F,ys=new F,ca=new F,oo=new F,co=new F,Ss=new F;function Kc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ss.fromArray(n,r);const o=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),c=e.dot(Ss),l=t.dot(Ss),h=i.dot(Ss);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const O0=new Wi,la=new F,Zc=new F;class bi{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):O0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;la.subVectors(e,this.center);const t=la.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(la,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(la.copy(e.center).add(Zc)),this.expandByPoint(la.copy(e.center).sub(Zc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wi=new F,Jc=new F,lo=new F,Yi=new F,Qc=new F,ho=new F,el=new F;class ja{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Jc.copy(e).add(t).multiplyScalar(.5),lo.copy(t).sub(e).normalize(),Yi.copy(this.origin).sub(Jc);const r=e.distanceTo(t)*.5,a=-this.direction.dot(lo),o=Yi.dot(this.direction),c=-Yi.dot(lo),l=Yi.lengthSq(),h=Math.abs(1-a*a);let u,d,f,x;if(h>0)if(u=a*c-o,d=a*o-c,x=r*h,u>=0)if(d>=-x)if(d<=x){const g=1/h;u*=g,d*=g,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jc).addScaledVector(lo,d),f}intersectSphere(e,t){wi.subVectors(e.center,this.origin);const i=wi.dot(this.direction),s=wi.dot(wi)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,i,s,r){Qc.subVectors(t,e),ho.subVectors(i,e),el.crossVectors(Qc,ho);let a=this.direction.dot(el),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Yi.subVectors(this.origin,e);const c=o*this.direction.dot(ho.crossVectors(Yi,ho));if(c<0)return null;const l=o*this.direction.dot(Qc.cross(Yi));if(l<0||c+l>a)return null;const h=-o*Yi.dot(el);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ze{constructor(e,t,i,s,r,a,o,c,l,h,u,d,f,x,g,m){ze.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,u,d,f,x,g,m)}set(e,t,i,s,r,a,o,c,l,h,u,d,f,x,g,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ze().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/ir.setFromMatrixColumn(e,0).length(),r=1/ir.setFromMatrixColumn(e,1).length(),a=1/ir.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,x=o*h,g=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+x*l,t[5]=d-g*l,t[9]=-o*c,t[2]=g-d*l,t[6]=x+f*l,t[10]=a*c}else if(e.order==="YXZ"){const d=c*h,f=c*u,x=l*h,g=l*u;t[0]=d+g*o,t[4]=x*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-x,t[6]=g+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*h,f=c*u,x=l*h,g=l*u;t[0]=d-g*o,t[4]=-a*u,t[8]=x+f*o,t[1]=f+x*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*h,f=a*u,x=o*h,g=o*u;t[0]=c*h,t[4]=x*l-f,t[8]=d*l+g,t[1]=c*u,t[5]=g*l+d,t[9]=f*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,f=a*l,x=o*c,g=o*l;t[0]=c*h,t[4]=g-d*u,t[8]=x*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+x,t[10]=d-g*u}else if(e.order==="XZY"){const d=a*c,f=a*l,x=o*c,g=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+g,t[5]=a*h,t[9]=f*u-x,t[2]=x*u-f,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(z0,e,B0)}lookAt(e,t,i){const s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Ki.crossVectors(i,Cn),Ki.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Ki.crossVectors(i,Cn)),Ki.normalize(),uo.crossVectors(Cn,Ki),s[0]=Ki.x,s[4]=uo.x,s[8]=Cn.x,s[1]=Ki.y,s[5]=uo.y,s[9]=Cn.y,s[2]=Ki.z,s[6]=uo.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],x=i[2],g=i[6],m=i[10],p=i[14],v=i[3],M=i[7],S=i[11],N=i[15],R=s[0],L=s[4],q=s[8],b=s[12],w=s[1],J=s[5],D=s[9],K=s[13],I=s[2],z=s[6],H=s[10],Q=s[14],y=s[3],C=s[7],W=s[11],Y=s[15];return r[0]=a*R+o*w+c*I+l*y,r[4]=a*L+o*J+c*z+l*C,r[8]=a*q+o*D+c*H+l*W,r[12]=a*b+o*K+c*Q+l*Y,r[1]=h*R+u*w+d*I+f*y,r[5]=h*L+u*J+d*z+f*C,r[9]=h*q+u*D+d*H+f*W,r[13]=h*b+u*K+d*Q+f*Y,r[2]=x*R+g*w+m*I+p*y,r[6]=x*L+g*J+m*z+p*C,r[10]=x*q+g*D+m*H+p*W,r[14]=x*b+g*K+m*Q+p*Y,r[3]=v*R+M*w+S*I+N*y,r[7]=v*L+M*J+S*z+N*C,r[11]=v*q+M*D+S*H+N*W,r[15]=v*b+M*K+S*Q+N*Y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],x=e[3],g=e[7],m=e[11],p=e[15];return x*(+r*c*u-s*l*u-r*o*d+i*l*d+s*o*f-i*c*f)+g*(+t*c*f-t*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+m*(+t*l*u-t*o*f-r*a*u+i*a*f+r*o*h-i*l*h)+p*(-s*o*h-t*c*u+t*o*d+s*a*u-i*a*d+i*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],x=e[12],g=e[13],m=e[14],p=e[15],v=u*m*l-g*d*l+g*c*f-o*m*f-u*c*p+o*d*p,M=x*d*l-h*m*l-x*c*f+a*m*f+h*c*p-a*d*p,S=h*g*l-x*u*l+x*o*f-a*g*f-h*o*p+a*u*p,N=x*u*c-h*g*c-x*o*d+a*g*d+h*o*m-a*u*m,R=t*v+i*M+s*S+r*N;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/R;return e[0]=v*L,e[1]=(g*d*r-u*m*r-g*s*f+i*m*f+u*s*p-i*d*p)*L,e[2]=(o*m*r-g*c*r+g*s*l-i*m*l-o*s*p+i*c*p)*L,e[3]=(u*c*r-o*d*r-u*s*l+i*d*l+o*s*f-i*c*f)*L,e[4]=M*L,e[5]=(h*m*r-x*d*r+x*s*f-t*m*f-h*s*p+t*d*p)*L,e[6]=(x*c*r-a*m*r-x*s*l+t*m*l+a*s*p-t*c*p)*L,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*f+t*c*f)*L,e[8]=S*L,e[9]=(x*u*r-h*g*r-x*i*f+t*g*f+h*i*p-t*u*p)*L,e[10]=(a*g*r-x*o*r+x*i*l-t*g*l-a*i*p+t*o*p)*L,e[11]=(h*o*r-a*u*r-h*i*l+t*u*l+a*i*f-t*o*f)*L,e[12]=N*L,e[13]=(h*g*s-x*u*s+x*i*d-t*g*d-h*i*m+t*u*m)*L,e[14]=(x*o*s-a*g*s-x*i*c+t*g*c+a*i*m-t*o*m)*L,e[15]=(a*u*s-h*o*s+h*i*c-t*u*c-a*i*d+t*o*d)*L,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,x=r*u,g=a*h,m=a*u,p=o*u,v=c*l,M=c*h,S=c*u,N=i.x,R=i.y,L=i.z;return s[0]=(1-(g+p))*N,s[1]=(f+S)*N,s[2]=(x-M)*N,s[3]=0,s[4]=(f-S)*R,s[5]=(1-(d+p))*R,s[6]=(m+v)*R,s[7]=0,s[8]=(x+M)*L,s[9]=(m-v)*L,s[10]=(1-(d+g))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=ir.set(s[0],s[1],s[2]).length();const a=ir.set(s[4],s[5],s[6]).length(),o=ir.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Qn.copy(this);const l=1/r,h=1/a,u=1/o;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,t.setFromRotationMatrix(Qn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Ni){const c=this.elements,l=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s);let f,x;if(o===Ni)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===sc)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ni){const c=this.elements,l=1/(t-e),h=1/(i-s),u=1/(a-r),d=(t+e)*l,f=(i+s)*h;let x,g;if(o===Ni)x=(a+r)*u,g=-2*u;else if(o===sc)x=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=g,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ir=new F,Qn=new ze,z0=new F(0,0,0),B0=new F(1,1,1),Ki=new F,uo=new F,Cn=new F,Iu=new ze,Du=new Qt;class ea{constructor(e=0,t=0,i=0,s=ea.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ln(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ln(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Iu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Iu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Du.setFromEuler(this),this.setFromQuaternion(Du,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ea.DEFAULT_ORDER="XYZ";class lh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let H0=0;const Uu=new F,sr=new Qt,Ai=new ze,fo=new F,ha=new F,G0=new F,V0=new Qt,Nu=new F(1,0,0),ku=new F(0,1,0),Fu=new F(0,0,1),W0={type:"added"},X0={type:"removed"};class xt extends js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();const e=new F,t=new ea,i=new Qt,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new tt}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.multiply(sr),this}rotateOnWorldAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.premultiply(sr),this}rotateX(e){return this.rotateOnAxis(Nu,e)}rotateY(e){return this.rotateOnAxis(ku,e)}rotateZ(e){return this.rotateOnAxis(Fu,e)}translateOnAxis(e,t){return Uu.copy(e).applyQuaternion(this.quaternion),this.position.add(Uu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nu,e)}translateY(e){return this.translateOnAxis(ku,e)}translateZ(e){return this.translateOnAxis(Fu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?fo.copy(e):fo.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(ha,fo,this.up):Ai.lookAt(fo,ha,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),sr.setFromRotationMatrix(Ai),this.quaternion.premultiply(sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(W0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(X0)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,e,G0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,V0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++){const r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++){const o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}xt.DEFAULT_UP=new F(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ei=new F,Ri=new F,tl=new F,Ci=new F,rr=new F,ar=new F,Ou=new F,nl=new F,il=new F,sl=new F;let po=!1;class Gn{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ei.subVectors(e,t),s.cross(ei);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ei.subVectors(s,t),Ri.subVectors(i,t),tl.subVectors(e,t);const a=ei.dot(ei),o=ei.dot(Ri),c=ei.dot(tl),l=Ri.dot(Ri),h=Ri.dot(tl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,x=(a*h-o*c)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getUV(e,t,i,s,r,a,o,c){return po===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),po=!0),this.getInterpolation(e,t,i,s,r,a,o,c)}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ci.x),c.addScaledVector(a,Ci.y),c.addScaledVector(o,Ci.z),c)}static isFrontFacing(e,t,i,s){return ei.subVectors(i,t),Ri.subVectors(e,t),ei.cross(Ri).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),ei.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Gn.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return po===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),po=!0),Gn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return Gn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;rr.subVectors(s,i),ar.subVectors(r,i),nl.subVectors(e,i);const c=rr.dot(nl),l=ar.dot(nl);if(c<=0&&l<=0)return t.copy(i);il.subVectors(e,s);const h=rr.dot(il),u=ar.dot(il);if(h>=0&&u<=h)return t.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(rr,a);sl.subVectors(e,r);const f=rr.dot(sl),x=ar.dot(sl);if(x>=0&&f<=x)return t.copy(r);const g=f*l-c*x;if(g<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(i).addScaledVector(ar,o);const m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return Ou.subVectors(r,s),o=(u-h)/(u-h+(f-x)),t.copy(s).addScaledVector(Ou,o);const p=1/(m+g+d);return a=g*p,o=d*p,t.copy(i).addScaledVector(rr,a).addScaledVector(ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},mo={h:0,s:0,l:0};function rl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class we{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ht.workingColorSpace){if(e=ch(e,1),t=ln(t,0,1),i=ln(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=rl(a,r,e+1/3),this.g=rl(a,r,e),this.b=rl(a,r,e-1/3)}return ht.toWorkingColorSpace(this,s),this}setStyle(e,t=St){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){const i=Ef[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}copyLinearToSRGB(e){return this.r=qc(e.r),this.g=qc(e.g),this.b=qc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return ht.fromWorkingColorSpace(nn.copy(this),e),Math.round(ln(nn.r*255,0,255))*65536+Math.round(ln(nn.g*255,0,255))*256+Math.round(ln(nn.b*255,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.fromWorkingColorSpace(nn.copy(this),t);const i=nn.r,s=nn.g,r=nn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.fromWorkingColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=St){ht.fromWorkingColorSpace(nn.copy(this),e);const t=nn.r,i=nn.g,s=nn.b;return e!==St?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Zi),this.setHSL(Zi.h+e,Zi.s+t,Zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Zi),e.getHSL(mo);const i=Sa(Zi.h,mo.h,t),s=Sa(Zi.s,mo.s,t),r=Sa(Zi.l,mo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new we;we.NAMES=Ef;let $0=0;class Kn extends js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=Ir,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ll,this.blendDst=Pl,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=Jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ir&&(i.blending=this.blending),this.side!==Hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ll&&(i.blendSrc=this.blendSrc),this.blendDst!==Pl&&(i.blendDst=this.blendDst),this.blendEquation!==Cs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Jo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Js&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Js&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Js&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class $e extends Kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ut=new F,go=new ke;class Ft{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=kl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)go.fromBufferAttribute(this,t),go.applyMatrix3(e),this.setXY(t,go.x,go.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=fi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fi(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fi(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fi(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),s=pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==kl&&(e.usage=this.usage),e}}class Tf extends Ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class wf extends Ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class dt extends Ft{constructor(e,t,i){super(new Float32Array(e),t,i)}}let q0=0;const On=new ze,al=new xt,or=new F,Ln=new Wi,ua=new Wi,Xt=new F;class At extends js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mf(e)?wf:Tf)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,i){return On.makeTranslation(e,t,i),this.applyMatrix4(On),this}scale(e,t,i){return On.makeScale(e,t,i),this.applyMatrix4(On),this}lookAt(e){return al.lookAt(e),al.updateMatrix(),this.applyMatrix4(al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(e){const t=[];for(let i=0,s=e.length;i<s;i++){const r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new dt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ua.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(Ln.min,ua.min),Ln.expandByPoint(Xt),Xt.addVectors(Ln.max,ua.max),Ln.expandByPoint(Xt)):(Ln.expandByPoint(ua.min),Ln.expandByPoint(ua.max))}Ln.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Xt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Xt.fromBufferAttribute(o,l),c&&(or.fromBufferAttribute(e,l),Xt.add(or)),s=Math.max(s,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*o),4));const c=this.getAttribute("tangent").array,l=[],h=[];for(let w=0;w<o;w++)l[w]=new F,h[w]=new F;const u=new F,d=new F,f=new F,x=new ke,g=new ke,m=new ke,p=new F,v=new F;function M(w,J,D){u.fromArray(s,w*3),d.fromArray(s,J*3),f.fromArray(s,D*3),x.fromArray(a,w*2),g.fromArray(a,J*2),m.fromArray(a,D*2),d.sub(u),f.sub(u),g.sub(x),m.sub(x);const K=1/(g.x*m.y-m.x*g.y);isFinite(K)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-g.y).multiplyScalar(K),v.copy(f).multiplyScalar(g.x).addScaledVector(d,-m.x).multiplyScalar(K),l[w].add(p),l[J].add(p),l[D].add(p),h[w].add(v),h[J].add(v),h[D].add(v))}let S=this.groups;S.length===0&&(S=[{start:0,count:i.length}]);for(let w=0,J=S.length;w<J;++w){const D=S[w],K=D.start,I=D.count;for(let z=K,H=K+I;z<H;z+=3)M(i[z+0],i[z+1],i[z+2])}const N=new F,R=new F,L=new F,q=new F;function b(w){L.fromArray(r,w*3),q.copy(L);const J=l[w];N.copy(J),N.sub(L.multiplyScalar(L.dot(J))).normalize(),R.crossVectors(q,J);const K=R.dot(h[w])<0?-1:1;c[w*4]=N.x,c[w*4+1]=N.y,c[w*4+2]=N.z,c[w*4+3]=K}for(let w=0,J=S.length;w<J;++w){const D=S[w],K=D.start,I=D.count;for(let z=K,H=K+I;z<H;z+=3)b(i[z+0]),b(i[z+1]),b(i[z+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new F,r=new F,a=new F,o=new F,c=new F,l=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){const x=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,x=0;for(let g=0,m=c.length;g<m;g++){o.isInterleavedBufferAttribute?f=c[g]*o.data.stride+o.offset:f=c[g]*h;for(let p=0;p<h;p++)d[x++]=l[f++]}return new Ft(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new At,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,i);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zu=new ze,Es=new ja,xo=new bi,Bu=new F,cr=new F,lr=new F,hr=new F,ol=new F,_o=new F,vo=new ke,Mo=new ke,bo=new ke,Hu=new F,Gu=new F,Vu=new F,yo=new F,So=new F;class nt extends xt{constructor(e=new At,t=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){_o.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(ol.fromBufferAttribute(u,e),a?_o.addScaledVector(ol,h):_o.addScaledVector(ol.sub(t),h))}t.add(_o)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xo.copy(i.boundingSphere),xo.applyMatrix4(r),Es.copy(e.ray).recast(e.near),!(xo.containsPoint(Es.origin)===!1&&(Es.intersectSphere(xo,Bu)===null||Es.origin.distanceToSquared(Bu)>(e.far-e.near)**2))&&(zu.copy(r).invert(),Es.copy(e.ray).applyMatrix4(zu),!(i.boundingBox!==null&&Es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){const m=d[x],p=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=v,N=M;S<N;S+=3){const R=o.getX(S),L=o.getX(S+1),q=o.getX(S+2);s=Eo(this,p,e,i,l,h,u,R,L,q),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const x=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){const v=o.getX(m),M=o.getX(m+1),S=o.getX(m+2);s=Eo(this,a,e,i,l,h,u,v,M,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){const m=d[x],p=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let S=v,N=M;S<N;S+=3){const R=S,L=S+1,q=S+2;s=Eo(this,p,e,i,l,h,u,R,L,q),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const x=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){const v=m,M=m+1,S=m+2;s=Eo(this,a,e,i,l,h,u,v,M,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function j0(n,e,t,i,s,r,a,o){let c;if(e.side===wn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Hi,o),c===null)return null;So.copy(o),So.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(So);return l<t.near||l>t.far?null:{distance:l,point:So.clone(),object:n}}function Eo(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,cr),n.getVertexPosition(c,lr),n.getVertexPosition(l,hr);const h=j0(n,e,t,i,cr,lr,hr,yo);if(h){s&&(vo.fromBufferAttribute(s,o),Mo.fromBufferAttribute(s,c),bo.fromBufferAttribute(s,l),h.uv=Gn.getInterpolation(yo,cr,lr,hr,vo,Mo,bo,new ke)),r&&(vo.fromBufferAttribute(r,o),Mo.fromBufferAttribute(r,c),bo.fromBufferAttribute(r,l),h.uv1=Gn.getInterpolation(yo,cr,lr,hr,vo,Mo,bo,new ke),h.uv2=h.uv1),a&&(Hu.fromBufferAttribute(a,o),Gu.fromBufferAttribute(a,c),Vu.fromBufferAttribute(a,l),h.normal=Gn.getInterpolation(yo,cr,lr,hr,Hu,Gu,Vu,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new F,materialIndex:0};Gn.getNormal(cr,lr,hr,u.normal),h.face=u}return h}class hn extends At{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,f=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(u,2));function x(g,m,p,v,M,S,N,R,L,q,b){const w=S/L,J=N/q,D=S/2,K=N/2,I=R/2,z=L+1,H=q+1;let Q=0,y=0;const C=new F;for(let W=0;W<H;W++){const Y=W*J-K;for(let se=0;se<z;se++){const $=se*w-D;C[g]=$*v,C[m]=Y*M,C[p]=I,l.push(C.x,C.y,C.z),C[g]=0,C[m]=0,C[p]=R>0?1:-1,h.push(C.x,C.y,C.z),u.push(se/L),u.push(1-W/q),Q+=1}}for(let W=0;W<q;W++)for(let Y=0;Y<L;Y++){const se=d+Y+z*W,$=d+Y+z*(W+1),ae=d+(Y+1)+z*(W+1),de=d+(Y+1)+z*W;c.push(se,$,de),c.push($,ae,de),y+=6}o.addGroup(f,y,b),f+=y,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Wr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function vn(n){const e={};for(let t=0;t<n.length;t++){const i=Wr(n[t]);for(const s in i)e[s]=i[s]}return e}function Y0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Af(n){return n.getRenderTarget()===null?n.outputColorSpace:ht.workingColorSpace}const K0={clone:Wr,merge:vn};var Z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gs extends Kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z0,this.fragmentShader=J0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wr(e.uniforms),this.uniformsGroups=Y0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Rf extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class yn extends Rf{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ya*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ur=-90,dr=1;class Q0 extends xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new yn(ur,dr,e,t);s.layers=this.layers,this.add(s);const r=new yn(ur,dr,e,t);r.layers=this.layers,this.add(r);const a=new yn(ur,dr,e,t);a.layers=this.layers,this.add(a);const o=new yn(ur,dr,e,t);o.layers=this.layers,this.add(o);const c=new yn(ur,dr,e,t);c.layers=this.layers,this.add(c);const l=new yn(ur,dr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===sc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class Cf extends jt{constructor(e,t,i,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:zr,super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class eg extends Hs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(Ea("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ks?St:$n),this.texture=new Cf(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:En}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new hn(5,5,5),r=new Gs({name:"CubemapFromEquirect",uniforms:Wr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:us});r.uniforms.tEquirect.value=t;const a=new nt(s,r),o=t.minFilter;return t.minFilter===Bs&&(t.minFilter=En),new Q0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const cl=new F,tg=new F,ng=new tt;class ns{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=cl.subVectors(i,t).cross(tg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(cl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||ng.getNormalMatrix(e),s=this.coplanarPoint(cl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ts=new bi,To=new F;class hh{constructor(e=new ns,t=new ns,i=new ns,s=new ns,r=new ns,a=new ns){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ni){const i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],x=s[9],g=s[10],m=s[11],p=s[12],v=s[13],M=s[14],S=s[15];if(i[0].setComponents(c-r,d-l,m-f,S-p).normalize(),i[1].setComponents(c+r,d+l,m+f,S+p).normalize(),i[2].setComponents(c+a,d+h,m+x,S+v).normalize(),i[3].setComponents(c-a,d-h,m-x,S-v).normalize(),i[4].setComponents(c-o,d-u,m-g,S-M).normalize(),t===Ni)i[5].setComponents(c+o,d+u,m+g,S+M).normalize();else if(t===sc)i[5].setComponents(o,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){return Ts.center.set(0,0,0),Ts.radius=.7071067811865476,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(To.x=s.normal.x>0?e.max.x:e.min.x,To.y=s.normal.y>0?e.max.y:e.min.y,To.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(To)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Lf(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ig(n,e){const t=e.isWebGL2,i=new WeakMap;function s(l,h){const u=l.array,d=l.usage,f=u.byteLength,x=n.createBuffer();n.bindBuffer(h,x),n.bufferData(h,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)g=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function r(l,h,u){const d=h.array,f=h._updateRange,x=h.updateRanges;if(n.bindBuffer(u,l),f.count===-1&&x.length===0&&n.bufferSubData(u,0,d),x.length!==0){for(let g=0,m=x.length;g<m;g++){const p=x[g];t?n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(t?n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);const h=i.get(l);h&&(n.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){const d=i.get(l);(!d||d.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);const u=i.get(l);if(u===void 0)i.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:a,remove:o,update:c}}class Nn extends At{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],x=[],g=[],m=[];for(let p=0;p<h;p++){const v=p*d-a;for(let M=0;M<l;M++){const S=M*u-r;x.push(S,-v,0),g.push(0,0,1),m.push(M/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){const M=v+l*p,S=v+l*(p+1),N=v+1+l*(p+1),R=v+1+l*p;f.push(M,S,R),f.push(S,N,R)}this.setIndex(f),this.setAttribute("position",new dt(x,3)),this.setAttribute("normal",new dt(g,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nn(e.width,e.height,e.widthSegments,e.heightSegments)}}var sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ag=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,og=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cg=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dg=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,xg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_g=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,wg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Ag=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Rg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Cg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ng=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,kg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Og=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$g=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,qg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Zg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ex=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ix=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,sx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,rx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ax=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ox=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,hx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,px=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xx=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_x=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,vx=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,bx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ix=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Dx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ux=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ox=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Bx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Gx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Vx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$x=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,qx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Jx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,n_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const i_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,h_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,u_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,d_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,g_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,x_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,__=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,y_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,E_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,T_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,w_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,A_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,R_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,C_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,L_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,I_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,D_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,U_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,N_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,k_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ye={alphahash_fragment:sg,alphahash_pars_fragment:rg,alphamap_fragment:ag,alphamap_pars_fragment:og,alphatest_fragment:cg,alphatest_pars_fragment:lg,aomap_fragment:hg,aomap_pars_fragment:ug,batching_pars_vertex:dg,batching_vertex:fg,begin_vertex:pg,beginnormal_vertex:mg,bsdfs:gg,iridescence_fragment:xg,bumpmap_pars_fragment:_g,clipping_planes_fragment:vg,clipping_planes_pars_fragment:Mg,clipping_planes_pars_vertex:bg,clipping_planes_vertex:yg,color_fragment:Sg,color_pars_fragment:Eg,color_pars_vertex:Tg,color_vertex:wg,common:Ag,cube_uv_reflection_fragment:Rg,defaultnormal_vertex:Cg,displacementmap_pars_vertex:Lg,displacementmap_vertex:Pg,emissivemap_fragment:Ig,emissivemap_pars_fragment:Dg,colorspace_fragment:Ug,colorspace_pars_fragment:Ng,envmap_fragment:kg,envmap_common_pars_fragment:Fg,envmap_pars_fragment:Og,envmap_pars_vertex:zg,envmap_physical_pars_fragment:Zg,envmap_vertex:Bg,fog_vertex:Hg,fog_pars_vertex:Gg,fog_fragment:Vg,fog_pars_fragment:Wg,gradientmap_pars_fragment:Xg,lightmap_fragment:$g,lightmap_pars_fragment:qg,lights_lambert_fragment:jg,lights_lambert_pars_fragment:Yg,lights_pars_begin:Kg,lights_toon_fragment:Jg,lights_toon_pars_fragment:Qg,lights_phong_fragment:ex,lights_phong_pars_fragment:tx,lights_physical_fragment:nx,lights_physical_pars_fragment:ix,lights_fragment_begin:sx,lights_fragment_maps:rx,lights_fragment_end:ax,logdepthbuf_fragment:ox,logdepthbuf_pars_fragment:cx,logdepthbuf_pars_vertex:lx,logdepthbuf_vertex:hx,map_fragment:ux,map_pars_fragment:dx,map_particle_fragment:fx,map_particle_pars_fragment:px,metalnessmap_fragment:mx,metalnessmap_pars_fragment:gx,morphcolor_vertex:xx,morphnormal_vertex:_x,morphtarget_pars_vertex:vx,morphtarget_vertex:Mx,normal_fragment_begin:bx,normal_fragment_maps:yx,normal_pars_fragment:Sx,normal_pars_vertex:Ex,normal_vertex:Tx,normalmap_pars_fragment:wx,clearcoat_normal_fragment_begin:Ax,clearcoat_normal_fragment_maps:Rx,clearcoat_pars_fragment:Cx,iridescence_pars_fragment:Lx,opaque_fragment:Px,packing:Ix,premultiplied_alpha_fragment:Dx,project_vertex:Ux,dithering_fragment:Nx,dithering_pars_fragment:kx,roughnessmap_fragment:Fx,roughnessmap_pars_fragment:Ox,shadowmap_pars_fragment:zx,shadowmap_pars_vertex:Bx,shadowmap_vertex:Hx,shadowmask_pars_fragment:Gx,skinbase_vertex:Vx,skinning_pars_vertex:Wx,skinning_vertex:Xx,skinnormal_vertex:$x,specularmap_fragment:qx,specularmap_pars_fragment:jx,tonemapping_fragment:Yx,tonemapping_pars_fragment:Kx,transmission_fragment:Zx,transmission_pars_fragment:Jx,uv_pars_fragment:Qx,uv_pars_vertex:e_,uv_vertex:t_,worldpos_vertex:n_,background_vert:i_,background_frag:s_,backgroundCube_vert:r_,backgroundCube_frag:a_,cube_vert:o_,cube_frag:c_,depth_vert:l_,depth_frag:h_,distanceRGBA_vert:u_,distanceRGBA_frag:d_,equirect_vert:f_,equirect_frag:p_,linedashed_vert:m_,linedashed_frag:g_,meshbasic_vert:x_,meshbasic_frag:__,meshlambert_vert:v_,meshlambert_frag:M_,meshmatcap_vert:b_,meshmatcap_frag:y_,meshnormal_vert:S_,meshnormal_frag:E_,meshphong_vert:T_,meshphong_frag:w_,meshphysical_vert:A_,meshphysical_frag:R_,meshtoon_vert:C_,meshtoon_frag:L_,points_vert:P_,points_frag:I_,shadow_vert:D_,shadow_frag:U_,sprite_vert:N_,sprite_frag:k_},pe={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},hi={basic:{uniforms:vn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:vn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new we(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:vn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:vn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:vn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new we(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:vn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:vn([pe.points,pe.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:vn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:vn([pe.common,pe.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:vn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:vn([pe.sprite,pe.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:vn([pe.common,pe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:vn([pe.lights,pe.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};hi.physical={uniforms:vn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const wo={r:0,b:0,g:0};function F_(n,e,t,i,s,r,a){const o=new we(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function x(m,p){let v=!1,M=p.isScene===!0?p.background:null;M&&M.isTexture&&(M=(p.backgroundBlurriness>0?t:e).get(M)),M===null?g(o,c):M&&M.isColor&&(g(M,1),v=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),M&&(M.isCubeTexture||M.mapping===_c)?(h===void 0&&(h=new nt(new hn(1,1,1),new Gs({name:"BackgroundCubeMaterial",uniforms:Wr(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=ht.getTransfer(M.colorSpace)!==Et,(u!==M||d!==M.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new nt(new Nn(2,2),new Gs({name:"BackgroundMaterial",uniforms:Wr(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=ht.getTransfer(M.colorSpace)!==Et,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,p){m.getRGB(wo,Af(n)),i.buffers.color.setClear(wo.r,wo.g,wo.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),c=p,g(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,g(o,c)},render:x}}function O_(n,e,t,i){const s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},c=m(null);let l=c,h=!1;function u(I,z,H,Q,y){let C=!1;if(a){const W=g(Q,H,z);l!==W&&(l=W,f(l.object)),C=p(I,Q,H,y),C&&v(I,Q,H,y)}else{const W=z.wireframe===!0;(l.geometry!==Q.id||l.program!==H.id||l.wireframe!==W)&&(l.geometry=Q.id,l.program=H.id,l.wireframe=W,C=!0)}y!==null&&t.update(y,n.ELEMENT_ARRAY_BUFFER),(C||h)&&(h=!1,q(I,z,H,Q),y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(y).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function f(I){return i.isWebGL2?n.bindVertexArray(I):r.bindVertexArrayOES(I)}function x(I){return i.isWebGL2?n.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function g(I,z,H){const Q=H.wireframe===!0;let y=o[I.id];y===void 0&&(y={},o[I.id]=y);let C=y[z.id];C===void 0&&(C={},y[z.id]=C);let W=C[Q];return W===void 0&&(W=m(d()),C[Q]=W),W}function m(I){const z=[],H=[],Q=[];for(let y=0;y<s;y++)z[y]=0,H[y]=0,Q[y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:H,attributeDivisors:Q,object:I,attributes:{},index:null}}function p(I,z,H,Q){const y=l.attributes,C=z.attributes;let W=0;const Y=H.getAttributes();for(const se in Y)if(Y[se].location>=0){const ae=y[se];let de=C[se];if(de===void 0&&(se==="instanceMatrix"&&I.instanceMatrix&&(de=I.instanceMatrix),se==="instanceColor"&&I.instanceColor&&(de=I.instanceColor)),ae===void 0||ae.attribute!==de||de&&ae.data!==de.data)return!0;W++}return l.attributesNum!==W||l.index!==Q}function v(I,z,H,Q){const y={},C=z.attributes;let W=0;const Y=H.getAttributes();for(const se in Y)if(Y[se].location>=0){let ae=C[se];ae===void 0&&(se==="instanceMatrix"&&I.instanceMatrix&&(ae=I.instanceMatrix),se==="instanceColor"&&I.instanceColor&&(ae=I.instanceColor));const de={};de.attribute=ae,ae&&ae.data&&(de.data=ae.data),y[se]=de,W++}l.attributes=y,l.attributesNum=W,l.index=Q}function M(){const I=l.newAttributes;for(let z=0,H=I.length;z<H;z++)I[z]=0}function S(I){N(I,0)}function N(I,z){const H=l.newAttributes,Q=l.enabledAttributes,y=l.attributeDivisors;H[I]=1,Q[I]===0&&(n.enableVertexAttribArray(I),Q[I]=1),y[I]!==z&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,z),y[I]=z)}function R(){const I=l.newAttributes,z=l.enabledAttributes;for(let H=0,Q=z.length;H<Q;H++)z[H]!==I[H]&&(n.disableVertexAttribArray(H),z[H]=0)}function L(I,z,H,Q,y,C,W){W===!0?n.vertexAttribIPointer(I,z,H,y,C):n.vertexAttribPointer(I,z,H,Q,y,C)}function q(I,z,H,Q){if(i.isWebGL2===!1&&(I.isInstancedMesh||Q.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;M();const y=Q.attributes,C=H.getAttributes(),W=z.defaultAttributeValues;for(const Y in C){const se=C[Y];if(se.location>=0){let $=y[Y];if($===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){const ae=$.normalized,de=$.itemSize,be=t.get($);if(be===void 0)continue;const ye=be.buffer,Le=be.type,Fe=be.bytesPerElement,Ce=i.isWebGL2===!0&&(Le===n.INT||Le===n.UNSIGNED_INT||$.gpuType===hf);if($.isInterleavedBufferAttribute){const me=$.data,Z=me.stride,re=$.offset;if(me.isInstancedInterleavedBuffer){for(let Te=0;Te<se.locationSize;Te++)N(se.location+Te,me.meshPerAttribute);I.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Te=0;Te<se.locationSize;Te++)S(se.location+Te);n.bindBuffer(n.ARRAY_BUFFER,ye);for(let Te=0;Te<se.locationSize;Te++)L(se.location+Te,de/se.locationSize,Le,ae,Z*Fe,(re+de/se.locationSize*Te)*Fe,Ce)}else{if($.isInstancedBufferAttribute){for(let me=0;me<se.locationSize;me++)N(se.location+me,$.meshPerAttribute);I.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let me=0;me<se.locationSize;me++)S(se.location+me);n.bindBuffer(n.ARRAY_BUFFER,ye);for(let me=0;me<se.locationSize;me++)L(se.location+me,de/se.locationSize,Le,ae,de*Fe,de/se.locationSize*me*Fe,Ce)}}else if(W!==void 0){const ae=W[Y];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv(se.location,ae);break;case 3:n.vertexAttrib3fv(se.location,ae);break;case 4:n.vertexAttrib4fv(se.location,ae);break;default:n.vertexAttrib1fv(se.location,ae)}}}}R()}function b(){D();for(const I in o){const z=o[I];for(const H in z){const Q=z[H];for(const y in Q)x(Q[y].object),delete Q[y];delete z[H]}delete o[I]}}function w(I){if(o[I.id]===void 0)return;const z=o[I.id];for(const H in z){const Q=z[H];for(const y in Q)x(Q[y].object),delete Q[y];delete z[H]}delete o[I.id]}function J(I){for(const z in o){const H=o[z];if(H[I.id]===void 0)continue;const Q=H[I.id];for(const y in Q)x(Q[y].object),delete Q[y];delete H[I.id]}}function D(){K(),h=!0,l!==c&&(l=c,f(l.object))}function K(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:D,resetDefaultState:K,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:J,initAttributes:M,enableAttribute:S,disableUnusedAttributes:R}}function z_(n,e,t,i){const s=i.isWebGL2;let r;function a(h){r=h}function o(h,u){n.drawArrays(r,h,u),t.update(u,r,1)}function c(h,u,d){if(d===0)return;let f,x;if(s)f=n,x="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[x](r,h,u,d),t.update(u,r,d)}function l(h,u,d){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<d;x++)this.render(h[x],u[x]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let x=0;for(let g=0;g<d;g++)x+=u[g];t.update(x,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function B_(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext";let o=t.precision!==void 0?t.precision:"highp";const c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);const l=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=d>0,S=a||e.has("OES_texture_float"),N=M&&S,R=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:M,floatFragmentTextures:S,floatVertexTextures:N,maxSamples:R}}function H_(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new ns,o=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{const v=r?0:i,M=v*4;let S=p.clippingState||null;c.value=S,S=h(x,d,M,f);for(let N=0;N!==M;++N)S[N]=t[N];p.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,x){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=c.value,x!==!0||m===null){const p=f+g*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,S=f;M!==g;++M,S+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function G_(n){let e=new WeakMap;function t(a,o){return o===Il?a.mapping=zr:o===Dl&&(a.mapping=Br),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Il||o===Dl)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new eg(c.height/2);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class uh extends Rf{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ar=4,Wu=[.125,.215,.35,.446,.526,.582],Ls=20,ll=new uh,Xu=new we;let hl=null,ul=0,dl=0;const Rs=(1+Math.sqrt(5))/2,fr=1/Rs,$u=[new F(1,1,1),new F(-1,1,1),new F(1,1,-1),new F(-1,1,-1),new F(0,Rs,fr),new F(0,Rs,-fr),new F(fr,0,Rs),new F(-fr,0,Rs),new F(Rs,fr,0),new F(-Rs,fr,0)];class qu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){hl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),dl=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hl,ul,dl),e.scissorTest=!1,Ao(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zr||e.mapping===Br?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),dl=this._renderer.getActiveMipmapLevel();const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:En,minFilter:En,generateMipmaps:!1,type:La,format:Xn,colorSpace:Yt,depthBuffer:!1},s=ju(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ju(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=V_(r)),this._blurMaterial=W_(r,e,t)}return s}_compileMaterial(e){const t=new nt(this._lodPlanes[0],e);this._renderer.compile(t,ll)}_sceneToCubeUV(e,t,i,s){const o=new yn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Xu),h.toneMapping=ds,h.autoClear=!1;const f=new $e({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),x=new nt(new hn,f);let g=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,g=!0):(f.color.copy(Xu),g=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):v===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const M=this._cubeSize;Ao(s,v*M,p>2?M:0,M,M),h.setRenderTarget(s),g&&h.render(x,o),h.render(e,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===zr||e.mapping===Br;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ku()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yu());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new nt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;Ao(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,ll)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=$u[(s-1)%$u.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new nt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ls-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):Ls;m>Ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ls}`);const p=[];let v=0;for(let L=0;L<Ls;++L){const q=L/g,b=Math.exp(-q*q/2);p.push(b),L===0?v+=b:L<m&&(v+=2*b)}for(let L=0;L<p.length;L++)p[L]=p[L]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:M}=this;d.dTheta.value=x,d.mipInt.value=M-i;const S=this._sizeLods[s],N=3*S*(s>M-Ar?s-M+Ar:0),R=4*(this._cubeSize-S);Ao(t,N,R,3*S,2*S),c.setRenderTarget(t),c.render(u,ll)}}function V_(n){const e=[],t=[],i=[];let s=n;const r=n-Ar+1+Wu.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let c=1/o;a>n-Ar?c=Wu[a-n+Ar-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,g=3,m=2,p=1,v=new Float32Array(g*x*f),M=new Float32Array(m*x*f),S=new Float32Array(p*x*f);for(let R=0;R<f;R++){const L=R%3*2/3-1,q=R>2?0:-1,b=[L,q,0,L+2/3,q,0,L+2/3,q+1,0,L,q,0,L+2/3,q+1,0,L,q+1,0];v.set(b,g*x*R),M.set(d,m*x*R);const w=[R,R,R,R,R,R];S.set(w,p*x*R)}const N=new At;N.setAttribute("position",new Ft(v,g)),N.setAttribute("uv",new Ft(M,m)),N.setAttribute("faceIndex",new Ft(S,p)),e.push(N),s>Ar&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ju(n,e,t){const i=new Hs(n,e,t);return i.texture.mapping=_c,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ao(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function W_(n,e,t){const i=new Float32Array(Ls),s=new F(0,1,0);return new Gs({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function Yu(){return new Gs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function Ku(){return new Gs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function dh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function X_(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===Il||c===Dl,h=c===zr||c===Br;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return t===null&&(t=new qu(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{const u=o.image;if(l&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new qu(n));const d=l?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function $_(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){const s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function q_(n,e,t,i){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const x in d.attributes)e.remove(d.attributes[x]);for(const x in d.morphAttributes){const g=d.morphAttributes[x];for(let m=0,p=g.length;m<p;m++)e.remove(g[m])}d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const x in d)e.update(d[x],n.ARRAY_BUFFER);const f=u.morphAttributes;for(const x in f){const g=f[x];for(let m=0,p=g.length;m<p;m++)e.update(g[m],n.ARRAY_BUFFER)}}function l(u){const d=[],f=u.index,x=u.attributes.position;let g=0;if(f!==null){const v=f.array;g=f.version;for(let M=0,S=v.length;M<S;M+=3){const N=v[M+0],R=v[M+1],L=v[M+2];d.push(N,R,R,L,L,N)}}else if(x!==void 0){const v=x.array;g=x.version;for(let M=0,S=v.length/3-1;M<S;M+=3){const N=M+0,R=M+1,L=M+2;d.push(N,R,R,L,L,N)}}else return;const m=new(Mf(d)?wf:Tf)(d,1);m.version=g;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function j_(n,e,t,i){const s=i.isWebGL2;let r;function a(f){r=f}let o,c;function l(f){o=f.type,c=f.bytesPerElement}function h(f,x){n.drawElements(r,x,o,f*c),t.update(x,r,1)}function u(f,x,g){if(g===0)return;let m,p;if(s)m=n,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,x,o,f*c,g),t.update(x,r,g)}function d(f,x,g){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<g;p++)this.render(f[p]/c,x[p]);else{m.multiDrawElementsWEBGL(r,x,0,o,f,0,g);let p=0;for(let v=0;v<g;v++)p+=x[v];t.update(p,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Y_(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function K_(n,e){return n[0]-e[0]}function Z_(n,e){return Math.abs(e[1])-Math.abs(n[1])}function J_(n,e,t){const i={},s=new Float32Array(8),r=new WeakMap,a=new _t,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,u){const d=l.morphTargetInfluences;if(e.isWebGL2===!0){const x=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=x!==void 0?x.length:0;let m=r.get(h);if(m===void 0||m.count!==g){let z=function(){K.dispose(),r.delete(h),h.removeEventListener("dispose",z)};var f=z;m!==void 0&&m.texture.dispose();const M=h.morphAttributes.position!==void 0,S=h.morphAttributes.normal!==void 0,N=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],L=h.morphAttributes.normal||[],q=h.morphAttributes.color||[];let b=0;M===!0&&(b=1),S===!0&&(b=2),N===!0&&(b=3);let w=h.attributes.position.count*b,J=1;w>e.maxTextureSize&&(J=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const D=new Float32Array(w*J*4*g),K=new Sf(D,w,J,g);K.type=Ui,K.needsUpdate=!0;const I=b*4;for(let H=0;H<g;H++){const Q=R[H],y=L[H],C=q[H],W=w*J*4*H;for(let Y=0;Y<Q.count;Y++){const se=Y*I;M===!0&&(a.fromBufferAttribute(Q,Y),D[W+se+0]=a.x,D[W+se+1]=a.y,D[W+se+2]=a.z,D[W+se+3]=0),S===!0&&(a.fromBufferAttribute(y,Y),D[W+se+4]=a.x,D[W+se+5]=a.y,D[W+se+6]=a.z,D[W+se+7]=0),N===!0&&(a.fromBufferAttribute(C,Y),D[W+se+8]=a.x,D[W+se+9]=a.y,D[W+se+10]=a.z,D[W+se+11]=C.itemSize===4?a.w:1)}}m={count:g,texture:K,size:new ke(w,J)},r.set(h,m),h.addEventListener("dispose",z)}let p=0;for(let M=0;M<d.length;M++)p+=d[M];const v=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(n,"morphTargetBaseInfluence",v),u.getUniforms().setValue(n,"morphTargetInfluences",d),u.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}else{const x=d===void 0?0:d.length;let g=i[h.id];if(g===void 0||g.length!==x){g=[];for(let S=0;S<x;S++)g[S]=[S,0];i[h.id]=g}for(let S=0;S<x;S++){const N=g[S];N[0]=S,N[1]=d[S]}g.sort(Z_);for(let S=0;S<8;S++)S<x&&g[S][1]?(o[S][0]=g[S][0],o[S][1]=g[S][1]):(o[S][0]=Number.MAX_SAFE_INTEGER,o[S][1]=0);o.sort(K_);const m=h.morphAttributes.position,p=h.morphAttributes.normal;let v=0;for(let S=0;S<8;S++){const N=o[S],R=N[0],L=N[1];R!==Number.MAX_SAFE_INTEGER&&L?(m&&h.getAttribute("morphTarget"+S)!==m[R]&&h.setAttribute("morphTarget"+S,m[R]),p&&h.getAttribute("morphNormal"+S)!==p[R]&&h.setAttribute("morphNormal"+S,p[R]),s[S]=L,v+=L):(m&&h.hasAttribute("morphTarget"+S)===!0&&h.deleteAttribute("morphTarget"+S),p&&h.hasAttribute("morphNormal"+S)===!0&&h.deleteAttribute("morphNormal"+S),s[S]=0)}const M=h.morphTargetsRelative?1:1-v;u.getUniforms().setValue(n,"morphTargetBaseInfluence",M),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function Q_(n,e,t,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}class Pf extends jt{constructor(e,t,i,s,r,a,o,c,l,h){if(h=h!==void 0?h:Ns,h!==Ns&&h!==Hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ns&&(i=as),i===void 0&&h===Hr&&(i=Us),super(null,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:qt,this.minFilter=c!==void 0?c:qt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const If=new jt,Df=new Pf(1,1);Df.compareFunction=vf;const Uf=new Sf,Nf=new F0,kf=new Cf,Zu=[],Ju=[],Qu=new Float32Array(16),ed=new Float32Array(9),td=new Float32Array(4);function ta(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Zu[s];if(r===void 0&&(r=new Float32Array(s),Zu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Mc(n,e){let t=Ju[e];t===void 0&&(t=new Int32Array(e),Ju[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ev(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function tv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),Gt(t,e)}}function nv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),Gt(t,e)}}function iv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),Gt(t,e)}}function sv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;td.set(i),n.uniformMatrix2fv(this.addr,!1,td),Gt(t,i)}}function rv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;ed.set(i),n.uniformMatrix3fv(this.addr,!1,ed),Gt(t,i)}}function av(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;Qu.set(i),n.uniformMatrix4fv(this.addr,!1,Qu),Gt(t,i)}}function ov(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function cv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),Gt(t,e)}}function lv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),Gt(t,e)}}function hv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),Gt(t,e)}}function uv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function dv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),Gt(t,e)}}function fv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),Gt(t,e)}}function pv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),Gt(t,e)}}function mv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);const r=this.type===n.SAMPLER_2D_SHADOW?Df:If;t.setTexture2D(e||r,s)}function gv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Nf,s)}function xv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||kf,s)}function _v(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Uf,s)}function vv(n){switch(n){case 5126:return ev;case 35664:return tv;case 35665:return nv;case 35666:return iv;case 35674:return sv;case 35675:return rv;case 35676:return av;case 5124:case 35670:return ov;case 35667:case 35671:return cv;case 35668:case 35672:return lv;case 35669:case 35673:return hv;case 5125:return uv;case 36294:return dv;case 36295:return fv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return mv;case 35679:case 36299:case 36307:return gv;case 35680:case 36300:case 36308:case 36293:return xv;case 36289:case 36303:case 36311:case 36292:return _v}}function Mv(n,e){n.uniform1fv(this.addr,e)}function bv(n,e){const t=ta(e,this.size,2);n.uniform2fv(this.addr,t)}function yv(n,e){const t=ta(e,this.size,3);n.uniform3fv(this.addr,t)}function Sv(n,e){const t=ta(e,this.size,4);n.uniform4fv(this.addr,t)}function Ev(n,e){const t=ta(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Tv(n,e){const t=ta(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function wv(n,e){const t=ta(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Av(n,e){n.uniform1iv(this.addr,e)}function Rv(n,e){n.uniform2iv(this.addr,e)}function Cv(n,e){n.uniform3iv(this.addr,e)}function Lv(n,e){n.uniform4iv(this.addr,e)}function Pv(n,e){n.uniform1uiv(this.addr,e)}function Iv(n,e){n.uniform2uiv(this.addr,e)}function Dv(n,e){n.uniform3uiv(this.addr,e)}function Uv(n,e){n.uniform4uiv(this.addr,e)}function Nv(n,e,t){const i=this.cache,s=e.length,r=Mc(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||If,r[a])}function kv(n,e,t){const i=this.cache,s=e.length,r=Mc(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Nf,r[a])}function Fv(n,e,t){const i=this.cache,s=e.length,r=Mc(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||kf,r[a])}function Ov(n,e,t){const i=this.cache,s=e.length,r=Mc(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Uf,r[a])}function zv(n){switch(n){case 5126:return Mv;case 35664:return bv;case 35665:return yv;case 35666:return Sv;case 35674:return Ev;case 35675:return Tv;case 35676:return wv;case 5124:case 35670:return Av;case 35667:case 35671:return Rv;case 35668:case 35672:return Cv;case 35669:case 35673:return Lv;case 5125:return Pv;case 36294:return Iv;case 36295:return Dv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return Ov}}class Bv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vv(t.type)}}class Hv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zv(t.type)}}class Gv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const fl=/(\w+)(\])?(\[|\.)?/g;function nd(n,e){n.seq.push(e),n.map[e.id]=e}function Vv(n,e,t){const i=n.name,s=i.length;for(fl.lastIndex=0;;){const r=fl.exec(i),a=fl.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){nd(t,l===void 0?new Bv(o,n,e):new Hv(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Gv(o),nd(t,u)),t=u}}}class qo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Vv(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function id(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Wv=37297;let Xv=0;function $v(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function qv(n){const e=ht.getPrimaries(ht.workingColorSpace),t=ht.getPrimaries(n);let i;switch(e===t?i="":e===ic&&t===nc?i="LinearDisplayP3ToLinearSRGB":e===nc&&t===ic&&(i="LinearSRGBToLinearDisplayP3"),n){case Yt:case vc:return[i,"LinearTransferOETF"];case St:case oh:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function sd(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+$v(n.getShaderSource(e),a)}else return s}function jv(n,e){const t=qv(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Yv(n,e){let t;switch(e){case Hm:t="Linear";break;case Gm:t="Reinhard";break;case Vm:t="OptimizedCineon";break;case Wm:t="ACESFilmic";break;case $m:t="AgX";break;case Xm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Kv(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Rr).join(`
`)}function Zv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Rr).join(`
`)}function Jv(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Qv(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Rr(n){return n!==""}function rd(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ad(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const eM=/^[ \t]*#include +<([\w\d./]+)>/gm;function zl(n){return n.replace(eM,nM)}const tM=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function nM(n,e){let t=Ye[e];if(t===void 0){const i=tM.get(e);if(i!==void 0)t=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return zl(t)}const iM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function od(n){return n.replace(iM,sM)}function sM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cd(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function rM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===of?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===mm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Pi&&(e="SHADOWMAP_TYPE_VSM"),e}function aM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case zr:case Br:e="ENVMAP_TYPE_CUBE";break;case _c:e="ENVMAP_TYPE_CUBE_UV";break}return e}function oM(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Br:e="ENVMAP_MODE_REFRACTION";break}return e}function cM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ih:e="ENVMAP_BLENDING_MULTIPLY";break;case zm:e="ENVMAP_BLENDING_MIX";break;case Bm:e="ENVMAP_BLENDING_ADD";break}return e}function lM(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function hM(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=rM(t),l=aM(t),h=oM(t),u=cM(t),d=lM(t),f=t.isWebGL2?"":Kv(t),x=Zv(t),g=Jv(r),m=s.createProgram();let p,v,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Rr).join(`
`),p.length>0&&(p+=`
`),v=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Rr).join(`
`),v.length>0&&(v+=`
`)):(p=[cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),v=[f,cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ds?"#define TONE_MAPPING":"",t.toneMapping!==ds?Ye.tonemapping_pars_fragment:"",t.toneMapping!==ds?Yv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,jv("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rr).join(`
`)),a=zl(a),a=rd(a,t),a=ad(a,t),o=zl(o),o=rd(o,t),o=ad(o,t),a=od(a),o=od(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const S=M+p+a,N=M+v+o,R=id(s,s.VERTEX_SHADER,S),L=id(s,s.FRAGMENT_SHADER,N);s.attachShader(m,R),s.attachShader(m,L),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function q(D){if(n.debug.checkShaderErrors){const K=s.getProgramInfoLog(m).trim(),I=s.getShaderInfoLog(R).trim(),z=s.getShaderInfoLog(L).trim();let H=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,R,L);else{const y=sd(s,R,"vertex"),C=sd(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+K+`
`+y+`
`+C)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(I===""||z==="")&&(Q=!1);Q&&(D.diagnostics={runnable:H,programLog:K,vertexShader:{log:I,prefix:p},fragmentShader:{log:z,prefix:v}})}s.deleteShader(R),s.deleteShader(L),b=new qo(s,m),w=Qv(s,m)}let b;this.getUniforms=function(){return b===void 0&&q(this),b};let w;this.getAttributes=function(){return w===void 0&&q(this),w};let J=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return J===!1&&(J=s.getProgramParameter(m,Wv)),J},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=R,this.fragmentShader=L,this}let uM=0;class dM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new fM(e),t.set(e,i)),i}}class fM{constructor(e){this.id=uM++,this.code=e,this.usedTimes=0}}function pM(n,e,t,i,s,r,a){const o=new lh,c=new dM,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return b===0?"uv":`uv${b}`}function m(b,w,J,D,K){const I=D.fog,z=K.geometry,H=b.isMeshStandardMaterial?D.environment:null,Q=(b.isMeshStandardMaterial?t:e).get(b.envMap||H),y=Q&&Q.mapping===_c?Q.image.height:null,C=x[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const W=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Y=W!==void 0?W.length:0;let se=0;z.morphAttributes.position!==void 0&&(se=1),z.morphAttributes.normal!==void 0&&(se=2),z.morphAttributes.color!==void 0&&(se=3);let $,ae,de,be;if(C){const gn=hi[C];$=gn.vertexShader,ae=gn.fragmentShader}else $=b.vertexShader,ae=b.fragmentShader,c.update(b),de=c.getVertexShaderID(b),be=c.getFragmentShaderID(b);const ye=n.getRenderTarget(),Le=K.isInstancedMesh===!0,Fe=K.isBatchedMesh===!0,Ce=!!b.map,me=!!b.matcap,Z=!!Q,re=!!b.aoMap,Te=!!b.lightMap,Ie=!!b.bumpMap,ue=!!b.normalMap,ft=!!b.displacementMap,Be=!!b.emissiveMap,A=!!b.metalnessMap,E=!!b.roughnessMap,ee=b.anisotropy>0,U=b.clearcoat>0,B=b.iridescence>0,O=b.sheen>0,V=b.transmission>0,X=ee&&!!b.anisotropyMap,ce=U&&!!b.clearcoatMap,xe=U&&!!b.clearcoatNormalMap,Ee=U&&!!b.clearcoatRoughnessMap,oe=B&&!!b.iridescenceMap,ot=B&&!!b.iridescenceThicknessMap,Ke=O&&!!b.sheenColorMap,Ge=O&&!!b.sheenRoughnessMap,De=!!b.specularMap,Se=!!b.specularColorMap,je=!!b.specularIntensityMap,ut=V&&!!b.transmissionMap,Rt=V&&!!b.thicknessMap,Qe=!!b.gradientMap,fe=!!b.alphaMap,G=b.alphaTest>0,_e=!!b.alphaHash,ve=!!b.extensions,He=!!z.attributes.uv1,Ne=!!z.attributes.uv2,vt=!!z.attributes.uv3;let Mt=ds;return b.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(Mt=n.toneMapping),{isWebGL2:h,shaderID:C,shaderType:b.type,shaderName:b.name,vertexShader:$,fragmentShader:ae,defines:b.defines,customVertexShaderID:de,customFragmentShaderID:be,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Fe,instancing:Le,instancingColor:Le&&K.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:ye===null?n.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Yt,map:Ce,matcap:me,envMap:Z,envMapMode:Z&&Q.mapping,envMapCubeUVHeight:y,aoMap:re,lightMap:Te,bumpMap:Ie,normalMap:ue,displacementMap:d&&ft,emissiveMap:Be,normalMapObjectSpace:ue&&b.normalMapType===l0,normalMapTangentSpace:ue&&b.normalMapType===ah,metalnessMap:A,roughnessMap:E,anisotropy:ee,anisotropyMap:X,clearcoat:U,clearcoatMap:ce,clearcoatNormalMap:xe,clearcoatRoughnessMap:Ee,iridescence:B,iridescenceMap:oe,iridescenceThicknessMap:ot,sheen:O,sheenColorMap:Ke,sheenRoughnessMap:Ge,specularMap:De,specularColorMap:Se,specularIntensityMap:je,transmission:V,transmissionMap:ut,thicknessMap:Rt,gradientMap:Qe,opaque:b.transparent===!1&&b.blending===Ir,alphaMap:fe,alphaTest:G,alphaHash:_e,combine:b.combine,mapUv:Ce&&g(b.map.channel),aoMapUv:re&&g(b.aoMap.channel),lightMapUv:Te&&g(b.lightMap.channel),bumpMapUv:Ie&&g(b.bumpMap.channel),normalMapUv:ue&&g(b.normalMap.channel),displacementMapUv:ft&&g(b.displacementMap.channel),emissiveMapUv:Be&&g(b.emissiveMap.channel),metalnessMapUv:A&&g(b.metalnessMap.channel),roughnessMapUv:E&&g(b.roughnessMap.channel),anisotropyMapUv:X&&g(b.anisotropyMap.channel),clearcoatMapUv:ce&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:xe&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ke&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&g(b.sheenRoughnessMap.channel),specularMapUv:De&&g(b.specularMap.channel),specularColorMapUv:Se&&g(b.specularColorMap.channel),specularIntensityMapUv:je&&g(b.specularIntensityMap.channel),transmissionMapUv:ut&&g(b.transmissionMap.channel),thicknessMapUv:Rt&&g(b.thicknessMap.channel),alphaMapUv:fe&&g(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ue||ee),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,vertexUv1s:He,vertexUv2s:Ne,vertexUv3s:vt,pointsUvs:K.isPoints===!0&&!!z.attributes.uv&&(Ce||fe),fog:!!I,useFog:b.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:K.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:se,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&J.length>0,shadowMapType:n.shadowMap.type,toneMapping:Mt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Ce&&b.map.isVideoTexture===!0&&ht.getTransfer(b.map.colorSpace)===Et,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===pn,flipSided:b.side===wn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:ve&&b.extensions.derivatives===!0,extensionFragDepth:ve&&b.extensions.fragDepth===!0,extensionDrawBuffers:ve&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:ve&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ve&&b.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function p(b){const w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(const J in b.defines)w.push(J),w.push(b.defines[J]);return b.isRawShaderMaterial===!1&&(v(w,b),M(w,b),w.push(n.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function v(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function M(b,w){o.disableAll(),w.isWebGL2&&o.enable(0),w.supportsVertexTextures&&o.enable(1),w.instancing&&o.enable(2),w.instancingColor&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),b.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.skinning&&o.enable(4),w.morphTargets&&o.enable(5),w.morphNormals&&o.enable(6),w.morphColors&&o.enable(7),w.premultipliedAlpha&&o.enable(8),w.shadowMapEnabled&&o.enable(9),w.useLegacyLights&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),b.push(o.mask)}function S(b){const w=x[b.type];let J;if(w){const D=hi[w];J=K0.clone(D.uniforms)}else J=b.uniforms;return J}function N(b,w){let J;for(let D=0,K=l.length;D<K;D++){const I=l[D];if(I.cacheKey===w){J=I,++J.usedTimes;break}}return J===void 0&&(J=new hM(n,w,b,r),l.push(J)),J}function R(b){if(--b.usedTimes===0){const w=l.indexOf(b);l[w]=l[l.length-1],l.pop(),b.destroy()}}function L(b){c.remove(b)}function q(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:N,releaseProgram:R,releaseShaderCache:L,programs:l,dispose:q}}function mM(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function gM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ld(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function hd(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,d,f,x,g,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=g,p.group=m),e++,p}function o(u,d,f,x,g,m){const p=a(u,d,f,x,g,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,x,g,m){const p=a(u,d,f,x,g,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||gM),i.length>1&&i.sort(d||ld),s.length>1&&s.sort(d||ld)}function h(){for(let u=e,d=n.length;u<d;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function xM(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new hd,n.set(i,[a])):s>=r.length?(a=new hd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function _M(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new we};break;case"SpotLight":t={position:new F,direction:new F,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function vM(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let MM=0;function bM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function yM(n,e){const t=new _M,i=vM(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new F);const r=new F,a=new ze,o=new ze;function c(h,u){let d=0,f=0,x=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let g=0,m=0,p=0,v=0,M=0,S=0,N=0,R=0,L=0,q=0,b=0;h.sort(bM);const w=u===!0?Math.PI:1;for(let D=0,K=h.length;D<K;D++){const I=h[D],z=I.color,H=I.intensity,Q=I.distance,y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=z.r*H*w,f+=z.g*H*w,x+=z.b*H*w;else if(I.isLightProbe){for(let C=0;C<9;C++)s.probe[C].addScaledVector(I.sh.coefficients[C],H);b++}else if(I.isDirectionalLight){const C=t.get(I);if(C.color.copy(I.color).multiplyScalar(I.intensity*w),I.castShadow){const W=I.shadow,Y=i.get(I);Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,s.directionalShadow[g]=Y,s.directionalShadowMap[g]=y,s.directionalShadowMatrix[g]=I.shadow.matrix,S++}s.directional[g]=C,g++}else if(I.isSpotLight){const C=t.get(I);C.position.setFromMatrixPosition(I.matrixWorld),C.color.copy(z).multiplyScalar(H*w),C.distance=Q,C.coneCos=Math.cos(I.angle),C.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),C.decay=I.decay,s.spot[p]=C;const W=I.shadow;if(I.map&&(s.spotLightMap[L]=I.map,L++,W.updateMatrices(I),I.castShadow&&q++),s.spotLightMatrix[p]=W.matrix,I.castShadow){const Y=i.get(I);Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,s.spotShadow[p]=Y,s.spotShadowMap[p]=y,R++}p++}else if(I.isRectAreaLight){const C=t.get(I);C.color.copy(z).multiplyScalar(H),C.halfWidth.set(I.width*.5,0,0),C.halfHeight.set(0,I.height*.5,0),s.rectArea[v]=C,v++}else if(I.isPointLight){const C=t.get(I);if(C.color.copy(I.color).multiplyScalar(I.intensity*w),C.distance=I.distance,C.decay=I.decay,I.castShadow){const W=I.shadow,Y=i.get(I);Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,Y.shadowCameraNear=W.camera.near,Y.shadowCameraFar=W.camera.far,s.pointShadow[m]=Y,s.pointShadowMap[m]=y,s.pointShadowMatrix[m]=I.shadow.matrix,N++}s.point[m]=C,m++}else if(I.isHemisphereLight){const C=t.get(I);C.skyColor.copy(I.color).multiplyScalar(H*w),C.groundColor.copy(I.groundColor).multiplyScalar(H*w),s.hemi[M]=C,M++}}v>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pe.LTC_FLOAT_1,s.rectAreaLTC2=pe.LTC_FLOAT_2):(s.rectAreaLTC1=pe.LTC_HALF_1,s.rectAreaLTC2=pe.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pe.LTC_FLOAT_1,s.rectAreaLTC2=pe.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=pe.LTC_HALF_1,s.rectAreaLTC2=pe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=x;const J=s.hash;(J.directionalLength!==g||J.pointLength!==m||J.spotLength!==p||J.rectAreaLength!==v||J.hemiLength!==M||J.numDirectionalShadows!==S||J.numPointShadows!==N||J.numSpotShadows!==R||J.numSpotMaps!==L||J.numLightProbes!==b)&&(s.directional.length=g,s.spot.length=p,s.rectArea.length=v,s.point.length=m,s.hemi.length=M,s.directionalShadow.length=S,s.directionalShadowMap.length=S,s.pointShadow.length=N,s.pointShadowMap.length=N,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=S,s.pointShadowMatrix.length=N,s.spotLightMatrix.length=R+L-q,s.spotLightMap.length=L,s.numSpotLightShadowsWithMaps=q,s.numLightProbes=b,J.directionalLength=g,J.pointLength=m,J.spotLength=p,J.rectAreaLength=v,J.hemiLength=M,J.numDirectionalShadows=S,J.numPointShadows=N,J.numSpotShadows=R,J.numSpotMaps=L,J.numLightProbes=b,s.version=MM++)}function l(h,u){let d=0,f=0,x=0,g=0,m=0;const p=u.matrixWorldInverse;for(let v=0,M=h.length;v<M;v++){const S=h[v];if(S.isDirectionalLight){const N=s.directional[d];N.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(p),d++}else if(S.isSpotLight){const N=s.spot[x];N.position.setFromMatrixPosition(S.matrixWorld),N.position.applyMatrix4(p),N.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(p),x++}else if(S.isRectAreaLight){const N=s.rectArea[g];N.position.setFromMatrixPosition(S.matrixWorld),N.position.applyMatrix4(p),o.identity(),a.copy(S.matrixWorld),a.premultiply(p),o.extractRotation(a),N.halfWidth.set(S.width*.5,0,0),N.halfHeight.set(0,S.height*.5,0),N.halfWidth.applyMatrix4(o),N.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const N=s.point[f];N.position.setFromMatrixPosition(S.matrixWorld),N.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){const N=s.hemi[m];N.direction.setFromMatrixPosition(S.matrixWorld),N.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:s}}function ud(n,e){const t=new yM(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(u){i.push(u)}function o(u){s.push(u)}function c(u){t.setup(i,u)}function l(u){t.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function SM(n,e){let t=new WeakMap;function i(r,a=0){const o=t.get(r);let c;return o===void 0?(c=new ud(n,e),t.set(r,[c])):a>=o.length?(c=new ud(n,e),o.push(c)):c=o[a],c}function s(){t=new WeakMap}return{get:i,dispose:s}}class EM extends Kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=o0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class TM extends Kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const wM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,AM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function RM(n,e,t){let i=new hh;const s=new ke,r=new ke,a=new _t,o=new EM({depthPacking:c0}),c=new TM,l={},h=t.maxTextureSize,u={[Hi]:wn,[wn]:Hi,[pn]:pn},d=new Gs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:wM,fragmentShader:AM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const x=new At;x.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new nt(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=of;let p=this.type;this.render=function(R,L,q){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const b=n.getRenderTarget(),w=n.getActiveCubeFace(),J=n.getActiveMipmapLevel(),D=n.state;D.setBlending(us),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const K=p!==Pi&&this.type===Pi,I=p===Pi&&this.type!==Pi;for(let z=0,H=R.length;z<H;z++){const Q=R[z],y=Q.shadow;if(y===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(y.autoUpdate===!1&&y.needsUpdate===!1)continue;s.copy(y.mapSize);const C=y.getFrameExtents();if(s.multiply(C),r.copy(y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/C.x),s.x=r.x*C.x,y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/C.y),s.y=r.y*C.y,y.mapSize.y=r.y)),y.map===null||K===!0||I===!0){const Y=this.type!==Pi?{minFilter:qt,magFilter:qt}:{};y.map!==null&&y.map.dispose(),y.map=new Hs(s.x,s.y,Y),y.map.texture.name=Q.name+".shadowMap",y.camera.updateProjectionMatrix()}n.setRenderTarget(y.map),n.clear();const W=y.getViewportCount();for(let Y=0;Y<W;Y++){const se=y.getViewport(Y);a.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),D.viewport(a),y.updateMatrices(Q,Y),i=y.getFrustum(),S(L,q,y.camera,Q,this.type)}y.isPointLightShadow!==!0&&this.type===Pi&&v(y,q),y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,w,J)};function v(R,L){const q=e.update(g);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Hs(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(L,null,q,d,g,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(L,null,q,f,g,null)}function M(R,L,q,b){let w=null;const J=q.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(J!==void 0)w=J;else if(w=q.isPointLight===!0?c:o,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const D=w.uuid,K=L.uuid;let I=l[D];I===void 0&&(I={},l[D]=I);let z=I[K];z===void 0&&(z=w.clone(),I[K]=z,L.addEventListener("dispose",N)),w=z}if(w.visible=L.visible,w.wireframe=L.wireframe,b===Pi?w.side=L.shadowSide!==null?L.shadowSide:L.side:w.side=L.shadowSide!==null?L.shadowSide:u[L.side],w.alphaMap=L.alphaMap,w.alphaTest=L.alphaTest,w.map=L.map,w.clipShadows=L.clipShadows,w.clippingPlanes=L.clippingPlanes,w.clipIntersection=L.clipIntersection,w.displacementMap=L.displacementMap,w.displacementScale=L.displacementScale,w.displacementBias=L.displacementBias,w.wireframeLinewidth=L.wireframeLinewidth,w.linewidth=L.linewidth,q.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const D=n.properties.get(w);D.light=q}return w}function S(R,L,q,b,w){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&w===Pi)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld);const K=e.update(R),I=R.material;if(Array.isArray(I)){const z=K.groups;for(let H=0,Q=z.length;H<Q;H++){const y=z[H],C=I[y.materialIndex];if(C&&C.visible){const W=M(R,C,b,w);R.onBeforeShadow(n,R,L,q,K,W,y),n.renderBufferDirect(q,null,K,W,R,y),R.onAfterShadow(n,R,L,q,K,W,y)}}}else if(I.visible){const z=M(R,I,b,w);R.onBeforeShadow(n,R,L,q,K,z,null),n.renderBufferDirect(q,null,K,z,R,null),R.onAfterShadow(n,R,L,q,K,z,null)}}const D=R.children;for(let K=0,I=D.length;K<I;K++)S(D[K],L,q,b,w)}function N(R){R.target.removeEventListener("dispose",N);for(const q in l){const b=l[q],w=R.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}function CM(n,e,t){const i=t.isWebGL2;function s(){let G=!1;const _e=new _t;let ve=null;const He=new _t(0,0,0,0);return{setMask:function(Ne){ve!==Ne&&!G&&(n.colorMask(Ne,Ne,Ne,Ne),ve=Ne)},setLocked:function(Ne){G=Ne},setClear:function(Ne,vt,Mt,Vt,gn){gn===!0&&(Ne*=Vt,vt*=Vt,Mt*=Vt),_e.set(Ne,vt,Mt,Vt),He.equals(_e)===!1&&(n.clearColor(Ne,vt,Mt,Vt),He.copy(_e))},reset:function(){G=!1,ve=null,He.set(-1,0,0,0)}}}function r(){let G=!1,_e=null,ve=null,He=null;return{setTest:function(Ne){Ne?Fe(n.DEPTH_TEST):Ce(n.DEPTH_TEST)},setMask:function(Ne){_e!==Ne&&!G&&(n.depthMask(Ne),_e=Ne)},setFunc:function(Ne){if(ve!==Ne){switch(Ne){case Im:n.depthFunc(n.NEVER);break;case Dm:n.depthFunc(n.ALWAYS);break;case Um:n.depthFunc(n.LESS);break;case Jo:n.depthFunc(n.LEQUAL);break;case Nm:n.depthFunc(n.EQUAL);break;case km:n.depthFunc(n.GEQUAL);break;case Fm:n.depthFunc(n.GREATER);break;case Om:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=Ne}},setLocked:function(Ne){G=Ne},setClear:function(Ne){He!==Ne&&(n.clearDepth(Ne),He=Ne)},reset:function(){G=!1,_e=null,ve=null,He=null}}}function a(){let G=!1,_e=null,ve=null,He=null,Ne=null,vt=null,Mt=null,Vt=null,gn=null;return{setTest:function(bt){G||(bt?Fe(n.STENCIL_TEST):Ce(n.STENCIL_TEST))},setMask:function(bt){_e!==bt&&!G&&(n.stencilMask(bt),_e=bt)},setFunc:function(bt,xn,ai){(ve!==bt||He!==xn||Ne!==ai)&&(n.stencilFunc(bt,xn,ai),ve=bt,He=xn,Ne=ai)},setOp:function(bt,xn,ai){(vt!==bt||Mt!==xn||Vt!==ai)&&(n.stencilOp(bt,xn,ai),vt=bt,Mt=xn,Vt=ai)},setLocked:function(bt){G=bt},setClear:function(bt){gn!==bt&&(n.clearStencil(bt),gn=bt)},reset:function(){G=!1,_e=null,ve=null,He=null,Ne=null,vt=null,Mt=null,Vt=null,gn=null}}}const o=new s,c=new r,l=new a,h=new WeakMap,u=new WeakMap;let d={},f={},x=new WeakMap,g=[],m=null,p=!1,v=null,M=null,S=null,N=null,R=null,L=null,q=null,b=new we(0,0,0),w=0,J=!1,D=null,K=null,I=null,z=null,H=null;const Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let y=!1,C=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(W)[1]),y=C>=1):W.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),y=C>=2);let Y=null,se={};const $=n.getParameter(n.SCISSOR_BOX),ae=n.getParameter(n.VIEWPORT),de=new _t().fromArray($),be=new _t().fromArray(ae);function ye(G,_e,ve,He){const Ne=new Uint8Array(4),vt=n.createTexture();n.bindTexture(G,vt),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Mt=0;Mt<ve;Mt++)i&&(G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY)?n.texImage3D(_e,0,n.RGBA,1,1,He,0,n.RGBA,n.UNSIGNED_BYTE,Ne):n.texImage2D(_e+Mt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ne);return vt}const Le={};Le[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Le[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Fe(n.DEPTH_TEST),c.setFunc(Jo),Be(!1),A(jh),Fe(n.CULL_FACE),ue(us);function Fe(G){d[G]!==!0&&(n.enable(G),d[G]=!0)}function Ce(G){d[G]!==!1&&(n.disable(G),d[G]=!1)}function me(G,_e){return f[G]!==_e?(n.bindFramebuffer(G,_e),f[G]=_e,i&&(G===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=_e),G===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=_e)),!0):!1}function Z(G,_e){let ve=g,He=!1;if(G)if(ve=x.get(_e),ve===void 0&&(ve=[],x.set(_e,ve)),G.isWebGLMultipleRenderTargets){const Ne=G.texture;if(ve.length!==Ne.length||ve[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,Mt=Ne.length;vt<Mt;vt++)ve[vt]=n.COLOR_ATTACHMENT0+vt;ve.length=Ne.length,He=!0}}else ve[0]!==n.COLOR_ATTACHMENT0&&(ve[0]=n.COLOR_ATTACHMENT0,He=!0);else ve[0]!==n.BACK&&(ve[0]=n.BACK,He=!0);He&&(t.isWebGL2?n.drawBuffers(ve):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ve))}function re(G){return m!==G?(n.useProgram(G),m=G,!0):!1}const Te={[Cs]:n.FUNC_ADD,[xm]:n.FUNC_SUBTRACT,[_m]:n.FUNC_REVERSE_SUBTRACT};if(i)Te[Zh]=n.MIN,Te[Jh]=n.MAX;else{const G=e.get("EXT_blend_minmax");G!==null&&(Te[Zh]=G.MIN_EXT,Te[Jh]=G.MAX_EXT)}const Ie={[vm]:n.ZERO,[Mm]:n.ONE,[bm]:n.SRC_COLOR,[Ll]:n.SRC_ALPHA,[Am]:n.SRC_ALPHA_SATURATE,[Tm]:n.DST_COLOR,[Sm]:n.DST_ALPHA,[ym]:n.ONE_MINUS_SRC_COLOR,[Pl]:n.ONE_MINUS_SRC_ALPHA,[wm]:n.ONE_MINUS_DST_COLOR,[Em]:n.ONE_MINUS_DST_ALPHA,[Rm]:n.CONSTANT_COLOR,[Cm]:n.ONE_MINUS_CONSTANT_COLOR,[Lm]:n.CONSTANT_ALPHA,[Pm]:n.ONE_MINUS_CONSTANT_ALPHA};function ue(G,_e,ve,He,Ne,vt,Mt,Vt,gn,bt){if(G===us){p===!0&&(Ce(n.BLEND),p=!1);return}if(p===!1&&(Fe(n.BLEND),p=!0),G!==gm){if(G!==v||bt!==J){if((M!==Cs||R!==Cs)&&(n.blendEquation(n.FUNC_ADD),M=Cs,R=Cs),bt)switch(G){case Ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zs:n.blendFunc(n.ONE,n.ONE);break;case Yh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zs:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Yh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}S=null,N=null,L=null,q=null,b.set(0,0,0),w=0,v=G,J=bt}return}Ne=Ne||_e,vt=vt||ve,Mt=Mt||He,(_e!==M||Ne!==R)&&(n.blendEquationSeparate(Te[_e],Te[Ne]),M=_e,R=Ne),(ve!==S||He!==N||vt!==L||Mt!==q)&&(n.blendFuncSeparate(Ie[ve],Ie[He],Ie[vt],Ie[Mt]),S=ve,N=He,L=vt,q=Mt),(Vt.equals(b)===!1||gn!==w)&&(n.blendColor(Vt.r,Vt.g,Vt.b,gn),b.copy(Vt),w=gn),v=G,J=!1}function ft(G,_e){G.side===pn?Ce(n.CULL_FACE):Fe(n.CULL_FACE);let ve=G.side===wn;_e&&(ve=!ve),Be(ve),G.blending===Ir&&G.transparent===!1?ue(us):ue(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),c.setFunc(G.depthFunc),c.setTest(G.depthTest),c.setMask(G.depthWrite),o.setMask(G.colorWrite);const He=G.stencilWrite;l.setTest(He),He&&(l.setMask(G.stencilWriteMask),l.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),l.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ee(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Fe(n.SAMPLE_ALPHA_TO_COVERAGE):Ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function Be(G){D!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),D=G)}function A(G){G!==fm?(Fe(n.CULL_FACE),G!==K&&(G===jh?n.cullFace(n.BACK):G===pm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ce(n.CULL_FACE),K=G}function E(G){G!==I&&(y&&n.lineWidth(G),I=G)}function ee(G,_e,ve){G?(Fe(n.POLYGON_OFFSET_FILL),(z!==_e||H!==ve)&&(n.polygonOffset(_e,ve),z=_e,H=ve)):Ce(n.POLYGON_OFFSET_FILL)}function U(G){G?Fe(n.SCISSOR_TEST):Ce(n.SCISSOR_TEST)}function B(G){G===void 0&&(G=n.TEXTURE0+Q-1),Y!==G&&(n.activeTexture(G),Y=G)}function O(G,_e,ve){ve===void 0&&(Y===null?ve=n.TEXTURE0+Q-1:ve=Y);let He=se[ve];He===void 0&&(He={type:void 0,texture:void 0},se[ve]=He),(He.type!==G||He.texture!==_e)&&(Y!==ve&&(n.activeTexture(ve),Y=ve),n.bindTexture(G,_e||Le[G]),He.type=G,He.texture=_e)}function V(){const G=se[Y];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function X(){try{n.compressedTexImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ce(){try{n.compressedTexImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xe(){try{n.texSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ee(){try{n.texSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function oe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ot(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ke(){try{n.texStorage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ge(){try{n.texStorage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function De(){try{n.texImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Se(){try{n.texImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function je(G){de.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),de.copy(G))}function ut(G){be.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),be.copy(G))}function Rt(G,_e){let ve=u.get(_e);ve===void 0&&(ve=new WeakMap,u.set(_e,ve));let He=ve.get(G);He===void 0&&(He=n.getUniformBlockIndex(_e,G.name),ve.set(G,He))}function Qe(G,_e){const He=u.get(_e).get(G);h.get(_e)!==He&&(n.uniformBlockBinding(_e,He,G.__bindingPointIndex),h.set(_e,He))}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},Y=null,se={},f={},x=new WeakMap,g=[],m=null,p=!1,v=null,M=null,S=null,N=null,R=null,L=null,q=null,b=new we(0,0,0),w=0,J=!1,D=null,K=null,I=null,z=null,H=null,de.set(0,0,n.canvas.width,n.canvas.height),be.set(0,0,n.canvas.width,n.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:Fe,disable:Ce,bindFramebuffer:me,drawBuffers:Z,useProgram:re,setBlending:ue,setMaterial:ft,setFlipSided:Be,setCullFace:A,setLineWidth:E,setPolygonOffset:ee,setScissorTest:U,activeTexture:B,bindTexture:O,unbindTexture:V,compressedTexImage2D:X,compressedTexImage3D:ce,texImage2D:De,texImage3D:Se,updateUBOMapping:Rt,uniformBlockBinding:Qe,texStorage2D:Ke,texStorage3D:Ge,texSubImage2D:xe,texSubImage3D:Ee,compressedTexSubImage2D:oe,compressedTexSubImage3D:ot,scissor:je,viewport:ut,reset:fe}}function LM(n,e,t,i,s,r,a){const o=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,E){return f?new OffscreenCanvas(A,E):Ia("canvas")}function g(A,E,ee,U){let B=1;if((A.width>U||A.height>U)&&(B=U/Math.max(A.width,A.height)),B<1||E===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){const O=E?rc:Math.floor,V=O(B*A.width),X=O(B*A.height);u===void 0&&(u=x(V,X));const ce=ee?x(V,X):u;return ce.width=V,ce.height=X,ce.getContext("2d").drawImage(A,0,0,V,X),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+V+"x"+X+")."),ce}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function m(A){return Ol(A.width)&&Ol(A.height)}function p(A){return o?!1:A.wrapS!==Wn||A.wrapT!==Wn||A.minFilter!==qt&&A.minFilter!==En}function v(A,E){return A.generateMipmaps&&E&&A.minFilter!==qt&&A.minFilter!==En}function M(A){n.generateMipmap(A)}function S(A,E,ee,U,B=!1){if(o===!1)return E;if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let O=E;if(E===n.RED&&(ee===n.FLOAT&&(O=n.R32F),ee===n.HALF_FLOAT&&(O=n.R16F),ee===n.UNSIGNED_BYTE&&(O=n.R8)),E===n.RED_INTEGER&&(ee===n.UNSIGNED_BYTE&&(O=n.R8UI),ee===n.UNSIGNED_SHORT&&(O=n.R16UI),ee===n.UNSIGNED_INT&&(O=n.R32UI),ee===n.BYTE&&(O=n.R8I),ee===n.SHORT&&(O=n.R16I),ee===n.INT&&(O=n.R32I)),E===n.RG&&(ee===n.FLOAT&&(O=n.RG32F),ee===n.HALF_FLOAT&&(O=n.RG16F),ee===n.UNSIGNED_BYTE&&(O=n.RG8)),E===n.RGBA){const V=B?tc:ht.getTransfer(U);ee===n.FLOAT&&(O=n.RGBA32F),ee===n.HALF_FLOAT&&(O=n.RGBA16F),ee===n.UNSIGNED_BYTE&&(O=V===Et?n.SRGB8_ALPHA8:n.RGBA8),ee===n.UNSIGNED_SHORT_4_4_4_4&&(O=n.RGBA4),ee===n.UNSIGNED_SHORT_5_5_5_1&&(O=n.RGB5_A1)}return(O===n.R16F||O===n.R32F||O===n.RG16F||O===n.RG32F||O===n.RGBA16F||O===n.RGBA32F)&&e.get("EXT_color_buffer_float"),O}function N(A,E,ee){return v(A,ee)===!0||A.isFramebufferTexture&&A.minFilter!==qt&&A.minFilter!==En?Math.log2(Math.max(E.width,E.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?E.mipmaps.length:1}function R(A){return A===qt||A===Ul||A===$o?n.NEAREST:n.LINEAR}function L(A){const E=A.target;E.removeEventListener("dispose",L),b(E),E.isVideoTexture&&h.delete(E)}function q(A){const E=A.target;E.removeEventListener("dispose",q),J(E)}function b(A){const E=i.get(A);if(E.__webglInit===void 0)return;const ee=A.source,U=d.get(ee);if(U){const B=U[E.__cacheKey];B.usedTimes--,B.usedTimes===0&&w(A),Object.keys(U).length===0&&d.delete(ee)}i.remove(A)}function w(A){const E=i.get(A);n.deleteTexture(E.__webglTexture);const ee=A.source,U=d.get(ee);delete U[E.__cacheKey],a.memory.textures--}function J(A){const E=A.texture,ee=i.get(A),U=i.get(E);if(U.__webglTexture!==void 0&&(n.deleteTexture(U.__webglTexture),a.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(ee.__webglFramebuffer[B]))for(let O=0;O<ee.__webglFramebuffer[B].length;O++)n.deleteFramebuffer(ee.__webglFramebuffer[B][O]);else n.deleteFramebuffer(ee.__webglFramebuffer[B]);ee.__webglDepthbuffer&&n.deleteRenderbuffer(ee.__webglDepthbuffer[B])}else{if(Array.isArray(ee.__webglFramebuffer))for(let B=0;B<ee.__webglFramebuffer.length;B++)n.deleteFramebuffer(ee.__webglFramebuffer[B]);else n.deleteFramebuffer(ee.__webglFramebuffer);if(ee.__webglDepthbuffer&&n.deleteRenderbuffer(ee.__webglDepthbuffer),ee.__webglMultisampledFramebuffer&&n.deleteFramebuffer(ee.__webglMultisampledFramebuffer),ee.__webglColorRenderbuffer)for(let B=0;B<ee.__webglColorRenderbuffer.length;B++)ee.__webglColorRenderbuffer[B]&&n.deleteRenderbuffer(ee.__webglColorRenderbuffer[B]);ee.__webglDepthRenderbuffer&&n.deleteRenderbuffer(ee.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let B=0,O=E.length;B<O;B++){const V=i.get(E[B]);V.__webglTexture&&(n.deleteTexture(V.__webglTexture),a.memory.textures--),i.remove(E[B])}i.remove(E),i.remove(A)}let D=0;function K(){D=0}function I(){const A=D;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function z(A){const E=[];return E.push(A.wrapS),E.push(A.wrapT),E.push(A.wrapR||0),E.push(A.magFilter),E.push(A.minFilter),E.push(A.anisotropy),E.push(A.internalFormat),E.push(A.format),E.push(A.type),E.push(A.generateMipmaps),E.push(A.premultiplyAlpha),E.push(A.flipY),E.push(A.unpackAlignment),E.push(A.colorSpace),E.join()}function H(A,E){const ee=i.get(A);if(A.isVideoTexture&&ft(A),A.isRenderTargetTexture===!1&&A.version>0&&ee.__version!==A.version){const U=A.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(ee,A,E);return}}t.bindTexture(n.TEXTURE_2D,ee.__webglTexture,n.TEXTURE0+E)}function Q(A,E){const ee=i.get(A);if(A.version>0&&ee.__version!==A.version){de(ee,A,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,ee.__webglTexture,n.TEXTURE0+E)}function y(A,E){const ee=i.get(A);if(A.version>0&&ee.__version!==A.version){de(ee,A,E);return}t.bindTexture(n.TEXTURE_3D,ee.__webglTexture,n.TEXTURE0+E)}function C(A,E){const ee=i.get(A);if(A.version>0&&ee.__version!==A.version){be(ee,A,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture,n.TEXTURE0+E)}const W={[xs]:n.REPEAT,[Wn]:n.CLAMP_TO_EDGE,[Qo]:n.MIRRORED_REPEAT},Y={[qt]:n.NEAREST,[Ul]:n.NEAREST_MIPMAP_NEAREST,[$o]:n.NEAREST_MIPMAP_LINEAR,[En]:n.LINEAR,[lf]:n.LINEAR_MIPMAP_NEAREST,[Bs]:n.LINEAR_MIPMAP_LINEAR},se={[h0]:n.NEVER,[g0]:n.ALWAYS,[u0]:n.LESS,[vf]:n.LEQUAL,[d0]:n.EQUAL,[m0]:n.GEQUAL,[f0]:n.GREATER,[p0]:n.NOTEQUAL};function $(A,E,ee){if(ee?(n.texParameteri(A,n.TEXTURE_WRAP_S,W[E.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,W[E.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,W[E.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Y[E.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Y[E.minFilter])):(n.texParameteri(A,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(A,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(E.wrapS!==Wn||E.wrapT!==Wn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(A,n.TEXTURE_MAG_FILTER,R(E.magFilter)),n.texParameteri(A,n.TEXTURE_MIN_FILTER,R(E.minFilter)),E.minFilter!==qt&&E.minFilter!==En&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,se[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===qt||E.minFilter!==$o&&E.minFilter!==Bs||E.type===Ui&&e.has("OES_texture_float_linear")===!1||o===!1&&E.type===La&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||i.get(E).__currentAnisotropy)&&(n.texParameterf(A,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy)}}function ae(A,E){let ee=!1;A.__webglInit===void 0&&(A.__webglInit=!0,E.addEventListener("dispose",L));const U=E.source;let B=d.get(U);B===void 0&&(B={},d.set(U,B));const O=z(E);if(O!==A.__cacheKey){B[O]===void 0&&(B[O]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,ee=!0),B[O].usedTimes++;const V=B[A.__cacheKey];V!==void 0&&(B[A.__cacheKey].usedTimes--,V.usedTimes===0&&w(E)),A.__cacheKey=O,A.__webglTexture=B[O].texture}return ee}function de(A,E,ee){let U=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(U=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(U=n.TEXTURE_3D);const B=ae(A,E),O=E.source;t.bindTexture(U,A.__webglTexture,n.TEXTURE0+ee);const V=i.get(O);if(O.version!==V.__version||B===!0){t.activeTexture(n.TEXTURE0+ee);const X=ht.getPrimaries(ht.workingColorSpace),ce=E.colorSpace===$n?null:ht.getPrimaries(E.colorSpace),xe=E.colorSpace===$n||X===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);const Ee=p(E)&&m(E.image)===!1;let oe=g(E.image,Ee,!1,s.maxTextureSize);oe=Be(E,oe);const ot=m(oe)||o,Ke=r.convert(E.format,E.colorSpace);let Ge=r.convert(E.type),De=S(E.internalFormat,Ke,Ge,E.colorSpace,E.isVideoTexture);$(U,E,ot);let Se;const je=E.mipmaps,ut=o&&E.isVideoTexture!==!0&&De!==gf,Rt=V.__version===void 0||B===!0,Qe=N(E,oe,ot);if(E.isDepthTexture)De=n.DEPTH_COMPONENT,o?E.type===Ui?De=n.DEPTH_COMPONENT32F:E.type===as?De=n.DEPTH_COMPONENT24:E.type===Us?De=n.DEPTH24_STENCIL8:De=n.DEPTH_COMPONENT16:E.type===Ui&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===Ns&&De===n.DEPTH_COMPONENT&&E.type!==sh&&E.type!==as&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=as,Ge=r.convert(E.type)),E.format===Hr&&De===n.DEPTH_COMPONENT&&(De=n.DEPTH_STENCIL,E.type!==Us&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=Us,Ge=r.convert(E.type))),Rt&&(ut?t.texStorage2D(n.TEXTURE_2D,1,De,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,De,oe.width,oe.height,0,Ke,Ge,null));else if(E.isDataTexture)if(je.length>0&&ot){ut&&Rt&&t.texStorage2D(n.TEXTURE_2D,Qe,De,je[0].width,je[0].height);for(let fe=0,G=je.length;fe<G;fe++)Se=je[fe],ut?t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Se.width,Se.height,Ke,Ge,Se.data):t.texImage2D(n.TEXTURE_2D,fe,De,Se.width,Se.height,0,Ke,Ge,Se.data);E.generateMipmaps=!1}else ut?(Rt&&t.texStorage2D(n.TEXTURE_2D,Qe,De,oe.width,oe.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe.width,oe.height,Ke,Ge,oe.data)):t.texImage2D(n.TEXTURE_2D,0,De,oe.width,oe.height,0,Ke,Ge,oe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ut&&Rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,De,je[0].width,je[0].height,oe.depth);for(let fe=0,G=je.length;fe<G;fe++)Se=je[fe],E.format!==Xn?Ke!==null?ut?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Se.width,Se.height,oe.depth,Ke,Se.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,De,Se.width,Se.height,oe.depth,0,Se.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Se.width,Se.height,oe.depth,Ke,Ge,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,De,Se.width,Se.height,oe.depth,0,Ke,Ge,Se.data)}else{ut&&Rt&&t.texStorage2D(n.TEXTURE_2D,Qe,De,je[0].width,je[0].height);for(let fe=0,G=je.length;fe<G;fe++)Se=je[fe],E.format!==Xn?Ke!==null?ut?t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,Se.width,Se.height,Ke,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,De,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Se.width,Se.height,Ke,Ge,Se.data):t.texImage2D(n.TEXTURE_2D,fe,De,Se.width,Se.height,0,Ke,Ge,Se.data)}else if(E.isDataArrayTexture)ut?(Rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,De,oe.width,oe.height,oe.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Ke,Ge,oe.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,De,oe.width,oe.height,oe.depth,0,Ke,Ge,oe.data);else if(E.isData3DTexture)ut?(Rt&&t.texStorage3D(n.TEXTURE_3D,Qe,De,oe.width,oe.height,oe.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Ke,Ge,oe.data)):t.texImage3D(n.TEXTURE_3D,0,De,oe.width,oe.height,oe.depth,0,Ke,Ge,oe.data);else if(E.isFramebufferTexture){if(Rt)if(ut)t.texStorage2D(n.TEXTURE_2D,Qe,De,oe.width,oe.height);else{let fe=oe.width,G=oe.height;for(let _e=0;_e<Qe;_e++)t.texImage2D(n.TEXTURE_2D,_e,De,fe,G,0,Ke,Ge,null),fe>>=1,G>>=1}}else if(je.length>0&&ot){ut&&Rt&&t.texStorage2D(n.TEXTURE_2D,Qe,De,je[0].width,je[0].height);for(let fe=0,G=je.length;fe<G;fe++)Se=je[fe],ut?t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Ke,Ge,Se):t.texImage2D(n.TEXTURE_2D,fe,De,Ke,Ge,Se);E.generateMipmaps=!1}else ut?(Rt&&t.texStorage2D(n.TEXTURE_2D,Qe,De,oe.width,oe.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ke,Ge,oe)):t.texImage2D(n.TEXTURE_2D,0,De,Ke,Ge,oe);v(E,ot)&&M(U),V.__version=O.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function be(A,E,ee){if(E.image.length!==6)return;const U=ae(A,E),B=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+ee);const O=i.get(B);if(B.version!==O.__version||U===!0){t.activeTexture(n.TEXTURE0+ee);const V=ht.getPrimaries(ht.workingColorSpace),X=E.colorSpace===$n?null:ht.getPrimaries(E.colorSpace),ce=E.colorSpace===$n||V===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);const xe=E.isCompressedTexture||E.image[0].isCompressedTexture,Ee=E.image[0]&&E.image[0].isDataTexture,oe=[];for(let fe=0;fe<6;fe++)!xe&&!Ee?oe[fe]=g(E.image[fe],!1,!0,s.maxCubemapSize):oe[fe]=Ee?E.image[fe].image:E.image[fe],oe[fe]=Be(E,oe[fe]);const ot=oe[0],Ke=m(ot)||o,Ge=r.convert(E.format,E.colorSpace),De=r.convert(E.type),Se=S(E.internalFormat,Ge,De,E.colorSpace),je=o&&E.isVideoTexture!==!0,ut=O.__version===void 0||U===!0;let Rt=N(E,ot,Ke);$(n.TEXTURE_CUBE_MAP,E,Ke);let Qe;if(xe){je&&ut&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,Se,ot.width,ot.height);for(let fe=0;fe<6;fe++){Qe=oe[fe].mipmaps;for(let G=0;G<Qe.length;G++){const _e=Qe[G];E.format!==Xn?Ge!==null?je?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G,0,0,_e.width,_e.height,Ge,_e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G,Se,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G,0,0,_e.width,_e.height,Ge,De,_e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G,Se,_e.width,_e.height,0,Ge,De,_e.data)}}}else{Qe=E.mipmaps,je&&ut&&(Qe.length>0&&Rt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,Se,oe[0].width,oe[0].height));for(let fe=0;fe<6;fe++)if(Ee){je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,oe[fe].width,oe[fe].height,Ge,De,oe[fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Se,oe[fe].width,oe[fe].height,0,Ge,De,oe[fe].data);for(let G=0;G<Qe.length;G++){const ve=Qe[G].image[fe].image;je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G+1,0,0,ve.width,ve.height,Ge,De,ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G+1,Se,ve.width,ve.height,0,Ge,De,ve.data)}}else{je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ge,De,oe[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Se,Ge,De,oe[fe]);for(let G=0;G<Qe.length;G++){const _e=Qe[G];je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G+1,0,0,Ge,De,_e.image[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G+1,Se,Ge,De,_e.image[fe])}}}v(E,Ke)&&M(n.TEXTURE_CUBE_MAP),O.__version=B.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function ye(A,E,ee,U,B,O){const V=r.convert(ee.format,ee.colorSpace),X=r.convert(ee.type),ce=S(ee.internalFormat,V,X,ee.colorSpace);if(!i.get(E).__hasExternalTextures){const Ee=Math.max(1,E.width>>O),oe=Math.max(1,E.height>>O);B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?t.texImage3D(B,O,ce,Ee,oe,E.depth,0,V,X,null):t.texImage2D(B,O,ce,Ee,oe,0,V,X,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),ue(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,U,B,i.get(ee).__webglTexture,0,Ie(E)):(B===n.TEXTURE_2D||B>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,U,B,i.get(ee).__webglTexture,O),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Le(A,E,ee){if(n.bindRenderbuffer(n.RENDERBUFFER,A),E.depthBuffer&&!E.stencilBuffer){let U=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(ee||ue(E)){const B=E.depthTexture;B&&B.isDepthTexture&&(B.type===Ui?U=n.DEPTH_COMPONENT32F:B.type===as&&(U=n.DEPTH_COMPONENT24));const O=Ie(E);ue(E)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,O,U,E.width,E.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,O,U,E.width,E.height)}else n.renderbufferStorage(n.RENDERBUFFER,U,E.width,E.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,A)}else if(E.depthBuffer&&E.stencilBuffer){const U=Ie(E);ee&&ue(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,U,n.DEPTH24_STENCIL8,E.width,E.height):ue(E)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,U,n.DEPTH24_STENCIL8,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,A)}else{const U=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let B=0;B<U.length;B++){const O=U[B],V=r.convert(O.format,O.colorSpace),X=r.convert(O.type),ce=S(O.internalFormat,V,X,O.colorSpace),xe=Ie(E);ee&&ue(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,ce,E.width,E.height):ue(E)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe,ce,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ce,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Fe(A,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),H(E.depthTexture,0);const U=i.get(E.depthTexture).__webglTexture,B=Ie(E);if(E.depthTexture.format===Ns)ue(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,U,0,B):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,U,0);else if(E.depthTexture.format===Hr)ue(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,U,0,B):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,U,0);else throw new Error("Unknown depthTexture format")}function Ce(A){const E=i.get(A),ee=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!E.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");Fe(E.__webglFramebuffer,A)}else if(ee){E.__webglDepthbuffer=[];for(let U=0;U<6;U++)t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[U]),E.__webglDepthbuffer[U]=n.createRenderbuffer(),Le(E.__webglDepthbuffer[U],A,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=n.createRenderbuffer(),Le(E.__webglDepthbuffer,A,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(A,E,ee){const U=i.get(A);E!==void 0&&ye(U.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ee!==void 0&&Ce(A)}function Z(A){const E=A.texture,ee=i.get(A),U=i.get(E);A.addEventListener("dispose",q),A.isWebGLMultipleRenderTargets!==!0&&(U.__webglTexture===void 0&&(U.__webglTexture=n.createTexture()),U.__version=E.version,a.memory.textures++);const B=A.isWebGLCubeRenderTarget===!0,O=A.isWebGLMultipleRenderTargets===!0,V=m(A)||o;if(B){ee.__webglFramebuffer=[];for(let X=0;X<6;X++)if(o&&E.mipmaps&&E.mipmaps.length>0){ee.__webglFramebuffer[X]=[];for(let ce=0;ce<E.mipmaps.length;ce++)ee.__webglFramebuffer[X][ce]=n.createFramebuffer()}else ee.__webglFramebuffer[X]=n.createFramebuffer()}else{if(o&&E.mipmaps&&E.mipmaps.length>0){ee.__webglFramebuffer=[];for(let X=0;X<E.mipmaps.length;X++)ee.__webglFramebuffer[X]=n.createFramebuffer()}else ee.__webglFramebuffer=n.createFramebuffer();if(O)if(s.drawBuffers){const X=A.texture;for(let ce=0,xe=X.length;ce<xe;ce++){const Ee=i.get(X[ce]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&A.samples>0&&ue(A)===!1){const X=O?E:[E];ee.__webglMultisampledFramebuffer=n.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let ce=0;ce<X.length;ce++){const xe=X[ce];ee.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ee.__webglColorRenderbuffer[ce]);const Ee=r.convert(xe.format,xe.colorSpace),oe=r.convert(xe.type),ot=S(xe.internalFormat,Ee,oe,xe.colorSpace,A.isXRRenderTarget===!0),Ke=Ie(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke,ot,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,ee.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(ee.__webglDepthRenderbuffer=n.createRenderbuffer(),Le(ee.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(B){t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture),$(n.TEXTURE_CUBE_MAP,E,V);for(let X=0;X<6;X++)if(o&&E.mipmaps&&E.mipmaps.length>0)for(let ce=0;ce<E.mipmaps.length;ce++)ye(ee.__webglFramebuffer[X][ce],A,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ce);else ye(ee.__webglFramebuffer[X],A,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);v(E,V)&&M(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(O){const X=A.texture;for(let ce=0,xe=X.length;ce<xe;ce++){const Ee=X[ce],oe=i.get(Ee);t.bindTexture(n.TEXTURE_2D,oe.__webglTexture),$(n.TEXTURE_2D,Ee,V),ye(ee.__webglFramebuffer,A,Ee,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,0),v(Ee,V)&&M(n.TEXTURE_2D)}t.unbindTexture()}else{let X=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(o?X=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(X,U.__webglTexture),$(X,E,V),o&&E.mipmaps&&E.mipmaps.length>0)for(let ce=0;ce<E.mipmaps.length;ce++)ye(ee.__webglFramebuffer[ce],A,E,n.COLOR_ATTACHMENT0,X,ce);else ye(ee.__webglFramebuffer,A,E,n.COLOR_ATTACHMENT0,X,0);v(E,V)&&M(X),t.unbindTexture()}A.depthBuffer&&Ce(A)}function re(A){const E=m(A)||o,ee=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let U=0,B=ee.length;U<B;U++){const O=ee[U];if(v(O,E)){const V=A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,X=i.get(O).__webglTexture;t.bindTexture(V,X),M(V),t.unbindTexture()}}}function Te(A){if(o&&A.samples>0&&ue(A)===!1){const E=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],ee=A.width,U=A.height;let B=n.COLOR_BUFFER_BIT;const O=[],V=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=i.get(A),ce=A.isWebGLMultipleRenderTargets===!0;if(ce)for(let xe=0;xe<E.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,X.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,X.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,X.__webglFramebuffer);for(let xe=0;xe<E.length;xe++){O.push(n.COLOR_ATTACHMENT0+xe),A.depthBuffer&&O.push(V);const Ee=X.__ignoreDepthValues!==void 0?X.__ignoreDepthValues:!1;if(Ee===!1&&(A.depthBuffer&&(B|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&(B|=n.STENCIL_BUFFER_BIT)),ce&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,X.__webglColorRenderbuffer[xe]),Ee===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[V]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[V])),ce){const oe=i.get(E[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,ee,U,0,0,ee,U,B,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,O)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let xe=0;xe<E.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,X.__webglColorRenderbuffer[xe]);const Ee=i.get(E[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,X.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,Ee,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,X.__webglMultisampledFramebuffer)}}function Ie(A){return Math.min(s.maxSamples,A.samples)}function ue(A){const E=i.get(A);return o&&A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ft(A){const E=a.render.frame;h.get(A)!==E&&(h.set(A,E),A.update())}function Be(A,E){const ee=A.colorSpace,U=A.format,B=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===Fl||ee!==Yt&&ee!==$n&&(ht.getTransfer(ee)===Et?o===!1?e.has("EXT_sRGB")===!0&&U===Xn?(A.format=Fl,A.minFilter=En,A.generateMipmaps=!1):E=bf.sRGBToLinear(E):(U!==Xn||B!==fs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),E}this.allocateTextureUnit=I,this.resetTextureUnits=K,this.setTexture2D=H,this.setTexture2DArray=Q,this.setTexture3D=y,this.setTextureCube=C,this.rebindTextures=me,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=ue}function PM(n,e,t){const i=t.isWebGL2;function s(r,a=$n){let o;const c=ht.getTransfer(a);if(r===fs)return n.UNSIGNED_BYTE;if(r===uf)return n.UNSIGNED_SHORT_4_4_4_4;if(r===df)return n.UNSIGNED_SHORT_5_5_5_1;if(r===jm)return n.BYTE;if(r===Ym)return n.SHORT;if(r===sh)return n.UNSIGNED_SHORT;if(r===hf)return n.INT;if(r===as)return n.UNSIGNED_INT;if(r===Ui)return n.FLOAT;if(r===La)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Km)return n.ALPHA;if(r===Xn)return n.RGBA;if(r===Zm)return n.LUMINANCE;if(r===Jm)return n.LUMINANCE_ALPHA;if(r===Ns)return n.DEPTH_COMPONENT;if(r===Hr)return n.DEPTH_STENCIL;if(r===Fl)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Qm)return n.RED;if(r===ff)return n.RED_INTEGER;if(r===e0)return n.RG;if(r===pf)return n.RG_INTEGER;if(r===mf)return n.RGBA_INTEGER;if(r===Bc||r===Hc||r===Gc||r===Vc)if(c===Et)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Bc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Hc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Gc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Vc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Bc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Hc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Gc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Vc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===eu||r===tu||r===nu||r===iu)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===eu)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===tu)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===nu)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===iu)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===gf)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===su||r===ru)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===su)return c===Et?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===ru)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===au||r===ou||r===cu||r===lu||r===hu||r===uu||r===du||r===fu||r===pu||r===mu||r===gu||r===xu||r===_u||r===vu)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===au)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ou)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===cu)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===lu)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===hu)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===uu)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===du)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===fu)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===pu)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===mu)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===gu)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===xu)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===_u)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===vu)return c===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Wc||r===Mu||r===bu)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Wc)return c===Et?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Mu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===bu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===t0||r===yu||r===Su||r===Eu)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Wc)return o.COMPRESSED_RED_RGTC1_EXT;if(r===yu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Su)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Eu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Us?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}class IM extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Un extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const DM={type:"move"};class pl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,i),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;l.inputState.pinching&&d>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(DM)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Un;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class UM extends js{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,x=null;const g=t.getContextAttributes();let m=null,p=null;const v=[],M=[],S=new ke;let N=null;const R=new yn;R.layers.enable(1),R.viewport=new _t;const L=new yn;L.layers.enable(2),L.viewport=new _t;const q=[R,L],b=new IM;b.layers.enable(1),b.layers.enable(2);let w=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ae=v[$];return ae===void 0&&(ae=new pl,v[$]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function($){let ae=v[$];return ae===void 0&&(ae=new pl,v[$]=ae),ae.getGripSpace()},this.getHand=function($){let ae=v[$];return ae===void 0&&(ae=new pl,v[$]=ae),ae.getHandSpace()};function D($){const ae=M.indexOf($.inputSource);if(ae===-1)return;const de=v[ae];de!==void 0&&(de.update($.inputSource,$.frame,l||a),de.dispatchEvent({type:$.type,data:$.inputSource}))}function K(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",I);for(let $=0;$<v.length;$++){const ae=M[$];ae!==null&&(M[$]=null,v[$].disconnect(ae))}w=null,J=null,e.setRenderTarget(m),f=null,d=null,u=null,s=null,p=null,se.stop(),i.isPresenting=!1,e.setPixelRatio(N),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",K),s.addEventListener("inputsourceschange",I),g.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(S),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const ae={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new Hs(f.framebufferWidth,f.framebufferHeight,{format:Xn,type:fs,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ae=null,de=null,be=null;g.depth&&(be=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=g.stencil?Hr:Ns,de=g.stencil?Us:as);const ye={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(ye),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),p=new Hs(d.textureWidth,d.textureHeight,{format:Xn,type:fs,depthTexture:new Pf(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0});const Le=e.properties.get(p);Le.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function I($){for(let ae=0;ae<$.removed.length;ae++){const de=$.removed[ae],be=M.indexOf(de);be>=0&&(M[be]=null,v[be].disconnect(de))}for(let ae=0;ae<$.added.length;ae++){const de=$.added[ae];let be=M.indexOf(de);if(be===-1){for(let Le=0;Le<v.length;Le++)if(Le>=M.length){M.push(de),be=Le;break}else if(M[Le]===null){M[Le]=de,be=Le;break}if(be===-1)break}const ye=v[be];ye&&ye.connect(de)}}const z=new F,H=new F;function Q($,ae,de){z.setFromMatrixPosition(ae.matrixWorld),H.setFromMatrixPosition(de.matrixWorld);const be=z.distanceTo(H),ye=ae.projectionMatrix.elements,Le=de.projectionMatrix.elements,Fe=ye[14]/(ye[10]-1),Ce=ye[14]/(ye[10]+1),me=(ye[9]+1)/ye[5],Z=(ye[9]-1)/ye[5],re=(ye[8]-1)/ye[0],Te=(Le[8]+1)/Le[0],Ie=Fe*re,ue=Fe*Te,ft=be/(-re+Te),Be=ft*-re;ae.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Be),$.translateZ(ft),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert();const A=Fe+ft,E=Ce+ft,ee=Ie-Be,U=ue+(be-Be),B=me*Ce/E*A,O=Z*Ce/E*A;$.projectionMatrix.makePerspective(ee,U,B,O,A,E),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}function y($,ae){ae===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ae.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;b.near=L.near=R.near=$.near,b.far=L.far=R.far=$.far,(w!==b.near||J!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),w=b.near,J=b.far);const ae=$.parent,de=b.cameras;y(b,ae);for(let be=0;be<de.length;be++)y(de[be],ae);de.length===2?Q(b,R,L):b.projectionMatrix.copy(R.projectionMatrix),C($,b,ae)};function C($,ae,de){de===null?$.matrix.copy(ae.matrixWorld):($.matrix.copy(de.matrixWorld),$.matrix.invert(),$.matrix.multiply(ae.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ae.projectionMatrix),$.projectionMatrixInverse.copy(ae.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Vr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)};let W=null;function Y($,ae){if(h=ae.getViewerPose(l||a),x=ae,h!==null){const de=h.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let be=!1;de.length!==b.cameras.length&&(b.cameras.length=0,be=!0);for(let ye=0;ye<de.length;ye++){const Le=de[ye];let Fe=null;if(f!==null)Fe=f.getViewport(Le);else{const me=u.getViewSubImage(d,Le);Fe=me.viewport,ye===0&&(e.setRenderTargetTextures(p,me.colorTexture,d.ignoreDepthValues?void 0:me.depthStencilTexture),e.setRenderTarget(p))}let Ce=q[ye];Ce===void 0&&(Ce=new yn,Ce.layers.enable(ye),Ce.viewport=new _t,q[ye]=Ce),Ce.matrix.fromArray(Le.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Le.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),ye===0&&(b.matrix.copy(Ce.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),be===!0&&b.cameras.push(Ce)}}for(let de=0;de<v.length;de++){const be=M[de],ye=v[de];be!==null&&ye!==void 0&&ye.update(be,ae,l||a)}W&&W($,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),x=null}const se=new Lf;se.setAnimationLoop(Y),this.setAnimationLoop=function($){W=$},this.dispose=function(){}}}function NM(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Af(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,M,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,v,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===wn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===wn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=e.get(p).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;const M=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*M,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wn&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function kM(n,e,t,i){let s={},r={},a=[];const o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(v,M){const S=M.program;i.uniformBlockBinding(v,S)}function l(v,M){let S=s[v.id];S===void 0&&(x(v),S=h(v),s[v.id]=S,v.addEventListener("dispose",m));const N=M.program;i.updateUBOMapping(v,N);const R=e.render.frame;r[v.id]!==R&&(d(v),r[v.id]=R)}function h(v){const M=u();v.__bindingPointIndex=M;const S=n.createBuffer(),N=v.__size,R=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,N,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,S),S}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const M=s[v.id],S=v.uniforms,N=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let R=0,L=S.length;R<L;R++){const q=Array.isArray(S[R])?S[R]:[S[R]];for(let b=0,w=q.length;b<w;b++){const J=q[b];if(f(J,R,b,N)===!0){const D=J.__offset,K=Array.isArray(J.value)?J.value:[J.value];let I=0;for(let z=0;z<K.length;z++){const H=K[z],Q=g(H);typeof H=="number"||typeof H=="boolean"?(J.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,D+I,J.__data)):H.isMatrix3?(J.__data[0]=H.elements[0],J.__data[1]=H.elements[1],J.__data[2]=H.elements[2],J.__data[3]=0,J.__data[4]=H.elements[3],J.__data[5]=H.elements[4],J.__data[6]=H.elements[5],J.__data[7]=0,J.__data[8]=H.elements[6],J.__data[9]=H.elements[7],J.__data[10]=H.elements[8],J.__data[11]=0):(H.toArray(J.__data,I),I+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,J.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,M,S,N){const R=v.value,L=M+"_"+S;if(N[L]===void 0)return typeof R=="number"||typeof R=="boolean"?N[L]=R:N[L]=R.clone(),!0;{const q=N[L];if(typeof R=="number"||typeof R=="boolean"){if(q!==R)return N[L]=R,!0}else if(q.equals(R)===!1)return q.copy(R),!0}return!1}function x(v){const M=v.uniforms;let S=0;const N=16;for(let L=0,q=M.length;L<q;L++){const b=Array.isArray(M[L])?M[L]:[M[L]];for(let w=0,J=b.length;w<J;w++){const D=b[w],K=Array.isArray(D.value)?D.value:[D.value];for(let I=0,z=K.length;I<z;I++){const H=K[I],Q=g(H),y=S%N;y!==0&&N-y<Q.boundary&&(S+=N-y),D.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=S,S+=Q.storage}}}const R=S%N;return R>0&&(S+=N-R),v.__size=S,v.__cache={},this}function g(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){const M=v.target;M.removeEventListener("dispose",m);const S=a.indexOf(M.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Ff{constructor(e={}){const{canvas:t=I0(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=a;const f=new Uint32Array(4),x=new Int32Array(4);let g=null,m=null;const p=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=St,this._useLegacyLights=!1,this.toneMapping=ds,this.toneMappingExposure=1;const M=this;let S=!1,N=0,R=0,L=null,q=-1,b=null;const w=new _t,J=new _t;let D=null;const K=new we(0);let I=0,z=t.width,H=t.height,Q=1,y=null,C=null;const W=new _t(0,0,z,H),Y=new _t(0,0,z,H);let se=!1;const $=new hh;let ae=!1,de=!1,be=null;const ye=new ze,Le=new ke,Fe=new F,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function me(){return L===null?Q:1}let Z=i;function re(T,j){for(let ne=0;ne<T.length;ne++){const ie=T[ne],te=t.getContext(ie,j);if(te!==null)return te}return null}try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${nh}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",G,!1),t.addEventListener("webglcontextcreationerror",_e,!1),Z===null){const j=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&j.shift(),Z=re(j,T),Z===null)throw re(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&Z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),Z.getShaderPrecisionFormat===void 0&&(Z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Te,Ie,ue,ft,Be,A,E,ee,U,B,O,V,X,ce,xe,Ee,oe,ot,Ke,Ge,De,Se,je,ut;function Rt(){Te=new $_(Z),Ie=new B_(Z,Te,e),Te.init(Ie),Se=new PM(Z,Te,Ie),ue=new CM(Z,Te,Ie),ft=new Y_(Z),Be=new mM,A=new LM(Z,Te,ue,Be,Ie,Se,ft),E=new G_(M),ee=new X_(M),U=new ig(Z,Ie),je=new O_(Z,Te,U,Ie),B=new q_(Z,U,ft,je),O=new Q_(Z,B,U,ft),Ke=new J_(Z,Ie,A),Ee=new H_(Be),V=new pM(M,E,ee,Te,Ie,je,Ee),X=new NM(M,Be),ce=new xM,xe=new SM(Te,Ie),ot=new F_(M,E,ee,ue,O,d,c),oe=new RM(M,O,Ie),ut=new kM(Z,ft,Ie,ue),Ge=new z_(Z,Te,ft,Ie),De=new j_(Z,Te,ft,Ie),ft.programs=V.programs,M.capabilities=Ie,M.extensions=Te,M.properties=Be,M.renderLists=ce,M.shadowMap=oe,M.state=ue,M.info=ft}Rt();const Qe=new UM(M,Z);this.xr=Qe,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const T=Te.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Te.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(T){T!==void 0&&(Q=T,this.setSize(z,H,!1))},this.getSize=function(T){return T.set(z,H)},this.setSize=function(T,j,ne=!0){if(Qe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=T,H=j,t.width=Math.floor(T*Q),t.height=Math.floor(j*Q),ne===!0&&(t.style.width=T+"px",t.style.height=j+"px"),this.setViewport(0,0,T,j)},this.getDrawingBufferSize=function(T){return T.set(z*Q,H*Q).floor()},this.setDrawingBufferSize=function(T,j,ne){z=T,H=j,Q=ne,t.width=Math.floor(T*ne),t.height=Math.floor(j*ne),this.setViewport(0,0,T,j)},this.getCurrentViewport=function(T){return T.copy(w)},this.getViewport=function(T){return T.copy(W)},this.setViewport=function(T,j,ne,ie){T.isVector4?W.set(T.x,T.y,T.z,T.w):W.set(T,j,ne,ie),ue.viewport(w.copy(W).multiplyScalar(Q).floor())},this.getScissor=function(T){return T.copy(Y)},this.setScissor=function(T,j,ne,ie){T.isVector4?Y.set(T.x,T.y,T.z,T.w):Y.set(T,j,ne,ie),ue.scissor(J.copy(Y).multiplyScalar(Q).floor())},this.getScissorTest=function(){return se},this.setScissorTest=function(T){ue.setScissorTest(se=T)},this.setOpaqueSort=function(T){y=T},this.setTransparentSort=function(T){C=T},this.getClearColor=function(T){return T.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor.apply(ot,arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha.apply(ot,arguments)},this.clear=function(T=!0,j=!0,ne=!0){let ie=0;if(T){let te=!1;if(L!==null){const Me=L.texture.format;te=Me===mf||Me===pf||Me===ff}if(te){const Me=L.texture.type,Ae=Me===fs||Me===as||Me===sh||Me===Us||Me===uf||Me===df,Oe=ot.getClearColor(),Ve=ot.getClearAlpha(),Ze=Oe.r,We=Oe.g,Xe=Oe.b;Ae?(f[0]=Ze,f[1]=We,f[2]=Xe,f[3]=Ve,Z.clearBufferuiv(Z.COLOR,0,f)):(x[0]=Ze,x[1]=We,x[2]=Xe,x[3]=Ve,Z.clearBufferiv(Z.COLOR,0,x))}else ie|=Z.COLOR_BUFFER_BIT}j&&(ie|=Z.DEPTH_BUFFER_BIT),ne&&(ie|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",G,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),ce.dispose(),xe.dispose(),Be.dispose(),E.dispose(),ee.dispose(),O.dispose(),je.dispose(),ut.dispose(),V.dispose(),Qe.dispose(),Qe.removeEventListener("sessionstart",gn),Qe.removeEventListener("sessionend",bt),be&&(be.dispose(),be=null),xn.stop()};function fe(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function G(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const T=ft.autoReset,j=oe.enabled,ne=oe.autoUpdate,ie=oe.needsUpdate,te=oe.type;Rt(),ft.autoReset=T,oe.enabled=j,oe.autoUpdate=ne,oe.needsUpdate=ie,oe.type=te}function _e(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ve(T){const j=T.target;j.removeEventListener("dispose",ve),He(j)}function He(T){Ne(T),Be.remove(T)}function Ne(T){const j=Be.get(T).programs;j!==void 0&&(j.forEach(function(ne){V.releaseProgram(ne)}),T.isShaderMaterial&&V.releaseShaderCache(T))}this.renderBufferDirect=function(T,j,ne,ie,te,Me){j===null&&(j=Ce);const Ae=te.isMesh&&te.matrixWorld.determinant()<0,Oe=lm(T,j,ne,ie,te);ue.setMaterial(ie,Ae);let Ve=ne.index,Ze=1;if(ie.wireframe===!0){if(Ve=B.getWireframeAttribute(ne),Ve===void 0)return;Ze=2}const We=ne.drawRange,Xe=ne.attributes.position;let Pt=We.start*Ze,Rn=(We.start+We.count)*Ze;Me!==null&&(Pt=Math.max(Pt,Me.start*Ze),Rn=Math.min(Rn,(Me.start+Me.count)*Ze)),Ve!==null?(Pt=Math.max(Pt,0),Rn=Math.min(Rn,Ve.count)):Xe!=null&&(Pt=Math.max(Pt,0),Rn=Math.min(Rn,Xe.count));const Wt=Rn-Pt;if(Wt<0||Wt===1/0)return;je.setup(te,ie,Oe,ne,Ve);let Ei,wt=Ge;if(Ve!==null&&(Ei=U.get(Ve),wt=De,wt.setIndex(Ei)),te.isMesh)ie.wireframe===!0?(ue.setLineWidth(ie.wireframeLinewidth*me()),wt.setMode(Z.LINES)):wt.setMode(Z.TRIANGLES);else if(te.isLine){let et=ie.linewidth;et===void 0&&(et=1),ue.setLineWidth(et*me()),te.isLineSegments?wt.setMode(Z.LINES):te.isLineLoop?wt.setMode(Z.LINE_LOOP):wt.setMode(Z.LINE_STRIP)}else te.isPoints?wt.setMode(Z.POINTS):te.isSprite&&wt.setMode(Z.TRIANGLES);if(te.isBatchedMesh)wt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else if(te.isInstancedMesh)wt.renderInstances(Pt,Wt,te.count);else if(ne.isInstancedBufferGeometry){const et=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,kc=Math.min(ne.instanceCount,et);wt.renderInstances(Pt,Wt,kc)}else wt.render(Pt,Wt)};function vt(T,j,ne){T.transparent===!0&&T.side===pn&&T.forceSinglePass===!1?(T.side=wn,T.needsUpdate=!0,so(T,j,ne),T.side=Hi,T.needsUpdate=!0,so(T,j,ne),T.side=pn):so(T,j,ne)}this.compile=function(T,j,ne=null){ne===null&&(ne=T),m=xe.get(ne),m.init(),v.push(m),ne.traverseVisible(function(te){te.isLight&&te.layers.test(j.layers)&&(m.pushLight(te),te.castShadow&&m.pushShadow(te))}),T!==ne&&T.traverseVisible(function(te){te.isLight&&te.layers.test(j.layers)&&(m.pushLight(te),te.castShadow&&m.pushShadow(te))}),m.setupLights(M._useLegacyLights);const ie=new Set;return T.traverse(function(te){const Me=te.material;if(Me)if(Array.isArray(Me))for(let Ae=0;Ae<Me.length;Ae++){const Oe=Me[Ae];vt(Oe,ne,te),ie.add(Oe)}else vt(Me,ne,te),ie.add(Me)}),v.pop(),m=null,ie},this.compileAsync=function(T,j,ne=null){const ie=this.compile(T,j,ne);return new Promise(te=>{function Me(){if(ie.forEach(function(Ae){Be.get(Ae).currentProgram.isReady()&&ie.delete(Ae)}),ie.size===0){te(T);return}setTimeout(Me,10)}Te.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Mt=null;function Vt(T){Mt&&Mt(T)}function gn(){xn.stop()}function bt(){xn.start()}const xn=new Lf;xn.setAnimationLoop(Vt),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(T){Mt=T,Qe.setAnimationLoop(T),T===null?xn.stop():xn.start()},Qe.addEventListener("sessionstart",gn),Qe.addEventListener("sessionend",bt),this.render=function(T,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Qe.enabled===!0&&Qe.isPresenting===!0&&(Qe.cameraAutoUpdate===!0&&Qe.updateCamera(j),j=Qe.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,j,L),m=xe.get(T,v.length),m.init(),v.push(m),ye.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),$.setFromProjectionMatrix(ye),de=this.localClippingEnabled,ae=Ee.init(this.clippingPlanes,de),g=ce.get(T,p.length),g.init(),p.push(g),ai(T,j,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(y,C),this.info.render.frame++,ae===!0&&Ee.beginShadows();const ne=m.state.shadowsArray;if(oe.render(ne,T,j),ae===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset(),ot.render(g,T),m.setupLights(M._useLegacyLights),j.isArrayCamera){const ie=j.cameras;for(let te=0,Me=ie.length;te<Me;te++){const Ae=ie[te];Gh(g,T,Ae,Ae.viewport)}}else Gh(g,T,j);L!==null&&(A.updateMultisampleRenderTarget(L),A.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(M,T,j),je.resetDefaultState(),q=-1,b=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,p.pop(),p.length>0?g=p[p.length-1]:g=null};function ai(T,j,ne,ie){if(T.visible===!1)return;if(T.layers.test(j.layers)){if(T.isGroup)ne=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(j);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||$.intersectsSprite(T)){ie&&Fe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ye);const Ae=O.update(T),Oe=T.material;Oe.visible&&g.push(T,Ae,Oe,ne,Fe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||$.intersectsObject(T))){const Ae=O.update(T),Oe=T.material;if(ie&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Fe.copy(T.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Fe.copy(Ae.boundingSphere.center)),Fe.applyMatrix4(T.matrixWorld).applyMatrix4(ye)),Array.isArray(Oe)){const Ve=Ae.groups;for(let Ze=0,We=Ve.length;Ze<We;Ze++){const Xe=Ve[Ze],Pt=Oe[Xe.materialIndex];Pt&&Pt.visible&&g.push(T,Ae,Pt,ne,Fe.z,Xe)}}else Oe.visible&&g.push(T,Ae,Oe,ne,Fe.z,null)}}const Me=T.children;for(let Ae=0,Oe=Me.length;Ae<Oe;Ae++)ai(Me[Ae],j,ne,ie)}function Gh(T,j,ne,ie){const te=T.opaque,Me=T.transmissive,Ae=T.transparent;m.setupLightsView(ne),ae===!0&&Ee.setGlobalState(M.clippingPlanes,ne),Me.length>0&&cm(te,Me,j,ne),ie&&ue.viewport(w.copy(ie)),te.length>0&&io(te,j,ne),Me.length>0&&io(Me,j,ne),Ae.length>0&&io(Ae,j,ne),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function cm(T,j,ne,ie){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;const Me=Ie.isWebGL2;be===null&&(be=new Hs(1,1,{generateMipmaps:!0,type:Te.has("EXT_color_buffer_half_float")?La:fs,minFilter:Bs,samples:Me?4:0})),M.getDrawingBufferSize(Le),Me?be.setSize(Le.x,Le.y):be.setSize(rc(Le.x),rc(Le.y));const Ae=M.getRenderTarget();M.setRenderTarget(be),M.getClearColor(K),I=M.getClearAlpha(),I<1&&M.setClearColor(16777215,.5),M.clear();const Oe=M.toneMapping;M.toneMapping=ds,io(T,ne,ie),A.updateMultisampleRenderTarget(be),A.updateRenderTargetMipmap(be);let Ve=!1;for(let Ze=0,We=j.length;Ze<We;Ze++){const Xe=j[Ze],Pt=Xe.object,Rn=Xe.geometry,Wt=Xe.material,Ei=Xe.group;if(Wt.side===pn&&Pt.layers.test(ie.layers)){const wt=Wt.side;Wt.side=wn,Wt.needsUpdate=!0,Vh(Pt,ne,ie,Rn,Wt,Ei),Wt.side=wt,Wt.needsUpdate=!0,Ve=!0}}Ve===!0&&(A.updateMultisampleRenderTarget(be),A.updateRenderTargetMipmap(be)),M.setRenderTarget(Ae),M.setClearColor(K,I),M.toneMapping=Oe}function io(T,j,ne){const ie=j.isScene===!0?j.overrideMaterial:null;for(let te=0,Me=T.length;te<Me;te++){const Ae=T[te],Oe=Ae.object,Ve=Ae.geometry,Ze=ie===null?Ae.material:ie,We=Ae.group;Oe.layers.test(ne.layers)&&Vh(Oe,j,ne,Ve,Ze,We)}}function Vh(T,j,ne,ie,te,Me){T.onBeforeRender(M,j,ne,ie,te,Me),T.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),te.onBeforeRender(M,j,ne,ie,T,Me),te.transparent===!0&&te.side===pn&&te.forceSinglePass===!1?(te.side=wn,te.needsUpdate=!0,M.renderBufferDirect(ne,j,ie,te,T,Me),te.side=Hi,te.needsUpdate=!0,M.renderBufferDirect(ne,j,ie,te,T,Me),te.side=pn):M.renderBufferDirect(ne,j,ie,te,T,Me),T.onAfterRender(M,j,ne,ie,te,Me)}function so(T,j,ne){j.isScene!==!0&&(j=Ce);const ie=Be.get(T),te=m.state.lights,Me=m.state.shadowsArray,Ae=te.state.version,Oe=V.getParameters(T,te.state,Me,j,ne),Ve=V.getProgramCacheKey(Oe);let Ze=ie.programs;ie.environment=T.isMeshStandardMaterial?j.environment:null,ie.fog=j.fog,ie.envMap=(T.isMeshStandardMaterial?ee:E).get(T.envMap||ie.environment),Ze===void 0&&(T.addEventListener("dispose",ve),Ze=new Map,ie.programs=Ze);let We=Ze.get(Ve);if(We!==void 0){if(ie.currentProgram===We&&ie.lightsStateVersion===Ae)return Xh(T,Oe),We}else Oe.uniforms=V.getUniforms(T),T.onBuild(ne,Oe,M),T.onBeforeCompile(Oe,M),We=V.acquireProgram(Oe,Ve),Ze.set(Ve,We),ie.uniforms=Oe.uniforms;const Xe=ie.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Xe.clippingPlanes=Ee.uniform),Xh(T,Oe),ie.needsLights=um(T),ie.lightsStateVersion=Ae,ie.needsLights&&(Xe.ambientLightColor.value=te.state.ambient,Xe.lightProbe.value=te.state.probe,Xe.directionalLights.value=te.state.directional,Xe.directionalLightShadows.value=te.state.directionalShadow,Xe.spotLights.value=te.state.spot,Xe.spotLightShadows.value=te.state.spotShadow,Xe.rectAreaLights.value=te.state.rectArea,Xe.ltc_1.value=te.state.rectAreaLTC1,Xe.ltc_2.value=te.state.rectAreaLTC2,Xe.pointLights.value=te.state.point,Xe.pointLightShadows.value=te.state.pointShadow,Xe.hemisphereLights.value=te.state.hemi,Xe.directionalShadowMap.value=te.state.directionalShadowMap,Xe.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Xe.spotShadowMap.value=te.state.spotShadowMap,Xe.spotLightMatrix.value=te.state.spotLightMatrix,Xe.spotLightMap.value=te.state.spotLightMap,Xe.pointShadowMap.value=te.state.pointShadowMap,Xe.pointShadowMatrix.value=te.state.pointShadowMatrix),ie.currentProgram=We,ie.uniformsList=null,We}function Wh(T){if(T.uniformsList===null){const j=T.currentProgram.getUniforms();T.uniformsList=qo.seqWithValue(j.seq,T.uniforms)}return T.uniformsList}function Xh(T,j){const ne=Be.get(T);ne.outputColorSpace=j.outputColorSpace,ne.batching=j.batching,ne.instancing=j.instancing,ne.instancingColor=j.instancingColor,ne.skinning=j.skinning,ne.morphTargets=j.morphTargets,ne.morphNormals=j.morphNormals,ne.morphColors=j.morphColors,ne.morphTargetsCount=j.morphTargetsCount,ne.numClippingPlanes=j.numClippingPlanes,ne.numIntersection=j.numClipIntersection,ne.vertexAlphas=j.vertexAlphas,ne.vertexTangents=j.vertexTangents,ne.toneMapping=j.toneMapping}function lm(T,j,ne,ie,te){j.isScene!==!0&&(j=Ce),A.resetTextureUnits();const Me=j.fog,Ae=ie.isMeshStandardMaterial?j.environment:null,Oe=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Yt,Ve=(ie.isMeshStandardMaterial?ee:E).get(ie.envMap||Ae),Ze=ie.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,We=!!ne.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Xe=!!ne.morphAttributes.position,Pt=!!ne.morphAttributes.normal,Rn=!!ne.morphAttributes.color;let Wt=ds;ie.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Wt=M.toneMapping);const Ei=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,wt=Ei!==void 0?Ei.length:0,et=Be.get(ie),kc=m.state.lights;if(ae===!0&&(de===!0||T!==b)){const Fn=T===b&&ie.id===q;Ee.setState(ie,T,Fn)}let Ct=!1;ie.version===et.__version?(et.needsLights&&et.lightsStateVersion!==kc.state.version||et.outputColorSpace!==Oe||te.isBatchedMesh&&et.batching===!1||!te.isBatchedMesh&&et.batching===!0||te.isInstancedMesh&&et.instancing===!1||!te.isInstancedMesh&&et.instancing===!0||te.isSkinnedMesh&&et.skinning===!1||!te.isSkinnedMesh&&et.skinning===!0||te.isInstancedMesh&&et.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&et.instancingColor===!1&&te.instanceColor!==null||et.envMap!==Ve||ie.fog===!0&&et.fog!==Me||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==Ee.numPlanes||et.numIntersection!==Ee.numIntersection)||et.vertexAlphas!==Ze||et.vertexTangents!==We||et.morphTargets!==Xe||et.morphNormals!==Pt||et.morphColors!==Rn||et.toneMapping!==Wt||Ie.isWebGL2===!0&&et.morphTargetsCount!==wt)&&(Ct=!0):(Ct=!0,et.__version=ie.version);let Ms=et.currentProgram;Ct===!0&&(Ms=so(ie,j,te));let $h=!1,oa=!1,Fc=!1;const en=Ms.getUniforms(),bs=et.uniforms;if(ue.useProgram(Ms.program)&&($h=!0,oa=!0,Fc=!0),ie.id!==q&&(q=ie.id,oa=!0),$h||b!==T){en.setValue(Z,"projectionMatrix",T.projectionMatrix),en.setValue(Z,"viewMatrix",T.matrixWorldInverse);const Fn=en.map.cameraPosition;Fn!==void 0&&Fn.setValue(Z,Fe.setFromMatrixPosition(T.matrixWorld)),Ie.logarithmicDepthBuffer&&en.setValue(Z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&en.setValue(Z,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,oa=!0,Fc=!0)}if(te.isSkinnedMesh){en.setOptional(Z,te,"bindMatrix"),en.setOptional(Z,te,"bindMatrixInverse");const Fn=te.skeleton;Fn&&(Ie.floatVertexTextures?(Fn.boneTexture===null&&Fn.computeBoneTexture(),en.setValue(Z,"boneTexture",Fn.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}te.isBatchedMesh&&(en.setOptional(Z,te,"batchingTexture"),en.setValue(Z,"batchingTexture",te._matricesTexture,A));const Oc=ne.morphAttributes;if((Oc.position!==void 0||Oc.normal!==void 0||Oc.color!==void 0&&Ie.isWebGL2===!0)&&Ke.update(te,ne,Ms),(oa||et.receiveShadow!==te.receiveShadow)&&(et.receiveShadow=te.receiveShadow,en.setValue(Z,"receiveShadow",te.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(bs.envMap.value=Ve,bs.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),oa&&(en.setValue(Z,"toneMappingExposure",M.toneMappingExposure),et.needsLights&&hm(bs,Fc),Me&&ie.fog===!0&&X.refreshFogUniforms(bs,Me),X.refreshMaterialUniforms(bs,ie,Q,H,be),qo.upload(Z,Wh(et),bs,A)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(qo.upload(Z,Wh(et),bs,A),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&en.setValue(Z,"center",te.center),en.setValue(Z,"modelViewMatrix",te.modelViewMatrix),en.setValue(Z,"normalMatrix",te.normalMatrix),en.setValue(Z,"modelMatrix",te.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){const Fn=ie.uniformsGroups;for(let zc=0,dm=Fn.length;zc<dm;zc++)if(Ie.isWebGL2){const qh=Fn[zc];ut.update(qh,Ms),ut.bind(qh,Ms)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ms}function hm(T,j){T.ambientLightColor.needsUpdate=j,T.lightProbe.needsUpdate=j,T.directionalLights.needsUpdate=j,T.directionalLightShadows.needsUpdate=j,T.pointLights.needsUpdate=j,T.pointLightShadows.needsUpdate=j,T.spotLights.needsUpdate=j,T.spotLightShadows.needsUpdate=j,T.rectAreaLights.needsUpdate=j,T.hemisphereLights.needsUpdate=j}function um(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,j,ne){Be.get(T.texture).__webglTexture=j,Be.get(T.depthTexture).__webglTexture=ne;const ie=Be.get(T);ie.__hasExternalTextures=!0,ie.__hasExternalTextures&&(ie.__autoAllocateDepthBuffer=ne===void 0,ie.__autoAllocateDepthBuffer||Te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,j){const ne=Be.get(T);ne.__webglFramebuffer=j,ne.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(T,j=0,ne=0){L=T,N=j,R=ne;let ie=!0,te=null,Me=!1,Ae=!1;if(T){const Ve=Be.get(T);Ve.__useDefaultFramebuffer!==void 0?(ue.bindFramebuffer(Z.FRAMEBUFFER,null),ie=!1):Ve.__webglFramebuffer===void 0?A.setupRenderTarget(T):Ve.__hasExternalTextures&&A.rebindTextures(T,Be.get(T.texture).__webglTexture,Be.get(T.depthTexture).__webglTexture);const Ze=T.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Ae=!0);const We=Be.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(We[j])?te=We[j][ne]:te=We[j],Me=!0):Ie.isWebGL2&&T.samples>0&&A.useMultisampledRTT(T)===!1?te=Be.get(T).__webglMultisampledFramebuffer:Array.isArray(We)?te=We[ne]:te=We,w.copy(T.viewport),J.copy(T.scissor),D=T.scissorTest}else w.copy(W).multiplyScalar(Q).floor(),J.copy(Y).multiplyScalar(Q).floor(),D=se;if(ue.bindFramebuffer(Z.FRAMEBUFFER,te)&&Ie.drawBuffers&&ie&&ue.drawBuffers(T,te),ue.viewport(w),ue.scissor(J),ue.setScissorTest(D),Me){const Ve=Be.get(T.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ve.__webglTexture,ne)}else if(Ae){const Ve=Be.get(T.texture),Ze=j||0;Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ve.__webglTexture,ne||0,Ze)}q=-1},this.readRenderTargetPixels=function(T,j,ne,ie,te,Me,Ae){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(Oe=Oe[Ae]),Oe){ue.bindFramebuffer(Z.FRAMEBUFFER,Oe);try{const Ve=T.texture,Ze=Ve.format,We=Ve.type;if(Ze!==Xn&&Se.convert(Ze)!==Z.getParameter(Z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Xe=We===La&&(Te.has("EXT_color_buffer_half_float")||Ie.isWebGL2&&Te.has("EXT_color_buffer_float"));if(We!==fs&&Se.convert(We)!==Z.getParameter(Z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(We===Ui&&(Ie.isWebGL2||Te.has("OES_texture_float")||Te.has("WEBGL_color_buffer_float")))&&!Xe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=T.width-ie&&ne>=0&&ne<=T.height-te&&Z.readPixels(j,ne,ie,te,Se.convert(Ze),Se.convert(We),Me)}finally{const Ve=L!==null?Be.get(L).__webglFramebuffer:null;ue.bindFramebuffer(Z.FRAMEBUFFER,Ve)}}},this.copyFramebufferToTexture=function(T,j,ne=0){const ie=Math.pow(2,-ne),te=Math.floor(j.image.width*ie),Me=Math.floor(j.image.height*ie);A.setTexture2D(j,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,ne,0,0,T.x,T.y,te,Me),ue.unbindTexture()},this.copyTextureToTexture=function(T,j,ne,ie=0){const te=j.image.width,Me=j.image.height,Ae=Se.convert(ne.format),Oe=Se.convert(ne.type);A.setTexture2D(ne,0),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,ne.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,ne.unpackAlignment),j.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,ie,T.x,T.y,te,Me,Ae,Oe,j.image.data):j.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,ie,T.x,T.y,j.mipmaps[0].width,j.mipmaps[0].height,Ae,j.mipmaps[0].data):Z.texSubImage2D(Z.TEXTURE_2D,ie,T.x,T.y,Ae,Oe,j.image),ie===0&&ne.generateMipmaps&&Z.generateMipmap(Z.TEXTURE_2D),ue.unbindTexture()},this.copyTextureToTexture3D=function(T,j,ne,ie,te=0){if(M.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Me=T.max.x-T.min.x+1,Ae=T.max.y-T.min.y+1,Oe=T.max.z-T.min.z+1,Ve=Se.convert(ie.format),Ze=Se.convert(ie.type);let We;if(ie.isData3DTexture)A.setTexture3D(ie,0),We=Z.TEXTURE_3D;else if(ie.isDataArrayTexture||ie.isCompressedArrayTexture)A.setTexture2DArray(ie,0),We=Z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,ie.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,ie.unpackAlignment);const Xe=Z.getParameter(Z.UNPACK_ROW_LENGTH),Pt=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),Rn=Z.getParameter(Z.UNPACK_SKIP_PIXELS),Wt=Z.getParameter(Z.UNPACK_SKIP_ROWS),Ei=Z.getParameter(Z.UNPACK_SKIP_IMAGES),wt=ne.isCompressedTexture?ne.mipmaps[te]:ne.image;Z.pixelStorei(Z.UNPACK_ROW_LENGTH,wt.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,wt.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,T.min.x),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,T.min.y),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,T.min.z),ne.isDataTexture||ne.isData3DTexture?Z.texSubImage3D(We,te,j.x,j.y,j.z,Me,Ae,Oe,Ve,Ze,wt.data):ne.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Z.compressedTexSubImage3D(We,te,j.x,j.y,j.z,Me,Ae,Oe,Ve,wt.data)):Z.texSubImage3D(We,te,j.x,j.y,j.z,Me,Ae,Oe,Ve,Ze,wt),Z.pixelStorei(Z.UNPACK_ROW_LENGTH,Xe),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Pt),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,Rn),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,Wt),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,Ei),te===0&&ie.generateMipmaps&&Z.generateMipmap(We),ue.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?A.setTextureCube(T,0):T.isData3DTexture?A.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?A.setTexture2DArray(T,0):A.setTexture2D(T,0),ue.unbindTexture()},this.resetState=function(){N=0,R=0,L=null,ue.reset(),je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===oh?"display-p3":"srgb",t.unpackColorSpace=ht.workingColorSpace===vc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===St?ks:_f}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ks?St:Yt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class FM extends Ff{}FM.prototype.isWebGL1Renderer=!0;class bc{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new we(e),this.near=t,this.far=i}clone(){return new bc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Of extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}}class zf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const _n=new F;class Da{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=fi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=fi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=fi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=fi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),s=pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Da(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class yc extends Kn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let pr;const da=new F,mr=new F,gr=new F,xr=new ke,fa=new ke,Bf=new ze,Ro=new F,pa=new F,Co=new F,dd=new ke,ml=new ke,fd=new ke;class fh extends xt{constructor(e=new yc){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new At;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new zf(t,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new Da(i,3,0,!1)),pr.setAttribute("uv",new Da(i,2,3,!1))}this.geometry=pr,this.material=e,this.center=new ke(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mr.setFromMatrixScale(this.matrixWorld),Bf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mr.multiplyScalar(-gr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Lo(Ro.set(-.5,-.5,0),gr,a,mr,s,r),Lo(pa.set(.5,-.5,0),gr,a,mr,s,r),Lo(Co.set(.5,.5,0),gr,a,mr,s,r),dd.set(0,0),ml.set(1,0),fd.set(1,1);let o=e.ray.intersectTriangle(Ro,pa,Co,!1,da);if(o===null&&(Lo(pa.set(-.5,.5,0),gr,a,mr,s,r),ml.set(0,1),o=e.ray.intersectTriangle(Ro,Co,pa,!1,da),o===null))return;const c=e.ray.origin.distanceTo(da);c<e.near||c>e.far||t.push({distance:c,point:da.clone(),uv:Gn.getInterpolation(da,Ro,pa,Co,dd,ml,fd,new ke),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Lo(n,e,t,i,s,r){xr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(fa.x=r*xr.x-s*xr.y,fa.y=s*xr.x+r*xr.y):fa.copy(xr),n.copy(e),n.x+=fa.x,n.y+=fa.y,n.applyMatrix4(Bf)}const pd=new F,md=new _t,gd=new _t,OM=new F,xd=new ze,Po=new F,gl=new bi,_d=new ze,xl=new ja;class zM extends nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qh,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Po),this.boundingBox.expandByPoint(Po)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Po),this.boundingSphere.expandByPoint(Po)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gl.copy(this.boundingSphere),gl.applyMatrix4(s),e.ray.intersectsSphere(gl)!==!1&&(_d.copy(s).invert(),xl.copy(e.ray).applyMatrix4(_d),!(this.boundingBox!==null&&xl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new _t,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,s=this.geometry;md.fromBufferAttribute(s.attributes.skinIndex,e),gd.fromBufferAttribute(s.attributes.skinWeight,e),pd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=gd.getComponent(r);if(a!==0){const o=md.getComponent(r);xd.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(OM.copy(pd).applyMatrix4(xd),a)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}}class Hf extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class BM extends jt{constructor(e=null,t=1,i=1,s,r,a,o,c,l=qt,h=qt,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const vd=new ze,HM=new ze;class ph{constructor(e=[],t=[]){this.uuid=ni(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new ze;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:HM;vd.multiplyMatrices(o,t[r]),vd.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new ph(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new BM(t,e,e,Xn,Ui);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){const r=e.bones[i];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Hf),this.bones.push(a),this.boneInverses.push(new ze().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=i[s];e.boneInverses.push(o.toArray())}return e}}class Vs extends Ft{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const _r=new ze,Md=new ze,Io=[],bd=new Wi,GM=new ze,ma=new nt,ga=new bi;class Yn extends nt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vs(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,GM)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_r),bd.copy(e.boundingBox).applyMatrix4(_r),this.boundingBox.union(bd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_r),ga.copy(e.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(ga)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const i=this.matrixWorld,s=this.count;if(ma.geometry=this.geometry,ma.material=this.material,ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ga.copy(this.boundingSphere),ga.applyMatrix4(i),e.ray.intersectsSphere(ga)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),Md.multiplyMatrices(i,_r),ma.matrixWorld=Md,ma.raycast(e,Io);for(let a=0,o=Io.length;a<o;a++){const c=Io[a];c.instanceId=r,c.object=this,t.push(c)}Io.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vs(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class Gf extends Kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const yd=new F,Sd=new F,Ed=new ze,_l=new ja,Do=new bi;class mh extends xt{constructor(e=new At,t=new Gf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)yd.fromBufferAttribute(t,s-1),Sd.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=yd.distanceTo(Sd);e.setAttribute("lineDistance",new dt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Do.copy(i.boundingSphere),Do.applyMatrix4(s),Do.radius+=r,e.ray.intersectsSphere(Do)===!1)return;Ed.copy(s).invert(),_l.copy(e.ray).applyMatrix4(Ed);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new F,h=new F,u=new F,d=new F,f=this.isLineSegments?2:1,x=i.index,m=i.attributes.position;if(x!==null){const p=Math.max(0,a.start),v=Math.min(x.count,a.start+a.count);for(let M=p,S=v-1;M<S;M+=f){const N=x.getX(M),R=x.getX(M+1);if(l.fromBufferAttribute(m,N),h.fromBufferAttribute(m,R),_l.distanceSqToSegment(l,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);const q=e.ray.origin.distanceTo(d);q<e.near||q>e.far||t.push({distance:q,point:u.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}else{const p=Math.max(0,a.start),v=Math.min(m.count,a.start+a.count);for(let M=p,S=v-1;M<S;M+=f){if(l.fromBufferAttribute(m,M),h.fromBufferAttribute(m,M+1),_l.distanceSqToSegment(l,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);const R=e.ray.origin.distanceTo(d);R<e.near||R>e.far||t.push({distance:R,point:u.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}const Td=new F,wd=new F;class VM extends mh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Td.fromBufferAttribute(t,s),wd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Td.distanceTo(wd);e.setAttribute("lineDistance",new dt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class WM extends mh{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Vf extends Kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ad=new ze,Bl=new ja,Uo=new bi,No=new F;class XM extends xt{constructor(e=new At,t=new Vf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Uo.copy(i.boundingSphere),Uo.applyMatrix4(s),Uo.radius+=r,e.ray.intersectsSphere(Uo)===!1)return;Ad.copy(s).invert(),Bl.copy(e.ray).applyMatrix4(Ad);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let x=d,g=f;x<g;x++){const m=l.getX(x);No.fromBufferAttribute(u,m),Rd(No,m,c,s,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=d,g=f;x<g;x++)No.fromBufferAttribute(u,x),Rd(No,x,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Rd(n,e,t,i,s,r,a){const o=Bl.distanceSqToPoint(n);if(o<t){const c=new F;Bl.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,object:a})}}class Ys extends jt{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mi extends At{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new F,h=new ke;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=i+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(o,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mi(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class an extends At{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let x=0;const g=[],m=i/2;let p=0;v(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(f,2));function v(){const S=new F,N=new F;let R=0;const L=(t-e)/i;for(let q=0;q<=r;q++){const b=[],w=q/r,J=w*(t-e)+e;for(let D=0;D<=s;D++){const K=D/s,I=K*c+o,z=Math.sin(I),H=Math.cos(I);N.x=J*z,N.y=-w*i+m,N.z=J*H,u.push(N.x,N.y,N.z),S.set(z,L,H).normalize(),d.push(S.x,S.y,S.z),f.push(K,1-w),b.push(x++)}g.push(b)}for(let q=0;q<s;q++)for(let b=0;b<r;b++){const w=g[b][q],J=g[b+1][q],D=g[b+1][q+1],K=g[b][q+1];h.push(w,J,K),h.push(J,D,K),R+=6}l.addGroup(p,R,0),p+=R}function M(S){const N=x,R=new ke,L=new F;let q=0;const b=S===!0?e:t,w=S===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),x++;const J=x;for(let D=0;D<=s;D++){const I=D/s*c+o,z=Math.cos(I),H=Math.sin(I);L.x=b*H,L.y=m*w,L.z=b*z,u.push(L.x,L.y,L.z),d.push(0,w,0),R.x=z*.5+.5,R.y=H*.5*w+.5,f.push(R.x,R.y),x++}for(let D=0;D<s;D++){const K=N+D,I=J+D;S===!0?h.push(I,I+1,K):h.push(I+1,I,K),q+=3}l.addGroup(p,q,S===!0?1:2),p+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new an(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ui extends an{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ui(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ya extends At{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const M=new F,S=new F,N=new F;for(let R=0;R<t.length;R+=3)f(t[R+0],M),f(t[R+1],S),f(t[R+2],N),c(M,S,N,v)}function c(v,M,S,N){const R=N+1,L=[];for(let q=0;q<=R;q++){L[q]=[];const b=v.clone().lerp(S,q/R),w=M.clone().lerp(S,q/R),J=R-q;for(let D=0;D<=J;D++)D===0&&q===R?L[q][D]=b:L[q][D]=b.clone().lerp(w,D/J)}for(let q=0;q<R;q++)for(let b=0;b<2*(R-q)-1;b++){const w=Math.floor(b/2);b%2===0?(d(L[q][w+1]),d(L[q+1][w]),d(L[q][w])):(d(L[q][w+1]),d(L[q+1][w+1]),d(L[q+1][w]))}}function l(v){const M=new F;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(v),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function h(){const v=new F;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];const S=m(v)/2/Math.PI+.5,N=p(v)/Math.PI+.5;a.push(S,1-N)}x(),u()}function u(){for(let v=0;v<a.length;v+=6){const M=a[v+0],S=a[v+2],N=a[v+4],R=Math.max(M,S,N),L=Math.min(M,S,N);R>.9&&L<.1&&(M<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),N<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,M){const S=v*3;M.x=e[S+0],M.y=e[S+1],M.z=e[S+2]}function x(){const v=new F,M=new F,S=new F,N=new F,R=new ke,L=new ke,q=new ke;for(let b=0,w=0;b<r.length;b+=9,w+=6){v.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),S.set(r[b+6],r[b+7],r[b+8]),R.set(a[w+0],a[w+1]),L.set(a[w+2],a[w+3]),q.set(a[w+4],a[w+5]),N.copy(v).add(M).add(S).divideScalar(3);const J=m(N);g(R,w+0,v,J),g(L,w+2,M,J),g(q,w+4,S,J)}}function g(v,M,S,N){N<0&&v.x===1&&(a[M]=v.x-1),S.x===0&&S.z===0&&(a[M]=N/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ya(e.vertices,e.indices,e.radius,e.details)}}class Sc extends Ya{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Sc(e.radius,e.detail)}}class Fs extends Ya{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fs(e.radius,e.detail)}}class Xr extends Ya{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Xr(e.radius,e.detail)}}class vi extends At{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let u=e;const d=(t-e)/s,f=new F,x=new ke;for(let g=0;g<=s;g++){for(let m=0;m<=i;m++){const p=r+m/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,h.push(x.x,x.y)}u+=d}for(let g=0;g<s;g++){const m=g*(i+1);for(let p=0;p<i;p++){const v=p+m,M=v,S=v+i+1,N=v+i+2,R=v+1;o.push(M,S,R),o.push(S,N,R)}}this.setIndex(o),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vi(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class gh extends At{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new F,d=new F,f=[],x=[],g=[],m=[];for(let p=0;p<=i;p++){const v=[],M=p/i;let S=0;p===0&&a===0?S=.5/t:p===i&&c===Math.PI&&(S=-.5/t);for(let N=0;N<=t;N++){const R=N/t;u.x=-e*Math.cos(s+R*r)*Math.sin(a+M*o),u.y=e*Math.cos(a+M*o),u.z=e*Math.sin(s+R*r)*Math.sin(a+M*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(R+S,1-M),v.push(l++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){const M=h[p][v+1],S=h[p][v],N=h[p+1][v],R=h[p+1][v+1];(p!==0||a>0)&&f.push(M,S,R),(p!==i-1||c<Math.PI)&&f.push(S,N,R)}this.setIndex(f),this.setAttribute("position",new dt(x,3)),this.setAttribute("normal",new dt(g,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gh(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class xh extends At{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],c=[],l=[],h=new F,u=new F,d=new F;for(let f=0;f<=i;f++)for(let x=0;x<=s;x++){const g=x/s*r,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(x/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let x=1;x<=s;x++){const g=(s+1)*f+x-1,m=(s+1)*(f-1)+x-1,p=(s+1)*(f-1)+x,v=(s+1)*f+x;a.push(g,m,v),a.push(m,p,v)}this.setIndex(a),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xh(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class _h extends Kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ah,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Xi extends _h{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ke(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ln(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class on extends Kn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ah,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}function ko(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function $M(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function qM(n){function e(s,r){return n[s]-n[r]}const t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Cd(n,e,t){const i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){const o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=n[o+c]}return s}function Wf(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}class Ka{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){const o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class jM extends Ka{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tr,endingEnd:Tr}}intervalChanged_(e,t,i){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wr:r=e,o=2*t-i;break;case ec:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case wr:a=e,c=2*i-t;break;case ec:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}const l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(i-t)/(s-t),g=x*x,m=g*x,p=-d*m+2*d*g-d*x,v=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,M=(-1-f)*m+(1.5+f)*g+.5*x,S=f*m-f*g;for(let N=0;N!==o;++N)r[N]=p*a[h+N]+v*a[l+N]+M*a[c+N]+S*a[u+N];return r}}class Xf extends Ka{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}}class YM extends Ka{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class yi{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ko(t,this.TimeBufferType),this.values=ko(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ko(e.times,Array),values:ko(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new YM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jM(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Pa:t=this.InterpolantFactoryMethodDiscrete;break;case Gr:t=this.InterpolantFactoryMethodLinear;break;case Xc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return Gr;case this.InterpolantFactoryMethodSmooth:return Xc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){const i=this.times,s=i.length;let r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&$M(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Xc,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{const u=o*i,d=u-i,f=u+i;for(let x=0;x!==i;++x){const g=t[u+x];if(g!==t[d+x]||g!==t[f+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=Gr;class na extends yi{}na.prototype.ValueTypeName="bool";na.prototype.ValueBufferType=Array;na.prototype.DefaultInterpolation=Pa;na.prototype.InterpolantFactoryMethodLinear=void 0;na.prototype.InterpolantFactoryMethodSmooth=void 0;class $f extends yi{}$f.prototype.ValueTypeName="color";class $r extends yi{}$r.prototype.ValueTypeName="number";class KM extends Ka{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t);let l=e*o;for(let h=l+o;l!==h;l+=4)Qt.slerpFlat(r,0,a,l-o,a,l,c);return r}}class Ws extends yi{InterpolantFactoryMethodLinear(e){return new KM(this.times,this.values,this.getValueSize(),e)}}Ws.prototype.ValueTypeName="quaternion";Ws.prototype.DefaultInterpolation=Gr;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;class ia extends yi{}ia.prototype.ValueTypeName="string";ia.prototype.ValueBufferType=Array;ia.prototype.DefaultInterpolation=Pa;ia.prototype.InterpolantFactoryMethodLinear=void 0;ia.prototype.InterpolantFactoryMethodSmooth=void 0;class qr extends yi{}qr.prototype.ValueTypeName="vector";class Hl{constructor(e,t=-1,i,s=rh){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=ni(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(JM(i[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=i.length;r!==a;++r)t.push(yi.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const h=qM(c);c=Cd(c,1,h),l=Cd(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new $r(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let d=s[u];d||(s[u]=d=[]),d.push(l)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(u,d,f,x,g){if(f.length!==0){const m=[],p=[];Wf(f,m,p,x),m.length!==0&&g.push(new u(d,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let x;for(x=0;x<d.length;x++)if(d[x].morphTargets)for(let g=0;g<d[x].morphTargets.length;g++)f[d[x].morphTargets[g]]=-1;for(const g in f){const m=[],p=[];for(let v=0;v!==d[x].morphTargets.length;++v){const M=d[x];m.push(M.time),p.push(M.morphTarget===g?1:0)}s.push(new $r(".morphTargetInfluence["+g+"]",m,p))}c=f.length*a}else{const f=".bones["+t[u].name+"]";i(qr,f+".position",d,"pos",s),i(Ws,f+".quaternion",d,"rot",s),i(qr,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let i=0,s=e.length;i!==s;++i){const r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function ZM(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $r;case"vector":case"vector2":case"vector3":case"vector4":return qr;case"color":return $f;case"quaternion":return Ws;case"bool":case"boolean":return na;case"string":return ia}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function JM(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=ZM(n.type);if(n.times===void 0){const t=[],i=[];Wf(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}const os={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class QM{constructor(e,t,i){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],x=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null}}}const eb=new QM;class sa{constructor(e){this.manager=e!==void 0?e:eb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}sa.DEFAULT_MATERIAL_NAME="__DEFAULT";const Li={};class tb extends Error{constructor(e,t){super(e),this.response=t}}class qf extends sa{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=os.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Li[e]!==void 0){Li[e].push({onLoad:t,onProgress:i,onError:s});return}Li[e]=[],Li[e].push({onLoad:t,onProgress:i,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Li[e],u=l.body.getReader(),d=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),f=d?parseInt(d):0,x=f!==0;let g=0;const m=new ReadableStream({start(p){v();function v(){u.read().then(({done:M,value:S})=>{if(M)p.close();else{g+=S.byteLength;const N=new ProgressEvent("progress",{lengthComputable:x,loaded:g,total:f});for(let R=0,L=h.length;R<L;R++){const q=h[R];q.onProgress&&q.onProgress(N)}p.enqueue(S),v()}})}}});return new Response(m)}else throw new tb(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(x=>f.decode(x))}}}).then(l=>{os.add(e,l);const h=Li[e];delete Li[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=Li[e];if(h===void 0)throw this.manager.itemError(e),l;delete Li[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class nb extends sa{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=os.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=Ia("img");function c(){h(),os.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class vh extends sa{constructor(e){super(e)}load(e,t,i,s){const r=new jt,a=new nb(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}class Ec extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}class jf extends Ec{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const vl=new ze,Ld=new F,Pd=new F;class Mh{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hh,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Ld.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ld),Pd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pd),t.updateMatrixWorld(),vl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(vl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class ib extends Mh{constructor(){super(new yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,i=Vr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class sb extends Ec{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ib}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Id=new ze,xa=new F,Ml=new F;class rb extends Mh{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ke(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),xa.setFromMatrixPosition(e.matrixWorld),i.position.copy(xa),Ml.copy(i.position),Ml.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ml),i.updateMatrixWorld(),s.makeTranslation(-xa.x,-xa.y,-xa.z),Id.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Id)}}class ab extends Ec{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new rb}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ob extends Mh{constructor(){super(new uh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class bh extends Ec{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new ob}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ta{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class cb extends sa{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=os.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return os.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),os.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});os.add(e,c),r.manager.itemStart(e)}}class lb{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const i=this.buffer,s=this.valueSize,r=e*s+s;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)i[r+o]=i[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(i,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const c=t*this._origIndex;this._mixBufferRegion(i,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(i[c]!==i[c+t]){o.setValue(i,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,a=s;r!==a;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[i+a]}_slerp(e,t,i,s){Qt.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){const a=this._workIndex*r;Qt.multiplyQuaternionsFlat(e,a,e,t,e,i),Qt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,i,s,r){const a=1-s;for(let o=0;o!==r;++o){const c=t+o;e[c]=e[c]*a+e[i+o]*s}}_lerpAdditive(e,t,i,s,r){for(let a=0;a!==r;++a){const o=t+a;e[o]=e[o]+e[i+a]*s}}}const yh="\\[\\]\\.:\\/",hb=new RegExp("["+yh+"]","g"),Sh="[^"+yh+"]",ub="[^"+yh.replace("\\.","")+"]",db=/((?:WC+[\/:])*)/.source.replace("WC",Sh),fb=/(WCOD+)?/.source.replace("WCOD",ub),pb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),mb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),gb=new RegExp("^"+db+fb+pb+mb+"$"),xb=["material","materials","bones","map"];class _b{constructor(e,t,i){const s=i||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class lt{constructor(e,t,i){this.path=t,this.parsedPath=i||lt.parseTrackName(t),this.node=lt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new lt.Composite(e,t,i):new lt(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hb,"")}static parseTrackName(e){const t=gb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=i.nodeName.substring(s+1);xb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=lt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[s];if(a===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}lt.Composite=_b;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class vb{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;const r=t.tracks,a=r.length,o=new Array(a),c={endingStart:Tr,endingEnd:Tr};for(let l=0;l!==a;++l){const h=r[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=i0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i){if(e.fadeOut(t),this.fadeIn(t),i){const s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i){return e.crossFadeFrom(this,t,i)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){const s=this._mixer,r=s.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);const c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+i,l[0]=e/a,l[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const c=(e-r)*i;c<0||i===0?t=0:(this._startTime=null,t=i*c)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case r0:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulateAdditive(o);break;case rh:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const i=this._weightInterpolant;if(i!==null){const s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const i=this._timeScaleInterpolant;if(i!==null){const s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,i=this.loop;let s=this.time+e,r=this._loopCount;const a=i===s0;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(i===n0){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){const o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);const c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){const s=this._interpolantSettings;i?(s.endingStart=wr,s.endingEnd=wr):(e?s.endingStart=this.zeroSlopeAtStart?wr:Tr:s.endingStart=ec,t?s.endingEnd=this.zeroSlopeAtEnd?wr:Tr:s.endingEnd=ec)}_scheduleFading(e,t,i){const s=this._mixer,r=s.time;let a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=i,this}}const Mb=new Float32Array(1);class bb extends js{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=i.uuid,l=this._bindingsByRootAndName;let h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){const d=s[u],f=d.name;let x=h[f];if(x!==void 0)++x.referenceCount,a[u]=x;else{if(x=a[u],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,c,f));continue}const g=t&&t._propertyBindings[u].binding.parsedPath;x=new lb(lt.create(i,f,g),d.ValueTypeName,d.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,c,f),a[u]=x}o[u].resultBuffer=x.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}const t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){const r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){const r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){const s=this._actions,r=this._actionsByClip;let a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[i]=e}_removeInactiveAction(e){const t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;const u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){const r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){const t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){const s=this._bindingsByRootAndName,r=this._bindings;let a=s[t];a===void 0&&(a={},s[t]=a),a[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){const t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){const t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let i=e[t];return i===void 0&&(i=new Xf(new Float32Array(2),new Float32Array(2),1,Mb),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){const t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){const s=t||this._root,r=s.uuid;let a=typeof e=="string"?Hl.findByName(s,e):e;const o=a!==null?a.uuid:e,c=this._actionsByClip[o];let l=null;if(i===void 0&&(a!==null?i=a.blendMode:i=rh),c!==void 0){const u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;const h=new vb(this,a,t,i);return this._bindAction(h,l),this._addInactiveAction(h,o,r),h}existingAction(e,t){const i=t||this._root,s=i.uuid,r=typeof e=="string"?Hl.findByName(i,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;const t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==i;++l)t[l]._update(s,e,r,a);const o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){const a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){const l=a[o];this._deactivateAction(l);const h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[i]}}uncacheRoot(e){const t=e.uuid,i=this._actionsByClip;for(const a in i){const o=i[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}}class yb{constructor(e,t,i=0,s=1/0){this.ray=new ja(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new lh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return Gl(e,this,i,t),i.sort(Dd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Gl(e[s],this,i,t);return i.sort(Dd),i}}function Dd(n,e){return n.distance-e.distance}function Gl(n,e,t,i){if(n.layers.test(e.layers)&&n.raycast(e,t),i===!0){const s=n.children;for(let r=0,a=s.length;r<a;r++)Gl(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nh);const Yf=n=>`art/ic/${n}.svg`,si={riley:{name:"Riley",role:"Brawler",weapon:"bat",passive:"+10% damage",mod:{might:.1},ring:"#e5484d"},nyx:{name:"Nyx",role:"Scout",weapon:"pistol",passive:"+10% move speed",mod:{speed:.1},ring:"#9b7bff"},maya:{name:"Maya",role:"Medic",weapon:"aura",passive:"Heals 0.5 HP a second",mod:{regen:.5},ring:"#7ed957"},kat:{name:"Kat",role:"Mechanic",weapon:"drone",passive:"Weapons 10% quicker",mod:{cd:.1},ring:"#f2994a",lock:{task:"survive10"}},hana:{name:"Hana",role:"Slugger",weapon:"shotgun",passive:"+2 armor",mod:{armor:2},ring:"#56ccf2",lock:{task:"secret"}},momo:{name:"Momo",role:"Forager",weapon:"knives",passive:"+40% pickup range, +10% luck",mod:{magnet:.4,luck:.1},ring:"#ff8fc8",lock:{gacha:1}},raven:{name:"Raven",role:"Enforcer",weapon:"orbit",passive:"+15 max HP",mod:{hp:15},ring:"#c0c8d8",lock:{task:"bosses3"}},vera:{name:"Vera",role:"Radio Operator",weapon:"mines",passive:"+10% weapon size",mod:{area:.1},ring:"#e0b050",lock:{task:"kills2000"}}},Eh=["riley","nyx","maya","kat","hana","momo","raven","vera"],Tc={survive10:{name:"Survive 10:00 in one run",goal:600},secret:{name:"Break the weak wall and find the secret room",goal:1},bosses3:{name:"Defeat 3 bosses (all runs)",goal:3},kills2000:{name:"Defeat 2,000 zombies (all runs)",goal:2e3}},Kf={bat:{name:"Bat",icon:"bat",desc:"Swings in front of you",base:{dmg:16,cd:1.25,area:3,arc:2.6,kb:3,back:0,crit:0,slam:0}},pistol:{name:"Pistol",icon:"gun",desc:"Shoots the closest zombie",base:{dmg:10,cd:.85,n:1,speed:28,pierce:0,crit:0,bounce:0}},shotgun:{name:"Shotgun",icon:"shotgun",desc:"Blasts a spread of pellets",base:{dmg:7,cd:1.6,n:5,spread:.7,speed:24,life:.42,pierce:0,crit:0,kb:1.6,dbl:0}},orbit:{name:"Hubcaps",icon:"orbit",desc:"Blades spin around you",base:{dmg:9,n:2,radius:2.6,spin:3,hitcd:.5,kb:.8,crit:0,ring2:0}},aura:{name:"Smelling Salts",icon:"sun",desc:"Hurts zombies close to you",base:{dmg:5,tick:.45,radius:2.4,slow:0,heal:0,push:0,crit:0}},knives:{name:"Knives",icon:"knife",desc:"Throws knives where you move",base:{dmg:12,cd:1,n:1,speed:22,pierce:1,crit:0,back:0,home:0}},mines:{name:"Mines",icon:"mine",desc:"Drops mines that blow up",base:{dmg:35,cd:2.6,radius:2.8,max:5,crit:0,after:0,goo:0,dual:0}},drone:{name:"Drone",icon:"chopper",desc:"A drone shoots for you",base:{dmg:9,cd:.8,n:1,range:11,speed:30,pierce:0,crit:0,missile:0}}},Re=(n,e,t,i,s,r)=>({name:n,icon:e,max:t,per:i,patch:s,req:r}),Za={bat:{heavy:Re("Searing Page","muscle",3,"+8 damage",{dmg:8}),reach:Re("Wide Flare","compass",3,"+15% reach",{"area*":1.15}),quick:Re("Quick Chant","bolt",3,"Swings 12% faster",{"cd*":.88}),back:Re("Back Flare","hand",1,"Also flares behind you",{back:1}),knock:Re("Hard Knock","bone",2,"Knocks zombies back further",{kb:3}),crit:Re("Bloodied Bat","target",2,"+12% crit chance",{crit:.12}),slam:Re("Ember Burst","boom",2,"Every few casts, a fire wave",{slam:1},["heavy",1])},pistol:{barrel:Re("Twin Bolt","gun",3,"+1 bolt at once",{n:1}),pierce:Re("Piercing Light","arrow",2,"Goes through 1 more, +2 damage",{pierce:1,dmg:2}),rof:Re("Moon Haste","bolt",3,"Casts 12% faster",{"cd*":.88}),ricochet:Re("Moon Bounce","compass",2,"Bounces to another foe",{bounce:1},["pierce",1]),crit:Re("Dead Eye","target",3,"+10% crit chance",{crit:.1}),hollow:Re("Silver Moon","muscle",3,"+4 damage",{dmg:4})},shotgun:{pellets:Re("Forked Bolt","shotgun",3,"+1 jump",{n:2}),heavy:Re("Thunder","muscle",3,"+3 damage",{dmg:3}),pump:Re("Static Charge","bolt",3,"Casts 12% faster",{"cd*":.88}),choke:Re("Choke","compass",2,"Tighter spread, longer range",{"spread*":.8,"life*":1.15}),slug:Re("Slugs","arrow",2,"Pellets go through 1 more",{pierce:1}),kick:Re("Buckshot Kick","bone",2,"Knocks zombies back further",{kb:1}),dbl:Re("Double Strike","boom",1,"Strikes twice",{dbl:1},["pellets",1])},orbit:{blades:Re("More Shards","orbit",3,"+1 shard",{n:1}),sharp:Re("Rime Edge","muscle",3,"+5 damage",{dmg:5}),wide:Re("Wide Orbit","compass",2,"+20% orbit size",{"radius*":1.2}),spin:Re("Spin Speed","bolt",3,"Spins 15% faster, hits more often",{"spin*":1.15,"hitcd*":.92}),crit:Re("Lucky Edge","target",2,"+12% crit chance",{crit:.12}),heavy:Re("Heavy Spin","bone",2,"Knocks zombies back further",{kb:1}),ring2:Re("Second Ring","shield",1,"A second ring spins the other way",{ring2:1},["blades",1])},aura:{wide:Re("Wider Smoke","compass",3,"+15% size",{"radius*":1.15}),sting:Re("Holy Embers","muscle",3,"+3 damage",{dmg:3}),pulse:Re("Pulse Rate","bolt",3,"Pulses 12% faster",{"tick*":.88}),numb:Re("Calm","flake",2,"Slows zombies",{slow:.2}),soothe:Re("Soothing Incense","greenheart",2,"Each pulse heals you",{heal:1}),sharp:Re("Sharp Whiff","target",2,"+10% crit chance",{crit:.1}),repel:Re("Repel","bone",2,"Pushes zombies away",{push:1},["wide",1])},knives:{count:Re("More Blades","knife",3,"+1 blade",{n:1}),sharp:Re("Keen Edge","muscle",3,"+5 damage",{dmg:5}),draw:Re("Quick Cast","bolt",3,"Throws 12% faster",{"cd*":.88}),thru:Re("Phase Through","arrow",2,"Goes through 1 more",{pierce:1}),back:Re("Back Throw","hand",1,"Also throws one behind you",{back:1}),lucky:Re("Lucky Throw","target",2,"+15% crit chance",{crit:.15}),home:Re("Seeking","compass",2,"Blades curve toward foes",{home:1},["count",1])},mines:{boom:Re("Brighter Glyph","muscle",3,"+10 damage",{dmg:10}),blast:Re("Burst Radius","compass",3,"+15% blast size",{"radius*":1.15}),layer:Re("Quick Inscribe","bolt",3,"Inscribes 12% faster",{"cd*":.88}),stock:Re("Glyph Store","mine",2,"+3 glyphs at once",{max:3}),after:Re("Echo Burst","boom",2,"Bursts again a moment later",{after:1},["boom",1]),goo:Re("Sticky Goo","drop",1,"Blasts slow zombies",{goo:1}),dual:Re("Twin Glyph","hand",1,"Two glyphs at once",{dual:1},["layer",1])},drone:{rounds:Re("Bright Sparks","muscle",3,"+4 damage",{dmg:4}),clock:Re("Eager Wisp","bolt",3,"Casts 12% faster",{"cd*":.88}),extra:Re("Extra Wisp","chopper",2,"+1 wisp",{n:1}),ap:Re("Piercing Sparks","arrow",2,"Goes through 1 more",{pierce:1}),optic:Re("Far Sight","compass",2,"+25% range",{"range*":1.25}),ai:Re("Targeting AI","target",2,"+12% crit chance",{crit:.12}),pods:Re("Spirit Bombs","siren",2,"Every few sparks is a bomb",{missile:1},["rounds",1])}},Sb=6,wc={bat:{key:["heavy",2],name:"Home Run",icon:"bat",desc:"Full circle swing that knocks zombies flying",patch:{"dmg*":2.2,"cd*":.8,"area*":1.3,arc:6.3,kb:5}},pistol:{key:["rof",2],name:"Twin Uzis",icon:"gun",desc:"Two streams of rapid fire",patch:{"cd*":.2,"dmg*":.55,n:1,pierce:1,uzi:1}},shotgun:{key:["heavy",2],name:"Sunburst",icon:"shotgun",desc:"Every blast also fires a ring of pellets",patch:{"dmg*":1.3,"cd*":.9,ring:1}},orbit:{key:["blades",2],name:"Ring of Fire",icon:"fire",desc:"Burning blades in a wide ring",patch:{n:3,"radius*":1.3,"dmg*":1.7,"hitcd*":.7,fire:1}},aura:{key:["soothe",1],name:"Sanctuary",icon:"greenheart",desc:"Big healing field that slows and burns",patch:{"radius*":1.5,"dmg*":1.6,"tick*":.7,slow:.3,heal:2}},knives:{key:["count",2],name:"Blade Storm",icon:"knife",desc:"Knives fly out in every direction",patch:{n:5,"cd*":.8,pierce:1,nova:1}},mines:{key:["boom",2],name:"Napalm Mines",icon:"fire",desc:"Huge blasts that leave burning ground",patch:{"dmg*":1.5,"radius*":1.35,burn:1}},drone:{key:["extra",1],name:"Gunship Squad",icon:"chopper",desc:"More drones, firing faster and harder",patch:{n:2,"cd*":.7,"dmg*":1.4,pierce:1}}},Th={hp:{name:"Vitality",icon:"heart",per:"+15 max HP",stat:"hp",amt:15},speed:{name:"Sneakers",icon:"shoe",per:"+8% move speed",stat:"speed",amt:.08},armor:{name:"Riot Vest",icon:"shield",per:"+1 armor",stat:"armor",amt:1},regen:{name:"First Aid",icon:"greenheart",per:"Heal 0.3 HP a second",stat:"regen",amt:.3},magnet:{name:"Magnet",icon:"magnet",per:"+30% pickup range",stat:"magnet",amt:.3},xp:{name:"Quick Learner",icon:"starf",per:"+10% XP gained",stat:"xp",amt:.1},luck:{name:"Lucky Dice",icon:"dice",per:"+10% luck (crits, drops)",stat:"luck",amt:.1},cd:{name:"Energy Drink",icon:"timer",per:"Weapon 7% quicker",stat:"cd",amt:.07},area:{name:"Gasoline",icon:"area",per:"Weapon 10% bigger",stat:"area",amt:.1},coins:{name:"Pocket Lining",icon:"coin",per:"+10% coins",stat:"coins",amt:.1},might:{name:"Brass Knuckles",icon:"muscle",per:"+10% damage",stat:"might",amt:.1}},Zf=5,Nr={walker:{hp:10,spd:1.9,dmg:6,xp:1,scale:1,tint:[.85,.95,.85],anim:"walk",r:.45},runner:{hp:7,spd:3.9,dmg:5,xp:1,scale:.92,tint:[1.15,.7,.65],anim:"run",r:.42},tank:{hp:70,spd:1.25,dmg:14,xp:5,scale:1.6,tint:[.8,.62,1.05],anim:"walk",r:.75,kbRes:.8},spitter:{hp:14,spd:1.7,dmg:5,xp:2,scale:1,tint:[.6,1.25,.45],anim:"walk",r:.45,ranged:1},swarm:{hp:3,spd:3.3,dmg:3,xp:1,scale:.6,tint:[1,.9,.55],anim:"run",r:.3},crawler:{hp:18,spd:1.5,dmg:7,xp:2,scale:1,tint:[.8,.95,.75],anim:"crawl",model:"zombieB",r:.45,kbRes:.5},leaper:{hp:16,spd:2.3,dmg:9,xp:2,scale:1,tint:[1,1,1],anim:"walk",model:"ninja",r:.45},bloater:{hp:24,spd:2,dmg:6,xp:3,scale:1.15,tint:[1,1,1],anim:"walk",model:"slime",r:.6},ghost:{hp:20,spd:2.7,dmg:6,xp:3,scale:1,tint:[.9,.95,1.1],anim:"fast_flying",model:"ghost",r:.45},screamer:{hp:34,spd:1.6,dmg:5,xp:4,scale:1,tint:[1,1,1],anim:"walk",model:"alien",r:.5},brute:{hp:160,spd:1.3,dmg:18,xp:8,scale:1.25,tint:[1,1,1],anim:"walk",model:"orc",r:.7,kbRes:1,armor:.5},elite:{hp:260,spd:2.3,dmg:16,xp:25,scale:1.45,tint:[1.6,1.25,.4],anim:"run",r:.7,kbRes:.9,elite:1}},Ua=[{at:300,name:"The Rotten Giant",hp:2600,kind:"giant"},{at:600,name:"The Plague Witch",hp:5500,kind:"witch"},{at:900,name:"The Rotten Giant II",hp:11e3,kind:"giant"}],Na=1200,Xs={hp:{name:"Tough",icon:"heart",per:"+10 max HP",max:5,cost:n=>60+n*60},might:{name:"Strong",icon:"muscle",per:"+5% damage",max:5,cost:n=>80+n*80},magnet:{name:"Reach",icon:"magnet",per:"+10% pickup range",max:5,cost:n=>50+n*50},greed:{name:"Greedy",icon:"coin",per:"+10% coins",max:5,cost:n=>70+n*70},luck:{name:"Lucky",icon:"dice",per:"+3% crit chance",max:5,cost:n=>70+n*70},soul:{name:"Soul Pouch",icon:"essence",per:"+6% essence",max:5,cost:n=>80+n*80}},ac=120,Vl="survivorHorde.save",Jf=1,Qf=()=>({coins:0,unlocked:["riley","nyx","maya"],best:0,runs:0,kills:0,bosses:0,secrets:0,pulls:0,pity:0,perks:{},shards:0,sound:1,music:1,seenHint:0,stash:{scrap:0,items:{}},stashWorth:0,extracts:0,lostRuns:0,essence:0,forge:{pistol:1,bat:1,aura:1},sanctum:{},lastSpell:"pistol",saver:null,mig6:1,mig7:1,mats:{wood:8,cloth:3},base:{},lastGirl:"riley"});let k=Qf();function Eb(){try{/[?&]reset=1/.test(location.search)&&localStorage.removeItem(Vl);const n=localStorage.getItem(Vl);if(n){const e=JSON.parse(n);e&&e.v===Jf&&e.data&&(k=Object.assign(Qf(),e.data),e.data.mig6||(k.mig6=0),e.data.mig7||(k.mig7=0))}}catch{}return k}function zt(){try{localStorage.setItem(Vl,JSON.stringify({v:Jf,data:k}))}catch{}}let le=null,ki=null,qn=null,wh=null,oc=!0,ep=!0,Wl=0,Oi=null;const bl={},In={active:0,peak:0,played:0,dropped:0},tp=.5,Tb=6,wb=9,Ab=28;let Ud=0;const Rb=In;function np(n){oc=!!n,ki&&ki.gain.setTargetAtTime(oc?tp:0,le.currentTime,.05)}function ip(n){ep=!!n,le&&Oi&&qn.gain.setTargetAtTime(Rh(),le.currentTime,.3)}function Ah(){if(le){le.state==="suspended"&&le.resume().catch(()=>{});return}const n=window.AudioContext||window.webkitAudioContext;if(n)try{le=new n,ki=le.createGain(),ki.gain.value=oc?tp:0;const e=le.createBiquadFilter();e.type="lowpass",e.frequency.value=2600,e.Q.value=.4;const t=le.createDynamicsCompressor();t.threshold.value=-22,t.knee.value=24,t.ratio.value=4,t.attack.value=.02,t.release.value=.25,ki.connect(e),e.connect(t),t.connect(le.destination),qn=le.createGain(),qn.gain.value=0,qn.connect(ki);const i=Math.floor(le.sampleRate*2),s=le.createBuffer(1,i,le.sampleRate),r=s.getChannelData(0);let a=0;for(let o=0;o<i;o++)a=(a+.02*(Math.random()*2-1))/1.02,r[o]=a*3.5;wh=s}catch{le=null}}function Cb(){le&&le.state==="running"&&le.suspend().catch(()=>{})}function Lb(){le&&le.state==="suspended"&&le.resume().catch(()=>{})}function ct(n,e,t,i,s,r,a,o=0){const c=le.currentTime+o,l=le.createOscillator(),h=le.createBiquadFilter(),u=le.createGain();return l.type=n,l.frequency.setValueAtTime(e,c),t!==e&&l.frequency.exponentialRampToValueAtTime(t,c+i),h.type="lowpass",h.frequency.value=r,h.Q.value=.3,u.gain.setValueAtTime(1e-4,c),u.gain.linearRampToValueAtTime(a,c+s),u.gain.exponentialRampToValueAtTime(1e-4,c+i),l.connect(h),h.connect(u),u.connect(ki),l.start(c),l.stop(c+i+.05),l}function ws(n,e,t,i,s,r){const a=le.currentTime,o=le.createBufferSource(),c=le.createBiquadFilter(),l=le.createBiquadFilter(),h=le.createGain();return o.buffer=wh,c.type="bandpass",c.Q.value=.7,c.frequency.setValueAtTime(t,a),c.frequency.exponentialRampToValueAtTime(i,a+n),l.type="lowpass",l.frequency.value=s,h.gain.setValueAtTime(1e-4,a),h.gain.linearRampToValueAtTime(r,a+e),h.gain.exponentialRampToValueAtTime(1e-4,a+n),o.connect(c),c.connect(l),l.connect(h),h.connect(ki),o.start(a,Math.random()*1.5,n+.05),o}const Pn=(n,e=.08)=>n*(1+(Math.random()*2-1)*e),Pb={hit:[120,0,()=>[ct("sine",Pn(150),70,.14,.012,500,.3)]],pop:[90,0,()=>[ct("sine",Pn(300),150,.11,.01,650,.2)]],shot:[150,0,()=>[ws(.14,.04,700,320,900,.1)]],swing:[140,0,()=>[ws(.26,.07,380,900,1100,.2)]],gem:[55,0,()=>[ct("sine",Pn(520,.12),Pn(780,.12),.09,.012,1500,.13)]],coin:[70,0,()=>[ct("sine",Pn(660,.06),Pn(990,.06),.13,.015,1700,.15),ct("sine",Pn(990,.06),Pn(1320,.06),.1,.02,1700,.05,.05)]],hurt:[160,1,()=>[ct("sine",120,55,.22,.015,380,.34)]],boom:[160,1,()=>[ct("sine",90,38,.45,.01,260,.38),ws(.4,.02,260,110,420,.25)]],lvl:[300,2,()=>[[392,0],[494,.09],[587,.18],[784,.27]].map(([n,e],t)=>ct("sine",n,n,1.1-t*.05,.05,1800,.11,e)).concat([ct("triangle",196,196,1.2,.08,700,.06)])],chest:[300,2,()=>[[330,0],[440,.12],[554,.24],[660,.36]].map(([n,e])=>ct("sine",n,n,1.2,.06,1700,.11,e)).concat([ct("triangle",165,165,1.3,.09,700,.06)])],boss:[900,2,()=>[ct("sine",62,46,1.4,.35,220,.32),ct("sine",93,70,1.2,.4,260,.14)]],zap:[110,0,()=>[ct("triangle",Pn(1400,.08),600,.12,.004,3200,.05),ws(.1,.01,2400,1200,4e3,.04)]],spell:[120,0,()=>[ct("sine",Pn(520,.06),780,.22,.01,1800,.07),ct("sine",Pn(1040,.06),1300,.18,.02,2400,.03,.03)]],skill:[300,2,()=>[[392,0],[523,.05],[659,.1]].map(([n,e])=>ct("sine",n,n*1.01,.5,.01,2e3,.09,e)).concat([ws(.4,.05,300,1400,1800,.12)])],ess:[45,0,()=>[ct("sine",Pn(1320,.06),1500,.08,.004,3e3,.035)]],tick:[55,0,()=>[ct("sine",Pn(1180,.03),1180,.05,.004,2200,.05)]],chime0:[80,0,()=>[ct("sine",660,660,.35,.008,2e3,.09)]],chime1:[80,0,()=>[ct("sine",660,660,.4,.008,2e3,.09),ct("sine",880,880,.45,.01,2e3,.07,.07)]],chime2:[120,1,()=>[[659,0],[784,.07],[988,.14]].map(([n,e])=>ct("sine",n,n,.6,.01,2200,.09,e))],chime3:[200,2,()=>[[659,0],[784,.07],[988,.14],[1319,.21]].map(([n,e])=>ct("sine",n,n,.8,.01,2400,.09,e)).concat([ct("triangle",330,330,1,.05,900,.05)])],chime4:[300,2,()=>[[784,0],[988,.07],[1175,.14],[1568,.21],[1976,.3]].map(([n,e])=>ct("sine",n,n,1.1,.01,2600,.08,e)).concat([ct("triangle",392,392,1.4,.08,900,.06)])],extract:[900,2,()=>[ct("sine",220,660,1.3,.3,1400,.16),ct("sine",330,990,1.3,.35,1600,.08),ws(1.2,.5,200,1400,1600,.12)]],die:[500,2,()=>[ct("sine",260,90,.5,.03,500,.3),ws(.4,.05,300,120,450,.1)]]};function qe(n){if(!le||!oc||le.state!=="running")return;const e=Pb[n];if(!e)return;const t=performance.now();if(bl[n]&&t-bl[n]<e[0]){In.dropped++;return}if(e[1]===0&&t-Ud<Ab){In.dropped++;return}const i=e[1]?wb:Tb;if(In.active>=i){In.dropped++;return}bl[n]=t,Ud=t;let s;try{s=e[2]()}catch{return}In.played++,In.active+=s.length,In.active>In.peak&&(In.peak=In.active),s.forEach(r=>{r.onended=()=>{In.active=Math.max(0,In.active-1);try{r.disconnect()}catch{}}})}let Mn=null,sp=.6,Xl=.6,Tn=null,Ii=0,Fo=0;const jr={notes:0,groans:0,rustles:0,running:!1},Ib=72,jo=60/Ib/2,Nd=[{root:55,pad:[220,261.6,329.6,392],mel:[440,523.3,587.3,659.3,784]},{root:43.65,pad:[174.6,220,261.6,329.6],mel:[440,523.3,659.3,698.5,880]},{root:65.4,pad:[196,261.6,329.6,392],mel:[392,523.3,587.3,659.3,784]},{root:49,pad:[196,246.9,293.7,329.6],mel:[392,493.9,587.3,659.3,784]}];function Rh(){return ep?sp*.42:0}function rp(n,e){if(n!=null&&(sp=Math.max(0,Math.min(1,n))),e!=null&&(Xl=Math.max(0,Math.min(1,e))),!le)return;const t=le.currentTime;Oi&&qn.gain.setTargetAtTime(Rh(),t,.3),Tn&&Mn.gain.setTargetAtTime(Xl*.55,t,.3)}function Oo(n,e,t,i,s,r,a=.01){const o=le.createOscillator(),c=le.createGain();o.type=s,o.frequency.value=n,c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(i,e+a),c.gain.exponentialRampToValueAtTime(1e-4,e+t),o.connect(c),c.connect(r),o.start(e),o.stop(e+t+.05),o.onended=()=>{o.disconnect(),c.disconnect()}}function kd(){if(!le||le.state!=="running"||!Oi)return;const n=le.currentTime+.7;for(Ii<le.currentTime&&(Ii=le.currentTime+.05);Ii<n;){const e=Math.floor(Fo/8),t=Nd[Math.floor(e/2)%Nd.length],i=Fo%16,s=Oi.lp;if(i===0&&t.pad.forEach((r,a)=>Oo(r,Ii+a*.06,jo*16+1.5,.045,"sine",s,1.6)),(i===0||i===8)&&Oo(t.root*2,Ii,jo*7,.11,"sine",s,.04),Math.random()<(i%2?.22:.42)){const r=t.mel[Math.floor(Math.random()*t.mel.length)];Oo(r,Ii,1.6,.05,"sine",s,.006),Oo(r*2,Ii,.6,.012,"triangle",s,.004),jr.notes++}Ii+=jo*(Fo%2?.92:1.08),Fo++}}function Db(){if(!le||!Tn||le.state!=="running")return;const n=le.currentTime;if(n>=Tn.groanAt){Tn.groanAt=n+9+Math.random()*12,jr.groans++;const e=le.createOscillator(),t=le.createOscillator(),i=le.createGain(),s=le.createBiquadFilter(),r=le.createBiquadFilter(),a=le.createGain(),o=le.createStereoPanner?le.createStereoPanner():null,c=80+Math.random()*45;e.type="triangle",e.frequency.setValueAtTime(c,n),e.frequency.linearRampToValueAtTime(c*.78,n+2.2),t.frequency.value=5+Math.random()*2,i.gain.value=3,t.connect(i),i.connect(e.frequency),s.type="bandpass",s.frequency.setValueAtTime(520,n),s.frequency.linearRampToValueAtTime(380,n+2.2),s.Q.value=2.5,r.type="lowpass",r.frequency.value=650,a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(.16,n+.7),a.gain.exponentialRampToValueAtTime(1e-4,n+2.4),e.connect(s),s.connect(r),r.connect(a),o?(o.pan.value=Math.random()*1.6-.8,a.connect(o),o.connect(Mn)):a.connect(Mn),e.start(n),t.start(n),e.stop(n+2.5),t.stop(n+2.5),e.onended=()=>{[e,t,i,s,r,a,o].forEach(l=>l&&l.disconnect())}}if(n>=Tn.rustleAt){Tn.rustleAt=n+3+Math.random()*5,jr.rustles++;const e=le.createBufferSource(),t=le.createBiquadFilter(),i=le.createGain(),s=le.createStereoPanner?le.createStereoPanner():null;e.buffer=Tn.pink,e.playbackRate.value=.9+Math.random()*.3,t.type="bandpass",t.frequency.value=900+Math.random()*700,t.Q.value=.8;const r=.4+Math.random()*.5;i.gain.setValueAtTime(1e-4,n),i.gain.linearRampToValueAtTime(.07,n+r*.4),i.gain.exponentialRampToValueAtTime(1e-4,n+r),e.connect(t),t.connect(i),s?(s.pan.value=Math.random()*1.8-.9,i.connect(s),s.connect(Mn)):i.connect(Mn),e.start(n,Math.random()),e.stop(n+r+.05),e.onended=()=>{[e,t,i,s].forEach(a=>a&&a.disconnect())}}}function Ub(){if(Tn||!le)return;const n=le.currentTime;Mn||(Mn=le.createGain(),Mn.gain.value=0,Mn.connect(ki));const e=Math.floor(le.sampleRate*3),t=le.createBuffer(1,e,le.sampleRate),i=t.getChannelData(0);let s=0,r=0,a=0;for(let v=0;v<e;v++){const M=Math.random()*2-1;s=.997*s+M*.029,r=.985*r+M*.032,a=.95*a+M*.048,i[v]=(s+r+a)*.9}const o=le.createBufferSource();o.buffer=wh,o.loop=!0;const c=le.createBiquadFilter();c.type="bandpass",c.frequency.value=380,c.Q.value=.7;const l=le.createGain();l.gain.value=.5;const h=le.createOscillator(),u=le.createGain();h.frequency.value=.06,u.gain.value=180,h.connect(u),u.connect(c.frequency);const d=le.createOscillator(),f=le.createGain();d.frequency.value=.043,f.gain.value=.25,d.connect(f),f.connect(l.gain),o.connect(c),c.connect(l),l.connect(Mn);const x=le.createBufferSource();x.buffer=t,x.loop=!0;const g=le.createBiquadFilter();g.type="highpass",g.frequency.value=900;const m=le.createBiquadFilter();m.type="lowpass",m.frequency.value=3200;const p=le.createGain();p.gain.value=.09,x.connect(g),g.connect(m),m.connect(p),p.connect(Mn),[o,h,d,x].forEach(v=>v.start(n)),Tn={rg:p,pink:t,loops:[o,h,d,x],nodes:[c,l,u,f,g,m,p],groanAt:n+4,rustleAt:n+2},Mn.gain.cancelScheduledValues(n),Mn.gain.setTargetAtTime(Xl*.55,n,2.5)}function Nb(){if(!Tn)return;const n=Tn;Tn=null,Mn.gain.cancelScheduledValues(le.currentTime),Mn.gain.setTargetAtTime(0,le.currentTime,.5),setTimeout(()=>{try{n.loops.forEach(e=>e.stop()),n.nodes.forEach(e=>e.disconnect())}catch{}},2600)}function kb(n){le&&Tn&&Tn.rg.gain.setTargetAtTime(.025+.13*n,le.currentTime,1.5)}function Fb(){if(!le||(Ub(),Oi))return;const n=le.createBiquadFilter();n.type="lowpass",n.frequency.value=1900,n.Q.value=.3;const e=le.createDelay(1),t=le.createGain(),i=le.createBiquadFilter(),s=le.createGain();e.delayTime.value=jo*3,t.gain.value=.32,i.type="lowpass",i.frequency.value=1100,s.gain.value=.35,n.connect(qn),n.connect(e),e.connect(i),i.connect(t),t.connect(e),i.connect(s),s.connect(qn),Oi={lp:n,extra:[e,t,i,s]},jr.running=!0,Ii=0,qn.gain.cancelScheduledValues(le.currentTime),qn.gain.setValueAtTime(0,le.currentTime),qn.gain.setTargetAtTime(Rh(),le.currentTime,2.5),clearInterval(Wl),Wl=setInterval(()=>{kd(),Db()},250),kd()}function Ob(){if(clearInterval(Wl),jr.running=!1,!le||(Nb(),!Oi))return;const n=Oi;Oi=null,qn.gain.cancelScheduledValues(le.currentTime),qn.gain.setTargetAtTime(0,le.currentTime,.5),setTimeout(()=>{try{n.lp.disconnect(),n.extra.forEach(e=>e.disconnect())}catch{}},2600)}function zb(){Ob()}const Pe=55,Fi={x0:-3,x1:3,z:-Pe},kt={cx:0,cz:-72,hw:8.5,hd:5.5},Cr={hw:2.6,z0:-66.5};function Bb(n){let e=n>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}const ap={value:0},ka={onLoad:null},kr={},op=new vh;function Kt(n){if(kr[n])return kr[n];const e=op.load("art/tex/"+n+".webp",()=>ka.onLoad&&ka.onLoad());return e.wrapS=e.wrapT=xs,e.colorSpace=St,e.anisotropy=2,kr[n]=e}let zo=null;function cp(){if(zo)return zo;const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,31);return t.addColorStop(0,"rgba(0,0,0,0.85)"),t.addColorStop(.6,"rgba(0,0,0,0.45)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),zo=new Ys(n),zo}function lp(n,e="town"){const t=new Un;n.add(t);const i=e==="chapel"?[-44,-32]:[44,44],s={colliders:[],props:[],root:t,map:e,shrinePos:i,lamps:[],crowSpots:[]};if(s.hemi=new jf(13162751,3820080,1.5),t.add(s.hemi),s.sun=new bh(16773341,1.35),s.sun.position.set(-8,20,10),t.add(s.sun),n.fog=new bc(1709092,40,75),n.background=new we(1709092),!kr.ground){const U=op.load("art/tex/grass.webp",()=>ka.onLoad&&ka.onLoad());U.wrapS=U.wrapT=xs,U.colorSpace=St,U.anisotropy=4,U.repeat.set(44,44),kr.ground=U}const r=kr.ground,a=new nt(new Nn(260,260),new on({map:r,color:e==="chapel"?9091252:16777215}));a.rotation.x=-Math.PI/2,a.matrixAutoUpdate=!1,a.updateMatrix(),t.add(a);const o=new nt(new Nn(kt.hw*2+1,kt.hd*2+1+11),new on({color:4011088}));o.rotation.x=-Math.PI/2,o.position.set(0,.01,kt.cz+5.5),t.add(o);const c=Bb(7),l=new ze,h=new Qt,u=new F,d=new F,f=new F(0,1,0),x={},g=(U,B,O,V,X,ce,xe,Ee=0,oe)=>{(x[U]=x[U]||[]).push([B,O,V,X,ce,xe,Ee,oe])},m=(U,B,O)=>Math.hypot(U,B)<9+O||Math.hypot(U-i[0],B-i[1])<7||Math.abs(U)<7&&B<-46?!1:!s.colliders.some(V=>Math.hypot(V.x-U,V.z-B)<V.r+O+2.2),p=(U,B,O,V=4)=>{for(let X=0;X<U;X++){let ce,xe,Ee=0;do ce=(c()*2-1)*(Pe-V),xe=(c()*2-1)*(Pe-V),Ee++;while(!m(ce,xe,B)&&Ee<40);Ee<40&&O(ce,xe,X)}},v=U=>U[Math.floor(c()*U.length)],M=(U,B,O,V)=>{const X=.8+c()*.6;S(U,B,1.8*X),O===0?(g("trunk",U,.9*X,B,.24,1.8*X,.24,0,9071186),g("leaf",U,2.5*X,B,1.5*X,1.3*X,1.5*X,c()*3,v(V.leaf)),g("leaf",U+.5,3.1*X,B-.3,.9*X,.8*X,.9*X,c()*3,v(V.leaf))):O===1?(g("trunk",U,.6*X,B,.2,1.2*X,.2,0,8018504),g("canopy",U,2.2*X,B,1.3*X,2.6*X,1.3*X,0,v(V.pine)),g("canopy",U,3.3*X,B,.9*X,1.8*X,.9*X,0,v(V.pine))):(g("trunk",U,1.1*X,B,.16,2.2*X,.16,0,15788256),g("leaf",U,2.8*X,B,1*X,1.4*X,1*X,c()*3,v(V.birch))),s.colliders.push({x:U,z:B,r:.55}),s.crowSpots.push([U+1.1,B+.8])},S=(U,B,O)=>g("shadow",U+O*.25,.035,B+O*.2,O,1,O,0,16777215),N=(U,B,O,V)=>{O>.6&&S(U,B,O*1.3),g("rock",U,O*.45,B,O,O*.8,O*1.1,c()*3,V),O>.8&&s.colliders.push({x:U,z:B,r:O*.9})},R=(U,B,O)=>{g("cyl",U,.45,B,.32,.9,.32,0,3814720),g("cyl",U,.95,B,.55,.2,.55,0,5591134),g("glow",U,1.25,B,.42,.5,.42,c()*3,O),s.lamps.push([U,B]),s.colliders.push({x:U,z:B,r:.6})},L=(U,B,O,V,X)=>{S(U,B,3.4),g("stoneb",U,.35,B,3.6,.7,3,O,11577504),g("woodb",U,1.45,B,3.4,1.6,2.8,O,V),g("roof",U,3.2,B,2.9,1.9,2.6,O+Math.PI/4,X),g("box",U+Math.sin(O)*1.42,.7,B+Math.cos(O)*1.42,.8,1.4,.1,O,3810328),g("glow",U+Math.sin(O+.9)*1.5,1.4,B+Math.cos(O+.9)*1.5,.35,.35,.08,O,16762992),s.colliders.push({x:U,z:B,r:2.1})},q=(U,B,O,V)=>{S(U,B,3.2),g("tower",U,3,B,1.6,6,1.6,0,O),g("tower",U,6.2,B,1.9,.6,1.9,0,O),g("roofc",U,7.8,B,2.1,2.8,2.1,0,V),s.colliders.push({x:U,z:B,r:2})},b=(U,B,O)=>{for(const[V,X,ce,xe]of[[0,-3.2,7,.9],[-3.2,0,.9,7],[3.2,.8,.9,5.4]]){const Ee=2.2+c()*2;g("stoneb",U+V,Ee/2,B+X,ce,Ee,xe,0,O),s.colliders.push({x:U+V,z:B+X,r:Math.max(ce,xe)*.45})}g("tower",U-3.4,3,B-3.4,1.3,6,1.3,0,O),S(U,B,5),s.colliders.push({x:U-3.4,z:B-3.4,r:1.3}),g("box",U-.5,.25,B+2,1.2,.5,.9,.4,O)},w=(U,B,O)=>{for(let V=0;V<7;V++){const X=Math.PI*(.05+V/6*.9);g("rock",U+Math.cos(X)*2.4,.8+Math.sin(X)*1.3,B-.4-Math.sin(X)*.8,1.2,1.1,1.2,V,O)}g("disc",U,.02,B+.1,1.9,.02,1.3,0,328456),g("box",U,1,B-1.2,3,2,.4,0,657168),s.colliders.push({x:U,z:B-1,r:2.6}),s.caves=(s.caves||[]).concat([[U,B+1.5]])},J=(U,B,O,V)=>{for(let X=0;X<O;X++){const ce=U+(c()-.5)*6,xe=B+(c()-.5)*6;Math.hypot(ce,xe)<3||(g("box",ce,.18,xe,.16,.16,.16,c()*3,v(V)),g("tuft",ce,.09,xe,.06,.18,.06,0,4160058))}},D=(U,B,O,V)=>{g("disc",U,.025,B,O+.6,.02,(O+.6)*.8,0,6969914),g("water",U,.04,B,O,.02,O*.8,0,V);for(let X=0;X<8;X++){const ce=X/8*6.283;N(U+Math.cos(ce)*(O+.6),B+Math.sin(ce)*(O+.6)*.8,.35+c()*.3,9079440)}s.colliders.push({x:U,z:B,r:O*.85})},K=(U,B,O,V,X,ce=2.6)=>{const xe=Math.hypot(O-U,V-B),Ee=Math.ceil(xe/3);for(let oe=0;oe<=Ee;oe++){const ot=oe/Ee,Ke=U+(O-U)*ot+(c()-.5)*.8,Ge=B+(V-B)*ot+(c()-.5)*.8;g("path",Ke,.015,Ge,ce*(.8+c()*.3),.01,ce*(.8+c()*.3),c()*3,X)}},I=(U,B,O,V)=>{const X=Math.hypot(O-U,V-B),ce=Math.atan2(O-U,V-B),xe=Math.floor(X/2);for(let Ee=0;Ee<=xe;Ee++){const oe=Ee/xe;g("box",U+(O-U)*oe,.5,B+(V-B)*oe,.18,1,.18,0,8018490)}g("box",(U+O)/2,.7,(B+V)/2,.08,.1,X,ce,9071172),g("box",(U+O)/2,.4,(B+V)/2,.08,.1,X,ce,9071172)};if(e!=="chapel"){const U={leaf:[4164154,5216836,6989898,3111488,9087034],pine:[2779722,3103300,3832400],birch:[13154378,10141770,14191162]};K(-Pe,6,Pe,-4,9071176),K(-2,-Pe+2,4,Pe,9071176),K(0,0,38,36,8019520,2);for(let O=0;O<22;O++){const V=-Pe+4+O*4.8,X=30+Math.sin(O*.5)*5;if(Math.abs(V-4)<3.2){g("woodb",V,.22,X,4.2,.18,3.6,0,13148288),g("woodb",V,.55,X-1.8,4.2,.5,.15,0,11042912),g("woodb",V,.55,X+1.8,4.2,.5,.15,0,11042912);continue}g("water",V,.03,X,3,.02,2.4,0,3832504),O%3===0&&s.colliders.push({x:V,z:X,r:.01})}D(-30,-28,5,4163272),D(34,-12,3.2,4887248),L(-24,14,.3,13152394,10111546),L(-14,22,-.4,14207136,4876954),L(22,10,1.2,12624e3,9058906),L(14,-24,.2,13678736,5933642),b(-34,40,9077908),q(40,-36,10130080,5913210),w(-46,-6,6972528);for(const[O,V]of[[-10,-10],[10,10],[-20,-2],[20,-6],[0,22],[2,-22],[-36,24],[36,22],[-12,38],[26,-40],[-42,-40],[44,4]])R(O,V,16752704);for(const[O,V]of[[18,30],[-40,10],[28,-26]])g("box",O,.6,V,1.6,.8,3,.3,8018490),g("cyl",O-.9,.45,V-1,.45,.12,.45,0,3811872),g("cyl",O+.9,.45,V+1,.45,.12,.45,0,3811872),s.colliders.push({x:O,z:V,r:1.6});for(const[O,V]of[[-2,14],[8,-8],[-30,0]])g("cyl",O,1.4,V,.08,2.8,.08,0,5917242),g("box",O+.5,2.2,V,.9,1.2,.05,0,v([12073546,3824312,14198842])),s.colliders.push({x:O,z:V,r:.3});const B=[[40,47],[47,40],[49,48],[38,41],[43,37],[36,48],[50,35]];for(const[O,V]of B)M(O,V,Math.floor(c()*3),U);p(34,.8,(O,V)=>M(O,V,Math.floor(c()*3),U)),p(26,.5,(O,V)=>{g("ball",O,.4,V,.8+c()*.4,.6,.8+c()*.4,c()*3,v([4160058,4885056,3107386])),c()<.5&&g("box",O+.3,.75,V,.12,.12,.12,0,v([14696538,15781952,6332671]))}),p(20,.6,(O,V)=>N(O,V,.4+c()*.8,v([9079440,8025216,10130570]))),p(10,3,(O,V)=>J(O,V,14,[16734842,16765002,8040703,16777215,13660415])),p(6,1,(O,V)=>{g("glow",O,.6,V,.35,1.2,.35,c()*3,11563263),g("glow",O+.4,.35,V+.2,.22,.7,.22,c()*3,7391487),s.colliders.push({x:O,z:V,r:.5})}),I(-30,8,-18,8),I(18,4,28,4),I(8,-18,20,-18)}else{const U={leaf:[2779770,3824266,2783850],pine:[2050634,2379850],birch:[6982328,9071288]};K(-Pe,-2,Pe,4,5918792),K(0,-Pe+2,-4,Pe,5918792);for(let V=0;V<22;V++){const X=-Pe+4+V*4.8,ce=30+Math.sin(V*.6)*4;if(Math.abs(X-2)<3.2){g("box",ce,.22,X,3.6,.18,4.2,0,5920096);continue}g("water",ce,.03,X,2.4,.02,3,0,2775690)}const B=[9079448,8027274,9736352,7237760];for(let V=-40;V<=20;V+=6)for(let X=-38;X<=40;X+=7){if(c()<.45)continue;const ce=V+(c()-.5)*2,xe=X+(c()-.5)*2;if(!m(ce,xe,.6))continue;const Ee=B[Math.floor(c()*4)],oe=c();oe<.5?(g("box",ce,.55,xe,.9,1.1,.25,(c()-.5)*.3,Ee),g("box",ce,.06,xe+.7,.8,.12,1.2,0,3103306)):oe<.75?(g("box",ce,.8,xe,.2,1.6,.2,0,Ee),g("box",ce,1.15,xe,.9,.2,.2,0,Ee)):(g("box",ce,.35,xe,1.2,.7,2,0,Ee),g("box",ce,.75,xe,1,.12,1.8,0,11052212)),s.colliders.push({x:ce,z:xe,r:.55})}for(const[V,X]of[[-30,20],[12,26],[-26,-30],[16,-22]])m(V,X,2.6)&&(S(V,X,3.6),g("stoneb",V,1.7,X,4,3.4,4,0,9078938),g("roof",V,4.1,X,3.4,1.6,3.4,Math.PI/4,8030904),g("box",V,.9,X+2.05,1.4,1.8,.1,0,1841186),g("glow",V,2.2,X+2.1,.3,.3,.06,0,8382719),s.colliders.push({x:V,z:X,r:2.8}));q(-44,36,6973560,2767450),w(44,40,5920872),b(-40,-8,7236732);const O=[[-40,-36],[-47,-28],[-49,-38],[-38,-26],[-43,-42],[-36,-40]];for(const[V,X]of O)M(V,X,Math.floor(c()*3),U);p(22,.8,(V,X)=>M(V,X,Math.floor(c()*3),U)),p(20,.5,(V,X)=>g("ball",V,.35,X,.7+c()*.4,.5,.7+c()*.4,c()*3,v([2775642,3824234,3099226]))),p(18,.6,(V,X)=>N(V,X,.4+c()*.8,v([6974074,5921386]))),p(10,3,(V,X)=>J(V,X,10,[10479871,13148415,16777215])),p(10,1,(V,X)=>{g("glow",V,.6,X,.35,1.2,.35,c()*3,8382719),g("glow",V+.4,.35,X+.2,.22,.7,.22,c()*3,11569919),s.colliders.push({x:V,z:X,r:.5})});for(const[V,X]of[[-18,-18],[18,-18],[-18,18],[8,18],[0,26],[0,-26],[-34,4],[20,-4],[-8,40],[10,-40]])R(V,X,7330047);g("stoneb",0,3.6,-Pe-3,24,1.6,4,0,9078424),g("stoneb",0,5.5,-Pe-4,3,8,3,0,9407132),g("cone",0,10.5,-Pe-4,2.4,3,2.4,0,2898006)}for(let U=0;U<44;U++){const B=U/44*6.283,O=Pe+7+c()*8,V=2+c()*4;g("mound",Math.cos(B)*O*1.05,0,Math.sin(B)*O*1.05,7+c()*5,V,7+c()*5,c()*3,e==="chapel"?8036512:13689016)}p(7,3.2,(U,B)=>{const O=2.6+c()*1.2;g("mound",U,0,B,O,.9+c()*.5,O*(.8+c()*.4),c()*3,e==="chapel"?8036512:13689016),s.colliders.push({x:U,z:B,r:O*.75}),c()<.6&&N(U+.6,B-.4,.7,e==="chapel"?9079450:11052186)},8);const z=e==="chapel"?[3107418,3832426,2775642]:[5939264,6991946,4886584,9089088];for(let U=0;U<380;U++){const B=(c()*2-1)*(Pe-1),O=(c()*2-1)*(Pe-1);if(Math.hypot(B,O)<4)continue;const V=.35+c()*.45;g("tuft",B,V/2,O,.18+c()*.12,V,.18+c()*.12,c()*3,v(z))}for(let U=0;U<60;U++){const B=(c()*2-1)*(Pe-2),O=(c()*2-1)*(Pe-2),V=.15+c()*.3;g("rock",B,V*.3,O,V,V*.6,V*1.2,c()*3,e==="chapel"?8026760:10130570)}for(let U=-Pe;U<=Pe;U+=2.5)for(const[B,O,V]of[[U,Pe,0],[U,-Pe,0],[Pe,U,Math.PI/2],[-Pe,U,Math.PI/2]])O===-Pe&&B>Fi.x0-1&&B<Fi.x1+1||(g("box",B,.9,O,.25,1.8,.25,0,e==="chapel"?4867152:6965810),g("box",B+(V?0:1.25),1.2,O+(V?1.25:0),2.5,.12,.08,V,8018490),g("box",B+(V?0:1.25),.6,O+(V?1.25:0),2.5,.12,.08,V,8018490));const H=e==="chapel"?10131112:13154472,Q=-8.5-.5,y=kt.hw+.5,C=kt.cz-kt.hd-.5,W=kt.cz+kt.hd+.5;g("stoneb",0,1.2,C,y-Q+1,2.4,1,0,H),g("stoneb",Q,1.2,kt.cz,1,2.4,W-C,0,H),g("stoneb",y,1.2,kt.cz,1,2.4,W-C,0,H),g("stoneb",(Q-Cr.hw)/2-.5,1.2,W,-2.6-Q+1,2.4,1,0,H),g("stoneb",(y+Cr.hw)/2+.5,1.2,W,y-Cr.hw+1,2.4,1,0,H),g("stoneb",-2.6-.5,1.2,(W-Pe)/2,1,2.4,-Pe-W+1,0,H),g("stoneb",Cr.hw+.5,1.2,(W-Pe)/2,1,2.4,-Pe-W+1,0,H),g("stoneb",-8,1.4,-Pe-.6,10,2.8,1.2,0,H),g("stoneb",8,1.4,-Pe-.6,10,2.8,1.2,0,H);const Y=new Fs(1,1),se=new Nn(2,2);se.rotateX(-Math.PI/2);const $=new gh(1,12,6,0,Math.PI*2,0,Math.PI/2),ae={leaf:Y,trunk:new an(.8,1,1,7),woodb:new hn(1,1,1),stoneb:new hn(1,1,1),roof:new ui(1,1,4),roofc:new ui(1,1,10),tower:new an(1,1.05,1,12),water:new an(1,1,1,16),path:new an(1,1,1,12),shadow:se,mound:$,ball:new Fs(1,0),rock:new Sc(1,0),pyr:new ui(1,1,4),disc:new an(1,1,1,12),glow:new Xr(1,0),box:new hn(1,1,1),cyl:new an(1,1,1,8),cone:new ui(1,1,7),canopy:new ui(1,1,7),tuft:new ui(1,1,3),lamp:new hn(1,1,1)},de=new on;de.onBeforeCompile=U=>{U.uniforms.uTime=ap,U.vertexShader=`uniform float uTime;
`+U.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float hh = max(position.y + 0.5, 0.0); vec4 ipos = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0); transformed.x += sin(uTime * 1.3 + ipos.x * 0.37 + ipos.z * 0.21) * 0.1 * hh; transformed.z += cos(uTime * 1.1 + ipos.z * 0.3) * 0.07 * hh;`)};const be={leaf:"leaves",trunk:"bark",woodb:"wood",stoneb:"wall",roof:"roof",roofc:"roof",tower:"wall",water:"water",path:e==="chapel"?"stone":"dirt",rock:"rock",mound:"grass"},ye={},Le=U=>ye[U]||(ye[U]=new on(U==="leaf"?{map:Kt("leaves"),emissiveMap:Kt("leaves"),emissive:6978154}:{map:Kt(be[U])})),Fe=new $e({map:cp(),transparent:!0,depthWrite:!1,color:16777215,opacity:.55});de.map=Kt("leaves"),de.emissiveMap=Kt("leaves"),de.emissive.setHex(6978154);const Ce=new we(16777215),me=new on,Z=new $e({color:16769696}),re=new $e({color:16777215}),Te=new we;for(const[U,B]of Object.entries(x)){const O=new Yn(ae[U],U==="shadow"?Fe:be[U]?Le(U):U==="glow"?re:U==="lamp"?Z:U==="canopy"||U==="tuft"?de:me,B.length);U==="shadow"&&(O.renderOrder=1),U==="lamp"&&(s.lampMat=Z),B.forEach((V,X)=>{h.setFromAxisAngle(f,V[6]),u.set(V[0],V[1],V[2]),d.set(V[3],V[4],V[5]),l.compose(u,h,d),O.setMatrixAt(X,l),O.setColorAt(X,be[U]||U==="canopy"?Te.setHex(V[7]).lerp(Ce,U==="water"||U==="path"?.35:.5):Te.setHex(V[7]))}),O.matrixAutoUpdate=!1,t.add(O),(U==="canopy"||U==="tuft")&&((s.sway=s.sway||[]).push(O),O.userData.swayMat=de,O.userData.plainMat=me)}const Ie=document.createElement("canvas");Ie.width=128,Ie.height=64;const ue=Ie.getContext("2d");ue.fillStyle="#6a4545",ue.fillRect(0,0,128,64),ue.strokeStyle="#3a2424",ue.lineWidth=2;for(let U=0;U<64;U+=12){ue.beginPath(),ue.moveTo(0,U),ue.lineTo(128,U),ue.stroke();for(let B=U/12%2?0:12;B<128;B+=24)ue.beginPath(),ue.moveTo(B,U),ue.lineTo(B,U+12),ue.stroke()}ue.strokeStyle="#ffcf6a",ue.lineWidth=2.5,ue.beginPath(),ue.moveTo(60,0),ue.lineTo(52,20),ue.lineTo(70,34),ue.lineTo(58,64),ue.moveTo(52,20),ue.lineTo(30,30),ue.moveTo(70,34),ue.lineTo(96,40),ue.stroke();const ft=new Ys(Ie);ft.colorSpace=St,s.wall=new nt(new hn(Fi.x1-Fi.x0+.4,2.8,1.2),new on({map:ft,emissive:0})),s.wall.position.set(0,1.4,-Pe-.6),t.add(s.wall);const Be=new Un;Be.position.set(i[0],0,i[1]);const A=new on({color:9077914}),E=new nt(new hn(1.6,.5,1.6),A);E.position.y=.25,Be.add(E);const ee=new nt(new an(.35,.45,1.6,6),A);return ee.position.y=1.2,Be.add(ee),s.orb=new nt(new Fs(.32,0),new $e({color:10189823})),s.orb.position.y=2.25,Be.add(s.orb),s.shrineRing=new nt(new vi(2,2.3,32,1,0,Math.PI*2),new $e({color:10189823,transparent:!0,opacity:.5,depthWrite:!1})),s.shrineRing.rotation.x=-Math.PI/2,s.shrineRing.position.y=.03,Be.add(s.shrineRing),t.add(Be),s.shrine=Be,s.colliders.push({x:i[0],z:i[1],r:.9}),s}function zi(n,e,t){return n>=-Pe&&n<=Pe&&e>=-Pe&&e<=Pe?!0:t?Math.abs(n)<=Cr.hw&&e<-Pe+1&&e>=Cr.z0?!0:Math.abs(n-kt.cx)<=kt.hw&&e<=kt.cz+kt.hd+.5&&e>=kt.cz-kt.hd:!1}const Fd={town:[[13689087,3820076,2,16773328,1.5,1581080],[14725280,3814440,1.45,16752752,1.2,1840664],[7372992,2238522,1.2,8425680,.6,658452]],chapel:[[11852008,2771010,2.1,14215423,1.3,1318948],[12624064,3159098,1.35,12624080,1,1579048],[6324416,1844266,1.2,7377088,.55,527380]]},Od=new we,Hb=new we;function Bo(n,e,t,i){return i.setHex(n).lerp(Hb.setHex(e),t)}function zd(n,e,t){const i=document.createElement("canvas");i.width=i.height=64;const s=i.getContext("2d"),r=s.createRadialGradient(32,32,n,32,32,e);return r.addColorStop(0,`rgba(255,255,255,${t})`),r.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=r,s.fillRect(0,0,64,64),new Ys(i)}function _a(n,e,t,i){const s=new Yn(e,t,i);return s.instanceMatrix.setUsage(Dr),s.instanceColor=new Vs(new Float32Array(i*3),3),s.count=0,s.frustumCulled=!1,n.add(s),s}function Gb(n,e){const t=new ze,i=new Qt,s=new F,r=new F,a=new ea,o=new we,c={tint:0,night:0,rain:0,fx:2,W:null,stats:{rain:0,leaves:0,fog:0,crows:0,decals:0,glows:0}},l=e?80:150,h=_a(n,new hn(1,1,1),new $e({transparent:!0,opacity:.55,depthWrite:!1}),l),u=[];for(let D=0;D<l;D++)u.push({on:!1});const d=new $e({map:zd(4,31,.5),transparent:!0,opacity:.16,depthWrite:!1}),f=new Nn(1,1);f.rotateX(-Math.PI/2);const x=8,g=_a(n,f,d,x),m=[];for(let D=0;D<x;D++)m.push({x:(Math.random()-.5)*40,z:(Math.random()-.5)*40,s:9+Math.random()*8,sp:.4+Math.random()*.5});const p=new Nn(1,1);p.rotateX(-Math.PI/2);const v=new $e({map:zd(2,31,.9),transparent:!0,depthWrite:!1,blending:zs}),M=_a(n,p,v,16);M.renderOrder=1;const S=new At;S.setAttribute("position",new dt([0,0,.25,-.45,.05,-.1,0,0,-.2,0,0,.25,0,0,-.2,.45,.05,-.1,0,0,.25,0,.12,-.05,0,0,-.2],3)),S.computeVertexNormals();const N=_a(n,S,new $e({color:16777215,side:pn}),10),R=[],L=new mi(1,9);L.rotateX(-Math.PI/2);const q=e?30:50,b=_a(n,L,new $e({transparent:!0,opacity:.55,depthWrite:!1}),q);b.renderOrder=0;const w=[];let J=0;for(let D=0;D<q;D++)w.push({on:!1});return c.setWorld=D=>{if(c.W=D,c.fogObj=n.fog||c.fogObj,D.sway)for(const I of D.sway)I.material=c.saver?I.userData.plainMat:I.userData.swayMat;R.length=0;const K=D.crowSpots.slice(0,10);for(const[I,z]of K)R.push({x:I,z,y:.15,hx:I,hz:z,st:"sit",t:Math.random()*5,vx:0,vz:0,rot:Math.random()*6})},c.setFx=D=>{c.fx=D},c.saver=0,c.setSaver=D=>{if(c.saver=D?1:0,c.W&&c.W.sway)for(const K of c.W.sway)K.material=D?K.userData.plainMat:K.userData.swayMat;!D&&c.fogObj&&(n.fog=c.fogObj)},c.decal=(D,K,I,z)=>{if(c.fx<2&&J&1){J++;return}const H=w[J++%q];H.on=!0,H.x=D+(Math.random()-.5)*.3,H.z=K+(Math.random()-.5)*.3,H.s=z*(.7+Math.random()*.5),H.t=0,H.col=I},c.reset=()=>{for(const D of w)D.on=!1;for(const D of u)D.on=!1;c.rain=0},c.update=(D,K,I,z,H)=>{const Q=c.W;if(!Q)return;n.fog&&(c.fogObj=n.fog);const y=c.fogObj;c.saver||(ap.value=K);const C=Fd[Q.map]||Fd.town,W=Math.min(1,Math.max(0,I))*2,Y=Math.min(1,Math.floor(W)),se=W-Y,$=C[Y],ae=C[Y+1];Bo($[0],ae[0],se,Q.hemi.color),Bo($[1],ae[1],se,Q.hemi.groundColor),Q.hemi.intensity=$[2]+(ae[2]-$[2])*se,Bo($[3],ae[3],se,Q.sun.color),Q.sun.intensity=$[4]+(ae[4]-$[4])*se,Bo($[5],ae[5],se,y.color),c.tint>0&&(Q.hemi.color.lerp(Od.setHex(12611839),c.tint*.35),y.color.lerp(Od.setHex(2886716),c.tint*.55)),n.background.copy(y.color),n.fog=c.saver?null:y;const de=Q.map==="chapel"?30:40;y.near=de-c.night*6,y.far=de+34-c.night*8,c.night=Math.max(0,Math.min(1,(I-.55)/.35));const be=Math.sin(K*.021+(Q.map==="chapel"?1.7:0))*.5+Math.sin(K*.053)*.3+(Q.map==="chapel"?.25:0);c.rain+=((be>.25?Math.min(1,(be-.25)*2.2):0)-c.rain)*Math.min(1,D*.25);const ye=c.saver?0:Math.round(l*c.rain*(c.fx>=2?1:.5)),Le=c.saver?0:c.rain<.3?c.fx>=2?18:8:0;let Fe=0,Ce=0,me=0;for(const re of u)re.on&&(re.leaf?Ce++:Fe++);for(const re of u){if(!re.on){if(Fe<ye)re.on=!0,re.leaf=!1,Fe++;else if(Ce<Le)re.on=!0,re.leaf=!0,Ce++;else continue;re.x=z+(Math.random()-.5)*30,re.z=H-18+Math.random()*30,re.y=6+Math.random()*10,re.r=Math.random()*6}if(re.leaf?(re.y-=D*1.1,re.x+=Math.sin(K*1.7+re.r)*D*.9+D*.4,re.r+=D*2):(re.y-=D*16,re.x+=D*2.2),re.y<.05){!re.leaf&&Math.random()<.3&&c.fx>=2,re.on=!1,re.leaf?Ce--:Fe--;continue}re.leaf?(a.set(re.r,re.r*.7,0),i.setFromEuler(a),r.set(.2,.03,.13),o.setHex(Q.map==="chapel"?9083482:re.r%2>1?13138490:10115626)):(a.set(0,0,-.14),i.setFromEuler(a),r.set(.03,.55,.03),o.setHex(10466520)),s.set(re.x,re.y,re.z),t.compose(s,i,r),h.setMatrixAt(me,t),h.setColorAt(me,o),me++}if(h.count=me,h.visible=me>0,me&&(h.instanceMatrix.needsUpdate=!0,h.instanceColor.needsUpdate=!0),c.stats.rain=Fe,c.stats.leaves=Ce,me=0,c.fx>=2&&!c.saver){d.opacity=(Q.map==="chapel"?.2:.11)+c.night*.05,i.identity();for(const re of m)re.x+=re.sp*D,re.x-z>22&&(re.x-=44),re.x-z<-22&&(re.x+=44),re.z-H>16&&(re.z-=36),re.z-H<-20&&(re.z+=36),s.set(re.x,.5+me%3*.15,re.z),r.set(re.s,1,re.s*.7),t.compose(s,i,r),g.setMatrixAt(me,t),g.setColorAt(me,o.setHex(Q.map==="chapel"?13162704:12103880)),me++}g.count=me,g.visible=me>0,me&&(g.instanceMatrix.needsUpdate=!0,g.instanceColor.needsUpdate=!0),c.stats.fog=me,me=0,i.identity();const Z=Q.map==="chapel"?6277375:16762992;for(let re=0;re<Q.lamps.length&&me<16;re++){const[Te,Ie]=Q.lamps[re],ue=c.saver?1:re%4===1?(Math.sin(K*23+re)>.92?.35:1)*(.85+Math.sin(K*9+re*3)*.15):.92+Math.sin(K*2+re)*.08,ft=(.18+c.night*.62)*ue;s.set(Te,.05,Ie),r.set(7,1,7),t.compose(s,i,r),M.setMatrixAt(me,t),M.setColorAt(me,o.setHex(Z).multiplyScalar(ft)),me++}if(Q.lampMat&&Q.lampMat.color.setHex(Z).multiplyScalar(.7+c.night*.5+(c.saver?0:Math.sin(K*9)*.04)),M.count=me,M.visible=me>0,me&&(M.instanceMatrix.needsUpdate=!0,M.instanceColor.needsUpdate=!0),c.stats.glows=me,me=0,c.fx>=2&&!c.saver)for(const re of R){if(re.t+=D,re.st==="sit"){if((re.x-z)**2+(re.z-H)**2<30){re.st="fly",re.t=0;const ue=Math.hypot(re.x-z,re.z-H)||1;re.vx=(re.x-z)/ue*6,re.vz=(re.z-H)/ue*6,re.rot=Math.atan2(re.vx,re.vz)}}else re.x+=re.vx*D,re.z+=re.vz*D,re.y+=D*3.2,re.t>6&&(re.hx-z)**2+(re.hz-H)**2>200&&(re.st="sit",re.x=re.hx,re.z=re.hz,re.y=.15,re.t=0);if(re.st==="fly"&&re.y>14)continue;const Te=re.st==="fly"?.6+Math.abs(Math.sin(re.t*18))*.8:.35,Ie=re.st==="sit"?Math.max(0,Math.sin(re.t*4+re.hx))*.06:0;a.set(0,re.st==="sit"?re.rot+Math.sin(re.t*.7)*.6:re.rot,0),i.setFromEuler(a),s.set(re.x,re.y+Ie,re.z),r.set(Te,1,1),t.compose(s,i,r),N.setMatrixAt(me,t),N.setColorAt(me,o.setHex(1446428)),me++}N.count=me,N.visible=me>0,me&&(N.instanceMatrix.needsUpdate=!0,N.instanceColor.needsUpdate=!0),c.stats.crows=me,me=0,i.identity();for(const re of w){if(!re.on)continue;if(re.t+=D,re.t>7){re.on=!1;continue}const Te=re.s*(re.t<.15?re.t/.15:re.t>5?1-(re.t-5)/2:1);s.set(re.x,.025+me%5*.001,re.z),r.set(Te,1,Te*.8),t.compose(s,i,r),b.setMatrixAt(me,t),b.setColorAt(me,o.setHex(re.col)),me++}b.count=me,b.visible=me>0,me&&(b.instanceMatrix.needsUpdate=!0,b.instanceColor.needsUpdate=!0),c.stats.decals=me},c}const _s={pistol:{name:"Moon Staff",icon:"w-moon",col:12571903,desc:"Homing moonlight bolts seek the closest foe",path:["hollow","barrel","rof","pierce","barrel","ricochet"],evo:"Full Moon",evoDesc:"A stream of moon bolts"},bat:{name:"Ember Tome",icon:"w-tome",col:16751178,desc:"Pages flare into a sweeping arc of fire",path:["heavy","reach","quick","back","heavy","slam"],evo:"Fire Ring",evoDesc:"A full ring of flame"},aura:{name:"Holy Censer",icon:"w-censer",col:16770720,desc:"A swaying censer burns nearby foes",path:["sting","wide","pulse","soothe","numb","repel"],evo:"Sanctuary",evoDesc:"Big healing field that slows and burns"},orbit:{name:"Frost Runes",icon:"w-frost",col:10478847,desc:"Ice shards orbit you and chill what they cut",path:["sharp","blades","spin","wide","blades","ring2"],evo:"Blizzard Crown",evoDesc:"A wide ring of frost"},shotgun:{name:"Storm Rod",icon:"w-storm",col:10139903,desc:"Chain lightning jumps from foe to foe",path:["heavy","pellets","pump","heavy","pellets","dbl"],evo:"Tempest",evoDesc:"Every strike forks twice"},knives:{name:"Spectral Blades",icon:"w-blades",col:13154559,desc:"Ghost blades fly where you move",path:["sharp","count","draw","thru","count","home"],evo:"Blade Storm",evoDesc:"Blades fly out in every direction"},mines:{name:"Arcane Glyphs",icon:"w-glyph",col:13667327,desc:"Glyph traps burst when foes step on them",path:["boom","blast","layer","stock","after","dual"],evo:"Starfall Glyphs",evoDesc:"Huge bursts that leave burning ground"},drone:{name:"Spirit Familiar",icon:"w-familiar",col:8388564,desc:"A wisp familiar shoots spirit sparks",path:["rounds","clock","extra","ap","optic","pods"],evo:"Spirit Choir",evoDesc:"More wisps, firing faster and harder"}},hp=["pistol","bat","aura","orbit","shotgun","knives","mines","drone"],Vb=["pistol","bat","aura"],up={orbit:300,shotgun:400,knives:400,mines:500,drone:600},Bi=8,dp=n=>({ess:Math.round(90*Math.pow(n-1,1.55)),scrap:n>=4?(n-3)*4:0}),fp={vit:{name:"Vitality",icon:"heart",per:"+12 max HP",max:5},pow:{name:"Power",icon:"muscle",per:"+8% damage",max:5},haste:{name:"Haste",icon:"timer",per:"Spells 5% quicker",max:5},swift:{name:"Swiftness",icon:"shoe",per:"+5% move speed",max:5},ward:{name:"Ward",icon:"shield",per:"+1 armor",max:4},reach:{name:"Reach",icon:"magnet",per:"+15% pickup range",max:4}},pp=n=>Math.round(120*Math.pow(n+1,1.5)),ra={riley:{name:"Blaze Dash",icon:"s-dash",cd:6,desc:"Dash forward, burning everything in your path"},nyx:{name:"Time Slow",icon:"s-slow",cd:16,desc:"Foes crawl at a third of their speed for 4s"},maya:{name:"Heal Pulse",icon:"s-heal",cd:18,desc:"Heal 35% HP and push foes back"},kat:{name:"Decoy",icon:"s-decoy",cd:18,desc:"A spirit decoy pulls foes to it for 5s"},hana:{name:"Shield Burst",icon:"s-shield",cd:15,desc:"3s of no damage and a shove wave"},momo:{name:"Gather",icon:"s-gather",cd:12,desc:"Pulls in every essence and drop on screen"},raven:{name:"Shadow Blink",icon:"s-blink",cd:8,desc:"Blink ahead and burst on landing"},vera:{name:"Starfall",icon:"s-star",cd:12,desc:"A star crashes around you for big damage"}},Yr={might:{name:"Ember Sigil",icon:"muscle",per:[8,12,18,26],txt:n=>`+${n}% damage`},area:{name:"Wide Lens",icon:"area",per:[8,12,18,25],txt:n=>`+${n}% spell size`},speed:{name:"Wind Boots",icon:"shoe",per:[6,9,13,18],txt:n=>`+${n}% move speed`},cd:{name:"Hourglass",icon:"timer",per:[6,9,12,16],txt:n=>`Spells ${n}% quicker`},multi:{name:"Twin Charm",icon:"orbit",per:[1,1,1,2],txt:n=>`+${n} projectile`},ess:{name:"Soul Jar",icon:"gem",per:[15,25,35,50],txt:n=>`+${n}% essence`},magnet:{name:"Lodestone",icon:"magnet",per:[25,40,55,75],txt:n=>`+${n}% pickup range`},leech:{name:"Blood Rose",icon:"heartsuit",per:[1,2,3,4],txt:n=>`Heal ${n} HP per 10 kills`},vigor:{name:"Troll Heart",icon:"heart",per:[15,25,35,50],txt:n=>`+${n} max HP`},crit:{name:"Fox Eye",icon:"target",per:[5,8,11,15],txt:n=>`+${n}% crit chance`},ward:{name:"Stone Skin",icon:"shield",per:[1,2,3,4],txt:n=>`+${n} armor`},regen:{name:"Moss Ring",icon:"greenheart",per:[.5,.8,1.2,1.8],txt:n=>`Heal ${n} HP a second`}},Zn=[{id:"common",name:"Common",col:13157588,css:"#c8c4d4",h:1.6},{id:"uncommon",name:"Uncommon",col:6218618,css:"#5ee37a",h:2.5},{id:"rare",name:"Rare",col:5679359,css:"#56a8ff",h:3.6},{id:"epic",name:"Epic",col:12159999,css:"#b98bff",h:5.2},{id:"legendary",name:"Legendary",col:16758087,css:"#ffb547",h:7.5}],cn={scrap:{name:"Scrap",r:0,val:3},wire:{name:"Copper Wire",r:0,val:6},battery:{name:"Old Battery",r:1,val:15},fieldkit:{name:"Field Kit",r:1,val:18},radio:{name:"Pocket Radio",r:2,val:40},lens:{name:"Rift Lens",r:2,val:45},locket:{name:"Silver Locket",r:3,val:110},core:{name:"Humming Core",r:3,val:120},crown:{name:"Hollow Crown",r:4,val:320},heart:{name:"Rift Heart",r:4,val:350}},Wb=[0,1,2,3,4].map(n=>Object.keys(cn).filter(e=>cn[e].r===n)),cc=n=>cn[n.id].val*(n.n||1);function Ch(n,e=0){return[Math.max(12,60-n*.42-e*14),25+n*.05,10+n*.15+e*4,3.5+n*.1+e*2.5,.8+n*.05+e*1]}function Bd(n,e=0,t=0){const i=Ch(n,e);for(let l=0;l<t;l++)i[l]=0;let s=0;for(const l of i)s+=l;let r=Math.random()*s,a=0;for(;a<4&&!((r-=i[a])<=0);a++);const o=Wb[a],c=o[Math.floor(Math.random()*o.length)];return{id:c,r:a,n:c==="scrap"?2+Math.floor(Math.random()*4):1}}const Xb={crate:{name:"Barrel",t:1.2,n:[1,1],boost:0,col:10119738,s:[.9,1.1,.9]},locker:{name:"Old Urn",t:1.6,n:[1,2],boost:.3,col:13138506,s:[.8,1.2,.8]},coffin:{name:"Sarcophagus",t:1.6,n:[1,2],boost:.4,col:10130600,s:[1,.6,2.1]},car:{name:"Treasure Chest",t:2,n:[2,2],boost:.5,col:12092970,s:[1.5,.9,1]},chest:{name:"Rift Chest",t:2.6,n:[2,3],boost:1.3,col:10115808,s:[1.4,.9,1]}},mp=8;function $b(n){const{scene:e}=n,t=new ze,i=new Qt,s=new F,r=new F,a=new we,o=(D,K,I)=>{const z=new Yn(D,K,I);return z.instanceMatrix.setUsage(Dr),z.instanceColor=new Vs(new Float32Array(I*3),3),z.count=0,z.frustumCulled=!1,e.add(z),z},c={D:0,bonus:0,cont:[],drops:[],search:null,ex:null,exHold:0,fx:2,opened:0,nextCont:60,exIdx:0,stats:{}},l=o(new an(.5,.56,1,8),new on,48),h=o(new Xr(.22,0),new $e,48),u=new an(.1,.26,1,8,1,!0);u.translate(0,.5,0);const d=o(u,new $e({transparent:!0,opacity:.5,depthWrite:!1,blending:zs,side:pn}),32);d.renderOrder=2;const f=o(new Xr(.26,0),new $e,32);for(let D=0;D<32;D++)c.drops.push({on:!1});const x=new Un;x.visible=!1,e.add(x);const g=new an(1.25,1.6,16,18,1,!0);g.translate(0,8,0);const m=new nt(g,new $e({color:8382719,transparent:!0,opacity:.28,depthWrite:!1,blending:zs,side:pn}));x.add(m);const p=new nt(new vi(1.9,2.25,40,1,0,Math.PI*1.6),new $e({color:10481919,transparent:!0,opacity:.85,depthWrite:!1,side:pn}));p.rotation.x=-Math.PI/2,p.position.y=.06,x.add(p);const v=new nt(new mi(2.2,32),new $e({color:4176080,transparent:!0,opacity:.22,depthWrite:!1}));v.rotation.x=-Math.PI/2,v.position.y=.05,x.add(v);const M=new nt(new vi(2.3,2.6,40,1,0,Math.PI*2),new $e({color:16777215,transparent:!0,opacity:.9,depthWrite:!1}));M.rotation.x=-Math.PI/2,M.position.y=.07,x.add(M);const S=(D,K,I)=>{const z=n.getW();return Math.hypot(D,K)<6||!n.inBounds(D,K,!1)||Math.abs(D)>49||Math.abs(K)>49||z.colliders.some(H=>Math.hypot(H.x-D,H.z-K)<H.r+I+.8)?!1:!c.cont.some(H=>Math.hypot(H.x-D,H.z-K)<4)};function N(D,K,I){if(c.cont.length>=48){const H=c.cont.findIndex(Q=>Q.open);if(H<0)return null;c.cont.splice(H,1)}const z={type:D,def:Xb[D],x:K,z:I,ry:Math.random()*3,prog:0,open:!1,t:0,ph:Math.random()*6};return c.cont.push(z),z}function R(D){const K=n.getW().map==="chapel",I=Math.random();return I<D/100*.32?"chest":I<.22+D/100*.2?K?"coffin":"car":I<.5?K?"coffin":"locker":"crate"}c.reset=()=>{c.cont.length=0,c.D=0,c.bonus=0,c.opened=0,c.nextCont=60,c.exIdx=0,c.ex=null,c.exHold=0,c.search=null,x.visible=!1;for(const D of c.drops)D.on=!1;for(let D=0,K=0;D<400&&K<13;D++){const I=(Math.random()*2-1)*46,z=(Math.random()*2-1)*46,H=D<200&&K<2?n.getW().map==="chapel"?"coffin":"car":R(0);S(I,z,1.5)&&(N(H,I,z),K++)}},c.dropItem=(D,K,I)=>{const z=c.drops.find(y=>!y.on)||c.drops.reduce((y,C)=>y.t>C.t?y:C),H=Math.random()*6.283,Q=1.4+Math.random()*1.4;return Object.assign(z,{on:!0,x:D,z:K,it:I,t:0,pop:.45,vx:Math.cos(H)*Q,vz:Math.sin(H)*Q,full:0}),z},c.dropAt=(D,K,I=0,z=1)=>{for(let H=0;H<z;H++)c.dropItem(D,K,Bd(c.D,I))};function L(D){D.open=!0,D.t=0,c.opened++,c.bonus+=1.5;const K=D.def,I=K.n[0]+Math.floor(Math.random()*(K.n[1]-K.n[0]+1));let z=0;for(let Q=0;Q<I;Q++){const y=Bd(c.D,K.boost+(D.danger?.7:0),D.type==="chest"||D.danger?1:0);z=Math.max(z,y.r),c.dropItem(D.x,D.z,y)}const H=Zn[z].col;n.burst(D.x,K.s[1]+.3,D.z,c.fx>=2?16+z*4:8,H,5+z),n.burst(D.x,K.s[1]+.3,D.z,c.fx>=2?8:4,16774864,4),n.ring(D.x,D.z,2.2+z*.4,H,.5),n.sfx("chime"+z),n.onOpen&&n.onOpen(D,z)}function q(D,K){const I=n.P;let z=0,H=0;for(let Q=0;Q<30;Q++){const y=Math.random()*6.283,C=15+Math.random()*9;if(z=I.x+Math.cos(y)*C,H=I.z+Math.sin(y)*C,Math.abs(z)<46&&Math.abs(H)<46)break}z=Math.max(-46,Math.min(46,z)),H=Math.max(-46,Math.min(46,H)),c.ex={cx:z,cz:H,x:z,z:H,ang:Math.random()*6.283,t:0,life:D?999:J,final:D,moved:K},c.exHold=0,x.visible=!0,n.onExtractOpen&&n.onExtractOpen(c.ex)}c.openExtract=q;const b=60,w=1110,J=150;return c.EXH=2,c.tick=(D,K)=>{const I=n.G,z=n.P;if(c.D=Math.min(100,I.clock/1200*80+c.bonus),I.clock>=c.nextCont){c.nextCont+=Math.max(18,38-c.D*.2);let C=0;for(const W of c.cont)W.open||C++;if(C<16)for(let W=0;W<30;W++){const Y=Math.random()*6.283,se=11+Math.random()*12,$=z.x+Math.cos(Y)*se,ae=z.z+Math.sin(Y)*se;if(S($,ae,1.5)){N(R(c.D),$,ae);break}}}let H=null,Q=99;for(const C of c.cont){if(C.open){C.t+=D;continue}const W=Math.max(C.def.s[0],C.def.s[2])*.5+1.25,Y=Math.hypot(C.x-z.x,C.z-z.z);Y<W&&Y<Q&&(Q=Y,H=C)}for(const C of c.cont)C!==H&&!C.open&&(C.prog=Math.max(0,C.prog-D*.6));H?(K?H.prog+=D:H.prog=Math.max(0,H.prog-D*.4),H.prog>=H.def.t?(L(H),c.search=null):c.search={c:H,f:H.prog/H.def.t}):c.search=null;for(const C of c.drops){if(!C.on)continue;if(C.t+=D,C.block>0){C.block-=D;continue}if(C.pop>0){C.pop-=D,C.x+=C.vx*D,C.z+=C.vz*D;continue}const W=z.x-C.x,Y=z.z-C.z,se=Math.hypot(W,Y);if((se<2.6||C.pull)&&se>.01){const $=Math.min(se,D*(C.pull?16:7));C.x+=W/se*$,C.z+=Y/se*$}se<.9&&(n.onPick(C.it,C.x,C.z)?C.on=!1:C.block=2.5)}if(!c.ex&&I.clock>=b){const C=I.clock>=w;q(C,c.exIdx++>0)}const y=c.ex;y&&(y.t+=D,y.ang+=D*.22,y.x=y.cx+Math.cos(y.ang)*3.5,y.z=y.cz+Math.sin(y.ang)*3.5,Math.hypot(z.x-y.x,z.z-y.z)<2.3?c.exHold+=D:c.exHold=Math.max(0,c.exHold-D*1.5),y.t>y.life&&c.exHold<.3&&(c.ex=null,x.visible=!1,c.exHold=0))},c.draw=(D,K)=>{n.getW();let I=0,z=0;for(const y of c.cont){if(y.open&&y.t>40)continue;const C=y.def.s,W=!y.open&&c.search&&c.search.c===y?1+Math.sin(K*30)*.03:1;i.setFromAxisAngle(xt.DEFAULT_UP,y.ry),s.set(y.x,C[1]/2,y.z),r.set(C[0]*W,C[1]*(y.open?.82:1),C[2]*W),t.compose(s,i,r),l.setMatrixAt(I,t),a.setHex(y.def.col),y.open?a.multiplyScalar(.35):y.type==="chest"&&a.multiplyScalar(1+Math.sin(K*3+y.ph)*.25),l.setColorAt(I,a),I++,y.open||(i.setFromAxisAngle(xt.DEFAULT_UP,K*2+y.ph),s.set(y.x,C[1]+.65+Math.sin(K*3+y.ph)*.12,y.z),r.set(1,1.3,1),t.compose(s,i,r),h.setMatrixAt(z,t),h.setColorAt(z,a.setHex(y.type==="chest"?14203135:16770720)),z++)}l.count=I,l.visible=I>0,h.count=z,h.visible=z>0,I&&(l.instanceMatrix.needsUpdate=!0,l.instanceColor.needsUpdate=!0),z&&(h.instanceMatrix.needsUpdate=!0,h.instanceColor.needsUpdate=!0),I=0;let H=0;for(const y of c.drops){if(!y.on)continue;const C=Zn[y.it.r],W=.45+(y.pop>0?Math.sin((1-y.pop/.45)*Math.PI)*1.1:Math.sin(K*3+y.x)*.1);i.setFromAxisAngle(xt.DEFAULT_UP,K*2.5+y.z),s.set(y.x,W,y.z);const Y=.8+y.it.r*.12;if(r.set(Y,Y*1.3,Y),t.compose(s,i,r),f.setMatrixAt(I,t),f.setColorAt(I,a.setHex(C.col)),I++,c.fx>=2||y.it.r>=2){i.identity();const se=1+Math.sin(K*4+y.x)*.12,$=C.h*Math.min(1,y.t*3);s.set(y.x,.02,y.z),r.set(se*(.8+y.it.r*.15),$,se*(.8+y.it.r*.15)),t.compose(s,i,r),d.setMatrixAt(H,t),d.setColorAt(H,a.setHex(C.col).multiplyScalar(.55+y.it.r*.1)),H++}}f.count=I,f.visible=I>0,d.count=H,d.visible=H>0,I&&(f.instanceMatrix.needsUpdate=!0,f.instanceColor.needsUpdate=!0),H&&(d.instanceMatrix.needsUpdate=!0,d.instanceColor.needsUpdate=!0);const Q=c.ex;if(Q){x.position.set(Q.x,0,Q.z),p.rotation.z=K*1.4,m.material.opacity=.22+Math.sin(K*3)*.06+c.exHold/c.EXH*.3;const y=Math.round(Math.min(1,c.exHold/c.EXH)*40)/40;M.visible=y>.01,y!==c._f&&(c._f=y,M.geometry.dispose(),M.geometry=new vi(2.3,2.6,40,1,Math.PI/2,Math.max(.01,y*Math.PI*2)))}c.stats={cont:c.cont.length,closed:c.cont.filter(y=>!y.open).length,drops:I,beams:H,ex:!!Q}},c.pullAll=()=>{for(const D of c.drops)D.on&&(D.block=0,D.pull=1)},c.exMesh=x,c.exBeam=m,c.addCont=N,c}const cs=[{id:"fire",name:"Campfire & Beds",x:0,z:1.5},{id:"forge",name:"Forge",x:-8,z:-3},{id:"sanctum",name:"Moon Sanctum",x:8,z:-5},{id:"vault",name:"Stash Vault",x:-8.5,z:6},{id:"alchemy",name:"Alchemy Table",x:8.5,z:5},{id:"train",name:"Training Ground",x:0,z:11},{id:"walls",name:"Palisade Walls",x:12,z:12},{id:"portal",name:"Rift Portal",x:0,z:-10}],Qi=15;function qb(){const n=new Of;n.background=new we(789012),n.fog=new bc(789012,30,60),n.add(new jf(13160703,3162154,1.9));const e=new bh(16771272,1.2);e.position.set(-6,18,8),n.add(e);const t={},i=(y,C)=>t[y]||(t[y]=new on(C)),s=(y,C)=>t[y]||(t[y]=new $e(C)),r={grass:()=>i("grass",{map:Kt("grass")}),dirt:()=>i("dirt",{map:Kt("dirt")}),wood:()=>i("wood",{map:Kt("wood")}),wall:()=>i("wall",{map:Kt("wall")}),roof:()=>i("roof",{map:Kt("roof")}),rock:()=>i("rock",{map:Kt("rock"),color:11578048}),bark:()=>i("bark",{map:Kt("bark")}),leaf:()=>i("leaf",{map:Kt("leaves"),color:13166784,emissiveMap:Kt("leaves"),emissive:6978154}),iron:()=>i("iron",{color:5922928}),cloth:()=>i("cloth",{color:11026522}),ruin:()=>i("ruin",{map:Kt("wall"),color:14209248})},a={box:new hn(1,1,1),cyl:new an(1,1,1,10),cone4:new ui(1,1,4),cone:new ui(1,1,10),ball:new Fs(1,1),rock:new Sc(1,0),plane:new Nn(2,2).rotateX(-Math.PI/2),torus:new xh(1,.12,6,20)},o=(y,C,W,Y,se,$,ae,de,be=0,ye)=>{const Le=new nt(a[y],C);return Le.position.set(W,Y,se),Le.scale.set($,ae,de),Le.rotation.y=be,Le.matrixAutoUpdate=!1,Le.updateMatrix(),(ye||n).add(Le),Le},c=Kt("grass"),l=new nt(new mi(60,40).rotateX(-Math.PI/2),r.grass());n.add(l),l.geometry.attributes.uv.array.forEach((y,C,W)=>{W[C]=y*14}),l.geometry.attributes.uv.needsUpdate=!0,c.needsUpdate=!0;const h=new nt(new mi(11,32).rotateX(-Math.PI/2),i("yard",{map:Kt("dirt"),color:10127992}));h.position.y=.02,h.geometry.attributes.uv.array.forEach((y,C,W)=>{W[C]=y*4}),n.add(h);const u=(()=>{let y=99;return()=>(y=y*1664525+1013904223>>>0,y/4294967296)})(),d=new Yn(a.cyl,r.bark(),60),f=new Yn(a.ball,r.leaf(),60),x=new Yn(a.plane,new $e({map:cp(),transparent:!0,depthWrite:!1,opacity:.55}),80),g=new ze,m=new Qt,p=new F,v=new F;let M=0;for(let y=0;y<60;y++){const C=y/60*6.283+u()*.1,W=Qi+3+u()*9,Y=Math.cos(C)*W,se=Math.sin(C)*W,$=.9+u()*.6;g.compose(p.set(Y,1*$,se),m.identity(),v.set(.25,2*$,.25)),d.setMatrixAt(y,g),g.compose(p.set(Y,2.8*$,se),m.setFromAxisAngle(new F(0,1,0),u()*3),v.set(1.6*$,1.5*$,1.6*$)),f.setMatrixAt(y,g),g.compose(p.set(Y+.5,.03,se+.4),m.identity(),v.set(1.8*$,1,1.8*$)),x.setMatrixAt(M++,g)}n.add(d,f,x);const S=new Un;n.add(S);const N=[],R=[],L=(y,C,W,Y)=>o("plane",x.material,y+W*.2,.035,C+W*.15,W,1,W,0,Y);function q(y,C){o("torus",r.ruin(),y.x,.08,y.z,1.8,1.8,1.8,0,C).rotation.x=-Math.PI/2;const W=C.children[C.children.length-1];W.rotation.x=-Math.PI/2,W.updateMatrix();for(let Y=0;Y<5;Y++){const se=Y*1.3;o("rock",r.ruin(),y.x+Math.cos(se)*1.4,.2,y.z+Math.sin(se)*1.2,.35+Y%2*.2,.3,.4,Y,C)}o("box",r.wood(),y.x+1.9,.6,y.z+.6,.12,1.2,.12,0,C),o("box",r.wood(),y.x+1.9,1.1,y.z+.6,.9,.5,.08,.2,C),R.push({x:y.x,z:y.z,r:.9})}const b=(y,C,W,Y,se,$)=>{const ae=o("ball",s("g"+se,{color:se}),y,C,W,Y,Y,Y,0,$);return ae.matrixAutoUpdate=!0,N.push(ae),ae},w={fire(y,C,W){for(let Y=0;Y<4;Y++)o("cyl",r.bark(),y.x,.18,y.z,.12,1.6,.12,Y*.8,C).rotation.z=Math.PI/2;C.children.slice(-4).forEach((Y,se)=>{Y.rotation.set(0,se*.8,Math.PI/2),Y.updateMatrix()}),b(y.x,.55,y.z,.45,16752704,C),b(y.x,.85,y.z,.25,16769162,C);for(let Y=0;Y<8;Y++){const se=Y/8*6.283;o("rock",r.rock(),y.x+Math.cos(se)*.95,.12,y.z+Math.sin(se)*.95,.22,.18,.22,se,C)}o("cone4",r.roof(),y.x-3.4,1.1,y.z+1.8,1.6,2.2,1.6,Math.PI/4,C),o("box",r.cloth(),y.x+2.6,.12,y.z+1.6,.9,.2,1.9,.3,C),o("box",r.cloth(),y.x+2.4,.12,y.z-1.6,.9,.2,1.9,-.4,C),L(y.x-3.4,y.z+1.8,1.8,C),R.push({x:y.x,z:y.z,r:1.1},{x:y.x-3.4,z:y.z+1.8,r:1.4})},forge(y,C){o("box",r.wall(),y.x,.6,y.z,3.2,1.2,2.2,0,C),o("box",r.wall(),y.x-1.1,2,y.z-.6,.9,2.8,.9,0,C),o("cone4",r.roof(),y.x,2.3,y.z+.2,2.6,1.2,2,Math.PI/4,C);for(const[W,Y]of[[-1.4,1],[1.4,1],[1.4,-1],[-1.4,-1]])o("box",r.wood(),y.x+W,1.3,y.z+Y,.18,2.6,.18,0,C);o("box",r.iron(),y.x+.6,1.35,y.z+.3,.9,.3,.4,0,C),o("box",r.iron(),y.x+.6,1.05,y.z+.3,.3,.4,.3,0,C),b(y.x-.6,1.3,y.z+.1,.3,16738848,C),L(y.x,y.z,2.6,C),R.push({x:y.x,z:y.z,r:1.7})},sanctum(y,C){for(let W=0;W<5;W++){const Y=W/5*6.283;o("box",r.rock(),y.x+Math.cos(Y)*1.8,1.1,y.z+Math.sin(Y)*1.8,.5,2.2,.35,-Y,C)}o("cyl",r.rock(),y.x,.3,y.z,.6,.6,.6,0,C),b(y.x,1.3,y.z,.35,8382719,C),L(y.x,y.z,2.4,C),R.push({x:y.x,z:y.z,r:1.2})},vault(y,C){o("box",r.wall(),y.x,1.1,y.z,2.6,2.2,2.4,0,C),o("cone4",r.roof(),y.x,2.9,y.z,2.3,1.4,2.2,Math.PI/4,C),o("box",r.iron(),y.x+1.31,.8,y.z,.06,1.5,1,0,C),b(y.x+1.36,.85,y.z,.1,16765024,C),L(y.x,y.z,2.4,C),R.push({x:y.x,z:y.z,r:1.6})},alchemy(y,C){o("box",r.wood(),y.x,.75,y.z,2.2,.15,1.1,.2,C);for(const[W,Y]of[[-.9,-.4],[.9,-.4],[-.9,.4],[.9,.4]])o("box",r.wood(),y.x+W,.37,y.z+Y,.12,.75,.12,.2,C);b(y.x-.5,1,y.z,.14,5963674,C),b(y.x+.1,.98,y.z+.1,.12,13660415,C),b(y.x+.6,1,y.z-.1,.13,6342911,C),o("cyl",r.iron(),y.x-1.8,.35,y.z+.6,.55,.7,.55,0,C),b(y.x-1.8,.72,y.z+.6,.35,4915050,C).scale.y=.15,L(y.x,y.z,2,C),R.push({x:y.x,z:y.z,r:1.3})},train(y,C){for(const Y of[-1.6,1.6])o("cyl",r.wood(),y.x+Y,.8,y.z,.1,1.6,.1,0,C),o("cyl",i("straw",{color:14202976}),y.x+Y,1.1,y.z,.32,.8,.32,0,C),o("ball",i("straw",{color:14202976}),y.x+Y,1.75,y.z,.25,.25,.25,0,C),o("box",r.wood(),y.x+Y,1.3,y.z,1,.1,.1,0,C);const W=o("cyl",i("target",{color:15259832}),y.x,1,y.z+1.4,.6,.1,.6,0,C);W.rotation.x=Math.PI/2-.4,W.updateMatrix(),L(y.x,y.z,2.2,C),R.push({x:y.x-1.6,z:y.z,r:.5},{x:y.x+1.6,z:y.z,r:.5})},walls(y,C,W){const se=new Yn(a.cyl,r.wood(),64);let $=0;for(let ae=0;ae<64;ae++){const de=ae/64*6.283;if(Math.abs(Math.cos(de))<.12&&Math.sin(de)<0)continue;const be=2.2+ae%3*.3+(W>1?.8:0);g.compose(p.set(Math.cos(de)*Qi,be/2,Math.sin(de)*Qi),m.identity(),v.set(.28,be,.28)),se.setMatrixAt($++,g)}if(se.count=$,C.add(se),W>1)for(const ae of[.785,2.356,3.93,5.5])o("cyl",r.wall(),Math.cos(ae)*Qi,2.2,Math.sin(ae)*Qi,1,4.4,1,0,C)}};let J;{const y=new Un,C=cs[7];y.position.set(C.x,0,C.z),n.add(y);for(let Y=0;Y<2;Y++)o("box",r.rock(),(Y?1:-1)*1.5,1.6,0,.5,3.2,.5,0,y);o("box",r.rock(),0,3.3,0,3.6,.5,.6,0,y),J=new nt(new mi(1.2,24),new $e({color:10514687,transparent:!0,opacity:.8})),J.position.set(0,1.6,0),J.scale.set(1,1.25,1),y.add(J);const W=new nt(new vi(2.1,2.6,32).rotateX(-Math.PI/2),new $e({color:10189823,transparent:!0,opacity:.45,depthWrite:!1}));W.position.y=.04,y.add(W),R.push({x:C.x-1.5,z:C.z,r:.5},{x:C.x+1.5,z:C.z,r:.5})}const D=new yc({transparent:!0,alphaTest:.1}),K=new fh(D);K.scale.set(2,2,1),n.add(K);const I=o("plane",x.material,0,.04,0,.8,1,.8);I.matrixAutoUpdate=!0;const z=new nt(new mi(4.5,24).rotateX(-Math.PI/2),new $e({color:16751168,transparent:!0,opacity:0,blending:zs,depthWrite:!1}));z.position.set(cs[0].x,.05,cs[0].z),n.add(z);let H=[];function Q(y){for(const C of[...S.children])S.remove(C);N.length=0,R.length=0,R.push(...H);for(const C of cs){if(C.id==="portal")continue;const W=y[C.id]||0,Y=new Un;if(S.add(Y),C.id==="walls"){if(W)w.walls(C,Y,W);else for(let se=0;se<14;se++){const $=se/14*6.283+.2;o("cyl",r.wood(),Math.cos($)*Qi,.4,Math.sin($)*Qi,.25,.8,.25,0,Y)}q(C,Y);continue}W?w[C.id](C,Y,W):q(C,Y)}z.material.opacity=y.fire?.1:0}return H=R.slice(),{scene:n,colliders:R,build:Q,setPlayerTex(y){D.map=y,D.needsUpdate=!0},update(y,C,W,Y){K.position.set(C,1.4+Math.sin(y*(Y?9:2.2))*.06,W),I.position.set(C,.04,W),J.material.opacity=.6+Math.sin(y*2.5)*.2,J.rotation.z=y*.6;for(let se=0;se<N.length;se++){const $=N[se],ae=1+Math.sin(y*7+se*1.7)*.08;$.scale.setScalar($.userData.s||($.userData.s=$.scale.x)),$.scale.multiplyScalar(ae)}z.scale.setScalar(1+Math.sin(y*5)*.04)}}}const Kr={wood:{name:"Wood",icon:"m-wood"},stone:{name:"Stone",icon:"m-stone"},iron:{name:"Iron",icon:"m-iron"},cloth:{name:"Cloth",icon:"m-cloth"},crystal:{name:"Rift crystal",icon:"m-crystal"}},aa=["wood","stone","iron","cloth","crystal"],Hd={crate:{n:[1,3],w:{wood:5,cloth:2,stone:2,iron:1}},locker:{n:[1,3],w:{stone:4,cloth:3,iron:2,crystal:.5}},coffin:{n:[2,3],w:{stone:4,cloth:3,iron:2,crystal:1}},car:{n:[2,4],w:{wood:3,iron:3,stone:2,cloth:2,crystal:1}},chest:{n:[3,5],w:{iron:3,crystal:3,cloth:1,stone:1}}},Mi={fire:{name:"Campfire & Beds",icon:"b-fire",desc:"A warm place to rest.",per:"+20 max HP",cost:[{ess:0,wood:6,cloth:2}],need:[]},forge:{name:"Forge",icon:"forge",desc:"Unlocks weapon and spell forging.",per:"Unlocks Forge",cost:[{ess:60,wood:8,stone:6,iron:2}],need:["fire"]},walls:{name:"Palisade Walls",icon:"b-walls",desc:"Keeps the night out.",per:"+1 armor",cost:[{ess:120,wood:16,stone:10},{ess:400,stone:30,iron:10}],need:["fire"]},vault:{name:"Stash Vault",icon:"b-vault",desc:"Iron-bound vault for loot.",per:"+2 bag slots",cost:[{ess:180,stone:14,iron:8}],need:["walls"]},train:{name:"Training Ground",icon:"b-train",desc:"Drill dummies and targets.",per:"Unlocks Perks",cost:[{ess:150,wood:14,cloth:6}],need:["fire"]},alchemy:{name:"Alchemy Table",icon:"b-alch",desc:"Brews from Rift crystals.",per:"+15% essence",cost:[{ess:260,stone:10,cloth:8,crystal:6}],need:["forge"]},sanctum:{name:"Moon Sanctum",icon:"shrine",desc:"Old stones that hum at night.",per:"Unlocks Sanctum blessings",cost:[{ess:320,stone:24,crystal:10}],need:["forge"]}},yl=["fire","forge","walls","train","vault","alchemy","sanctum"],Gd={town:{walker:["Ghoul",[.7,.95,.6]],runner:["Corrupted Beast",[1.2,.55,.45]],crawler:["Cave Spider",[.45,.4,.55]],tank:["Corrupted Brute",[.95,.5,.9]],ghost:["Wraith",[.7,.85,1.3]],screamer:["Banshee",[1.2,1.1,1.35]],swarm:["Rat swarm",[.9,.75,.55]],spitter:["Bog Spitter",[.55,1.25,.4]],leaper:["Shadow Stalker",[.45,.4,.6]]},chapel:{walker:["Skeleton Knight",[1.25,1.2,1.05]],runner:["Shadow Stalker",[.42,.38,.62]],crawler:["Crypt Spider",[.5,.45,.6]],tank:["Grave Golem",[.75,.8,.95]],ghost:["Wraith",[.6,.95,1.35]],screamer:["Banshee",[1.1,1.2,1.4]],swarm:["Bat swarm",[.6,.5,.7]],spitter:["Ghoul Spitter",[.6,1.2,.7]],leaper:["Ghoul",[.75,.9,.65]]}},Yo={curse:{name:"Cursed Ground",col:10107647,dps:0,sub:"Cursed ground. Tougher monsters, better loot."},poison:{name:"Poison Mist",col:5963610,dps:4,sub:"The mist burns. Grab the loot and get out."},lava:{name:"Lava Field",col:16734746,dps:7,sub:"Molten cracks. Do not linger."},spikes:{name:"Spike Pit",col:11577504,dps:3,sub:"Rusty spikes everywhere."},dark:{name:"Deep Darkness",col:656912,dps:0,sub:"You can barely see. Something watches."}},Ac={town:[{x:-34,z:34,r:7,k:"curse"},{x:16,z:-28,r:6.5,k:"poison"},{x:36,z:-30,r:5.5,k:"lava"},{x:-28,z:-30,r:5,k:"spikes"},{x:-40,z:-6,r:7,k:"dark"}],chapel:[{x:-34,z:-8,r:7.5,k:"curse"},{x:22,z:28,r:6.5,k:"poison"},{x:38,z:36,r:7.5,k:"dark"},{x:-20,z:-34,r:5,k:"spikes"},{x:30,z:-30,r:6,k:"lava"}]};function jb(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new At;let l=0;for(let h=0;h<n.length;++h){const u=n[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0;const u=[];for(let d=0;d<n.length;++d){const f=n[d].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Vd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let g=0;g<a[h].length;++g)f.push(a[h][g][d]);const x=Vd(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}return c}function Vd(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){const h=n[l];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}const a=new e(r);let o=0;for(let l=0;l<n.length;++l)a.set(n[l].array,o),o+=n[l].array.length;const c=new Ft(a,t,i);return s!==void 0&&(c.gpuType=s),c}function Wd(n,e){if(e===a0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Nl||e===xf){let t=n.getIndex();if(t===null){const a=[],o=n.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,s=[];if(e===Nl)for(let a=1;a<=i;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}class Yb extends sa{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ey(t)}),this.register(function(t){return new ly(t)}),this.register(function(t){return new hy(t)}),this.register(function(t){return new uy(t)}),this.register(function(t){return new ny(t)}),this.register(function(t){return new iy(t)}),this.register(function(t){return new sy(t)}),this.register(function(t){return new ry(t)}),this.register(function(t){return new Qb(t)}),this.register(function(t){return new ay(t)}),this.register(function(t){return new ty(t)}),this.register(function(t){return new cy(t)}),this.register(function(t){return new oy(t)}),this.register(function(t){return new Zb(t)}),this.register(function(t){return new dy(t)}),this.register(function(t){return new fy(t)})}load(e,t,i,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=Ta.extractUrlBase(e);a=Ta.resolveURL(l,this.path)}else a=Ta.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new qf(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===gp){try{a[st.KHR_BINARY_GLTF]=new py(e)}catch(u){s&&s(u);return}r=JSON.parse(a[st.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Ay(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case st.KHR_MATERIALS_UNLIT:a[u]=new Jb;break;case st.KHR_DRACO_MESH_COMPRESSION:a[u]=new my(r,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:a[u]=new gy;break;case st.KHR_MESH_QUANTIZATION:a[u]=new xy;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(i,s)}parseAsync(e,t){const i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}}function Kb(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}const st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Zb{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){const r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let s=t.cache.get(i);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new we(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Yt);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new bh(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ab(h),l.distance=u;break;case"spot":l=new sb(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,is(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return i._getNodeRef(t.cache,o,c)})}}class Jb{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return $e}extendParams(e,t,i){const s=[];e.color=new we(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Yt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,St))}return Promise.all(s)}}class Qb{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class ey{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ke(o,o)}return Promise.all(r)}}class ty{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class ny{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new we(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Yt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,St)),a.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class iy{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class sy{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new we().setRGB(o[0],o[1],o[2],Yt),Promise.all(r)}}class ry{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class ay{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new we().setRGB(o[0],o[1],o[2],Yt),a.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,St)),Promise.all(r)}}class oy{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class cy{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class ly{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class hy{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=i.textureLoader;if(o.uri){const l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class uy{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=i.textureLoader;if(o.uri){const l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class dy{constructor(e){this.name=st.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}}class fy{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const s=t.meshes[i.mesh];for(const l of s.primitives)if(l.mode!==zn.TRIANGLES&&l.mode!==zn.TRIANGLE_STRIP&&l.mode!==zn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=i.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(const x of u){const g=new ze,m=new F,p=new Qt,v=new F(1,1,1),M=new Yn(x.geometry,x.material,d);for(let S=0;S<d;S++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,S),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,S),c.SCALE&&v.fromBufferAttribute(c.SCALE,S),M.setMatrixAt(S,g.compose(m,p,v));for(const S in c)if(S==="_COLOR_0"){const N=c[S];M.instanceColor=new Vs(N.array,N.itemSize,N.normalized)}else S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"&&x.geometry.setAttribute(S,c[S]);xt.prototype.copy.call(M,x),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const gp="glTF",va=12,Xd={JSON:1313821514,BIN:5130562};class py{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,va),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==gp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-va,r=new DataView(e,va);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===Xd.JSON){const l=new Uint8Array(e,va+a,o);this.content=i.decode(l)}else if(c===Xd.BIN){const l=va+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class my{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const h in a){const u=$l[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=$l[h]||h.toLowerCase();if(a[h]!==void 0){const d=i.accessors[e.attributes[h]],f=Fr[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(const x in f.attributes){const g=f.attributes[x],m=c[x];m!==void 0&&(g.normalized=m)}u(f)},o,l,Yt,d)})})}}class gy{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class xy{constructor(){this.name=st.KHR_MESH_QUANTIZATION}}class xp extends Ka{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(i-t)/h,d=u*u,f=d*u,x=e*l,g=x-l,m=-2*f+3*d,p=f-d,v=1-m,M=p-d+u;for(let S=0;S!==o;S++){const N=a[g+S+o],R=a[g+S+c]*h,L=a[x+S+o],q=a[x+S]*h;r[S]=v*N+M*R+m*L+p*q}return r}}const _y=new Qt;class vy extends xp{interpolate_(e,t,i,s){const r=super.interpolate_(e,t,i,s);return _y.fromArray(r).normalize().toArray(r),r}}const zn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Fr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},$d={9728:qt,9729:En,9984:Ul,9985:lf,9986:$o,9987:Bs},qd={33071:Wn,33648:Qo,10497:xs},Sl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$l={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ji={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},My={CUBICSPLINE:void 0,LINEAR:Gr,STEP:Pa},El={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function by(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new _h({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hi})),n.DefaultMaterial}function As(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function is(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function yy(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);const a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(i){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;a.push(d)}if(s){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],d=l[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function Sy(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ey(n){let e;const t=n.extensions&&n.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Tl(t.attributes):e=n.indices+":"+Tl(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Tl(n.targets[i]);return e}function Tl(n){let e="";const t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function ql(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ty(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}const wy=new ze;class Ay{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Kb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=!1,r=-1;typeof navigator<"u"&&(i=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,s=navigator.userAgent.indexOf("Firefox")>-1,r=s?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||i||s&&r<98?this.textureLoader=new vh(this.options.manager):this.textureLoader=new cb(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new qf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return As(r,o,s),is(o,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const s=i.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,h]of a.children.entries())r(h,o.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const s=e(t[i]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){const i=e+":"+t;let s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){i.load(Ta.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){const t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Sl[s.type],o=Fr[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Ft(l,a,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=Sl[s.type],l=Fr[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0;let g,m;if(f&&f!==u){const p=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let M=t.cache.get(v);M||(g=new l(o,p*f,s.count*f/h),M=new zf(g,f/h),t.cache.add(v,M)),m=new Da(M,c,d%f/h,x)}else o===null?g=new l(s.count*c):g=new l(o,d,s.count*c),m=new Ft(g,c,x);if(s.sparse!==void 0){const p=Sl.SCALAR,v=Fr[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,N=new v(a[1],M,s.sparse.count*p),R=new l(a[2],S,s.sparse.count*c);o!==null&&(m=new Ft(m.array.slice(),m.itemSize,m.normalized));for(let L=0,q=N.length;L<q;L++){const b=N[L];if(m.setX(b,R[L*c]),c>=2&&m.setY(b,R[L*c+1]),c>=3&&m.setZ(b,R[L*c+2]),c>=4&&m.setW(b,R[L*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){const t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=i.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){const s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return h.magFilter=$d[d.magFilter]||En,h.minFilter=$d[d.minFilter]||Bs,h.wrapS=qd[d.wrapS]||xs,h.wrapT=qd[d.wrapT]||xs,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=s.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(u){l=!0;const d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let x=d;t.isImageBitmapLoader===!0&&(x=function(g){const m=new jt(g);m.needsUpdate=!0,d(m)}),t.load(Ta.resolveURL(u,r.path),x,void 0,f)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),u.userData.mimeType=a.mimeType||Ty(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){const r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[st.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let c=this.cache.get(o);c||(c=new Vf,Kn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(o,c)),i=c}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let c=this.cache.get(o);c||(c=new Gf,Kn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(o,c)),i=c}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=i.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return _h}loadMaterial(e){const t=this,i=this.json,s=this.extensions,r=i.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[st.KHR_MATERIALS_UNLIT]){const u=s[st.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new we(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Yt),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,St)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=pn);const h=r.alphaMode||El.OPAQUE;if(h===El.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===El.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==$e&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ke(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==$e&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==$e){const u=r.emissiveFactor;o.emissive=new we().setRGB(u[0],u[1],u[2],Yt)}return r.emissiveTexture!==void 0&&a!==$e&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,St)),Promise.all(l).then(function(){const u=new a(o);return r.name&&(u.name=r.name),is(u,r),t.associations.set(u,{materials:e}),r.extensions&&As(s,u,r),u})}createUniqueName(e){const t=lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return jd(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],h=Ey(l),u=s[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[st.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=jd(new At,l,t),s[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const h=a[c].material===void 0?by(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,x=h.length;f<x;f++){const g=h[f],m=a[f];let p;const v=l[f];if(m.mode===zn.TRIANGLES||m.mode===zn.TRIANGLE_STRIP||m.mode===zn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new zM(g,v):new nt(g,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===zn.TRIANGLE_STRIP?p.geometry=Wd(p.geometry,xf):m.mode===zn.TRIANGLE_FAN&&(p.geometry=Wd(p.geometry,Nl));else if(m.mode===zn.LINES)p=new VM(g,v);else if(m.mode===zn.LINE_STRIP)p=new mh(g,v);else if(m.mode===zn.LINE_LOOP)p=new WM(g,v);else if(m.mode===zn.POINTS)p=new XM(g,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Sy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),is(p,r),m.extensions&&As(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,x=u.length;f<x;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&As(s,u[0],r),u[0];const d=new Un;r.extensions&&As(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,x=u.length;f<x;f++)d.add(u[f]);return d})}loadCamera(e){let t;const i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new yn(P0.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new uh(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),is(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){const r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){const u=a[l];if(u){o.push(u);const d=new ze;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ph(o,c)})}loadAnimation(e){const t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){const f=s.channels[u],x=s.samplers[f.sampler],g=f.target,m=g.node,p=s.parameters!==void 0?s.parameters[x.input]:x.input,v=s.parameters!==void 0?s.parameters[x.output]:x.output;g.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(x),h.push(g))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],x=u[2],g=u[3],m=u[4],p=[];for(let v=0,M=d.length;v<M;v++){const S=d[v],N=f[v],R=x[v],L=g[v],q=m[v];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();const b=i._createAnimationTracks(S,N,R,L,q);if(b)for(let w=0;w<b.length;w++)p.push(b[w])}return new Hl(r,void 0,p)})}createNodeMesh(e){const t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){const a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){const t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(i.getDependency("node",o[l]));const c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,wy)});for(let f=0,x=u.length;f<x;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Hf:l.length>1?h=new Un:l.length===1?h=l[0]:h=new xt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),is(h,r),r.extensions&&As(i,h,r),r.matrix!==void 0){const u=new ze;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],s=this,r=new Un;i.name&&(r.name=s.createUniqueName(i.name)),is(r,i),i.extensions&&As(t,r,i);const a=i.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);const l=h=>{const u=new Map;for(const[d,f]of s.associations)(d instanceof Kn||d instanceof jt)&&u.set(d,f);return h.traverse(d=>{const f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){const a=[],o=e.name?e.name:e.uuid,c=[];Ji[r.path]===Ji.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(Ji[r.path]){case Ji.weights:l=$r;break;case Ji.rotation:l=Ws;break;case Ji.position:case Ji.scale:l=qr;break;default:switch(i.itemSize){case 1:l=$r;break;case 2:case 3:default:l=qr;break}break}const h=s.interpolation!==void 0?My[s.interpolation]:Gr,u=this._getArrayFromAccessor(i);for(let d=0,f=c.length;d<f;d++){const x=new l(c[d]+"."+Ji[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=ql(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const s=this instanceof Ws?vy:xp;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Ry(n,e,t){const i=e.attributes,s=new Wi;if(i.POSITION!==void 0){const o=t.json.accessors[i.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),o.normalized){const h=ql(Fr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new F,c=new F;for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,x=d.max;if(f!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(x[2]))),d.normalized){const g=ql(Fr[d.componentType]);c.multiplyScalar(g)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;const a=new bi;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function jd(n,e,t){const i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){n.setAttribute(o,c)})}for(const a in i){const o=$l[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){const a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return ht.workingColorSpace!==Yt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),is(n,e),Ry(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?yy(n,e.targets,t):n})}const Cy=1.7;async function wl(n){return new Yb().loadAsync(n)}function Ho(n,e,t=Cy){const i=n.scene,s=[];i.traverse(u=>{u.isSkinnedMesh&&s.push(u)});const r=new bb(i),a={},o=new F,c=u=>n.animations.find(d=>d.name.toLowerCase()===u||d.name.toLowerCase().endsWith("|"+u))||n.animations.find(d=>d.name.toLowerCase().indexOf(u)>=0);let l=null;for(const u of s)u.material.map&&!l&&(l=u.material.map);let h=null;for(const[u,d]of Object.entries(e)){const f=c(u);r.stopAllAction(),r.clipAction(f).reset().play(),a[u]=[];for(let g=0;g<d;g++){r.setTime(g/d*f.duration),i.updateMatrixWorld(!0);const m=[];for(const v of s){v.skeleton.update();const M=v.geometry,S=M.attributes.position,N=new Float32Array(S.count*3),R=new Float32Array(S.count*3),L=v.material.map?new we(1,1,1):v.material.color;for(let b=0;b<S.count;b++)o.fromBufferAttribute(S,b),v.applyBoneTransform(b,o),o.applyMatrix4(v.matrixWorld),N[b*3]=o.x,N[b*3+1]=o.y,N[b*3+2]=o.z,R[b*3]=L.r,R[b*3+1]=L.g,R[b*3+2]=L.b;const q=new At;q.setAttribute("position",new Ft(N,3)),q.setAttribute("color",new Ft(R,3)),q.setAttribute("uv",M.attributes.uv?M.attributes.uv:new Ft(new Float32Array(S.count*2),2)),M.index?q.setIndex(M.index.clone()):q.setIndex([...Array(S.count).keys()]),m.push(q)}const p=m.length>1?jb(m,!1):m[0];if(!h){p.computeBoundingBox();const v=p.boundingBox,M=t/(v.max.y-v.min.y);h=new ze().makeScale(M,M,M).multiply(new ze().makeTranslation(-(v.min.x+v.max.x)/2,-v.min.y,-(v.min.z+v.max.z)/2))}p.applyMatrix4(h),p.computeVertexNormals(),p.computeBoundingSphere(),a[u].push(p)}}return{frames:a,map:l}}function Ly(n,e){const t=n.attributes.position,i=n.index.array,s=t.count,r=new Int32Array(s),a=new Map,o=[];for(let h=0;h<s;h++){const u=Math.round(t.getX(h)/e)+","+Math.round(t.getY(h)/e)+","+Math.round(t.getZ(h)/e);let d=a.get(u);d===void 0&&(d=o.length,a.set(u,d),o.push(h)),r[h]=d}const c=new At;for(const h of["position","color","uv"]){const u=n.attributes[h];if(!u)continue;const d=u.itemSize,f=new Float32Array(o.length*d);o.forEach((x,g)=>{for(let m=0;m<d;m++)f[g*d+m]=u.array[x*d+m]}),c.setAttribute(h,new Ft(f,d))}const l=[];for(let h=0;h<i.length;h+=3){const u=r[i[h]],d=r[i[h+1]],f=r[i[h+2]];u!==d&&d!==f&&u!==f&&l.push(u,d,f)}return c.setIndex(l),c.computeVertexNormals(),c.computeBoundingSphere(),c}class Go{constructor(e,t,i){this.mat=new on({map:t.map||null,vertexColors:!0}),this.sets={},this.cap=i,this.all=[];for(const[c,l]of Object.entries(t.frames))this.sets[c]=l.map(h=>{const u=new Yn(h,this.mat,i);return u.instanceMatrix.setUsage(Dr),u.instanceColor=new Vs(new Float32Array(i*3),3),u.instanceColor.setUsage(Dr),u.count=0,u.frustumCulled=!1,u.visible=!1,e.add(u),this.all.push(u),u.userData.hi=h,u});const s=document.createElement("canvas");s.width=s.height=64;const r=s.getContext("2d"),a=r.createRadialGradient(32,32,2,32,32,31);a.addColorStop(0,"rgba(0,0,0,0.55)"),a.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=a,r.fillRect(0,0,64,64);const o=new Nn(1,1);o.rotateX(-Math.PI/2),this.shadowTex=new Ys(s),this.shadow=new Yn(o,new $e({map:this.shadowTex,transparent:!0,depthWrite:!1}),i),this.shadow.instanceMatrix.setUsage(Dr),this.shadow.count=0,this.shadow.frustumCulled=!1,this.shadow.renderOrder=-1,e.add(this.shadow),this._m=new ze,this._q=new Qt,this._e=new ea,this._p=new F,this._s=new F,this.ns=0}setLod(e){this.lod=!!e;for(const t of this.all)e&&!t.userData.lo&&(t.userData.lo=Ly(t.userData.hi,.085)),t.geometry=e?t.userData.lo:t.userData.hi;this.shadow.visible=!1}tris(){let e=0;for(const t of this.all)e+=t.geometry.index.count/3;return e}begin(){for(const e of this.all)e.count=0;this.ns=0}push(e,t,i,s,r,a,o,c,l,h=0,u=1,d=0){const f=this.sets[e],x=Math.floor((t%1+1)%1*f.length)%f.length,g=f[x];if(g.count>=this.cap)return;const m=g.count++;if(this._e.set(-h,r,0,"YXZ"),this._q.setFromEuler(this._e),this._p.set(i,d,s),this._s.set(a,a*u,a),this._m.compose(this._p,this._q,this._s),g.setMatrixAt(m,this._m),g.instanceColor.setXYZ(m,o,c,l),h<.3&&this.ns<this.cap){this._q.identity(),this._p.set(i,.02,s);const p=a*1.25;this._s.set(p,1,p),this._m.compose(this._p,this._q,this._s),this.shadow.setMatrixAt(this.ns++,this._m)}}end(){for(const e of this.all)e.visible=e.count>0,e.count&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0);this.shadow.count=this.ns,this.shadow.visible=this.ns>0&&!this.lod,this.ns&&(this.shadow.instanceMatrix.needsUpdate=!0)}}const ge=n=>document.getElementById(n),bn=new URLSearchParams(location.search),_p=bn.get("fast")==="1";let vp=bn.get("god")==="1";const vs=/iPhone|iPad|iPod|Android/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform||"")||typeof matchMedia=="function"&&matchMedia("(pointer:coarse)").matches,Mp=()=>Math.min(60,+(bn.get("fps")||(k.saver?24:30))),lc=340;let hc=300;Eb();k.musicVol==null&&(k.musicVol=k.music===0?0:.6);k.ambVol==null&&(k.ambVol=.6);np(k.sound);ip(1);rp(k.musicVol,k.ambVol);k.saver==null&&(k.saver=vs?1:0);bn.get("saver")!=null&&(k.saver=+bn.get("saver"));if(!k.mig6){const n={riley:"bat",nyx:"pistol",maya:"aura",kat:"drone",hana:"shotgun",momo:"knives",raven:"orbit",vera:"mines"};k.essence=(k.essence||0)+Math.min(1500,150+(k.runs||0)*25+(k.bosses||0)*40+Math.floor((k.kills||0)/50)),k.forge=k.forge||{};for(const i of k.unlocked||[])n[i]&&!k.forge[n[i]]&&(k.forge[n[i]]=1);for(const i of Vb)k.forge[i]=k.forge[i]||1;const e=k.perks||{};let t=0;for(const i of["reroll","banish"]){for(let s=0;s<(e[i]||0);s++)t+=90+s*90;delete e[i]}k.coins=(k.coins||0)+t,k.mig6=1,k.migNote={ess:k.essence,refund:t},zt()}k.mats=k.mats||{};k.base=k.base||{};if(!k.mig7){if((k.runs||0)>0||(k.essence||0)>0){k.base.fire=1,k.base.forge=1,Object.values(k.sanctum||{}).some(e=>e>0)&&(k.base.sanctum=1),Object.values(k.perks||{}).some(e=>e>0)&&(k.base.train=1);for(const[e,t]of[["wood",20],["stone",12],["iron",4],["cloth",6]])k.mats[e]=(k.mats[e]||0)+t}k.mig7=1}let Fa=mp+(k.base.vault?2:0);function Jt(n){return(k.base[n]||0)>0}k.sanctum=k.sanctum||{};k.forge=k.forge||{pistol:1,bat:1,aura:1};const Py=ge("c"),ii=new Ff({canvas:Py,antialias:!vs,stencil:!1,powerPreference:"default"});let ls=k.saver?.8:Math.min(window.devicePixelRatio||1,vs?1.5:2);ii.setPixelRatio(ls);const Tt=new Of,yt=new yn(40,1,1,110),$s=56*Math.PI/180;let ps=34;const $t={hx:9,zt:-16,zb:10};ka.onLoad=()=>{Ot=!0};let mt=lp(Tt,"town");const mn=Gb(Tt,vs);mn.setWorld(mt);const Lh={town:{name:"Greenwood Ruins",sub:"Ghouls, cave spiders and wraiths. A ruined keep, lava and poison mist"},chapel:{name:"Hollow Vale",sub:"Skeleton knights, banshees and shadow stalkers. Moonlit crypts"}},uc=n=>n==="town"||(k.runs||0)>=1,bp={};for(const n in Nr)bp[n]=Nr[n].tint.slice();let ti=null;const Bn={cur:null,t:0,spawnT:4};let Vo=null;function Iy(){if(Vo)return Vo;const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d"),t=e.createRadialGradient(32,32,4,32,32,32);return t.addColorStop(0,"rgba(255,255,255,0.75)"),t.addColorStop(.7,"rgba(255,255,255,0.45)"),t.addColorStop(.92,"rgba(255,255,255,0.7)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),Vo=new Ys(n),Vo}function yp(n){for(const r in Nr){const a=Gd[n]&&Gd[n][r];Nr[r].tint=a?a[1].slice():bp[r].slice(),Nr[r].name=a?a[0]:r}ti&&(Tt.remove(ti),ti.geometry.dispose(),ti.material.dispose());const e=Ac[n]||[],t=new mi(1,28);t.rotateX(-Math.PI/2),ti=new Yn(t,new $e({transparent:!0,opacity:.6,depthWrite:!1,map:Iy()}),Math.max(1,e.length)),ti.count=e.length,ti.renderOrder=1;const i=new ze,s=new we;e.forEach((r,a)=>{i.makeScale(r.r,1,r.r),i.setPosition(r.x,.09,r.z),ti.setMatrixAt(a,i),ti.setColorAt(a,s.setHex(Yo[r.k].col))}),Tt.add(ti),Bn.cur=null}function Dy(){const n=Ac[mt.map]||[];for(const e of n){const t=Math.random()*6.283,i=rt.addCont("chest",e.x+Math.cos(t)*e.r*.4,e.z+Math.sin(t)*e.r*.4),s=rt.addCont(mt.map==="chapel"?"coffin":"car",e.x-Math.cos(t)*e.r*.45,e.z-Math.sin(t)*e.r*.45);for(const r of[i,s])r&&(r.danger=1)}for(const e of rt.cont)n.some(t=>Math.hypot(e.x-t.x,e.z-t.z)<t.r)&&(e.danger=1)}function Sp(n,e){const t=Ac[mt.map]||[];for(const i of t)if((n-i.x)*(n-i.x)+(e-i.z)*(e-i.z)<i.r*i.r)return i;return null}function Uy(n){const e=Sp(_.x,_.z);if(e!==Bn.cur&&(Bn.cur=e,ri.dk=-1,e&&!it&&Bt(Yo[e.k].name+": "+Yo[e.k].sub,2600)),!e)return;const t=Yo[e.k];if(t.dps&&(Bn.t+=n,Bn.t>=1&&(Bn.t-=1,eo(t.dps+Ue.armor))),Bn.spawnT-=n,Bn.spawnT<=0){Bn.spawnT=5;const i=Jr(),s=Math.random()*6.283,r=e.x+Math.cos(s)*(e.r+3),a=e.z+Math.sin(s)*(e.r+3),o=Vi(i>=6?"brute":"tank",r,a,{hpMul:Up()*1.4});o&&(o.zone=1)}}function Ep(n){(!Lh[n]||!uc(n))&&(n="town"),mt.map!==n&&(Tt.remove(mt.root),mt.root.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(e.material.map&&e.material.map.dispose(),e.material.dispose())}),mt=lp(Tt,n),mn.setWorld(mt),yp(n),Ot=!0)}function Rc(){const n=window.innerWidth,e=window.innerHeight;ii.setSize(n,e,!1),yt.aspect=n/e;const t=Math.atan(Math.tan(yt.fov*Math.PI/360)*yt.aspect);ps=Math.max(30,7.6/Math.tan(t)),yt.updateProjectionMatrix(),yt.position.set(0,Math.sin($s)*ps,Math.cos($s)*ps),yt.lookAt(0,0,0),yt.updateMatrixWorld();const i=new yb,s=new ns(new F(0,1,0),0),r=new F;let a=0,o=0,c=0;for(const[l,h]of[[-1,1],[1,1],[-1,-1],[1,-1]])i.setFromCamera({x:l,y:h},yt),i.ray.intersectPlane(s,r)&&(a=Math.max(a,Math.abs(r.x)),h>0?o=r.z:c=r.z);$t.hx=a,$t.zt=o,$t.zb=c,Ot=!0}const P={mode:"load",clock:0,time:0,spawnAcc:0,nextElite:180,nextSwarm:120,bossIdx:0,boss:null,lvlQ:0,wallHp:260,wallBroken:!1,chests:[],hintWall:0,toastT:0,over:!1,quality:3},_={},Ue={};let dc=0;const rt=$b({scene:Tt,mobile:vs,getW:()=>mt,P:_,G:P,burst:(...n)=>It(...n),ring:(...n)=>Lt(...n),sfx:n=>qe(n),inBounds:(n,e,t)=>zi(n,e,t),onPick:(n,e,t)=>Bp(n,e,t),onOpen:(n,e)=>{if(jp(n),!it&&(n.type==="car"||n.type==="chest")&&Math.random()<(n.danger?.2:.1)){const t=Vi("elite",n.x+1.2,n.z,{});t&&(t.mimic=1,qs("Mimic!","The chest had teeth. Kill it for a big essence drop.","Danger","rift"),qe("boss"))}e>=3&&(P.shake=Math.max(P.shake||0,.06)),Math.random()<(h1[n.type]||.25)*(it&&it.noRelic?0:1)&&setTimeout(()=>{(P.mode==="play"||P.mode==="extract")&&Dc(null,Uh((n.type==="chest"?1.2:n.def.boost||0)+(n.danger?.5:0)))},450)},onExtractOpen:n=>{qe("chest"),n.moved?Bt(n.final?"The extract point moved. The Rift is closing.":"The extract point moved. Follow the arrow.",2200):qs("Extract point open","Follow the arrow, then hold still in the beam for 2s to bank your bag and essence.","Extract","ex")},onExtractClose:()=>Bt("The extract point faded",1800)});function Ny(n){Object.assign(_,{girl:n,x:0,z:0,fx:0,fz:-1,hp:100,maxHp:100,xp:0,lv:1,need:1e9,ess:0,essAcc:0,mats:{},relics:{},relicN:0,relicList:[],skT:0,inv:0,dashT:0,leechN:0,kills:0,coins:0,coinAcc:0,weapons:[],passives:{},regenAcc:0,flash:0,bless:0,pact:0,shrineUsed:0,shrineT:0,secrets:0,bosses:0,mv:0,newUnlocks:[],bag:[],banned:{},rerolls:1+((k.perks||{}).reroll||0),banishes:1+((k.perks||{}).banish||0),tilt:0,dustT:0});const e=k.forge[k.lastSpell]?k.lastSpell:"pistol";_.weapons.push({id:e,flv:k.forge[e]||1,pts:{},total:0,evo:0,t:.3,a:0,n:0,sc:0,pend:0,pa:0,cds:[0,0,0,0]}),Ja(),_.hp=_.maxHp}function Ja(){const n=si[_.girl].mod;_.passives;const e=k.perks||{},t=k.sanctum||{},i=_.relics||{};Ue.might=1+(n.might||0)+(e.might||0)*.05+(t.pow||0)*.08+(i.might||0)/100+(_.pact?.2:0),Ue.cd=(1-(n.cd||0))*(1-(t.haste||0)*.05)*(1-(i.cd||0)/100),Ue.speed=5*(1+(n.speed||0)+(t.swift||0)*.05+(i.speed||0)/100),Ue.magnet=2.6*(1+(n.magnet||0)+(e.magnet||0)*.1+(t.reach||0)*.15+(i.magnet||0)/100),Ue.armor=(n.armor||0)+(k.base.walls||0)+(t.ward||0)+(i.ward||0),Ue.regen=(n.regen||0)+(i.regen||0),Ue.area=1+(n.area||0)+(i.area||0)/100,Ue.luck=(n.luck||0)+(e.luck||0)*.06+(i.crit||0)/50,Ue.xp=(1+(e.soul||0)*.06+(i.ess||0)/100)*(_.bless?1.25:1),Ue.coins=1;const s=100+(Jt("fire")?20:0)+(n.hp||0)+(e.hp||0)*10+(t.vit||0)*12+(i.vigor||0);_.maxHp!==s&&(_.hp+=s-_.maxHp,_.maxHp=s),dc++}function Yd(n,e){for(const t in e)t.endsWith("*")?n[t.slice(0,-1)]*=e[t]:n[t]=(n[t]||0)+e[t]}function ky(n){if(n._v===dc&&n._l===n.flv)return n.s;const e=Object.assign({},Kf[n.id].base),t=Za[n.id],i=_s[n.id].path,s=Math.min(Bi,n.flv||1);for(let a=0;a<Math.min(s-1,i.length);a++)Yd(e,t[i[a]].patch);s>=Bi&&Yd(e,wc[n.id].patch),e.dmg*=1.7*(1+(s-1)*.08),e.cd&&(e.cd*=.85),n.id==="pistol"&&(e.home=Math.max(e.home||0,.7));const r=_.relics&&_.relics.multi||0;return r&&(e.n!=null?e.n+=r:e.arc!=null?e.arc=Math.min(6.3,e.arc+r*.8):e.radius!=null&&(e.radius*=1+r*.15)),n.evo=s>=Bi?1:0,n.total=s,n.s=e,n._v=dc,n._l=n.flv,e}const Tp=[],Oa=[],gt=[];let Fy=1;for(let n=0;n<lc;n++)Tp.push({on:!1,dead:!1,i:n}),Oa.push(lc-1-n);const wp=[],za=[],Dn=[],Ba=480;for(let n=0;n<Ba;n++)wp.push({on:!1,hits:[],i:n}),za.push(Ba-1-n);const Ap=[],Ha=[],un=[],jl=360;for(let n=0;n<jl;n++)Ap.push({on:!1,i:n}),Ha.push(jl-1-n);const Cc=[],Gi=[],Hn=[],Yl=260;for(let n=0;n<Yl;n++)Cc.push({on:!1,i:n}),Gi.push(Yl-1-n);const ss=[],Oy=70,es=[],wa=[],Ma=[],zy=2,By=82,ms=82,Aa=new Int32Array(ms*ms),Ph=new Int32Array(lc),hs=n=>Math.max(0,Math.min(ms-1,Math.floor((n+By)/zy)));function Hy(){Aa.fill(-1);for(let n=0;n<gt.length;n++){const e=gt[n],t=hs(e.z)*ms+hs(e.x);Ph[n]=Aa[t],Aa[t]=n}}function dn(n,e,t,i){const s=hs(n-t-1),r=hs(n+t+1),a=hs(e-t-1),o=hs(e+t+1);for(let c=a;c<=o;c++)for(let l=s;l<=r;l++)for(let h=Aa[c*ms+l];h!==-1;h=Ph[h]){const u=gt[h];if(!u||u.dead)continue;const d=u.x-n,f=u.z-e,x=t+u.r;if(d*d+f*f<=x*x&&i(u)===!0)return}}function Ps(n,e,t,i){let s=null,r=t*t;for(let a=0;a<gt.length;a++){const o=gt[a];if(o.dead||i&&i.indexOf(o)>=0)continue;const c=o.x-n,l=o.z-e,h=c*c+l*l;h<r&&(r=h,s=o)}return s}const rs=new we,sn=new ze,rn=new Qt,Je=new F,Zt=new F,fc=new F(0,1,0);function Ks(n,e,t){const i=new Yn(n,e,t);return i.instanceMatrix.setUsage(Dr),i.instanceColor=new Vs(new Float32Array(t*3),3),i.count=0,i.frustumCulled=!1,Tt.add(i),i}const vr=Ks(new Fs(1,0),new $e,Ba),Mr=Ks(new Xr(1,0),new on({emissive:2236962}),jl),br=Ks(new hn(1,1,1),new $e,Yl),yr=Ks(new an(.42,.42,.12,10),new on({emissive:3355443}),24),Sr=Ks(new an(.35,.42,.22,8),new on,16),Er=Ks(new hn(.6,.18,.6),new on({emissive:2245717}),4),gi=new nt(new mi(1,40),new $e({color:10189823,transparent:!0,opacity:.16,depthWrite:!1}));gi.rotation.x=-Math.PI/2;gi.position.y=.04;gi.visible=!1;Tt.add(gi);const Gy=new $e({color:16751178,transparent:!0,opacity:.6,depthWrite:!1,side:pn}),Al={},Rp=[0,1].map(()=>{const n=new nt(new At,Gy.clone());return n.visible=!1,n.position.y=.5,Tt.add(n),n.userData.t=0,n}),Ih=[];for(let n=0;n<6;n++){const e=new nt(new vi(.85,1,36),new $e({color:16756810,transparent:!0,opacity:0,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.position.y=.06,e.visible=!1,e.userData={t:0,max:1,r:1},Tt.add(e),Ih.push(e)}const jn=new nt(new Nn(1,1),new $e({color:15026253,transparent:!0,opacity:.35,depthWrite:!1}));jn.rotation.x=-Math.PI/2;jn.position.y=.05;jn.visible=!1;Tt.add(jn);const Vy=new hn(1.2,.8,.8),Wy={boss:new on({color:10514490,emissive:3809280}),gold:new on({color:15911244,emissive:5914624})},Xy=new vh,Wo={};function Lc(n){return Wo[n]||(Wo[n]=Xy.load(`art/token-${n}.png`,()=>{Ot=!0}),Wo[n].colorSpace=St),Wo[n]}const fn=new fh(new yc({map:null,depthWrite:!0}));fn.scale.set(2,2,1);fn.position.y=1.4;fn.renderOrder=10;fn.material.depthTest=!1;Tt.add(fn);const Kd=(()=>{const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,31);t.addColorStop(0,"rgba(0,0,0,0.6)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);const i=new nt(new Nn(1.9,1.9),new $e({map:new Ys(n),transparent:!0,depthWrite:!1}));return i.rotation.x=-Math.PI/2,i.position.y=.03,Tt.add(i),i})(),Zr=new nt(new vi(.62,.8,28),new $e({color:16777215,transparent:!0,opacity:.85,depthWrite:!1}));Zr.rotation.x=-Math.PI/2;Zr.position.y=.05;Tt.add(Zr);const Cp=new At;Cp.setAttribute("position",new dt([0,0,1.25,-.25,0,.9,.25,0,.9],3));const Ra=new nt(Cp,new $e({color:16777215,transparent:!0,opacity:.8,depthWrite:!1,side:pn}));Ra.position.y=.06;Tt.add(Ra);const Lp=[],Qa=[],di=[],Ga=220;for(let n=0;n<Ga;n++)Lp.push({i:n}),Qa.push(Ga-1-n);const $y=(()=>{const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d"),t=e.createRadialGradient(32,32,1,32,32,31);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,0.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Ys(n)})(),Pp=new Nn(1,1);Pp.rotateX(-$s);const oi=Ks(Pp,new $e({map:$y,transparent:!0,depthWrite:!1,blending:zs}),Ga+Ba);oi.renderOrder=5;const Ip=()=>Qa.length>(P.saver?Ga/2:0);function xi(n,e,t,i,s,r,a=0,o=.6,c=0){if(!Ip())return;const l=Lp[Qa.pop()];l.x=n,l.y=e,l.z=t,l.vx=a,l.vy=o,l.vz=c,l.col=i,l.sz=s,l.life=l.max=r,di.push(l)}const gs=new fh(new yc({map:null,transparent:!0,opacity:.55,depthWrite:!1}));gs.scale.set(2,2,1);gs.visible=!1;Tt.add(gs);let _i=null,Ko=null,Zo=null;const pi={},Va={visible:!1},Jr=()=>P.clock/60,Dp=()=>1+(_.relicN||0)*.012,Up=()=>(1+Jr()*.11+Math.max(0,Jr()-10)*.1275)*Dp()*(1+rt.D*.0025),Dh=()=>(1+Jr()*.047+Math.max(0,Jr()-12)*.0255)*(1+mn.night*.12)*(1+rt.D*.0015);function Vi(n,e,t,i){if(Oa.length<=(i&&i.boss?0:4))return null;const s=Tp[Oa.pop()],r=Nr[n]||i.def;return Object.assign(s,{on:!0,dead:!1,uid:Fy++,t:n,d:r,x:e,z:t,kx:0,kz:0,hp:r.hp*(i&&i.hpMul?i.hpMul:Up()),r:r.r,sc:r.scale,ph:Math.random(),fl:0,slow:0,atk:0,cd:1+Math.random()*2,sx:0,sz:0,life:0,ocd:0,rot:0,boss:!!(i&&i.boss),st:"chase",bt:3,ring:4,anim:r.anim,spd:r.spd*(.9+Math.random()*.2),wob:.5+Math.random()*1,pr:.82+Math.random()*.36}),s.mhp=s.hp,gt.push(s),s}function Wa(){for(let n=0;n<6;n++){const e=($t.hx+2)*2,t=$t.zb-$t.zt+4,i=2*(e+t);let s=Math.random()*i,r,a;if(s<e?(r=-$t.hx-2+s,a=$t.zt-2):(s-=e)<e?(r=-$t.hx-2+s,a=$t.zb+2):(s-=e)<t?(r=-$t.hx-2,a=$t.zt-2+s):(s-=t,r=$t.hx+2,a=$t.zt-2+s),r+=_.x,a+=_.z,r>=-Pe+1&&r<=Pe-1&&a>=-Pe+1&&a<=Pe-1)return[r,a];if(n===5)return[Math.max(-Pe+1,Math.min(Pe-1,r)),Math.max(-Pe+1,Math.min(Pe-1,a))]}}function qy(n){const e=[["walker",1],["runner",n>=1?.25+n*.03:0],["spitter",n>=3?.12+n*.004:0],["tank",n>=4?.07+n*.006:0],["crawler",n>=2?.12:0],["leaper",n>=3?.08+n*.003:0],["bloater",n>=4?.07:0],["ghost",n>=6?.08:0],["screamer",n>=7?.035:0],["brute",n>=8?.04+n*.002:0]];let t=0;for(const s of e)t+=s[1];let i=Math.random()*t;for(const s of e)if((i-=s[1])<=0)return s[0];return"walker"}let Xo=0;function jy(n){const e=Jr();Xo=0;for(const i of gt)i.t!=="swarm"&&!i.dead&&Xo++;const t=Math.min(hc,Math.floor((12+e*15+Math.max(0,e-14)*12)*(_.pact?1.4:1)*(1+mn.night*.15)*(1+rt.D*.002)));for(P.spawnAcc=Math.min(12,P.spawnAcc+n*(6+e*2.5)*(_p?4:1));P.spawnAcc>=1&&Xo<t;){P.spawnAcc-=1;const[i,s]=Wa();if(Vi(qy(e),i,s))Xo++;else break}if(e>=2&&P.clock>=P.nextSwarm&&(P.nextSwarm+=45,Yy(12+Math.floor(e*1.5))),P.clock>=P.nextElite){P.nextElite+=e>=10?60:120;const[i,s]=Wa();Vi("elite",i,s)}P.bossIdx<Ua.length&&P.clock>=Ua[P.bossIdx].at&&Np(P.bossIdx++),P.clock>=Na&&!P.over&&no(!0)}function Yy(n){const e=Math.floor(Math.random()*4),t=[Math.PI,0,Math.PI/2,-Math.PI/2][e],i=Math.sin(t),s=Math.cos(t),r=_.x-i*(Math.max($t.hx,-$t.zt)+4),a=_.z-s*(Math.max($t.hx,-$t.zt)+4);for(let o=0;o<n;o++){const c=(o/n-.5)*9,l=r+s*c+(Math.random()-.5)*2,h=a-i*c+(Math.random()-.5)*2;if(!zi(l,h,!1))continue;const u=Vi("swarm",l,h);u&&(u.sx=i,u.sz=s,u.life=16)}}function Np(n){const e=Ua[n],[t,i]=Wa(),s=Vi("boss",t,i,{boss:!0,hpMul:1+(Dp()-1)*.51,def:{hp:e.hp,spd:1.7,dmg:22+n*8,xp:0,scale:1,anim:"walk",r:1.5,kbRes:1}});s&&(s.bi=n,s.kind=e.kind||"giant",s.enr=0,s.slamT=6,s.addT=10,s.blinkT=5,s.spiT=3,s.spiOn=0,P.boss=s,it&&it.bosses.push({i:n,name:e.name,spawn:Math.round(P.clock),hp:Math.round(s.mhp),death:null}),s.name=e.name,Va.visible=!0,qe("boss"),qs(e.name,e.kind==="witch"?"She blinks and spins bullets. Keep moving.":"Watch the red circle: it slams the ground."),Bh(!0))}function Sn(n,e,t,i,s,r){if(n.dead||n.phased)return;n.d.armor&&n.hp>n.mhp*.5&&(e*=n.d.armor);let a=Math.random()<.05+Ue.luck*.5+(r||0);if(a&&(e*=2),e=Math.round(e),n.hp-=e,n.fl=.1,n.sq=.12,s&&!n.boss){const o=s*(1-(n.d.kbRes||0)),c=Math.hypot(t,i)||1;n.kx+=t/c*o*3,n.kz+=i/c*o*3}Pc(n.x,1.8*n.sc,n.z,String(e),a?"crit":"hit"),n.hp<=0?Xa(n):qe("hit")}function Ky(n){Lt(n.x,n.z,2.6,10477658,.4),It(n.x,.8,n.z,14,10477658,7),qe("boom"),Math.hypot(_.x-n.x,_.z-n.z)<2.6&&eo(16*Dh()),dn(n.x,n.z,2.6,e=>{e!==n&&!e.dead&&!e.boss&&Sn(e,25,e.x-n.x,e.z-n.z,1)})}function Xa(n,e){if(n.dead=!0,e)return;qe("pop"),_.kills++;const t=n.d;if(_.relics.leech&&++_.leechN%10===0&&Zs(_.relics.leech),n.t==="elite"&&Math.random()<.4&&Dc(null,Uh(1)),n.boss){_1(n);return}{const i=rt.D,s=n.t==="elite"?.7:n.t==="tank"||n.t==="brute"||n.t==="screamer"?.06:.005*(1+i/50);Math.random()<s&&rt.dropAt(n.x,n.z,n.t==="elite"?.8:.2,1)}if(zp(n.x,n.z,n.t==="elite"||n.t==="tank"||n.t==="brute"?4:2,n.t==="ghost"?10465496:6183016,.17*n.sc),mn.decal(n.x,n.z,n1[n.t]||4854808,.45*n.sc),n.t==="elite"){Di(n.x,n.z,2,25);for(let i=0;i<4;i++)Di(n.x+(Math.random()-.5)*2,n.z+(Math.random()-.5)*2,3,5);Math.random()<.5?Di(n.x+1,n.z,5,0):Di(n.x+1,n.z,4,30)}else{Di(n.x,n.z,t.xp>=5?1:0,t.xp);const i=Ue.luck;Math.random()<.012+i*.02&&Di(n.x+.4,n.z,3,1),Math.random()<.004&&Di(n.x-.4,n.z,4,20)}if(n.t==="bloater"){Ky(n);return}if(n.d.model){It(n.x,.8,n.z,6,n.t==="ghost"?12571903:n.t==="screamer"?16743129:6957610,4);return}n.t==="tank"?(It(n.x,1,n.z,14,10185686,7),Lt(n.x,n.z,2.2,10185686,.35)):n.t==="swarm"?It(n.x,.6,n.z,4,15258234,4):(n.t==="spitter"?It(n.x,.4,n.z,8,8313175,4):It(n.x,1,n.z,3,6957610,3),ss.length<Oy&&ss.push({x:n.x,z:n.z,rot:n.rot,sc:n.sc,tint:t.tint,anim:n.anim,ph:n.ph,t:0,dir:n.t==="runner"?-1:1}))}function eo(n){if(vp||P.over||_.inv>0||_.dashT>0)return;const e=Math.max(1,Math.round(n-Ue.armor));if(_.dmgTaken=(_.dmgTaken||0)+e,_.hp-=e,_.flash=.18,Pc(_.x,2.3,_.z,"-"+e,"down"),qe("hurt"),_.hp<=0){if(it&&it.immortal){it.downs.push(Math.round(P.clock)),_.hp=_.maxHp;return}_.hp=0,no(!1)}}function Zs(n){const e=Math.min(n,_.maxHp-_.hp);e>=1?(_.hp+=e,Pc(_.x,2.3,_.z,"+"+Math.round(e),"up")):_.hp=Math.min(_.maxHp,_.hp+n)}const ci={last:0,acc:0,t:0};function kp(n){_.essAcc+=n*Ue.xp*(Jt("alchemy")?1.15:1);const e=Math.floor(_.essAcc);e>0&&(_.essAcc-=e,_.ess+=e)}function Ca(n,e,t,i){if(P.wallBroken)return!1;const s=Fi.z-.6;return n>Fi.x0-t&&n<Fi.x1+t&&Math.abs(e-s)<.7+t?(P.wallHp-=i,mt.wall.material.emissive.setHex(5583650),P.wallFl=.1,P.wallHp<=0&&Fp(),!0):!1}function Fp(){if(!P.wallBroken){P.wallBroken=!0,mt.wall.visible=!1,It(0,1.2,Fi.z-.6,30,9067082,8),Lt(0,Fi.z,4,16764778,.6),qe("boom"),_.secrets++,k.secrets=(k.secrets||0)+1,Bt("Secret room found!",2600);for(let n=0;n<8;n++)Di(kt.cx+(Math.random()-.5)*12,kt.cz+(Math.random()-.5)*6,3,10);Op(kt.cx,kt.cz-2,"gold"),kh(),zt()}}const Zy=[10189823,12159999,14199039,15911244,16743080,16777215];function Di(n,e,t,i){if(!Ha.length){if(t<=2)for(let o=0;o<un.length;o++){const c=un[o];if(c.kind<=2){c.v+=i,c.kind=Math.max(c.kind,c.v>=25?2:c.v>=5?1:0);return}}return}const s=Ap[Ha.pop()],r=Math.random()*6.283,a=1.2+Math.random()*1.6;Object.assign(s,{on:!0,x:n,z:e,kind:t,v:i,mag:!1,sp:0,b:Math.random()*6,pop:.38,pvx:Math.cos(r)*a,pvz:Math.sin(r)*a}),un.push(s)}function Op(n,e,t){const i=new nt(Vy,Wy[t]);i.position.set(n,.4,e),Tt.add(i),P.chests.push({x:n,z:e,kind:t,m:i})}function Jy(n){const e=Ue.magnet,t=e*e;for(let i=un.length-1;i>=0;i--){const s=un[i],r=_.x-s.x,a=_.z-s.z,o=r*r+a*a;if(s.pop>0){s.pop-=n,s.x+=s.pvx*n,s.z+=s.pvz*n;continue}if(!s.mag&&o<t&&(s.mag=!0),s.mag){s.sp=Math.min(22,s.sp+n*30);const c=Math.sqrt(o)||1,l=Math.min(c,s.sp*n);s.x+=r/c*l,s.z+=a/c*l}o<.5&&(Qy(s),s.on=!1,Ha.push(s.i),un[i]=un[un.length-1],un.pop())}}function Qy(n){if(n.kind<=2)kp(n.v),qe("ess"),!P.saver&&Ip()&&xi(_.x,1.2,_.z,12164095,.9,.35);else if(n.kind===3){_.coinAcc+=n.v*Ue.coins;const e=Math.floor(_.coinAcc);_.coinAcc-=e,_.coins+=e,qe("coin"),e&&Pc(_.x,2.3,_.z,"+"+e,"gold")}else if(n.kind===4)Zs(n.v);else if(n.kind===5){for(const e of un)e.kind<=3&&(e.mag=!0);qe("chest")}}function It(n,e,t,i,s,r){P.saver&&(i=Math.ceil(i/2));for(let a=0;a<i&&Gi.length;a++){const o=Cc[Gi.pop()],c=Math.random()*6.283,l=r*(.4+Math.random()*.6);Object.assign(o,{on:!0,x:n,y:e,z:t,vx:Math.cos(c)*l,vy:2+Math.random()*4,vz:Math.sin(c)*l,life:.5+Math.random()*.3,max:.8,col:s,sz:.12+Math.random()*.14,g:14}),Hn.push(o)}}function zp(n,e,t,i,s=.3){(P.lowFx||vs)&&(t=Math.ceil(t/2));for(let r=0;r<t&&Gi.length>20;r++){const a=Cc[Gi.pop()],o=Math.random()*6.283;Object.assign(a,{on:!0,x:n+Math.cos(o)*.3,y:.5+Math.random()*.6,z:e+Math.sin(o)*.3,vx:Math.cos(o)*.8,vy:.6+Math.random()*.6,vz:Math.sin(o)*.8,life:.55+Math.random()*.25,max:.8,col:i,sz:s*(.7+Math.random()*.6),g:-.8}),Hn.push(a)}}let Zd=0;function e1(n){return n.id==="scrap"&&_.bag.some(e=>e.id==="scrap")}function Bp(n,e,t){if(n.id==="scrap"&&e1(n))_.bag.find(i=>i.id==="scrap").n+=n.n;else if(_.bag.length<Fa)_.bag.push(n);else{let i=0;_.bag.forEach((r,a)=>{const o=_.bag[i];(r.r<o.r||r.r===o.r&&cc(r)<cc(o))&&(i=a)});const s=_.bag[i];if(n.r>s.r)_.bag[i]=n,rt.dropItem(_.x,_.z,s).block=3,Bt(`Bag full: swapped ${cn[s.id].name} for ${cn[n.id].name}`,1800);else return P.time-Zd>3&&(Zd=P.time,Bt("Bag full",1200)),!1}return t1(n,e,t),qe("chime"+n.r),n.r>=3&&$a(n),!0}const Rl=[];let Hp=0;function t1(n,e,t){Hp++;const i=ge("flyers"),s=ge("bag");if(!i||!s||it){Cl();return}Je.set(e,.8,t).project(yt);const r=(Je.x*.5+.5)*innerWidth,a=(-Je.y*.5+.5)*innerHeight,o=s.getBoundingClientRect(),c=o.left+16,l=o.top+16;let h=Rl.find(g=>!g.busy);if(!h){if(Rl.length>=8){Cl();return}h={img:document.createElement("img"),busy:!1},h.img.alt="",i.appendChild(h.img),Rl.push(h)}h.busy=!0,h.img.src=Yf("r-"+Zn[n.r].id),h.img.style.display="block";const u=(r+c)/2,d=Math.min(a,l)-90,f=h.img.animate?h.img.animate([{transform:`translate(${r-14}px,${a-14}px) scale(.6)`,opacity:1},{transform:`translate(${u-14}px,${d-14}px) scale(1.35)`,opacity:1,offset:.45},{transform:`translate(${c-14}px,${l-14}px) scale(.7)`,opacity:.9}],{duration:620,easing:"cubic-bezier(.3,.1,.3,1)"}):null,x=()=>{h.busy=!1,h.img.style.display="none",Cl(n.r)};f?f.onfinish=x:setTimeout(x,600)}function Cl(n=0){const e=ge("bag");e&&(e.style.setProperty("--rc",Zn[n].css),e.classList.remove("pulse"),e.offsetWidth,e.classList.add("pulse"),ri.bag=null)}function $a(n){const e=ge("lootpop");if(!e)return;ge("toast").classList.remove("on");const t=Zn[n.r];e.style.setProperty("--rc",t.css),e.innerHTML=`${he("r-"+t.id,"ic l")}<span><small>${t.name}</small><b>${cn[n.id].name}</b></span>`,e.classList.remove("on"),e.offsetWidth,e.classList.add("on"),clearTimeout($a.t),$a.t=setTimeout(()=>e.classList.remove("on"),2200)}function Gp(){P.mode="extract",P.exT=0,$i(),qe("extract"),rt.exMesh.position.set(_.x,0,_.z),Ot=!0}const n1={spitter:4155946,bloater:5933610,ghost:6978208,screamer:6957658,swarm:6969898},Jd=2*Math.PI*18;function i1(n){const e=rt.D/100;mn.tint=e;const t=ge("srch");if(t){const a=P.mode==="play"?rt.search:null;a&&a.f>.01?(Je.set(a.c.x,a.c.def.s[1]+1.4,a.c.z).project(yt),t.hidden=!1,t.style.transform=`translate(${(Je.x*.5+.5)*innerWidth-22|0}px,${(-Je.y*.5+.5)*innerHeight-22|0}px)`,ge("srchc").style.strokeDashoffset=String(Jd*(1-a.f)),ge("srcht").textContent=a.c.def.name):rt.exHold>.05&&P.mode==="play"?(Je.set(_.x,2.6,_.z).project(yt),t.hidden=!1,t.style.transform=`translate(${(Je.x*.5+.5)*innerWidth-22|0}px,${(-Je.y*.5+.5)*innerHeight-22|0}px)`,ge("srchc").style.strokeDashoffset=String(Jd*(1-Math.min(1,rt.exHold/rt.EXH))),ge("srcht").textContent="Extracting"):t.hidden=!0}const i=ge("excomp");if(i){const a=rt.ex;if(a&&P.mode==="play"){i.hidden=!1;const o=Math.round(Math.hypot(a.x-_.x,a.z-_.z)),c=Math.atan2(a.x-_.x,-(a.z-_.z));ri.cpa!==(c*20|0)+":"+o&&(ri.cpa=(c*20|0)+":"+o,ge("excompa").style.transform=`rotate(${c}rad)`,ge("excompd").textContent=o+"m")}else i.hidden=!0}const s=ge("exarrow");if(s){const a=rt.ex;if(a&&P.mode==="play"){Je.set(a.x,0,a.z).project(yt);const o=Math.abs(Je.x)<.92&&Math.abs(Je.y)<.85;if(s.hidden=o,!o){const c=Math.atan2(-Je.y,Je.x),l=innerWidth/2,h=innerHeight/2;let u=l+Math.cos(c)*l*.86,d=h+Math.sin(c)*h*.8;d=Math.max(110,Math.min(innerHeight-110,d)),u=Math.max(24,Math.min(innerWidth-24,u)),s.style.transform=`translate(${u-18|0}px,${d-18|0}px)`}}else s.hidden=!0}const r=P.lowFx?40:40+Math.sin(P.time*.9)*1.2*e;if(Math.abs(yt.fov-r)>.01&&(yt.fov=r,yt.updateProjectionMatrix()),P.roll=P.lowFx?0:Math.sin(P.time*.6)*.018*e,P.mode==="extract"){P.exT+=n;const a=Math.min(1,P.exT/1.4);rt.exMesh.visible=!0,rt.exMesh.position.set(_.x,0,_.z),rt.exBeam.scale.set(1+a*.6,1,1+a*.6),rt.exBeam.material.opacity=.3+a*.5,fn.position.y=1.4+a*a*5,fn.material.opacity=1-a*.7,Math.random()<.5&&It(_.x,.5+a*4,_.z,2,10481919,3),Ot=!0,P.exT>=1.4&&!P.over&&(It(_.x,2,_.z,30,10481919,9),It(_.x,2,_.z,12,16777215,6),Lt(_.x,_.z,6,10481919,.6),no(!0,"extract"))}}function qs(n,e,t="Warning",i=""){const s=ge("banner");if(!s)return;const r=i==="ex"?"extract":i==="rift"?"eye":"warn";s.className=i,s.innerHTML=`<div class="bn-warn">${he(r,"ic s")}<span>${t}</span>${he(r,"ic s")}</div><b>${n}</b><small>${e}</small>`,s.classList.remove("on"),s.offsetWidth,s.classList.add("on"),clearTimeout(qs.t),qs.t=setTimeout(()=>s.classList.remove("on"),3200)}function Lt(n,e,t,i,s){const r=Ih.find(a=>!a.visible);r&&(r.visible=!0,r.position.x=n,r.position.z=e,r.material.color.setHex(i),r.userData.t=0,r.userData.max=s,r.userData.r=t)}const Lr=[];let Kl=null;function Pc(n,e,t,i,s){if(!Kl)return;let r=Lr.find(a=>!a.on);if(!r)if(Lr.length>=16){if(s==="hit")return;r=Lr.reduce((a,o)=>a.t>o.t?a:o)}else{const a=document.createElement("i");Kl.appendChild(a),r={el:a},Lr.push(r)}r.on=!0,r.x=n,r.y=e,r.z=t,r.t=0,r.el.textContent=i,r.el.className=s,r.el.style.display="block"}function li(n,e,t,i,s,r,a,o){if(!za.length)return;const c=wp[za.pop()],l=i.speed,h=o||{};Object.assign(c,{on:!0,x:n,z:e,vx:Math.sin(t)*l,vz:Math.cos(t)*l,life:a,dmg:i.dmg*Ue.might,pierce:i.pierce||0,r,col:s,enemy:!!h.enemy,knife:!!h.knife,kb:h.kb||1,cc:h.cc||0,bounce:h.bounce||0,home:h.home||0,hc:0,boomR:h.boomR||0,boomD:(h.boomD||0)*Ue.might}),c.hits.length=0,Dn.push(c)}const ba=(n,e,t)=>Math.atan2(t.x-n,t.z-e);function s1(n){const e=Ps(_.x,_.z,n);return e?ba(_.x,_.z,e):Math.atan2(_.fx,_.fz)}function Qd(n,e,t,i,s,r){dn(n,e,t,a=>{Sn(a,i,a.x-n,a.z-e,r,s.crit),s.goo&&(a.slow=Math.max(a.slow,2.2))}),Ca(n,e,t,i),Lt(n,e,t,s.burn?16742954:13667327,.35),It(n,.5,e,8,13667327,6);for(let a=0;a<4;a++)xi(n+(Math.random()-.5)*t,.5,e+(Math.random()-.5)*t,13667327,1.6,.45,0,1,0);qe("boom"),s.burn&&wa.push({x:n,z:e,R:t*.8,t:3,tk:0,dmg:i*.25,s})}function r1(n){let e=0,t=0;gi.visible=!1;for(const s of _.weapons){const r=ky(s);switch(s.t-=n,s.id){case"bat":if(s.t<=0){s.t=r.cd*Ue.cd;const a=r.area*Ue.area,o=s1(a*1.6),c=r.arc/2,l=r.dmg*Ue.might;dn(_.x,_.z,a,h=>{const u=Math.atan2(h.x-_.x,h.z-_.z),d=Math.abs(Math.atan2(Math.sin(u-o),Math.cos(u-o)));(d<=c+.15||r.back&&Math.PI-d<=c+.15)&&Sn(h,l,h.x-_.x,h.z-_.z,r.kb,r.crit)}),Ca(_.x+Math.sin(o)*a*.6,_.z+Math.cos(o)*a*.6,a*.6,l),tf(0,o,a,r.arc),r.back&&tf(1,o+Math.PI,a,r.arc);for(let h=0;h<(P.saver?3:6);h++){const u=o+(Math.random()-.5)*r.arc,d=a*(.5+Math.random()*.5);xi(_.x+Math.sin(u)*d,.6,_.z+Math.cos(u)*d,16747066,1.2,.4,0,1.4,0)}s.n++,r.slam>0&&s.n%Math.max(2,5-r.slam)===0&&(dn(_.x,_.z,a*1.5,h=>Sn(h,l*.7,h.x-_.x,h.z-_.z,r.kb+1,r.crit)),Lt(_.x,_.z,a*1.5,16769184,.3)),qe("spell")}break;case"pistol":if(s.t<=0)if(r.uzi){const a=Ps(_.x,_.z,15);if(!a){s.t=.15;break}s.t=r.cd*Ue.cd;const o=ba(_.x,_.z,a),c=Math.min(r.n,4);s.a++;for(let l=0;l<c;l++){const h=(l-(c-1)/2)*.5;li(_.x+Math.cos(o)*h,_.z-Math.sin(o)*h,o+(Math.random()-.5)*.12,r,12571903,.13,.9,{cc:r.crit,bounce:r.bounce})}s.a%4===0&&qe("shot")}else{const a=[];for(let o=0;o<r.n;o++){const c=Ps(_.x,_.z,15,a);if(c)a.push(c);else break}if(!a.length){s.t=.15;break}s.t=r.cd*Ue.cd;for(let o=0;o<r.n;o++){const c=a[o%a.length];li(_.x,_.z,ba(_.x,_.z,c)+(o>=a.length?.1:0),r,12571903,.17,1.1,{cc:r.crit,bounce:r.bounce,home:r.home})}qe("spell")}break;case"shotgun":if(s.t<=0){const a=Ps(_.x,_.z,10*Ue.area);if(!a){s.t=.2;break}s.t=r.cd*Ue.cd*.8,ef(a,r),r.dbl&&(s.pend=.2)}if(s.pend>0&&(s.pend-=n,s.pend<=0)){const a=Ps(_.x,_.z,10*Ue.area);a&&ef(a,r)}break;case"knives":if(s.t<=0){s.t=r.cd*Ue.cd;const a=Math.atan2(_.fx,_.fz),o={knife:!0,cc:r.crit,home:r.home};if(r.nova){const c=r.n+3;for(let l=0;l<c;l++)li(_.x,_.z,a+l*6.2832/c,r,13154559,.16,1,o)}else{for(let c=0;c<r.n;c++)li(_.x,_.z,a+(c-(r.n-1)/2)*.16,r,13154559,.16,1,o);r.back&&li(_.x,_.z,a+Math.PI,r,13154559,.16,1,o)}qe("shot")}break;case"orbit":{s.a+=n*r.spin;const a=r.dmg*Ue.might;for(let o=0;o<(r.ring2?2:1);o++){const c=o?Math.floor(r.n/2)+1:r.n,l=r.radius*Ue.area*(o?1.7:1),h=o?-s.a*.8:s.a;for(let u=0;u<c;u++){const d=h+u*6.2832/c,f=_.x+Math.sin(d)*l,x=_.z+Math.cos(d)*l;dn(f,x,.55,g=>{g.ocd<=P.time&&(g.ocd=P.time+r.hitcd,Sn(g,a,g.x-_.x,g.z-_.z,r.kb,r.crit),g.slow=Math.max(g.slow,r.fire?.8:.35))}),Ca(f,x,.5,a*n*2),e<24&&(rn.setFromAxisAngle(fc,d*3),Je.set(f,.7,x),Zt.set(1,1,1),sn.compose(Je,rn,Zt),yr.setMatrixAt(e,sn),yr.setColorAt(e,rs.setHex(r.fire?15268863:o?8374527:10478847)),e++,(P.frame+u)%3===0&&xi(f,.7,x,10478847,.9,.3,0,.2,0))}}}break;case"aura":{const a=r.radius*Ue.area;if(gi.visible=!0,gi.scale.set(a,a,1),gi.material.color.setHex(r.heal?8313175:16767370),!(P.frame&7)){const o=Math.random()*6.283,c=Math.random()*a;xi(_.x+Math.cos(o)*c,.3,_.z+Math.sin(o)*c,16770720,.7,.8,0,1.2,0)}if(s.t<=0){s.t=r.tick;const o=r.dmg*Ue.might;dn(_.x,_.z,a,c=>{Sn(c,o,c.x-_.x,c.z-_.z,r.push*2,r.crit),r.slow&&(c.slow=Math.max(c.slow,.6))}),Ca(_.x,_.z,a,o),r.heal&&Zs(.5*r.heal)}}break;case"mines":s.t<=0&&(s.t=r.cd*Ue.cd,es.length<r.max&&es.push({x:_.x,z:_.z,arm:.5,life:14,s:r}),r.dual&&es.length<r.max&&es.push({x:_.x+1.2,z:_.z+.8,arm:.5,life:14,s:r}));break;case"drone":for(let a=0;a<r.n&&a<4;a++){const o=P.time*1.6+a*6.2832/r.n,c=_.x+Math.sin(o)*1.8,l=_.z+Math.cos(o)*1.8;if(s.cds[a]-=n,s.cds[a]<=0){const h=Ps(c,l,r.range);h?(s.cds[a]=r.cd*Ue.cd,s.sc++,r.missile&&s.sc%(6-r.missile)===0?li(c,l,ba(c,l,h),r,16751178,.24,.9,{cc:r.crit,boomR:2,boomD:r.dmg*2.2}):li(c,l,ba(c,l,h),r,8388564,.14,.8,{cc:r.crit})):s.cds[a]=.2}Je.set(c,1.7+Math.sin(P.time*5+a)*.1,l),rn.setFromAxisAngle(fc,P.time*4),Zt.set(1,1,1),sn.compose(Je,rn,Zt),Er.setMatrixAt(t,sn),Er.setColorAt(t,rs.setHex(8388564)),t++,(P.frame+a)%2===0&&xi(c,1.7,l,8388564,1.1,.35,0,.1,0)}break}}yr.count=e,yr.visible=e>0,e&&(yr.instanceMatrix.needsUpdate=!0,yr.instanceColor.needsUpdate=!0),Er.count=t,Er.visible=t>0,t&&(Er.instanceMatrix.needsUpdate=!0,Er.instanceColor.needsUpdate=!0);let i=0;for(let s=es.length-1;s>=0;s--){const r=es[s];r.arm-=n,r.life-=n;let a=r.life<=0;if(!a&&r.arm<=0&&dn(r.x,r.z,.6,()=>(a=!0,!0)),a){const o=r.s.radius*Ue.area,c=r.s.dmg*Ue.might;Qd(r.x,r.z,o,c,r.s,3);for(let l=1;l<=r.s.after;l++)Ma.push({x:r.x,z:r.z,R:o,dmg:c*.6,t:.35*l,s:r.s});es.splice(s,1);continue}Je.set(r.x,.11,r.z),rn.identity(),Zt.set(1,1,1),sn.compose(Je,rn,Zt),Sr.setMatrixAt(i,sn),Sr.setColorAt(i,rs.setHex(r.arm>0||(P.time*4|0)%2?5913226:13667327)),i++}Sr.count=i,Sr.visible=i>0,i&&(Sr.instanceMatrix.needsUpdate=!0,Sr.instanceColor.needsUpdate=!0);for(let s=Ma.length-1;s>=0;s--){const r=Ma[s];r.t-=n,r.t<=0&&(Qd(r.x,r.z,r.R,r.dmg,r.s,2),Ma.splice(s,1))}for(let s=wa.length-1;s>=0;s--){const r=wa[s];r.t-=n,r.tk-=n,r.tk<=0&&(r.tk=.4,dn(r.x,r.z,r.R,a=>Sn(a,r.dmg,0,0,0,0)),It(r.x+(Math.random()-.5)*r.R,.2,r.z+(Math.random()-.5)*r.R,2,16742954,1.2)),r.t<=0&&wa.splice(s,1)}}function ef(n,e){const t=[],i=2+Math.floor(e.n/2)+(e.ring?3:0),s=e.dmg*2.6*Ue.might;let r=_.x,a=_.z,o=n;for(let c=0;c<i&&o;c++)a1(r,a,o.x,o.z),Sn(o,s,o.x-r,o.z-a,(e.kb||1)*.4,e.crit),t.push(o.uid),r=o.x,a=o.z,o=Wp(r,a,4.5*Ue.area,t);qe("zap")}function a1(n,e,t,i){const s=P.saver?3:5;for(let r=1;r<=s;r++){const a=r/s,o=n+(t-n)*a+(Math.random()-.5)*.5,c=e+(i-e)*a+(Math.random()-.5)*.5;if(xi(o,1,c,10139903,1.1,.22,0,0,0),Gi.length&&r%2){const l=Cc[Gi.pop()];Object.assign(l,{on:!0,x:o,y:1,z:c,vx:0,vy:0,vz:0,life:.16,max:.16,col:15266047,sz:.16,g:0}),Hn.push(l)}}}function tf(n,e,t,i){const s=i.toFixed(2);if(!Al[s]){const a=new vi(.35,1,18,1,-Math.min(i,6.2832)/2,Math.min(i,6.2832));a.rotateX(-Math.PI/2),Al[s]=a}const r=Rp[n];r.geometry=Al[s],r.visible=!0,r.userData.t=.18,r.position.x=_.x,r.position.z=_.z,r.rotation.y=e-Math.PI/2,r.scale.set(t,1,t)}function o1(){return P.mode==="play"&&!P.over&&_.skT<=0}function Ic(){if(!o1())return!1;const n=_.girl,e=ra[n];_.skT=e.cd*1,_.skills=(_.skills||0)+1,qe("skill"),P.lastSkill=n;const t=_.fx||0,i=_.fz||-1,s=Ue.might;if(n==="riley")_.dashT=.24,_.dashX=t,_.dashZ=i,_.dashHit=[],Lt(_.x,_.z,2,16751178,.3);else if(n==="nyx")P.slowAll=4,Lt(_.x,_.z,9,12159999,.7);else if(n==="maya"){Zs(_.maxHp*.35),dn(_.x,_.z,5,r=>Sn(r,20*s,r.x-_.x,r.z-_.z,4,0)),Lt(_.x,_.z,5,8313175,.6);for(let r=0;r<10;r++)xi(_.x+(Math.random()-.5)*3,.5,_.z+(Math.random()-.5)*3,8313175,1.2,.8,0,1.6,0)}else if(n==="kat")P.decoy={x:_.x+t*3,z:_.z+i*3,t:5},gs.material.map=Lc("kat"),gs.material.needsUpdate=!0,Lt(P.decoy.x,P.decoy.z,2.5,10478847,.5);else if(n==="hana")_.inv=3,dn(_.x,_.z,5,r=>Sn(r,15*s,r.x-_.x,r.z-_.z,5,0)),Lt(_.x,_.z,5,5688562,.6);else if(n==="momo"){for(const r of un)r.mag=!0;rt.pullAll(),Lt(_.x,_.z,12,16748488,.6)}else if(n==="raven"){let r=_.x+t*6,a=_.z+i*6;for(let o=0;o<6&&!zi(r,a,P.wallBroken);o++)r-=t,a-=i;It(_.x,1,_.z,8,6969994,4),_.x=r,_.z=a,dn(_.x,_.z,3,o=>Sn(o,45*s,o.x-_.x,o.z-_.z,3,0)),Lt(_.x,_.z,3,12634328,.4)}else if(n==="vera"){dn(_.x,_.z,5*Ue.area,r=>Sn(r,70*s,r.x-_.x,r.z-_.z,3,0)),Lt(_.x,_.z,5*Ue.area,16765286,.6),It(_.x,3,_.z,16,16765286,8);for(let r=0;r<10;r++)xi(_.x+(Math.random()-.5)*6,.4,_.z+(Math.random()-.5)*6,16765286,1.8,.6,0,1.2,0);P.shake=Math.max(P.shake||0,.2)}return ri.sk=null,!0}function c1(n){if(_.skT=Math.max(0,_.skT-n),_.inv=Math.max(0,_.inv-n),P.slowAll>0&&(P.slowAll-=n),P.decoy&&(P.decoy.t-=n,P.decoy.t<=0&&(P.decoy=null)),_.dashT>0){_.dashT-=n;const e=26*n;let t=_.x+_.dashX*e,i=_.z+_.dashZ*e;zi(t,i,P.wallBroken)&&(_.x=t,_.z=i),xi(_.x,.8,_.z,16747066,1.4,.35,0,.5,0),dn(_.x,_.z,1.7,s=>{_.dashHit.indexOf(s.uid)<0&&(_.dashHit.push(s.uid),Sn(s,40*Ue.might,_.dashX,_.dashZ,2,0))})}}const Vp=["Uncommon","Rare","Epic","Legendary"];function Uh(n=0){const e=Ch(rt.D,n).slice(1),t=e.reduce((s,r)=>s+r,0);let i=Math.random()*t;for(let s=0;s<4;s++)if((i-=e[s])<=0)return s;return 0}function Dc(n,e=0){if(!n){const s=Object.keys(Yr).filter(r=>r!=="multi"||(_.relics.multi||0)<3);n=s[Math.floor(Math.random()*s.length)]}const t=Yr[n],i=t.per[e];return _.relics[n]=Math.round(((_.relics[n]||0)+i)*10)/10,_.relicN++,_.relicList.push({id:n,tier:e}),Ja(),n==="vigor"&&Zs(i),qe("chime"+Math.min(4,e+1)),it||(l1(n,e),Uc()),n}function l1(n,e){const t=ge("lootpop");if(!t)return;ge("toast").classList.remove("on");const i=Zn[e+1],s=Yr[n];t.style.setProperty("--rc",i.css),t.innerHTML=`${he(s.icon,"ic l")}<span><small>Relic &middot; ${Vp[e]}</small><b>${s.name}</b><em class="rtx">${An(s.txt(s.per[e]))}</em></span>`,t.classList.remove("on"),t.offsetWidth,t.classList.add("on"),clearTimeout($a.t),$a.t=setTimeout(()=>t.classList.remove("on"),2400)}const h1={chest:1,car:.45,coffin:.45,locker:.35,crate:.22};let it=null;function Nh(){return{t:Math.round(P.clock),ess:_.ess,relics:_.relicN,hp:Math.round(_.hp),maxHp:_.maxHp,kills:_.kills,en:gt.length,dmg:Math.round(_.dmgTaken||0),flv:_.weapons[0].flv}}const u1=Array.from({length:16},(n,e)=>[Math.cos(e/16*Math.PI*2),Math.sin(e/16*Math.PI*2)]);function d1(){const n=Ue.speed;let e=-1e9,t=0,i=0,s=null,r=196;for(const a of un){const o=a.x-_.x,c=a.z-_.z,l=o*o+c*c;l<r&&(r=l,s=a)}for(const a of P.chests)(a.x-_.x)**2+(a.z-_.z)**2<900&&(s=a,r=0);for(const[a,o]of u1){let c=0;for(const h of[.4,1.1]){const u=_.x+a*n*h,d=_.z+o*n*h,f=h<1?1:.45;(!zi(u,d,!1)||Math.abs(u)>50||Math.abs(d)>50)&&(c+=50*f);for(const x of mt.colliders){const g=x.x-u,m=x.z-d;if(g*g+m*m<(x.r+.9)**2){c+=30*f;break}}for(let x=0;x<gt.length;x++){const g=gt[x];if(g.dead)continue;const m=g.x-u,p=g.z-d,v=m*m+p*p;v<49&&(c+=(g.boss?6:1)*f/(v+.35))}for(const x of Dn){if(!x.enemy)continue;const g=x.x+x.vx*h-u,m=x.z+x.vz*h-d,p=g*g+m*m;p<4&&(c+=3*f/(p+.3))}}let l=-c-(Math.abs(_.x+a*3)>40||Math.abs(_.z+o*3)>40?2:0);if(s){const h=Math.sqrt(r)||1;l+=((s.x-_.x)*a+(s.z-_.z)*o)/h*.6}l>e&&(e=l,t=a,i=o)}Dt.jx=t,Dt.jz=i}function f1(n){return it.pick==="first"?0:Math.floor(Math.random()*n.length)}const Dt={jx:0,jz:0,keys:{}};function p1(n){let e=Dt.jx,t=Dt.jz;const i=Dt.keys;(i.ArrowLeft||i.a)&&(e-=1),(i.ArrowRight||i.d)&&(e+=1),(i.ArrowUp||i.w)&&(t-=1),(i.ArrowDown||i.s)&&(t+=1);const s=Math.hypot(e,t);if(_.mv=Math.min(1,s),s>.05){const r=Math.min(1,s)/s;e*=r,t*=r,_.fx=e/Math.min(1,s),_.fz=t/Math.min(1,s);const a=Ue.speed*n;let o=_.x+e*a,c=_.z+t*a;for(const l of mt.colliders){const h=o-l.x,u=c-l.z,d=l.r+.5,f=h*h+u*u;if(f<d*d){const x=Math.sqrt(f)||1;o=l.x+h/x*d,c=l.z+u/x*d}}zi(o,c,P.wallBroken)?(_.x=o,_.z=c):zi(o,_.z,P.wallBroken)?_.x=o:zi(_.x,c,P.wallBroken)&&(_.z=c)}if(Ue.regen>0&&_.hp<_.maxHp&&(_.regenAcc+=Ue.regen*n,_.regenAcc>=1)){const r=Math.floor(_.regenAcc);_.regenAcc-=r,_.hp=Math.min(_.maxHp,_.hp+r)}_.flash=Math.max(0,_.flash-n),!P.hintWall&&!P.wallBroken&&Math.abs(_.x)<10&&_.z<-Pe+9&&(P.hintWall=1,Bt("That wall looks weak...",2400));for(let r=P.chests.length-1;r>=0;r--){const a=P.chests[r];if(a.m.rotation.y+=n,Math.hypot(_.x-a.x,_.z-a.z)<1.3){Tt.remove(a.m),P.chests.splice(r,1),P1(a.kind);return}}_.shrineUsed||(Math.hypot(_.x-mt.shrinePos[0],_.z-mt.shrinePos[1])<2.4?(_.shrineT+=n,_.shrineT>=2&&(_.shrineUsed=1,sm())):_.shrineT=Math.max(0,_.shrineT-n*2),mt.shrineRing.material.opacity=.25+_.shrineT*.35,mt.orb.rotation.y+=n*2)}function m1(n,e,t,i,s,r){switch(n.cd-=e,n.vx=i*r,n.vz=s*r,n.t){case"crawler":return t<4.5&&(n.vx*=2.4,n.vz*=2.4),!0;case"leaper":return n.st==="crouch"?(n.vx=n.vz=0,n.bt-=e,n.bt<=0&&(n.st="leap",n.bt=.6,n.lx=(_.x-n.x)/.6,n.lz=(_.z-n.z)/.6,n.anim="jump"),!0):n.st==="leap"?(n.bt-=e,n.vx=n.lx,n.vz=n.lz,n.y=Math.sin(Math.PI*(1-n.bt/.6))*2.2,n.bt<=0&&(n.st="chase",n.cd=3.5,n.anim="walk",It(n.x,.2,n.z,4,9079434,3)),!0):(t>3.5&&t<9&&n.cd<=0&&(n.st="crouch",n.bt=.45,n.fl=.45),!0);case"bloater":return n.fuse>0?(n.vx=n.vz=0,n.fuse-=e,n.fl=n.fuse*8%1<.5?.05:0,n.fuse<=0&&Xa(n),!0):(t<1.8&&(n.fuse=.7),!0);case"ghost":return n.phased=(P.time*.25+n.uid*.37)%1<.35,n.phased&&(n.vx*=1.3,n.vz*=1.3),n.y=.35+Math.sin(P.time*3+n.uid)*.15,!0;case"screamer":if(t<7?(n.vx=-i*r*.8,n.vz=-s*r*.8):t<9.5&&(n.vx=-s*r*.5,n.vz=i*r*.5),n.cd<=0&&t<15){n.cd=7,Lt(n.x,n.z,6,16743129,.5),n.fl=.3,dn(n.x,n.z,6,a=>{!a.dead&&!a.boss&&(a.buff=4)});for(let a=0;a<2;a++){const o=Math.random()*6.28;Vi(Math.random()<.5?"walker":"runner",n.x+Math.sin(o)*1.5,n.z+Math.cos(o)*1.5)}}return!0;case"brute":return n.st==="charge"?(n.bt-=e,n.vx=n.dx*7.5,n.vz=n.dz*7.5,n.bt<=0&&(n.st="chase",n.cd=5),!0):(n.cd<=0&&t>3&&t<10&&(n.st="charge",n.bt=.8,n.dx=i,n.dz=s,n.fl=.2),!0)}return!1}function g1(n){const e=Dh(),t=P.wallBroken,i=Math.exp(-7*n);for(let s=0;s<gt.length;s++){const r=gt[s];if(r.dead)continue;const a=P.decoy&&!r.boss&&Math.abs(P.decoy.x-r.x)+Math.abs(P.decoy.z-r.z)<16?P.decoy:null;let o=(a?a.x:_.x)-r.x,c=(a?a.z:_.z)-r.z;const l=Math.hypot(o,c)||.001;o/=l,c/=l;const h=a?Math.hypot(_.x-r.x,_.z-r.z)+3:l;let u=r.spd*(r.slow>0?.55:1)*(r.buff>0?1.45:1)*(P.slowAll>0?.33:1);r.buff>0&&(r.buff-=n),r.y=0,r.slow=Math.max(0,r.slow-n),r.fl=Math.max(0,r.fl-n),r.atk-=n;let d=o*u,f=c*u;if(r.boss)x1(r,n,h,o,c),d=r.vx,f=r.vz;else if(r.t==="swarm"){if(d=r.sx*u,f=r.sz*u,r.life-=n,r.life<=0){Xa(r,!0);continue}}else if(r.t==="spitter")h<6.5?(d=-o*u*.7,f=-c*u*.7):h<9.5&&(d=-c*u*.5,f=o*u*.5),r.cd-=n,r.cd<=0&&h<12&&(r.cd=2.8,li(r.x,r.z,Math.atan2(o,c),{speed:8,dmg:6*e/Ue.might},8313175,.22,2.2,{enemy:!0}));else if(r.d.model&&m1(r,n,h,o,c,u))d=r.vx,f=r.vz;else if(h>34){const[x,g]=Wa();r.x=x,r.z=g;continue}r.x+=(d+r.kx)*n,r.z+=(f+r.kz)*n,r.kx*=i,r.kz*=i,r.rot=Math.atan2(d||o,f||c),r.ph+=n*(r.anim==="run"?1.5:.9)*(u/2)*(r.pr||1),h<r.r+.55&&r.atk<=0&&(r.atk=r.boss?1:.8,eo(r.d.dmg*(r.boss?1:e)))}for(let s=0;s<gt.length;s++){const r=gt[s];if(r.dead)continue;let a=0;const o=hs(r.x),c=hs(r.z);for(let l=c-1;l<=c+1&&a<8;l++)for(let h=o-1;h<=o+1&&a<8;h++)if(!(l<0||h<0||l>=ms||h>=ms))for(let u=Aa[l*ms+h];u!==-1&&a<8;u=Ph[u]){if(u===s)continue;const d=gt[u];if(d.dead)continue;const f=r.x-d.x,x=r.z-d.z,g=r.r+d.r,m=f*f+x*x;if(m<g*g&&m>1e-6){a++;const p=Math.sqrt(m),v=(g-p)*.5/p,M=r.boss?.05:d.boss?1.9:1;r.x+=f*v*M,r.z+=x*v*M}}if(r.t!=="swarm"&&r.t!=="ghost")for(const l of mt.colliders){const h=r.x-l.x,u=r.z-l.z;if(Math.abs(h)>3||Math.abs(u)>3)continue;const d=l.r+r.r,f=h*h+u*u;if(f<d*d){const x=Math.sqrt(f)||1;r.x=l.x+h/x*d,r.z=l.z+u/x*d}}if(!zi(r.x,r.z,t)){if(r.t==="swarm"){Xa(r,!0);continue}r.x=Math.max(-Pe,Math.min(Pe,r.x)),r.z=Math.max(-Pe,Math.min(Pe,r.z))}}}function x1(n,e,t,i,s){!n.enr&&n.hp<n.mhp*.35&&(n.enr=1,Bt(`${n.name} is enraged!`,2e3),Lt(n.x,n.z,5,16728128,.6),qe("boss"));const r=n.enr?.6:1,a=n.enr?1.45:1,o=Dh();if(n.bt-=e,n.vx=n.vx||0,n.vz=n.vz||0,n.addT-=e,n.addT<=0){n.addT=(n.kind==="witch"?11:16)*r;const c=3+n.bi*2,l=n.kind==="witch"?["ghost","leaper"]:["walker","runner","crawler"];for(let h=0;h<c;h++){const u=h/c*6.28;Vi(l[h%l.length],n.x+Math.sin(u)*3,n.z+Math.cos(u)*3)}Lt(n.x,n.z,3.2,11550784,.4)}if(n.kind==="witch"){if(n.blinkT-=e,n.spiT-=e,n.blinkT<=0){n.blinkT=6*r,It(n.x,1.5,n.z,10,10189823,6);const c=Math.random()*6.28;let l=_.x+Math.sin(c)*8,h=_.z+Math.cos(c)*8;l=Math.max(-50,Math.min(50,l)),h=Math.max(-50,Math.min(50,h)),n.x=l,n.z=h,It(n.x,1.5,n.z,10,10189823,6)}if(n.spiT<=0&&(n.spiT=5*r,n.spiOn=2.4,n.spiA=Math.random()*6.28,n.spiK=0),n.spiOn>0){if(n.spiOn-=e,n.vx=n.vz=0,n.spiK-=e,n.spiK<=0){n.spiK=.16,n.spiA+=.45;const c=n.enr?4:3;for(let l=0;l<c;l++)li(n.x,n.z,n.spiA+l*6.2832/c,{speed:6,dmg:8*o/Ue.might},12159999,.25,3.5,{enemy:!0})}}else{const c=t>9?1:t<5?-1:0;n.vx=(i*c-s*.6)*2.2*a,n.vz=(s*c+i*.6)*2.2*a}return}if(n.slamT-=e,n.st==="chase"){if(n.vx=i*1.8*a,n.vz=s*1.8*a,n.slamT<=0&&t<7)n.st="slam",n.bt=1,n.slamT=7*r,Lt(n.x,n.z,4.5,16732240,1);else if(n.bt<=0){n.st="tele",n.bt=.9*(n.enr?.7:1),n.dx=i,n.dz=s,jn.visible=!0;const c=11;jn.scale.set(1.6,c,1),jn.position.set(n.x+i*c/2,.05,n.z+s*c/2),jn.rotation.z=Math.atan2(i,s)+Math.PI}}else n.st==="slam"?(n.vx=0,n.vz=0,n.bt<=0&&(n.st="chase",n.bt=Math.max(n.bt,1.5),It(n.x,.3,n.z,16,9071178,8),qe("boom"),P.shake=Math.max(P.shake||0,.18),Math.hypot(_.x-n.x,_.z-n.z)<4.5&&eo((20+n.bi*6)*o),P.shake=Math.max(P.shake||0,.32))):n.st==="tele"?(n.vx=0,n.vz=0,n.bt<=0&&(n.st="dash",n.bt=.75,jn.visible=!1)):n.st==="dash"&&(n.vx=n.dx*14*a,n.vz=n.dz*14*a,n.bt<=0&&(n.st="chase",n.bt=4.5*r));if(n.ring-=e,(n.bi>=1||n.enr)&&n.ring<=0){n.ring=(n.bi>=2?4:6)*r;const c=10+n.bi*4;for(let l=0;l<c;l++)li(n.x,n.z,l*6.2832/c,{speed:7,dmg:(8+n.bi*3)*o/Ue.might},8313175,.25,3,{enemy:!0})}}function _1(n){if(it){const e=it.bosses.find(t=>t.death===null);e&&(e.death=Math.round(P.clock),e.ttk=e.death-e.spawn)}P.boss=null,_.bosses++,k.bosses=(k.bosses||0)+1,kh(),zt(),Va.visible=!1,jn.visible=!1,Bh(!1),It(n.x,1.5,n.z,40,8313175,9),Lt(n.x,n.z,5,16769626,.7),qe("boom"),Op(n.x,n.z,"boss"),rt.dropAt(n.x,n.z,1.6,3);for(let e=0;e<10;e++)Di(n.x+(Math.random()-.5)*4,n.z+(Math.random()-.5)*4,3,5);Bt("Boss down! Grab the chest",2600)}const v1=n=>Math.atan2(Math.sin(n),Math.cos(n));function Wp(n,e,t,i){let s=null,r=t*t;for(let a=0;a<gt.length;a++){const o=gt[a];if(o.dead||i.indexOf(o.uid)>=0)continue;const c=o.x-n,l=o.z-e,h=c*c+l*l;h<r&&(r=h,s=o)}return s}function M1(n){for(let e=Dn.length-1;e>=0;e--){const t=Dn[e];if(t.home&&!t.enemy&&++t.hc%3===0){const s=Ps(t.x,t.z,7);if(s){const r=Math.hypot(t.vx,t.vz),a=Math.atan2(t.vx,t.vz),o=v1(Math.atan2(s.x-t.x,s.z-t.z)-a),c=a+Math.max(-.45,Math.min(.45,o))*Math.min(1.5,t.home);t.vx=Math.sin(c)*r,t.vz=Math.cos(c)*r}}t.x+=t.vx*n,t.z+=t.vz*n,t.life-=n;let i=t.life<=0;i||(t.enemy?Math.hypot(_.x-t.x,_.z-t.z)<.6+t.r&&(eo(t.dmg),i=!0):(dn(t.x,t.z,t.r,s=>{if(!(t.hits.indexOf(s.uid)>=0)){if(t.hits.push(s.uid),Sn(s,t.dmg,t.vx,t.vz,t.kb,t.cc),t.boomR)return dn(s.x,s.z,t.boomR,r=>{r!==s&&Sn(r,t.boomD,r.x-s.x,r.z-s.z,2,t.cc)}),Lt(s.x,s.z,t.boomR,16756810,.3),It(s.x,.6,s.z,5,16756810,5),qe("boom"),i=!0,!0;if(t.bounce>0){const r=Wp(t.x,t.z,7,t.hits);if(r){t.bounce--;const a=Math.hypot(t.vx,t.vz),o=Math.atan2(r.x-t.x,r.z-t.z);return t.vx=Math.sin(o)*a,t.vz=Math.cos(o)*a,t.life=Math.max(t.life,.5),!0}}if(--t.pierce<0)return i=!0,!0}}),!i&&Ca(t.x,t.z,t.r,t.dmg)&&(i=!0))),i&&(t.on=!1,za.push(t.i),Dn[e]=Dn[Dn.length-1],Dn.pop())}}function b1(){for(let n=gt.length-1;n>=0;n--){const e=gt[n];e.dead&&(e.on=!1,Oa.push(e.i),gt[n]=gt[gt.length-1],gt.pop())}}function Xp(n){it&&(it.steer!==!1?d1():(Dt.jx=0,Dt.jz=0),P.clock>=it.nextSnap&&(it.nextSnap+=60,it.snaps.push(Nh()))),P.time+=n,P.clock+=n*(_p?10:1),P.frame=(P.frame||0)+1,Hy(),p1(n),P.mode==="play"&&(c1(n),it&&it.skill!==!1&&_.skT<=0&&(_.girl!=="maya"||_.hp<_.maxHp*.6)&&Ic(),jy(n),!P.over&&(Uy(n),r1(n),g1(n),M1(n),b1(),Jy(n),rt.tick(n,(_.mv||0)<.15),rt.exHold>=rt.EXH&&P.mode==="play"&&!P.over&&!(it&&it.noExtract!==!1)&&Gp(),P.wallFl>0&&(P.wallFl-=n,P.wallFl<=0&&mt.wall.material.emissive.setHex(0))))}const pc=new F;function $p(n){for(const h of Rp)h.visible&&(h.userData.t-=n,h.material.opacity=Math.max(0,h.userData.t/.18)*.6,h.position.x=_.x,h.position.z=_.z,h.userData.t<=0&&(h.visible=!1));for(const h of Ih)if(h.visible){const u=h.userData;u.t+=n;const d=u.t/u.max,f=u.r*(.3+.7*d);h.scale.set(f,f,1),h.material.opacity=.8*(1-d),d>=1&&(h.visible=!1)}for(let h=Hn.length-1;h>=0;h--){const u=Hn[h];if(u.life-=n,u.life<=0){u.on=!1,Gi.push(u.i),Hn[h]=Hn[Hn.length-1],Hn.pop();continue}u.vy-=u.g*n,u.x+=u.vx*n,u.y=Math.max(.05,u.y+u.vy*n),u.z+=u.vz*n}for(let h=ss.length-1;h>=0;h--)ss[h].t+=n,ss[h].t>.9&&ss.splice(h,1);mn.update(n,P.time,P.clock/Na,_.x||0,_.z||0),Math.abs(mn.rain-(P.lastRain||0))>.05&&(P.lastRain=mn.rain,kb(mn.rain)),rt.draw(n,P.time),i1(n),_i.begin();for(const h in pi)pi[h].begin();for(const h of gt){if(h.dead||h.boss)continue;const u=h.d.tint,d=h.fl>0?1.9:1;if(h.d.model){const f=pi[h.d.model];if(!f)continue;let x=u[0]*d,g=u[1]*d,m=u[2]*d;h.phased&&(x*=.35,g*=.45,m*=.8),h.buff>0&&(x*=1.3,g*=.8),h.fuse>0&&h.fl>0&&(x=2,g=2.4,m=1),f.push(h.anim,h.ph,h.x,h.z,h.rot,h.sc,x,g,m,0,h.st==="crouch"?.75:1,h.y||0)}else{const f=Math.sin(h.ph*6.283)*(h.wob||0),x=h.fl>0?.86:1;_i.push(h.anim,h.ph,h.x+Math.cos(h.rot)*f*.06,h.z-Math.sin(h.rot)*f*.06,h.rot+f*.12,h.sc,u[0]*d,u[1]*d,u[2]*d,0,x)}}for(const h in pi)pi[h].end();for(const h of ss){const u=Math.min(1,h.t/.35),d=Math.max(0,(h.t-.45)/.45);_i.push(h.anim,h.ph,h.x,h.z,h.rot,h.sc,h.tint[0]*.6,h.tint[1]*.6,h.tint[2]*.6,h.dir*u*1.45,1-d*.9)}_i.end();const e=P.boss;if(Ko.begin(),Zo.begin(),e&&Va.visible&&e.kind==="witch"){const h=e.fl>0?2.2:1,u=e.enr?1.5:1;e.ph+=n*.8,Zo.push("walk",e.ph,e.x,e.z,e.rot,2.3,1*h*u,1*h/u,1*h),sf(e)}else if(e&&Va.visible){const h=e.fl>0?2.2:1;e.ph+=n*(e.st==="dash"?2.4:e.st==="tele"?.1:.7),Ko.push("walk",e.ph,e.x,e.z,e.rot,2.7,.62*h*(e.enr?1.8:1),.78*h/(e.enr?1.6:1),.5*h/(e.enr?1.6:1),0,e.st==="tele"?.9+Math.sin(P.time*30)*.05:1),sf(e)}Ko.end(),Zo.end();let t=0;for(const h of Dn)Je.set(h.x,h.enemy?.7:.9,h.z),h.knife?(rn.setFromAxisAngle(fc,Math.atan2(h.vx,h.vz)),Zt.set(h.r*.6,h.r*.6,h.r*3)):(rn.identity(),Zt.set(h.r,h.r,h.r)),sn.compose(Je,rn,Zt),vr.setMatrixAt(t,sn),vr.setColorAt(t,rs.setHex(h.col)),t++;vr.count=t,vr.visible=t>0,t&&(vr.instanceMatrix.needsUpdate=!0,vr.instanceColor.needsUpdate=!0),t=0;const i=P.time;for(const h of un){const u=h.kind===2?.34:h.kind===1?.27:h.kind===3?.26:h.kind>=4?.32:.2;Je.set(h.x,.35+Math.sin(i*3+h.b)*.08+(h.pop>0?Math.sin((1-h.pop/.38)*Math.PI)*.9:0),h.z),rn.setFromAxisAngle(fc,i*2+h.b),Zt.set(u,u*1.3,u),sn.compose(Je,rn,Zt),Mr.setMatrixAt(t,sn),Mr.setColorAt(t,rs.setHex(Zy[h.kind])),t++}Mr.count=t,Mr.visible=t>0,t&&(Mr.instanceMatrix.needsUpdate=!0,Mr.instanceColor.needsUpdate=!0),t=0;for(const h of Hn){Je.set(h.x,h.y,h.z),rn.identity();const u=h.g<0?h.sz*Math.min(1.3,.6+(.8-h.life)*1.4)*Math.min(1,h.life*4):h.sz*Math.min(1,h.life*3);Zt.set(u,u,u),sn.compose(Je,rn,Zt),br.setMatrixAt(t,sn),br.setColorAt(t,rs.setHex(h.col)),t++}br.count=t,br.visible=t>0,t&&(br.instanceMatrix.needsUpdate=!0,br.instanceColor.needsUpdate=!0),t=0,rn.identity();for(let h=di.length-1;h>=0;h--){const u=di[h];if(u.life-=n,u.life<=0){Qa.push(u.i),di[h]=di[di.length-1],di.pop();continue}u.x+=u.vx*n,u.y+=u.vy*n,u.z+=u.vz*n;const d=u.life/u.max,f=u.sz*(.6+.4*d);Je.set(u.x,u.y,u.z),Zt.set(f,f,f),sn.compose(Je,rn,Zt),oi.setMatrixAt(t,sn),oi.setColorAt(t,rs.setHex(u.col).multiplyScalar(d*.9)),t++}for(const h of Dn){if(h.enemy||t>=Ga+Ba)continue;const u=h.r*(P.saver?4:6);Je.set(h.x,.9,h.z),Zt.set(u,u,u),sn.compose(Je,rn,Zt),oi.setMatrixAt(t,sn),oi.setColorAt(t,rs.setHex(h.col).multiplyScalar(.55)),t++}oi.count=t,oi.visible=t>0,t&&(oi.instanceMatrix.needsUpdate=!0,oi.instanceColor.needsUpdate=!0),gs.visible=!!P.decoy&&P.mode!=="menu",P.decoy&&(gs.position.set(P.decoy.x,1.4+Math.sin(P.time*4)*.1,P.decoy.z),gs.material.opacity=.35+Math.sin(P.time*6)*.1);const s=P.time,r=_.mv||0;_.tilt+=(-(Dt.jx||0)*.16*r-_.tilt)*Math.min(1,n*10),fn.position.x=_.x,fn.position.z=_.z,P.mode!=="extract"&&(fn.position.y=1.4+Math.sin(s*(r>.2?9:2.2))*(r>.2?.07:.05));const a=_.flash>0?1+_.flash*.7:1,o=1+Math.sin(s*2.2)*.02;fn.scale.set(2*a*o,2*a/o,1),fn.material.rotation=_.tilt,fn.material.color.setHex(_.flash>0?16744576:_.inv>0?10479871:16777215),Kd.position.x=_.x,Kd.position.z=_.z,P.mode==="play"&&r>.3&&(_.dustT-=n,_.dustT<=0&&(_.dustT=.16,zp(_.x-(_.fx||0)*.4,_.z-(_.fz||0)*.4,1,mt.map==="chapel"?6978164:8023680,.16))),Zr.position.x=_.x,Zr.position.z=_.z,Ra.position.x=_.x,Ra.position.z=_.z,Ra.rotation.y=Math.atan2(_.fx,_.fz),gi.position.x=_.x,gi.position.z=_.z;let c=0,l=0;if(P.shake>0){P.shake=Math.max(0,P.shake-n*1.4);const h=P.shake*.5;c=(Math.random()-.5)*h,l=(Math.random()-.5)*h}if(pc.set(_.x+c,0,_.z+l),yt.position.set(_.x+c,Math.sin($s)*ps,_.z+l+Math.cos($s)*ps),yt.lookAt(pc),P.roll&&yt.rotateZ(P.roll),ii.render(Tt,yt),Lr.length){const h=window.innerWidth/2,u=window.innerHeight/2;for(const d of Lr)if(d.on){if(d.t+=n,d.t>.7){d.on=!1,d.el.style.display="none";continue}Je.set(d.x,d.y+d.t*1.2,d.z).project(yt),d.el.style.transform=`translate(${Je.x*h+h|0}px,${-Je.y*u+u|0}px)`,d.el.style.opacity=String(1-Math.max(0,d.t-.4)/.3)}}}let Is=null;const at={x:0,z:5,near:null,idle:0,t:0,lastDraw:0,labels:[]};function Zl(){Is||(Is=qb()),P.inHub=!0,P.mode="hub",kn(""),Si(""),ge("hud").hidden=!0,$i(),Is.build(k.base||{}),Is.setPlayerTex(Lc(k.unlocked.indexOf(k.lastGirl)>=0?k.lastGirl:"riley")),at.x=0,at.z=5,at.near=null,at.lastDraw=0,ge("hubui").hidden=!1,ge("dark").classList.add("on"),ge("dark").style.opacity="0.42";const n=ge("hublabels");n.innerHTML=cs.map(e=>`<b class="hl ${e.id==="portal"?"portal":Jt(e.id)?"on":"ruin"}">${e.id==="portal"?"Rift Portal":Jt(e.id)?Mi[e.id].name:"Build: "+Mi[e.id].name}</b>`).join(""),at.labels=[...n.children],y1(),ge("hubact").hidden=!0,Ot=!0,Os=performance.now(),k.seenHub||(k.seenHub=1,zt(),setTimeout(()=>P.mode==="hub"&&Bt("Your camp. Walk up to a building to use it. Step into the Rift Portal to start a run.",3800),600))}function y1(){ge("hubtop").innerHTML=`<span class="kc ess">${he("essence","ic")}<b>${k.essence||0}</b></span><span class="hmats">${aa.map(n=>`<span>${he(Kr[n].icon,"ic s")}${k.mats[n]||0}</span>`).join("")}</span>`}function S1(n,e){let t=Dt.jx,i=Dt.jz;const s=Dt.keys;(s.ArrowLeft||s.a)&&(t-=1),(s.ArrowRight||s.d)&&(t+=1),(s.ArrowUp||s.w)&&(i-=1),(s.ArrowDown||s.s)&&(i+=1);const r=Math.hypot(t,i),a=r>.05;if(at.t+=n,a){const l=Math.min(1,r)/r,h=5.2*n;let u=at.x+t*l*h,d=at.z+i*l*h;for(const g of Is.colliders){const m=u-g.x,p=d-g.z,v=g.r+.5,M=m*m+p*p;if(M<v*v){const S=Math.sqrt(M)||1;u=g.x+m/S*v,d=g.z+p/S*v}}const f=Qi-1.2,x=Math.hypot(u,d);x>f&&(u*=f/x,d*=f/x),at.x=u,at.z=d,at.idle=0}else at.idle+=n;let o=null,c=3.4;for(const l of cs){const h=Math.hypot(l.x-at.x,l.z-at.z);h<c&&(c=h,o=l)}if(o!==at.near){at.near=o;const l=ge("hubact");o?(l.hidden=!1,l.innerHTML=o.id==="portal"?`${he("extract","ic")}Enter the Rift`:Jt(o.id)?`${he(Mi[o.id].icon,"ic")}Use ${Mi[o.id].name}`:`${he("b-house","ic")}Build ${Mi[o.id].name}`):l.hidden=!0,Ot=!0}return!a&&!Ot&&e-at.lastDraw<120?!1:(at.lastDraw=e,!0)}function qp(){const n=at.near;if(n)return $i(),Dt.jx=Dt.jz=0,n.id==="portal"?Oh():Jt(n.id)?n.id==="forge"||n.id==="sanctum"?Pr():n.id==="vault"?zh():n.id==="train"?Jl():Ds():Ds((n.id==="walls",null))}function E1(n){Is.update(at.t,at.x,at.z,at.idle===0),yt.position.set(at.x,Math.sin($s)*ps*.8,at.z+Math.cos($s)*ps*.8),pc.set(at.x,0,at.z),yt.lookAt(pc),ii.render(Is.scene,yt);const e=window.innerWidth/2,t=window.innerHeight/2;cs.forEach((i,s)=>{const r=at.labels[s];if(!r)return;Je.set(i.x,i.id==="portal"?4.2:3.2,i.z).project(yt);const a=Je.z<1&&Math.abs(Je.x)<1.1&&Math.abs(Je.y)<1.1;r.style.display=a?"":"none",a&&(r.style.transform=`translate(${Je.x*e+e|0}px,${-Je.y*t+t|0}px) translate(-50%,-50%)`)})}const he=(n,e="ic")=>`<img class="${e}" src="${Yf(n)}" alt="">`,to=n=>(n=Math.max(0,Math.floor(n)),`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`),An=n=>n.replace(/(^|\s)(\+\d+(?:\.\d+)?%?)/g,'$1<em class="up">$2</em>').replace(/(^|\s)(-\d+(?:\.\d+)?%?)/g,'$1<em class="down">$2</em>');let nf=0;function jp(n){const e=Hd[n.type]||Hd.crate,t=n.danger?2:1,i=(e.n[0]+Math.floor(Math.random()*(e.n[1]-e.n[0]+1)))*t,s=Object.entries(e.w),r=s.reduce((l,h)=>l+h[1],0),a={};for(let l=0;l<i;l++){let h=Math.random()*r;for(const[u,d]of s)if(h-=d,h<=0){a[u]=(a[u]||0)+1;break}}_.mats=_.mats||{};const o=ge("flyers");let c=0;for(const l in a)if(_.mats[l]=(_.mats[l]||0)+a[l],o&&!it&&o.childElementCount<6){const h=document.createElement("div");h.className="matfly",h.style.animationDelay=c++*.18+"s",h.innerHTML=`${he(Kr[l].icon,"ic s")}<b>+${a[l]}</b> ${Kr[l].name}`,o.appendChild(h),setTimeout(()=>h.remove(),1800+c*180)}ri.mats=-1}function T1(n){return aa.filter(e=>n[e]).map(e=>`<span class="mc ${(k.mats[e]||0)>=n[e]?"":"short"}">${he(Kr[e].icon,"ic s")}${n[e]}</span>`).join("")}function Yp(n){return(k.essence||0)>=(n.ess||0)&&aa.every(e=>(k.mats[e]||0)>=(n[e]||0))}function Bt(n,e=2e3){const t=ge("toast");t.textContent=n,t.classList.add("on"),clearTimeout(nf),nf=setTimeout(()=>t.classList.remove("on"),e)}function Si(n){if(ge("dark").classList.toggle("on",!n&&(P.mode==="play"||P.mode==="modal"||P.mode==="extract"||P.mode==="hub")),n&&ge("hubui")&&(ge("hubui").hidden=!0),n){for(const s of["banner","lootpop"]){const r=ge(s);r&&r.classList.remove("on")}const t=ge("srch");t&&(t.hidden=!0);const i=ge("exarrow");i&&(i.hidden=!0)}const e=ge("screen");e.innerHTML=n,e.hidden=!n,e.scrollTop=0}function kn(n){const e=ge("modal");e.innerHTML=n,e.hidden=!n}function Kp(n){return n==="survive10"?Math.min(k.best||0,600):n==="secret"?Math.min(k.secrets||0,1):n==="bosses3"?Math.min(k.bosses||0,3):Math.min(k.kills||0,2e3)}function w1(n){return Kp(n)>=Tc[n].goal}function A1(n){const e=Kp(n);return n==="survive10"?`${to(e)} / 10:00`:n==="secret"?"":`${e} / ${Tc[n].goal}`}function kh(){const n=[];for(const e of Eh){const t=si[e].lock;t&&t.task&&k.unlocked.indexOf(e)<0&&w1(t.task)&&(k.unlocked.push(e),n.push(e),(P.mode==="play"||P.mode==="modal")&&Bt(`${si[e].name} unlocked!`,2600))}return _.newUnlocks&&_.newUnlocks.push(...n),n}function mc(){P.mode="menu",ge("hud").hidden=!0,kn(""),Si(`<div class="menu"><div class="logo"><b>SURVIVOR</b><b class="l2">HORDE</b><small>A Survivor House game</small></div>
    <div class="coins">${he("coin")}<span>${k.coins}</span><span class="essc">${he("essence")}<span>${k.essence||0}</span></span></div>
    <button class="big pri" data-act="hub">Enter Camp</button>
    <div class="row2"><button class="big home" data-act="base">${he("b-house")}Safe House</button><button class="big ${Jt("forge")?"":"lockd"}" data-act="forge">${he(Jt("forge")?"forge":"lock")}Forge</button></div>
    <div class="row2"><button class="big" data-act="perks">${he("muscle")}Perks</button><button class="big" data-act="gacha">${he("gift")}Supply</button></div>
    <div class="vols"><label class="vol"><span>Music</span><input type="range" min="0" max="100" step="5" data-vol="music" value="${Math.round(k.musicVol*100)}" aria-label="Music volume"></label><label class="vol"><span>Ambience</span><input type="range" min="0" max="100" step="5" data-vol="amb" value="${Math.round(k.ambVol*100)}" aria-label="Ambience volume"></label></div><div class="two"><button class="small" data-act="sound">${k.sound?"Sound on":"Sound off"}</button>${Zp("small")}</div>
    <p class="best">Best run ${to(k.best||0)} &middot; Runs ${k.runs||0}</p></div>`)}function Zp(n){return`<button class="${n} saver ${k.saver?"on":""}" data-act="saver" aria-pressed="${k.saver?"true":"false"}">${he("battery","ic s")}${k.saver?"Battery Saver":"Pretty"}</button>`}function Fh(){const n=!!k.saver;if(P.saver=n?1:0,ls=n?.8:Math.min(window.devicePixelRatio||1,vs?1.5:2),P.quality<=1&&(ls=Math.min(ls,1)),ii.setPixelRatio(ls),hc=bn.get("cap")?+bn.get("cap"):n?120:P.quality===0?200:300,mn.setSaver(n),_i){_i.setLod(n);for(const e in pi)pi[e].setLod(n);if(!n){_i.lod=!1;for(const e in pi)pi[e].lod=!1}}Rc(),Ot=!0}function Pr(){const n=k.stash||{scrap:0},e=k.essence||0,t=n.scrap||0,i=hp.map(r=>{const a=_s[r],o=k.forge[r]||0,c=Za[r];if(!o){const x=up[r];return`<div class="fg locked"><span class="fgi">${he(a.icon,"ic l")}</span><div class="ft"><b>${a.name}</b><small>${a.desc}</small></div><button class="buy" data-unlock="${r}" ${e<x?"disabled":""}>${he("essence","ic s")}${x}</button></div>`}const l=o>=Bi,h=o+1,u=dp(h),d=l?"Fully forged":h>=Bi?`Evolves: ${a.evo}`:c[a.path[o-1]].name+": "+c[a.path[o-1]].per,f=!l&&e>=u.ess&&t>=u.scrap;return`<div class="fg ${k.lastSpell===r?"on":""}"><span class="fgi">${he(a.icon,"ic l")}</span><div class="ft"><b>${l?a.evo:a.name} <span class="lv">Lv ${o}/${Bi}</span></b><small>${An(d)}</small></div><button class="buy" data-forge="${r}" ${f?"":"disabled"}>${l?"Max":`${he("essence","ic s")}${u.ess}${u.scrap?`<br>${he("r-common","ic s")}${u.scrap}`:""}`}</button></div>`}).join(""),s=Object.entries(fp).map(([r,a])=>{const o=k.sanctum[r]||0,c=pp(o),l=o>=a.max;return`<div class="row">${he(a.icon)}<div class="rt"><b>${a.name} <span class="lv">${o}/${a.max}</span></b><small>${An(a.per)}</small></div><button class="buy" data-sanct="${r}" ${l||e<c?"disabled":""}>${l?"Max":`${he("essence","ic s")}${c}`}</button></div>`}).join("");Si(`<div class="page forge"><div class="hdr"><button class="back" data-act="menu" aria-label="Back">${he("close")}</button><h2>Forge</h2><span class="coins sm">${he("essence")}<span>${e}</span><span class="scr">${he("r-common","ic s")}${t}</span></span></div>
    <p class="note">Spend essence you carried out of the Rift. Forged levels stay for every run. Scrap from your stash is needed from level 4.</p>
    <h3 class="mh">Spells</h3><div class="fgs">${i}</div><h3 class="mh">Sanctum</h3>${Jt("sanctum")?`<div class="rows">${s}</div>`:`<p class="note lockn">${he("lock","ic s")}Build the Moon Sanctum in your Safe House to unlock blessings.</p>`}</div>`)}function Oh(){const n=Eh.map(e=>{const t=si[e],i=k.unlocked.indexOf(e)>=0,s=ra[e];let r="";if(!i)if(t.lock.gacha)r=`${he("gift","ic s")} Supply Drop only`;else{const a=Tc[t.lock.task],o=A1(t.lock.task);r=`${he("lock","ic s")} ${a.name}${o?` <span class="pr">${o}</span>`:""}`}return`<button class="girl ${i?"":"locked"} ${k.lastGirl===e&&i?"on":""}" data-girl="${e}" ${i?"":'aria-disabled="true"'} style="--ring:${t.ring}">
      <span class="tok"><img src="art/token-${e}.png" alt=""></span><span class="gt"><b>${t.name}</b><small>${t.role}</small>
      <span class="gw">${he(s.icon,"ic s")}${s.name} <em class="cdn">${s.cd}s</em></span><span class="ge">${s.desc}</span>
      ${i?`<span class="gp">${An(t.passive)}</span>`:`<span class="gl">${r}</span>`}</span></button>`}).join("");Si(`<div class="page"><div class="hdr"><button class="back" data-act="menu" aria-label="Back">${he("close")}</button><h2>Pick a girl</h2></div>
    <p class="note">Each girl brings a signature skill. Pick a spell to carry, then get stronger with relics you find in the Rift.</p>
    <div class="girls">${n}</div><h3 class="mh">Spell</h3><div class="spells">${hp.map(e=>{const t=_s[e],i=k.forge[e]||0;return`<button class="spell ${i?"":"locked"} ${k.lastSpell===e&&i?"on":""}" data-spell="${e}">${he(t.icon,"ic l")}<b>${i>=Bi?t.evo:t.name}</b><small>${i?`Lv ${i}`:`${he("lock","ic s")}Forge`}</small></button>`}).join("")}</div><p class="note sd" id="spelld">${_s[k.forge[k.lastSpell]?k.lastSpell:"pistol"].desc}</p><h3 class="mh">Map</h3><div class="maps">${Object.entries(Lh).map(([e,t])=>`<button class="map ${e} ${(k.map||"town")===e?"on":""} ${uc(e)?"":"locked"}" data-map="${e}"><b>${t.name}</b><small>${uc(e)?t.sub:`${he("lock","ic s")} Finish 1 run`}</small></button>`).join("")}</div><button class="big pri go" data-act="start">Start run</button></div>`)}function Ds(n){const e=k.essence||0,t=yl.filter(Jt).length,i=yl.map((r,a)=>`<span class="bs s${a} ${Jt(r)?"on":""} ${n===r?"new":""}">${he(Mi[r].icon,"ic")}</span>`).join(""),s=yl.map(r=>{const a=Mi[r],o=k.base[r]||0,c=a.cost[o],l=a.need.every(Jt),h=!c,u=h?`<span class="done">${he("check","ic s")}Built${a.cost.length>1?` &middot; tier ${o}`:""}</span>`:l?`<span class="cost">${c.ess?`<span class="mc ${e>=c.ess?"":"short"}">${he("essence","ic s")}${c.ess}</span>`:""}${T1(c)}</span>`:`<span class="need">${he("lock","ic s")}Needs ${a.need.filter(d=>!Jt(d)).map(d=>Mi[d].name).join(", ")}</span>`;return`<div class="bd ${o?"on":"ruin"} ${n===r?"new":""}"><span class="bdi">${he(a.icon,"ic l")}</span><div class="bt"><b>${a.name}${o&&!h?' <span class="lv">tier '+o+"</span>":""}</b><small>${a.desc} <em class="gain">${a.per}</em></small>${u}</div>${h?"":`<button class="buy" data-build="${r}" ${l&&Yp(c)?"":"disabled"}>${o?"Upgrade":"Build"}</button>`}</div>`}).join("");Si(`<div class="page base"><div class="hdr"><button class="back" data-act="menu" aria-label="Back">${he("close")}</button><h2>Safe House</h2><span class="coins sm">${he("essence")}<span>${e}</span></span></div>
    <div class="camp lv${t}"><div class="sky"></div>${i}<b class="cname">${t===0?"A ruined camp":t<4?"A small camp":t<7?"A fortified camp":"A thriving safe house"}</b></div>
    <div class="mats">${aa.map(r=>`<span>${he(Kr[r].icon,"ic s")}<b>${k.mats[r]||0}</b></span>`).join("")}</div>
    <p class="note">Loot wood, stone, iron, cloth and Rift crystals from chests, barrels, urns and sarcophagi. Extract to keep them.</p>
    <div class="bds">${s}</div><button class="big" data-act="stash">${he("bag")}Open Stash</button></div>`)}function zh(){const n=k.stash||{scrap:0,items:{}},e=Object.keys(cn).filter(i=>i!=="scrap"&&(n.items||{})[i]).sort((i,s)=>cn[s].r-cn[i].r),t=[`<div class="st r0">${he("r-common","ic l")}<b>Scrap</b><small>x${n.scrap||0}</small></div>`].concat(e.map(i=>`<div class="st r${cn[i].r}">${he("r-"+Zn[cn[i].r].id,"ic l")}<b>${cn[i].name}</b><small>${Zn[cn[i].r].name} &middot; x${n.items[i]}</small></div>`)).join("");Si(`<div class="page"><div class="hdr"><button class="back" data-act="menu" aria-label="Back">${he("close")}</button><h2>Stash</h2></div>
    <p class="note">Everything you carried out of the Rift. Materials go to your Safe House; treasures count toward your stash worth.</p>
    <div class="stsum"><span>${he("extract","ic s")}Extracts <b>${k.extracts||0}</b></span><span>${he("bag","ic s")}Worth <b>${k.stashWorth||0}</b></span></div>
    <div class="stash">${t}</div></div>`)}function Jl(){const n=Object.entries(Xs).map(([e,t])=>{const i=k.perks[e]||0,s=t.cost(i),r=i>=t.max;return`<div class="row">${he(t.icon)}<div class="rt"><b>${t.name} <span class="lv">${i}/${t.max}</span></b><small>${An(t.per)}</small></div>
      <button class="buy" data-perk="${e}" ${r||k.coins<s?"disabled":""}>${r?"Max":`${he("coin","ic s")}${s}`}</button></div>`}).join("");Si(`<div class="page"><div class="hdr"><button class="back" data-act="menu" aria-label="Back">${he("close")}</button><h2>Perks</h2><span class="coins sm">${he("coin")}<span>${k.coins}</span></span></div>
    <p class="note">Perks stay for every run.</p><div class="rows">${n}</div></div>`)}function Jp(n){const e=k.unlocked.indexOf("momo")>=0;let t="";n&&(t=n.k==="girl"?`<div class="reveal gold"><img class="rtok" src="art/token-${n.id}.png" alt=""><b>${si[n.id].name} joined you!</b><small>${si[n.id].role} &middot; ${ra[n.id].name}</small></div>`:n.k==="perk"?`<div class="reveal">${he(Xs[n.id].icon,"ic xl")}<b>${Xs[n.id].name} perk</b><small>${An("+1 level")}</small></div>`:`<div class="reveal">${he("coin","ic xl")}<b>Coins</b><small>${An("+"+n.n)}</small></div>`),Si(`<div class="page"><div class="hdr"><button class="back" data-act="menu" aria-label="Back">${he("close")}</button><h2>Supply Drop</h2><span class="coins sm">${he("coin")}<span>${k.coins}</span></span></div>
    <p class="note">Spend coins you earn in runs. ${e?"You have Momo. Drops now give perks and coins.":"Momo the Forager only comes from Supply Drops."}</p>
    <div class="drop">${t||`${he("gift","ic xxl")}`}</div>
    <div class="odds"><span>${e?"":'<img class="mini" src="art/token-momo.png" alt="">Momo 12% (sure by pull 8)'}</span><span>${he("muscle","ic s")}Perk level</span><span>${he("coin","ic s")}40 to 120 coins</span></div>
    <button class="big pri" data-act="pull" ${k.coins<ac?"disabled":""}>Open for ${he("coin","ic s")}${ac}</button>
    ${e?"":`<p class="note">Pulls without Momo: ${k.pity||0} / 8</p>`}</div>`)}function Qp(){if(k.coins<ac)return;k.coins-=ac,k.pulls=(k.pulls||0)+1;let n;if(k.unlocked.indexOf("momo")<0&&(k.pity=(k.pity||0)+1,(Math.random()<.12||k.pity>=8)&&(k.unlocked.push("momo"),k.pity=0,n={k:"girl",id:"momo"})),!n){const e=Object.keys(Xs).filter(t=>(k.perks[t]||0)<Xs[t].max);if(e.length&&Math.random()<.45){const t=e[Math.floor(Math.random()*e.length)];k.perks[t]=(k.perks[t]||0)+1,n={k:"perk",id:t}}else{const t=40+Math.floor(Math.random()*9)*10;k.coins+=t,n={k:"coins",n:t}}}return zt(),qe("chest"),Jp(n),n}let ri={};function Uc(){ge("hud").hidden=!1,ri={},ci.last=_.ess,ci.acc=0;const n=_.weapons[0];ge("wrow").innerHTML=`<span class="slot w">${he(_s[n.id].icon)}<i>${n.flv>=Bi?"E":n.flv}</i></span>`+Object.keys(_.relics||{}).slice(0,6).map(t=>`<span class="slot rl">${he(Yr[t].icon)}</span>`).join("");const e=ra[_.girl];ge("skillbtn").innerHTML=`${he(e.icon,"ic l")}<i id="skcd"></i><b id="skt"></b>`,ge("skillbtn").setAttribute("aria-label",e.name)}function R1(){const n=(e,t,i)=>{ri[e]!==t&&(ri[e]=t,i(t))};if(n("t",Math.floor(P.clock),e=>{ge("timer").textContent=to(e)}),n("k",_.kills,e=>{ge("kills").textContent=e}),n("c",_.coins,e=>{ge("hcoins").textContent=e}),n("l",_.ess,e=>{ge("hess").textContent=e;const t=e-ci.last;ci.last=e,t>0&&t<1e5&&(ci.acc+=t)}),ci.acc>0&&P.time-ci.t>.45){ci.t=P.time;const e=document.createElement("b");e.className="epop",e.textContent="+"+ci.acc,ci.acc=0;const t=ge("esspops");t.childElementCount>3&&t.firstChild.remove(),t.appendChild(e),setTimeout(()=>e.remove(),1100)}n("sk",Math.ceil(_.skT*4),e=>{const t=ra[_.girl],i=_.skT/t.cd;ge("skcd").style.transform=`scaleY(${i})`,ge("skt").textContent=_.skT>0?Math.ceil(_.skT):"",ge("skillbtn").classList.toggle("ready",_.skT<=0)}),n("dk",Math.round((mn.night*.3+rt.D/400+(Bn.cur&&Bn.cur.k==="dark"?.32:0))*50),e=>{ge("dark").style.opacity=String(.5+e/50)}),n("rift",Math.round(rt.D),e=>{ge("riftf").style.transform=`scaleX(${e/100})`,ge("rift").classList.toggle("hi",e>=60),ge("rifto").style.opacity=String(Math.max(0,(e-15)/85)*.9)}),n("bag",_.bag.length+":"+_.bag.map(e=>e.r).join(""),()=>{ge("bagn").textContent=`${_.bag.length}/${Fa}`,ge("bagdots").innerHTML=_.bag.slice().sort((e,t)=>t.r-e.r).map(e=>`<i style="background:${Zn[e.r].css}"></i>`).join(""),ge("bag").classList.toggle("full",_.bag.length>=Fa)}),n("x",Math.round(Math.min(1,P.clock/Na)*200),e=>{ge("xpf").style.transform=`scaleX(${e/200})`}),n("h",Math.round(_.hp/_.maxHp*100),e=>{ge("hpf").style.transform=`scaleX(${e/100})`,ge("hpbar").classList.toggle("low",e<30)})}function Bh(n){ge("bossbar").hidden=!n,n&&P.boss&&(ge("bossname").textContent=P.boss.name)}function sf(n){const e=Math.max(0,n.hp/n.mhp);ri.b!==Math.round(e*200)&&(ri.b=Math.round(e*200),ge("bossf").style.transform=`scaleX(${e})`)}let Vn=[];function em(n){const e=wc[n.id];return!n.evo&&n.total>=Sb&&(n.pts[e.key[0]]||0)>=e.key[1]}function Qr(n){const e=_.weapons[0],t=Za[e.id],i=[],s=[],r=[];if(!e.evo)for(const c in t){const l=e.pts[c]||0,h=t[c];l<h.max&&(!h.req||(e.pts[h.req[0]]||0)>=h.req[1])&&!(_.banned&&_.banned["n:"+c])&&i.push({k:"n",id:c})}for(const c in Th)(_.passives[c]||0)<Zf&&!(_.banned&&_.banned["g:"+c])&&s.push({k:"g",id:c});const a=c=>c.splice(Math.floor(Math.random()*c.length),1)[0];em(e)&&r.push({k:"e",id:e.id}),i.length&&r.length<n&&r.push(a(i)),s.length&&r.length<n&&r.push(a(s));const o=i.concat(s);for(;r.length<n&&o.length;)r.push(a(o));return r.length||r.push({k:"heal"},{k:"gold"}),r}function C1(n,e){let t,i,s,r,a="";if(n.k==="n"){const o=_.weapons[0],c=Za[o.id][n.id],l=o.pts[n.id]||0;t=c.icon,i=c.name,s=`${Kf[o.id].name} ${c.max>1?`${l+1}/${c.max}`:"skill"}`,r=c.per}else if(n.k==="e"){const o=wc[n.id];t=o.icon,i=o.name,s="Evolution",r=o.desc,a="evo"}else if(n.k==="g"){const o=Th[n.id],c=_.passives[n.id]||0;t=o.icon,i=o.name,s=`General ${c+1}/${Zf}`,r=o.per}else n.k==="heal"?(t="heart",i="Snack",s="",r="Heal +30 HP"):(t="coin",i="Pocket change",s="",r="+25 coins");return`<button class="card ${a}" data-pick="${e}">${he(t,"ic l")}<span class="ct"><b>${i}</b>${s?`<small class="tag">${s}</small>`:""}<span class="cd">${An(r)}</span></span></button>`}function gc(n){const e=_.weapons[0];n.k==="n"?(e.pts[n.id]=(e.pts[n.id]||0)+1,e.total++):n.k==="e"?(e.evo=1,e.t=0,Lt(_.x,_.z,5,16769626,.6)):n.k==="g"?_.passives[n.id]=(_.passives[n.id]||0)+1:n.k==="heal"?Zs(30):_.coins+=25,Ja(),Uc()}function tm(){if(it){P.lvlQ--;const n=Qr(3);gc(n[f1(n)]);return}P.lvlQ--,P.mode="modal",P.slowT=0,P.banMode=!1,Vn=Qr(3),$i(),ge("toast").classList.remove("on"),qa()}function qa(){kn(`<div class="mod"><div class="panel lvl"><h2>Level ${_.lv-P.lvlQ}</h2><p class="sub">${P.banMode?"Tap a card to banish it for this run":"Pick one"}</p><div class="cards ${P.banMode?"ban":""}">${Vn.map(C1).join("")}</div>
    <div class="lvtools"><button class="tool" data-act="reroll" ${_.rerolls>0?"":"disabled"}>${he("dice","ic s")}<span>Reroll</span><b>${_.rerolls}</b></button><button class="tool ${P.banMode?"on":""}" data-act="banish" ${_.banishes>0?"":"disabled"}>${he("banish","ic s")}<span>${P.banMode?"Cancel":"Banish"}</span><b>${_.banishes}</b></button></div></div></div>`),Ot=!0}function nm(){P.mode!=="modal"||!Vn.length||_.rerolls<=0||(_.rerolls--,P.banMode=!1,Vn=Qr(3),qe("swing"),qa())}function L1(n){const e=Vn[n];if(!e||e.k!=="n"&&e.k!=="g"||_.banishes<=0){P.banMode=!1,qa();return}_.banishes--,_.banned[e.k+":"+e.id]=1,P.banMode=!1;const t=Vn.map(s=>s.k+":"+s.id),i=Qr(8).filter(s=>t.indexOf(s.k+":"+s.id)<0);i.length?Vn[n]=i[0]:Vn.splice(n,1),Vn.length||(Vn=Qr(3)),qe("hit"),qa()}function im(n){if(P.banMode)return L1(n);const e=Vn[n];e&&(gc(e),Vn=[],kn(""),Hh())}function Hh(){if(!P.over){if(P.lvlQ>0){tm();return}P.mode="play",Os=performance.now()}}function P1(n){const e=n==="gold"?2:_.bosses>=2?3:2,t=n==="gold"?60:30+_.bosses*20,i=n==="gold"?60:80+_.bosses*40;_.coins+=t,_.ess+=i;const s=[];for(let a=0;a<e;a++){const o=Uh(n==="gold"?1.5:1+_.bosses*.5),c=Dc(null,o);s.push({id:c,t:o})}if(it)return;P.mode="modal",$i(),qe("chest");const r=s.map(a=>{const o=Yr[a.id];return`<div class="card r${a.t+1}">${he(o.icon,"ic l")}<span class="ct"><b>${o.name}</b><small class="tag">Relic &middot; ${Vp[a.t]}</small><span class="cd">${An(o.txt(o.per[a.t]))}</span></span></div>`}).join("");kn(`<div class="mod"><div class="panel"><h2>${n==="gold"?"Secret chest!":"Boss chest!"}</h2><p class="sub">${he("coin","ic s")}${An("+"+t)} coins, ${he("essence","ic s")}${An("+"+i)} essence and ${s.length} relics</p><div class="cards got">${r}</div><button class="big pri" data-act="resume">Keep going</button></div></div>`),Ot=!0}function sm(){if(it){_.shrineUsed=1;return}P.mode="modal",$i(),qe("chest"),kn(`<div class="mod"><div class="panel"><h2>${he("shrine","ic")} Old Shrine</h2><p class="sub">You found a hidden shrine. Choose one.</p><div class="cards">
    <button class="card" data-shrine="bless">${he("greenheart","ic l")}<span class="ct"><b>Blessing</b><span class="cd">Full heal and ${An("+25%")} essence for this run</span></span></button>
    <button class="card evo" data-shrine="pact">${he("skull","ic l")}<span class="ct"><b>Blood Pact</b><span class="cd">${An("+40%")} more zombies, ${An("+20%")} damage, double coins</span></span></button></div></div></div>`),Ot=!0}function I1(n){n==="bless"?(_.bless=1,Zs(_.maxHp)):_.pact=1,_.secrets++,Ja(),kn(""),Bt(n==="bless"?"Blessed":"Blood Pact sealed",2e3),Hh()}function Nc(){P.mode==="play"&&(P.mode="modal",$i(),kn(`<div class="mod"><div class="panel"><h2>Paused</h2><div class="pstats"><span>${he("timer","ic s")}${to(P.clock)}</span><span>${he("skull","ic s")}${_.kills}</span><span>${he("essence","ic s")}${_.ess}</span><span>${he("relic","ic s")}${_.relicN}</span></div><div class="pbag">${he("bag","ic s")}<span>${_.bag.length}/${Fa}</span>${_.bag.slice().sort((n,e)=>e.r-n.r).map(n=>`<i title="${cn[n.id].name}" style="background:${Zn[n.r].css}"></i>`).join("")}</div>
    <button class="big pri" data-act="resume">Resume</button><div class="vols pv"><label class="vol"><span>Music</span><input type="range" min="0" max="100" step="5" data-vol="music" value="${Math.round(k.musicVol*100)}" aria-label="Music volume"></label><label class="vol"><span>Ambience</span><input type="range" min="0" max="100" step="5" data-vol="amb" value="${Math.round(k.ambVol*100)}" aria-label="Ambience volume"></label></div><div class="row2"><button class="big" data-act="sound">${k.sound?"Sound on":"Sound off"}</button>${Zp("big")}</div><button class="big warn" data-act="quit">Give up</button></div></div>`),Ot=!0)}function xc(n){for(const e of gt)e.on=!1,Oa.push(e.i);gt.length=0;for(const e of Dn)e.on=!1,za.push(e.i);Dn.length=0;for(const e of un)e.on=!1,Ha.push(e.i);un.length=0;for(const e of Hn)e.on=!1,Gi.push(e.i);Hn.length=0,ss.length=0,es.length=0,wa.length=0,Ma.length=0;for(const e of P.chests)Tt.remove(e.m);P.chests.length=0,Object.assign(P,{clock:0,time:0,spawnAcc:4,nextElite:180,nextSwarm:120,bossIdx:0,boss:null,lvlQ:0,wallHp:260,wallBroken:!1,hintWall:0,over:!1}),mt.wall.visible=!0,mt.wall.material.emissive.setHex(0),Va.visible=!1,jn.visible=!1,Bh(!1),mt.shrineRing.material.opacity=.5,Ep(k.map||"town"),ti||yp(mt.map),mn.reset(),rt.reset(),Dy(),fn.material.opacity=1,rt.exBeam.scale.set(1,1,1),yt.fov=40,yt.updateProjectionMatrix(),P.roll=0,P.slowT=0,P.shake=0,P.banMode=!1,P.slowAll=0,P.decoy=null;for(const e of di)Qa.push(e.i);di.length=0,mt.wall.visible=!0,k.lastGirl=n,Ny(n),fn.material.map=Lc(n),fn.material.needsUpdate=!0,Zr.material.color.set(si[n].ring),P.mode="play",Si(""),kn(""),Uc(),Os=performance.now(),Ah(),Fb(),k.seenHint||(k.seenHint=1,zt(),setTimeout(()=>Bt("Drag to move. Stand still by a crate to search it. Tap the round button for your skill.",3600),3300)),qs(`Into the Rift: ${Lh[mt.map].name}`,"Grab essence and loot. From 1:00 an extract point is always open: follow the arrow out.","The Rift","rift")}function D1(){const n=[...document.querySelectorAll("[data-count]")];if(!n.length)return;const e=performance.now(),t=1100;let i=0;const s=r=>{const a=Math.min(1,(r-e)/t),o=1-Math.pow(1-a,3);for(const c of n)c.textContent=String(Math.round(+c.dataset.count*o));r-i>70&&a<1&&(i=r,qe("tick")),a<1?requestAnimationFrame(s):qe("coin")};requestAnimationFrame(s)}function no(n,e){if(e=e||(n?"time":"death"),P.over)return;it&&(it.result={win:n,t:Math.round(Math.min(P.clock,Na)),...Nh()}),P.over=!0,P.mode="over",$i(),jn.visible=!1;const t=Math.min(P.clock,Na),i=1+(k.perks.greed||0)*.1,s=i*(_.pact?2:1),r=[["Picked up",_.coins],["Kills",Math.floor(_.kills/10)],["Time",Math.floor(t/60)*5],["Bosses",_.bosses*30],["Victory",e==="time"?150:0],["Extracted",e==="extract"?40:0]].filter(f=>f[1]>0);let a=Math.round(r.reduce((f,x)=>f+x[1],0)*s);const o=_.bag.slice(),c=o.reduce((f,x)=>f+cc(x),0),l=e!=="death";if(l){const f=k.stash=k.stash||{scrap:0,items:{}};f.items=f.items||{};for(const x of o)x.id==="scrap"?f.scrap=(f.scrap||0)+x.n:f.items[x.id]=(f.items[x.id]||0)+1;k.stashWorth=(k.stashWorth||0)+c,e==="extract"&&(k.extracts=(k.extracts||0)+1)}else o.length&&(k.lostRuns=(k.lostRuns||0)+1);const h=_.mats||{};if(l)for(const f in h)k.mats[f]=(k.mats[f]||0)+h[f];const u=_.ess;l?k.essence=(k.essence||0)+u:k.essLost=(k.essLost||0)+u,k.coins+=a,k.runs=(k.runs||0)+1,k.kills=(k.kills||0)+_.kills,k.best=Math.max(k.best||0,Math.floor(t)),kh(),zt(),zb(),qe(n?"chest":"die");const d=_.newUnlocks.map(f=>`<div class="unl"><img src="art/token-${f}.png" alt=""><b>${si[f].name} unlocked!</b></div>`).join("");setTimeout(()=>{ge("hud").hidden=!0,kn("");const f=[];for(const v of o){const M=f.find(S=>S.id===v.id);M?M.n+=v.n||1:f.push({...v,n:v.n||1})}const x=o.length?f.sort((v,M)=>M.r-v.r).map(v=>`<div class="bi r${v.r}">${he("r-"+Zn[v.r].id,"ic s")}<span>${cn[v.id].name}${v.n>1?` x${v.n}`:""}</span><em class="${l?"up":"down"}">${l?"+":"-"}<i data-count="${cc(v)}">0</i></em></div>`).join(""):'<p class="note">Your bag was empty.</p>',g=`<div class="earn bagres ${l?"":"lost"}"><h3>${he(l?"bag":"skull","ic s")}${l?"Banked to your stash":"Bag lost in the Rift"}</h3>${x}${o.length?`<div class="tot"><span>${l?"Worth banked":"Worth lost"}</span><em class="${l?"up":"down"}">${l?"+":"-"}<i data-count="${c}">0</i></em></div>`:""}</div>`,m=aa.filter(v=>h[v]),p=`<div class="earn essres ${l?"":"lost"}"><div class="tot"><span>${he("essence","ic s")}${l?"Essence banked":"Essence lost"}</span><em class="${l?"up":"down"}">${l?"+":"-"}<i data-count="${u}">0</i></em></div>${m.length?`<div class="matres">${m.map(v=>`<span class="${l?"up":"down"}">${he(Kr[v].icon,"ic s")}${l?"+":"-"}${h[v]}</span>`).join("")}</div>`:""}</div>`;Si(`<div class="page res"><h2 class="${n?"win":"lose"}">${e==="extract"?"Extracted!":n?"You survived!":"You fell"}</h2><p class="note flav">${e==="extract"?"You stepped into the beam and the Rift let you go. Build up your Safe House with what you carried out.":n?"The Rift collapsed at 20:00 and spat you out, bag and all.":"The Rift keeps your bag and essence."}</p><span class="tok big" style="--ring:${si[_.girl].ring}"><img src="art/token-${_.girl}.png" alt=""></span>
      ${p}${g}<div class="stats"><div>${he("timer","ic s")}<span>Time</span><b>${to(t)}</b></div><div>${he("relic","ic s")}<span>Relics</span><b>${_.relicN}</b></div><div>${he("skull","ic s")}<span>Kills</span><b>${_.kills}</b></div><div>${he("crown","ic s")}<span>Bosses</span><b>${_.bosses}</b></div><div>${he("eye","ic s")}<span>Secrets</span><b>${_.secrets}</b></div></div>
      <div class="earn"><h3>${he("coin","ic s")}Coins</h3>${r.map(v=>`<div><span>${v[0]}</span><em class="up">+${v[1]}</em></div>`).join("")}${s!==1?`<div><span>Bonus</span><em class="up">x${s.toFixed(1)}</em></div>`:""}<div class="tot"><span>Total</span><em class="up">+${a}</em></div></div>
      ${d}<button class="big pri" data-act="hub">Back to camp</button><button class="big" data-act="again">Run again</button></div>`),D1()},n?600:900)}const Ql=ge("joy"),rm=ge("knob");let Or=null,eh=0,th=0;function $i(){Or=null,Dt.jx=Dt.jz=0,Ql.style.display="none"}ge("touch").addEventListener("pointerdown",n=>{if(!(P.mode!=="play"&&P.mode!=="hub"||Or!==null)){Ah(),Or=n.pointerId,eh=n.clientX,th=n.clientY,Ql.style.display="block",Ql.style.transform=`translate(${eh-60}px,${th-60}px)`,rm.style.transform="translate(0px,0px)";try{ge("touch").setPointerCapture(Or)}catch{}n.preventDefault()}});ge("touch").addEventListener("pointermove",n=>{if(n.pointerId!==Or)return;let e=n.clientX-eh,t=n.clientY-th;const i=Math.hypot(e,t),s=48;i>s&&(e*=s/i,t*=s/i),rm.style.transform=`translate(${e}px,${t}px)`,Dt.jx=e/s,Dt.jz=t/s,n.preventDefault()});const am=n=>{n.pointerId===Or&&$i()};ge("touch").addEventListener("pointerup",am);ge("touch").addEventListener("pointercancel",am);window.addEventListener("keydown",n=>{Dt.keys[n.key.length===1?n.key.toLowerCase():n.key]=!0,n.key==="Escape"&&P.mode==="play"&&Nc(),(n.key===" "||n.key==="e"||n.key==="E")&&Ic()});window.addEventListener("keyup",n=>{Dt.keys[n.key.length===1?n.key.toLowerCase():n.key]=!1});document.addEventListener("click",n=>{const e=n.target.closest("button");if(!e||e.disabled)return;Ah();const t=e.dataset.act;if(e.dataset.pick!==void 0)return im(+e.dataset.pick);if(e.dataset.shrine)return I1(e.dataset.shrine);if(e.dataset.map){if(!uc(e.dataset.map)){Bt("Finish 1 run to unlock");return}k.map=e.dataset.map,zt(),document.querySelectorAll(".map").forEach(i=>i.classList.toggle("on",i===e));return}if(t==="reroll")return nm();if(t==="banish"){_.banishes>0&&(P.banMode=!P.banMode,qa());return}if(e.dataset.girl){if(e.classList.contains("locked")){Bt(si[e.dataset.girl].lock.gacha?"Get her from a Supply Drop":Tc[si[e.dataset.girl].lock.task].name);return}k.lastGirl=e.dataset.girl,document.querySelectorAll(".girl").forEach(i=>i.classList.toggle("on",i===e));return}if(e.dataset.perk){const i=e.dataset.perk,s=k.perks[i]||0,r=Xs[i].cost(s);return k.coins>=r&&s<Xs[i].max&&(k.coins-=r,k.perks[i]=s+1,zt(),qe("coin")),Jl()}if(t==="stash")return zh();if(t==="forge")return Jt("forge")?Pr():(Bt("Build the Forge in your Safe House first",2400),Ds());if(t==="base")return Ds();if(t==="hub")return Zl();if(t==="hubact")return qp();if(t==="title")return P.inHub=!1,ge("hubui").hidden=!0,mc();if(e.dataset.build){const i=e.dataset.build,s=Mi[i],r=k.base[i]||0,a=s.cost[r];if(a&&s.need.every(Jt)&&Yp(a)){k.essence-=a.ess||0;for(const o of aa)k.mats[o]=(k.mats[o]||0)-(a[o]||0);return k.base[i]=r+1,i==="vault"&&(Fa=mp+2),zt(),qe("chime2"),Ds(i)}return}if(t==="skill"){Ic();return}if(t==="saver"){k.saver=k.saver?0:1,zt(),Fh();const i=k.saver;document.querySelectorAll("button.saver").forEach(s=>{s.classList.toggle("on",!!i),s.setAttribute("aria-pressed",i?"true":"false"),s.innerHTML=`${he("battery","ic s")}${i?"Battery Saver":"Pretty"}`}),Bt(i?"Battery Saver on: 24fps, lighter effects":"Pretty mode: full effects",1800);return}if(e.dataset.unlock){const i=e.dataset.unlock,s=up[i];return(k.essence||0)>=s&&!k.forge[i]&&(k.essence-=s,k.forge[i]=1,zt(),qe("chime2")),Pr()}if(e.dataset.forge){const i=e.dataset.forge,s=k.forge[i]||0,r=dp(s+1),a=k.stash=k.stash||{scrap:0,items:{}};return s&&s<Bi&&(k.essence||0)>=r.ess&&(a.scrap||0)>=r.scrap&&(k.essence-=r.ess,a.scrap-=r.scrap,k.forge[i]=s+1,zt(),qe("chime"+Math.min(4,Math.floor(s/2)+1))),Pr()}if(e.dataset.sanct){const i=e.dataset.sanct,s=k.sanctum[i]||0,r=pp(s);return s<fp[i].max&&(k.essence||0)>=r&&(k.essence-=r,k.sanctum[i]=s+1,zt(),qe("chime2")),Pr()}if(e.dataset.spell){const i=e.dataset.spell;if(!k.forge[i]){Bt(`Unlock ${_s[i].name} in the Forge`);return}k.lastSpell=i,zt(),document.querySelectorAll(".spell").forEach(r=>r.classList.toggle("on",r===e));const s=ge("spelld");s&&(s.textContent=_s[i].desc),qe("tick");return}t==="pick"?Oh():t==="menu"?P.inHub?Zl():mc():t==="perks"?Jt("train")?Jl():(Bt("Build the Training Ground first",2400),Ds()):t==="gacha"?Jp():t==="pull"?Qp():t==="start"?xc(k.unlocked.indexOf(k.lastGirl)>=0?k.lastGirl:"riley"):t==="again"?xc(_.girl):t==="resume"?(kn(""),Hh()):t==="pause"?Nc():t==="quit"?(kn(""),no(!1)):t==="music_"?(k.music=k.music?0:1,ip(k.music),zt(),e.textContent=k.music?"Music on":"Music off"):t==="sound"&&(k.sound=k.sound?0:1,np(k.sound),zt(),e.textContent=k.sound?"Sound on":"Sound off")});document.addEventListener("input",n=>{const e=n.target;if(!e||!e.dataset||!e.dataset.vol)return;const t=+e.value/100;e.dataset.vol==="music"?k.musicVol=t:k.ambVol=t,rp(k.musicVol,k.ambVol),zt()});document.addEventListener("visibilitychange",()=>{document.hidden?(Cb(),P.mode==="play"&&Nc(),zt()):(Lb(),Os=performance.now(),Ot=!0)});window.addEventListener("resize",Rc);document.addEventListener("gesturestart",n=>n.preventDefault());let Os=performance.now(),rf=0,Ot=!0;const ts=[],Nt={fps:0,ms:0,tickMs:0,drawMs:0,calls:0,tris:0,frames:0,renders:0,slowSec:0};function om(n){if(requestAnimationFrame(om),document.hidden)return;const e=P.mode==="play"||P.mode==="hub";if(!e&&!Ot&&P.mode!=="extract"){Os=n;return}const t=1e3/Mp()-2;if(e&&n-rf<t)return;const i=performance.now();let s=Math.min(.1,(n-Os)/1e3);if(Os=n,rf=n,e&&P.slowT>0&&(P.slowT-=s,s*=.22,P.slowT<=0&&(P.slowT=0,tm())),P.mode==="hub"){if(!S1(s,n))return;E1(),Ot=!1,Nt.renders++;const c=ii.info.render;Nt.calls=c.calls,Nt.tris=c.triangles,Nt.ms=performance.now()-i;return}if(e&&P.mode==="play"){let c=s;for(;c>1e-4;){const l=Math.min(c,.03333333333333333);if(Xp(l),c-=l,P.mode!=="play")break}R1()}else P.mode!=="extract"&&(s=.016);const r=performance.now();$p(s),Ot=!1,Nt.renders++;const a=performance.now();Nt.tickMs=Nt.tickMs*.9+(r-i)*.1,Nt.drawMs=Nt.drawMs*.9+(a-r)*.1;const o=ii.info.render;if(Nt.calls=o.calls,Nt.tris=o.triangles,e){for(ts.push(n);ts.length&&n-ts[0]>2e3;)ts.shift();Nt.fps=ts.length>1?(ts.length-1)/((n-ts[0])/1e3):0,Nt.ms=performance.now()-i,Nt.frames++,U1(n)}}let af=0;function U1(n){bn.get("noadapt")==="1"||n-af<1e3||ts.length<20||(af=n,Nt.fps<Mp()*.8?Nt.slowSec++:Nt.slowSec=0,Nt.slowSec>=4&&P.quality>0&&(Nt.slowSec=0,P.quality--,P.quality===2?(mn.setFx(1),rt.fx=1,P.lowFx=1):P.quality===1?(ls=Math.min(ls,1),ii.setPixelRatio(ls),Rc()):hc=Math.min(hc,k.saver?100:200)))}async function N1(){Kl=ge("nums"),Rc();try{const[n,e]=await Promise.all([wl("models/zombie.glb"),wl("models/boss.glb")]);_i=new Go(Tt,Ho(n,{walk:6,run:6}),lc),Ko=new Go(Tt,Ho(e,{walk:6}),2);const t={zombieB:{crawl:4},ninja:{walk:4,jump:3},slime:{walk:4},ghost:{fast_flying:4},alien:{walk:4},orc:{walk:4}},i=await Promise.all(["wizard",...Object.keys(t)].map(s=>wl("models/"+s+".glb")));Zo=new Go(Tt,Ho(i[0],{walk:6}),2),Object.keys(t).forEach((s,r)=>{pi[s]=new Go(Tt,Ho(i[r+1],t[s]),90)})}catch(n){console.warn("model load failed",n),ge("loading").textContent="Could not load. Pull down to retry.";return}Eh.forEach(Lc),Fh(),ge("loading").hidden=!0,$p(.016),mc(),bn.get("fx")==="low"&&(mn.setFx(1),rt.fx=1,P.lowFx=1),bn.get("noslow")==="1"&&(P.noSlow=1),bn.get("map")&&(k.map=bn.get("map")),bn.get("auto")&&(xc(bn.get("auto")),bn.get("bot")==="1"&&window.__horde.bot({})),requestAnimationFrame(om)}N1();window.__horde={enterHub:Zl,hubAction:qp,HUB:at,hubGo:n=>{const e=cs.find(t=>t.id===n);at.x=e.x,at.z=e.z+2.6,at.near=void 0,Ot=!0},zoneAt:(n,e)=>Sp(n,e),ZN:Bn,ZONES:Ac,showBase:Ds,built:Jt,dropMats:jp,BUILD:Mi,rebuildHud:()=>Uc(),useSkill:Ic,grantRelic:Dc,RELICS:Yr,SKILLS:ra,SPELLS:_s,showForge:Pr,showPick:Oh,applySaver:Fh,crowdTris:()=>_i?_i.tris():0,glowN:()=>di.length,glowCount:()=>oi.count,MOBILE:vs,loot:rt,RAR:Zn,ITEMS:cn,RW:Ch,takeLoot:Bp,startExtract:Gp,showStash:zh,flyCount:()=>Hp,life:mn,setMap:Ep,banner:qs,doReroll:nm,map:()=>mt.map,G:P,P:_,ST:Ue,audioStats:Rb,musicStats:jr,TREES:Za,EVOS:wc,PASSIVES:Th,SAVE:()=>k,PERF:Nt,eAct:gt,gAct:un,prAct:Dn,renderer:ii,startRun:xc,endRun:no,showMenu:mc,openPause:Nc,openShrine:sm,breakWall:Fp,pull:Qp,gainXp:kp,pickOffer:im,applyChoice:gc,upgradeChoices:Qr,setClock:n=>{for(P.clock=n,P.nextElite=Math.max(P.nextElite,n),P.nextSwarm=Math.max(P.nextSwarm,n);P.bossIdx<Ua.length&&Ua[P.bossIdx].at<n-1;)P.bossIdx++},bot:(n={})=>(it=Object.assign({pick:"random",nextSnap:Math.ceil(P.clock/60)*60||60,snaps:[],bosses:[],downs:[],immortal:!0,result:null},n),!0),botData:()=>it&&{downs:it.downs,snaps:it.snaps,bosses:it.bosses,result:it.result,now:Nh()},simulate:n=>{const e=P.clock+n;let t=0;for(;P.clock<e&&!P.over&&t<n*40;)P.mode==="modal"&&(kn(""),P.mode="play"),Xp(1/30),t++;return{clock:P.clock,over:P.over}},sfx:qe,spawn:(n,e)=>{for(let t=0;t<e;t++){const[i,s]=Wa();Vi(n,i,s)}},spawnBoss:n=>Np(n),killAll:()=>{for(const n of gt)n.boss||Xa(n)},give:(n,e,t=1)=>{for(let i=0;i<t;i++)gc({k:n,id:e})},evoReady:()=>em(_.weapons[0]),teleport:(n,e)=>{_.x=n,_.z=e},god:n=>{vp=!!n},calc:()=>{dc++,Ja()},cam:n=>{ps=n,Ot=!0},move:(n,e)=>{Dt.jx=n,Dt.jz=e},mem:()=>({geo:ii.info.memory.geometries,tex:ii.info.memory.textures,heap:performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576*10)/10:null})};
