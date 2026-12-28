var FypCine=(()=>{var Qh=Object.defineProperty;var $1=Object.getOwnPropertyDescriptor;var Z1=Object.getOwnPropertyNames;var J1=Object.prototype.hasOwnProperty;var K1=(s,e)=>{for(var t in e)Qh(s,t,{get:e[t],enumerable:!0})},j1=(s,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Z1(e))!J1.call(s,i)&&i!==t&&Qh(s,i,{get:()=>e[i],enumerable:!(n=$1(e,i))||n.enumerable});return s};var Q1=s=>j1(Qh({},"__esModule",{value:!0}),s);var P3={};K1(P3,{CANTIDADES:()=>da,DESTINOS:()=>fa,DURACION:()=>aa,PAGOS:()=>$l,PASOS_COMPRA:()=>V1,SABORES:()=>Yt,montar:()=>A1,montarCompra:()=>W1,montarRed:()=>z1});var Nm=0,Bd=1,Fm=2;var fl=1,Um=2,Qa=3,xr=0,ui=1,_i=2,Vr=0,eo=1,Yi=2,zd=3,kd=4,Om=5;var Wr=100,Bm=101,zm=102,km=103,Hm=104,Gm=200,Vm=201,Wm=202,Xm=203,Hd=204,Gd=205,qm=206,Ym=207,$m=208,Zm=209,Jm=210,Km=211,jm=212,Qm=213,e0=214,Nc=0,Fc=1,Uc=2,Fa=3,Oc=4,Bc=5,zc=6,kc=7,Vd=0,t0=1,n0=2,Rs=0,Wd=1,Xd=2,qd=3,Xr=4,Yd=5,$d=6,Zd=7;var Jd=300,Ks=301,vr=302,pl=303,ml=304,Hc=1e3,_s=1001,Gc=1002,xn=1003,_u=1004;var Kd=1005;var li=1006,i0=1007;var qr=1008;var xi=1009,jd=1010,Qd=1011,to=1012,xu=1013,ls=1014,hi=1015,cs=1016,vu=1017,yu=1018,Yr=1020,ef=35902,tf=35899,nf=1021,sf=1022,us=1023,vs=1026,Cs=1027,Mu=1028,Su=1029,yr=1030,bu=1031;var Eu=1033,gl=33776,_l=33777,xl=33778,vl=33779,Tu=35840,wu=35841,Au=35842,Ru=35843,Cu=36196,Pu=37492,Iu=37496,Lu=37488,Du=37489,yl=37490,Nu=37491,Fu=37808,Uu=37809,Ou=37810,Bu=37811,zu=37812,ku=37813,Hu=37814,Gu=37815,Vu=37816,Wu=37817,Xu=37818,qu=37819,Yu=37820,$u=37821,Zu=36492,Ju=36494,Ku=36495,ju=36283,Qu=36284,Ml=36285,eh=36286;var Ho=2300,Vc=2301,Lc=2302,Ad=2303,Rd=2400,Cd=2401,Pd=2402;var s0=3200;var th=0,r0=1,js="",fn="srgb",Go="srgb-linear",Vo="linear",Xt="srgb";var Dc=7680;var a0=519,o0=512,l0=513,c0=514,rf=515,u0=516,h0=517,af=518,of=519,lf=35044;var cf="300 es",Gi=2e3,Ua=2001;function e_(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var t_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(t_.Float16Array=Float16Array);function n_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Wo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function d0(){let s=Wo("canvas");return s.style.display="block",s}var Xp={},Oa=null;function Xo(...s){let e="THREE."+s.shift();Oa?Oa("log",e,...s):console.log(e,...s)}function f0(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function pt(...s){s=f0(s);let e="THREE."+s.shift();if(Oa)Oa("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function mt(...s){s=f0(s);let e="THREE."+s.shift();if(Oa)Oa("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function xs(...s){let e=s.join(" ");e in Xp||(Xp[e]=!0,pt(...s))}function p0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var m0={[Nc]:Nc,[Uc]:zc,[Oc]:Oc,[Fa]:Bc,[Fc]:Fc,[zc]:Uc,[kc]:kc,[Bc]:Fa},ys=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qp=1234567,Oo=Math.PI/180,Ba=180/Math.PI;function Qs(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kn[s&255]+Kn[s>>8&255]+Kn[s>>16&255]+Kn[s>>24&255]+"-"+Kn[e&255]+Kn[e>>8&255]+"-"+Kn[e>>16&15|64]+Kn[e>>24&255]+"-"+Kn[t&63|128]+Kn[t>>8&255]+"-"+Kn[t>>16&255]+Kn[t>>24&255]+Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]).toLowerCase()}function wt(s,e,t){return Math.max(e,Math.min(t,s))}function uf(s,e){return(s%e+e)%e}function i_(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function s_(s,e,t){return s!==e?(t-s)/(e-s):0}function Bo(s,e,t){return(1-t)*s+t*e}function r_(s,e,t,n){return Bo(s,e,1-Math.exp(-t*n))}function a_(s,e=1){return e-Math.abs(uf(s,e*2)-e)}function o_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function l_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function c_(s,e){return s+Math.floor(Math.random()*(e-s+1))}function u_(s,e){return s+Math.random()*(e-s)}function h_(s){return s*(.5-Math.random())}function d_(s){s!==void 0&&(qp=s);let e=qp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function f_(s){return s*Oo}function p_(s){return s*Ba}function m_(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function g_(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Sl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function __(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*u,l*d,l*h,o*c);break;case"YZY":s.set(l*h,o*u,l*d,o*c);break;case"ZXZ":s.set(l*d,l*h,o*u,o*c);break;case"XZX":s.set(o*u,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*u,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*u,o*c);break;default:pt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function nh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hf(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=nh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function df(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=nh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var hs={DEG2RAD:Oo,RAD2DEG:Ba,generateUUID:Qs,clamp:wt,euclideanModulo:uf,mapLinear:i_,inverseLerp:s_,lerp:Bo,damp:r_,pingpong:a_,smoothstep:o_,smootherstep:l_,randInt:c_,randFloat:u_,randFloatSpread:h_,seededRandom:d_,degToRad:f_,radToDeg:p_,isPowerOfTwo:m_,ceilPowerOfTwo:g_,floorPowerOfTwo:Sl,setQuaternionFromProperEuler:__,normalize:df,denormalize:hf},xf=class xf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xf.prototype.isVector2=!0;var we=xf,Ms=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==h||c!==f||u!==g){let m=l*h+c*f+u*g+d*_;m<0&&(h=-h,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let M=Math.acos(m),S=Math.sin(M);p=Math.sin(p*M)/S,o=Math.sin(o*M)/S,l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+_*o}else{l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+_*o;let M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-o*f,e[t+2]=c*g+u*f+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),d=o(r/2),h=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:pt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},vf=class vf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=i+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ed.copy(this).projectOnVector(e),this.sub(ed)}reflect(e){return this.sub(ed.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vf.prototype.isVector3=!0;var k=vf,ed=new k,Yp=new Ms,yf=class yf{constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],M=i[1],S=i[4],v=i[7],E=i[2],T=i[5],x=i[8];return r[0]=a*_+o*M+l*E,r[3]=a*m+o*S+l*T,r[6]=a*p+o*v+l*x,r[1]=c*_+u*M+d*E,r[4]=c*m+u*S+d*T,r[7]=c*p+u*v+d*x,r[2]=h*_+f*M+g*E,r[5]=h*m+f*S+g*T,r[8]=h*p+f*v+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,g=t*d+n*h+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(i*c-u*n)*_,e[2]=(o*n-i*a)*_,e[3]=h*_,e[4]=(u*t-i*l)*_,e[5]=(i*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return xs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(td.makeScale(e,t)),this}rotate(e){return xs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(td.makeRotation(-e)),this}translate(e,t){return xs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(td.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};yf.prototype.isMatrix3=!0;var xt=yf,td=new xt,$p=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zp=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function x_(){let s={enabled:!0,workingColorSpace:Go,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Xt&&(i.r=Ys(i.r),i.g=Ys(i.g),i.b=Ys(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Xt&&(i.r=Na(i.r),i.g=Na(i.g),i.b=Na(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===js?Vo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Go]:{primaries:e,whitePoint:n,transfer:Vo,toXYZ:$p,fromXYZ:Zp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:n,transfer:Xt,toXYZ:$p,fromXYZ:Zp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),s}var It=x_();function Ys(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Na(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ga,Wc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ga===void 0&&(ga=Wo("canvas")),ga.width=e.width,ga.height=e.height;let i=ga.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ga}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ys(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ys(t[n]/255)*255):t[n]=Ys(t[n]);return{data:t,width:e.width,height:e.height}}else return pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},v_=0,za=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:v_++}),this.uuid=Qs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(nd(i[a].image)):r.push(nd(i[a]))}else r=nd(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function nd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Wc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(pt("Texture: Unable to serialize Texture."),{})}var y_=0,id=new k,On=class s extends ys{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=_s,i=_s,r=li,a=qr,o=us,l=xi,c=s.DEFAULT_ANISOTROPY,u=js){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=Qs(),this.name="",this.source=new za(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(id).x}get height(){return this.source.getSize(id).y}get depth(){return this.source.getSize(id).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){pt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){pt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hc:e.x=e.x-Math.floor(e.x);break;case _s:e.x=e.x<0?0:1;break;case Gc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hc:e.y=e.y-Math.floor(e.y);break;case _s:e.y=e.y<0?0:1;break;case Gc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Jd;On.DEFAULT_ANISOTROPY=1;var Mf=class Mf{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=wt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,v=(f+1)/2,E=(p+1)/2,T=(u+h)/4,x=(d+_)/4,b=(g+m)/4;return S>v&&S>E?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=T/n,r=x/n):v>E?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=T/i,r=b/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=x/r,i=b/r),this.set(n,i,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-_)/M,this.z=(h-u)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mf.prototype.isVector4=!0;var nn=Mf,Xc=class extends ys{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nn(0,0,e,t),this.scissorTest=!1,this.viewport=new nn(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new On({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new za(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends Xc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},qo=class extends On{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qc=class extends On{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var gu=class gu{constructor(e,t,n,i,r,a,o,l,c,u,d,h,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,u,d,h,f,g,_,m)}set(e,t,n,i,r,a,o,l,c,u,d,h,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gu().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/_a.setFromMatrixColumn(e,0).length(),r=1/_a.setFromMatrixColumn(e,1).length(),a=1/_a.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,g=c*u,_=c*d;t[0]=h+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,g=c*u,_=c*d;t[0]=h-_*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-_*d}else if(e.order==="XZY"){let h=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(M_,e,S_)}lookAt(e,t,n){let i=this.elements;return Ei.subVectors(e,t),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),ar.crossVectors(n,Ei),ar.lengthSq()===0&&(Math.abs(n.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),ar.crossVectors(n,Ei)),ar.normalize(),Kl.crossVectors(Ei,ar),i[0]=ar.x,i[4]=Kl.x,i[8]=Ei.x,i[1]=ar.y,i[5]=Kl.y,i[9]=Ei.y,i[2]=ar.z,i[6]=Kl.z,i[10]=Ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],S=n[7],v=n[11],E=n[15],T=i[0],x=i[4],b=i[8],R=i[12],C=i[1],L=i[5],V=i[9],D=i[13],U=i[2],q=i[6],ee=i[10],X=i[14],re=i[3],N=i[7],W=i[11],$=i[15];return r[0]=a*T+o*C+l*U+c*re,r[4]=a*x+o*L+l*q+c*N,r[8]=a*b+o*V+l*ee+c*W,r[12]=a*R+o*D+l*X+c*$,r[1]=u*T+d*C+h*U+f*re,r[5]=u*x+d*L+h*q+f*N,r[9]=u*b+d*V+h*ee+f*W,r[13]=u*R+d*D+h*X+f*$,r[2]=g*T+_*C+m*U+p*re,r[6]=g*x+_*L+m*q+p*N,r[10]=g*b+_*V+m*ee+p*W,r[14]=g*R+_*D+m*X+p*$,r[3]=M*T+S*C+v*U+E*re,r[7]=M*x+S*L+v*q+E*N,r[11]=M*b+S*V+v*ee+E*W,r[15]=M*R+S*D+v*X+E*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],M=l*f-c*h,S=o*f-c*d,v=o*h-l*d,E=a*f-c*u,T=a*h-l*u,x=a*d-o*u;return t*(_*M-m*S+p*v)-n*(g*M-m*E+p*T)+i*(g*S-_*E+p*x)-r*(g*v-_*T+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],M=t*o-n*a,S=t*l-i*a,v=t*c-r*a,E=n*l-i*o,T=n*c-r*o,x=i*c-r*l,b=u*_-d*g,R=u*m-h*g,C=u*p-f*g,L=d*m-h*_,V=d*p-f*_,D=h*p-f*m,U=M*D-S*V+v*L+E*C-T*R+x*b;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/U;return e[0]=(o*D-l*V+c*L)*q,e[1]=(i*V-n*D-r*L)*q,e[2]=(_*x-m*T+p*E)*q,e[3]=(h*T-d*x-f*E)*q,e[4]=(l*C-a*D-c*R)*q,e[5]=(t*D-i*C+r*R)*q,e[6]=(m*v-g*x-p*S)*q,e[7]=(u*x-h*v+f*S)*q,e[8]=(a*V-o*C+c*b)*q,e[9]=(n*C-t*V-r*b)*q,e[10]=(g*T-_*v+p*M)*q,e[11]=(d*v-u*T-f*M)*q,e[12]=(o*R-a*L-l*b)*q,e[13]=(t*L-n*R+i*b)*q,e[14]=(_*S-g*E-m*M)*q,e[15]=(u*E-d*S+h*M)*q,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,g=r*d,_=a*u,m=a*d,p=o*d,M=l*c,S=l*u,v=l*d,E=n.x,T=n.y,x=n.z;return i[0]=(1-(_+p))*E,i[1]=(f+v)*E,i[2]=(g-S)*E,i[3]=0,i[4]=(f-v)*T,i[5]=(1-(h+p))*T,i[6]=(m+M)*T,i[7]=0,i[8]=(g+S)*x,i[9]=(m-M)*x,i[10]=(1-(h+_))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=_a.set(i[0],i[1],i[2]).length(),o=_a.set(i[4],i[5],i[6]).length(),l=_a.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ns.copy(this);let c=1/a,u=1/o,d=1/l;return ns.elements[0]*=c,ns.elements[1]*=c,ns.elements[2]*=c,ns.elements[4]*=u,ns.elements[5]*=u,ns.elements[6]*=u,ns.elements[8]*=d,ns.elements[9]*=d,ns.elements[10]*=d,t.setFromRotationMatrix(ns),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=Gi,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Gi)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ua)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Gi,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-i),h=-(t+e)/(t-e),f=-(n+i)/(n-i),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Gi)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ua)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};gu.prototype.isMatrix4=!0;var zt=gu,_a=new k,ns=new zt,M_=new k(0,0,0),S_=new k(1,1,1),ar=new k,Kl=new k,Ei=new k,Jp=new zt,Kp=new Ms,$s=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-wt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kp.setFromEuler(this),this.setFromQuaternion(Kp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$s.DEFAULT_ORDER="XYZ";var Yo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},b_=0,jp=new k,xa=new Ms,Gs=new zt,jl=new k,wo=new k,E_=new k,T_=new Ms,Qp=new k(1,0,0),em=new k(0,1,0),tm=new k(0,0,1),nm={type:"added"},w_={type:"removed"},va={type:"childadded",child:null},sd={type:"childremoved",child:null},rd=!0,ad=!0,Nn=class s extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:b_++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new k,t=new $s,n=new Ms,i=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new zt},normalMatrix:{value:new xt}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=rd,this.matrixWorldAutoUpdate=ad,this.matrixWorldNeedsUpdate=!1,this.layers=new Yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xa.setFromAxisAngle(e,t),this.quaternion.multiply(xa),this}rotateOnWorldAxis(e,t){return xa.setFromAxisAngle(e,t),this.quaternion.premultiply(xa),this}rotateX(e){return this.rotateOnAxis(Qp,e)}rotateY(e){return this.rotateOnAxis(em,e)}rotateZ(e){return this.rotateOnAxis(tm,e)}translateOnAxis(e,t){return jp.copy(e).applyQuaternion(this.quaternion),this.position.add(jp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qp,e)}translateY(e){return this.translateOnAxis(em,e)}translateZ(e){return this.translateOnAxis(tm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jl.copy(e):jl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gs.lookAt(wo,jl,this.up):Gs.lookAt(jl,wo,this.up),this.quaternion.setFromRotationMatrix(Gs),i&&(Gs.extractRotation(i.matrixWorld),xa.setFromRotationMatrix(Gs),this.quaternion.premultiply(xa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nm),va.child=e,this.dispatchEvent(va),va.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(w_),sd.child=e,this.dispatchEvent(sd),sd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nm),va.child=e,this.dispatchEvent(va),va.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,e,E_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,T_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){xs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ad}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){xs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ad=e}};Nn.DEFAULT_UP=new k(0,1,0);var Ft=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},A_={type:"move"},ka=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(A_)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},g0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function od(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var yt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=It.workingColorSpace){return this.r=e,this.g=t,this.b=n,It.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=It.workingColorSpace){if(e=uf(e,1),t=wt(t,0,1),n=wt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=od(a,r,e+1/3),this.g=od(a,r,e),this.b=od(a,r,e-1/3)}return It.colorSpaceToWorking(this,i),this}setStyle(e,t=fn){function n(r){r!==void 0&&parseFloat(r)<1&&pt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:pt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);pt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){let n=g0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):pt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}copyLinearToSRGB(e){return this.r=Na(e.r),this.g=Na(e.g),this.b=Na(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return It.workingToColorSpace(jn.copy(this),e),Math.round(wt(jn.r*255,0,255))*65536+Math.round(wt(jn.g*255,0,255))*256+Math.round(wt(jn.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(jn.copy(this),t);let n=jn.r,i=jn.g,r=jn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(jn.copy(this),t),e.r=jn.r,e.g=jn.g,e.b=jn.b,e}getStyle(e=fn){It.workingToColorSpace(jn.copy(this),e);let t=jn.r,n=jn.g,i=jn.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(is),this.setHSL(is.h+e,is.s+t,is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(is),e.getHSL(Lr),is.s===0&&(is.h=Lr.h),Lr.s===0&&(Lr.h=is.h);let n=Bo(is.h,Lr.h,t),i=Bo(is.s,Lr.s,t),r=Bo(is.l,Lr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jn=new yt;yt.NAMES=g0;var ur=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $s,this.environmentIntensity=1,this.environmentRotation=new $s,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ss=new k,Vs=new k,ld=new k,Ws=new k,ya=new k,Ma=new k,im=new k,cd=new k,ud=new k,hd=new k,dd=new nn,fd=new nn,pd=new nn,Ha=class s{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ss.subVectors(e,t),i.cross(ss);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ss.subVectors(i,t),Vs.subVectors(n,t),ld.subVectors(e,t);let a=ss.dot(ss),o=ss.dot(Vs),l=ss.dot(ld),c=Vs.dot(Vs),u=Vs.dot(ld),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ws)===null?!1:Ws.x>=0&&Ws.y>=0&&Ws.x+Ws.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Ws)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ws.x),l.addScaledVector(a,Ws.y),l.addScaledVector(o,Ws.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return dd.setScalar(0),fd.setScalar(0),pd.setScalar(0),dd.fromBufferAttribute(e,t),fd.fromBufferAttribute(e,n),pd.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(dd,r.x),a.addScaledVector(fd,r.y),a.addScaledVector(pd,r.z),a}static isFrontFacing(e,t,n,i){return ss.subVectors(n,t),Vs.subVectors(e,t),ss.cross(Vs).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ss.subVectors(this.c,this.b),Vs.subVectors(this.a,this.b),ss.cross(Vs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;ya.subVectors(i,n),Ma.subVectors(r,n),cd.subVectors(e,n);let l=ya.dot(cd),c=Ma.dot(cd);if(l<=0&&c<=0)return t.copy(n);ud.subVectors(e,i);let u=ya.dot(ud),d=Ma.dot(ud);if(u>=0&&d<=u)return t.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(ya,a);hd.subVectors(e,r);let f=ya.dot(hd),g=Ma.dot(hd);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ma,o);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return im.subVectors(r,i),o=(d-u)/(d-u+(f-g)),t.copy(i).addScaledVector(im,o);let p=1/(m+_+h);return a=_*p,o=h*p,t.copy(n).addScaledVector(ya,a).addScaledVector(Ma,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ss=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,rs):rs.fromBufferAttribute(r,a),rs.applyMatrix4(e.matrixWorld),this.expandByPoint(rs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ql.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ql.copy(n.boundingBox)),Ql.applyMatrix4(e.matrixWorld),this.union(Ql)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,rs),rs.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ao),ec.subVectors(this.max,Ao),Sa.subVectors(e.a,Ao),ba.subVectors(e.b,Ao),Ea.subVectors(e.c,Ao),!md(R_,Sa,ba,Ea,ec)))return!1;or.subVectors(ba,Sa),lr.subVectors(Ea,ba),Dr.subVectors(Sa,Ea);let t=[0,-or.z,or.y,0,-lr.z,lr.y,0,-Dr.z,Dr.y,or.z,0,-or.x,lr.z,0,-lr.x,Dr.z,0,-Dr.x,-or.y,or.x,0,-lr.y,lr.x,0,-Dr.y,Dr.x,0];return md(t,Sa,ba,Ea,ec)?(tc.crossVectors(or,lr),t=[tc.x,tc.y,tc.z],md(t,Sa,ba,Ea,ec)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xs=[new k,new k,new k,new k,new k,new k,new k,new k],rs=new k,Ql=new Ss,Sa=new k,ba=new k,Ea=new k,or=new k,lr=new k,Dr=new k,Ao=new k,ec=new k,tc=new k,Nr=new k,R_=[1,0,0,0,1,0,0,0,1];function md(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Nr.fromArray(s,r);let o=i.x*Math.abs(Nr.x)+i.y*Math.abs(Nr.y)+i.z*Math.abs(Nr.z),l=e.dot(Nr),c=t.dot(Nr),u=n.dot(Nr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Dn=new k,nc=new we,C_=0,Hn=class extends ys{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:C_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lf,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=e!==void 0?nh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nc.fromBufferAttribute(this,t),nc.applyMatrix3(e),this.setXY(t,nc.x,nc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix3(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):df(e,this.array)}};var Ga=class extends Hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Va=class extends Hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var At=class extends Hn{constructor(e,t,n){super(new Float32Array(e),t,n)}},P_=new Ss,Ro=new k,gd=new k,bs=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):P_.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ro.subVectors(e,this.center);let t=Ro.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ro,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ro.copy(e.center).add(gd)),this.expandByPoint(Ro.copy(e.center).sub(gd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},I_=0,Hi=new zt,_d=new Nn,Ta=new k,Ti=new Ss,Co=new Ss,ms=new k,ic=new k,sc=new k,sn=class s extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:I_++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(e_(e)?Va:Ga)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hi.makeRotationFromQuaternion(e),this.applyMatrix4(Hi),this}rotateX(e){return Hi.makeRotationX(e),this.applyMatrix4(Hi),this}rotateY(e){return Hi.makeRotationY(e),this.applyMatrix4(Hi),this}rotateZ(e){return Hi.makeRotationZ(e),this.applyMatrix4(Hi),this}translate(e,t,n){return Hi.makeTranslation(e,t,n),this.applyMatrix4(Hi),this}scale(e,t,n){return Hi.makeScale(e,t,n),this.applyMatrix4(Hi),this}lookAt(e){return _d.lookAt(e),_d.updateMatrix(),this.applyMatrix4(_d.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ta).negate(),this.translate(Ta.x,Ta.y,Ta.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new At(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Ti.setFromBufferAttribute(r),this.morphTargetsRelative?(ic.addVectors(this.boundingBox.min,Ti.min),sc.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(ic),this.boundingBox.expandByPoint(sc)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Ti.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Co.setFromBufferAttribute(o),this.morphTargetsRelative?(ic.addVectors(Ti.min,Co.min),sc.addVectors(Ti.max,Co.max),Ti.expandByPoint(ic),Ti.expandByPoint(sc)):(Ti.expandByPoint(Co.min),Ti.expandByPoint(Co.max))}Ti.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)ms.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(ms));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ms.fromBufferAttribute(o,c),l&&(Ta.fromBufferAttribute(e,c),ms.add(Ta)),i=Math.max(i,n.distanceToSquared(ms))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Hn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new k,l[R]=new k;let u=new k,d=new k,h=new k,f=new we,g=new we,_=new we,m=new k,p=new k;function M(R,C,L){c[R]=c[C]=c[L]=1,u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,C),h.fromBufferAttribute(n,L),f.fromBufferAttribute(r,R),g.fromBufferAttribute(r,C),_.fromBufferAttribute(r,L),d.sub(u),h.sub(u),g.sub(f),_.sub(f);let V=1/(g.x*_.y-_.x*g.y);isFinite(V)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(h,-g.y).multiplyScalar(V),p.copy(h).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(V),o[R].add(m),o[C].add(m),o[L].add(m),l[R].add(p),l[C].add(p),l[L].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,C=S.length;R<C;++R){let L=S[R],V=L.start,D=L.count;for(let U=V,q=Math.min(e.count,V+D);U<q;U+=3)M(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let v=new k,E=new k,T=new k,x=new k;function b(R){T.fromBufferAttribute(i,R),x.copy(T);let C=o[R];v.copy(C),v.sub(T.multiplyScalar(T.dot(C))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),E.crossVectors(x,C);let V=E.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,V)}for(let R=0,C=n.count;R<C;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new k,r=new k,a=new k,o=new k,l=new k,c=new k,u=new k,d=new k;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ms.fromBufferAttribute(e,t),ms.normalize(),e.setXYZ(t,ms.x,ms.y,ms.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new Hn(h,u,d)}if(this.index===null)return pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},$o=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lf,this.updateRanges=[],this.version=0,this.uuid=Qs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function sm(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Qs()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var oi=new k,Wa=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?nh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)oi.fromBufferAttribute(this,t),oi.applyMatrix4(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)oi.fromBufferAttribute(this,t),oi.applyNormalMatrix(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)oi.fromBufferAttribute(this,t),oi.transformDirection(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Xo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Hn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):df(e,this.data.array)}},xd=new k,L_=new k,D_=new xt,mi=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=xd.subVectors(n,t).cross(L_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(xd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||D_.getNormalMatrix(e),i=this.coplanarPoint(xd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},N_=0,os=class extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:N_++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=eo,this.side=xr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hd,this.blendDst=Gd,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Fa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=a0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dc,this.stencilZFail=Dc,this.stencilZPass=Dc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){pt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){pt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new yt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new mi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new we().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new we().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Vi=class extends os{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wa,Po=new k,Aa=new k,Ra=new k,Ca=new we,Io=new we,_0=new zt,rc=new k,Lo=new k,ac=new k,rm=new we,vd=new we,am=new we,Wi=class extends Nn{constructor(e=new Vi){if(super(),this.isSprite=!0,this.type="Sprite",wa===void 0){wa=new sn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $o(t,5);wa.setIndex([0,1,2,0,2,3]),wa.setAttribute("position",new Wa(n,3,0,!1)),wa.setAttribute("uv",new Wa(n,2,3,!1))}this.geometry=wa,this.material=e,this.center=new we(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Aa.setFromMatrixScale(this.matrixWorld),_0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ra.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Aa.multiplyScalar(-Ra.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;oc(rc.set(-.5,-.5,0),Ra,a,Aa,i,r),oc(Lo.set(.5,-.5,0),Ra,a,Aa,i,r),oc(ac.set(.5,.5,0),Ra,a,Aa,i,r),rm.set(0,0),vd.set(1,0),am.set(1,1);let o=e.ray.intersectTriangle(rc,Lo,ac,!1,Po);if(o===null&&(oc(Lo.set(-.5,.5,0),Ra,a,Aa,i,r),vd.set(0,1),o=e.ray.intersectTriangle(rc,ac,Lo,!1,Po),o===null))return;let l=e.ray.origin.distanceTo(Po);l<e.near||l>e.far||t.push({distance:l,point:Po.clone(),uv:Ha.getInterpolation(Po,rc,Lo,ac,rm,vd,am,new we),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function oc(s,e,t,n,i,r){Ca.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Io.x=r*Ca.x-i*Ca.y,Io.y=i*Ca.x+r*Ca.y):Io.copy(Ca),s.copy(e),s.x+=Io.x,s.y+=Io.y,s.applyMatrix4(_0)}var qs=new k,yd=new k,lc=new k,cc=new k,Xa=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qs.copy(this.origin).addScaledVector(this.direction,t),qs.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){yd.copy(e).add(t).multiplyScalar(.5),lc.copy(t).sub(e).normalize(),cc.copy(this.origin).sub(yd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(lc),o=cc.dot(this.direction),l=-cc.dot(lc),c=cc.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let _=1/u;d*=_,h*=_,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(yd).addScaledVector(lc,h),f}intersectSphere(e,t){if(e.radius<0)return null;qs.subVectors(e.center,this.origin);let n=qs.dot(this.direction),i=qs.dot(qs)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,qs)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,m=t.z-a.z,p=n.x-a.x,M=n.y-a.y,S=n.z-a.z,v=Math.abs(l),E=Math.abs(c),T=Math.abs(u),x,b,R,C,L,V,D,U,q,ee,X,re;if(v>=E&&v>=T?(R=l,V=d,q=g,re=p,l>=0?(x=c,b=u,C=h,L=f,D=_,U=m,ee=M,X=S):(x=u,b=c,C=f,L=h,D=m,U=_,ee=S,X=M)):E>=T?(R=c,V=h,q=_,re=M,c>=0?(x=u,b=l,C=f,L=d,D=m,U=g,ee=S,X=p):(x=l,b=u,C=d,L=f,D=g,U=m,ee=p,X=S)):(R=u,V=f,q=m,re=S,u>=0?(x=l,b=c,C=d,L=h,D=g,U=_,ee=p,X=M):(x=c,b=l,C=h,L=d,D=_,U=g,ee=M,X=p)),R===0)return null;let N=x/R,W=b/R,$=1/R,Z=C-N*V,Fe=L-W*V,J=D-N*q,me=U-W*q,Ue=ee-N*re,Je=X-W*re,Re=Ue*me-Je*J,Ve=Z*Je-Fe*Ue,Ze=J*Fe-me*Z;if(i){if(Re<0||Ve<0||Ze<0)return null}else if((Re<0||Ve<0||Ze<0)&&(Re>0||Ve>0||Ze>0))return null;let Oe=Re+Ve+Ze;if(Oe===0)return null;let te=$*(Re*V+Ve*q+Ze*re);return(Oe>0?te<0:te>0)?null:this.at(te/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},En=class extends os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $s,this.combine=Vd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},om=new zt,Fr=new Xa,uc=new bs,lm=new k,hc=new k,dc=new k,fc=new k,cm=new k,um=new k,hm=new k,pc=new we,mc=new we,gc=new we,Md=new nn,_c=new nn,dm=new k,xc=new k,it=class extends Nn{constructor(e=new sn,t=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){_c.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(Md.fromBufferAttribute(a[c],t),o?_c.addScaledVector(Md,d):_c.addScaledVector(Md.sub(n),d))}n.add(_c)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(r),Fr.copy(e.ray).recast(e.near),!(uc.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(uc,lm)===null||Fr.origin.distanceToSquared(lm)>(e.far-e.near)**2))&&(om.copy(r).invert(),Fr.copy(e.ray).applyMatrix4(om),!(n.boundingBox!==null&&Fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fr)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,E=S;v<E;v+=3){let T=o.getX(v),x=o.getX(v+1),b=o.getX(v+2);i=vc(this,p,e,n,c,u,d,T,x,b),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=o.getX(m),S=o.getX(m+1),v=o.getX(m+2);i=vc(this,a,e,n,c,u,d,M,S,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,E=S;v<E;v+=3){let T=v,x=v+1,b=v+2;i=vc(this,p,e,n,c,u,d,T,x,b),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=m,S=m+1,v=m+2;i=vc(this,a,e,n,c,u,d,M,S,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function F_(s,e,t,n,i,r,a,o){let l;if(e.side===ui?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===xr,o),l===null)return null;xc.copy(o),xc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(xc);return c<t.near||c>t.far?null:{distance:c,point:xc.clone(),object:s}}function vc(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,hc),s.getVertexAttribute("position",l,dc),s.getVertexAttribute("position",c,fc);let u=F_(s,e,t,n,hc,dc,fc,dm);if(u){let d=new k;Ha.getBarycoord(dm,hc,dc,fc,d),i&&(s.getVertexAttribute("uv",o,pc),s.getVertexAttribute("uv",l,mc),s.getVertexAttribute("uv",c,gc),u.uv=new we().addScaledVector(pc,d.x).addScaledVector(mc,d.y).addScaledVector(gc,d.z)),r&&(s.getVertexAttribute("uv1",o,pc),s.getVertexAttribute("uv1",l,mc),s.getVertexAttribute("uv1",c,gc),u.uv1=new we().addScaledVector(pc,d.x).addScaledVector(mc,d.y).addScaledVector(gc,d.z)),a&&(s.getVertexAttribute("normal",o,cm),s.getVertexAttribute("normal",l,um),s.getVertexAttribute("normal",c,hm),u.normal=new k().addScaledVector(cm,d.x).addScaledVector(um,d.y).addScaledVector(hm,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new k,materialIndex:0};Ha.getNormal(hc,dc,fc,h.normal),u.face=h,u.barycoord=d}return u}var Zo=class extends On{constructor(e=null,t=1,n=1,i,r,a,o,l,c=xn,u=xn,d,h){super(null,a,o,l,c,u,i,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Es=class extends Hn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Pa=new zt,fm=new zt,yc=[],pm=new Ss,U_=new zt,Do=new it,No=new bs,hr=class extends it{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Es(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,U_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ss),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pa),pm.copy(e.boundingBox).applyMatrix4(Pa),this.boundingBox.union(pm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pa),No.copy(e.boundingSphere).applyMatrix4(Pa),this.boundingSphere.union(No)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Do.geometry=this.geometry,Do.material=this.material,Do.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),No.copy(this.boundingSphere),No.applyMatrix4(n),e.ray.intersectsSphere(No)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Pa),fm.multiplyMatrices(n,Pa),Do.matrixWorld=fm,Do.raycast(e,yc);for(let a=0,o=yc.length;a<o;a++){let l=yc[a];l.instanceId=r,l.object=this,t.push(l)}yc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zo(new Float32Array(i*this.count),i,this.count,Mu,hi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ur=new bs,O_=new we(.5,.5),Mc=new k,dr=class{constructor(e=new mi,t=new mi,n=new mi,i=new mi,r=new mi,a=new mi){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gi,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],M=r[12],S=r[13],v=r[14],E=r[15];if(i[0].setComponents(c-a,f-u,p-g,E-M).normalize(),i[1].setComponents(c+a,f+u,p+g,E+M).normalize(),i[2].setComponents(c+o,f+d,p+_,E+S).normalize(),i[3].setComponents(c-o,f-d,p-_,E-S).normalize(),n)i[4].setComponents(l,h,m,v).normalize(),i[5].setComponents(c-l,f-h,p-m,E-v).normalize();else if(i[4].setComponents(c-l,f-h,p-m,E-v).normalize(),t===Gi)i[5].setComponents(c+l,f+h,p+m,E+v).normalize();else if(t===Ua)i[5].setComponents(l,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ur)}intersectsSprite(e){Ur.center.set(0,0,0);let t=O_.distanceTo(e.center);return Ur.radius=.7071067811865476+t,Ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ur)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Mc.x=i.normal.x>0?e.max.x:e.min.x,Mc.y=i.normal.y>0?e.max.y:e.min.y,Mc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Mc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mm=new zt,Yc=class s{constructor(){this.coordinateSystem=Gi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];mm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new dr),n[i].setFromProjectionMatrix(mm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new dr),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var qa=class extends os{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$c=new k,Zc=new k,gm=new zt,Fo=new Xa,Sc=new bs,Sd=new k,_m=new k,Jo=class extends Nn{constructor(e=new sn,t=new qa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)$c.fromBufferAttribute(t,i-1),Zc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=$c.distanceTo(Zc);e.setAttribute("lineDistance",new At(n,1))}else pt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sc.copy(n.boundingSphere),Sc.applyMatrix4(i),Sc.radius+=r,e.ray.intersectsSphere(Sc)===!1)return;gm.copy(i).invert(),Fo.copy(e.ray).applyMatrix4(gm);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=c){let p=u.getX(_),M=u.getX(_+1),S=bc(this,e,Fo,l,p,M,_);S&&t.push(S)}if(this.isLineLoop){let _=u.getX(g-1),m=u.getX(f),p=bc(this,e,Fo,l,_,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=c){let p=bc(this,e,Fo,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=bc(this,e,Fo,l,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bc(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if($c.fromBufferAttribute(o,i),Zc.fromBufferAttribute(o,r),t.distanceSqToSegment($c,Zc,Sd,_m)>n)return;Sd.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Sd);if(!(c<e.near||c>e.far))return{distance:c,point:_m.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var fr=class extends os{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xm=new zt,Id=new Xa,Ec=new bs,Tc=new k,Or=class extends Nn{constructor(e=new sn,t=new fr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ec.copy(n.boundingSphere),Ec.applyMatrix4(i),Ec.radius+=r,e.ray.intersectsSphere(Ec)===!1)return;xm.copy(i).invert(),Id.copy(e.ray).applyMatrix4(xm);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,_=f;g<_;g++){let m=c.getX(g);Tc.fromBufferAttribute(d,m),vm(Tc,m,l,i,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,_=f;g<_;g++)Tc.fromBufferAttribute(d,g),vm(Tc,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vm(s,e,t,n,i,r,a){let o=Id.distanceSqToPoint(s);if(o<t){let l=new k;Id.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ko=class extends On{constructor(e=[],t=Ks,n,i,r,a,o,l,c,u){super(e,t,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xi=class extends On{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zs=class extends On{constructor(e,t,n=ls,i,r,a,o=xn,l=xn,c,u=vs,d=1){if(u!==vs&&u!==Cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new za(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},jo=class extends Zs{constructor(e,t=ls,n=Ks,i,r,a=xn,o=xn,l,c=vs){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qo=class extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ai=class s extends sn{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(d,2));function g(_,m,p,M,S,v,E,T,x,b,R){let C=v/x,L=E/b,V=v/2,D=E/2,U=T/2,q=x+1,ee=b+1,X=0,re=0,N=new k;for(let W=0;W<ee;W++){let $=W*L-D;for(let Z=0;Z<q;Z++){let Fe=Z*C-V;N[_]=Fe*M,N[m]=$*S,N[p]=U,c.push(N.x,N.y,N.z),N[_]=0,N[m]=0,N[p]=T>0?1:-1,u.push(N.x,N.y,N.z),d.push(Z/x),d.push(1-W/b),X+=1}}for(let W=0;W<b;W++)for(let $=0;$<x;$++){let Z=h+$+q*W,Fe=h+$+q*(W+1),J=h+($+1)+q*(W+1),me=h+($+1)+q*W;l.push(Z,Fe,me),l.push(Fe,J,me),re+=6}o.addGroup(f,re,R),f+=re,h+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var el=class s extends sn{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new k,u=new we;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new At(a,3)),this.setAttribute("normal",new At(o,3)),this.setAttribute("uv",new At(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ci=class s extends sn{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,_=[],m=n/2,p=0;M(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new At(d,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(f,2));function M(){let v=new k,E=new k,T=0,x=(t-e)/n;for(let b=0;b<=r;b++){let R=[],C=b/r,L=C*(t-e)+e;for(let V=0;V<=i;V++){let D=V/i,U=D*l+o,q=Math.sin(U),ee=Math.cos(U);E.x=L*q,E.y=-C*n+m,E.z=L*ee,d.push(E.x,E.y,E.z),v.set(q,x,ee).normalize(),h.push(v.x,v.y,v.z),f.push(D,1-C),R.push(g++)}_.push(R)}for(let b=0;b<i;b++)for(let R=0;R<r;R++){let C=_[R][b],L=_[R+1][b],V=_[R+1][b+1],D=_[R][b+1];(e>0||R!==0)&&(u.push(C,L,D),T+=3),(t>0||R!==r-1)&&(u.push(L,V,D),T+=3)}c.addGroup(p,T,0),p+=T}function S(v){let E=g,T=new we,x=new k,b=0,R=v===!0?e:t,C=v===!0?1:-1;for(let V=1;V<=i;V++)d.push(0,m*C,0),h.push(0,C,0),f.push(.5,.5),g++;let L=g;for(let V=0;V<=i;V++){let U=V/i*l+o,q=Math.cos(U),ee=Math.sin(U);x.x=R*ee,x.y=m*C,x.z=R*q,d.push(x.x,x.y,x.z),h.push(0,C,0),T.x=q*.5+.5,T.y=ee*.5*C+.5,f.push(T.x,T.y),g++}for(let V=0;V<i;V++){let D=E+V,U=L+V;v===!0?u.push(U,U+1,D):u.push(U+1,U,D),b+=3}c.addGroup(p,b,v===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let u=n[i],h=n[i+1]-u,f=(a-u)/h;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new we:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,i=[],r=[],a=[],o=new k,l=new zt;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(wt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(wt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ya=class extends Ri{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new we){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jc=class extends Ya{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ff(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,i(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var ym=new k,Mm=new k,bd=new ff,Ed=new ff,Td=new ff,Ts=class extends Ri{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new k){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%r]:(Mm.subVectors(i[0],i[1]).add(i[0]),c=Mm);let d=i[o%r],h=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(ym.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=ym),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),bd.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,_,m),Ed.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,_,m),Td.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(bd.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Ed.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Td.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(bd.calc(l),Ed.calc(l),Td.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new k().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sm(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function B_(s,e){let t=1-s;return t*t*e}function z_(s,e){return 2*(1-s)*s*e}function k_(s,e){return s*s*e}function zo(s,e,t,n){return B_(s,e)+z_(s,t)+k_(s,n)}function H_(s,e){let t=1-s;return t*t*t*e}function G_(s,e){let t=1-s;return 3*t*t*s*e}function V_(s,e){return 3*(1-s)*s*s*e}function W_(s,e){return s*s*s*e}function ko(s,e,t,n,i){return H_(s,e)+G_(s,t)+V_(s,n)+W_(s,i)}var tl=class extends Ri{constructor(e=new we,t=new we,n=new we,i=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new we){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ko(e,i.x,r.x,a.x,o.x),ko(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kc=class extends Ri{constructor(e=new k,t=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new k){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ko(e,i.x,r.x,a.x,o.x),ko(e,i.y,r.y,a.y,o.y),ko(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nl=class extends Ri{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pr=class extends Ri{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},il=class extends Ri{constructor(e=new we,t=new we,n=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new we){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(zo(e,i.x,r.x,a.x),zo(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Js=class extends Ri{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(zo(e,i.x,r.x,a.x),zo(e,i.y,r.y,a.y),zo(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sl=class extends Ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Sm(o,l.x,c.x,u.x,d.x),Sm(o,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new we().fromArray(i))}return this}},jc=Object.freeze({__proto__:null,ArcCurve:Jc,CatmullRomCurve3:Ts,CubicBezierCurve:tl,CubicBezierCurve3:Kc,EllipseCurve:Ya,LineCurve:nl,LineCurve3:pr,QuadraticBezierCurve:il,QuadraticBezierCurve3:Js,SplineCurve:sl}),Br=class extends Ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new jc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},zr=class extends Br{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new nl(this.currentPoint.clone(),new we(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new il(this.currentPoint.clone(),new we(e,t),new we(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new tl(this.currentPoint.clone(),new we(e,t),new we(n,i),new we(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new sl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new Ya(e,t,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ws=class extends zr{constructor(e){super(e),this.uuid=Qs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new zr().fromJSON(i))}return this}};function X_(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=x0(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=J_(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let u=o,d=l;for(let h=t;h<i;h+=t){let f=s[h],g=s[h+1];f<o&&(o=f),g<l&&(l=g),f>u&&(u=f),g>d&&(d=g)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return rl(r,a,t,o,l,c,0),a}function x0(s,e,t,n,i){let r;if(i===ox(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=bm(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=bm(a/n|0,s[a],s[a+1],r);return r&&$a(r,r.next)&&(ol(r),r=r.next),r}function kr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&($a(t,t.next)||_n(t.prev,t,t.next)===0)){if(ol(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function rl(s,e,t,n,i,r,a){if(!s)return;!a&&r&&tx(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Y_(s,n,i,r):q_(s)){e.push(l.i,s.i,c.i),ol(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=$_(kr(s),e),rl(s,e,t,n,i,r,2)):a===2&&Z_(s,e,t,n,i,r):rl(kr(s),e,t,n,i,r,1);break}}}function q_(s){let e=s.prev,t=s,n=s.next;if(_n(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(i,r,a),d=Math.min(o,l,c),h=Math.max(i,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&Uo(i,o,r,l,a,c,g.x,g.y)&&_n(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Y_(s,e,t,n){let i=s.prev,r=s,a=s.next;if(_n(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,u=i.y,d=r.y,h=a.y,f=Math.min(o,l,c),g=Math.min(u,d,h),_=Math.max(o,l,c),m=Math.max(u,d,h),p=Ld(f,g,e,t,n),M=Ld(_,m,e,t,n),S=s.prevZ,v=s.nextZ;for(;S&&S.z>=p&&v&&v.z<=M;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==i&&S!==a&&Uo(o,u,l,d,c,h,S.x,S.y)&&_n(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&Uo(o,u,l,d,c,h,v.x,v.y)&&_n(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=p;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==i&&S!==a&&Uo(o,u,l,d,c,h,S.x,S.y)&&_n(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&Uo(o,u,l,d,c,h,v.x,v.y)&&_n(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function $_(s,e){let t=s;do{let n=t.prev,i=t.next.next;!$a(n,i)&&y0(n,t,t.next,i)&&al(n,i)&&al(i,n)&&(e.push(n.i,t.i,i.i),ol(t),ol(t.next),t=s=i),t=t.next}while(t!==s);return kr(t)}function Z_(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sx(a,o)){let l=M0(a,o);a=kr(a,a.next),l=kr(l,l.next),rl(a,e,t,n,i,r,0),rl(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function J_(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=x0(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(ix(c))}i.sort(K_);for(let r=0;r<i.length;r++)t=j_(i[r],t);return t}function K_(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function j_(s,e){let t=Q_(s,e);if(!t)return e;let n=M0(t,s);return kr(n,n.next),kr(t,t.next)}function Q_(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if($a(s,t))return t;do{if($a(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&v0(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let d=Math.abs(i-t.y)/(n-t.x);al(t,s)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&ex(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function ex(s,e){return _n(s.prev,s,e.prev)<0&&_n(e.next,s,s.next)<0}function tx(s,e,t,n){let i=s;do i.z===0&&(i.z=Ld(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,nx(i)}function nx(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function Ld(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function ix(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function v0(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Uo(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&v0(s,e,t,n,i,r,a,o)}function sx(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!rx(s,e)&&(al(s,e)&&al(e,s)&&ax(s,e)&&(_n(s.prev,s,e.prev)||_n(s,e.prev,e))||$a(s,e)&&_n(s.prev,s,s.next)>0&&_n(e.prev,e,e.next)>0)}function _n(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function $a(s,e){return s.x===e.x&&s.y===e.y}function y0(s,e,t,n){let i=Ac(_n(s,e,t)),r=Ac(_n(s,e,n)),a=Ac(_n(t,n,s)),o=Ac(_n(t,n,e));return!!(i!==r&&a!==o||i===0&&wc(s,t,e)||r===0&&wc(s,n,e)||a===0&&wc(t,s,n)||o===0&&wc(t,e,n))}function wc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ac(s){return s>0?1:s<0?-1:0}function rx(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&y0(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function al(s,e){return _n(s.prev,s,s.next)<0?_n(s,e,s.next)>=0&&_n(s,s.prev,e)>=0:_n(s,e,s.prev)<0||_n(s,s.next,e)<0}function ax(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function M0(s,e){let t=Dd(s.i,s.x,s.y),n=Dd(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function bm(s,e,t,n){let i=Dd(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ol(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Dd(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ox(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Nd=class{static triangulate(e,t,n=2){return X_(e,t,n)}},as=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Em(e),Tm(n,e);let a=e.length;t.forEach(Em);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Tm(n,t[l]);let o=Nd.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Em(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Tm(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Za=class s extends sn{constructor(e=new ws([new we(.5,.5),new we(-.5,.5),new we(-.5,-.5),new we(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new At(i,3)),this.setAttribute("uv",new At(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:lx,S,v=!1,E,T,x,b;if(p){S=p.getSpacedPoints(u),v=!0,h=!1;let z=p.isCatmullRomCurve3?p.closed:!1;E=p.computeFrenetFrames(u,z),T=new k,x=new k,b=new k}h||(m=0,f=0,g=0,_=0);let R=o.extractPoints(c),C=R.shape,L=R.holes;!as.isClockWise(C)&&(C=C.reverse());for(let z=0,ie=L.length;z<ie;z++){let j=L[z];as.isClockWise(j)&&(L[z]=j.reverse())}function D(z){let j=10000000000000001e-36,ve=z[0];for(let ye=1;ye<=z.length;ye++){let Ge=ye%z.length,We=z[Ge],qe=We.x-ve.x,ct=We.y-ve.y,ft=qe*qe+ct*ct,G=Math.max(Math.abs(We.x),Math.abs(We.y),Math.abs(ve.x),Math.abs(ve.y)),Tt=j*G*G;if(ft<=Tt){z.splice(Ge,1),ye--;continue}ve=We}}D(C),L.forEach(D);let U=L.length,q=C;for(let z=0;z<U;z++){let ie=L[z];C=C.concat(ie)}function ee(z,ie,j){return ie||mt("ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(ie,j)}let X=C.length;function re(z,ie,j){let ve,ye,Ge,We=z.x-ie.x,qe=z.y-ie.y,ct=j.x-z.x,ft=j.y-z.y,G=We*We+qe*qe,Tt=We*ft-qe*ct;if(Math.abs(Tt)>Number.EPSILON){let Be=Math.sqrt(G),vt=Math.sqrt(ct*ct+ft*ft),Ee=ie.x-qe/Be,Vt=ie.y+We/Be,ot=j.x-ft/vt,Ke=j.y+ct/vt,P=((ot-Ee)*ft-(Ke-Vt)*ct)/(We*ft-qe*ct);ve=Ee+We*P-z.x,ye=Vt+qe*P-z.y;let w=ve*ve+ye*ye;if(w<=2)return new we(ve,ye);Ge=Math.sqrt(w/2)}else{let Be=!1;We>Number.EPSILON?ct>Number.EPSILON&&(Be=!0):We<-Number.EPSILON?ct<-Number.EPSILON&&(Be=!0):Math.sign(qe)===Math.sign(ft)&&(Be=!0),Be?(ve=-qe,ye=We,Ge=Math.sqrt(G)):(ve=We,ye=qe,Ge=Math.sqrt(G/2))}return new we(ve/Ge,ye/Ge)}let N=[];for(let z=0,ie=q.length,j=ie-1,ve=z+1;z<ie;z++,j++,ve++)j===ie&&(j=0),ve===ie&&(ve=0),N[z]=re(q[z],q[j],q[ve]);let W=[],$,Z=N.concat();for(let z=0,ie=U;z<ie;z++){let j=L[z];$=[];for(let ve=0,ye=j.length,Ge=ye-1,We=ve+1;ve<ye;ve++,Ge++,We++)Ge===ye&&(Ge=0),We===ye&&(We=0),$[ve]=re(j[ve],j[Ge],j[We]);W.push($),Z=Z.concat($)}let Fe;if(m===0)Fe=as.triangulateShape(q,L);else{let z=[],ie=[];for(let j=0;j<m;j++){let ve=j/m,ye=f*Math.cos(ve*Math.PI/2),Ge=g*Math.sin(ve*Math.PI/2)+_;for(let We=0,qe=q.length;We<qe;We++){let ct=ee(q[We],N[We],Ge);Ve(ct.x,ct.y,-ye),ve===0&&z.push(ct)}for(let We=0,qe=U;We<qe;We++){let ct=L[We];$=W[We];let ft=[];for(let G=0,Tt=ct.length;G<Tt;G++){let Be=ee(ct[G],$[G],Ge);Ve(Be.x,Be.y,-ye),ve===0&&ft.push(Be)}ve===0&&ie.push(ft)}}Fe=as.triangulateShape(z,ie)}let J=Fe.length,me=g+_;for(let z=0;z<X;z++){let ie=h?ee(C[z],Z[z],me):C[z];v?(x.copy(E.normals[0]).multiplyScalar(ie.x),T.copy(E.binormals[0]).multiplyScalar(ie.y),b.copy(S[0]).add(x).add(T),Ve(b.x,b.y,b.z)):Ve(ie.x,ie.y,0)}for(let z=1;z<=u;z++)for(let ie=0;ie<X;ie++){let j=h?ee(C[ie],Z[ie],me):C[ie];v?(x.copy(E.normals[z]).multiplyScalar(j.x),T.copy(E.binormals[z]).multiplyScalar(j.y),b.copy(S[z]).add(x).add(T),Ve(b.x,b.y,b.z)):Ve(j.x,j.y,d/u*z)}for(let z=m-1;z>=0;z--){let ie=z/m,j=f*Math.cos(ie*Math.PI/2),ve=g*Math.sin(ie*Math.PI/2)+_;for(let ye=0,Ge=q.length;ye<Ge;ye++){let We=ee(q[ye],N[ye],ve);Ve(We.x,We.y,d+j)}for(let ye=0,Ge=L.length;ye<Ge;ye++){let We=L[ye];$=W[ye];for(let qe=0,ct=We.length;qe<ct;qe++){let ft=ee(We[qe],$[qe],ve);v?Ve(ft.x,ft.y+S[u-1].y,S[u-1].x+j):Ve(ft.x,ft.y,d+j)}}}Ue(),Je();function Ue(){let z=i.length/3;if(h){let ie=0,j=X*ie;for(let ve=0;ve<J;ve++){let ye=Fe[ve];Ze(ye[2]+j,ye[1]+j,ye[0]+j)}ie=u+m*2,j=X*ie;for(let ve=0;ve<J;ve++){let ye=Fe[ve];Ze(ye[0]+j,ye[1]+j,ye[2]+j)}}else{for(let ie=0;ie<J;ie++){let j=Fe[ie];Ze(j[2],j[1],j[0])}for(let ie=0;ie<J;ie++){let j=Fe[ie];Ze(j[0]+X*u,j[1]+X*u,j[2]+X*u)}}n.addGroup(z,i.length/3-z,0)}function Je(){let z=i.length/3,ie=0;Re(q,ie),ie+=q.length;for(let j=0,ve=L.length;j<ve;j++){let ye=L[j];Re(ye,ie),ie+=ye.length}n.addGroup(z,i.length/3-z,1)}function Re(z,ie){let j=z.length;for(;--j>=0;){let ve=j,ye=j-1;ye<0&&(ye=z.length-1);for(let Ge=0,We=u+m*2;Ge<We;Ge++){let qe=X*Ge,ct=X*(Ge+1),ft=ie+ve+qe,G=ie+ye+qe,Tt=ie+ye+ct,Be=ie+ve+ct;Oe(ft,G,Tt,Be)}}}function Ve(z,ie,j){l.push(z),l.push(ie),l.push(j)}function Ze(z,ie,j){te(z),te(ie),te(j);let ve=i.length/3,ye=M.generateTopUV(n,i,ve-3,ve-2,ve-1);K(ye[0]),K(ye[1]),K(ye[2])}function Oe(z,ie,j,ve){te(z),te(ie),te(ve),te(ie),te(j),te(ve);let ye=i.length/3,Ge=M.generateSideWallUV(n,i,ye-6,ye-3,ye-2,ye-1);K(Ge[0]),K(Ge[1]),K(Ge[3]),K(Ge[1]),K(Ge[2]),K(Ge[3])}function te(z){i.push(l[z*3+0]),i.push(l[z*3+1]),i.push(l[z*3+2])}function K(z){r.push(z.x),r.push(z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return cx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new jc[i.type]().fromJSON(i)),new s(n,e.options)}},lx={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new we(r,a),new we(o,l),new we(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[i*3],f=e[i*3+1],g=e[i*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new we(a,1-l),new we(c,1-d),new we(h,1-g),new we(_,1-p)]:[new we(o,1-l),new we(u,1-d),new we(f,1-g),new we(m,1-p)]}};function cx(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ll=class s extends sn{constructor(e=[new we(0,-.5),new we(.5,0),new we(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=wt(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,d=new k,h=new we,f=new k,g=new k,_=new k,m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let M=0;M<=t;M++){let S=n+M*u*i,v=Math.sin(S),E=Math.cos(S);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*v,d.y=e[T].y,d.z=e[T].x*E,a.push(d.x,d.y,d.z),h.x=M/t,h.y=T/(e.length-1),o.push(h.x,h.y);let x=l[3*T+0]*v,b=l[3*T+1],R=l[3*T+0]*E;c.push(x,b,R)}}for(let M=0;M<t;M++)for(let S=0;S<e.length-1;S++){let v=S+M*e.length,E=v,T=v+e.length,x=v+e.length+1,b=v+1;r.push(E,T,b),r.push(x,b,T)}this.setIndex(r),this.setAttribute("position",new At(a,3)),this.setAttribute("uv",new At(o,2)),this.setAttribute("normal",new At(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var pn=class s extends sn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,d=e/o,h=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let M=p*h-a;for(let S=0;S<c;S++){let v=S*d-r;g.push(v,-M,0),_.push(0,0,1),m.push(S/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let S=M+c*p,v=M+c*(p+1),E=M+1+c*(p+1),T=M+1+c*p;f.push(S,v,T),f.push(v,E,T)}this.setIndex(f),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(_,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Ja=class s extends sn{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],u=[],d=e,h=(t-e)/i,f=new k,g=new we;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let _=0;_<i;_++){let m=_*(n+1);for(let p=0;p<n;p++){let M=p+m,S=M,v=M+n+1,E=M+n+2,T=M+1;o.push(S,v,T),o.push(v,E,T)}}this.setIndex(o),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(c,3)),this.setAttribute("uv",new At(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Hr=class s extends sn{constructor(e=new ws([new we(0,.5),new we(-.5,-.5),new we(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new At(i,3)),this.setAttribute("normal",new At(r,3)),this.setAttribute("uv",new At(a,2));function c(u){let d=i.length/3,h=u.extractPoints(t),f=h.shape,g=h.holes;as.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let M=g[m];as.isClockWise(M)===!0&&(g[m]=M.reverse())}let _=as.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let M=g[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){let M=f[m];i.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,p=_.length;m<p;m++){let M=_[m],S=M[0]+d,v=M[1]+d,E=M[2]+d;n.push(S,v,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ux(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function ux(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var gi=class s extends sn{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new k,h=new k,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let M=[],S=p/n,v=a+S*o,E=e*Math.cos(v),T=Math.sqrt(e*e-E*E),x=0;p===0&&a===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let R=b/t,C=i+R*r;d.x=-T*Math.cos(C),d.y=E,d.z=T*Math.sin(C),g.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),m.push(R+x,1-S),M.push(c++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let S=u[p][M+1],v=u[p][M],E=u[p+1][M],T=u[p+1][M+1];(p!==0||a>0)&&f.push(S,v,T),(p!==n-1||l<Math.PI)&&f.push(v,E,T)}this.setIndex(f),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(_,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ka=class s extends sn{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],d=[],h=new k,f=new k,g=new k;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let p=0;p<=i;p++){let M=p/i*r;f.x=(e+t*Math.cos(m))*Math.cos(M),f.y=(e+t*Math.cos(m))*Math.sin(M),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(p/i),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=i;m++){let p=(i+1)*_+m-1,M=(i+1)*(_-1)+m-1,S=(i+1)*(_-1)+m,v=(i+1)*_+m;l.push(p,M,v),l.push(M,S,v)}this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var As=class s extends sn{constructor(e=new Js(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,l=new k,c=new we,u=new k,d=[],h=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new At(d,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(f,2));function _(){for(let S=0;S<t;S++)m(S);m(r===!1?t:0),M(),p()}function m(S){u=e.getPointAt(S/t,u);let v=a.normals[S],E=a.binormals[S];for(let T=0;T<=i;T++){let x=T/i*Math.PI*2,b=Math.sin(x),R=-Math.cos(x);l.x=R*v.x+b*E.x,l.y=R*v.y+b*E.y,l.z=R*v.z+b*E.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let S=1;S<=t;S++)for(let v=1;v<=i;v++){let E=(i+1)*(S-1)+(v-1),T=(i+1)*S+(v-1),x=(i+1)*S+v,b=(i+1)*(S-1)+v;g.push(E,T,b),g.push(T,x,b)}}function M(){for(let S=0;S<=t;S++)for(let v=0;v<=i;v++)c.x=S/t,c.y=v/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new jc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function $r(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(wm(i))i.isRenderTargetTexture?(pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(wm(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Qn(s){let e={};for(let t=0;t<s.length;t++){let n=$r(s[t]);for(let i in n)e[i]=n[i]}return e}function wm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function hx(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function pf(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}var S0={clone:$r,merge:Qn},dx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ci=class extends os{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dx,this.fragmentShader=fx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$r(e.uniforms),this.uniformsGroups=hx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new yt().setHex(i.value);break;case"v2":this.uniforms[n].value=new we().fromArray(i.value);break;case"v3":this.uniforms[n].value=new k().fromArray(i.value);break;case"v4":this.uniforms[n].value=new nn().fromArray(i.value);break;case"m3":this.uniforms[n].value=new xt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new zt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qc=class extends Ci{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qi=class extends os{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=th,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $s,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var eu=class extends os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=s0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tu=class extends os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ia(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Rc(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var mr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nu=class extends mr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rd,endingEnd:Rd}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cd:r=e,o=2*t-n;break;case Pd:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cd:a=e,l=2*n-t;break;case Pd:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-h*m+2*h*_-h*g,M=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*g+1,S=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let E=0;E!==o;++E)r[E]=p*a[u+E]+M*a[c+E]+S*a[l+E]+v*a[d+E];return r}},iu=class extends mr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(i-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},su=class extends mr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ru=class extends mr{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(n-t)/(i-t),_=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*g;return r}let h=o*2,f=e-1;for(let g=0;g!==o;++g){let _=a[c+g],m=a[l+g],p=f*h+g*2,M=d[p],S=d[p+1],v=e*h+g*2,E=u[v],T=u[v+1],x=mx(n,t,M,E,i);r[g]=b0(x,_,S,T,m)}return r}};function b0(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function px(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function mx(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=b0(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=px(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Pi=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ia(t,this.TimeBufferType),this.values=Ia(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ia(e.times,Array),values:Ia(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Rc(e.settings)&&(n.settings={inTangents:Ia(e.settings.inTangents,Array),outTangents:Ia(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new su(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new iu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ru(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ho:t=this.InterpolantFactoryMethodDiscrete;break;case Vc:t=this.InterpolantFactoryMethodLinear;break;case Lc:t=this.InterpolantFactoryMethodSmooth;break;case Ad:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return pt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ho;case this.InterpolantFactoryMethodLinear:return Vc;case this.InterpolantFactoryMethodSmooth:return Lc;case this.InterpolantFactoryMethodBezier:return Ad}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Rc(this.settings)&&(Am(this.settings.inTangents,e),Am(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Rc(this.settings)&&(Rm(this.settings.inTangents,e),Rm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(mt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(mt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){mt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){mt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&n_(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){mt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Lc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(i)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let _=t[d+g];if(_!==t[h+g]||_!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Rc(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Am(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Rm(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Pi.prototype.ValueTypeName="";Pi.prototype.TimeBufferType=Float32Array;Pi.prototype.ValueBufferType=Float32Array;Pi.prototype.DefaultInterpolation=Vc;var gr=class extends Pi{constructor(e,t,n){super(e,t,n)}};gr.prototype.ValueTypeName="bool";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=Ho;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var au=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}};au.prototype.ValueTypeName="color";var ou=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}};ou.prototype.ValueTypeName="number";var lu=class extends mr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let u=c+o;c!==u;c+=4)Ms.slerpFlat(r,0,a,c-o,a,c,l);return r}},cl=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new lu(this.times,this.values,this.getValueSize(),e)}};cl.prototype.ValueTypeName="quaternion";cl.prototype.InterpolantFactoryMethodSmooth=void 0;var _r=class extends Pi{constructor(e,t,n){super(e,t,n)}};_r.prototype.ValueTypeName="string";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=Ho;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;var cu=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}};cu.prototype.ValueTypeName="vector";var uu=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},E0=new uu,hu=class{constructor(e){this.manager=e!==void 0?e:E0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hu.DEFAULT_MATERIAL_NAME="__DEFAULT";var du=class extends Nn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var wd=new zt,Cm=new k,Pm=new k,fu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Cm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cm),Pm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){wd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Ua||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(wd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cc=new k,Pc=new Ms,gs=new k,ul=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cc,Pc,gs),gs.x===1&&gs.y===1&&gs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cc,Pc,gs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Cc,Pc,gs),gs.x===1&&gs.y===1&&gs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cc,Pc,gs.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},cr=new k,Im=new we,Lm=new we,qn=class extends ul{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ba*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Oo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ba*2*Math.atan(Math.tan(Oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cr.x,cr.y).multiplyScalar(-e/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cr.x,cr.y).multiplyScalar(-e/cr.z)}getViewSize(e,t){return this.getViewBounds(e,Im,Lm),t.subVectors(Lm,Im)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Oo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var hl=class extends ul{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fd=class extends fu{constructor(){super(new hl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gr=class extends du{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new Fd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var La=-90,Da=1,ja=class extends Nn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new qn(La,Da,e,t);i.layers=this.layers,this.add(i);let r=new qn(La,Da,e,t);r.layers=this.layers,this.add(r);let a=new qn(La,Da,e,t);a.layers=this.layers,this.add(a);let o=new qn(La,Da,e,t);o.layers=this.layers,this.add(o);let l=new qn(La,Da,e,t);l.layers=this.layers,this.add(l);let c=new qn(La,Da,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Gi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},pu=class extends qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var mf="\\[\\]\\.:\\/",gx=new RegExp("["+mf+"]","g"),gf="[^"+mf+"]",_x="[^"+mf.replace("\\.","")+"]",xx=/((?:WC+[\/:])*)/.source.replace("WC",gf),vx=/(WCOD+)?/.source.replace("WCOD",_x),yx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gf),Mx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gf),Sx=new RegExp("^"+xx+vx+yx+Mx+"$"),bx=["material","materials","bones","map"],Ic=["__proto__","constructor","prototype"],Ud=class{constructor(e,t,n){let i=n||cn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},cn=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gx,"")}static parseTrackName(e){let t=Sx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);bx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ic.includes(n)||Ic.includes(t.objectIndex)||Ic.includes(i)||Ic.includes(r)){mt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){mt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){mt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){mt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){mt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){mt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;mt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){mt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cn.Composite=Ud;cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};cn.prototype.GetterByBindingType=[cn.prototype._getValue_direct,cn.prototype._getValue_array,cn.prototype._getValue_arrayElement,cn.prototype._getValue_toArray];cn.prototype.SetterByBindingTypeAndVersioning=[[cn.prototype._setValue_direct,cn.prototype._setValue_direct_setNeedsUpdate,cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_array,cn.prototype._setValue_array_setNeedsUpdate,cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_arrayElement,cn.prototype._setValue_arrayElement_setNeedsUpdate,cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_fromArray,cn.prototype._setValue_fromArray_setNeedsUpdate,cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var L3=new Float32Array(1);var Sf=class Sf{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};Sf.prototype.isMatrix2=!0;var Od=Sf,Dm=new we,mu=class{constructor(e=new we(1/0,1/0),t=new we(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Dm.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dm).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var dl=class{constructor(){this.type="ShapePath",this.color=new yt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new zr,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,a){return this.currentPath.bezierCurveTo(e,t,n,i,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let u=!1,d=c.length;for(let h=0,f=d-1;h<d;f=h++){let g=c[h],_=c[f];g.y>l.y!=_.y>l.y&&l.x<(_.x-g.x)*(l.y-g.y)/(_.y-g.y)+g.x&&(u=!u)}return u}function t(l,c){let u=c.getCenter(new we);if(e(u,l))return u;let d=u.y,h=[],f=l.length;for(let g=0;g<f;g++){let _=l[g],m=l[(g+1)%f];if(_.y>d!=m.y>d){let p=_.x+(d-_.y)*(m.x-_.x)/(m.y-_.y);h.push(p)}}return h.length>1&&(h.sort((g,_)=>g-_),u.x=(h[0]+h[1])/2),u}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(pt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let u=as.area(c);if(u===0)continue;let d=new mu;for(let h=0;h<c.length;h++)d.expandByPoint(c[h]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:t(c,d),absArea:Math.abs(u),winding:u<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],u=0;for(let d=l-1;d>=0;d--){let h=r[d];if(h.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,h.points)){c.container=h.exclude?h.container:h,u=h.winding,c.winding+=u;break}}i(c.winding)===i(u)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new ws;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let u=new zr;u.curves=l.subPath.curves,c.holes.push(u)}return a}};function _f(s,e,t,n){let i=Ex(n);switch(t){case nf:return s*e;case Mu:return s*e/i.components*i.byteLength;case Su:return s*e/i.components*i.byteLength;case yr:return s*e*2/i.components*i.byteLength;case bu:return s*e*2/i.components*i.byteLength;case sf:return s*e*3/i.components*i.byteLength;case us:return s*e*4/i.components*i.byteLength;case Eu:return s*e*4/i.components*i.byteLength;case gl:case _l:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case xl:case vl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case wu:case Ru:return Math.max(s,16)*Math.max(e,8)/4;case Tu:case Au:return Math.max(s,8)*Math.max(e,8)/2;case Cu:case Pu:case Lu:case Du:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Iu:case yl:case Nu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Uu:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ou:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Bu:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case zu:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ku:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Hu:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Gu:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Vu:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Wu:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Xu:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case qu:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Yu:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case $u:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Zu:case Ju:case Ku:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ju:case Qu:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ml:case eh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ex(s){switch(s){case xi:case jd:return{byteLength:1,components:1};case to:case Qd:case cs:return{byteLength:2,components:1};case vu:case yu:return{byteLength:2,components:4};case ls:case xu:case hi:return{byteLength:4,components:1};case ef:case tf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function q0(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Cx(s){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=s.HALF_FLOAT;else if(u instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=s.SHORT;else if(u instanceof Uint32Array)g=s.UNSIGNED_INT;else if(u instanceof Int32Array)g=s.INT;else if(u instanceof Int8Array)g=s.BYTE;else if(u instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(s.bindBuffer(u,l),h.length===0)s.bufferSubData(u,0,d);else{h.sort(i);let f=0;for(let g=1;g<h.length;g++){let _=h[f],m=h[g];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,h[f]=m)}h.length=f+1;for(let g=0,_=h.length;g<_;g++){let m=h[g];s.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Px=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ix=`#ifdef USE_ALPHAHASH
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
#endif`,Lx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ux=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Ox=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,zx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vx=`#ifdef USE_IRIDESCENCE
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
#endif`,Wx=`#ifdef USE_BUMPMAP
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
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Qx=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,ev=`vec3 transformedNormal = objectNormal;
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
#endif`,tv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rv="gl_FragColor = linearToOutputTexel( gl_FragColor );",av=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ov=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,lv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cv=`#ifdef USE_ENVMAP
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
#endif`,uv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_v=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Mv=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Sv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ev=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Av=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Rv=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Cv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Pv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Iv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Lv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Uv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ov=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zv=`#if defined( USE_POINTS_UV )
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
#endif`,kv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,qv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$v=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jv=`#ifdef USE_NORMALMAP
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
#endif`,Qv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ey=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ty=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ny=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sy=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ry=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ay=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,oy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ly=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,dy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,fy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,py=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,my=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gy=`#ifdef USE_SKINNING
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
#endif`,_y=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xy=`#ifdef USE_SKINNING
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
#endif`,vy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,My=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sy=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,by=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ey=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Ry=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Py=`uniform sampler2D t2D;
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
}`,Iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ly=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ny=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fy=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,Uy=`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Oy=`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,By=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ky=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hy=`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gy=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vy=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,Wy=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Xy=`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,qy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Yy=`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,$y=`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Zy=`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,Jy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ky=`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,jy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Qy=`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,eM=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,tM=`#define TOON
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
	#include <morphinstance_vertex>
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
}`,nM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,iM=`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,sM=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,rM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,aM=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,oM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,lM=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,Rt={alphahash_fragment:Px,alphahash_pars_fragment:Ix,alphamap_fragment:Lx,alphamap_pars_fragment:Dx,alphatest_fragment:Nx,alphatest_pars_fragment:Fx,aomap_fragment:Ux,aomap_pars_fragment:Ox,batching_pars_vertex:Bx,batching_vertex:zx,begin_vertex:kx,beginnormal_vertex:Hx,bsdfs:Gx,iridescence_fragment:Vx,bumpmap_pars_fragment:Wx,clipping_planes_fragment:Xx,clipping_planes_pars_fragment:qx,clipping_planes_pars_vertex:Yx,clipping_planes_vertex:$x,color_fragment:Zx,color_pars_fragment:Jx,color_pars_vertex:Kx,color_vertex:jx,common:Qx,defaultnormal_vertex:ev,displacementmap_pars_vertex:tv,displacementmap_vertex:nv,emissivemap_fragment:iv,emissivemap_pars_fragment:sv,colorspace_fragment:rv,colorspace_pars_fragment:av,envmap_fragment:ov,envmap_common_pars_fragment:lv,envmap_pars_fragment:cv,envmap_pars_vertex:uv,envmap_physical_pars_fragment:Mv,envmap_vertex:hv,fog_vertex:dv,fog_pars_vertex:fv,fog_fragment:pv,fog_pars_fragment:mv,gradientmap_pars_fragment:gv,lightmap_pars_fragment:_v,lights_lambert_fragment:xv,lights_lambert_pars_fragment:vv,lights_pars_begin:yv,lights_toon_fragment:Sv,lights_toon_pars_fragment:bv,lights_phong_fragment:Ev,lights_phong_pars_fragment:Tv,lights_physical_fragment:wv,lights_physical_pars_fragment:Av,lights_fragment_begin:Rv,lights_fragment_maps:Cv,lights_fragment_end:Pv,lightprobes_pars_fragment:Iv,logdepthbuf_fragment:Lv,logdepthbuf_pars_fragment:Dv,logdepthbuf_pars_vertex:Nv,logdepthbuf_vertex:Fv,map_fragment:Uv,map_pars_fragment:Ov,map_particle_fragment:Bv,map_particle_pars_fragment:zv,metalnessmap_fragment:kv,metalnessmap_pars_fragment:Hv,morphinstance_vertex:Gv,morphcolor_vertex:Vv,morphnormal_vertex:Wv,morphtarget_pars_vertex:Xv,morphtarget_vertex:qv,normal_fragment_begin:Yv,normal_fragment_maps:$v,normal_pars_fragment:Zv,normal_pars_vertex:Jv,normal_vertex:Kv,normalmap_pars_fragment:jv,clearcoat_normal_fragment_begin:Qv,clearcoat_normal_fragment_maps:ey,clearcoat_pars_fragment:ty,iridescence_pars_fragment:ny,opaque_fragment:iy,packing:sy,premultiplied_alpha_fragment:ry,project_vertex:ay,dithering_fragment:oy,dithering_pars_fragment:ly,roughnessmap_fragment:cy,roughnessmap_pars_fragment:uy,shadowmap_pars_fragment:hy,shadowmap_pars_vertex:dy,shadowmap_vertex:fy,shadowmask_pars_fragment:py,skinbase_vertex:my,skinning_pars_vertex:gy,skinning_vertex:_y,skinnormal_vertex:xy,specularmap_fragment:vy,specularmap_pars_fragment:yy,tonemapping_fragment:My,tonemapping_pars_fragment:Sy,transmission_fragment:by,transmission_pars_fragment:Ey,uv_pars_fragment:Ty,uv_pars_vertex:wy,uv_vertex:Ay,worldpos_vertex:Ry,background_vert:Cy,background_frag:Py,backgroundCube_vert:Iy,backgroundCube_frag:Ly,cube_vert:Dy,cube_frag:Ny,depth_vert:Fy,depth_frag:Uy,distance_vert:Oy,distance_frag:By,equirect_vert:zy,equirect_frag:ky,linedashed_vert:Hy,linedashed_frag:Gy,meshbasic_vert:Vy,meshbasic_frag:Wy,meshlambert_vert:Xy,meshlambert_frag:qy,meshmatcap_vert:Yy,meshmatcap_frag:$y,meshnormal_vert:Zy,meshnormal_frag:Jy,meshphong_vert:Ky,meshphong_frag:jy,meshphysical_vert:Qy,meshphysical_frag:eM,meshtoon_vert:tM,meshtoon_frag:nM,points_vert:iM,points_frag:sM,shadow_vert:rM,shadow_frag:aM,sprite_vert:oM,sprite_frag:lM},Tl=class extends wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ko(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ai(5,5,5),r=new Ci({name:"CubemapFromEquirect",uniforms:$r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ui,blending:Vr});r.uniforms.tEquirect.value=t;let a=new it(i,r),o=t.minFilter;return t.minFilter===qr&&(t.minFilter=li),new ja(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},rh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ja(1,10,null),this._boxMesh=new it(new Ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ks||e.mapping===vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=w0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=T0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=w0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=T0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ah(s,e,t){return new Tl(s,{minFilter:qr,generateMipmaps:e,type:cs,colorSpace:Go,depthBuffer:t})}function ro(s,e,t){return new Ci({name:s,uniforms:e,vertexShader:Rt.cube_vert,fragmentShader:t,side:ui,blending:Vr,depthTest:!1,depthWrite:!1})}function T0(s){return ro(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function w0(s){return ro(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cM=256,A0=256,uM=512,Tf=class{constructor(e){this._cubeMapGenerator=new rh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Sl(6/r),16),cM),o=Math.min(2*a,A0),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ah(a,!1,!1),n.texture.minFilter=li);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hM());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Ks||e.mapping===vr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Sl(i),A0),uM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ah(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function hM(){return ro("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var $e={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},Is={basic:{uniforms:Qn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:Rt.meshbasic_vert,fragmentShader:Rt.meshbasic_frag},lambert:{uniforms:Qn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new yt(0)},envMapIntensity:{value:1}}]),vertexShader:Rt.meshlambert_vert,fragmentShader:Rt.meshlambert_frag},phong:{uniforms:Qn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphong_vert,fragmentShader:Rt.meshphong_frag},standard:{uniforms:Qn([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag},toon:{uniforms:Qn([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new yt(0)}}]),vertexShader:Rt.meshtoon_vert,fragmentShader:Rt.meshtoon_frag},matcap:{uniforms:Qn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:Rt.meshmatcap_vert,fragmentShader:Rt.meshmatcap_frag},points:{uniforms:Qn([$e.points,$e.fog]),vertexShader:Rt.points_vert,fragmentShader:Rt.points_frag},dashed:{uniforms:Qn([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rt.linedashed_vert,fragmentShader:Rt.linedashed_frag},depth:{uniforms:Qn([$e.common,$e.displacementmap]),vertexShader:Rt.depth_vert,fragmentShader:Rt.depth_frag},normal:{uniforms:Qn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:Rt.meshnormal_vert,fragmentShader:Rt.meshnormal_frag},sprite:{uniforms:Qn([$e.sprite,$e.fog]),vertexShader:Rt.sprite_vert,fragmentShader:Rt.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rt.background_vert,fragmentShader:Rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:Rt.backgroundCube_vert,fragmentShader:Rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rt.cube_vert,fragmentShader:Rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rt.equirect_vert,fragmentShader:Rt.equirect_frag},distance:{uniforms:Qn([$e.common,$e.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rt.distance_vert,fragmentShader:Rt.distance_frag},shadow:{uniforms:Qn([$e.lights,$e.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:Rt.shadow_vert,fragmentShader:Rt.shadow_frag}};Is.physical={uniforms:Qn([Is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag};var ih={r:0,b:0,g:0},dM=new zt,Y0=new xt;Y0.set(-1,0,0,0,1,0,0,0,1);function fM(s,e,t,n,i,r){let a=new yt(0),o=i===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,g=null;function _(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let x=T.mapping;(x===Ks||x===vr||x===pl||x===ml)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(E):T=e.get(T)}return T}function m(E){let T=E.background,x=f.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(E,x));let b=E.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==b){let R=T.image;if(!(R&&(T.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new Tf(s)),x.renderTarget=g.fromTexture(T,b,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function p(E){let T=!1,x=_(E);x===null?S(a,o):x&&x.isColor&&(S(x,1),T=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(E,T){let x=_(T);x&&x.isCubeTexture?(c===void 0&&(c=new it(new Ai(1,1,1),new Ci({name:"BackgroundCubeMaterial",uniforms:$r(Is.backgroundCube.uniforms),vertexShader:Is.backgroundCube.vertexShader,fragmentShader:Is.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dM.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Y0),c.material.toneMapped=It.getTransfer(x.colorSpace)!==Xt,(u!==x||d!==x.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new it(new pn(2,2),new Ci({name:"BackgroundMaterial",uniforms:$r(Is.background.uniforms),vertexShader:Is.background.vertexShader,fragmentShader:Is.background.fragmentShader,side:xr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=It.getTransfer(x.colorSpace)!==Xt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function S(E,T){E.getRGB(ih,pf(s)),t.buffers.color.setClear(ih.r,ih.g,ih.b,T,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,T=1){a.set(E),o=T,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,S(a,o)},render:p,addToRenderList:M,dispose:v}}function pM(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,a=!1;function o(L,V,D,U,q){let ee=!1,X=d(L,U,D,V);r!==X&&(r=X,c(r.object)),ee=f(L,U,D,q),ee&&g(L,U,D,q),q!==null&&e.update(q,s.ELEMENT_ARRAY_BUFFER),(ee||a)&&(a=!1,v(L,V,D,U),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function u(L){return s.deleteVertexArray(L)}function d(L,V,D,U){let q=U.wireframe===!0,ee=n[V.id];ee===void 0&&(ee={},n[V.id]=ee);let X=L.isInstancedMesh===!0?L.id:0,re=ee[X];re===void 0&&(re={},ee[X]=re);let N=re[D.id];N===void 0&&(N={},re[D.id]=N);let W=N[q];return W===void 0&&(W=h(l()),N[q]=W),W}function h(L){let V=[],D=[],U=[];for(let q=0;q<t;q++)V[q]=0,D[q]=0,U[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:D,attributeDivisors:U,object:L,attributes:{},index:null}}function f(L,V,D,U){let q=r.attributes,ee=V.attributes,X=0,re=D.getAttributes();for(let N in re)if(re[N].location>=0){let $=q[N],Z=ee[N];if(Z===void 0&&(N==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),N==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),$===void 0||$.attribute!==Z||Z&&$.data!==Z.data)return!0;X++}return r.attributesNum!==X||r.index!==U}function g(L,V,D,U){let q={},ee=V.attributes,X=0,re=D.getAttributes();for(let N in re)if(re[N].location>=0){let $=ee[N];$===void 0&&(N==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),N==="instanceColor"&&L.instanceColor&&($=L.instanceColor));let Z={};Z.attribute=$,$&&$.data&&(Z.data=$.data),q[N]=Z,X++}r.attributes=q,r.attributesNum=X,r.index=U}function _(){let L=r.newAttributes;for(let V=0,D=L.length;V<D;V++)L[V]=0}function m(L){p(L,0)}function p(L,V){let D=r.newAttributes,U=r.enabledAttributes,q=r.attributeDivisors;D[L]=1,U[L]===0&&(s.enableVertexAttribArray(L),U[L]=1),q[L]!==V&&(s.vertexAttribDivisor(L,V),q[L]=V)}function M(){let L=r.newAttributes,V=r.enabledAttributes;for(let D=0,U=V.length;D<U;D++)V[D]!==L[D]&&(s.disableVertexAttribArray(D),V[D]=0)}function S(L,V,D,U,q,ee,X){X===!0?s.vertexAttribIPointer(L,V,D,q,ee):s.vertexAttribPointer(L,V,D,U,q,ee)}function v(L,V,D,U){_();let q=U.attributes,ee=D.getAttributes(),X=V.defaultAttributeValues;for(let re in ee){let N=ee[re];if(N.location>=0){let W=q[re];if(W===void 0&&(re==="instanceMatrix"&&L.instanceMatrix&&(W=L.instanceMatrix),re==="instanceColor"&&L.instanceColor&&(W=L.instanceColor)),W!==void 0){let $=W.normalized,Z=W.itemSize,Fe=e.get(W);if(Fe===void 0)continue;let J=Fe.buffer,me=Fe.type,Ue=Fe.bytesPerElement,Je=me===s.INT||me===s.UNSIGNED_INT||W.gpuType===xu;if(W.isInterleavedBufferAttribute){let Re=W.data,Ve=Re.isInterleavedBuffer===!0?Re.stride:Re.itemSize,Ze=W.offset;if(Re.isInstancedInterleavedBuffer||Re.isInstancedBufferAttribute){for(let Oe=0;Oe<N.locationSize;Oe++)p(N.location+Oe,Re.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let Oe=0;Oe<N.locationSize;Oe++)m(N.location+Oe);s.bindBuffer(s.ARRAY_BUFFER,J);for(let Oe=0;Oe<N.locationSize;Oe++)S(N.location+Oe,Z/N.locationSize,me,$,Ve*Ue,(Ze+Z/N.locationSize*Oe)*Ue,Je)}else{if(W.isInstancedBufferAttribute){for(let Re=0;Re<N.locationSize;Re++)p(N.location+Re,W.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Re=0;Re<N.locationSize;Re++)m(N.location+Re);s.bindBuffer(s.ARRAY_BUFFER,J);for(let Re=0;Re<N.locationSize;Re++)S(N.location+Re,Z/N.locationSize,me,$,Z*Ue,Z/N.locationSize*Re*Ue,Je)}}else if(X!==void 0){let $=X[re];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(N.location,$);break;case 3:s.vertexAttrib3fv(N.location,$);break;case 4:s.vertexAttrib4fv(N.location,$);break;default:s.vertexAttrib1fv(N.location,$)}}}}M()}function E(){R();for(let L in n){let V=n[L];for(let D in V){let U=V[D];for(let q in U){let ee=U[q];for(let X in ee)u(ee[X].object),delete ee[X];delete U[q]}}delete n[L]}}function T(L){if(n[L.id]===void 0)return;let V=n[L.id];for(let D in V){let U=V[D];for(let q in U){let ee=U[q];for(let X in ee)u(ee[X].object),delete ee[X];delete U[q]}}delete n[L.id]}function x(L){for(let V in n){let D=n[V];for(let U in D){let q=D[U];if(q[L.id]===void 0)continue;let ee=q[L.id];for(let X in ee)u(ee[X].object),delete ee[X];delete q[L.id]}}}function b(L){for(let V in n){let D=n[V],U=L.isInstancedMesh===!0?L.id:0,q=D[U];if(q!==void 0){for(let ee in q){let X=q[ee];for(let re in X)u(X[re].object),delete X[re];delete q[ee]}delete D[U],Object.keys(D).length===0&&delete n[V]}}}function R(){C(),a=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function mM(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function gM(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==us&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===cs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==xi&&x!==hi&&!b&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(pt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:v,maxSamples:E,samples:T}}function _M(s){let e=this,t=null,n=0,i=!1,r=!1,a=new mi,o=new xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?u(null):c();else{let M=r?0:n,S=M*4,v=p.clippingState||null;l.value=v,v=u(g,h,S,f);for(let E=0;E!==S;++E)v[E]=t[E];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,v=f;S!==_;++S,v+=4)a.copy(d[S]).applyMatrix4(M,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var R0=256,xM=3,vM=20,$0=256,Z0=16,yM=3,MM=new k,SM=new yt,io=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=MM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(SM));let m=new ja(n,i,u);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(R0,Sl(e))}_fromTexture(e,t){e.mapping===Ks||e.mapping===vr?this._setSize(e.image.length===0?R0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ah(e,!1,!1),n=Math.log2(e)-xM;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ah(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=bM(),this._integrationMaterial=EM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Z0);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-yM)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/($0*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=TM());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function bM(){return ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function EM(){return ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Z0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function TM(){return ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function wM(s){let e=new WeakMap,t=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===pl||f===ml)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let _=new Tl(g.height);return _.fromEquirectangularTexture(s,h),e.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===pl||f===ml,_=f===Ks||f===vr;if(g||_){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new io(s)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let M=h.image;return g&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new io(s)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===pl?h.mapping=Ks:f===ml&&(h.mapping=vr),h}function l(h){let f=0,g=6;for(let _=0;_<g;_++)h[_]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function AM(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&xs("WebGLRenderer: "+n+" extension not supported."),i}}}function RM(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(g){let _=g.attributes;for(let m in _)e.update(_[m],s.ARRAY_BUFFER)}function d(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let M=_!==null?_.count:m.count-1,S=m.count>=65535?Va:Ga,v=new S(Math.ceil(M/3)*6,1),E=v.array;if(_!==null){let x=_.array;p=_.version;for(let b=0,R=0;b<M;b+=3){let C=x[b+0],L=x[b+1],V=x[b+2];E[R++]=C,E[R++]=L,E[R++]=L,E[R++]=V,E[R++]=V,E[R++]=C}}else{p=m.version;for(let x=0,b=0;x<M;x+=3){let R=x+0,C=x+1,L=x+2;E[b++]=R,E[b++]=C,E[b++]=C,E[b++]=L,E[b++]=L,E[b++]=R}}v.version=p;let T=r.get(g);T&&e.remove(T),r.set(g,v)}function h(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in i){let _=i[g].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function CM(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){s.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(s.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=h[m];t.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function PM(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:mt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function IM(s,e,t){let n=new WeakMap,i=new nn;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let v=o.attributes.position.count*S,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*E*4*d),x=new qo(T,v,E,d);x.type=hi,x.needsUpdate=!0;let b=S*4;for(let C=0;C<d;C++){let L=m[C],V=p[C],D=M[C],U=v*E*4*C;for(let q=0;q<L.count;q++){let ee=q*b;f===!0&&(i.fromBufferAttribute(L,q),T[U+ee+0]=i.x,T[U+ee+1]=i.y,T[U+ee+2]=i.z,T[U+ee+3]=0),g===!0&&(i.fromBufferAttribute(V,q),T[U+ee+4]=i.x,T[U+ee+5]=i.y,T[U+ee+6]=i.z,T[U+ee+7]=0),_===!0&&(i.fromBufferAttribute(D,q),T[U+ee+8]=i.x,T[U+ee+9]=i.y,T[U+ee+10]=i.z,T[U+ee+11]=D.itemSize===4?i.w:1)}}h={count:d,texture:x,size:new we(v,E)},n.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function LM(s,e,t,n,i){let r=new WeakMap;function a(c){let u=i.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var DM={[Wd]:"LINEAR_TONE_MAPPING",[Xd]:"REINHARD_TONE_MAPPING",[qd]:"CINEON_TONE_MAPPING",[Xr]:"ACES_FILMIC_TONE_MAPPING",[$d]:"AGX_TONE_MAPPING",[Zd]:"NEUTRAL_TONE_MAPPING",[Yd]:"CUSTOM_TONE_MAPPING"};function NM(s,e,t,n,i,r){let a=new wi(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new sn;u.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new At([0,2,0,0,2,0],2));let d=new Qc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new it(u,d),f=new hl(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,M=null,S=[],v=!1,E=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),l!==null&&l.setSize(T,x);for(let b=0;b<S.length;b++){let R=S[b];R.setSize&&R.setSize(T,x)}},this.setEffects=function(T){S=T,v=S.length>0&&S[0].isRenderPass===!0;let x=a.width,b=a.height;S.length>0&&o===null&&(o=new wi(x,b,{type:cs,depthBuffer:!1,stencilBuffer:!1}),l=new wi(x,b,{type:cs,depthBuffer:!1,stencilBuffer:!1}));let R=i===!0&&S.some(C=>C.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Zs(x,b),r===!0&&(c.format=Cs,c.type=Yr)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let C=0;C<S.length;C++){let L=S[C];L.setSize&&L.setSize(x,b),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(T,x){if(m||T.toneMapping===Rs&&S.length===0)return!1;if(M=x,x!==null){let b=x.width,R=x.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return v===!1&&T.setRenderTarget(a),p=T.toneMapping,T.toneMapping=Rs,!0},this.hasRenderPass=function(){return v},this.end=function(T){T.toneMapping=p,m=!0;let x=performance.now(),b=(x-E)/1e3;E=x;let R=a,C=o;for(let L=0;L<S.length;L++){let V=S[L];V.enabled!==!1&&(V.render(T,C,R,b),V.needsSwap!==!1&&(R=C,C=C===o?l:o))}if(g!==T.outputColorSpace||_!==T.toneMapping){g=T.outputColorSpace,_=T.toneMapping,d.defines={},It.getTransfer(g)===Xt&&(d.defines.SRGB_TRANSFER="");let L=DM[_];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,T.setRenderTarget(M),T.render(h,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var J0=new On,K0=new Zs(1,1),j0=new jo(1),Q0=new qo,eg=new qc,tg=new Ko,C0=[],P0=[],I0=new Float32Array(16),L0=new Float32Array(9),D0=new Float32Array(4);function ao(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=C0[i];if(r===void 0&&(r=new Float32Array(i),C0[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Bn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function zn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function oh(s,e){let t=P0[e];t===void 0&&(t=new Int32Array(e),P0[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function FM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function UM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bn(t,e))return;s.uniform2fv(this.addr,e),zn(t,e)}}function OM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bn(t,e))return;s.uniform3fv(this.addr,e),zn(t,e)}}function BM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bn(t,e))return;s.uniform4fv(this.addr,e),zn(t,e)}}function zM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),zn(t,e)}else{if(Bn(t,n))return;D0.set(n),s.uniformMatrix2fv(this.addr,!1,D0),zn(t,n)}}function kM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),zn(t,e)}else{if(Bn(t,n))return;L0.set(n),s.uniformMatrix3fv(this.addr,!1,L0),zn(t,n)}}function HM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),zn(t,e)}else{if(Bn(t,n))return;I0.set(n),s.uniformMatrix4fv(this.addr,!1,I0),zn(t,n)}}function GM(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function VM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bn(t,e))return;s.uniform2iv(this.addr,e),zn(t,e)}}function WM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bn(t,e))return;s.uniform3iv(this.addr,e),zn(t,e)}}function XM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bn(t,e))return;s.uniform4iv(this.addr,e),zn(t,e)}}function qM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function YM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bn(t,e))return;s.uniform2uiv(this.addr,e),zn(t,e)}}function $M(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bn(t,e))return;s.uniform3uiv(this.addr,e),zn(t,e)}}function ZM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bn(t,e))return;s.uniform4uiv(this.addr,e),zn(t,e)}}function lh(s){return s.version===0&&(s.compareFunction=of,s.needsUpdate=!0),s}function JM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=lh(K0):r=J0,t.setTexture2D(e||r,i)}function KM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||eg,i)}function jM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=lh(j0):r=tg,t.setTextureCube(e||r,i)}function QM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Q0,i)}function e2(s){switch(s){case 5126:return FM;case 35664:return UM;case 35665:return OM;case 35666:return BM;case 35674:return zM;case 35675:return kM;case 35676:return HM;case 5124:case 35670:return GM;case 35667:case 35671:return VM;case 35668:case 35672:return WM;case 35669:case 35673:return XM;case 5125:return qM;case 36294:return YM;case 36295:return $M;case 36296:return ZM;case 35678:case 36198:case 36298:case 36306:case 35682:return JM;case 35679:case 36299:case 36307:return KM;case 35680:case 36300:case 36308:case 36293:return jM;case 36289:case 36303:case 36311:case 36292:return QM}}function t2(s,e){s.uniform1fv(this.addr,e)}function n2(s,e){let t=ao(e,this.size,2);s.uniform2fv(this.addr,t)}function i2(s,e){let t=ao(e,this.size,3);s.uniform3fv(this.addr,t)}function s2(s,e){let t=ao(e,this.size,4);s.uniform4fv(this.addr,t)}function r2(s,e){let t=ao(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function a2(s,e){let t=ao(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function o2(s,e){let t=ao(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function l2(s,e){s.uniform1iv(this.addr,e)}function c2(s,e){s.uniform2iv(this.addr,e)}function u2(s,e){s.uniform3iv(this.addr,e)}function h2(s,e){s.uniform4iv(this.addr,e)}function d2(s,e){s.uniform1uiv(this.addr,e)}function f2(s,e){s.uniform2uiv(this.addr,e)}function p2(s,e){s.uniform3uiv(this.addr,e)}function m2(s,e){s.uniform4uiv(this.addr,e)}function g2(s,e,t){let n=this.cache,i=e.length,r=oh(t,i);Bn(n,r)||(s.uniform1iv(this.addr,r),zn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=lh(K0):a=J0;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function _2(s,e,t){let n=this.cache,i=e.length,r=oh(t,i);Bn(n,r)||(s.uniform1iv(this.addr,r),zn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||eg,r[a])}function x2(s,e,t){let n=this.cache,i=e.length,r=oh(t,i);Bn(n,r)||(s.uniform1iv(this.addr,r),zn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=lh(j0):a=tg;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function v2(s,e,t){let n=this.cache,i=e.length,r=oh(t,i);Bn(n,r)||(s.uniform1iv(this.addr,r),zn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Q0,r[a])}function y2(s){switch(s){case 5126:return t2;case 35664:return n2;case 35665:return i2;case 35666:return s2;case 35674:return r2;case 35675:return a2;case 35676:return o2;case 5124:case 35670:return l2;case 35667:case 35671:return c2;case 35668:case 35672:return u2;case 35669:case 35673:return h2;case 5125:return d2;case 36294:return f2;case 36295:return p2;case 36296:return m2;case 35678:case 36198:case 36298:case 36306:case 35682:return g2;case 35679:case 36299:case 36307:return _2;case 35680:case 36300:case 36308:case 36293:return x2;case 36289:case 36303:case 36311:case 36292:return v2}}var wf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=e2(t.type)}},Af=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=y2(t.type)}},Rf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},bf=/(\w+)(\])?(\[|\.)?/g;function N0(s,e){s.seq.push(e),s.map[e.id]=e}function M2(s,e,t){let n=s.name,i=n.length;for(bf.lastIndex=0;;){let r=bf.exec(n),a=bf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){N0(t,c===void 0?new wf(o,s,e):new Af(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new Rf(o),N0(t,d)),t=d}}}var no=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);M2(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function F0(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var S2=37297,b2=0;function E2(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var U0=new xt;function T2(s){It._getMatrix(U0,It.workingColorSpace,s);let e=`mat3( ${U0.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(s)){case Vo:return[e,"LinearTransferOETF"];case Xt:return[e,"sRGBTransferOETF"];default:return pt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function O0(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+E2(s.getShaderSource(e),o)}else return r}function w2(s,e){let t=T2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var A2={[Wd]:"Linear",[Xd]:"Reinhard",[qd]:"Cineon",[Xr]:"ACESFilmic",[$d]:"AgX",[Zd]:"Neutral",[Yd]:"Custom"};function R2(s,e){let t=A2[e];return t===void 0?(pt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sh=new k;function C2(){It.getLuminanceCoefficients(sh);let s=sh.x.toFixed(4),e=sh.y.toFixed(4),t=sh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(El).join(`
`)}function I2(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function L2(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function El(s){return s!==""}function B0(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function z0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var D2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cf(s){return s.replace(D2,N2)}function N2(s,e){let t=Rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Cf(t)}var F2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function k0(s){return s.replace(F2,U2)}function U2(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function H0(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var O2={[fl]:"SHADOWMAP_TYPE_PCF",[Qa]:"SHADOWMAP_TYPE_VSM"};function B2(s){return O2[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var z2={[vr]:"ENVMAP_MODE_REFRACTION"};function k2(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":z2[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var H2={[Vd]:"ENVMAP_BLENDING_MULTIPLY",[t0]:"ENVMAP_BLENDING_MIX",[n0]:"ENVMAP_BLENDING_ADD"};function G2(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":H2[s.combine]||"ENVMAP_BLENDING_NONE"}function V2(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=B2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=k2(t),d=G2(t),h=P2(t),f=I2(r),g=i.createProgram(),_,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(El).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(El).join(`
`),m.length>0&&(m+=`
`)):(_=[H0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(El).join(`
`),m=[H0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rs?"#define TONE_MAPPING":"",t.toneMapping!==Rs?Rt.tonemapping_pars_fragment:"",t.toneMapping!==Rs?R2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Rt.colorspace_pars_fragment,w2("linearToOutputTexel",t.outputColorSpace),C2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(El).join(`
`)),a=Cf(a),a=B0(a,t),a=z0(a,t),o=Cf(o),o=B0(o,t),o=z0(o,t),a=k0(a),o=k0(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=p+_+a,S=p+m+o,v=F0(i,i.VERTEX_SHADER,M),E=F0(i,i.FRAGMENT_SHADER,S);i.attachShader(g,v),i.attachShader(g,E),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(C){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(g)||"",V=i.getShaderInfoLog(v)||"",D=i.getShaderInfoLog(E)||"",U=L.trim(),q=V.trim(),ee=D.trim(),X=!0,re=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,v,E);else{let N=O0(i,v,"vertex"),W=O0(i,E,"fragment");mt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+N+`
`+W)}else U!==""?pt("WebGLProgram: Program Info Log:",U):(q===""||ee==="")&&(re=!1);re&&(C.diagnostics={runnable:X,programLog:U,vertexShader:{log:q,prefix:_},fragmentShader:{log:ee,prefix:m}})}i.deleteShader(v),i.deleteShader(E),x=new no(i,g),b=L2(i,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(g,S2)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=b2++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=E,this}var W2=0,Pf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new If(e),t.set(e,n)),n}},If=class{constructor(e){this.id=W2++,this.code=e,this.usedTimes=0}};function X2(s){return s===yr||s===yl||s===Ml}function q2(s,e,t,n,i,r){let a=new Yo,o=new Pf,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,R,C,L,V){let D=C.fog,U=L.geometry,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,ee=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=e.get(x.envMap||q,ee),re=h[x.type],N=n.precision;x.precision!==null&&(N=n.getMaxPrecision(x.precision),N!==x.precision&&pt("WebGLProgram.getParameters:",x.precision,"not supported, using",N,"instead."));let W=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,$=W!==void 0?W.length:0,Z=0;U.morphAttributes.position!==void 0&&(Z=1),U.morphAttributes.normal!==void 0&&(Z=2),U.morphAttributes.color!==void 0&&(Z=3);let Fe,J,me,Ue;if(re){let se=Is[re];Fe=se.vertexShader,J=se.fragmentShader}else{Fe=x.vertexShader,J=x.fragmentShader;let se=o.getVertexShaderStage(x),fe=o.getFragmentShaderStage(x);o.update(x,se,fe),me=se.id,Ue=fe.id}let Je=s.getRenderTarget(),Re=s.state.buffers.depth.getReversed(),Ve=L.isInstancedMesh===!0,Ze=L.isBatchedMesh===!0,Oe=!!x.map,te=!!x.matcap,K=!!X,z=K&&X.isPMREMTexture===!0,ie=!!x.aoMap,j=!!x.lightMap,ve=!!x.bumpMap&&x.wireframe===!1,ye=!!x.normalMap,Ge=!!x.displacementMap,We=!!x.emissiveMap,qe=!!x.metalnessMap,ct=!!x.roughnessMap,ft=x.anisotropy>0,G=x.clearcoat>0,Tt=x.diffuseRoughness>0,Be=x.dispersion>0,vt=x.retroreflectivity>0,Ee=x.iridescence>0,Vt=x.sheen>0,ot=x.transmission>0,Ke=ft&&!!x.anisotropyMap,P=G&&!!x.clearcoatMap,w=G&&!!x.clearcoatNormalMap,ne=G&&!!x.clearcoatRoughnessMap,Me=Tt&&!!x.diffuseRoughnessMap,de=Ee&&!!x.iridescenceMap,De=Ee&&!!x.iridescenceThicknessMap,Pe=Vt&&!!x.sheenColorMap,ce=Vt&&!!x.sheenRoughnessMap,le=!!x.specularMap,Ie=!!x.specularColorMap,Ye=!!x.specularIntensityMap,O=ot&&!!x.transmissionMap,ae=ot&&!!x.thicknessMap,xe=!!x.gradientMap,Ce=!!x.alphaMap,ze=x.alphaTest>0,Le=!!x.alphaHash,st=!!x.extensions,ge=Rs;x.toneMapped&&(Je===null||Je.isXRRenderTarget===!0)&&(ge=s.toneMapping);let rt=z?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Y={shaderID:re,shaderType:x.type,shaderName:x.name,vertexShader:Fe,fragmentShader:J,defines:x.defines,customVertexShaderID:me,customFragmentShaderID:Ue,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:N,batching:Ze,batchingColor:Ze&&L._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&L.instanceColor!==null,instancingMorph:Ve&&L.morphTexture!==null,outputColorSpace:Je===null?s.outputColorSpace:Je.isXRRenderTarget===!0?Je.texture.colorSpace:It.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Oe,matcap:te,envMap:K,envMapMode:K&&X.mapping,envMapPMREM:z,envMapMaxLod:z?rt.length-1:null,envMapSize:z?rt[0].width:null,aoMap:ie,lightMap:j,bumpMap:ve,normalMap:ye,displacementMap:Ge,emissiveMap:We,normalMapObjectSpace:ye&&x.normalMapType===r0,normalMapTangentSpace:ye&&x.normalMapType===th,packedNormalMap:ye&&x.normalMapType===th&&X2(x.normalMap.format),metalnessMap:qe,roughnessMap:ct,anisotropy:ft,anisotropyMap:Ke,clearcoat:G,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:ne,diffuseRoughness:Tt,diffuseRoughnessMap:Me,dispersion:Be,retroreflection:vt,iridescence:Ee,iridescenceMap:de,iridescenceThicknessMap:De,sheen:Vt,sheenColorMap:Pe,sheenRoughnessMap:ce,specularMap:le,specularColorMap:Ie,specularIntensityMap:Ye,transmission:ot,transmissionMap:O,thicknessMap:ae,gradientMap:xe,opaque:x.transparent===!1&&x.blending===eo&&x.alphaToCoverage===!1,alphaMap:Ce,alphaTest:ze,alphaHash:Le,combine:x.combine,mapUv:Oe&&f(x.map.channel),aoMapUv:ie&&f(x.aoMap.channel),lightMapUv:j&&f(x.lightMap.channel),bumpMapUv:ve&&f(x.bumpMap.channel),normalMapUv:ye&&f(x.normalMap.channel),displacementMapUv:Ge&&f(x.displacementMap.channel),emissiveMapUv:We&&f(x.emissiveMap.channel),metalnessMapUv:qe&&f(x.metalnessMap.channel),roughnessMapUv:ct&&f(x.roughnessMap.channel),anisotropyMapUv:Ke&&f(x.anisotropyMap.channel),clearcoatMapUv:P&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:de&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:De&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ce&&f(x.sheenRoughnessMap.channel),specularMapUv:le&&f(x.specularMap.channel),specularColorMapUv:Ie&&f(x.specularColorMap.channel),specularIntensityMapUv:Ye&&f(x.specularIntensityMap.channel),transmissionMapUv:O&&f(x.transmissionMap.channel),thicknessMapUv:ae&&f(x.thicknessMap.channel),alphaMapUv:Ce&&f(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ye||ft),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(Oe||Ce),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&ye===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Re,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:Z,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(se=>se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:ge,decodeVideoTexture:Oe&&x.map.isVideoTexture===!0&&It.getTransfer(x.map.colorSpace)===Xt,decodeVideoTextureEmissive:We&&x.emissiveMap.isVideoTexture===!0&&It.getTransfer(x.emissiveMap.colorSpace)===Xt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_i,flipSided:x.side===ui,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:st&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&x.extensions.multiDraw===!0||Ze)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Y.vertexUv1s=l.has(1),Y.vertexUv2s=l.has(2),Y.vertexUv3s=l.has(3),l.clear(),Y}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)b.push(R),b.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(b,x),p(b,x)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function p(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let b=h[x.type],R;if(b){let C=Is[b];R=S0.clone(C.uniforms)}else R=x.uniforms;return R}function S(x,b){let R=u.get(b);return R!==void 0?++R.usedTimes:(R=new V2(s,b,x,i),c.push(R),u.set(b,R)),R}function v(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:M,acquireProgram:S,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:T}}function Y2(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function $2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function G0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function V0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,_,m,p){let M=s[e];return M===void 0?(M={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:p},s[e]=M):(M.id=h.id,M.object=h,M.geometry=f,M.material=g,M.materialVariant=a(h),M.groupOrder=_,M.renderOrder=h.renderOrder,M.z=m,M.group=p),e++,M}function l(h,f,g,_,m,p,M){M.reversedDepth===!0&&(m=-m);let S=o(h,f,g,_,m,p);g.transmission>0?n.push(S):g.transparent===!0?i.push(S):t.push(S)}function c(h,f,g,_,m,p){let M=o(h,f,g,_,m,p);g.transmission>0?n.unshift(M):g.transparent===!0?i.unshift(M):t.unshift(M)}function u(h,f){t.length>1&&t.sort(h||$2),n.length>1&&n.sort(f||G0),i.length>1&&i.sort(f||G0)}function d(){for(let h=e,f=s.length;h<f;h++){let g=s[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:u}}function Z2(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new V0,s.set(n,[a])):i>=r.length?(a=new V0,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function J2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new yt};break;case"SpotLight":t={position:new k,direction:new k,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new yt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":t={color:new yt,position:new k,halfWidth:new k,halfHeight:new k};break}return s[e.id]=t,t}}}function K2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var j2=0;function Q2(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function eS(s){let e=new J2,t=K2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new k,r=new zt,a=new zt;function o(c){let u=0,d=0,h=0,f=0,g=0,_=0,m=0,p=0,M=0,S=0,v=0,E=0,T=0,x=0,b=0,R=0;c.sort(Q2);for(let L=0,V=c.length;L<V;L++){let D=c[L],U=D.color,q=D.intensity,ee=D.distance,X=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===yr?X=D.shadow.map.texture:X=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=U.r*q,d+=U.g*q,h+=U.b*q;else if(D.isSunLight){let re=e.get(D);if(re.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let N=D.shadow,W=t.get(D);W.shadowIntensity=N.intensity,W.shadowBias=N.bias,W.shadowNormalBias=N.normalBias,W.shadowRadius=N.radius,W.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[g]=W,n.sunShadowMap[g]=X;let $=N.getViewportCount();for(let Z=0;Z<$;Z++)n.sunShadowMatrix[_+Z]=N.getMatrix(Z),n.sunShadowCascade[_+Z]=N._cascadeData[Z];_+=$,g++}n.sun[f]=re,f++}else if(D.isDirectionalLight){let re=e.get(D);if(re.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let N=D.shadow,W=t.get(D);W.shadowIntensity=N.intensity,W.shadowBias=N.bias,W.shadowNormalBias=N.normalBias,W.shadowRadius=N.radius,W.shadowMapSize=N.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=D.shadow.matrix,E++}n.directional[m]=re,m++}else if(D.isSpotLight){let re=e.get(D);re.position.setFromMatrixPosition(D.matrixWorld),re.color.copy(U).multiplyScalar(q),re.distance=ee,re.coneCos=Math.cos(D.angle),re.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),re.decay=D.decay,n.spot[M]=re;let N=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,N.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[M]=N.matrix,D.castShadow){let W=t.get(D);W.shadowIntensity=N.intensity,W.shadowBias=N.bias,W.shadowNormalBias=N.normalBias,W.shadowRadius=N.radius,W.shadowMapSize=N.mapSize,n.spotShadow[M]=W,n.spotShadowMap[M]=X,x++}M++}else if(D.isRectAreaLight){let re=e.get(D);re.color.copy(U).multiplyScalar(q),re.halfWidth.set(D.width*.5,0,0),re.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=re,S++}else if(D.isPointLight){let re=e.get(D);if(re.color.copy(D.color).multiplyScalar(D.intensity),re.distance=D.distance,re.decay=D.decay,D.castShadow){let N=D.shadow,W=t.get(D);W.shadowIntensity=N.intensity,W.shadowBias=N.bias,W.shadowNormalBias=N.normalBias,W.shadowRadius=N.radius,W.shadowMapSize=N.mapSize,W.shadowCameraNear=N.camera.near,W.shadowCameraFar=N.camera.far,n.pointShadow[p]=W,n.pointShadowMap[p]=X,n.pointShadowMatrix[p]=D.shadow.matrix,T++}n.point[p]=re,p++}else if(D.isHemisphereLight){let re=e.get(D);re.skyColor.copy(D.color).multiplyScalar(q),re.groundColor.copy(D.groundColor).multiplyScalar(q),n.hemi[v]=re,v++}}S>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$e.LTC_FLOAT_1,n.rectAreaLTC2=$e.LTC_FLOAT_2):(n.rectAreaLTC1=$e.LTC_HALF_1,n.rectAreaLTC2=$e.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let C=n.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==M||C.rectAreaLength!==S||C.hemiLength!==v||C.numSunShadows!==g||C.numDirectionalShadows!==E||C.numPointShadows!==T||C.numSpotShadows!==x||C.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=S,n.point.length=p,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,C.sunLength=f,C.directionalLength=m,C.pointLength=p,C.spotLength=M,C.rectAreaLength=S,C.hemiLength=v,C.numSunShadows=g,C.numDirectionalShadows=E,C.numPointShadows=T,C.numSpotShadows=x,C.numSpotMaps=b,n.version=j2++)}function l(c,u){let d=0,h=0,f=0,g=0,_=0,m=0,p=u.matrixWorldInverse;for(let M=0,S=c.length;M<S;M++){let v=c[M];if(v.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(p),d++}else if(v.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(p),h++}else if(v.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function W0(s){let e=new eS(s),t=[],n=[],i=[];function r(d){u.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function tS(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new W0(s),e.set(i,[o])):r>=a.length?(o=new W0(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var nS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,sS=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],rS=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],X0=new zt,bl=new k,Ef=new k;function aS(s,e,t){let n=new dr,i=new we,r=new we,a=new nn,o=new eu,l=new tu,c={},u=t.maxTextureSize,d={[xr]:ui,[ui]:xr,[_i]:_i},h=new Ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:nS,fragmentShader:iS}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new sn;g.setAttribute("position",new Hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new it(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fl;let p=this.type;this.render=function(T,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Um&&(pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fl);let R=s.getRenderTarget(),C=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),V=s.state;V.setBlending(Vr),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let D=p!==this.type;D&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(q=>q.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,q=T.length;U<q;U++){let ee=T[U],X=ee.shadow;if(X===void 0){pt("WebGLShadowMap:",ee,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let re=X.getFrameExtents();i.multiply(re),r.copy(X.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/re.x),i.x=r.x*re.x,X.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/re.y),i.y=r.y*re.y,X.mapSize.y=r.y));let N=s.state.buffers.depth.getReversed();if(X.camera._reversedDepth=N,X.map===null||D===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Qa){if(ee.isPointLight){pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new wi(i.x,i.y,{format:yr,type:cs,minFilter:li,magFilter:li,generateMipmaps:!1}),X.map.texture.name=ee.name+".shadowMap",X.map.depthTexture=new Zs(i.x,i.y,hi),X.map.depthTexture.name=ee.name+".shadowMapDepth",X.map.depthTexture.format=vs,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=xn,X.map.depthTexture.magFilter=xn}else ee.isPointLight?(X.map=new Tl(i.x),X.map.depthTexture=new jo(i.x,ls)):(X.map=new wi(i.x,i.y),X.map.depthTexture=new Zs(i.x,i.y,ls)),X.map.depthTexture.name=ee.name+".shadowMap",X.map.depthTexture.format=vs,this.type===fl?(X.map.depthTexture.compareFunction=N?af:rf,X.map.depthTexture.minFilter=li,X.map.depthTexture.magFilter=li):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=xn,X.map.depthTexture.magFilter=xn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==i.x||X.map.height!==i.y)&&X.map.setSize(i.x,i.y);let W=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();ee.isPointLight!==!0&&X.updateMatrices(ee,b);let $=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:b.layers;for(let Z=0;Z<W;Z++){let Fe=X.getCamera(Z);if(ee.isPointLight){let J=X.camera,me=X.matrix,Ue=ee.distance||J.far;Ue!==J.far&&(J.far=Ue,J.updateProjectionMatrix()),bl.setFromMatrixPosition(ee.matrixWorld),J.position.copy(bl),Ef.copy(J.position),Ef.add(sS[Z]),J.up.copy(rS[Z]),J.lookAt(Ef),J.updateMatrixWorld(),me.makeTranslation(-bl.x,-bl.y,-bl.z),X0.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),X._frustum.setFromProjectionMatrix(X0,J.coordinateSystem,J.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)s.setRenderTarget(X.map,Z),s.clear();else{Z===0&&(s.setRenderTarget(X.map),s.clear());let J=X.getViewport(Z);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),V.viewport(a)}n=X.getFrustum(Z),v(x,b,Fe,ee,$,this.type)}X.isPointLightShadow!==!0&&this.type===Qa&&M(X,b),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(R,C,L)};function M(T,x){let b=e.update(_);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new wi(i.x,i.y,{format:yr,type:cs}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(x,null,b,h,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(x,null,b,f,_,null)}function S(T,x,b,R){let C=null,L=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)C=L;else if(C=b.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let V=C.uuid,D=x.uuid,U=c[V];U===void 0&&(U={},c[V]=U);let q=U[D];q===void 0&&(q=C.clone(),U[D]=q,x.addEventListener("dispose",E)),C=q}if(C.visible=x.visible,C.wireframe=x.wireframe,R===Qa?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:d[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let V=s.properties.get(C);V.light=b}return C}function v(T,x,b,R,C,L){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===Qa)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let U=e.update(T),q=T.material;if(Array.isArray(q)){let ee=U.groups;for(let X=0,re=ee.length;X<re;X++){let N=ee[X],W=q[N.materialIndex];if(W&&W.visible){let $=S(T,W,R,L);T.onBeforeShadow(s,T,x,b,U,$,N),s.renderBufferDirect(b,null,U,$,T,N),T.onAfterShadow(s,T,x,b,U,$,N)}}}else if(q.visible){let ee=S(T,q,R,L);T.onBeforeShadow(s,T,x,b,U,ee,null),s.renderBufferDirect(b,null,U,ee,T,null),T.onAfterShadow(s,T,x,b,U,ee,null)}}let D=T.children;for(let U=0,q=D.length;U<q;U++)v(D[U],x,b,R,C,L)}function E(T){T.target.removeEventListener("dispose",E);for(let b in c){let R=c[b],C=T.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function oS(s,e){function t(){let O=!1,ae=new nn,xe=null,Ce=new nn(0,0,0,0);return{setMask:function(ze){xe!==ze&&!O&&(s.colorMask(ze,ze,ze,ze),xe=ze)},setLocked:function(ze){O=ze},setClear:function(ze,Le,st,ge,rt){rt===!0&&(ze*=ge,Le*=ge,st*=ge),ae.set(ze,Le,st,ge),Ce.equals(ae)===!1&&(s.clearColor(ze,Le,st,ge),Ce.copy(ae))},reset:function(){O=!1,xe=null,Ce.set(-1,0,0,0)}}}function n(){let O=!1,ae=!1,xe=null,Ce=null,ze=null;return{setReversed:function(Le){if(ae!==Le){let st=e.get("EXT_clip_control");Le?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),ae=Le;let ge=ze;ze=null,this.setClear(ge)}},getReversed:function(){return ae},setTest:function(Le){Le?Re(s.DEPTH_TEST):Ve(s.DEPTH_TEST)},setMask:function(Le){xe!==Le&&!O&&(s.depthMask(Le),xe=Le)},setFunc:function(Le){if(ae&&(Le=m0[Le]),Ce!==Le){switch(Le){case Nc:s.depthFunc(s.NEVER);break;case Fc:s.depthFunc(s.ALWAYS);break;case Uc:s.depthFunc(s.LESS);break;case Fa:s.depthFunc(s.LEQUAL);break;case Oc:s.depthFunc(s.EQUAL);break;case Bc:s.depthFunc(s.GEQUAL);break;case zc:s.depthFunc(s.GREATER);break;case kc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ce=Le}},setLocked:function(Le){O=Le},setClear:function(Le){ze!==Le&&(ze=Le,ae&&(Le=1-Le),s.clearDepth(Le))},reset:function(){O=!1,xe=null,Ce=null,ze=null,ae=!1}}}function i(){let O=!1,ae=null,xe=null,Ce=null,ze=null,Le=null,st=null,ge=null,rt=null;return{setTest:function(Y){O||(Y?Re(s.STENCIL_TEST):Ve(s.STENCIL_TEST))},setMask:function(Y){ae!==Y&&!O&&(s.stencilMask(Y),ae=Y)},setFunc:function(Y,se,fe){(xe!==Y||Ce!==se||ze!==fe)&&(s.stencilFunc(Y,se,fe),xe=Y,Ce=se,ze=fe)},setOp:function(Y,se,fe){(Le!==Y||st!==se||ge!==fe)&&(s.stencilOp(Y,se,fe),Le=Y,st=se,ge=fe)},setLocked:function(Y){O=Y},setClear:function(Y){rt!==Y&&(s.clearStencil(Y),rt=Y)},reset:function(){O=!1,ae=null,xe=null,Ce=null,ze=null,Le=null,st=null,ge=null,rt=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],_=null,m=!1,p=null,M=null,S=null,v=null,E=null,T=null,x=null,b=new yt(0,0,0),R=0,C=!1,L=null,V=null,D=null,U=null,q=null,ee=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,re=0,N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(N)[1]),X=re>=1):N.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),X=re>=2);let W=null,$={},Z=s.getParameter(s.SCISSOR_BOX),Fe=s.getParameter(s.VIEWPORT),J=new nn().fromArray(Z),me=new nn().fromArray(Fe);function Ue(O,ae,xe,Ce){let ze=new Uint8Array(4),Le=s.createTexture();s.bindTexture(O,Le),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let st=0;st<xe;st++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(ae,0,s.RGBA,1,1,Ce,0,s.RGBA,s.UNSIGNED_BYTE,ze):s.texImage2D(ae+st,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ze);return Le}let Je={};Je[s.TEXTURE_2D]=Ue(s.TEXTURE_2D,s.TEXTURE_2D,1),Je[s.TEXTURE_CUBE_MAP]=Ue(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Je[s.TEXTURE_2D_ARRAY]=Ue(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Je[s.TEXTURE_3D]=Ue(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Re(s.DEPTH_TEST),a.setFunc(Fa),ye(!1),Ge(Bd),Re(s.CULL_FACE),j(Vr);function Re(O){u[O]!==!0&&(s.enable(O),u[O]=!0)}function Ve(O){u[O]!==!1&&(s.disable(O),u[O]=!1)}function Ze(O,ae){return O===s.FRAMEBUFFER?h[s.DRAW_FRAMEBUFFER]===ae&&h[s.READ_FRAMEBUFFER]===ae?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ae),h[s.DRAW_FRAMEBUFFER]=ae,h[s.READ_FRAMEBUFFER]=ae,!0):h[O]===ae?!1:(s.bindFramebuffer(O,ae),h[O]=ae,!0)}function Oe(O){return O===s.FRAMEBUFFER&&(O=s.DRAW_FRAMEBUFFER),h[O]||null}function te(O,ae){let xe=g,Ce=!1;if(O){xe=f.get(ae),xe===void 0&&(xe=[],f.set(ae,xe));let ze=O.textures;if(xe.length!==ze.length||xe[0]!==s.COLOR_ATTACHMENT0){for(let Le=0,st=ze.length;Le<st;Le++)xe[Le]=s.COLOR_ATTACHMENT0+Le;xe.length=ze.length,Ce=!0}}else xe[0]!==s.BACK&&(xe[0]=s.BACK,Ce=!0);Ce&&s.drawBuffers(xe)}function K(O){return _!==O?(s.useProgram(O),_=O,!0):!1}let z={[Wr]:s.FUNC_ADD,[Bm]:s.FUNC_SUBTRACT,[zm]:s.FUNC_REVERSE_SUBTRACT};z[km]=s.MIN,z[Hm]=s.MAX;let ie={[Gm]:s.ZERO,[Vm]:s.ONE,[Wm]:s.SRC_COLOR,[Hd]:s.SRC_ALPHA,[Jm]:s.SRC_ALPHA_SATURATE,[$m]:s.DST_COLOR,[qm]:s.DST_ALPHA,[Xm]:s.ONE_MINUS_SRC_COLOR,[Gd]:s.ONE_MINUS_SRC_ALPHA,[Zm]:s.ONE_MINUS_DST_COLOR,[Ym]:s.ONE_MINUS_DST_ALPHA,[Km]:s.CONSTANT_COLOR,[jm]:s.ONE_MINUS_CONSTANT_COLOR,[Qm]:s.CONSTANT_ALPHA,[e0]:s.ONE_MINUS_CONSTANT_ALPHA};function j(O,ae,xe,Ce,ze,Le,st,ge,rt,Y){if(O===Vr){m===!0&&(Ve(s.BLEND),m=!1);return}if(m===!1&&(Re(s.BLEND),m=!0),O!==Om){if(O!==p||Y!==C){if((M!==Wr||E!==Wr)&&(s.blendEquation(s.FUNC_ADD),M=Wr,E=Wr),Y)switch(O){case eo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yi:s.blendFunc(s.ONE,s.ONE);break;case zd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case kd:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:mt("WebGLState: Invalid blending: ",O);break}else switch(O){case eo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case zd:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kd:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",O);break}S=null,v=null,T=null,x=null,b.set(0,0,0),R=0,p=O,C=Y}return}ze=ze||ae,Le=Le||xe,st=st||Ce,(ae!==M||ze!==E)&&(s.blendEquationSeparate(z[ae],z[ze]),M=ae,E=ze),(xe!==S||Ce!==v||Le!==T||st!==x)&&(s.blendFuncSeparate(ie[xe],ie[Ce],ie[Le],ie[st]),S=xe,v=Ce,T=Le,x=st),(ge.equals(b)===!1||rt!==R)&&(s.blendColor(ge.r,ge.g,ge.b,rt),b.copy(ge),R=rt),p=O,C=!1}function ve(O,ae){O.side===_i?Ve(s.CULL_FACE):Re(s.CULL_FACE);let xe=O.side===ui;ae&&(xe=!xe),ye(xe),O.blending===eo&&O.transparent===!1?j(Vr):j(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Ce=O.stencilWrite;o.setTest(Ce),Ce&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),qe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Re(s.SAMPLE_ALPHA_TO_COVERAGE):Ve(s.SAMPLE_ALPHA_TO_COVERAGE)}function ye(O){L!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),L=O)}function Ge(O){O!==Nm?(Re(s.CULL_FACE),O!==V&&(O===Bd?s.cullFace(s.BACK):O===Fm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ve(s.CULL_FACE),V=O}function We(O){O!==D&&(X&&s.lineWidth(O),D=O)}function qe(O,ae,xe){O?(Re(s.POLYGON_OFFSET_FILL),(U!==ae||q!==xe)&&(U=ae,q=xe,a.getReversed()&&(ae=-ae,xe=-xe),s.polygonOffset(ae,xe))):Ve(s.POLYGON_OFFSET_FILL)}function ct(O){O?Re(s.SCISSOR_TEST):Ve(s.SCISSOR_TEST)}function ft(O){O===void 0&&(O=s.TEXTURE0+ee-1),W!==O&&(s.activeTexture(O),W=O)}function G(O,ae,xe){xe===void 0&&(W===null?xe=s.TEXTURE0+ee-1:xe=W);let Ce=$[xe];Ce===void 0&&(Ce={type:void 0,texture:void 0},$[xe]=Ce),(Ce.type!==O||Ce.texture!==ae)&&(W!==xe&&(s.activeTexture(xe),W=xe),s.bindTexture(O,ae||Je[O]),Ce.type=O,Ce.texture=ae)}function Tt(){let O=$[W];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Be(){try{s.compressedTexImage2D(...arguments)}catch(O){mt("WebGLState:",O)}}function vt(){try{s.compressedTexImage3D(...arguments)}catch(O){mt("WebGLState:",O)}}function Ee(){try{s.texSubImage2D(...arguments)}catch(O){mt("WebGLState:",O)}}function Vt(){try{s.texSubImage3D(...arguments)}catch(O){mt("WebGLState:",O)}}function ot(){try{s.compressedTexSubImage2D(...arguments)}catch(O){mt("WebGLState:",O)}}function Ke(){try{s.compressedTexSubImage3D(...arguments)}catch(O){mt("WebGLState:",O)}}function P(){try{s.texStorage2D(...arguments)}catch(O){mt("WebGLState:",O)}}function w(){try{s.texStorage3D(...arguments)}catch(O){mt("WebGLState:",O)}}function ne(){try{s.texImage2D(...arguments)}catch(O){mt("WebGLState:",O)}}function Me(){try{s.texImage3D(...arguments)}catch(O){mt("WebGLState:",O)}}function de(O){return d[O]!==void 0?d[O]:s.getParameter(O)}function De(O,ae){d[O]!==ae&&(s.pixelStorei(O,ae),d[O]=ae)}function Pe(O){J.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),J.copy(O))}function ce(O){me.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),me.copy(O))}function le(O,ae){let xe=c.get(ae);xe===void 0&&(xe=new WeakMap,c.set(ae,xe));let Ce=xe.get(O);Ce===void 0&&(Ce=s.getUniformBlockIndex(ae,O.name),s.uniformBlockBinding(ae,Ce,Ce),xe.set(O,Ce))}function Ie(O,ae,xe){let ze=c.get(ae).get(O);l[ze]!==xe&&(s.bindBufferBase(s.UNIFORM_BUFFER,ze,xe),l[ze]=xe)}function Ye(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},W=null,$={},h={},l={},f=new WeakMap,g=[],_=null,m=!1,p=null,M=null,S=null,v=null,E=null,T=null,x=null,b=new yt(0,0,0),R=0,C=!1,L=null,V=null,D=null,U=null,q=null,J.set(0,0,s.canvas.width,s.canvas.height),me.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Re,disable:Ve,bindFramebuffer:Ze,getBoundFramebuffer:Oe,drawBuffers:te,useProgram:K,setBlending:j,setMaterial:ve,setFlipSided:ye,setCullFace:Ge,setLineWidth:We,setPolygonOffset:qe,setScissorTest:ct,activeTexture:ft,bindTexture:G,unbindTexture:Tt,compressedTexImage2D:Be,compressedTexImage3D:vt,texImage2D:ne,texImage3D:Me,pixelStorei:De,getParameter:de,updateUBOMapping:le,uniformBlockBinding:Ie,texStorage2D:P,texStorage3D:w,texSubImage2D:Ee,texSubImage3D:Vt,compressedTexSubImage2D:ot,compressedTexSubImage3D:Ke,scissor:Pe,viewport:ce,reset:Ye}}function lS(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,_=new FinalizationRegistry(P=>g.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,w){return m?new OffscreenCanvas(P,w):Wo("canvas")}function M(P,w,ne){let Me=1,de=Ke(P);if((de.width>ne||de.height>ne)&&(Me=ne/Math.max(de.width,de.height)),Me<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let De=Math.floor(Me*de.width),Pe=Math.floor(Me*de.height);h===void 0&&(h=p(De,Pe));let ce=w?p(De,Pe):h;return ce.width=De,ce.height=Pe,ce.getContext("2d").drawImage(P,0,0,De,Pe),pt("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+De+"x"+Pe+")."),ce}else return"data"in P&&pt("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),P;return P}function S(P){return P.type===hi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function v(P){s.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(P,w,ne,Me,de,De=!1){if(P!==null){if(s[P]!==void 0)return s[P];pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Pe;Me&&(Pe=e.get("EXT_texture_norm16"),Pe||pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=w;if(w===s.RED&&(ne===s.FLOAT&&(ce=s.R32F),ne===s.HALF_FLOAT&&(ce=s.R16F),ne===s.UNSIGNED_BYTE&&(ce=s.R8),ne===s.UNSIGNED_SHORT&&Pe&&(ce=Pe.R16_EXT),ne===s.SHORT&&Pe&&(ce=Pe.R16_SNORM_EXT)),w===s.RED_INTEGER&&(ne===s.UNSIGNED_BYTE&&(ce=s.R8UI),ne===s.UNSIGNED_SHORT&&(ce=s.R16UI),ne===s.UNSIGNED_INT&&(ce=s.R32UI),ne===s.BYTE&&(ce=s.R8I),ne===s.SHORT&&(ce=s.R16I),ne===s.INT&&(ce=s.R32I)),w===s.RG&&(ne===s.FLOAT&&(ce=s.RG32F),ne===s.HALF_FLOAT&&(ce=s.RG16F),ne===s.UNSIGNED_BYTE&&(ce=s.RG8),ne===s.UNSIGNED_SHORT&&Pe&&(ce=Pe.RG16_EXT),ne===s.SHORT&&Pe&&(ce=Pe.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(ne===s.UNSIGNED_BYTE&&(ce=s.RG8UI),ne===s.UNSIGNED_SHORT&&(ce=s.RG16UI),ne===s.UNSIGNED_INT&&(ce=s.RG32UI),ne===s.BYTE&&(ce=s.RG8I),ne===s.SHORT&&(ce=s.RG16I),ne===s.INT&&(ce=s.RG32I)),w===s.RGB_INTEGER&&(ne===s.UNSIGNED_BYTE&&(ce=s.RGB8UI),ne===s.UNSIGNED_SHORT&&(ce=s.RGB16UI),ne===s.UNSIGNED_INT&&(ce=s.RGB32UI),ne===s.BYTE&&(ce=s.RGB8I),ne===s.SHORT&&(ce=s.RGB16I),ne===s.INT&&(ce=s.RGB32I)),w===s.RGBA_INTEGER&&(ne===s.UNSIGNED_BYTE&&(ce=s.RGBA8UI),ne===s.UNSIGNED_SHORT&&(ce=s.RGBA16UI),ne===s.UNSIGNED_INT&&(ce=s.RGBA32UI),ne===s.BYTE&&(ce=s.RGBA8I),ne===s.SHORT&&(ce=s.RGBA16I),ne===s.INT&&(ce=s.RGBA32I)),w===s.RGB&&(ne===s.UNSIGNED_SHORT&&Pe&&(ce=Pe.RGB16_EXT),ne===s.SHORT&&Pe&&(ce=Pe.RGB16_SNORM_EXT),ne===s.UNSIGNED_INT_5_9_9_9_REV&&(ce=s.RGB9_E5),ne===s.UNSIGNED_INT_10F_11F_11F_REV&&(ce=s.R11F_G11F_B10F)),w===s.RGBA){let le=De?Vo:It.getTransfer(de);ne===s.FLOAT&&(ce=s.RGBA32F),ne===s.HALF_FLOAT&&(ce=s.RGBA16F),ne===s.UNSIGNED_BYTE&&(ce=le===Xt?s.SRGB8_ALPHA8:s.RGBA8),ne===s.UNSIGNED_SHORT&&Pe&&(ce=Pe.RGBA16_EXT),ne===s.SHORT&&Pe&&(ce=Pe.RGBA16_SNORM_EXT),ne===s.UNSIGNED_SHORT_4_4_4_4&&(ce=s.RGBA4),ne===s.UNSIGNED_SHORT_5_5_5_1&&(ce=s.RGB5_A1)}return(ce===s.R16F||ce===s.R32F||ce===s.RG16F||ce===s.RG32F||ce===s.RGBA16F||ce===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function x(P,w){let ne;return P?w===null||w===ls||w===Yr?ne=s.DEPTH24_STENCIL8:w===hi?ne=s.DEPTH32F_STENCIL8:w===to&&(ne=s.DEPTH24_STENCIL8,pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ls||w===Yr?ne=s.DEPTH_COMPONENT24:w===hi?ne=s.DEPTH_COMPONENT32F:w===to&&(ne=s.DEPTH_COMPONENT16),ne}function b(P,w){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==xn&&P.minFilter!==li?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function R(P){let w=new WeakRef(P);n.get(P).__ref=w,g.add(w),_.register(P,w,w)}function C(P){let w=n.get(P).__ref;w!==void 0&&(g.delete(w),_.unregister(w))}function L(P){D(P.target)}function V(P){U(P.target)}function D(P){P.removeEventListener("dispose",L),C(P),ee(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&d.delete(P)}function U(P){P.removeEventListener("dispose",V),C(P),re(P)}function q(){for(let P of g){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?U(w):D(w))}g.clear(),d.clear()}function ee(P){let w=n.get(P);if(w.__webglInit===void 0)return;let ne=P.source,Me=f.get(ne);if(Me){let de=Me[w.__cacheKey];de.usedTimes--,de.usedTimes===0&&X(P),Object.keys(Me).length===0&&f.delete(ne)}n.remove(P)}function X(P){let w=n.get(P);s.deleteTexture(w.__webglTexture);let ne=P.source,Me=f.get(ne);delete Me[w.__cacheKey],a.memory.textures--}function re(P){let w=n.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let ne=P.depthTexture;if(ne&&ne.renderTarget===P&&D(ne),P.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(w.__webglFramebuffer[de]))for(let De=0;De<w.__webglFramebuffer[de].length;De++)s.deleteFramebuffer(w.__webglFramebuffer[de][De]);else s.deleteFramebuffer(w.__webglFramebuffer[de]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[de])}else{if(Array.isArray(w.__webglFramebuffer))for(let de=0;de<w.__webglFramebuffer.length;de++)s.deleteFramebuffer(w.__webglFramebuffer[de]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let de=0;de<w.__webglColorRenderbuffer.length;de++)w.__webglColorRenderbuffer[de]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[de]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Me=P.textures;for(let de=0,De=Me.length;de<De;de++){let Pe=n.get(Me[de]);Pe.__webglTexture&&(s.deleteTexture(Pe.__webglTexture),a.memory.textures--),n.remove(Me[de])}n.remove(P)}let N=0;function W(){N=0}function $(){return N}function Z(P){N=P}function Fe(){let P=N;return P>=i.maxTextures&&pt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),N+=1,P}function J(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function me(P,w){let ne=n.get(P);if(P.isVideoTexture&&Vt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&ne.__version!==P.version){let Me=P.image;if(Me===null)pt("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)pt("WebGLRenderer: Texture marked for update but image is incomplete");else{j(ne,P,w);return}}else P.isExternalTexture&&(ne.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ne.__webglTexture,s.TEXTURE0+w)}function Ue(P,w){let ne=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&ne.__version!==P.version){j(ne,P,w);return}else P.isExternalTexture&&(ne.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,ne.__webglTexture,s.TEXTURE0+w)}function Je(P,w){let ne=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&ne.__version!==P.version){j(ne,P,w);return}t.bindTexture(s.TEXTURE_3D,ne.__webglTexture,s.TEXTURE0+w)}function Re(P,w){let ne=n.get(P);if(P.version>0&&ne.__version!==P.version){ve(ne,P,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture,s.TEXTURE0+w)}let Ve={[Hc]:s.REPEAT,[_s]:s.CLAMP_TO_EDGE,[Gc]:s.MIRRORED_REPEAT},Ze={[xn]:s.NEAREST,[_u]:s.NEAREST_MIPMAP_NEAREST,[Kd]:s.NEAREST_MIPMAP_LINEAR,[li]:s.LINEAR,[i0]:s.LINEAR_MIPMAP_NEAREST,[qr]:s.LINEAR_MIPMAP_LINEAR},Oe={[o0]:s.NEVER,[of]:s.ALWAYS,[l0]:s.LESS,[rf]:s.LEQUAL,[c0]:s.EQUAL,[af]:s.GEQUAL,[u0]:s.GREATER,[h0]:s.NOTEQUAL};function te(P,w){let ne=w.magFilter,Me=w.minFilter;if(w.type===hi&&w.format!==vs&&w.format!==Cs&&e.has("OES_texture_float_linear")===!1&&((ne!==xn||Me!==xn&&Me!==_u)&&xs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ne=xn,Me=Me!==xn&&Me!==li&&w.mipmaps.length>0?_u:xn),s.texParameteri(P,s.TEXTURE_WRAP_S,Ve[w.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Ve[w.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Ve[w.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Ze[ne]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Ze[Me]),w.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Oe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===xn||w.minFilter!==Kd&&w.minFilter!==qr||w.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let de=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function K(P,w){let ne=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",L),R(w));let Me=w.source,de=f.get(Me);de===void 0&&(de={},f.set(Me,de));let De=J(w);if(De!==P.__cacheKey){de[De]===void 0&&(de[De]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,ne=!0),de[De].usedTimes++;let Pe=de[P.__cacheKey];Pe!==void 0&&(de[P.__cacheKey].usedTimes--,Pe.usedTimes===0&&X(w)),P.__cacheKey=De,P.__webglTexture=de[De].texture}return ne}function z(P,w,ne){return Math.floor(Math.floor(P/ne)/w)}function ie(P,w,ne,Me){let De=P.updateRanges;if(De.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,ne,Me,w.data);else{De.sort((Ye,O)=>Ye.start-O.start);let Pe=0;for(let Ye=1;Ye<De.length;Ye++){let O=De[Pe],ae=De[Ye],xe=O.start+O.count,Ce=z(ae.start,w.width,4),ze=z(O.start,w.width,4);ae.start<=xe+1&&Ce===ze&&z(ae.start+ae.count-1,w.width,4)===Ce?O.count=Math.max(O.count,ae.start+ae.count-O.start):(++Pe,De[Pe]=ae)}De.length=Pe+1;let ce=t.getParameter(s.UNPACK_ROW_LENGTH),le=t.getParameter(s.UNPACK_SKIP_PIXELS),Ie=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let Ye=0,O=De.length;Ye<O;Ye++){let ae=De[Ye],xe=Math.floor(ae.start/4),Ce=Math.ceil(ae.count/4),ze=xe%w.width,Le=Math.floor(xe/w.width),st=Ce,ge=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,ze),t.pixelStorei(s.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(s.TEXTURE_2D,0,ze,Le,st,ge,ne,Me,w.data)}P.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ce),t.pixelStorei(s.UNPACK_SKIP_PIXELS,le),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ie)}}function j(P,w,ne){let Me=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Me=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Me=s.TEXTURE_3D);let de=K(P,w),De=w.source;t.bindTexture(Me,P.__webglTexture,s.TEXTURE0+ne);let Pe=n.get(De);if(De.version!==Pe.__version||de===!0){if(t.activeTexture(s.TEXTURE0+ne),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ge=It.getPrimaries(It.workingColorSpace),rt=w.colorSpace===js?null:It.getPrimaries(w.colorSpace),Y=w.colorSpace===js||ge===rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y)}t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let le=M(w.image,!1,i.maxTextureSize);le=ot(w,le);let Ie=r.convert(w.format,w.colorSpace),Ye=r.convert(w.type),O=T(w.internalFormat,Ie,Ye,w.normalized,w.colorSpace,w.isVideoTexture);te(Me,w);let ae,xe=w.mipmaps,Ce=w.isVideoTexture!==!0,ze=Pe.__version===void 0||de===!0,Le=De.dataReady,st=b(w,le);if(w.isDepthTexture)O=x(w.format===Cs,w.type),ze&&(Ce?t.texStorage2D(s.TEXTURE_2D,1,O,le.width,le.height):t.texImage2D(s.TEXTURE_2D,0,O,le.width,le.height,0,Ie,Ye,null));else if(w.isDataTexture)if(xe.length>0){Ce&&ze&&t.texStorage2D(s.TEXTURE_2D,st,O,xe[0].width,xe[0].height);for(let ge=0,rt=xe.length;ge<rt;ge++)ae=xe[ge],Ce?Le&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,ae.width,ae.height,Ie,Ye,ae.data):t.texImage2D(s.TEXTURE_2D,ge,O,ae.width,ae.height,0,Ie,Ye,ae.data);w.generateMipmaps=!1}else Ce?(ze&&t.texStorage2D(s.TEXTURE_2D,st,O,le.width,le.height),Le&&ie(w,le,Ie,Ye)):t.texImage2D(s.TEXTURE_2D,0,O,le.width,le.height,0,Ie,Ye,le.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ce&&ze&&t.texStorage3D(s.TEXTURE_2D_ARRAY,st,O,xe[0].width,xe[0].height,le.depth);for(let ge=0,rt=xe.length;ge<rt;ge++)if(ae=xe[ge],w.format!==us)if(Ie!==null)if(Ce){if(Le)if(w.layerUpdates.size>0){let Y=_f(ae.width,ae.height,w.format,w.type);for(let se of w.layerUpdates){let fe=ae.data.subarray(se*Y/ae.data.BYTES_PER_ELEMENT,(se+1)*Y/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,se,ae.width,ae.height,1,Ie,fe)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,0,ae.width,ae.height,le.depth,Ie,ae.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ge,O,ae.width,ae.height,le.depth,0,ae.data,0,0);else pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?Le&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,0,ae.width,ae.height,le.depth,Ie,Ye,ae.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ge,O,ae.width,ae.height,le.depth,0,Ie,Ye,ae.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ce&&ze&&t.texStorage2D(s.TEXTURE_2D,st,O,xe[0].width,xe[0].height);for(let ge=0,rt=xe.length;ge<rt;ge++)ae=xe[ge],w.format!==us?Ie!==null?Ce?Le&&t.compressedTexSubImage2D(s.TEXTURE_2D,ge,0,0,ae.width,ae.height,Ie,ae.data):t.compressedTexImage2D(s.TEXTURE_2D,ge,O,ae.width,ae.height,0,ae.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?Le&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,ae.width,ae.height,Ie,Ye,ae.data):t.texImage2D(s.TEXTURE_2D,ge,O,ae.width,ae.height,0,Ie,Ye,ae.data)}else if(w.isDataArrayTexture)if(Ce){if(ze&&t.texStorage3D(s.TEXTURE_2D_ARRAY,st,O,le.width,le.height,le.depth),Le)if(w.layerUpdates.size>0){let ge=_f(le.width,le.height,w.format,w.type);for(let rt of w.layerUpdates){let Y=le.data.subarray(rt*ge/le.data.BYTES_PER_ELEMENT,(rt+1)*ge/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,rt,le.width,le.height,1,Ie,Ye,Y)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Ie,Ye,le.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,O,le.width,le.height,le.depth,0,Ie,Ye,le.data);else if(w.isData3DTexture)Ce?(ze&&t.texStorage3D(s.TEXTURE_3D,st,O,le.width,le.height,le.depth),Le&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Ie,Ye,le.data)):t.texImage3D(s.TEXTURE_3D,0,O,le.width,le.height,le.depth,0,Ie,Ye,le.data);else if(w.isFramebufferTexture){if(ze)if(Ce)t.texStorage2D(s.TEXTURE_2D,st,O,le.width,le.height);else{let ge=le.width,rt=le.height;for(let Y=0;Y<st;Y++)t.texImage2D(s.TEXTURE_2D,Y,O,ge,rt,0,Ie,Ye,null),ge>>=1,rt>>=1}}else if(w.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ge=s.canvas;if(ge.getAttribute("content")!=="drawable"&&ge.setAttribute("content","drawable"),le.hasAttribute("drawable")||le.setAttribute("drawable",""),le.parentNode!==ge){ge.appendChild(le),d.add(w),ge.onpaint=fe=>{let Xe=fe.changedElements;for(let bt of d)Xe.includes(bt.image)&&(bt.needsUpdate=!0)},ge.requestPaint();return}let rt;try{rt=ge.getElementImageDefaultSize(le)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;ge.requestPaint();return}let Y=Math.ceil(rt.width),se=Math.ceil(rt.height);if(Y===0||se===0)return;(ze||P.__width!==Y||P.__height!==se)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Y,se,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=Y,P.__height=se),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,le,{width:Y,height:se}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(xe.length>0){if(Ce&&ze){let ge=Ke(xe[0]);t.texStorage2D(s.TEXTURE_2D,st,O,ge.width,ge.height)}for(let ge=0,rt=xe.length;ge<rt;ge++)ae=xe[ge],Ce?Le&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,Ie,Ye,ae):t.texImage2D(s.TEXTURE_2D,ge,O,Ie,Ye,ae);w.generateMipmaps=!1}else if(Ce){if(ze){let ge=Ke(le);t.texStorage2D(s.TEXTURE_2D,st,O,ge.width,ge.height)}Le&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ie,Ye,le)}else t.texImage2D(s.TEXTURE_2D,0,O,Ie,Ye,le);S(w)&&w.mipmapsAutoUpdate===!0&&v(Me),Pe.__version=De.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ve(P,w,ne){if(w.image.length!==6)return;let Me=K(P,w),de=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+ne);let De=n.get(de);if(de.version!==De.__version||Me===!0){t.activeTexture(s.TEXTURE0+ne);let Pe=It.getPrimaries(It.workingColorSpace),ce=w.colorSpace===js?null:It.getPrimaries(w.colorSpace),le=w.colorSpace===js||Pe===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Ie=w.isCompressedTexture||w.image[0].isCompressedTexture,Ye=w.image[0]&&w.image[0].isDataTexture,O=[];for(let se=0;se<6;se++)!Ie&&!Ye?O[se]=M(w.image[se],!0,i.maxCubemapSize):O[se]=Ye?w.image[se].image:w.image[se],O[se]=ot(w,O[se]);let ae=O[0],xe=r.convert(w.format,w.colorSpace),Ce=r.convert(w.type),ze=T(w.internalFormat,xe,Ce,w.normalized,w.colorSpace),Le=w.isVideoTexture!==!0,st=De.__version===void 0||Me===!0,ge=de.dataReady,rt=b(w,ae);te(s.TEXTURE_CUBE_MAP,w);let Y;if(w.isDepthTexture){if(ze=x(w.format===Cs,w.type),st)if(Le)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,ze,ae.width,ae.height);else for(let se=0;se<6;se++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,ze,ae.width,ae.height,0,xe,Ce,null)}else if(Ie){Le&&st&&t.texStorage2D(s.TEXTURE_CUBE_MAP,rt,ze,ae.width,ae.height);for(let se=0;se<6;se++){Y=O[se].mipmaps;for(let fe=0;fe<Y.length;fe++){let Xe=Y[fe];w.format!==us?xe!==null?Le?ge&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,fe,0,0,Xe.width,Xe.height,xe,Xe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,fe,ze,Xe.width,Xe.height,0,Xe.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,fe,0,0,Xe.width,Xe.height,xe,Ce,Xe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,fe,ze,Xe.width,Xe.height,0,xe,Ce,Xe.data)}}}else{if(Y=w.mipmaps,Le&&st){Y.length>0&&rt++;let se=Ke(O[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,rt,ze,se.width,se.height)}for(let se=0;se<6;se++)if(Ye){Le?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,O[se].width,O[se].height,xe,Ce,O[se].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,ze,O[se].width,O[se].height,0,xe,Ce,O[se].data);for(let fe=0;fe<Y.length;fe++){let bt=Y[fe].image[se].image;Le?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,fe+1,0,0,bt.width,bt.height,xe,Ce,bt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,fe+1,ze,bt.width,bt.height,0,xe,Ce,bt.data)}}else{Le?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,xe,Ce,O[se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,ze,xe,Ce,O[se]);for(let fe=0;fe<Y.length;fe++){let Xe=Y[fe];Le?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,fe+1,0,0,xe,Ce,Xe.image[se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,fe+1,ze,xe,Ce,Xe.image[se])}}}S(w)&&w.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),De.__version=de.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ye(P,w,ne,Me,de,De){let Pe=r.convert(ne.format,ne.colorSpace),ce=r.convert(ne.type),le=T(ne.internalFormat,Pe,ce,ne.normalized,ne.colorSpace),Ie=n.get(w),Ye=n.get(ne);if(Ye.__renderTarget=w,!Ie.__hasExternalTextures){let O=Math.max(1,w.width>>De),ae=Math.max(1,w.height>>De);de===s.TEXTURE_3D||de===s.TEXTURE_2D_ARRAY?t.texImage3D(de,De,le,O,ae,w.depth,0,Pe,ce,null):t.texImage2D(de,De,le,O,ae,0,Pe,ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),Ee(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Me,de,Ye.__webglTexture,0,vt(w)):(de===s.TEXTURE_2D||de>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Me,de,Ye.__webglTexture,De),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ge(P,w,ne){if(s.bindRenderbuffer(s.RENDERBUFFER,P),w.depthBuffer){let Me=w.depthTexture,de=Me&&Me.isDepthTexture?Me.type:null,De=x(w.stencilBuffer,de),Pe=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Ee(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt(w),De,w.width,w.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt(w),De,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,De,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Pe,s.RENDERBUFFER,P)}else{let Me=w.textures;for(let de=0;de<Me.length;de++){let De=Me[de],Pe=r.convert(De.format,De.colorSpace),ce=r.convert(De.type),le=T(De.internalFormat,Pe,ce,De.normalized,De.colorSpace);Ee(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt(w),le,w.width,w.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt(w),le,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,le,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function We(P,w,ne){let Me=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(w.depthTexture);de.__renderTarget=w;let De=Me?w.depthTexture.image[0]:w.depthTexture.image;(!de.__webglTexture||De.width!==w.width||De.height!==w.height)&&(De.width=w.width,De.height=w.height,w.depthTexture.needsUpdate=!0),Me?Re(w.depthTexture,0):me(w.depthTexture,0);let Pe=de.__webglTexture,ce=vt(w),le=Me?s.TEXTURE_CUBE_MAP_POSITIVE_X+ne:s.TEXTURE_2D,Ie=w.depthTexture.format===Cs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===vs)Ee(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ie,le,Pe,0,ce):s.framebufferTexture2D(s.FRAMEBUFFER,Ie,le,Pe,0);else if(w.depthTexture.format===Cs)Ee(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ie,le,Pe,0,ce):s.framebufferTexture2D(s.FRAMEBUFFER,Ie,le,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qe(P){let w=n.get(P),ne=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let Me=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Me){let de=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Me.removeEventListener("dispose",de)};Me.addEventListener("dispose",de),w.__depthDisposeCallback=de}w.__boundDepthTexture=Me}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(ne)for(let Me=0;Me<6;Me++)We(w.__webglFramebuffer[Me],P,Me);else P.texture.mipmaps.length>0?We(w.__webglFramebuffer[0],P,0):We(w.__webglFramebuffer,P,0);else if(ne){w.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[Me]),w.__webglDepthbuffer[Me]===void 0)w.__webglDepthbuffer[Me]=s.createRenderbuffer(),Ge(w.__webglDepthbuffer[Me],P,!1);else{let de=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,De=w.__webglDepthbuffer[Me];s.bindRenderbuffer(s.RENDERBUFFER,De),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,De)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Ge(w.__webglDepthbuffer,P,!1);else{let de=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,De=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,De),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,De)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ct(P,w,ne){let Me=n.get(P);w!==void 0&&ye(Me.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ne!==void 0&&qe(P)}function ft(P){let w=P.texture,ne=n.get(P),Me=n.get(w);P.addEventListener("dispose",V),R(P);let de=P.textures,De=P.isWebGLCubeRenderTarget===!0,Pe=de.length>1;if(Pe||(Me.__webglTexture===void 0&&(Me.__webglTexture=s.createTexture()),Me.__version=w.version,a.memory.textures++),De){ne.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(w.mipmaps.length>0){ne.__webglFramebuffer[ce]=[];for(let le=0;le<w.mipmaps.length;le++)ne.__webglFramebuffer[ce][le]=s.createFramebuffer()}else ne.__webglFramebuffer[ce]=s.createFramebuffer()}else{if(w.mipmaps.length>0){ne.__webglFramebuffer=[];for(let ce=0;ce<w.mipmaps.length;ce++)ne.__webglFramebuffer[ce]=s.createFramebuffer()}else ne.__webglFramebuffer=s.createFramebuffer();if(Pe)for(let ce=0,le=de.length;ce<le;ce++){let Ie=n.get(de[ce]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&Ee(P)===!1){ne.__webglMultisampledFramebuffer=s.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let ce=0;ce<de.length;ce++){let le=de[ce];ne.__webglColorRenderbuffer[ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ne.__webglColorRenderbuffer[ce]);let Ie=r.convert(le.format,le.colorSpace),Ye=r.convert(le.type),O=T(le.internalFormat,Ie,Ye,le.normalized,le.colorSpace,P.isXRRenderTarget===!0),ae=vt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,O,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,ne.__webglColorRenderbuffer[ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(ne.__webglDepthRenderbuffer=s.createRenderbuffer(),Ge(ne.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(De){t.bindTexture(s.TEXTURE_CUBE_MAP,Me.__webglTexture),te(s.TEXTURE_CUBE_MAP,w);for(let ce=0;ce<6;ce++)if(w.mipmaps.length>0)for(let le=0;le<w.mipmaps.length;le++)ye(ne.__webglFramebuffer[ce][le],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,le);else ye(ne.__webglFramebuffer[ce],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);S(w)?v(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let ce=0,le=de.length;ce<le;ce++){let Ie=de[ce],Ye=n.get(Ie),O=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(O=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(O,Ye.__webglTexture),te(O,Ie),ye(ne.__webglFramebuffer,P,Ie,s.COLOR_ATTACHMENT0+ce,O,0),S(Ie)&&v(O)}t.unbindTexture()}else{let ce=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ce=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,Me.__webglTexture),te(ce,w),w.mipmaps.length>0)for(let le=0;le<w.mipmaps.length;le++)ye(ne.__webglFramebuffer[le],P,w,s.COLOR_ATTACHMENT0,ce,le);else ye(ne.__webglFramebuffer,P,w,s.COLOR_ATTACHMENT0,ce,0);S(w)?v(ce):w.mipmaps.length>0&&s.texParameteri(ce,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&qe(P)}function G(P){let w=P.textures;for(let ne=0,Me=w.length;ne<Me;ne++){let de=w[ne];if(S(de)&&de.mipmapsAutoUpdate===!0){let De=E(P),Pe=n.get(de).__webglTexture;t.bindTexture(De,Pe),v(De),t.unbindTexture()}}}let Tt=[];function Be(P){if(P.samples>0){if(Ee(P)===!1){let w=P.textures,ne=P.width,Me=P.height,de=s.COLOR_BUFFER_BIT,De=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=n.get(P),ce=w.length>1;if(ce)for(let Ie=0;Ie<w.length;Ie++)t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ie=0;Ie<w.length;Ie++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(de|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(de|=s.STENCIL_BUFFER_BIT)),ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ie]);let Ye=n.get(w[Ie]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ye,0)}s.blitFramebuffer(0,0,ne,Me,0,0,ne,Me,de,s.NEAREST),l===!0&&(Tt.length=0,Tt.push(s.COLOR_ATTACHMENT0+Ie),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Tt.push(De),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Tt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ce)for(let Ie=0;Ie<w.length;Ie++){t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ie]);let Ye=n.get(w[Ie]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,Ye,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let w=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function vt(P){return Math.min(i.maxSamples,P.samples)}function Ee(P){let w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Vt(P){let w=a.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function ot(P,w){let ne=P.colorSpace,Me=P.format,de=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||ne!==Go&&ne!==js&&(It.getTransfer(ne)===Xt?(Me!==us||de!==xi)&&pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",ne)),w}function Ke(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Fe,this.resetTextureUnits=W,this.getTextureUnits=$,this.setTextureUnits=Z,this.setTexture2D=me,this.setTexture2DArray=Ue,this.setTexture3D=Je,this.setTextureCube=Re,this.rebindTextures=ct,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Ee,this.dispose=q}function cS(s,e){function t(n,i=js){let r,a=It.getTransfer(i);if(n===xi)return s.UNSIGNED_BYTE;if(n===vu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===yu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ef)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===tf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===jd)return s.BYTE;if(n===Qd)return s.SHORT;if(n===to)return s.UNSIGNED_SHORT;if(n===xu)return s.INT;if(n===ls)return s.UNSIGNED_INT;if(n===hi)return s.FLOAT;if(n===cs)return s.HALF_FLOAT;if(n===nf)return s.ALPHA;if(n===sf)return s.RGB;if(n===us)return s.RGBA;if(n===vs)return s.DEPTH_COMPONENT;if(n===Cs)return s.DEPTH_STENCIL;if(n===Mu)return s.RED;if(n===Su)return s.RED_INTEGER;if(n===yr)return s.RG;if(n===bu)return s.RG_INTEGER;if(n===Eu)return s.RGBA_INTEGER;if(n===gl||n===_l||n===xl||n===vl)if(a===Xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_l)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tu||n===wu||n===Au||n===Ru)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Au)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ru)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cu||n===Pu||n===Iu||n===Lu||n===Du||n===yl||n===Nu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cu||n===Pu)return a===Xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Iu)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Lu)return r.COMPRESSED_R11_EAC;if(n===Du)return r.COMPRESSED_SIGNED_R11_EAC;if(n===yl)return r.COMPRESSED_RG11_EAC;if(n===Nu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fu||n===Uu||n===Ou||n===Bu||n===zu||n===ku||n===Hu||n===Gu||n===Vu||n===Wu||n===Xu||n===qu||n===Yu||n===$u)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fu)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uu)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ou)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bu)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zu)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ku)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hu)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gu)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vu)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wu)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xu)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qu)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yu)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$u)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zu||n===Ju||n===Ku)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Zu)return a===Xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ju)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ku)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ju||n===Qu||n===Ml||n===eh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ju)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var uS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Lf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ci({vertexShader:uS,fragmentShader:hS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Df=class extends ys{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Lf,p={},M=t.getContextAttributes(),S=null,v=null,E=[],T=[],x=new we,b=null,R=null,C=new qn;C.viewport=new nn;let L=new qn;L.viewport=new nn;let V=[C,L],D=new pu,U=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let me=E[J];return me===void 0&&(me=new ka,E[J]=me),me.getTargetRaySpace()},this.getControllerGrip=function(J){let me=E[J];return me===void 0&&(me=new ka,E[J]=me),me.getGripSpace()},this.getHand=function(J){let me=E[J];return me===void 0&&(me=new ka,E[J]=me),me.getHandSpace()};function ee(J){let me=T.indexOf(J.inputSource);if(me===-1)return;let Ue=E[me];Ue!==void 0&&(Ue.update(J.inputSource,J.frame,c||a),Ue.dispatchEvent({type:J.type,data:J.inputSource}))}function X(){i.removeEventListener("select",ee),i.removeEventListener("selectstart",ee),i.removeEventListener("selectend",ee),i.removeEventListener("squeeze",ee),i.removeEventListener("squeezestart",ee),i.removeEventListener("squeezeend",ee),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",re);for(let J=0;J<E.length;J++){let me=T[J];me!==null&&(T[J]=null,E[J].disconnect(me))}U=null,q=null,m.reset();for(let J in p)delete p[J];if(e.setRenderTarget(S),f=null,h=null,d=null,i=null,v=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),R!==null){let J=R.camera;J.fov=R.fov,J.zoom=R.zoom,J.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",ee),i.addEventListener("selectstart",ee),i.addEventListener("selectend",ee),i.addEventListener("squeeze",ee),i.addEventListener("squeezestart",ee),i.addEventListener("squeezeend",ee),i.addEventListener("end",X),i.addEventListener("inputsourceschange",re),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,Je=null,Re=null;M.depth&&(Re=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=M.stencil?Cs:vs,Je=M.stencil?Yr:ls);let Ve={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ve),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new wi(h.textureWidth,h.textureHeight,{format:us,type:xi,depthTexture:new Zs(h.textureWidth,h.textureHeight,Je,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ue={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Ue),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new wi(f.framebufferWidth,f.framebufferHeight,{format:us,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Fe.setContext(i),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(J){for(let me=0;me<J.removed.length;me++){let Ue=J.removed[me],Je=T.indexOf(Ue);Je>=0&&(T[Je]=null,E[Je].disconnect(Ue))}for(let me=0;me<J.added.length;me++){let Ue=J.added[me],Je=T.indexOf(Ue);if(Je===-1){for(let Ve=0;Ve<E.length;Ve++)if(Ve>=T.length){T.push(Ue),Je=Ve;break}else if(T[Ve]===null){T[Ve]=Ue,Je=Ve;break}if(Je===-1)break}let Re=E[Je];Re&&Re.connect(Ue)}}function N(J,me){me===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(me.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let me=J.near,Ue=J.far;m.texture!==null&&(m.depthNear>0&&(me=m.depthNear),m.depthFar>0&&(Ue=m.depthFar)),D.near=L.near=C.near=me,D.far=L.far=C.far=Ue,(U!==D.near||q!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,q=D.far),D.layers.mask=J.layers.mask|6,C.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let Je=J.parent,Re=D.cameras;N(D,Je);for(let Ve=0;Ve<Re.length;Ve++)N(Re[Ve],Je);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&J.isPerspectiveCamera&&(R={camera:J,fov:J.fov,zoom:J.zoom}),W(J,D,Je)};function W(J,me,Ue){Ue===null?J.matrix.copy(me.matrixWorld):(J.matrix.copy(Ue.matrixWorld),J.matrix.invert(),J.matrix.multiply(me.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(me.projectionMatrix),J.projectionMatrixInverse.copy(me.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ba*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(J){return p[J]};let $=null;function Z(J,me){if(u=me.getViewerPose(c||a),g=me,u!==null){let Ue=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Je=!1;Ue.length!==D.cameras.length&&(D.cameras.length=0,Je=!0);for(let Oe=0;Oe<Ue.length;Oe++){let te=Ue[Oe],K=null;if(f!==null)K=f.getViewport(te);else{let ie=d.getViewSubImage(h,te);K=ie.viewport,Oe===0&&(e.setRenderTargetTextures(v,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(v))}let z=V[Oe];z===void 0&&(z=new qn,z.layers.enable(Oe),z.viewport=new nn,V[Oe]=z),z.matrix.fromArray(te.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(te.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(K.x,K.y,K.width,K.height),Oe===0&&(D.matrix.copy(z.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Je===!0&&D.cameras.push(z)}let Re=i.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Oe=d.getDepthInformation(Ue[0]);Oe&&Oe.isValid&&Oe.texture&&m.init(Oe,i.renderState)}if(Re&&Re.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let Oe=0;Oe<Ue.length;Oe++){let te=Ue[Oe].camera;if(te){let K=p[te];K||(K=new Qo,p[te]=K);let z=d.getCameraImage(te);K.sourceTexture=z}}}}for(let Ue=0;Ue<E.length;Ue++){let Je=T[Ue],Re=E[Ue];Je!==null&&Re!==void 0&&Re.update(Je,me,c||a)}$&&$(J,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),g=null}let Fe=new q0;Fe.setAnimationLoop(Z),this.setAnimationLoop=function(J){$=J},this.dispose=function(){}}},dS=new zt,ng=new xt;ng.set(-1,0,0,0,1,0,0,0,1);function fS(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,pf(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,S,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ui&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ui&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),S=M.envMap,v=M.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(dS.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ng),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ui&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function pS(s,e,t,n){let i={},r={};function a(M,S){let v=S.program;n.uniformBlockBinding(M,v,i[M.id])}function o(M,S){let v=i[M.id];v===void 0&&(g(M),v=l(M),i[M.id]=v,M.addEventListener("dispose",m));let E=S.program;n.updateUBOMapping(M,E);let T=e.render.frame;r[M.id]!==T&&(c(M),r[M.id]=T)}function l(M){let S=s.createBuffer(),v=M.__size,E=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,v,E),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(M){let S=i[M.id],v=M.uniforms,E=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let T=0,x=v.length;T<x;T++){let b=v[T];if(Array.isArray(b))for(let R=0,C=b.length;R<C;R++)u(b[R],T,R,E);else u(b,T,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(M,S,v,E){if(h(M,S,v,E)===!0){let T=M.__offset,x=M.value;if(Array.isArray(x)){let b=0;for(let R=0;R<x.length;R++){let C=x[R],L=_(C,!0);d(C,M.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,M.__data)}}function d(M,S,v){typeof M=="number"||typeof M=="boolean"?S[v]=M:M.isMatrix3?(S[v]=M.elements[0],S[v+1]=M.elements[1],S[v+2]=M.elements[2],S[v+3]=0,S[v+4]=M.elements[3],S[v+5]=M.elements[4],S[v+6]=M.elements[5],S[v+7]=0,S[v+8]=M.elements[6],S[v+9]=M.elements[7],S[v+10]=M.elements[8],S[v+11]=0):ArrayBuffer.isView(M)?S.set(M.subarray(0,S.length-v),v):M.toArray(S,v)}function h(M,S,v,E){let T=M.value,x=S+"_"+v;if(Array.isArray(T)){E[x]===void 0&&(E[x]=[]);let b=E[x],R=!1;for(let C=0;C<T.length;C++)f(T[C],b,C)===!0&&(R=!0);return R}return f(T,E,x)}function f(M,S,v){if(S[v]===void 0)return typeof M=="number"||typeof M=="boolean"?S[v]=M:ArrayBuffer.isView(M)?S[v]=M.slice():S[v]=M.clone(),!0;{let E=S[v];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return S[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function g(M){let S=M.uniforms,v=0,E=16;for(let x=0,b=S.length;x<b;x++){let R=Array.isArray(S[x])?S[x]:[S[x]];for(let C=0,L=R.length;C<L;C++){let V=R[C],D=Array.isArray(V.value)?V.value:[V.value],U=Array.isArray(S[x])||Array.isArray(V.value),q=v;for(let X=0,re=D.length;X<re;X++){let N=D[X],W=_(N,U),$=v%E,Z=$%W.boundary,Fe=$+Z;v+=Z,Fe!==0&&E-Fe<W.storage&&(v+=E-Fe),X===0&&(q=v),v+=W.storage}let ee=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new ee((v-q)/Float32Array.BYTES_PER_ELEMENT),V.__offset=q}}let T=v%E;return T>0&&(v+=E-T),M.__size=v,M.__cache={},this}function _(M,S){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):pt("WebGLRenderer: Unsupported uniform value type.",M),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(M){let S=M.target;S.removeEventListener("dispose",m),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function p(){for(let M in i)s.deleteBuffer(i[M]);i={},r={}}return{bind:a,update:o,dispose:p}}var mS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ps=null;function gS(){return Ps===null&&(Ps=new Zo(mS,16,16,yr,cs),Ps.name="DFG_LUT",Ps.minFilter=li,Ps.magFilter=li,Ps.wrapS=_s,Ps.wrapT=_s,Ps.generateMipmaps=!1,Ps.needsUpdate=!0),Ps}var so=class{constructor(e={}){let{canvas:t=d0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=xi}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=f,m=new Set([Eu,bu,Su]),p=new Set([xi,ls,to,Yr,vu,yu]),M=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,x=[],b=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,V=null,D=null,U=null,q=null;this._outputColorSpace=fn;let ee=0,X=0,re=null,N=-1,W=null,$=new nn,Z=new nn,Fe=null,J=new yt(0),me=0,Ue=t.width,Je=t.height,Re=1,Ve=null,Ze=null,Oe=new nn(0,0,Ue,Je),te=new nn(0,0,Ue,Je),K=!1,z=new dr,ie=new Yc,j=!1,ve=!1,ye=new zt,Ge=new k,We=new nn,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function ft(){return re===null?Re:1}let G=n;function Tt(y,A){return t.getContext(y,A)}let Be,vt,Ee,Vt,ot,Ke,P,w,ne,Me,de,De,Pe,ce,le,Ie,Ye,O,ae,xe,Ce,ze,Le;try{let y={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",Y,!1),t.addEventListener("webglcontextcreationerror",se,!1),G===null){let A="webgl2";if(G=Tt(A,y),G===null)throw Tt(A)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(y){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Y,!1),t.removeEventListener("webglcontextcreationerror",se,!1),mt("WebGLRenderer: "+y.message),y}function st(){Be=new AM(G),Be.init(),Ce=new cS(G,Be),vt=new gM(G,Be,e,Ce),Ee=new oS(G,Be),vt.reversedDepthBuffer&&h&&Ee.buffers.depth.setReversed(!0),D=G.createFramebuffer(),U=G.createFramebuffer(),q=G.createFramebuffer(),Vt=new PM(G),ot=new Y2,Ke=new lS(G,Be,Ee,ot,vt,Ce,Vt),P=new wM(C),w=new Cx(G),ze=new pM(G,w),ne=new RM(G,w,Vt,ze),Me=new LM(G,ne,w,ze,Vt),O=new IM(G,vt,Ke),le=new _M(ot),de=new q2(C,P,Be,vt,ze,le),De=new fS(C,ot),Pe=new Z2,ce=new tS(Be),Ye=new fM(C,P,Ee,Me,g,l),Ie=new aS(C,Me,vt),Le=new pS(G,Vt,vt,Ee),ae=new mM(G,Be,Vt),xe=new CM(G,Be,Vt),Vt.programs=de.programs,C.capabilities=vt,C.extensions=Be,C.properties=ot,C.renderLists=Pe,C.shadowMap=Ie,C.state=Ee,C.info=Vt}_!==xi&&(R=new NM(_,t.width,t.height,o,i,r));let ge=new Df(C,G);this.xr=ge,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let y=Be.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Be.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(y){y===void 0||y===Re||(Re=y,this.setSize(Ue,Je,!1))},this.getSize=function(y){return y.set(Ue,Je)},this.setSize=function(y,A,B=!0){if(ge.isPresenting){pt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ue=y,Je=A,t.width=Math.floor(y*Re),t.height=Math.floor(A*Re),B===!0&&(t.style.width=y+"px",t.style.height=A+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,y,A)},this.getDrawingBufferSize=function(y){return y.set(Ue*Re,Je*Re).floor()},this.setDrawingBufferSize=function(y,A,B){Ue=y,Je=A,Re=B,t.width=Math.floor(y*B),t.height=Math.floor(A*B),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,y,A)},this.setEffects=function(y){if(_===xi){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let A=0;A<y.length;A++)if(y[A].isOutputPass===!0){pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy($)},this.getViewport=function(y){return y.copy(Oe)},this.setViewport=function(y,A,B,I){y.isVector4?Oe.set(y.x,y.y,y.z,y.w):Oe.set(y,A,B,I),Ee.viewport($.copy(Oe).multiplyScalar(ft()).round())},this.getScissor=function(y){return y.copy(te)},this.setScissor=function(y,A,B,I){y.isVector4?te.set(y.x,y.y,y.z,y.w):te.set(y,A,B,I),Ee.scissor(Z.copy(te).multiplyScalar(ft()).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(y){Ee.setScissorTest(K=y)},this.setOpaqueSort=function(y){Ve=y},this.setTransparentSort=function(y){Ze=y},this.getClearColor=function(y){return y.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(y=!0,A=!0,B=!0){let I=0;if(y){let H=!1;if(re!==null){let pe=re.texture.format;H=m.has(pe)}if(H){let pe=re.texture.type,Ae=p.has(pe),Se=Ye.getClearColor(),Ne=Ye.getClearAlpha(),nt=Se.r,ue=Se.g,Te=Se.b;Ae?(M[0]=nt,M[1]=ue,M[2]=Te,M[3]=Ne,G.clearBufferuiv(G.COLOR,0,M)):(S[0]=nt,S[1]=ue,S[2]=Te,S[3]=Ne,G.clearBufferiv(G.COLOR,0,S))}else I|=G.COLOR_BUFFER_BIT}A&&(I|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),B&&(I|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I!==0&&G.clear(I)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),V=y},this.dispose=function(){t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Y,!1),t.removeEventListener("webglcontextcreationerror",se,!1),R!==null&&R.dispose(),Ye.dispose(),Pe.dispose(),ce.dispose(),Ke.dispose(),ot.dispose(),P.dispose(),Me.dispose(),ne.dispose(),ze.dispose(),Le.dispose(),de.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Zt),ge.removeEventListener("sessionend",Wn),hn.stop()};function rt(y){y.preventDefault(),Xo("WebGLRenderer: Context Lost."),L=!0}function Y(){Xo("WebGLRenderer: Context Restored."),L=!1;let y=Vt.autoReset,A=Ie.enabled,B=Ie.autoUpdate,I=Ie.needsUpdate,H=Ie.type;st(),Vt.autoReset=y,Ie.enabled=A,Ie.autoUpdate=B,Ie.needsUpdate=I,Ie.type=H}function se(y){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function fe(y){let A=y.target;A.removeEventListener("dispose",fe),Xe(A)}function Xe(y){bt(y),ot.remove(y)}function bt(y){let A=ot.get(y).programs;A!==void 0&&(A.forEach(function(B){de.releaseProgram(B)}),(y.isShaderMaterial||y.isNodeMaterial)&&de.releaseShaderCache(y))}this.renderBufferDirect=function(y,A,B,I,H,pe){A===null&&(A=qe);let Ae=H.isMesh&&H.matrixWorld.determinantAffine()<0,Se=Un(y,A,B,I,H);Ee.setMaterial(I,Ae);let Ne=B.index,nt=1;if(I.wireframe===!0){if(Ne=ne.getWireframeAttribute(B),Ne===void 0)return;nt=2}let ue=B.drawRange,Te=B.attributes.position,be=ue.start*nt,tt=(ue.start+ue.count)*nt;pe!==null&&(be=Math.max(be,pe.start*nt),tt=Math.min(tt,(pe.start+pe.count)*nt)),Ne!==null?(be=Math.max(be,0),tt=Math.min(tt,Ne.count)):Te!=null&&(be=Math.max(be,0),tt=Math.min(tt,Te.count));let gt=tt-be;if(gt<0||gt===1/0)return;ze.setup(H,I,Se,B,Ne);let ht,_t=ae;if(Ne!==null&&(ht=w.get(Ne),_t=xe,_t.setIndex(ht)),H.isMesh)I.wireframe===!0?(Ee.setLineWidth(I.wireframeLinewidth*ft()),_t.setMode(G.LINES)):_t.setMode(G.TRIANGLES);else if(H.isLine){let gn=I.linewidth;gn===void 0&&(gn=1),Ee.setLineWidth(gn*ft()),H.isLineSegments?_t.setMode(G.LINES):H.isLineLoop?_t.setMode(G.LINE_LOOP):_t.setMode(G.LINE_STRIP)}else H.isPoints?_t.setMode(G.POINTS):H.isSprite&&_t.setMode(G.TRIANGLES);if(H.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))_t.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let gn=H._multiDrawStarts,et=H._multiDrawCounts,Rn=H._multiDrawCount,Dt=Ne?w.get(Ne).bytesPerElement:1,zi=ot.get(I).currentProgram.getUniforms();for(let Cn=0;Cn<Rn;Cn++)zi.setValue(G,"_gl_DrawID",Cn),_t.render(gn[Cn]/Dt,et[Cn])}else if(H.isInstancedMesh)_t.renderInstances(be,gt,H.count);else if(B.isInstancedBufferGeometry){let gn=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,et=Math.min(B.instanceCount,gn);_t.renderInstances(be,gt,et)}else _t.render(be,gt)};function on(y,A,B,I){V!==null&&y.isNodeMaterial&&V.setObject(I,y),j===!0&&le.setState(y,B,!1),y.transparent===!0&&y.side===_i&&y.forceSinglePass===!1?(y.side=ui,y.needsUpdate=!0,Lt(y,A,I),y.side=xr,y.needsUpdate=!0,Lt(y,A,I),y.side=_i):Lt(y,A,I)}this.compile=function(y,A,B=null){B===null&&(B=y),V!==null&&V.renderStart(y,A,B),T=ce.get(B),T.init(A),b.push(T),B.traverseVisible(function(H){H.isLight&&H.layers.test(A.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),y!==B&&y.traverseVisible(function(H){H.isLight&&H.layers.test(A.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),T.setupLights(),V!==null&&V.updateLights(T.state.lightsArray),ve=this.localClippingEnabled,j=le.init(this.clippingPlanes,ve),j===!0&&le.setGlobalState(this.clippingPlanes,A),V!==null&&Ie.render(T.state.shadowsArray,B,A);let I=new Set;return y.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let pe=H.material;if(pe)if(Array.isArray(pe))for(let Ae=0;Ae<pe.length;Ae++){let Se=pe[Ae];on(Se,B,A,H),I.add(Se)}else on(pe,B,A,H),I.add(pe)}),T=b.pop(),V!==null&&V.renderEnd(),I},this.compileAsync=function(y,A,B=null){let I=this.compile(y,A,B);return new Promise(H=>{function pe(){if(I.forEach(function(Ae){let Ne=ot.get(Ae).currentProgram;(Ne===void 0||Ne.isReady())&&I.delete(Ae)}),I.size===0){H(y);return}setTimeout(pe,10)}Be.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let en=null;function Mt(y){en&&en(y)}function Zt(){hn.stop()}function Wn(){hn.start()}let hn=new q0;hn.setAnimationLoop(Mt),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(y){en=y,ge.setAnimationLoop(y),y===null?hn.stop():hn.start()},ge.addEventListener("sessionstart",Zt),ge.addEventListener("sessionend",Wn),this.render=function(y,A){if(A!==void 0&&A.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;V!==null&&V.renderStart(y,A);let B=ge.enabled===!0&&ge.isPresenting===!0,I=R!==null&&(re===null||B)&&R.begin(C,re);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(A),A=ge.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,A,re),T=ce.get(y,b.length),T.init(A),T.state.textureUnits=Ke.getTextureUnits(),b.push(T),ye.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),A.isArrayCamera?ie.setFromArrayCamera(A):z.setFromProjectionMatrix(ye,Gi,A.reversedDepth),ve=this.localClippingEnabled,j=le.init(this.clippingPlanes,ve),E=Pe.get(y,x.length),E.init(),x.push(E),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){let Ae=C.xr.getDepthSensingMesh();Ae!==null&&An(Ae,A,-1/0,C.sortObjects)}An(y,A,0,C.sortObjects),E.finish(),V!==null&&V.updateLights(T.state.lightsArray),C.sortObjects===!0&&E.sort(Ve,Ze),ct=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,ct&&Ye.addToRenderList(E,y),this.info.autoReset===!0&&this.info.reset(),j===!0&&le.beginShadows();let H=T.state.shadowsArray;if(Ie.render(H,y,A),j===!0&&le.endShadows(),(I&&R.hasRenderPass())===!1){let Ae=E.opaque,Se=E.transmissive;if(T.setupLights(),A.isArrayCamera){let Ne=A.cameras;if(Se.length>0)for(let nt=0,ue=Ne.length;nt<ue;nt++){let Te=Ne[nt];Bi(Ae,Se,y,Te)}ct&&Ye.render(y);for(let nt=0,ue=Ne.length;nt<ue;nt++){let Te=Ne[nt];Oi(E,y,Te,Te.viewport)}}else Se.length>0&&Bi(Ae,Se,y,A),ct&&Ye.render(y),Oi(E,y,A)}re!==null&&X===0&&(Ke.updateMultisampleRenderTarget(re),Ke.updateRenderTargetMipmap(re)),I&&R.end(C),y.isScene===!0&&y.onAfterRender(C,y,A),ze.resetDefaultState(),N=-1,W=null,b.pop(),b.length>0?(T=b[b.length-1],Ke.setTextureUnits(T.state.textureUnits),j===!0&&le.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,V!==null&&V.renderEnd()};function An(y,A,B,I){if(y.visible===!1)return;if(y.layers.test(A.layers)){if(y.isGroup)B=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(A);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){let Ae=A.isArrayCamera?ie:z;if(!y.frustumCulled||y.intersectsFrustum(Ae)){I&&We.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ye);let Se=Me.update(y),Ne=y.material;Ne.visible&&E.push(y,Se,Ne,B,We.z,null,A)}}else if(y.isMesh||y.isLine||y.isPoints){let Ae=A.isArrayCamera?ie:z;if(!y.frustumCulled||y.intersectsFrustum(Ae)){let Se=Me.update(y),Ne=y.material;if(I&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),We.copy(y.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),We.copy(Se.boundingSphere.center)),We.applyMatrix4(y.matrixWorld).applyMatrix4(ye)),Array.isArray(Ne)){let nt=Se.groups;for(let ue=0,Te=nt.length;ue<Te;ue++){let be=nt[ue],tt=Ne[be.materialIndex];tt&&tt.visible&&E.push(y,Se,tt,B,We.z,be,A)}}else Ne.visible&&E.push(y,Se,Ne,B,We.z,null,A)}}}let pe=y.children;for(let Ae=0,Se=pe.length;Ae<Se;Ae++)An(pe[Ae],A,B,I)}function Oi(y,A,B,I){let{opaque:H,transmissive:pe,transparent:Ae}=y;T.setupLightsView(B),j===!0&&le.setGlobalState(C.clippingPlanes,B),I&&Ee.viewport($.copy(I)),H.length>0&&ke(H,A,B),pe.length>0&&ke(pe,A,B),Ae.length>0&&ke(Ae,A,B),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Bi(y,A,B,I){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[I.id]===void 0){let be=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[I.id]=new wi(1,1,{generateMipmaps:!0,type:be?cs:xi,minFilter:qr,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:It.workingColorSpace})}let pe=T.state.transmissionRenderTarget[I.id],Ae=I.viewport||$;pe.setSize(Ae.z*C.transmissionResolutionScale,Ae.w*C.transmissionResolutionScale);let Se=C.getRenderTarget(),Ne=C.getActiveCubeFace(),nt=C.getActiveMipmapLevel();C.setRenderTarget(pe),C.getClearColor(J),me=C.getClearAlpha(),me<1&&C.setClearColor(16777215,.5),C.clear(),ct&&Ye.render(B);let ue=C.toneMapping;C.toneMapping=Rs;let Te=I.viewport;if(I.viewport!==void 0&&(I.viewport=void 0),T.setupLightsView(I),j===!0&&le.setGlobalState(C.clippingPlanes,I),ke(y,B,I),Ke.updateMultisampleRenderTarget(pe),Ke.updateRenderTargetMipmap(pe),Be.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let tt=0,gt=A.length;tt<gt;tt++){let ht=A[tt],{object:_t,geometry:gn,material:et,group:Rn}=ht;if(et.side===_i&&_t.layers.test(I.layers)){let Dt=et.side;et.side=ui,et.needsUpdate=!0,kt(_t,B,I,gn,et,Rn),et.side=Dt,et.needsUpdate=!0,be=!0}}be===!0&&(Ke.updateMultisampleRenderTarget(pe),Ke.updateRenderTargetMipmap(pe))}C.setRenderTarget(Se,Ne,nt),C.setClearColor(J,me),Te!==void 0&&(I.viewport=Te),C.toneMapping=ue}function ke(y,A,B){let I=A.isScene===!0?A.overrideMaterial:null;for(let H=0,pe=y.length;H<pe;H++){let Ae=y[H],{object:Se,geometry:Ne,group:nt}=Ae,ue=Ae.material;ue.allowOverride===!0&&I!==null&&(ue=I),Se.layers.test(B.layers)&&kt(Se,A,B,Ne,ue,nt)}}function kt(y,A,B,I,H,pe){V!==null&&H.isNodeMaterial&&V.setObject(y,H),y.onBeforeRender(C,A,B,I,H,pe),y.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),H.onBeforeRender(C,A,B,I,y,pe),H.transparent===!0&&H.side===_i&&H.forceSinglePass===!1?(H.side=ui,H.needsUpdate=!0,C.renderBufferDirect(B,A,I,H,y,pe),H.side=xr,H.needsUpdate=!0,C.renderBufferDirect(B,A,I,H,y,pe),H.side=_i):C.renderBufferDirect(B,A,I,H,y,pe),y.onAfterRender(C,A,B,I,H,pe)}function Qe(y){let A=0;for(let B of y)B.texture!==null&&A++;return A}function Lt(y,A,B){A.isScene!==!0&&(A=qe);let I=ot.get(y),H=T.state.lights,pe=T.state.shadowsArray,Ae=H.state.version,Se=de.getParameters(y,H.state,pe,A,B,T.state.lightProbeGridArray),Ne=de.getProgramCacheKey(Se),nt=I.programs;I.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,I.fog=A.fog;let ue=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;I.envMap=P.get(y.envMap||I.environment,ue),I.envMapRotation=I.environment!==null&&y.envMap===null?A.environmentRotation:y.envMapRotation,nt===void 0&&(y.addEventListener("dispose",fe),nt=new Map,I.programs=nt,I.programVariants=new Map);let Te=nt.get(Ne);if(Te!==void 0){if(I.currentProgram===Te&&I.lightsStateVersion===Ae)return Jt(y,Se),Te}else Se.uniforms=de.getUniforms(y),V!==null&&y.isNodeMaterial&&V.build(y,B,Se),y.onBeforeCompile(Se,C),Te=de.acquireProgram(Se,Ne),nt.set(Ne,Te),I.uniforms=Se.uniforms;let be=I.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(be.clippingPlanes=le.uniform),Jt(y,Se),I.needsLights=F(y),I.lightsStateVersion=Ae,I.needsLights&&(be.ambientLightColor.value=H.state.ambient,be.sunLights.value=H.state.sun,be.sunLightShadows.value=H.state.sunShadow,be.directionalLights.value=H.state.directional,be.directionalLightShadows.value=H.state.directionalShadow,be.spotLights.value=H.state.spot,be.spotLightShadows.value=H.state.spotShadow,be.rectAreaLights.value=H.state.rectArea,be.ltc_1.value=H.state.rectAreaLTC1,be.ltc_2.value=H.state.rectAreaLTC2,be.pointLights.value=H.state.point,be.pointLightShadows.value=H.state.pointShadow,be.hemisphereLights.value=H.state.hemi,be.sunShadowMatrix.value=H.state.sunShadowMatrix,be.sunShadowCascade.value=H.state.sunShadowCascade,be.directionalShadowMatrix.value=H.state.directionalShadowMatrix,be.spotLightMatrix.value=H.state.spotLightMatrix,be.spotLightMap.value=H.state.spotLightMap,be.pointShadowMatrix.value=H.state.pointShadowMatrix),I.numLightProbeGrids=Qe(T.state.lightProbeGridArray),I.currentProgram=Te,I.uniformsList=null,Te}function ln(y,A,B,I,H){let pe=ot.get(y),Ae=pe.currentProgram.id+","+I+","+H,Se=pe.programVariants.get(Ae);return Se===void 0?(Se=Lt(y,A,B),pe.programVariants.set(Ae,Se)):(pe.currentProgram=Se,pe.uniformsList=null,pe.outputColorSpace=I,pe.toneMapping=H),Se}function tn(y){if(y.uniformsList===null){let A=y.currentProgram.getUniforms();y.uniformsList=no.seqWithValue(A.seq,y.uniforms)}return y.uniformsList}function Jt(y,A){let B=ot.get(y);B.outputColorSpace=A.outputColorSpace,B.batching=A.batching,B.batchingColor=A.batchingColor,B.instancing=A.instancing,B.instancingColor=A.instancingColor,B.instancingMorph=A.instancingMorph,B.skinning=A.skinning,B.morphTargets=A.morphTargets,B.morphNormals=A.morphNormals,B.morphColors=A.morphColors,B.morphTargetsCount=A.morphTargetsCount,B.numClippingPlanes=A.numClippingPlanes,B.numIntersection=A.numClipIntersection,B.vertexAlphas=A.vertexAlphas,B.vertexTangents=A.vertexTangents,B.toneMapping=A.toneMapping}function Un(y,A,B,I,H){A.isScene!==!0&&(A=qe),Ke.resetTextureUnits();let pe=A.fog,Ae=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?A.environment:null,Se=re===null?C.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:It.workingColorSpace,Ne=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,nt=P.get(I.envMap||Ae,Ne),ue=I.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Te=!!B.attributes.tangent&&(!!I.normalMap||I.anisotropy>0),be=!!B.morphAttributes.position,tt=!!B.morphAttributes.normal,gt=!!B.morphAttributes.color,ht=Rs;I.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(ht=C.toneMapping);let _t=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,gn=_t!==void 0?_t.length:0,et=ot.get(I),Rn=T.state.lights;if(j===!0&&(ve===!0||y!==W)){let Ht=y===W&&I.id===N;le.setState(I,y,Ht)}let Dt=!1,zi=!1;I.version===et.__version?et.needsLights&&et.lightsStateVersion!==Rn.state.version||H.isBatchedMesh&&et.batching===!1||!H.isBatchedMesh&&et.batching===!0||H.isBatchedMesh&&et.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&et.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&et.instancing===!1||!H.isInstancedMesh&&et.instancing===!0||H.isSkinnedMesh&&et.skinning===!1||!H.isSkinnedMesh&&et.skinning===!0||H.isInstancedMesh&&et.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&et.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&et.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&et.instancingMorph===!1&&H.morphTexture!==null||et.envMap!==nt||I.fog===!0&&et.fog!==pe||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==le.numPlanes||et.numIntersection!==le.numIntersection)||et.vertexAlphas!==ue||et.vertexTangents!==Te||et.morphTargets!==be||et.morphNormals!==tt||et.morphColors!==gt||et.morphTargetsCount!==gn||et.numLightProbeGrids!==Qe(T.state.lightProbeGridArray)?Dt=!0:(et.outputColorSpace!==Se||et.toneMapping!==ht)&&(zi=!0):(Dt=!0,et.__version=I.version);let Cn=et.currentProgram;(Dt===!0||zi===!0)&&(Cn=zi===!0?ln(I,A,H,Se,ht):Lt(I,A,H),V&&I.isNodeMaterial&&V.onUpdateProgram(I,Cn,et));let Hs=!1,ri=!1,ki=!1,Pt=Cn.getUniforms(),bn=et.uniforms;if(Ee.useProgram(Cn.program)&&(Hs=!0,ri=!0,ki=!0),I.id!==N&&(N=I.id,ri=!0),Hs||W!==y){Ee.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Pt.setValue(G,"projectionMatrix",y.projectionMatrix),Pt.setValue(G,"viewMatrix",y.matrixWorldInverse);let Ot=Pt.map.cameraPosition;Ot!==void 0&&Ot.setValue(G,Ge.setFromMatrixPosition(y.matrixWorld)),vt.logarithmicDepthBuffer&&Pt.setValue(G,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(I.isMeshPhongMaterial||I.isMeshToonMaterial||I.isMeshLambertMaterial||I.isMeshBasicMaterial||I.isMeshStandardMaterial||I.isShaderMaterial)&&Pt.setValue(G,"isOrthographic",y.isOrthographicCamera===!0),W!==y&&(W=y,ri=!0,ki=!0)}if(et.needsLights&&(Rn.state.sunShadowMap.length>0&&Pt.setValue(G,"sunShadowMap",Rn.state.sunShadowMap,Ke),Rn.state.directionalShadowMap.length>0&&Pt.setValue(G,"directionalShadowMap",Rn.state.directionalShadowMap,Ke),Rn.state.spotShadowMap.length>0&&Pt.setValue(G,"spotShadowMap",Rn.state.spotShadowMap,Ke),Rn.state.pointShadowMap.length>0&&Pt.setValue(G,"pointShadowMap",Rn.state.pointShadowMap,Ke)),H.isSkinnedMesh){Pt.setOptional(G,H,"bindMatrix"),Pt.setOptional(G,H,"bindMatrixInverse");let Ht=H.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),Pt.setValue(G,"boneTexture",Ht.boneTexture,Ke))}H.isBatchedMesh&&(Pt.setOptional(G,H,"batchingTexture"),Pt.setValue(G,"batchingTexture",H._matricesTexture,Ke),Pt.setOptional(G,H,"batchingIdTexture"),Pt.setValue(G,"batchingIdTexture",H._indirectTexture,Ke),Pt.setOptional(G,H,"batchingColorTexture"),H._colorsTexture!==null&&Pt.setValue(G,"batchingColorTexture",H._colorsTexture,Ke));let ai=B.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&O.update(H,B,Cn),(ri||et.receiveShadow!==H.receiveShadow)&&(et.receiveShadow=H.receiveShadow,Pt.setValue(G,"receiveShadow",H.receiveShadow)),(I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial)&&I.envMap===null&&A.environment!==null&&(bn.envMapIntensity.value=A.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=gS()),ri){if(Pt.setValue(G,"toneMappingExposure",C.toneMappingExposure),et.needsLights&&Xn(bn,ki),pe&&I.fog===!0&&De.refreshFogUniforms(bn,pe),De.refreshMaterialUniforms(bn,I,Re,Je,T.state.transmissionRenderTarget[y.id]),et.needsLights&&et.numLightProbeGrids>0){let Ht=v,Ot=0;for(let Jn of T.state.lightProbeGridArray)Jn.texture!==null&&(Ht.textures[Ot]=Jn.texture,Ht.min[Ot]=Jn.boundingBox.min,Ht.max[Ot]=Jn.boundingBox.max,Ht.resolution[Ot]=Jn.resolution,Ht.intensity[Ot]=Jn.intensity,Ot++);for(let Jn in Ht)Ht[Jn].length=Ot;bn.probesSH.value=Ht.textures,bn.probesMin.value=Ht.min,bn.probesMax.value=Ht.max,bn.probesResolution.value=Ht.resolution,bn.probesIntensity.value=Ht.intensity}no.upload(G,tn(et),bn,Ke)}if(I.isShaderMaterial&&I.uniformsNeedUpdate===!0&&(no.upload(G,tn(et),bn,Ke),I.uniformsNeedUpdate=!1),I.isSpriteMaterial&&Pt.setValue(G,"center",H.center),Pt.setValue(G,"modelViewMatrix",H.modelViewMatrix),Pt.setValue(G,"normalMatrix",H.normalMatrix),Pt.setValue(G,"modelMatrix",H.matrixWorld),I.uniformsGroups!==void 0){let Ht=I.uniformsGroups;for(let Ot=0,Jn=Ht.length;Ot<Jn;Ot++){let pa=Ht[Ot];Le.update(pa,Cn),Le.bind(pa,Cn)}}return Cn}function Xn(y,A){y.ambientLightColor.needsUpdate=A,y.sunLights.needsUpdate=A,y.sunLightShadows.needsUpdate=A,y.directionalLights.needsUpdate=A,y.directionalLightShadows.needsUpdate=A,y.pointLights.needsUpdate=A,y.pointLightShadows.needsUpdate=A,y.spotLights.needsUpdate=A,y.spotLightShadows.needsUpdate=A,y.rectAreaLights.needsUpdate=A,y.hemisphereLights.needsUpdate=A}function F(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(y,A,B){let I=ot.get(y);I.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,I.__autoAllocateDepthBuffer===!1&&(I.__useRenderToTexture=!1),ot.get(y.texture).__webglTexture=A,ot.get(y.depthTexture).__webglTexture=I.__autoAllocateDepthBuffer?void 0:B,I.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,A){let B=ot.get(y);B.__webglFramebuffer=A,B.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(y,A=0,B=0){re=y,ee=A,X=B;let I=null,H=!1,pe=!1;if(y){let Se=ot.get(y);if(Se.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(G.FRAMEBUFFER,Se.__webglFramebuffer),$.copy(y.viewport),Z.copy(y.scissor),Fe=y.scissorTest,Ee.viewport($),Ee.scissor(Z),Ee.setScissorTest(Fe),N=-1;return}else if(Se.__webglFramebuffer===void 0)Ke.setupRenderTarget(y);else if(Se.__hasExternalTextures)Ke.rebindTextures(y,ot.get(y.texture).__webglTexture,ot.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let ue=y.depthTexture;if(Se.__boundDepthTexture!==ue){if(ue!==null&&ot.has(ue)&&(y.width!==ue.image.width||y.height!==ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(y)}}let Ne=y.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(pe=!0);let nt=ot.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(nt[A])?I=nt[A][B]:I=nt[A],H=!0):y.samples>0&&Ke.useMultisampledRTT(y)===!1?I=ot.get(y).__webglMultisampledFramebuffer:Array.isArray(nt)?I=nt[B]:I=nt,$.copy(y.viewport),Z.copy(y.scissor),Fe=y.scissorTest}else $.copy(Oe).multiplyScalar(Re).round(),Z.copy(te).multiplyScalar(Re).round(),Fe=K;if(B!==0&&(I=D),Ee.bindFramebuffer(G.FRAMEBUFFER,I)&&Ee.drawBuffers(y,I),Ee.viewport($),Ee.scissor(Z),Ee.setScissorTest(Fe),H){let Se=ot.get(y.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+A,Se.__webglTexture,B)}else if(pe){let Se=A;for(let Ne=0;Ne<y.textures.length;Ne++){let nt=ot.get(y.textures[Ne]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ne,nt.__webglTexture,B,Se)}}else if(y!==null&&B!==0){let Se=ot.get(y.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Se.__webglTexture,B)}N=-1};function oe(y){let A=ot.get(y);return(A.__readFormat!==y.format||A.__readType!==y.type)&&(A.__readFormat=y.format,A.__readType=y.type,A.__formatReadable=vt.textureFormatReadable(y.format),A.__typeReadable=vt.textureTypeReadable(y.type)),A}this.readRenderTargetPixels=function(y,A,B,I,H,pe,Ae,Se=0){if(!(y&&y.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=ot.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ne=Ne[Ae]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne){let nt=Ee.getBoundFramebuffer(G.READ_FRAMEBUFFER);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,Ne);try{let ue=y.textures[Se],Te=ue.format,be=ue.type;y.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Se);let tt=oe(ue);if(tt.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=y.width-I&&B>=0&&B<=y.height-H&&G.readPixels(A,B,I,H,Ce.convert(Te),Ce.convert(be),pe)}finally{Ee.bindFramebuffer(G.READ_FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(y,A,B,I,H,pe,Ae,Se=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=ot.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ne=Ne[Ae]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne)if(A>=0&&A<=y.width-I&&B>=0&&B<=y.height-H){let nt=Ee.getBoundFramebuffer(G.READ_FRAMEBUFFER);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,Ne);let ue=y.textures[Se],Te=ue.format,be=ue.type;y.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Se);let tt=oe(ue);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,gt),G.bufferData(G.PIXEL_PACK_BUFFER,pe.byteLength,G.STREAM_READ),G.readPixels(A,B,I,H,Ce.convert(Te),Ce.convert(be),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),Ee.bindFramebuffer(G.READ_FRAMEBUFFER,nt);let ht=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await p0(G,ht,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,gt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,pe),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(gt),G.deleteSync(ht),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,A=null,B=0){let I=Math.pow(2,-B),H=Math.floor(y.image.width*I),pe=Math.floor(y.image.height*I),Ae=A!==null?A.x:0,Se=A!==null?A.y:0;Ke.setTexture2D(y,0),Ee.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,B,0,0,Ae,Se,H,pe),Ee.unbindTexture()},this.copyTextureToTexture=function(y,A,B=null,I=null,H=0,pe=0){let Ae,Se,Ne,nt,ue,Te,be,tt,gt,ht=y.isCompressedTexture?y.mipmaps[pe]:y.image;if(B!==null)Ae=B.max.x-B.min.x,Se=B.max.y-B.min.y,Ne=B.isBox3?B.max.z-B.min.z:1,nt=B.min.x,ue=B.min.y,Te=B.isBox3?B.min.z:0;else{let Pt=Math.pow(2,-H);Ae=Math.floor(y.width*Pt),Se=Math.floor(y.height*Pt),y.isDataArrayTexture?Ne=ht.depth:y.isData3DTexture?Ne=Math.floor(ht.depth*Pt):Ne=1,nt=0,ue=0,Te=0}I!==null?(be=I.x,tt=I.y,gt=I.z):(be=0,tt=0,gt=0);let _t=Ce.convert(A.format),gn=Ce.convert(A.type),et;A.isData3DTexture?(Ke.setTexture3D(A,0),et=G.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(Ke.setTexture2DArray(A,0),et=G.TEXTURE_2D_ARRAY):(Ke.setTexture2D(A,0),et=G.TEXTURE_2D),Ee.activeTexture(G.TEXTURE0),Ee.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,A.flipY),Ee.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),Ee.pixelStorei(G.UNPACK_ALIGNMENT,A.unpackAlignment);let Rn=Ee.getParameter(G.UNPACK_ROW_LENGTH),Dt=Ee.getParameter(G.UNPACK_IMAGE_HEIGHT),zi=Ee.getParameter(G.UNPACK_SKIP_PIXELS),Cn=Ee.getParameter(G.UNPACK_SKIP_ROWS),Hs=Ee.getParameter(G.UNPACK_SKIP_IMAGES);Ee.pixelStorei(G.UNPACK_ROW_LENGTH,ht.width),Ee.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ht.height),Ee.pixelStorei(G.UNPACK_SKIP_PIXELS,nt),Ee.pixelStorei(G.UNPACK_SKIP_ROWS,ue),Ee.pixelStorei(G.UNPACK_SKIP_IMAGES,Te);let ri=y.isDataArrayTexture||y.isData3DTexture,ki=A.isDataArrayTexture||A.isData3DTexture;if(y.isDepthTexture){let Pt=ot.get(y),bn=ot.get(A),ai=ot.get(Pt.__renderTarget),Ht=ot.get(bn.__renderTarget);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,ai.__webglFramebuffer),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Ot=0;Ot<Ne;Ot++)ri&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ot.get(y).__webglTexture,H,Te+Ot),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ot.get(A).__webglTexture,pe,gt+Ot)),G.blitFramebuffer(nt,ue,nt+Ae,ue+Se,be,tt,be+Ae,tt+Se,G.DEPTH_BUFFER_BIT,G.NEAREST);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(H!==0||y.isRenderTargetTexture||ot.has(y)){let Pt=ot.get(y),bn=ot.get(A);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,U),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,q);for(let ai=0;ai<Ne;ai++)ri?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Pt.__webglTexture,H,Te+ai):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Pt.__webglTexture,H),ki?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,bn.__webglTexture,pe,gt+ai):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,bn.__webglTexture,pe),H!==0?G.blitFramebuffer(nt,ue,nt+Ae,ue+Se,be,tt,be+Ae,tt+Se,G.COLOR_BUFFER_BIT,G.NEAREST):ki?G.copyTexSubImage3D(et,pe,be,tt,gt+ai,nt,ue,Ae,Se):G.copyTexSubImage2D(et,pe,be,tt,nt,ue,Ae,Se);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ki?y.isDataTexture||y.isData3DTexture?G.texSubImage3D(et,pe,be,tt,gt,Ae,Se,Ne,_t,gn,ht.data):A.isCompressedArrayTexture?G.compressedTexSubImage3D(et,pe,be,tt,gt,ht.width,ht.height,Ne,_t,ht.data):G.texSubImage3D(et,pe,be,tt,gt,Ae,Se,Ne,_t,gn,ht):y.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,pe,be,tt,Ae,Se,_t,gn,ht.data):y.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,pe,be,tt,ht.width,ht.height,_t,ht.data):G.texSubImage2D(G.TEXTURE_2D,pe,be,tt,Ae,Se,_t,gn,ht);Ee.pixelStorei(G.UNPACK_ROW_LENGTH,Rn),Ee.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Dt),Ee.pixelStorei(G.UNPACK_SKIP_PIXELS,zi),Ee.pixelStorei(G.UNPACK_SKIP_ROWS,Cn),Ee.pixelStorei(G.UNPACK_SKIP_IMAGES,Hs),pe===0&&A.generateMipmaps===!0&&A.mipmapsAutoUpdate===!0&&G.generateMipmap(et),Ee.unbindTexture()},this.initRenderTarget=function(y){ot.get(y).__webglFramebuffer===void 0&&Ke.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ke.setTextureCube(y,0):y.isData3DTexture?Ke.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ke.setTexture2DArray(y,0):Ke.setTexture2D(y,0),Ee.unbindTexture()},this.resetState=function(){ee=0,X=0,re=null,Ee.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}};var wl=new k;function $i(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;wl.copy(e),wl[n]=0,wl.normalize();let c=.5*a/(a+o),u=1-wl.angleTo(s)/l;return Math.sign(wl[t])===1?u*c:o/(a+o)+c+c*(1-u)}var oo=class s extends Ai{constructor(e=1,t=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new k,c=new k,u=new k(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,_=new k,m=.5/a;for(let p=0,M=0;p<d.length;p+=3,M+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[p+0]=u.x*Math.sign(l.x)+c.x*r,d[p+1]=u.y*Math.sign(l.y)+c.y*r,d[p+2]=u.z*Math.sign(l.z)+c.z*r,h[p+0]=c.x,h[p+1]=c.y,h[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[M+0]=$i(_,c,"z","y",r,n),f[M+1]=1-$i(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[M+0]=1-$i(_,c,"z","y",r,n),f[M+1]=1-$i(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[M+0]=1-$i(_,c,"x","z",r,e),f[M+1]=$i(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[M+0]=1-$i(_,c,"x","z",r,e),f[M+1]=1-$i(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[M+0]=1-$i(_,c,"x","y",r,e),f[M+1]=1-$i(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[M+0]=$i(_,c,"x","y",r,e),f[M+1]=1-$i(_,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function er(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function hg(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}var Si={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ll={duration:.5,overwrite:!1,delay:0},Zf,Yn,mn,Ji=1e8,jt=1/Ji,Hf=Math.PI*2,_S=Hf/4,xS=0,dg=Math.sqrt,vS=Math.cos,yS=Math.sin,kn=function(e){return typeof e=="string"},Tn=function(e){return typeof e=="function"},nr=function(e){return typeof e=="number"},Mh=function(e){return typeof e>"u"},Ns=function(e){return typeof e=="object"},Mi=function(e){return e!==!1},Jf=function(){return typeof window<"u"},uh=function(e){return Tn(e)||kn(e)},fg=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},ti=Array.isArray,MS=/random\([^)]+\)/g,SS=/,\s*/g,ig=/(?:-?\.?\d|\.)+/gi,Kf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,jr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Nf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,jf=/[+-]=-?[.\d]+/,bS=/[^,'"\[\]\s]+/gi,ES=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,yn,Ls,Gf,Qf,Li={},ph={},pg,mg=function(e){return(ph=co(e,Li))&&ni},Sh=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Dl=function(e,t){return!t&&console.warn(e)},gg=function(e,t){return e&&(Li[e]=t)&&ph&&(ph[e]=t)||Li},Nl=function(){return 0},TS={suppressEvents:!0,isStart:!0,kill:!1},hh={suppressEvents:!0,kill:!1},wS={suppressEvents:!0},ep={},Sr=[],Vf={},_g,vi={},Ff={},sg=30,dh=[],tp="",np=function(e){var t=e[0],n,i;if(Ns(t)||Tn(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=dh.length;i--&&!dh[i].targetTest(t););n=dh[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new ap(e[i],n)))||e.splice(i,1);return e},br=function(e){return e._gsap||np(Ki(e))[0]._gsap},ip=function(e,t,n){return(n=e[t])&&Tn(n)?e[t]():Mh(n)&&e.getAttribute&&e.getAttribute(t)||n},di=function(e,t){return(e=e.split(",")).forEach(t)||e},wn=function(e){return Math.round(e*1e5)/1e5||0},vn=function(e){return Math.round(e*1e7)/1e7||0},Qr=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},AS=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},mh=function(){var e=Sr.length,t=Sr.slice(0),n,i;for(Vf={},Sr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},sp=function(e){return!!(e._initted||e._startAt||e.add)},xg=function(e,t,n,i){Sr.length&&!Yn&&mh(),e.render(t,n,i||!!(Yn&&t<0&&sp(e))),Sr.length&&!Yn&&mh()},vg=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(bS).length<2?t:kn(e)?e.trim():e},yg=function(e){return e},Di=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},RS=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},co=function(e,t){for(var n in t)e[n]=t[n];return e},rg=function s(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Ns(t[n])?s(e[n]||(e[n]={}),t[n]):t[n]);return e},gh=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},Cl=function(e){var t=e.parent||yn,n=e.keyframes?RS(ti(e.keyframes)):Di;if(Mi(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},CS=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},Mg=function(e,t,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var a=e[i],o;if(r)for(o=t[r];a&&a[r]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=a,t.parent=t._dp=e,t},bh=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,a=t._next;r?r._next=a:e[n]===t&&(e[n]=a),a?a._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},Er=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Zr=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},PS=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Wf=function(e,t,n,i){return e._startAt&&(Yn?e._startAt.revert(hh):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},IS=function s(e){return!e||e._ts&&s(e.parent)},ag=function(e){return e._repeat?uo(e._tTime,e=e.duration()+e._rDelay)*e:0},uo=function(e,t){var n=Math.floor(e=vn(e/t));return e&&n===e?n-1:n},_h=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Eh=function(e){return e._end=vn(e._start+(e._tDur/Math.abs(e._ts||e._rts||jt)||0))},Th=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=vn(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Eh(e),n._dirty||Zr(n,e)),e},Sg=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=_h(e.rawTime(),t),(!t._dur||Bl(0,t.totalDuration(),n)-t._tTime>jt)&&t.render(n,!0)),Zr(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-jt}},Ds=function(e,t,n,i){return t.parent&&Er(t),t._start=vn((nr(n)?n:!n&&xh(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==yn?Zi(e,n,t):e._time)+t._delay),t._end=vn(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Mg(e,t,"_first","_last",e._sort?"_start":0),xh(t)||(e._recent=t),i||Sg(e,t),e._ts<0&&Th(e,e._tTime),e},bg=function(e,t){return(Li.ScrollTrigger||Sh("scrollTrigger",t))&&Li.ScrollTrigger.create(t,e)},Eg=function(e,t,n,i,r){if(cp(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!Yn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&_g!==yi.frame)return Sr.push(e),e._lazy=[r,i],1},LS=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},xh=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},DS=function(e,t,n,i){var r=e.ratio,a=t<0||!t&&(!e._start&&LS(e)&&!(!e._initted&&xh(e))||(e._ts<0||e._dp._ts<0)&&!xh(e))?0:1,o=e._rDelay,l=0,c,u,d;if(o&&e._repeat&&(l=Bl(0,e._tDur,t),u=uo(l,o),e._yoyo&&u&1&&(a=1-a),u!==uo(e._tTime,o)&&(r=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==r||Yn||i||e._zTime===jt||!t&&e._zTime){if(!e._initted&&Eg(e,t,i,n,l))return;for(d=e._zTime,e._zTime=t||(n?jt:0),n||(n=t&&!d),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Wf(e,t,n,!0),e._onUpdate&&!n&&Ii(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&Ii(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Er(e,1),!n&&!Yn&&(Ii(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},NS=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},ho=function(e,t,n,i){var r=e._repeat,a=vn(t)||0,o=e._tTime/e._tDur;return o&&!i&&(e._time*=a/e._dur),e._dur=a,e._tDur=r?r<0?1e10:vn(a*(r+1)+e._rDelay*r):a,o>0&&!i&&Th(e,e._tTime=e._tDur*o),e.parent&&Eh(e),n||Zr(e.parent,e),e},og=function(e){return e instanceof ei?Zr(e):ho(e,e._dur)},FS={_start:0,endTime:Nl,totalDuration:Nl},Zi=function s(e,t,n){var i=e.labels,r=e._recent||FS,a=e.duration()>=Ji?r.endTime(!1):e._dur,o,l,c;return kn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?r:n).totalDuration()/100:1)):o<0?(t in i||(i[t]=a),i[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&n&&(l=l/100*(ti(n)?n[0]:n).totalDuration()),o>1?s(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},Pl=function(e,t,n){var i=nr(t[1]),r=(i?2:1)+(e<2?0:1),a=t[r],o,l;if(i&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Mi(l.vars.inherit)&&l.parent;a.immediateRender=Mi(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[r-1]}return new Pn(t[0],a,t[r+1])},Tr=function(e,t){return e||e===0?t(e):t},Bl=function(e,t,n){return n<e?e:n>t?t:n},$n=function(e,t){return!kn(e)||!(t=ES.exec(e))?"":t[1]},US=function(e,t,n){return Tr(n,function(i){return Bl(e,t,i)})},Xf=[].slice,Tg=function(e,t){return e&&Ns(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Ns(e[0]))&&!e.nodeType&&e!==Ls},OS=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return kn(i)&&!t||Tg(i,1)?(r=n).push.apply(r,Ki(i)):n.push(i)})||n},Ki=function(e,t,n){return mn&&!t&&mn.selector?mn.selector(e):kn(e)&&!n&&(Gf||!fo())?Xf.call((t||Qf).querySelectorAll(e),0):ti(e)?OS(e,n):Tg(e)?Xf.call(e,0):e?[e]:[]},qf=function(e){return e=Ki(e)[0]||Dl("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Ki(t,n.querySelectorAll?n:n===e?Dl("Invalid scope")||Qf.createElement("div"):e)}},wg=function(e){return e.sort(function(){return .5-Math.random()})},Ag=function(e){if(Tn(e))return e;var t=Ns(e)?e:{each:e},n=Jr(t.ease),i=t.from||0,r=parseFloat(t.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=t.axis,u=i,d=i;return kn(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(u=i[0],d=i[1]),function(h,f,g){var _=(g||t).length,m=a[_],p,M,S,v,E,T,x,b,R;if(!m){if(R=t.grid==="auto"?0:(t.grid||[1,Ji])[1],!R){for(x=-Ji;x<(x=g[R++].getBoundingClientRect().left)&&R<_;);R<_&&R--}for(m=a[_]=[],p=l?Math.min(R,_)*u-.5:i%R,M=R===Ji?0:l?_*d/R-.5:i/R|0,x=0,b=Ji,T=0;T<_;T++)S=T%R-p,v=M-(T/R|0),m[T]=E=c?Math.abs(c==="y"?v:S):dg(S*S+v*v),E>x&&(x=E),E<b&&(b=E);i==="random"&&wg(m),m.max=x-b,m.min=b,m.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(R>_?_-1:c?c==="y"?_/R:R:Math.max(R,_/R))||0)*(i==="edges"?-1:1),m.b=_<0?r-_:r,m.u=$n(t.amount||t.each)||0,n=n&&_<0?JS(n):n}return _=(m[h]-m.min)/m.max||0,vn(m.b+(n?n(_):_)*m.v)+m.u}},Yf=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=vn(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(nr(n)?0:$n(n))}},Rg=function(e,t){var n=ti(e),i,r;return!n&&Ns(e)&&(i=n=e.radius||Ji,e.values?(e=Ki(e.values),(r=!nr(e[0]))&&(i*=i)):e=Yf(e.increment)),Tr(t,n?Tn(e)?function(a){return r=e(a),Math.abs(r-a)<=i?r:a}:function(a){for(var o=parseFloat(r?a.x:a),l=parseFloat(r?a.y:0),c=Ji,u=0,d=e.length,h,f;d--;)r?(h=e[d].x-o,f=e[d].y-l,h=h*h+f*f):h=Math.abs(e[d]-o),h<c&&(c=h,u=d);return u=!i||c<=i?e[u]:a,r||u===a||nr(a)?u:u+$n(a)}:Yf(e))},Cg=function(e,t,n,i){return Tr(ti(e)?!t:n===!0?!!(n=0):!i,function(){return ti(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},BS=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,a){return a(r)},i)}},zS=function(e,t){return function(n){return e(parseFloat(n))+(t||$n(n))}},kS=function(e,t,n){return Ig(e,t,0,1,n)},Pg=function(e,t,n){return Tr(n,function(i){return e[~~t(i)]})},HS=function s(e,t,n){var i=t-e;return ti(e)?Pg(e,s(0,e.length),t):Tr(n,function(r){return(i+(r-e)%i)%i+e})},GS=function s(e,t,n){var i=t-e,r=i*2;return ti(e)?Pg(e,s(0,e.length-1),t):Tr(n,function(a){return a=(r+(a-e)%r)%r||0,e+(a>i?r-a:a)})},po=function(e){return e.replace(MS,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(SS);return Cg(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Ig=function(e,t,n,i,r){var a=t-e,o=i-n;return Tr(r,function(l){return n+((l-e)/a*o||0)})},VS=function s(e,t,n,i){var r=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!r){var a=kn(e),o={},l,c,u,d,h;if(n===!0&&(i=1)&&(n=null),a)e={p:e},t={p:t};else if(ti(e)&&!ti(t)){for(u=[],d=e.length,h=d-2,c=1;c<d;c++)u.push(s(e[c-1],e[c]));d--,r=function(g){g*=d;var _=Math.min(h,~~g);return u[_](g-_)},n=t}else i||(e=co(ti(e)?[]:{},e));if(!u){for(l in t)op.call(o,e,l,"get",t[l]);r=function(g){return dp(g,o)||(a?e.p:e)}}}return Tr(n,r)},lg=function(e,t,n){var i=e.labels,r=Ji,a,o,l;for(a in i)o=i[a]-t,o<0==!!n&&o&&r>(o=Math.abs(o))&&(l=a,r=o);return l},Ii=function(e,t,n){var i=e.vars,r=i[t],a=mn,o=e._ctx,l,c,u;if(r)return l=i[t+"Params"],c=i.callbackScope||e,n&&Sr.length&&mh(),o&&(mn=o),u=l?r.apply(c,l):r.call(c),mn=a,u},Al=function(e){return Er(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Yn),e.progress()<1&&Ii(e,"onInterrupt"),e},lo,Lg=[],Dg=function(e){if(e)if(e=!e.name&&e.default||e,Jf()||e.headless){var t=e.name,n=Tn(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:Nl,render:dp,add:op,kill:ab,modifier:rb,rawVars:0},a={targetTest:0,get:0,getSetter:wh,aliases:{},register:0};if(fo(),e!==i){if(vi[t])return;Di(i,Di(gh(e,r),a)),co(i.prototype,co(r,gh(e,a))),vi[i.prop=t]=i,e.targetTest&&(dh.push(i),ep[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}gg(t,i),e.register&&e.register(ni,i,fi)}else Lg.push(e)},rn=255,Rl={aqua:[0,rn,rn],lime:[0,rn,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,rn],navy:[0,0,128],white:[rn,rn,rn],olive:[128,128,0],yellow:[rn,rn,0],orange:[rn,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[rn,0,0],pink:[rn,192,203],cyan:[0,rn,rn],transparent:[rn,rn,rn,0]},Uf=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*rn+.5|0},Ng=function(e,t,n){var i=e?nr(e)?[e>>16,e>>8&rn,e&rn]:0:Rl.black,r,a,o,l,c,u,d,h,f,g;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Rl[e])i=Rl[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+r+r+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&rn,i&rn,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&rn,e&rn]}else if(e.substr(0,3)==="hsl"){if(i=g=e.match(ig),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,a=u<=.5?u*(c+1):u+c-u*c,r=u*2-a,i.length>3&&(i[3]*=1),i[0]=Uf(l+1/3,r,a),i[1]=Uf(l,r,a),i[2]=Uf(l-1/3,r,a);else if(~e.indexOf("="))return i=e.match(Kf),n&&i.length<4&&(i[3]=1),i}else i=e.match(ig)||Rl.transparent;i=i.map(Number)}return t&&!g&&(r=i[0]/rn,a=i[1]/rn,o=i[2]/rn,d=Math.max(r,a,o),h=Math.min(r,a,o),u=(d+h)/2,d===h?l=c=0:(f=d-h,c=u>.5?f/(2-d-h):f/(d+h),l=d===r?(a-o)/f+(a<o?6:0):d===a?(o-r)/f+2:(r-a)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Fg=function(e){var t=[],n=[],i=-1;return e.split(tr).forEach(function(r){var a=r.match(jr)||[];t.push.apply(t,a),n.push(i+=a.length+1)}),t.c=n,t},cg=function(e,t,n){var i="",r=(e+i).match(tr),a=t?"hsla(":"rgba(",o=0,l,c,u,d;if(!r)return e;if(r=r.map(function(h){return(h=Ng(h,t,1))&&a+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=Fg(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(tr,"1").split(jr),d=c.length-1;o<d;o++)i+=c[o]+(~l.indexOf(o)?r.shift()||a+"0,0,0,0)":(u.length?u:r.length?r:n).shift());if(!c)for(c=e.split(tr),d=c.length-1;o<d;o++)i+=c[o]+r[o];return i+c[d]},tr=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Rl)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),WS=/hsl[a]?\(/,rp=function(e){var t=e.join(" "),n;if(tr.lastIndex=0,tr.test(t))return n=WS.test(t),e[1]=cg(e[1],n),e[0]=cg(e[0],n,Fg(e[1])),!0},Fl,yi=(function(){var s=Date.now,e=500,t=33,n=s(),i=n,r=1e3/240,a=r,o=[],l,c,u,d,h,f,g=function _(m){var p=s()-i,M=m===!0,S,v,E,T;if((p>e||p<0)&&(n+=p-t),i+=p,E=i-n,S=E-a,(S>0||M)&&(T=++d.frame,h=E-d.time*1e3,d.time=E=E/1e3,a+=S+(S>=r?0:r-S),v=1),M||(l=c(_)),v)for(f=0;f<o.length;f++)o[f](E,h,T,m)};return d={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(m){return h/(1e3/(m||60))},wake:function(){pg&&(!Gf&&Jf()&&(Ls=Gf=window,Qf=Ls.document||{},Li.gsap=ni,(Ls.gsapVersions||(Ls.gsapVersions=[])).push(ni.version),mg(ph||Ls.GreenSockGlobals||!Ls.gsap&&Ls||{}),Lg.forEach(Dg)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(m){return setTimeout(m,a-d.time*1e3+1|0)},Fl=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Fl=0,c=Nl},lagSmoothing:function(m,p){e=m||1/0,t=Math.min(p||33,e)},fps:function(m){r=1e3/(m||240),a=d.time*1e3+r},add:function(m,p,M){var S=p?function(v,E,T,x){m(v,E,T,x),d.remove(S)}:m;return d.remove(m),o[M?"unshift":"push"](S),fo(),S},remove:function(m,p){~(p=o.indexOf(m))&&o.splice(p,1)&&f>=p&&f--},_listeners:o},d})(),fo=function(){return!Fl&&yi.wake()},Nt={},XS=/^[\d.\-M][\d.\-,\s]/,qS=/["']/g,YS=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,a=n.length,o,l,c;r<a;r++)l=n[r],o=r!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[i]=isNaN(c)?c.replace(qS,"").trim():+c,i=l.substr(o+1).trim();return t},$S=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},ZS=function(e){var t=(e+"").split("("),n=Nt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[YS(t[1])]:$S(e).split(",").map(vg)):Nt._CE&&XS.test(e)?Nt._CE("",e):n},JS=function(e){return function(t){return 1-e(1-t)}},Jr=function(e,t){return e&&(Tn(e)?e:Nt[e]||ZS(e))||t},ea=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},a;return di(e,function(o){Nt[o]=Li[o]=r,Nt[a=o.toLowerCase()]=n;for(var l in r)Nt[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Nt[o+"."+l]=r[l]}),r},Ug=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Of=function s(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),a=r/Hf*(Math.asin(1/i)||0),o=function(u){return u===1?1:i*Math.pow(2,-10*u)*yS((u-a)*r)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:Ug(o);return r=Hf/r,l.config=function(c,u){return s(e,c,u)},l},Bf=function s(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:Ug(n);return i.config=function(r){return s(e,r)},i};di("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;ea(s+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});Nt.Linear.easeNone=Nt.none=Nt.Linear.easeIn;ea("Elastic",Of("in"),Of("out"),Of());(function(s,e){var t=1/e,n=2*t,i=2.5*t,r=function(o){return o<t?s*o*o:o<n?s*Math.pow(o-1.5/e,2)+.75:o<i?s*(o-=2.25/e)*o+.9375:s*Math.pow(o-2.625/e,2)+.984375};ea("Bounce",function(a){return 1-r(1-a)},r)})(7.5625,2.75);ea("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});ea("Circ",function(s){return-(dg(1-s*s)-1)});ea("Sine",function(s){return s===1?1:-vS(s*_S)+1});ea("Back",Bf("in"),Bf("out"),Bf());Nt.SteppedEase=Nt.steps=Li.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,a=1-jt;return function(o){return((i*Bl(0,a,o)|0)+r)*n}}};Ll.ease=Nt["quad.out"];di("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return tp+=s+","+s+"Params,"});var ap=function(e,t){this.id=xS++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:ip,this.set=t?t.getSetter:wh},Ul=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,ho(this,+t.duration,1,1),this.data=t.data,mn&&(this._ctx=mn,mn.data.push(this)),Fl||yi.wake()}var e=s.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,ho(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(fo(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Th(this,n),!r._dp||r.parent||Sg(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Ds(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===jt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),xg(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+ag(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+ag(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?uo(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-jt?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?_h(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-jt?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||r>0&&r<o)&&this.totalTime(Bl(-Math.abs(this._delay),o,r),i!==!1),Eh(this),PS(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{fo(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==jt,a;if(r)for(this._tTime-=jt,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+jt){r=!1;break}a=a._next}this.totalTime(i,r)}return this},e.startTime=function(n){if(arguments.length){this._start=vn(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Ds(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Mi(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?_h(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=wS);var i=Yn;return Yn=n,sp(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Yn=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,og(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,og(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Zi(this,n),Mi(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Mi(i)),this._dur||(this._zTime=-jt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-jt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-jt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-jt)},e.eventCallback=function(n,i,r){var a=this.vars;return arguments.length>1?(i?(a[n]=i,r&&(a[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},e.then=function(n){var i=this,r=i._prom;return new Promise(function(a){var o=Tn(n)?n:yg,l=function(){var u=i.then;i.then=null,r&&r(),Tn(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=u),a(o),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){Al(this)},s})();Di(Ul.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-jt,_prom:0,_ps:!1,_rts:1});var ei=(function(s){hg(e,s);function e(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=Mi(n.sortChildren),yn&&Ds(n.parent||yn,er(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&bg(er(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,a){return Pl(0,arguments,this),this},t.from=function(i,r,a){return Pl(1,arguments,this),this},t.fromTo=function(i,r,a,o){return Pl(2,arguments,this),this},t.set=function(i,r,a){return r.duration=0,r.parent=this,Cl(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Pn(i,r,Zi(this,a),1),this},t.call=function(i,r,a){return Ds(this,Pn.delayedCall(0,i,r),a)},t.staggerTo=function(i,r,a,o,l,c,u){return a.duration=r,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new Pn(i,a,Zi(this,l)),this},t.staggerFrom=function(i,r,a,o,l,c,u){return a.runBackwards=1,Cl(a).immediateRender=Mi(a.immediateRender),this.staggerTo(i,r,a,o,l,c,u)},t.staggerFromTo=function(i,r,a,o,l,c,u,d){return o.startAt=a,Cl(o).immediateRender=Mi(o.immediateRender),this.staggerTo(i,r,o,l,c,u,d)},t.render=function(i,r,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:vn(i),d=this._zTime<0!=i<0&&(this._initted||!c),h,f,g,_,m,p,M,S,v,E,T,x;if(this!==yn&&u>l&&i>=0&&(u=l),u!==this._tTime||a||d){if(o!==this._time&&c&&(u+=this._time-o,i+=this._time-o),h=u,v=this._start,S=this._ts,p=!S,d&&(c||(o=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(T=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,r,a);if(h=vn(u%m),u===l?(_=this._repeat,h=c):(E=vn(u/m),_=~~E,_&&_===E&&(h=c,_--),h>c&&(h=c)),E=uo(this._tTime,m),!o&&this._tTime&&E!==_&&this._tTime-E*m-this._dur<=0&&(E=_),T&&_&1&&(h=c-h,x=1),_!==E&&!this._lock){var b=T&&E&1,R=b===(T&&_&1);if(_<E&&(b=!b),o=b?0:u%c?c:u,this._lock=1,this.render(o||(x?0:vn(_*m)),r,!c)._lock=0,this._tTime=u,!r&&this.parent&&Ii(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,E=_),o&&o!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,R&&(this._lock=2,o=b?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(M=NS(this,vn(o),vn(h)),M&&(u-=h-(h=M._start))),this._tTime=u,this._time=h,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&u&&c&&!r&&!E&&(Ii(this,"onStart"),this._tTime!==u))return this;if(h>=o&&i>=0)for(f=this._first;f;){if(g=f._next,(f._act||h>=f._start)&&f._ts&&M!==f){if(f.parent!==this)return this.render(i,r,a);if(f.render(f._ts>0?(h-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(h-f._start)*f._ts,r,a),h!==this._time||!this._ts&&!p){M=0,g&&(u+=this._zTime=-jt);break}}f=g}else{f=this._last;for(var C=i<0?i:h;f;){if(g=f._prev,(f._act||C<=f._end)&&f._ts&&M!==f){if(f.parent!==this)return this.render(i,r,a);if(f.render(f._ts>0?(C-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(C-f._start)*f._ts,r,a||Yn&&sp(f)),h!==this._time||!this._ts&&!p){M=0,g&&(u+=this._zTime=C?-jt:jt);break}}f=g}}if(M&&!r&&(this.pause(),M.render(h>=o?0:-jt)._zTime=h>=o?1:-1,this._ts))return this._start=v,Eh(this),this.render(i,r,a);this._onUpdate&&!r&&Ii(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(v===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Er(this,1),!r&&!(i<0&&!o)&&(u||o||!l)&&(Ii(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var a=this;if(nr(r)||(r=Zi(this,r,i)),!(i instanceof Ul)){if(ti(i))return i.forEach(function(o){return a.add(o,r)}),this;if(kn(i))return this.addLabel(i,r);if(Tn(i))i=Pn.delayedCall(0,i);else return this}return this!==i?Ds(this,i,r):this},t.getChildren=function(i,r,a,o){i===void 0&&(i=!0),r===void 0&&(r=!0),a===void 0&&(a=!0),o===void 0&&(o=-Ji);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Pn?r&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,a)))),c=c._next;return l},t.getById=function(i){for(var r=this.getChildren(1,1,1),a=r.length;a--;)if(r[a].vars.id===i)return r[a]},t.remove=function(i){return kn(i)?this.removeLabel(i):Tn(i)?this.killTweensOf(i):(i.parent===this&&bh(this,i),i===this._recent&&(this._recent=this._last),Zr(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=vn(yi.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=Zi(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,a){var o=Pn.delayedCall(0,r||Nl,a);return o.data="isPause",this._hasPause=1,Ds(this,o,Zi(this,i))},t.removePause=function(i){var r=this._first;for(i=Zi(this,i);r;)r._start===i&&r.data==="isPause"&&Er(r),r=r._next},t.killTweensOf=function(i,r,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)Mr!==o[l]&&o[l].kill(i,r);return this},t.getTweensOf=function(i,r){for(var a=[],o=Ki(i),l=this._first,c=nr(r),u;l;)l instanceof Pn?AS(l._targets,o)&&(c?(!Mr||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&a.push(l):(u=l.getTweensOf(o,r)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(i,r){r=r||{};var a=this,o=Zi(a,i),l=r,c=l.startAt,u=l.onStart,d=l.onStartParams,h=l.immediateRender,f,g=Pn.to(a,Di({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||jt,onStart:function(){if(a.pause(),!f){var m=r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());g._dur!==m&&ho(g,m,0,1).render(g._time,!0,!0),f=1}u&&u.apply(g,d||[])}},r));return h?g.render(0):g},t.tweenFromTo=function(i,r,a){return this.tweenTo(r,Di({startAt:{time:Zi(this,i)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),lg(this,Zi(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),lg(this,Zi(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+jt)},t.shiftChildren=function(i,r,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=vn(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(r)for(c in l)l[c]>=a&&(l[c]+=i);return Zr(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,a;r;)a=r._next,this.remove(r),r=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Zr(this)},t.totalDuration=function(i){var r=0,a=this,o=a._last,l=Ji,c,u,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(d=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Ds(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(r-=u,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=vn(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>r&&o._ts&&(r=o._end),o=c;ho(a,a===yn&&a._time>r?a._time:r,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(i){if(yn._ts&&(xg(yn,_h(i,yn)),_g=yi.frame),yi.frame>=sg){sg+=Si.autoSleep||120;var r=yn._first;if((!r||!r._ts)&&Si.autoSleep&&yi._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||yi.sleep()}}},e})(Ul);Di(ei.prototype,{_lock:0,_hasPause:0,_forcing:0});var KS=function(e,t,n,i,r,a,o){var l=new fi(this._pt,e,t,0,1,hp,null,r),c=0,u=0,d,h,f,g,_,m,p,M;for(l.b=n,l.e=i,n+="",i+="",(p=~i.indexOf("random("))&&(i=po(i)),a&&(M=[n,i],a(M,e,t),n=M[0],i=M[1]),h=n.match(Nf)||[];d=Nf.exec(i);)g=d[0],_=i.substring(c,d.index),f?f=(f+1)%5:_.substr(-5)==="rgba("&&(f=1),g!==h[u++]&&(m=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:m,c:g.charAt(1)==="="?Qr(m,g)-m:parseFloat(g)-m,m:f&&f<4?Math.round:0},c=Nf.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(jf.test(i)||p)&&(l.e=0),this._pt=l,l},op=function(e,t,n,i,r,a,o,l,c,u){Tn(i)&&(i=i(r||0,e,a));var d=e[t],h=n!=="get"?n:Tn(d)?c?e[t.indexOf("set")||!Tn(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,f=Tn(d)?c?nb:Bg:up,g;if(kn(i)&&(~i.indexOf("random(")&&(i=po(i)),i.charAt(1)==="="&&(g=Qr(h,i)+($n(h)||0),(g||g===0)&&(i=g))),!u||h!==i||$f)return!isNaN(h*i)&&i!==""?(g=new fi(this._pt,e,t,+h||0,i-(h||0),typeof d=="boolean"?sb:zg,0,f),c&&(g.fp=c),o&&g.modifier(o,this,e),this._pt=g):(!d&&!(t in e)&&Sh(t,i),KS.call(this,e,t,h,i,f,l||Si.stringFilter,c))},jS=function(e,t,n,i,r){if(Tn(e)&&(e=Il(e,r,t,n,i)),!Ns(e)||e.style&&e.nodeType||ti(e)||fg(e))return kn(e)?Il(e,r,t,n,i):e;var a={},o;for(o in e)a[o]=Il(e[o],r,t,n,i);return a},lp=function(e,t,n,i,r,a){var o,l,c,u;if(vi[e]&&(o=new vi[e]).init(r,o.rawVars?t[e]:jS(t[e],i,r,a,n),n,i,a)!==!1&&(n._pt=l=new fi(n._pt,r,e,0,1,o.render,o,0,o.priority),n!==lo))for(c=n._ptLookup[n._targets.indexOf(r)],u=o._props.length;u--;)c[o._props[u]]=l;return o},Mr,$f,cp=function s(e,t,n){var i=e.vars,r=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,h=i.keyframes,f=i.autoRevert,g=e._dur,_=e._startAt,m=e._targets,p=e.parent,M=p&&p.data==="nested"?p.vars.targets:m,S=e._overwrite==="auto"&&!Zf,v=e.timeline,E=i.easeReverse||d,T,x,b,R,C,L,V,D,U,q,ee,X,re;if(v&&(!h||!r)&&(r="none"),e._ease=Jr(r,Ll.ease),e._rEase=E&&(Jr(E)||e._ease),e._from=!v&&!!i.runBackwards,e._from&&(e.ratio=1),!v||h&&!i.stagger){if(D=m[0]?br(m[0]).harness:0,X=D&&i[D.prop],T=gh(i,ep),_&&(_._zTime<0&&_.progress(1),t<0&&u&&o&&!f?_.render(-1,!0):_.revert(u&&g?hh:TS),_._lazy=0),a){if(Er(e._startAt=Pn.set(m,Di({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!_&&Mi(l),startAt:null,delay:0,onUpdate:c&&function(){return Ii(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Yn||!o&&!f)&&e._startAt.revert(hh),o&&g&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&g&&!_){if(t&&(o=!1),b=Di({overwrite:!1,data:"isFromStart",lazy:o&&!_&&Mi(l),immediateRender:o,stagger:0,parent:p},T),X&&(b[D.prop]=X),Er(e._startAt=Pn.set(m,b)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Yn?e._startAt.revert(hh):e._startAt.render(-1,!0)),e._zTime=t,!o)s(e._startAt,jt,jt);else if(!t)return}for(e._pt=e._ptCache=0,l=g&&Mi(l)||l&&!g,x=0;x<m.length;x++){if(C=m[x],V=C._gsap||np(m)[x]._gsap,e._ptLookup[x]=q={},Vf[V.id]&&Sr.length&&mh(),ee=M===m?x:M.indexOf(C),D&&(U=new D).init(C,X||T,e,ee,M)!==!1&&(e._pt=R=new fi(e._pt,C,U.name,0,1,U.render,U,0,U.priority),U._props.forEach(function(N){q[N]=R}),U.priority&&(L=1)),!D||X)for(b in T)vi[b]&&(U=lp(b,T,e,ee,C,M))?U.priority&&(L=1):q[b]=R=op.call(e,C,b,"get",T[b],ee,M,0,i.stringFilter);e._op&&e._op[x]&&e.kill(C,e._op[x]),S&&e._pt&&(Mr=e,yn.killTweensOf(C,q,e.globalTime(t)),re=!e.parent,Mr=0),e._pt&&l&&(Vf[V.id]=1)}L&&fp(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!re,h&&t<=0&&v.render(Ji,!0,!0)},QS=function(e,t,n,i,r,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,d,h,f;if(!c)for(c=e._ptCache[t]=[],h=e._ptLookup,f=e._targets.length;f--;){if(u=h[f][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return $f=1,e.vars[t]="+=0",cp(e,o),$f=0,l?Dl(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)d=c[f],u=d._pt||d,u.s=(i||i===0)&&!r?i:u.s+(i||0)+a*u.c,u.c=n-u.s,d.e&&(d.e=wn(n)+$n(d.e)),d.b&&(d.b=u.s+$n(d.b))},eb=function(e,t){var n=e[0]?br(e[0]).harness:0,i=n&&n.aliases,r,a,o,l;if(!i)return t;r=co({},t);for(a in i)if(a in r)for(l=i[a].split(","),o=l.length;o--;)r[l[o]]=r[a];return r},tb=function(e,t,n,i){var r=t.ease||i||"power1.inOut",a,o;if(ti(t))o=n[e]||(n[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:r})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:r})},Il=function(e,t,n,i,r){return Tn(e)?e.call(t,n,i,r):kn(e)&&~e.indexOf("random(")?po(e):e},vh=tp+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Og={};di(vh+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return Og[s]=1});vh=vh.split(",");var Pn=(function(s){hg(e,s);function e(n,i,r,a){var o;typeof i=="number"&&(r.duration=i,i=r,r=null),o=s.call(this,a?i:Cl(i))||this;var l=o.vars,c=l.duration,u=l.delay,d=l.immediateRender,h=l.stagger,f=l.overwrite,g=l.keyframes,_=l.defaults,m=l.scrollTrigger,p=i.parent||yn,M=(ti(n)||fg(n)?nr(n[0]):"length"in i)?[n]:Ki(n),S,v,E,T,x,b,R,C;if(o._targets=M.length?np(M):Dl("GSAP target "+n+" not found. https://gsap.com",!Si.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=f,g||h||uh(c)||uh(u)){i=o.vars;var L=i.easeReverse||i.yoyoEase;if(S=o.timeline=new ei({data:"nested",defaults:_||{},targets:p&&p.data==="nested"?p.vars.targets:M}),S.kill(),S.parent=S._dp=er(o),S._start=0,h||uh(c)||uh(u)){if(T=M.length,R=h&&Ag(h),Ns(h))for(x in h)~vh.indexOf(x)&&(C||(C={}),C[x]=h[x]);for(v=0;v<T;v++)E=gh(i,Og),E.stagger=0,L&&(E.easeReverse=L),C&&co(E,C),b=M[v],E.duration=+Il(c,er(o),v,b,M),E.delay=(+Il(u,er(o),v,b,M)||0)-o._delay,!h&&T===1&&E.delay&&(o._delay=u=E.delay,o._start+=u,E.delay=0),S.to(b,E,R?R(v,b,M):0),S._ease=Nt.none;S.duration()?c=u=0:o.timeline=0}else if(g){Cl(Di(S.vars.defaults,{ease:"none"})),S._ease=Jr(g.ease||i.ease||"none");var V=0,D,U,q;if(ti(g))g.forEach(function(ee){return S.to(M,ee,">")}),S.duration();else{E={};for(x in g)x==="ease"||x==="easeEach"||tb(x,g[x],E,g.easeEach);for(x in E)for(D=E[x].sort(function(ee,X){return ee.t-X.t}),V=0,v=0;v<D.length;v++)U=D[v],q={ease:U.e,duration:(U.t-(v?D[v-1].t:0))/100*c},q[x]=U.v,S.to(M,q,V),V+=q.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||o.duration(c=S.duration())}else o.timeline=0;return f===!0&&!Zf&&(Mr=er(o),yn.killTweensOf(M),Mr=0),Ds(p,er(o),r),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(d||!c&&!g&&o._start===vn(p._time)&&Mi(d)&&IS(er(o))&&p.data!=="nested")&&(o._tTime=-jt,o.render(Math.max(0,-u)||0)),m&&bg(er(o),m),o}var t=e.prototype;return t.render=function(i,r,a){var o=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-jt&&!u?l:i<jt?0:i,h,f,g,_,m,p,M,S;if(!c)DS(this,i,r,a);else if(d!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=d,S=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+i,r,a);if(h=vn(d%_),d===l?(g=this._repeat,h=c):(m=vn(d/_),g=~~m,g&&g===m?(h=c,g--):h>c&&(h=c)),p=this._yoyo&&g&1,p&&(h=c-h),m=uo(this._tTime,_),h===o&&!a&&this._initted&&g===m)return this._tTime=d,this;g!==m&&this.vars.repeatRefresh&&!p&&!this._lock&&h!==_&&this._initted&&(this._lock=a=1,this.render(vn(_*g),!0).invalidate()._lock=0)}if(!this._initted){if(Eg(this,u?i:h,a,r,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&g!==m))return this;if(c!==this._dur)return this.render(i,r,a)}if(this._rEase){var v=h<o;if(v!==this._inv){var E=v?o:c-o;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=E?(v?-1:1)/E:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=M=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=M=this._ease(h/c);if(this._from&&(this.ratio=M=1-M),this._tTime=d,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!r&&!m&&(Ii(this,"onStart"),this._tTime!==d))return this;for(f=this._pt;f;)f.r(M,f.d),f=f._next;S&&S.render(i<0?i:S._dur*S._ease(h/this._dur),r,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(u&&Wf(this,i,r,a),Ii(this,"onUpdate")),this._repeat&&g!==m&&this.vars.onRepeat&&!r&&this.parent&&Ii(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&Wf(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Er(this,1),!r&&!(u&&!o)&&(d||o||p)&&(Ii(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,a,o,l){Fl||yi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||cp(this,c),u=this._ease(c/this._dur),QS(this,i,r,a,o,u,c,l)?this.resetTo(i,r,a,o,1):(Th(this,0),this.parent||Mg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Al(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Yn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Mr&&Mr.vars.overwrite!==!0)._first||Al(this),this.parent&&a!==this.timeline.totalDuration()&&ho(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?Ki(i):o,c=this._ptLookup,u=this._pt,d,h,f,g,_,m,p;if((!r||r==="all")&&CS(o,l))return r==="all"&&(this._pt=0),Al(this);for(d=this._op=this._op||[],r!=="all"&&(kn(r)&&(_={},di(r,function(M){return _[M]=1}),r=_),r=eb(o,r)),p=o.length;p--;)if(~l.indexOf(o[p])){h=c[p],r==="all"?(d[p]=r,g=h,f={}):(f=d[p]=d[p]||{},g=r);for(_ in g)m=h&&h[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&bh(this,m,"_pt"),delete h[_]),f!=="all"&&(f[_]=1)}return this._initted&&!this._pt&&u&&Al(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return Pl(1,arguments)},e.delayedCall=function(i,r,a,o){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(i,r,a){return Pl(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,a){return yn.killTweensOf(i,r,a)},e})(Ul);Di(Pn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});di("staggerTo,staggerFrom,staggerFromTo",function(s){Pn[s]=function(){var e=new ei,t=Xf.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});var up=function(e,t,n){return e[t]=n},Bg=function(e,t,n){return e[t](n)},nb=function(e,t,n,i){return e[t](i.fp,n)},ib=function(e,t,n){return e.setAttribute(t,n)},wh=function(e,t){return Tn(e[t])?Bg:Mh(e[t])&&e.setAttribute?ib:up},zg=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},sb=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},hp=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},dp=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},rb=function(e,t,n,i){for(var r=this._pt,a;r;)a=r._next,r.p===i&&r.modifier(e,t,n),r=a},ab=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?bh(this,t,"_pt"):t.dep||(n=1),t=i;return!n},ob=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},fp=function(e){for(var t=e._pt,n,i,r,a;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:a)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:a=t,t=n}e._pt=r},fi=(function(){function s(t,n,i,r,a,o,l,c,u){this.t=n,this.s=r,this.c=a,this.p=i,this.r=o||zg,this.d=l||this,this.set=c||up,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=ob,this.m=n,this.mt=r,this.tween=i},s})();di(tp+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return ep[s]=1});Li.TweenMax=Li.TweenLite=Pn;Li.TimelineLite=Li.TimelineMax=ei;yn=new ei({sortChildren:!1,defaults:Ll,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Si.stringFilter=rp;var Kr=[],fh={},lb=[],ug=0,cb=0,zf=function(e){return(fh[e]||lb).map(function(t){return t()})},Ol=function(){var e=Date.now(),t=[];e-ug>2&&(zf("matchMediaInit"),Kr.forEach(function(n){var i=n.queries,r=n.conditions,a,o,l,c;for(o in i)a=Ls.matchMedia(i[o]).matches,a&&(l=1),a!==r[o]&&(r[o]=a,c=1);c&&(n.revert(),l&&t.push(n))}),zf("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),ug=e,zf("matchMedia"))},kg=(function(){function s(t,n){this.selector=n&&qf(n),this.data=[],this._r=[],this.isReverted=!1,this.id=cb++,t&&this.add(t)}var e=s.prototype;return e.add=function(n,i,r){Tn(n)&&(r=i,i=n,n=Tn);var a=this,o=function(){var c=mn,u=a.selector,d;return c&&c!==a&&c.data.push(a),r&&(a.selector=qf(r)),mn=a,d=i.apply(a,arguments),Tn(d)&&a._r.push(d),mn=c,a.selector=u,a.isReverted=!1,d};return a.last=o,n===Tn?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var i=mn;mn=null,n(this),mn=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof Pn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var o=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof ei?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Pn)&&c.revert&&c.revert(n);r._r.forEach(function(u){return u(n,r)}),r.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=Kr.length;a--;)Kr[a].id===this.id&&Kr.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(Ol):o.removeEventListener("change",Ol)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},s})(),ub=(function(){function s(t){this.contexts=[],this.scope=t,mn&&mn.data.push(this)}var e=s.prototype;return e.add=function(n,i,r){Ns(n)||(n={matches:n});var a=new kg(0,r||this.scope),o=a.conditions={},l,c,u;mn&&!a.selector&&(a.selector=mn.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?u=1:(l=Ls.matchMedia(n[c]),l&&(Kr.indexOf(a)<0&&Kr.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(Ol):l.addEventListener("change",Ol),(a._mqs||(a._mqs=[])).push(l)));return u&&i(a,function(d){return a.add(null,d)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),yh={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return Dg(i)})},timeline:function(e){return new ei(e)},getTweensOf:function(e,t){return yn.getTweensOf(e,t)},getProperty:function(e,t,n,i){kn(e)&&(e=Ki(e)[0]);var r=br(e||{}).get,a=n?yg:vg;return n==="native"&&(n=""),e&&(t?a((vi[t]&&vi[t].get||r)(e,t,n,i)):function(o,l,c){return a((vi[o]&&vi[o].get||r)(e,o,l,c))})},quickSetter:function(e,t,n){if(e=Ki(e),e.length>1){var i=e.map(function(u){return ni.quickSetter(u,t,n)}),r=i.length;return function(u){for(var d=r;d--;)i[d](u)}}e=e[0]||{};var a=vi[t],o=br(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var d=new a;lo._pt=0,d.init(e,n?u+n:u,lo,0,[e]),d.render(1,d),lo._pt&&dp(1,lo)}:o.set(e,l);return a?c:function(u){return c(e,l,n?u+n:u,o,1)}},quickTo:function(e,t,n){var i,r=ni.to(e,Di((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,u){return r.resetTo(t,l,c,u)};return a.tween=r,a},isTweening:function(e){return yn.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Jr(e.ease,Ll.ease)),rg(Ll,e||{})},config:function(e){return rg(Si,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,a=e.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!vi[o]&&!Li[o]&&Dl(t+" effect requires "+o+" plugin.")}),Ff[t]=function(o,l,c){return n(Ki(o),Di(l||{},r),c)},a&&(ei.prototype[t]=function(o,l,c){return this.add(Ff[t](o,Ns(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){Nt[e]=Jr(t)},parseEase:function(e,t){return arguments.length?Jr(e,t):Nt},getById:function(e){return yn.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new ei(e),i,r;for(n.smoothChildTiming=Mi(e.smoothChildTiming),yn.remove(n),n._dp=0,n._time=n._tTime=yn._time,i=yn._first;i;)r=i._next,(t||!(!i._dur&&i instanceof Pn&&i.vars.onComplete===i._targets[0]))&&Ds(n,i,i._start-i._delay),i=r;return Ds(yn,n,0),n},context:function(e,t){return e?new kg(e,t):mn},matchMedia:function(e){return new ub(e)},matchMediaRefresh:function(){return Kr.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Ol()},addEventListener:function(e,t){var n=fh[e]||(fh[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=fh[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:HS,wrapYoyo:GS,distribute:Ag,random:Cg,snap:Rg,normalize:kS,getUnit:$n,clamp:US,splitColor:Ng,toArray:Ki,selector:qf,mapRange:Ig,pipe:BS,unitize:zS,interpolate:VS,shuffle:wg},install:mg,effects:Ff,ticker:yi,updateRoot:ei.updateRoot,plugins:vi,globalTimeline:yn,core:{PropTween:fi,globals:gg,Tween:Pn,Timeline:ei,Animation:Ul,getCache:br,_removeLinkedListItem:bh,reverting:function(){return Yn},context:function(e){return e&&mn&&(mn.data.push(e),e._ctx=mn),mn},suppressOverwrites:function(e){return Zf=e}}};di("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return yh[s]=Pn[s]});yi.add(ei.updateRoot);lo=yh.to({},{duration:0});var hb=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},db=function(e,t){var n=e._targets,i,r,a;for(i in t)for(r=n.length;r--;)a=e._ptLookup[r][i],a&&(a=a.d)&&(a._pt&&(a=hb(a,i)),a&&a.modifier&&a.modifier(t[i],e,n[r],i))},kf=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,a){a._onInit=function(o){var l,c;if(kn(r)&&(l={},di(r,function(u){return l[u]=1}),r=l),t){l={};for(c in r)l[c]=t(r[c]);r=l}db(o,r)}}}},ni=yh.registerPlugin({name:"attr",init:function(e,t,n,i,r){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],i,r,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)Yn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},kf("roundProps",Yf),kf("modifiers"),kf("snap",Rg))||yh;Pn.version=ei.version=ni.version="3.15.1";pg=1;Jf()&&fo();var fb=Nt.Power0,pb=Nt.Power1,mb=Nt.Power2,gb=Nt.Power3,_b=Nt.Power4,xb=Nt.Linear,vb=Nt.Quad,yb=Nt.Cubic,Mb=Nt.Quart,Sb=Nt.Quint,bb=Nt.Strong,Eb=Nt.Elastic,Tb=Nt.Back,wb=Nt.SteppedEase,Ab=Nt.Bounce,Rb=Nt.Sine,Cb=Nt.Expo,Pb=Nt.Circ;var Hg,wr,go,vp,sa,Ib,Gg,yp,Lb=function(){return typeof window<"u"},sr={},ia=180/Math.PI,_o=Math.PI/180,mo=Math.atan2,Vg=1e8,Mp=/([A-Z])/g,Db=/(left|right|width|margin|padding|x)/i,Nb=/[\s,\(]\S/,Fs={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},mp=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Fb=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Ub=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Ob=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Bb=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Kg=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},jg=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},zb=function(e,t,n){return e.style[t]=n},kb=function(e,t,n){return e.style.setProperty(t,n)},Hb=function(e,t,n){return e._gsap[t]=n},Gb=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},Vb=function(e,t,n,i,r){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(r,a)},Wb=function(e,t,n,i,r){var a=e._gsap;a[t]=n,a.renderTransform(r,a)},Mn="transform",bi=Mn+"Origin",Xb=function s(e,t){var n=this,i=this.target,r=i.style,a=i._gsap;if(e in sr&&r){if(this.tfm=this.tfm||{},e!=="transform")e=Fs[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=ir(i,o)}):this.tfm[e]=a.x?a[e]:ir(i,e),e===bi&&(this.tfm.zOrigin=a.zOrigin);else return Fs.transform.split(",").forEach(function(o){return s.call(n,o,t)});if(this.props.indexOf(Mn)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(bi,t,"")),e=Mn}(r||t)&&this.props.push(e,t,r[e])},Qg=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},qb=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,a;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(Mp,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=yp(),(!r||!r.isStart)&&!n[Mn]&&(Qg(n),i.zOrigin&&n[bi]&&(n[bi]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},e1=function(e,t){var n={target:e,props:[],revert:qb,save:Xb};return e._gsap||ni.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},t1,gp=function(e,t){var n=wr.createElementNS?wr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):wr.createElement(e);return n&&n.style?n:wr.createElement(e)},Ni=function s(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Mp,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&s(e,xo(t)||t,1)||""},Wg="O,Moz,ms,Ms,Webkit".split(","),xo=function(e,t,n){var i=t||sa,r=i.style,a=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(Wg[a]+e in r););return a<0?null:(a===3?"ms":a>=0?Wg[a]:"")+e},_p=function(){Lb()&&window.document&&(Hg=window,wr=Hg.document,go=wr.documentElement,sa=gp("div")||{style:{}},Ib=gp("div"),Mn=xo(Mn),bi=Mn+"Origin",sa.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",t1=!!xo("perspective"),yp=ni.core.reverting,vp=1)},Xg=function(e){var t=e.ownerSVGElement,n=gp("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),r;i.style.display="block",n.appendChild(i),go.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),go.removeChild(n),r},qg=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},n1=function(e){var t,n;try{t=e.getBBox()}catch{t=Xg(e),n=1}return t&&(t.width||t.height)||n||(t=Xg(e)),t&&!t.width&&!t.x&&!t.y?{x:+qg(e,["x","cx","x1"])||0,y:+qg(e,["y","cy","y1"])||0,width:0,height:0}:t},i1=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&n1(e))},Rr=function(e,t){if(t){var n=e.style,i;t in sr&&t!==bi&&(t=Mn),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Mp,"-$1").toLowerCase())):n.removeAttribute(t)}},Ar=function(e,t,n,i,r,a){var o=new fi(e._pt,t,n,0,1,a?jg:Kg);return e._pt=o,o.b=i,o.e=r,e._props.push(n),o},Yg={deg:1,rad:1,turn:1},Yb={grid:1,flex:1},Cr=function s(e,t,n,i){var r=parseFloat(n)||0,a=(n+"").trim().substr((r+"").length)||"px",o=sa.style,l=Db.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,h=i==="px",f=i==="%",g,_,m,p;if(i===a||!r||Yg[i]||Yg[a])return r;if(a!=="px"&&!h&&(r=s(e,t,n,"px")),p=e.getCTM&&i1(e),(f||a==="%")&&(sr[t]||~t.indexOf("adius")))return g=p?e.getBBox()[l?"width":"height"]:e[u],wn(f?r/g*d:r/100*g);if(o[l?"width":"height"]=d+(h?a:i),_=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,p&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===wr||!_.appendChild)&&(_=wr.body),m=_._gsap,m&&f&&m.width&&l&&m.time===yi.time&&!m.uncache)return wn(r/m.width*d);if(f&&(t==="height"||t==="width")){var M=e.style[t];e.style[t]=d+i,g=e[u],M?e.style[t]=M:Rr(e,t)}else(f||a==="%")&&!Yb[Ni(_,"display")]&&(o.position=Ni(e,"position")),_===e&&(o.position="static"),_.appendChild(sa),g=sa[u],_.removeChild(sa),o.position="absolute";return l&&f&&(m=br(_),m.time=yi.time,m.width=_[u]),wn(h?g*r/d:g&&r?d/g*r:0)},ir=function(e,t,n,i){var r;return vp||_p(),t in Fs&&t!=="transform"&&(t=Fs[t],~t.indexOf(",")&&(t=t.split(",")[0])),sr[t]&&t!=="transform"?(r=Hl(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:Rh(Ni(e,bi))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=Ah[t]&&Ah[t](e,t,n)||Ni(e,t)||ip(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Cr(e,t,r,n)+n:r},$b=function(e,t,n,i){if(!n||n==="none"){var r=xo(t,e,1),a=r&&Ni(e,r,1);a&&a!==n?(t=r,n=a):t==="borderColor"&&(n=Ni(e,"borderTopColor"))}var o=new fi(this._pt,e.style,t,0,1,hp),l=0,c=0,u,d,h,f,g,_,m,p,M,S,v,E;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Ni(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=e.style[t],e.style[t]=i,i=Ni(e,t)||i,_?e.style[t]=_:Rr(e,t)),u=[n,i],rp(u),n=u[0],i=u[1],h=n.match(jr)||[],E=i.match(jr)||[],E.length){for(;d=jr.exec(i);)m=d[0],M=i.substring(l,d.index),g?g=(g+1)%5:(M.substr(-5)==="rgba("||M.substr(-5)==="hsla(")&&(g=1),m!==(_=h[c++]||"")&&(f=parseFloat(_)||0,v=_.substr((f+"").length),m.charAt(1)==="="&&(m=Qr(f,m)+v),p=parseFloat(m),S=m.substr((p+"").length),l=jr.lastIndex-S.length,S||(S=S||Si.units[t]||v,l===i.length&&(i+=S,o.e+=S)),v!==S&&(f=Cr(e,t,_,S)||0),o._pt={_next:o._pt,p:M||c===1?M:",",s:f,c:p-f,m:g&&g<4||t==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=t==="display"&&i==="none"?jg:Kg;return jf.test(i)&&(o.e=0),this._pt=o,o},$g={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Zb=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=$g[n]||n,t[1]=$g[i]||i,t.join(" ")},Jb=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,a=n._gsap,o,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)o=r[c],sr[o]&&(l=1,o=o==="transformOrigin"?bi:Mn),Rr(n,o);l&&(Rr(n,Mn),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Hl(n,1),a.uncache=1,Qg(i)))}},Ah={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var a=e._pt=new fi(e._pt,t,n,0,0,Jb);return a.u=i,a.pr=-10,a.tween=r,e._props.push(n),1}}},kl=[1,0,0,1,0,0],s1={},r1=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Zg=function(e){var t=Ni(e,Mn);return r1(t)?kl:t.substr(7).match(Kf).map(wn)},Sp=function(e,t){var n=e._gsap||br(e),i=e.style,r=Zg(e),a,o,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?kl:r):(r===kl&&!e.offsetParent&&e!==go&&!n.svg&&(l=i.display,i.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,go.appendChild(e)),r=Zg(e),l?i.display=l:Rr(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):go.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},xp=function(e,t,n,i,r,a){var o=e._gsap,l=r||Sp(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,d=o.xOffset||0,h=o.yOffset||0,f=l[0],g=l[1],_=l[2],m=l[3],p=l[4],M=l[5],S=t.split(" "),v=parseFloat(S[0])||0,E=parseFloat(S[1])||0,T,x,b,R;n?l!==kl&&(x=f*m-g*_)&&(b=v*(m/x)+E*(-_/x)+(_*M-m*p)/x,R=v*(-g/x)+E*(f/x)-(f*M-g*p)/x,v=b,E=R):(T=n1(e),v=T.x+(~S[0].indexOf("%")?v/100*T.width:v),E=T.y+(~(S[1]||S[0]).indexOf("%")?E/100*T.height:E)),i||i!==!1&&o.smooth?(p=v-c,M=E-u,o.xOffset=d+(p*f+M*_)-p,o.yOffset=h+(p*g+M*m)-M):o.xOffset=o.yOffset=0,o.xOrigin=v,o.yOrigin=E,o.smooth=!!i,o.origin=t,o.originIsAbsolute=!!n,e.style[bi]="0px 0px",a&&(Ar(a,o,"xOrigin",c,v),Ar(a,o,"yOrigin",u,E),Ar(a,o,"xOffset",d,o.xOffset),Ar(a,o,"yOffset",h,o.yOffset)),e.setAttribute("data-svg-origin",v+" "+E)},Hl=function(e,t){var n=e._gsap||new ap(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=Ni(e,bi)||"0",u,d,h,f,g,_,m,p,M,S,v,E,T,x,b,R,C,L,V,D,U,q,ee,X,re,N,W,$,Z,Fe,J,me;return u=d=h=_=m=p=M=S=v=0,f=g=1,n.svg=!!(e.getCTM&&i1(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Mn]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Mn]!=="none"?l[Mn]:"")),i.scale=i.rotate=i.translate="none"),x=Sp(e,n.svg),n.svg&&(n.uncache?(re=e.getBBox(),c=n.xOrigin-re.x+"px "+(n.yOrigin-re.y)+"px",X=""):X=!t&&e.getAttribute("data-svg-origin"),xp(e,X||c,!!X||n.originIsAbsolute,n.smooth!==!1,x)),E=n.xOrigin||0,T=n.yOrigin||0,x!==kl&&(L=x[0],V=x[1],D=x[2],U=x[3],u=q=x[4],d=ee=x[5],x.length===6?(f=Math.sqrt(L*L+V*V),g=Math.sqrt(U*U+D*D),_=L||V?mo(V,L)*ia:0,M=D||U?mo(D,U)*ia+_:0,M&&(g*=Math.abs(Math.cos(M*_o))),n.svg&&(u-=E-(E*L+T*D),d-=T-(E*V+T*U))):(me=x[6],Fe=x[7],W=x[8],$=x[9],Z=x[10],J=x[11],u=x[12],d=x[13],h=x[14],b=mo(me,Z),m=b*ia,b&&(R=Math.cos(-b),C=Math.sin(-b),X=q*R+W*C,re=ee*R+$*C,N=me*R+Z*C,W=q*-C+W*R,$=ee*-C+$*R,Z=me*-C+Z*R,J=Fe*-C+J*R,q=X,ee=re,me=N),b=mo(-D,Z),p=b*ia,b&&(R=Math.cos(-b),C=Math.sin(-b),X=L*R-W*C,re=V*R-$*C,N=D*R-Z*C,J=U*C+J*R,L=X,V=re,D=N),b=mo(V,L),_=b*ia,b&&(R=Math.cos(b),C=Math.sin(b),X=L*R+V*C,re=q*R+ee*C,V=V*R-L*C,ee=ee*R-q*C,L=X,q=re),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,p=180-p),f=wn(Math.sqrt(L*L+V*V+D*D)),g=wn(Math.sqrt(ee*ee+me*me)),b=mo(q,ee),M=Math.abs(b)>2e-4?b*ia:0,v=J?1/(J<0?-J:J):0),n.svg&&(X=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!r1(Ni(e,Mn)),X&&e.setAttribute("transform",X))),Math.abs(M)>90&&Math.abs(M)<270&&(r?(f*=-1,M+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,M+=M<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=h+a,n.scaleX=wn(f),n.scaleY=wn(g),n.rotation=wn(_)+o,n.rotationX=wn(m)+o,n.rotationY=wn(p)+o,n.skewX=M+o,n.skewY=S+o,n.transformPerspective=v+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[bi]=Rh(c)),n.xOffset=n.yOffset=0,n.force3D=Si.force3D,n.renderTransform=n.svg?jb:t1?a1:Kb,n.uncache=0,n},Rh=function(e){return(e=e.split(" "))[0]+" "+e[1]},pp=function(e,t,n){var i=$n(t);return wn(parseFloat(t)+parseFloat(Cr(e,"x",n+"px",i)))+i},Kb=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,a1(e,t)},ta="0deg",zl="0px",na=") ",a1=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,h=n.skewX,f=n.skewY,g=n.scaleX,_=n.scaleY,m=n.transformPerspective,p=n.force3D,M=n.target,S=n.zOrigin,v="",E=p==="auto"&&e&&e!==1||p===!0;if(S&&(d!==ta||u!==ta)){var T=parseFloat(u)*_o,x=Math.sin(T),b=Math.cos(T),R;T=parseFloat(d)*_o,R=Math.cos(T),a=pp(M,a,x*R*-S),o=pp(M,o,-Math.sin(T)*-S),l=pp(M,l,b*R*-S+S)}m!==zl&&(v+="perspective("+m+na),(i||r)&&(v+="translate("+i+"%, "+r+"%) "),(E||a!==zl||o!==zl||l!==zl)&&(v+=l!==zl||E?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+na),c!==ta&&(v+="rotate("+c+na),u!==ta&&(v+="rotateY("+u+na),d!==ta&&(v+="rotateX("+d+na),(h!==ta||f!==ta)&&(v+="skew("+h+", "+f+na),(g!==1||_!==1)&&(v+="scale("+g+", "+_+na),M.style[Mn]=v||"translate(0, 0)"},jb=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,h=n.scaleY,f=n.target,g=n.xOrigin,_=n.yOrigin,m=n.xOffset,p=n.yOffset,M=n.forceCSS,S=parseFloat(a),v=parseFloat(o),E,T,x,b,R;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=_o,c*=_o,E=Math.cos(l)*d,T=Math.sin(l)*d,x=Math.sin(l-c)*-h,b=Math.cos(l-c)*h,c&&(u*=_o,R=Math.tan(c-u),R=Math.sqrt(1+R*R),x*=R,b*=R,u&&(R=Math.tan(u),R=Math.sqrt(1+R*R),E*=R,T*=R)),E=wn(E),T=wn(T),x=wn(x),b=wn(b)):(E=d,b=h,T=x=0),(S&&!~(a+"").indexOf("px")||v&&!~(o+"").indexOf("px"))&&(S=Cr(f,"x",a,"px"),v=Cr(f,"y",o,"px")),(g||_||m||p)&&(S=wn(S+g-(g*E+_*x)+m),v=wn(v+_-(g*T+_*b)+p)),(i||r)&&(R=f.getBBox(),S=wn(S+i/100*R.width),v=wn(v+r/100*R.height)),R="matrix("+E+","+T+","+x+","+b+","+S+","+v+")",f.setAttribute("transform",R),M&&(f.style[Mn]=R)},Qb=function(e,t,n,i,r){var a=360,o=kn(r),l=parseFloat(r)*(o&&~r.indexOf("rad")?ia:1),c=l-i,u=i+c+"deg",d,h;return o&&(d=r.split("_")[1],d==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),d==="cw"&&c<0?c=(c+a*Vg)%a-~~(c/a)*a:d==="ccw"&&c>0&&(c=(c-a*Vg)%a-~~(c/a)*a)),e._pt=h=new fi(e._pt,t,n,i,c,Fb),h.e=u,h.u="deg",e._props.push(n),h},Jg=function(e,t){for(var n in t)e[n]=t[n];return e},e3=function(e,t,n){var i=Jg({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,u,d,h,f,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[Mn]=t,o=Hl(n,1),Rr(n,Mn),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Mn],a[Mn]=t,o=Hl(n,1),a[Mn]=c);for(l in sr)c=i[l],u=o[l],c!==u&&r.indexOf(l)<0&&(f=$n(c),g=$n(u),d=f!==g?Cr(n,l,c,g):parseFloat(c),h=parseFloat(u),e._pt=new fi(e._pt,o,l,d,h-d,mp),e._pt.u=g||0,e._props.push(l));Jg(o,i)};di("padding,margin,Width,Radius",function(s,e){var t="Top",n="Right",i="Bottom",r="Left",a=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(o){return e<2?s+o:"border"+o+s});Ah[e>1?"border"+s:s]=function(o,l,c,u,d){var h,f;if(arguments.length<4)return h=a.map(function(g){return ir(o,g,c)}),f=h.join(" "),f.split(h[0]).length===5?h[0]:f;h=(u+"").split(" "),f={},a.forEach(function(g,_){return f[g]=h[_]=h[_]||h[(_-1)/2|0]}),o.init(l,f,d)}});var bp={name:"css",register:_p,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var a=this._props,o=e.style,l=n.vars.startAt,c,u,d,h,f,g,_,m,p,M,S,v,E,T,x,b,R;vp||_p(),this.styles=this.styles||e1(e),b=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(vi[_]&&lp(_,t,n,i,e,r)))){if(f=typeof u,g=Ah[_],f==="function"&&(u=u.call(n,i,e,r),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=po(u)),g)g(this,e,_,u,n)&&(x=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",tr.lastIndex=0,tr.test(c)||(m=$n(c),p=$n(u),p?m!==p&&(c=Cr(e,_,c,p)+p):m&&(u+=m)),this.add(o,"setProperty",c,u,i,r,0,0,_),a.push(_),b.push(_,0,o[_]);else if(f!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,e,r):l[_],kn(c)&&~c.indexOf("random(")&&(c=po(c)),$n(c+"")||c==="auto"||(c+=Si.units[_]||$n(ir(e,_))||""),(c+"").charAt(1)==="="&&(c=ir(e,_))):c=ir(e,_),h=parseFloat(c),M=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),M&&(u=u.substr(2)),d=parseFloat(u),_ in Fs&&(_==="autoAlpha"&&(h===1&&ir(e,"visibility")==="hidden"&&d&&(h=0),b.push("visibility",0,o.visibility),Ar(this,o,"visibility",h?"inherit":"hidden",d?"inherit":"hidden",!d)),_!=="scale"&&_!=="transform"&&(_=Fs[_],~_.indexOf(",")&&(_=_.split(",")[0]))),S=_ in sr,S){if(this.styles.save(_),R=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=Ni(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var C=e.style.perspective;e.style.perspective=u,u=Ni(e,"perspective"),C?e.style.perspective=C:Rr(e,"perspective")}d=parseFloat(u)}if(v||(E=e._gsap,E.renderTransform&&!t.parseTransform||Hl(e,t.parseTransform),T=t.smoothOrigin!==!1&&E.smooth,v=this._pt=new fi(this._pt,o,Mn,0,1,E.renderTransform,E,0,-1),v.dep=1),_==="scale")this._pt=new fi(this._pt,E,"scaleY",E.scaleY,(M?Qr(E.scaleY,M+d):d)-E.scaleY||0,mp),this._pt.u=0,a.push("scaleY",_),_+="X";else if(_==="transformOrigin"){b.push(bi,0,o[bi]),u=Zb(u),E.svg?xp(e,u,0,T,0,this):(p=parseFloat(u.split(" ")[2])||0,p!==E.zOrigin&&Ar(this,E,"zOrigin",E.zOrigin,p),Ar(this,o,_,Rh(c),Rh(u)));continue}else if(_==="svgOrigin"){xp(e,u,1,T,0,this);continue}else if(_ in s1){Qb(this,E,_,h,M?Qr(h,M+u):u);continue}else if(_==="smoothOrigin"){Ar(this,E,"smooth",E.smooth,u);continue}else if(_==="force3D"){E[_]=u;continue}else if(_==="transform"){e3(this,u,e);continue}}else _ in o||(_=xo(_)||_);if(S||(d||d===0)&&(h||h===0)&&!Nb.test(u)&&_ in o)m=(c+"").substr((h+"").length),d||(d=0),p=$n(u)||(_ in Si.units?Si.units[_]:m),m!==p&&(h=Cr(e,_,c,p)),this._pt=new fi(this._pt,S?E:o,_,h,(M?Qr(h,M+d):d)-h,!S&&(p==="px"||_==="zIndex")&&t.autoRound!==!1?Bb:mp),this._pt.u=p||0,S&&R!==u?(this._pt.b=c,this._pt.e=R,this._pt.r=Ob):m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=Ub);else if(_ in o)$b.call(this,e,_,c,M?M+u:u);else if(_ in e)this.add(e,_,c||e[_],M?M+u:u,i,r);else if(_!=="parseTransform"){Sh(_,u);continue}S||(_ in o?b.push(_,0,o[_]):typeof e[_]=="function"?b.push(_,2,e[_]()):b.push(_,1,c||e[_])),a.push(_)}}x&&fp(this)},render:function(e,t){if(t.tween._time||!yp())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:ir,aliases:Fs,getSetter:function(e,t,n){var i=Fs[t];return i&&i.indexOf(",")<0&&(t=i),t in sr&&t!==bi&&(e._gsap.x||ir(e,"x"))?n&&Gg===n?t==="scale"?Gb:Hb:(Gg=n||{})&&(t==="scale"?Vb:Wb):e.style&&!Mh(e.style[t])?zb:~t.indexOf("-")?kb:wh(e,t)},core:{_removeProperty:Rr,_getMatrix:Sp}};ni.utils.checkPrefix=xo;ni.core.getStyleSaver=e1;(function(s,e,t,n){var i=di(s+","+e+","+t,function(r){sr[r]=1});di(e,function(r){Si.units[r]="deg",s1[r]=1}),Fs[i[13]]=s+","+e,di(n,function(r){var a=r.split(":");Fs[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");di("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){Si.units[s]="px"});ni.registerPlugin(bp);var Gl=ni.registerPlugin(bp)||ni,kw=Gl.core.Tween;var o1={F:{a:.587,d:[["M",.066,0],["L",.066,.745],["L",.576,.745],["L",.576,.61],["L",.221,.61],["L",.221,.421],["L",.526,.421],["L",.526,.286],["L",.221,.286],["L",.221,0]]},Y:{a:.672,d:[["M",.259,0],["L",.259,.325],["L",.011,.745],["L",.188,.745],["L",.368,.429],["L",.305,.429],["L",.484,.745],["L",.661,.745],["L",.414,.326],["L",.414,0]]},P:{a:.649,d:[["M",.066,0],["L",.066,.745],["L",.352,.745],["Q",.429,.745,.4885,.718],["Q",.548,.691,.582,.638],["Q",.616,.585,.616,.507],["Q",.616,.431,.5815,.378],["Q",.547,.325,.4875,.2975],["Q",.428,.27,.352,.27],["L",.221,.27],["L",.221,0],["M",.221,.405],["L",.353,.405],["Q",.386,.405,.41,.418],["Q",.434,.431,.4475,.454],["Q",.461,.477,.461,.507],["Q",.461,.538,.4475,.561],["Q",.434,.584,.41,.597],["Q",.386,.61,.353,.61],["L",.221,.61]]},C:{a:.772,d:[["M",.42,-.012],["Q",.34,-.012,.2715,.017],["Q",.203,.046,.152,.098],["Q",.101,.15,.0725,.22],["Q",.044,.29,.044,.373],["Q",.044,.456,.072,.5265],["Q",.1,.597,.151,.6485],["Q",.202,.7,.2705,.7285],["Q",.339,.757,.42,.757],["Q",.501,.757,.5655,.73],["Q",.63,.703,.675,.658],["Q",.72,.613,.739,.558],["L",.602,.492],["Q",.583,.546,.5355,.5815],["Q",.488,.617,.42,.617],["Q",.354,.617,.304,.586],["Q",.254,.555,.2265,.5005],["Q",.199,.446,.199,.373],["Q",.199,.3,.2265,.245],["Q",.254,.19,.304,.159],["Q",.354,.128,.42,.128],["Q",.488,.128,.5355,.1635],["Q",.583,.199,.602,.253],["L",.739,.187],["Q",.72,.132,.675,.087],["Q",.63,.042,.5655,.015],["Q",.501,-.012,.42,-.012]]},O:{a:.878,d:[["M",.439,-.012],["Q",.355,-.012,.283,.017],["Q",.211,.046,.1575,.0985],["Q",.104,.151,.074,.221],["Q",.044,.291,.044,.373],["Q",.044,.455,.0735,.525],["Q",.103,.595,.1565,.647],["Q",.21,.699,.282,.728],["Q",.354,.757,.439,.757],["Q",.524,.757,.596,.728],["Q",.668,.699,.7215,.647],["Q",.775,.595,.8045,.525],["Q",.834,.455,.834,.373],["Q",.834,.291,.804,.221],["Q",.774,.151,.7205,.0985],["Q",.667,.046,.595,.017],["Q",.523,-.012,.439,-.012],["M",.439,.128],["Q",.49,.128,.5335,.146],["Q",.577,.164,.61,.1965],["Q",.643,.229,.661,.274],["Q",.679,.319,.679,.373],["Q",.679,.427,.661,.4715],["Q",.643,.516,.61,.549],["Q",.577,.582,.5335,.5995],["Q",.49,.617,.439,.617],["Q",.388,.617,.3445,.5995],["Q",.301,.582,.268,.549],["Q",.235,.516,.217,.4715],["Q",.199,.427,.199,.373],["Q",.199,.319,.217,.274],["Q",.235,.229,.268,.1965],["Q",.301,.164,.3445,.146],["Q",.388,.128,.439,.128]]},R:{a:.667,d:[["M",.066,0],["L",.066,.745],["L",.351,.745],["Q",.428,.745,.4875,.718],["Q",.547,.691,.581,.638],["Q",.615,.585,.615,.507],["Q",.615,.431,.58,.3775],["Q",.545,.324,.486,.297],["L",.656,0],["L",.482,0],["L",.298,.329],["L",.398,.27],["L",.221,.27],["L",.221,0],["M",.221,.405],["L",.352,.405],["Q",.385,.405,.409,.418],["Q",.433,.431,.4465,.454],["Q",.46,.477,.46,.507],["Q",.46,.538,.4465,.561],["Q",.433,.584,.409,.597],["Q",.385,.61,.352,.61],["L",.221,.61]]}};function Us(s,e,t=0,n=1){let i=s<e*n;if(i){let a=Math.round(Math.min(s*.9,e*.78)),o=Math.round((s-a)/2),l=Math.round(Math.min(a*.68,e*.42)),c=e*.016,u=Math.min(24,Math.max(13,s*.039)),d=Math.round(Math.min(Math.max((e-l)/2,t+a*.54+c),e*.95-u*4.1-l-c*2)),h={x:o,y:d,w:a,h:l};return{P:i,toma:h,objeto:h,radio:Math.round(a*.05),hoja:{x:o,w:a,y:t,fin:d-c},sub:d+l+c*1.8}}let r=Math.round(s*.41);return{P:i,toma:{x:r,y:0,w:s-r,h:e},objeto:{x:r,y:0,w:s-r,h:e*.88},radio:0,hoja:{x:s*.04,w:s*.345,y:e*.07,fin:e*.8}}}var ra={r:.27,hex:[[-75.053,-.51,.148],[-74.585,-.51,.18],[-74.819,-.915,.194],[-74.351,-.915,.181],[-75.053,-1.32,.164],[-74.585,-1.32,.194],[-74.118,-1.32,.199],[-73.65,-1.32,.13],[-75.287,-1.725,.156],[-74.819,-1.725,.196],[-74.351,-1.725,.192],[-73.884,-1.725,.122],[-75.988,-2.13,.12],[-75.521,-2.13,.126],[-75.053,-2.13,.128],[-74.585,-2.13,.152],[-74.118,-2.13,.156],[-73.65,-2.13,.193],[-73.182,-2.13,.138],[-76.222,-2.535,.151],[-75.754,-2.535,.139],[-75.287,-2.535,.124],[-74.819,-2.535,.152],[-74.351,-2.535,.175],[-73.884,-2.535,.178],[-73.416,-2.535,.184],[-72.948,-2.535,.136],[-72.481,-2.535,.148],[-72.013,-2.535,.191],[-71.545,-2.535,.129],[-71.078,-2.535,.144],[-70.61,-2.535,.157],[-77.391,-2.94,.164],[-76.923,-2.94,.139],[-76.456,-2.94,.141],[-75.988,-2.94,.148],[-75.521,-2.94,.175],[-75.053,-2.94,.176],[-74.585,-2.94,.167],[-74.118,-2.94,.15],[-73.65,-2.94,.15],[-73.182,-2.94,.139],[-72.715,-2.94,.192],[-72.247,-2.94,.169],[-71.779,-2.94,.187],[-71.312,-2.94,.165],[-70.844,-2.94,.133],[-70.376,-2.94,.192],[-78.093,-3.345,.217],[-77.625,-3.345,.154],[-77.157,-3.345,.164],[-76.69,-3.345,.128],[-76.222,-3.345,.155],[-75.754,-3.345,.149],[-75.287,-3.345,.162],[-74.819,-3.345,.16],[-74.351,-3.345,.134],[-73.884,-3.345,.18],[-73.416,-3.345,.161],[-72.948,-3.345,.169],[-72.481,-3.345,.159],[-72.013,-3.345,.163],[-71.545,-3.345,.188],[-71.078,-3.345,.166],[-70.61,-3.345,.145],[-80.665,-3.75,.176],[-78.326,-3.75,.283],[-77.859,-3.75,.219],[-77.391,-3.75,.169],[-76.923,-3.75,.14],[-76.456,-3.75,.163],[-75.988,-3.75,.176],[-75.521,-3.75,.177],[-75.053,-3.75,.172],[-74.585,-3.75,.172],[-74.118,-3.75,.16],[-73.65,-3.75,.135],[-73.182,-3.75,.198],[-72.715,-3.75,.169],[-72.247,-3.75,.129],[-71.779,-3.75,.127],[-71.312,-3.75,.123],[-70.844,-3.75,.156],[-80.899,-4.155,.244],[-78.56,-4.155,.347],[-78.093,-4.155,.245],[-77.625,-4.155,.158],[-77.157,-4.155,.173],[-76.69,-4.155,.18],[-76.222,-4.155,.197],[-75.754,-4.155,.139],[-75.287,-4.155,.124],[-74.819,-4.155,.19],[-74.351,-4.155,.167],[-73.884,-4.155,.128],[-73.416,-4.155,.192],[-72.948,-4.155,.198],[-72.481,-4.155,.187],[-72.013,-4.155,.145],[-71.545,-4.155,.177],[-71.078,-4.155,.125],[-70.61,-4.155,.137],[-70.142,-4.155,.143],[-81.132,-4.56,.224],[-80.665,-4.56,.236],[-80.197,-4.56,.484],[-79.729,-4.56,.744],[-78.326,-4.56,.498],[-77.859,-4.56,.237],[-77.391,-4.56,.208],[-76.923,-4.56,.178],[-76.456,-4.56,.182],[-75.988,-4.56,.149],[-75.521,-4.56,.193],[-75.053,-4.56,.137],[-74.585,-4.56,.179],[-74.118,-4.56,.177],[-73.65,-4.56,.166],[-73.182,-4.56,.156],[-72.715,-4.56,.192],[-72.247,-4.56,.138],[-80.899,-4.965,.299],[-80.431,-4.965,.392],[-79.963,-4.965,.841],[-79.496,-4.965,1.125],[-78.56,-4.965,.5],[-78.093,-4.965,.347],[-77.625,-4.965,.267],[-77.157,-4.965,.179],[-76.69,-4.965,.156],[-76.222,-4.965,.137],[-75.754,-4.965,.177],[-75.287,-4.965,.192],[-74.819,-4.965,.161],[-74.351,-4.965,.13],[-73.884,-4.965,.175],[-73.416,-4.965,.186],[-72.948,-4.965,.196],[-80.665,-5.37,.226],[-80.197,-5.37,.64],[-79.729,-5.37,.569],[-79.262,-5.37,1.012],[-78.794,-5.37,.821],[-78.326,-5.37,.578],[-77.859,-5.37,.283],[-77.391,-5.37,.209],[-76.923,-5.37,.187],[-76.456,-5.37,.198],[-75.988,-5.37,.177],[-75.521,-5.37,.127],[-75.053,-5.37,.191],[-74.585,-5.37,.16],[-74.118,-5.37,.146],[-73.65,-5.37,.132],[-73.182,-5.37,.132],[-80.431,-5.775,.246],[-79.963,-5.775,.431],[-79.496,-5.775,.904],[-79.028,-5.775,1.002],[-78.56,-5.775,.965],[-78.093,-5.775,.673],[-77.625,-5.775,.316],[-77.157,-5.775,.154],[-76.69,-5.775,.168],[-76.222,-5.775,.141],[-75.754,-5.775,.188],[-75.287,-5.775,.195],[-74.819,-5.775,.192],[-74.351,-5.775,.153],[-73.884,-5.775,.19],[-73.416,-5.775,.198],[-80.665,-6.18,.204],[-80.197,-6.18,.264],[-79.729,-6.18,.601],[-79.262,-6.18,.613],[-78.794,-6.18,1.131],[-78.326,-6.18,.637],[-77.859,-6.18,.449],[-77.391,-6.18,.328],[-76.923,-6.18,.239],[-76.456,-6.18,.188],[-75.988,-6.18,.136],[-75.521,-6.18,.138],[-75.053,-6.18,.166],[-74.585,-6.18,.125],[-74.118,-6.18,.177],[-73.65,-6.18,.177],[-79.963,-6.585,.488],[-79.496,-6.585,.727],[-79.028,-6.585,1.069],[-78.56,-6.585,.953],[-78.093,-6.585,.55],[-77.625,-6.585,.358],[-77.157,-6.585,.28],[-76.69,-6.585,.186],[-76.222,-6.585,.135],[-75.754,-6.585,.181],[-75.287,-6.585,.18],[-74.819,-6.585,.168],[-74.351,-6.585,.142],[-73.884,-6.585,.157],[-73.416,-6.585,.13],[-79.729,-6.99,.473],[-79.262,-6.99,.788],[-78.794,-6.99,.974],[-78.326,-6.99,.688],[-77.859,-6.99,.511],[-77.391,-6.99,.515],[-76.923,-6.99,.267],[-76.456,-6.99,.165],[-75.988,-6.99,.153],[-75.521,-6.99,.184],[-75.053,-6.99,.146],[-74.585,-6.99,.142],[-74.118,-6.99,.191],[-79.496,-7.395,.458],[-79.028,-7.395,.614],[-78.56,-7.395,.737],[-78.093,-7.395,.988],[-77.625,-7.395,.76],[-77.157,-7.395,.459],[-76.69,-7.395,.25],[-76.222,-7.395,.209],[-75.754,-7.395,.203],[-75.287,-7.395,.184],[-74.819,-7.395,.15],[-74.351,-7.395,.146],[-79.262,-7.8,.596],[-78.794,-7.8,.823],[-78.326,-7.8,1.156],[-77.859,-7.8,1.094],[-77.391,-7.8,.548],[-76.923,-7.8,.38],[-76.456,-7.8,.268],[-75.988,-7.8,.136],[-75.521,-7.8,.197],[-75.053,-7.8,.165],[-74.585,-7.8,.166],[-74.118,-7.8,.151],[-78.56,-8.205,.878],[-78.093,-8.205,1.112],[-77.625,-8.205,.633],[-77.157,-8.205,.627],[-76.69,-8.205,.343],[-76.222,-8.205,.203],[-75.754,-8.205,.166],[-75.287,-8.205,.204],[-74.819,-8.205,.197],[-74.351,-8.205,.154],[-73.884,-8.205,.141],[-78.326,-8.61,1.087],[-77.859,-8.61,1.064],[-77.391,-8.61,.955],[-76.923,-8.61,.669],[-76.456,-8.61,.327],[-75.988,-8.61,.272],[-75.521,-8.61,.175],[-75.053,-8.61,.131],[-74.585,-8.61,.184],[-74.118,-8.61,.15],[-73.65,-8.61,.148],[-78.56,-9.015,.694],[-78.093,-9.015,.741],[-77.625,-9.015,1.223],[-77.157,-9.015,.835],[-76.69,-9.015,.572],[-76.222,-9.015,.362],[-75.754,-9.015,.189],[-75.287,-9.015,.141],[-74.819,-9.015,.193],[-74.351,-9.015,.16],[-73.884,-9.015,.132],[-73.416,-9.015,.148],[-78.326,-9.42,.474],[-77.859,-9.42,.765],[-77.391,-9.42,1.01],[-76.923,-9.42,.674],[-76.456,-9.42,.431],[-75.988,-9.42,.288],[-75.521,-9.42,.18],[-75.053,-9.42,.187],[-74.585,-9.42,.195],[-74.118,-9.42,.165],[-73.65,-9.42,.157],[-73.182,-9.42,.147],[-78.093,-9.825,.603],[-77.625,-9.825,1.101],[-77.157,-9.825,1.021],[-76.69,-9.825,.73],[-76.222,-9.825,.445],[-75.754,-9.825,.385],[-75.287,-9.825,.187],[-74.819,-9.825,.153],[-74.351,-9.825,.203],[-73.884,-9.825,.192],[-73.416,-9.825,.128],[-72.948,-9.825,.173],[-72.481,-9.825,.142],[-77.859,-10.23,.488],[-77.391,-10.23,.728],[-76.923,-10.23,.787],[-76.456,-10.23,.967],[-75.988,-10.23,.523],[-75.521,-10.23,.299],[-75.053,-10.23,.239],[-74.585,-10.23,.17],[-74.118,-10.23,.125],[-73.65,-10.23,.161],[-73.182,-10.23,.138],[-72.715,-10.23,.14],[-72.247,-10.23,.181],[-71.779,-10.23,.143],[-71.312,-10.23,.184],[-70.844,-10.23,.178],[-77.625,-10.635,.491],[-77.157,-10.635,.87],[-76.69,-10.635,1.207],[-76.222,-10.635,.801],[-75.754,-10.635,.755],[-75.287,-10.635,.48],[-74.819,-10.635,.295],[-74.351,-10.635,.15],[-73.884,-10.635,.13],[-73.416,-10.635,.165],[-72.948,-10.635,.125],[-72.481,-10.635,.169],[-72.013,-10.635,.177],[-71.545,-10.635,.145],[-71.078,-10.635,.132],[-77.391,-11.04,.728],[-76.923,-11.04,.607],[-76.456,-11.04,1.197],[-75.988,-11.04,1.092],[-75.521,-11.04,.615],[-75.053,-11.04,.459],[-74.585,-11.04,.344],[-74.118,-11.04,.151],[-73.65,-11.04,.18],[-73.182,-11.04,.189],[-72.715,-11.04,.139],[-72.247,-11.04,.158],[-71.779,-11.04,.174],[-71.312,-11.04,.149],[-70.844,-11.04,.182],[-69.909,-11.04,.128],[-77.157,-11.445,.518],[-76.69,-11.445,.777],[-76.222,-11.445,1.192],[-75.754,-11.445,.943],[-75.287,-11.445,.655],[-74.819,-11.445,.617],[-74.351,-11.445,.263],[-73.884,-11.445,.182],[-73.416,-11.445,.216],[-72.948,-11.445,.128],[-72.481,-11.445,.126],[-72.013,-11.445,.142],[-71.545,-11.445,.123],[-71.078,-11.445,.173],[-70.61,-11.445,.133],[-70.142,-11.445,.134],[-69.675,-11.445,.18],[-76.923,-11.85,.535],[-76.456,-11.85,.845],[-75.988,-11.85,.787],[-75.521,-11.85,.714],[-75.053,-11.85,.641],[-74.585,-11.85,.516],[-74.118,-11.85,.415],[-73.65,-11.85,.215],[-73.182,-11.85,.239],[-72.715,-11.85,.171],[-72.247,-11.85,.203],[-71.779,-11.85,.15],[-71.312,-11.85,.14],[-70.844,-11.85,.148],[-70.376,-11.85,.195],[-69.909,-11.85,.178],[-69.441,-11.85,.195],[-76.69,-12.255,.518],[-76.222,-12.255,.701],[-75.754,-12.255,.819],[-75.287,-12.255,1.071],[-74.819,-12.255,.791],[-74.351,-12.255,.467],[-73.884,-12.255,.353],[-73.416,-12.255,.272],[-72.948,-12.255,.227],[-72.481,-12.255,.211],[-72.013,-12.255,.139],[-71.545,-12.255,.178],[-71.078,-12.255,.166],[-70.61,-12.255,.156],[-70.142,-12.255,.161],[-69.675,-12.255,.188],[-69.207,-12.255,.151],[-76.456,-12.66,.474],[-75.988,-12.66,.738],[-75.521,-12.66,1.02],[-75.053,-12.66,1.075],[-74.585,-12.66,1.032],[-74.118,-12.66,.787],[-73.65,-12.66,.638],[-73.182,-12.66,.391],[-72.715,-12.66,.332],[-72.247,-12.66,.204],[-71.779,-12.66,.191],[-71.312,-12.66,.139],[-70.844,-12.66,.138],[-70.376,-12.66,.19],[-69.909,-12.66,.192],[-69.441,-12.66,.173],[-68.973,-12.66,.199],[-76.222,-13.065,.338],[-75.754,-13.065,.727],[-75.287,-13.065,.796],[-74.819,-13.065,.765],[-74.351,-13.065,1.173],[-73.884,-13.065,.669],[-73.416,-13.065,.496],[-72.948,-13.065,.521],[-72.481,-13.065,.362],[-72.013,-13.065,.319],[-71.545,-13.065,.326],[-71.078,-13.065,.175],[-70.61,-13.065,.168],[-70.142,-13.065,.173],[-69.675,-13.065,.155],[-69.207,-13.065,.169],[-75.988,-13.47,.389],[-75.521,-13.47,.483],[-75.053,-13.47,1.009],[-74.585,-13.47,1.009],[-74.118,-13.47,1.194],[-73.65,-13.47,1.123],[-73.182,-13.47,.64],[-72.715,-13.47,.655],[-72.247,-13.47,.461],[-71.779,-13.47,.515],[-71.312,-13.47,.399],[-70.844,-13.47,.255],[-70.376,-13.47,.174],[-69.909,-13.47,.221],[-69.441,-13.47,.14],[-76.222,-13.875,.2],[-75.754,-13.875,.324],[-75.287,-13.875,.637],[-74.819,-13.875,.507],[-74.351,-13.875,.743],[-73.884,-13.875,.698],[-73.416,-13.875,1.005],[-72.948,-13.875,1.18],[-72.481,-13.875,.74],[-72.013,-13.875,.741],[-71.545,-13.875,.674],[-71.078,-13.875,.414],[-70.61,-13.875,.355],[-70.142,-13.875,.209],[-69.675,-13.875,.244],[-69.207,-13.875,.202],[-75.988,-14.28,.215],[-75.521,-14.28,.323],[-75.053,-14.28,.293],[-74.585,-14.28,.53],[-74.118,-14.28,.827],[-73.65,-14.28,.711],[-73.182,-14.28,1.077],[-72.715,-14.28,1.077],[-72.247,-14.28,1.076],[-71.779,-14.28,.727],[-71.312,-14.28,.791],[-70.844,-14.28,.581],[-70.376,-14.28,.386],[-69.909,-14.28,.232],[-69.441,-14.28,.233],[-75.754,-14.685,.164],[-75.287,-14.685,.281],[-74.819,-14.685,.277],[-74.351,-14.685,.349],[-73.884,-14.685,.539],[-73.416,-14.685,.517],[-72.948,-14.685,.642],[-72.481,-14.685,.797],[-72.013,-14.685,.715],[-71.545,-14.685,1.117],[-71.078,-14.685,.615],[-70.61,-14.685,.519],[-70.142,-14.685,.436],[-69.675,-14.685,.408],[-75.053,-15.09,.235],[-74.585,-15.09,.166],[-74.118,-15.09,.323],[-73.65,-15.09,.341],[-73.182,-15.09,.539],[-72.715,-15.09,.671],[-72.247,-15.09,.611],[-71.779,-15.09,.868],[-71.312,-15.09,.984],[-70.844,-15.09,.844],[-70.376,-15.09,.807],[-69.909,-15.09,.675],[-69.441,-15.09,.549],[-74.819,-15.495,.171],[-74.351,-15.495,.197],[-73.884,-15.495,.266],[-73.416,-15.495,.285],[-72.948,-15.495,.299],[-72.481,-15.495,.494],[-72.013,-15.495,.729],[-71.545,-15.495,.799],[-71.078,-15.495,1.088],[-70.61,-15.495,.807],[-70.142,-15.495,.963],[-69.675,-15.495,.64],[-74.118,-15.9,.159],[-73.65,-15.9,.158],[-73.182,-15.9,.154],[-72.715,-15.9,.277],[-72.247,-15.9,.417],[-71.779,-15.9,.358],[-71.312,-15.9,.656],[-70.844,-15.9,.586],[-70.376,-15.9,.767],[-69.909,-15.9,.808],[-69.441,-15.9,.503],[-72.948,-16.305,.202],[-72.481,-16.305,.263],[-72.013,-16.305,.29],[-71.545,-16.305,.273],[-71.078,-16.305,.444],[-70.61,-16.305,.897],[-70.142,-16.305,1.08],[-69.675,-16.305,.951],[-69.207,-16.305,.498],[-72.247,-16.71,.206],[-71.779,-16.71,.198],[-71.312,-16.71,.409],[-70.844,-16.71,.467],[-70.376,-16.71,.71],[-69.909,-16.71,1.159],[-69.441,-16.71,.583],[-71.545,-17.115,.267],[-71.078,-17.115,.406],[-70.61,-17.115,.565],[-70.142,-17.115,1.03],[-69.675,-17.115,1.113],[-71.312,-17.52,.187],[-70.844,-17.52,.297],[-70.376,-17.52,.761],[-69.909,-17.52,.667],[-70.61,-17.925,.344],[-70.142,-17.925,.407]]};var Ch={n:7e3,tierra:[26,36,39,44,47,52,57,60,65,73,81,86,91,94,95,96,99,104,107,111,113,115,116,117,128,129,130,141,142,146,149,150,158,162,163,166,167,170,171,172,176,180,183,184,189,192,196,197,200,201,204,205,206,207,210,211,213,214,217,218,221,222,224,227,229,230,232,233,235,236,237,238,240,243,245,246,248,249,251,253,254,256,258,259,261,264,266,267,269,270,272,274,277,279,280,282,285,287,288,290,292,293,295,298,300,301,303,306,308,309,311,313,314,316,319,321,322,324,326,327,329,330,331,332,333,334,335,336,337,338,339,340,341,342,344,346,349,350,351,352,354,355,357,358,359,362,363,364,365,367,368,370,371,372,373,375,376,378,380,381,383,384,386,388,389,391,392,393,394,395,396,397,398,399,400,401,402,404,405,406,407,409,410,412,414,417,418,419,420,422,423,425,426,427,430,431,433,435,438,439,440,441,443,444,446,448,451,452,453,454,455,456,457,459,460,461,464,465,467,469,472,473,477,478,480,481,482,485,486,487,488,490,493,494,495,498,501,503,506,507,508,510,511,512,514,515,516,519,520,522,524,527,528,530,531,532,535,536,537,540,541,544,545,548,549,550,553,555,556,558,561,562,565,566,569,570,571,574,579,582,583,584,585,587,590,591,592,595,596,597,599,600,603,604,605,608,613,616,617,619,620,621,624,625,626,629,630,633,634,635,637,638,639,642,645,646,647,650,651,654,655,658,659,660,663,668,671,672,673,675,676,679,680,681,684,685,686,688,689,692,693,694,697,699,700,701,702,705,706,707,709,710,713,714,715,718,719,720,721,723,726,727,728,730,731,734,735,736,739,740,741,743,744,747,748,749,752,754,755,756,757,760,761,762,764,765,768,769,770,773,775,777,778,781,782,783,785,786,788,789,790,791,794,795,796,798,799,802,803,804,807,809,811,812,815,816,817,820,823,824,825,828,829,830,832,833,836,837,838,841,844,845,846,849,850,851,853,854,857,858,859,862,864,866,867,870,871,872,874,875,878,879,880,883,885,887,888,891,892,893,896,898,899,900,901,904,905,906,909,912,913,914,917,919,921,922,925,926,927,929,930,933,934,935,938,939,940,942,943,946,947,951,953,954,955,956,959,960,961,964,967,968,969,972,974,976,977,980,981,985,987,988,989,993,994,995,997,998,1001,1002,1003,1006,1008,1010,1011,1014,1015,1016,1019,1022,1023,1027,1028,1029,1031,1032,1035,1036,1040,1042,1044,1045,1048,1049,1050,1053,1056,1057,1058,1061,1063,1065,1066,1069,1070,1074,1078,1082,1083,1084,1087,1090,1091,1095,1097,1098,1099,1100,1103,1104,1105,1108,1110,1111,1112,1113,1116,1117,1118,1120,1121,1124,1125,1129,1131,1133,1134,1137,1138,1139,1142,1145,1146,1150,1152,1154,1155,1158,1159,1163,1165,1167,1171,1172,1176,1179,1180,1184,1188,1189,1192,1193,1194,1197,1199,1200,1201,1202,1205,1209,1210,1213,1214,1215,1218,1220,1222,1226,1227,1228,1231,1234,1235,1236,1239,1243,1244,1247,1248,1249,1252,1254,1256,1257,1260,1261,1265,1269,1270,1273,1277,1278,1281,1282,1283,1286,1290,1291,1294,1299,1302,1303,1304,1307,1309,1311,1315,1316,1320,1324,1325,1328,1332,1333,1336,1337,1341,1343,1345,1346,1349,1351,1354,1357,1358,1359,1362,1366,1370,1371,1375,1379,1380,1383,1387,1388,1391,1392,1393,1396,1398,1400,1401,1404,1405,1409,1412,1413,1417,1419,1421,1422,1425,1426,1430,1433,1434,1435,1438,1443,1446,1447,1451,1454,1455,1456,1459,1460,1464,1468,1469,1472,1474,1476,1477,1480,1481,1485,1487,1489,1490,1493,1498,1501,1502,1506,1508,1510,1511,1514,1515,1519,1523,1524,1527,1529,1532,1535,1536,1540,1542,1543,1544,1545,1548,1553,1557,1558,1561,1563,1565,1566,1569,1570,1574,1576,1577,1578,1579,1582,1587,1590,1591,1595,1597,1599,1600,1603,1608,1612,1613,1616,1618,1621,1624,1625,1629,1631,1633,1634,1637,1639,1642,1645,1646,1647,1650,1652,1654,1655,1658,1659,1660,1663,1665,1667,1668,1671,1673,1676,1679,1680,1681,1684,1686,1688,1689,1692,1697,1701,1702,1705,1707,1710,1713,1714,1715,1718,1720,1722,1723,1726,1728,1731,1734,1735,1736,1739,1741,1743,1744,1747,1749,1752,1756,1757,1760,1762,1765,1768,1769,1770,1773,1775,1781,1783,1786,1789,1790,1791,1794,1796,1798,1799,1802,1804,1807,1809,1812,1815,1817,1820,1823,1824,1825,1828,1830,1833,1836,1838,1841,1845,1846,1849,1851,1854,1857,1858,1859,1862,1864,1867,1870,1872,1875,1878,1879,1883,1885,1888,1891,1893,1896,1898,1901,1904,1906,1909,1912,1913,1914,1917,1919,1922,1925,1927,1930,1934,1935,1938,1940,1943,1946,1947,1948,1951,1953,1956,1959,1961,1964,1967,1968,1969,1972,1974,1980,1982,1985,1987,1990,1993,1995,1998,2001,2003,2006,2008,2011,2014,2016,2019,2023,2027,2029,2032,2035,2037,2040,2042,2045,2048,2050,2056,2057,2058,2061,2063,2066,2069,2071,2074,2076,2078,2079,2082,2084,2090,2092,2095,2097,2100,2103,2105,2112,2113,2116,2118,2121,2124,2126,2129,2131,2134,2137,2139,2145,2147,2150,2152,2155,2158,2160,2165,2167,2171,2173,2175,2176,2179,2181,2184,2186,2189,2192,2194,2201,2202,2205,2207,2210,2213,2215,2218,2220,2222,2223,2226,2228,2230,2236,2239,2241,2243,2244,2247,2249,2256,2257,2262,2265,2270,2273,2275,2278,2281,2283,2285,2291,2294,2296,2299,2302,2304,2309,2311,2317,2323,2325,2328,2330,2333,2336,2338,2340,2345,2346,2351,2354,2359,2362,2364,2366,2372,2380,2383,2385,2387,2388,2391,2393,2395,2399,2400,2401,2406,2409,2414,2417,2419,2421,2422,2425,2427,2435,2440,2443,2446,2448,2453,2455,2461,2469,2472,2474,2476,2477,2480,2482,2490,2495,2501,2503,2506,2508,2510,2514,2516,2524,2529,2532,2535,2537,2542,2545,2550,2558,2561,2563,2565,2566,2571,2579,2584,2586,2590,2592,2597,2600,2605,2613,2618,2620,2621,2624,2626,2631,2634,2639,2645,2647,2650,2652,2660,2668,2673,2675,2679,2681,2686,2687,2689,2694,2702,2705,2707,2713,2715,2723,2728,2730,2734,2736,2741,2744,2749,2757,2762,2770,2775,2778,2783,2789,2791,2794,2796,2804,2812,2817,2819,2823,2825,2830,2831,2833,2838,2846,2849,2851,2854,2859,2861,2867,2872,2880,2882,2885,2888,2893,2895,2901,2906,2909,2914,2916,2920,2922,2927,2929,2935,2938,2940,2943,2948,2950,2954,2956,2961,2969,2971,2974,2975,2977,2982,2984,2990,2993,2995,2998,3003,3005,3011,3016,3018,3024,3026,3029,3032,3037,3039,3045,3050,3058,3060,3066,3071,3079,3081,3084,3087,3092,3094,3100,3105,3113,3115,3118,3121,3126,3128,3134,3136,3139,3145,3147,3149,3155,3168,3170,3173,3176,3179,3181,3183,3187,3189,3191,3202,3204,3210,3215,3223,3225,3231,3236,3238,3244,3257,3259,3265,3270,3272,3276,3278,3280,3289,3291,3293,3299,3312,3314,3320,3323,3325,3327,3333,3335,3346,3348,3354,3361,3365,3367,3369,3378,3380,3382,3388,3401,3403,3409,3414,3416,3420,3422,3424,3435,3437,3441,3443,3450,3454,3456,3458,3467,3469,3471,3477,3490,3492,3498,3503,3505,3509,3511,3513,3522,3524,3526,3532,3539,3543,3545,3547,3558,3560,3566,3568,3579,3581,3587,3594,3598,3600,3602,3606,3613,3615,3619,3621,3623,3634,3636,3647,3649,3653,3655,3657,3666,3668,3670,3676,3678,3683,3689,3691,3702,3704,3710,3712,3716,3723,3725,3733,3738,3744,3746,3757,3759,3763,3765,3767,3771,3772,3778,3780,3788,3791,3793,3799,3801,3810,3812,3814,3822,3826,3827,3833,3835,3843,3846,3848,3854,3856,3860,3867,3869,3877,3881,3882,3888,3890,3901,3902,3903,3909,3911,3915,3916,3920,3922,3924,3932,3935,3937,3943,3945,3956,3958,3966,3970,3971,3975,3977,3979,3987,3990,3992,3998,4e3,4004,4011,4013,4021,4026,4032,4034,4045,4047,4053,4055,4060,4066,4068,4076,4079,4081,4085,4087,4089,4100,4102,4110,4115,4121,4123,4134,4136,4142,4144,4155,4156,4157,4165,4170,4176,4178,4189,4191,4197,4199,4204,4210,4212,4216,4223,4225,4231,4233,4244,4246,4254,4259,4265,4267,4271,4278,4280,4286,4288,4292,4299,4301,4305,4309,4312,4314,4320,4322,4333,4335,4343,4348,4354,4356,4360,4362,4367,4369,4375,4377,4388,4390,4398,4403,4409,4411,4422,4424,4430,4432,4436,4443,4445,4449,4451,4456,4458,4464,4466,4477,4479,4483,4487,4498,4500,4504,4511,4513,4519,4521,4525,4532,4534,4538,4540,4542,4545,4553,4555,4559,4566,4568,4572,4575,4576,4580,4587,4589,4593,4595,4600,4602,4608,4610,4614,4621,4623,4627,4631,4642,4644,4648,4655,4657,4661,4665,4669,4676,4678,4682,4684,4689,4697,4699,4703,4710,4712,4716,4720,4724,4731,4733,4737,4744,4746,4750,4754,4758,4765,4767,4771,4773,4784,4786,4788,4792,4799,4801,4805,4809,4813,4820,4822,4826,4828,4833,4835,4839,4841,4843,4847,4854,4856,4860,4864,4868,4873,4875,4877,4881,4888,4890,4894,4898,4902,4909,4911,4915,4917,4923,4928,4930,4932,4936,4943,4945,4949,4957,4964,4966,4970,4977,4979,4983,4987,4991,4998,5e3,5004,5012,5017,5019,5021,5025,5032,5034,5038,5046,5053,5055,5059,5067,5068,5072,5076,5080,5087,5089,5093,5101,5106,5108,5110,5114,5121,5123,5127,5135,5142,5144,5148,5156,5161,5165,5169,5176,5178,5182,5190,5197,5199,5203,5211,5212,5216,5224,5231,5233,5237,5245,5250,5252,5254,5258,5265,5267,5271,5279,5286,5288,5292,5300,5301,5305,5309,5313,5320,5322,5326,5334,5341,5343,5347,5356,5360,5368,5375,5377,5389,5394,5398,5402,5409,5411,5423,5432,5445,5449,5457,5466,5478,5487,5500,5512,5521,5534,5555,5567,5589,5601,5610,5622,5644,5651,5656,5665,5678,5699,5733,5767,5788,5800,5822,5829,5855,5877,5911,5918,5966,6e3,6007,6055,6110,6144,6199,6233,6288,6343]};var Ut=[2,8.5,14,19.5,24,28.5,35,40,46,50.5,54.5,60.5,64.5,70],aa=Ut[13],_e={distribuidora:3.63,marcas:4.88,sede:6.34,huancayo:7.23,mision:8.84,importar:9.68,distribuir:10.28,calidad:10.81,peru:12.73,directo:14.54,conMarcas:15.55,permiso:16.42,todo:17.29,original:18.39,exploramos:20,otrosPaises:20.85,tendencias:22.42,ferias:24.34,feria1:25.36,feria2:26.66,feria3:27.34,distribuimos:28.66,marcaHoy:29.39,te:30.47,perlas:30.83,jugo:31.22,anio:32.01,marcaNueva:33.39,registro:36,sanitario:36.44,venta:37.72,boleta:38.38,factura:38.92,abastecemos:40.35,bodegas:40.95,minimarkets:41.47,cafeterias:42.23,precios:43.35,volumen:43.84,material:44.3,desdeHuancayo:46.34,despachamos:46.95,provincias:47.48,cajas:49.1,selladas:49.41,universidades:51.52,enFerias:52.64,eventos:53.15,vision:54.95,lideres:56,internacionales:56.56,solidez:58.46,cobertura:59.09,integridad:60.6,valorCalidad:61.55,compromiso:62.39,cercania:63.29,cierre:64.55,cotiza:66.42,whatsapp:67.32},Gn=.5,Vn=.28,[qw,l1,c1,f1,u1,Ep,Tp,h1,p1,m1,Ph,d1]=Ut,g1={somos:[_e.distribuidora-.6,l1+Vn,"fondo"],mision:[l1-Gn,c1+Vn,"fondo"],directo:[c1-Gn,f1+.05,"fondo"],paises:[_e.tendencias-Gn,u1+Vn,"fondo"],ferias:[u1-Gn,Ep+.1,"fondo"],producto:[Ep+.8,Tp-.1,"producto"],garantia:[Tp-.2,_e.venta+.4,"fondo"],boleta:[_e.venta-.15,h1+Vn,"fondo"],clientes:[h1-Gn,p1+.1,"fondo"],eventoA:[m1-Gn,Ph+Vn,"fondo"],eventoB:[_e.enFerias-.4,Ph+Vn,"fondo"],eventoC:[_e.eventos-.4,Ph+Vn,"fondo"],vision:[Ph-Gn,d1+Vn,"fondo"],valores:[d1-Gn,Ut[12]+.05,"fondo"]},s3=[[0,_e.distribuidora+.5],[f1-.3,_e.tendencias+.15],[Ep,Tp-.1],[p1-.2,m1-.05],[Ut[12]-.1,aa+9]],_1=s=>Math.max(0,...s3.map(([e,t])=>Math.min(1,(s-e)/.25+(e?0:1),(t-s)/.3)));var r3=6,x1=s=>/\.(mp4|webm|mov|m4v)$/i.test(s),a3={somos:[[3,.46,.45,1.02],[8.8,.5,.45,1.12]],mision:[[8,.47,.6,1.22],[14.3,.47,.6,1.1]],directo:[[13.6,.5,.5,1],[16.2,.5,.5,1],[19.6,.5,.55,1.06]],paises:[[21.9,.56,.45,1],[24.3,.58,.47,1.1]],ferias:[[23.5,.48,.5,1],[28.6,.52,.47,1.08]],garantia:[[34.8,.5,.55,1],[38,.5,.6,1.12]],boleta:[[37.5,.46,.5,1],[40,.46,.5,1.1]],clientes:[[39.5,.49,.5,1],[46,.49,.5,1.04]],eventoA:[[51.8,.5,.5,1],[53.4,.2,.5,1]],eventoB:[[52,.8,.5,1]],vision:[[54,.5,.55,1.12],[60.8,.48,.5,1]],valores:[[60,.47,.5,1],[64.6,.47,.5,1.06]]},Ih=s=>s*s*(3-2*s),Vl=(s,e,t)=>Math.min(t,Math.max(e,s));function o3(s,e,t){let n=["eventoA","eventoB","eventoC"].indexOf(s);if(n<0)return t;let i=Ih(Vl((e-_e.enFerias+.3)/.55,0,1)),r=Ih(Vl((e-_e.eventos+.3)/.55,0,1)),a=r/3,o=i*(1-a)/2,l=[0,1-a-o,1-a][n],c=[1-a-o,o,a][n],u=n?2:0;return{x:t.x+l*t.w+u,y:t.y,w:Math.max(0,c*t.w-u),h:t.h}}var v1=["directo","clientes"],l3=(s,e,t,n)=>v1.includes(s)&&!t.P?{...t.toma,y:n*.12,h:Math.min(n*.69,t.toma.w*.72)}:o3(s,e,t.toma);function c3(s,e){if(!s)return[.5,.5,1];if(e<=s[0][0])return s[0].slice(1);let t=s.findIndex(a=>e<a[0]);if(t<0)return s[s.length-1].slice(1);let[n,i]=[s[t-1],s[t]],r=Ih((e-n[0])/(i[0]-n[0]));return[1,2,3].map(a=>n[a]+(i[a]-n[a])*r)}function Lh(s,{escenas:e,camara:t}={escenas:g1,camara:a3}){let n=s?.REAL_MEDIA||{},i=s?.disponibles,r=p=>{let M=document.createElement("div");return M.className=p,M.setAttribute("aria-hidden","true"),M},a=r("cine-media"),o=r("cine-media cine-media-frente"),l={},c=1,u=1,d=Us(1,1),h=Object.entries(e).map(([p,[M,S,v]])=>{let E=n[p]||{};l[p]=0;let T=[E.src,E.fallbackSrc].filter(x=>x&&(!i||i.includes(x)));return{nombre:p,ini:M,fin:S,modo:v,c:E,fuentes:T,caja:null,el:null,lista:!1,pedida:!1}}).filter(p=>p.fuentes.length);function f(p){p.pedida=!0;let M=p.fuentes.shift();if(!M)return;let S=x1(M),v=document.createElement(S?"video":"img"),E=p.modo==="producto"&&!S&&p.c.isCutoutPng;if(p.caja||(p.caja=r(""),(p.modo==="fondo"?a:o).append(p.caja),m(p)),p.caja.className=`cine-medio cine-medio-${p.modo} medio-${p.nombre}${E?" es-recorte":""}`,p.caja.replaceChildren(v),p.modo==="fondo"){let x=r("cine-velo");x.style.opacity=p.c.overlayOpacity??0,p.caja.append(x),v1.includes(p.nombre)&&p.caja.append(r("cine-sombra"))}let T=()=>{p.el===v&&(p.lista=!1,p.el=null,f(p))};p.el=v,v.addEventListener("error",T,{once:!0}),S?(v.muted=v.defaultMuted=!0,v.loop=!0,v.playsInline=!0,v.preload="auto",v.addEventListener("loadeddata",()=>{v.playbackRate=Math.min(1,Math.max(.75,v.duration/(p.fin-p.ini)||1)),p.lista=!0},{once:!0})):(v.alt="",v.decoding="async",v.addEventListener("load",()=>{p.lista=!0},{once:!0})),v.src=M,S&&v.load()}let g=(p,M,S)=>Ih(Vl(Math.min((p-M)/.4,(S-p)/.3),0,1));function _(p,M,S){let v=p.el,E=v.videoWidth||v.naturalWidth||16,T=v.videoHeight||v.naturalHeight||9,x=d.toma,b=Math.max(x.w/E,x.h/T),R=Math.max(S.w/E,S.h/T)/b,[C,L,V]=c3(t[p.nombre],M),D=R*V,U=E*b*D,q=T*b*D,ee=c+"x"+u;p.medida!==ee&&(p.medida=ee,v.style.width=`${E*b}px`,v.style.height=`${T*b}px`),v.style.transform=`translate(${(S.x+Vl(S.w/2-C*U,S.w-U,0)).toFixed(1)}px, ${(S.y+Vl(S.h*.48-L*q,S.h-q,0)).toFixed(1)}px) scale(${D.toFixed(4)})`}let m=p=>{if(p.modo!=="producto"||!p.caja)return;let M=d.toma;Object.assign(p.caja.style,{left:`${M.x+M.w*.14}px`,top:`${M.y+M.h*.12}px`,width:`${M.w*.72}px`,height:`${M.h*.76}px`})};return{fondo:a,frente:o,medir(p,M,S){c=p,u=M,d=S,h.forEach(m)},pintar(p,M,S=null){for(let v of h){let E=p>=v.ini&&p<v.fin,T=S?.film===v.nombre?S:null;!v.pedida&&M&&p>=v.ini-r3&&p<v.fin&&f(v);let x=h.some(R=>R!==v&&R.modo==="fondo"&&Math.abs(R.ini-v.fin)<1.2&&R.ini<v.fin&&R.lista),b=l[v.nombre]=!v.lista||!E?0:T?Math.min(1,T.k*4):v.nombre==="eventoB"||v.nombre==="eventoC"?1:g(p,["somos","garantia","boleta"].includes(v.nombre)||v.modo==="producto"?v.ini:-9,x?999:v.fin);if(v.caja){if(v.caja.style.opacity=b,v.caja.style.visibility=b>0?"visible":"hidden",v.modo==="producto")v.caja.style.transform=`translateY(${(Math.sin(p*1.2)*.8).toFixed(2)}cqh) scale(${(.95+b*.05).toFixed(3)})`;else if(v.modo==="fondo"&&b>0){let R=l3(v.nombre,p,d,u),C=T&&T.k<1?T:null,L=[R.y,R.x+R.w,R.y+R.h,R.x];C&&(L[0]=Math.max(L[0],C.y-C.h/2),L[1]=Math.min(L[1],C.x+C.w/2),L[2]=Math.min(L[2],C.y+C.h/2),L[3]=Math.max(L[3],C.x-C.w/2));let V=L[1]<=L[3]||L[2]<=L[0]?"inset(50%)":`inset(${L[0].toFixed(1)}px ${(c-L[1]).toFixed(1)}px ${(u-L[2]).toFixed(1)}px ${L[3].toFixed(1)}px round ${(C?C.r:0).toFixed(1)}px)`;v.corte!==V&&(v.corte=V,v.caja.style.clipPath=v.caja.style.webkitClipPath=V),v.el&&_(v,p,R)}v.el?.tagName==="VIDEO"&&v.lista&&(E&&M?v.el.paused&&!v.negado&&(v.negado=!0,v.el.play().then(()=>{v.negado=!1},R=>{R.name==="NotAllowedError"&&v.fuentes[0]&&!x1(v.fuentes[0])&&(v.lista=!1,f(v))})):(!v.el.paused||!E&&v.el.currentTime>0)&&(v.el.pause(),v.negado=!1,E||(v.el.currentTime=0)))}}return l},pausar(){h.forEach(p=>{p.el?.tagName==="VIDEO"&&p.el.pause(),p.negado=!1})}}}var u3=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),vo=(s,e,t)=>s+(e-s)*t,yo=s=>1-(1-s)**4,Mo=s=>s<.5?4*s**3:1-(2-2*s)**3/2,Sn=(s,e,t)=>u3((s-e)/t),Qt=s=>`<svg class="cv-ico" viewBox="0 0 48 48" aria-hidden="true">${s}</svg>`,qt=(s,e=0)=>`<path d="${s}" pathLength="1" stroke-dasharray="1.02" data-a="traza" data-r="${e}"/>`,Os={importar:Qt('<path d="M4 33h40l-5 9H10z"/><g data-a="baja" data-r=".1"><path d="M24 4v7M15 11h18v11H15zM21 11v11M27 11v11"/></g><path d="M12 33v-7h24v7"/>'),distribuir:Qt('<g data-a="corre"><path d="M4 13h24v20H4zM28 20h9l6 7v6H28z"/><circle cx="13" cy="36" r="4"/><circle cx="35" cy="36" r="4"/></g><path d="M2 42h44" stroke-dasharray="5 4"/>'),marca:Qt(`${qt("M24 5a19 19 0 1 1 0 38a19 19 0 1 1 0-38")}${qt("M5 24h38M24 5c-7 6-9 12-9 19s2 13 9 19c7-6 9-12 9-19s-2-13-9-19",.2)}`),tienda:Qt('<path d="M8 8h32l5 11c0 4-6 5-7 1-1 4-8 4-9 0-1 4-9 4-10 0-1 4-8 4-9 0-1 4-7 3-7-1z"/><path d="M8 23v18h32V23"/><path d="M27 41V29h8v12M13 29h9v7h-9z"/>'),permiso:Qt(`${qt("M12 4h18l8 8v32H12zM30 4v8h8")}${qt("M18 27l6 6 10-12",.25)}`),tendencia:Qt(`<path d="M5 5v38h38"/>${qt("M10 36l9-10 7 6 14-20")}${qt("M31 11l9 1 0 9",.45)}`),gafete:Qt(`<path d="M16 3l8 10 8-10"/><rect x="9" y="13" width="30" height="31" rx="5"/><circle cx="24" cy="25" r="5"/>${qt("M15 38c2-5 16-5 18 0",.1)}`),documento:Qt(`<path d="M12 4h18l8 8v32H12z"/><path d="M30 4v8h8"/>${qt("M18 20h14")}${qt("M18 27h14",.15)}${qt("M18 34h9",.3)}`),bodega:Qt('<path d="M6 9h36l3 9H3z"/><path d="M7 22v20h34V22M20 42V29h9v13"/><g data-a="baja"><path d="M3 18c0 5 8 5 8 0 0 5 9 5 9 0 0 5 8 5 8 0 0 5 9 5 9 0 0 5 8 5 8 0"/></g>'),minimarket:Qt('<g data-a="corre"><path d="M3 7h7l6 23h20l6-17H13"/><circle cx="19" cy="38" r="3.4"/><circle cx="33" cy="38" r="3.4"/></g>'),cafeteria:Qt(`<path d="M8 20h27v12a10 10 0 0 1-10 10h-7A10 10 0 0 1 8 32zM35 23h3a5 5 0 0 1 0 11h-3"/>${qt("M16 14c-3-4 3-5 0-10")}${qt("M26 14c-3-4 3-5 0-10",.2)}`),precios:Qt('<g data-a="crece"><path d="M4 32h10v11H4z"/></g><g data-a="crece" data-r=".18"><path d="M19 21h10v22H19zM19 32h10"/></g><g data-a="crece" data-r=".36"><path d="M34 7h10v36H34zM34 19h10M34 31h10"/></g>'),material:Qt('<path d="M12 44h24M24 44V40"/><g data-a="crece" data-r=".05"><path d="M12 4h24v36H12z"/><path d="M18 12h12M18 19h12"/><circle cx="24" cy="30" r="5"/></g>'),pin:Qt('<g data-a="baja"><path d="M24 44C14 31 9 25 9 18a15 15 0 0 1 30 0c0 7-5 13-15 26z"/><circle cx="24" cy="18" r="6"/></g>'),solidez:Qt('<g data-a="crece"><path d="M4 34h19v9H4zM25 34h19v9H25z"/></g><g data-a="baja" data-r=".15"><path d="M14 23h20v9H14z"/></g><g data-a="baja" data-r=".32"><path d="M19 12h10v9H19z"/></g>'),cobertura:Qt(`${qt("M24 24L9 11M24 24l17-9M24 24L10 38M24 24l15 14M24 24V5")}<circle cx="24" cy="24" r="4.5"/><circle cx="8" cy="10" r="3"/><circle cx="42" cy="14" r="3"/><circle cx="9" cy="39" r="3"/><circle cx="40" cy="39" r="3"/><circle cx="24" cy="5" r="3"/>`),integridad:Qt(`${qt("M24 4l17 6v13c0 11-8 17-17 21C15 40 7 34 7 23V10z")}${qt("M16 24l6 6 11-13",.3)}`),calidad:Qt(qt("M24 5l6 13 14 1-11 9 4 14-13-8-13 8 4-14L4 19l14-1z")),compromiso:Qt(`${qt("M4 14l9-4 11 6 11-6 9 4v18l-7 3")}${qt("M11 35l10 7c2 1 4 0 4-2 2 2 5 1 5-1 3 1 5-1 4-3 2 0 4-2 3-4L24 22l-6 5c-3 1-5-2-4-4l6-7",.2)}`),cercania:Qt(qt("M24 42C9 32 4 25 4 17A10 10 0 0 1 24 13a10 10 0 0 1 20 4c0 8-5 15-20 25z")),recibo:Qt(`<path d="M11 4h26v39l-4.3-3.5-4.3 3.5-4.4-3.5-4.4 3.5-4.3-3.5L11 43z"/>${qt("M18 14h12")}${qt("M18 22h12",.15)}${qt("M18 30h7",.3)}`),caja:Qt(`<path d="M5 15l19-9 19 9v19l-19 9-19-9z"/><path d="M5 15l19 9 19-9M24 24v19"/>${qt("M14.5 10.5l19 9v7")}`),universidad:Qt(`<path d="M3 18L24 8l21 10-21 10z"/><path d="M11 23v11c7 7 19 7 26 0V23"/>${qt("M43 19v13")}`),calendario:Qt(`<path d="M6 10h36v32H6zM6 19h36M15 5v9M33 5v9"/>${qt("M16 30l6 6 11-12")}`),copa:Qt(`<path d="M9 6h30L24 24zM24 24v17M14 42h20"/>${qt("M15 13h18")}<g data-a="baja" data-r=".1"><circle cx="24" cy="17" r="1.6"/></g>`),bolsa:Qt(`<path d="M9 15h30l3 28H6z"/>${qt("M16 21v-7a8 8 0 0 1 16 0v7")}`),mas:Qt(`<rect x="6" y="6" width="36" height="36" rx="9"/>${qt("M24 15v18")}${qt("M15 24h18",.15)}`),whatsapp:'<svg class="cv-ico cv-ico-wa" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.200-1.400A10 10 0 1 0 12 2zm5.800 14.100c-.2.700-1.400 1.300-2 1.400-.5.100-1.200.1-1.900-.1-.4-.1-1-.3-1.700-.6-3-1.300-5-4.3-5.100-4.500-.2-.2-1.200-1.600-1.200-3.100s.8-2.200 1.100-2.500c.3-.3.600-.4.800-.4h.6c.2 0 .4 0 .6.5l.9 2.100c.1.2.1.300 0 .5l-.3.5-.5.500c-.1.100-.3.300-.1.600.2.300.800 1.300 1.700 2.100 1.200 1 2.100 1.400 2.400 1.500.3.100.5.100.6-.1l.9-1.100c.2-.3.4-.2.6-.1l2 1c.3.100.5.200.6.300.1.200.1.700-.1 1.400z"/></svg>'},ut=(s,e,t="")=>`<span class="cv-t ${t}" data-t="${s}" data-v="${e}"></span>`,Dh=(s,e,t,n="",i="")=>`<span class="cv-cifra ${n}" data-v="${e}" data-d="${t}">${[...s].map(r=>`<span class="cv-dig"><span class="cv-rueda" data-n="${r}">${"01234567890123456789".split("").map(a=>`<i>${a}</i>`).join("")}</span></span>`).join("")}${i&&`<b>${i}</b>`}</span>`,pi=(s,e,t,n,i)=>({id:s,t:e,c:t,html:n,...i}),y1=(s,e,t,n)=>pi(s,e,"cv-celda",Os[t]+`<span class="cv-pila">${n}</span>`),$t=(s,e,t,n)=>y1(s,e,t,ut(n,e,"cv-fuerte")),un=(s,e,...t)=>pi(s,e,"cv-titulo",t.join("")),Wl=s=>`<span class="cv-visto" data-v="${s}">${Qt(qt("M9 25l10 10 20-22"))}</span>`,h3=s=>[[[pi("cabecera",_e.distribuidora-.3,"cv-cabecera",Os.tienda+`<b>FYP CORP</b><span class="cv-pais"><img src="${s}img/banderas/pe.svg" alt="">${ut("somos.0",_e.distribuidora)}</span>`)],[un("somos",_e.distribuidora,ut("somos.1",_e.distribuidora,"cv-h"),ut("somos.2",_e.marcas,"cv-h2 cv-oro"))],[y1("sede",_e.sede,"pin",ut("sede.0",_e.sede,"cv-ceja")+ut("sede.1",_e.huancayo,"cv-fuerte"))]],[[un("mision",_e.mision,ut("mision.0",_e.mision,"cv-ceja"))],[$t("importar",_e.importar,"importar","accion.importar"),$t("distribuir",_e.distribuir,"distribuir","accion.distribuir")],[un("calidad",_e.calidad,ut("mision.1",_e.calidad,"cv-h"),ut("mision.2",_e.peru,"cv-h2 cv-oro"))]],[[un("directo",_e.directo,ut("directo.0",_e.directo,"cv-ceja"),ut("directo.1",_e.directo,"cv-h"))],[$t("marca",_e.conMarcas,"marca","accion.marca"),pi("fyp",_e.conMarcas+.15,"cv-celda",Os.tienda+'<span class="cv-pila"><b class="cv-fuerte">FYP CORP</b></span>')],[$t("permiso",_e.permiso,"permiso","accion.permiso"),pi("original",_e.todo,"cv-celda cv-cien",Dh("100",_e.todo,_e.original-_e.todo,"","%")+`<span class="cv-pila">${ut("original",_e.original)}</span>`)]],[[un("paises",_e.exploramos,ut("paises.0",_e.exploramos,"cv-ceja"),ut("paises.1",_e.exploramos,"cv-h"),ut("paises.2",_e.otrosPaises,"cv-h2 cv-oro"))],[$t("tendencia",_e.tendencias,"tendencia","accion.tendencias")]],[[un("ferias",_e.ferias,ut("ferias.0",_e.ferias,"cv-ceja"),ut("ferias.1",_e.ferias,"cv-h"))],...[0,1,2].map(e=>[$t("feria"+e,_e["feria"+(e+1)],"gafete","ferias_nombres."+e)])],[[un("hoy",_e.marcaHoy,ut("marca",_e.marcaHoy,"cv-h"),ut("producto.0",_e.te,"cv-h2 cv-oro"),ut("producto.1",_e.jugo,"cv-h2 cv-oro"))],[pi("nueva",_e.anio,"cv-celda cv-anio",Dh("2027",_e.anio,.95)+`<span class="cv-pila">${ut("accion.nueva",_e.marcaNueva,"cv-fuerte")}</span>`)]],[[un("confianza",Ut[6]+Vn,ut("garantia.0",Ut[6]+Vn,"cv-h"))],[pi("registro",_e.registro,"cv-celda",Os.documento+`<span class="cv-pila">${ut("sellos.1",_e.registro,"cv-fuerte")}</span>`+Wl(_e.sanitario+.2))],[pi("recibo",_e.venta,"cv-celda",Os.recibo+`<span class="cv-pila">${ut("sellos.2",_e.boleta,"cv-fuerte")}</span>`+Wl(_e.factura+.1))]],[[un("abastecemos",_e.abastecemos,ut("clientes.0",_e.abastecemos,"cv-h"))],[$t("c0",_e.bodegas,"bodega","clientes.1.0"),$t("c1",_e.minimarkets,"minimarket","clientes.1.1"),$t("c2",_e.cafeterias,"cafeteria","clientes.1.2")],[$t("precios",_e.precios,"precios","clientes.1.3"),$t("material",_e.material,"material","clientes.1.4")]],[[un("envios",_e.desdeHuancayo,ut("sede.1",_e.desdeHuancayo,"cv-ceja"),ut("envios.0",_e.despachamos,"cv-h2"),ut("envios.1",_e.provincias,"cv-h cv-oro"))],[pi("selladas",_e.cajas,"cv-celda",Os.caja+`<span class="cv-pila">${ut("accion.selladas",_e.cajas,"cv-fuerte")}</span>`+Wl(_e.selladas+.25))]],[[un("encuentras",Ut[9]+Vn,ut("eventos.0",Ut[9]+Vn,"cv-h"))],[$t("universidades",_e.universidades,"universidad","accion.universidades"),$t("enFerias",_e.enFerias,"gafete","accion.ferias"),$t("eventos",_e.eventos,"calendario","accion.eventos")]],[[un("vision",_e.vision,ut("vision.0",_e.vision,"cv-ceja"))],[un("lideres",_e.lideres,ut("vision.1",_e.lideres,"cv-h"),ut("vision.2",_e.internacionales,"cv-h2 cv-oro"))],[$t("solidez",_e.solidez,"solidez","accion.solidez"),$t("cobertura",_e.cobertura,"cobertura","accion.cobertura")]],[[un("valores",_e.integridad,ut("accion.valores",_e.integridad,"cv-ceja"))],[$t("v0",_e.integridad,"integridad","valores.0"),$t("v1",_e.valorCalidad,"calidad","valores.1")],[$t("v2",_e.compromiso,"compromiso","valores.2"),$t("v3",_e.cercania,"cercania","valores.3")]]],d3=[{t:Ut[1],de:[0,"sede"],film:"mision"},{t:Ut[2],de:[1,"calidad"],film:"directo"},{t:Ut[3]+.1,de:[2,"original"],a:"globo"},{t:Ut[4],de:[3,"tendencia"],film:"ferias"},{t:Ut[6],de:[5,"nueva"],film:"garantia"},{t:Ut[7],de:[6,"recibo"],film:"clientes"},{t:Ut[8]+.1,de:[7,"material"],a:"pin"},{t:Ut[9],de:[8,"selladas"],film:"eventoA"},{t:Ut[10],de:[9,"eventos"],film:"vision"},{t:Ut[11],de:[10,"cobertura"],film:"valores"}],f3=.84,p3=_e.distribuidora-.55,m3=Ut[12],g3={cortes:Ut,escenario:h3,pasos:d3,nace:p3,muere:m3,cotiza:!0};function Nh(s,{cortes:e,escenario:t,pasos:n,nace:i,muere:r,cotiza:a}=g3){let o=(N,W)=>{let $=document.createElement("div");return $.className=N,W?.append($),$},l=o("cv-capa"),c=o("cv-hoja",l),u=o("cv-viajero",l),d=1,h=1,f=Us(1,1),g="es",_=null,m=n.map(N=>({...N}));function p(N,W){N.el=o(`cv ${N.c}`,W),N.el.innerHTML=N.html;let $=Z=>[...N.el.querySelectorAll(Z)];N.textos=$("[data-t]"),N.textos.forEach((Z,Fe)=>{let J=Math.min(+Z.dataset.v,N.t+Fe*.12);Z.dataset.e=J}),N.lineas=N.textos.filter(Z=>+Z.dataset.v>+Z.dataset.e+.2).map(Z=>({el:Z,v:+Z.dataset.v})),N.partes=$("[data-a]").filter(Z=>!Z.closest(".cv-visto")).map(Z=>({el:Z,a:Z.dataset.a,r:+Z.dataset.r||0})),N.cifras=$(".cv-cifra").map(Z=>({t:+Z.dataset.v,d:+Z.dataset.d,ruedas:[...Z.querySelectorAll(".cv-rueda")]})),N.vistos=$(".cv-visto").map(Z=>({el:Z,t:+Z.dataset.v,traza:Z.querySelector("path")})),N.onda=$(".cv-onda")[0]}let M=t(s).map((N,W)=>{let $={i:W,ini:W?e[W]:i,fin:e[W+1],caja:o("cv-escena",c)};return $.filas=N.map((Z,Fe)=>{Fe||(Z[0].t=Math.min(Z[0].t,$.ini-.08)),Z.forEach((me,Ue)=>{me.voz=me.t,Ue&&!me.c.includes("cv-cien")&&(me.t=Z[0].t+Ue*.1)});let J={piezas:Z,t:Z[0].t,linea:Fe?o("cv-linea",$.caja):null};return Z.forEach((me,Ue)=>{me.corte=Ue?o("cv-corte",$.caja):null,p(me,$.caja)}),J.n=Z.length,J.n>2&&Z.forEach(me=>me.el.classList.add("es-tercio")),J}),$.piezas=N.flat(),$}),S=pi("cotiza",_e.cotiza,"cv-wa",Os.whatsapp+ut("accion.whatsapp",_e.cotiza)+'<span class="cv-onda"></span>');p(S,l);let v=([N,W])=>M[N].piezas.find($=>$.id===W);m.forEach(N=>{N.desde=v(N.de)});let E=N=>N==="marca"?"Popping Jacky":N==="original"?_.sellos[0].replace(/100\s*%\s*/,""):N.split(".").reduce((W,$)=>W?.[$],_)??"",T=N=>/^(ja|zh)/.test(g)&&/[\u3040-\u9fff]/.test(N);function x(N){return T(N)?Intl.Segmenter?[...new Intl.Segmenter(g,{granularity:"word"}).segment(N)].reduce((W,{segment:$,isWordLike:Z})=>(Z===!1&&W.length?W[W.length-1]+=$:W.push($),W),[]):[N]:N.split(" ")}function b(N,W,$){g=W,_={...N,ferias_nombres:$},[S,...M.flatMap(Z=>Z.piezas)].forEach(Z=>{Z.palabras=[],Z.textos.forEach(Fe=>{let J=E(Fe.dataset.t),me=x(J),Ue=T(J);Fe.replaceChildren(),me.forEach((Je,Re)=>{let Ve=document.createElement("span"),Ze=document.createElement("b");Ve.className="cv-m",Ze.textContent=Je,Ve.append(Ze),Re&&!Ue&&Fe.append(" "),Fe.append(Ve),Z.palabras.push({el:Ze,t:+Fe.dataset.e+Re*.035})})})})}let R=16;function C(N,W,$){d=N,h=W,f=$;let{P:Z,hoja:Fe}=f;l.classList.toggle("es-vertical",Z),R=Z?Math.min(d*.0455,h*.0275):Math.max(6.5,Math.min(d*.0172,h*.0306)),c.style.width=`${Fe.w}px`,c.style.fontSize=`${R}px`,M.forEach(J=>{let me=R;for(let Ue=0;Ue<10;Ue++){J.caja.style.fontSize=`${me}px`,J.alto=0;let Je=1,Re=[];if(J.filas.forEach(Ze=>{Ze.piezas.forEach(Oe=>{Oe.w=Fe.w/Ze.n,Oe.el.style.width=`${Oe.w}px`,Oe.el.style.height="",Oe.textos.forEach(te=>{te.style.fontSize=""}),Oe.textos.forEach(te=>{let K=Oe.palabras.filter(ie=>te.contains(ie.el)).reduce((ie,j)=>Math.max(ie,j.el.offsetWidth),0),z=Math.min(1,te.clientWidth/K*.97||1);Ze.n>1&&te.classList.contains("cv-fuerte")?(Re.push(te),Je=Math.min(Je,z)):z<1&&(te.style.fontSize=`${(parseFloat(getComputedStyle(te).fontSize)*z).toFixed(2)}px`)})})}),Je<1){let Ze=Re.map(Oe=>parseFloat(getComputedStyle(Oe).fontSize));Re.forEach((Oe,te)=>{Oe.style.fontSize=`${(Ze[te]*Je).toFixed(2)}px`})}J.filas.forEach(Ze=>{Ze.h=Math.max(...Ze.piezas.map(Oe=>Oe.el.offsetHeight)),Ze.y=J.alto,J.alto+=Ze.h,Ze.piezas.forEach((Oe,te)=>{Oe.h=Ze.h,Oe.x=Fe.w/Ze.n*te,Oe.el.style.height=`${Ze.h}px`})});let Ve=(Fe.fin-Fe.y)/J.alto;if(Ve>=.995)break;me*=Math.max(.95,Ve)}J.y=Z?Fe.fin-J.alto:(Fe.y+Fe.fin-J.alto)/2}),S.el.style.fontSize=`${R*1.1}px`,S.w=S.el.offsetWidth,S.h=S.el.offsetHeight}let L={ventana:null},V=(N,W)=>N.filas.reduce(($,Z,Fe)=>$+Z.h*(Fe?Mo(Sn(W,Z.t-.22,.5)):1),0),D=(N,W,$,Z)=>{N[W]!==$&&(N[W]=$,Z($))},U=(N,W)=>{let $=W.filas.find(Z=>Z.piezas.includes(N));return{x:f.hoja.x+N.x+N.w/2,y:W.y+$.y+$.h/2,w:N.w,h:$.h}};function q(N,W={}){if(L.ventana=null,!_)return L;let $=M.findIndex(te=>N<te.fin-.2);$<0&&($=M.length-1);let Z=M[$],Fe=M[$-1],J=Mo(Sn(N,i,.6)),me=Mo(Sn(N,r-.35,.35)),Ue=Fe?Mo(Sn(N,Z.ini-.2,.5)):1,Je=vo(Fe?Fe.alto:0,V(Z,N),Fe?Ue:J),Re=vo(Fe?Fe.y:Z.y,Z.y,Ue),Ve=Sn(N,i,.3)*(1-me);if(D(c,"op",Ve.toFixed(3),te=>{c.style.opacity=te,c.style.visibility=Ve>0?"visible":"hidden"}),D(c,"alto",Je.toFixed(1),te=>{c.style.height=`${te}px`}),D(c,"lugar",`translate(${f.hoja.x.toFixed(1)}px, ${(Re+me*R).toFixed(1)}px)`,te=>{c.style.transform=te}),M.forEach(te=>{let K=Ve>0&&N>=te.ini-.16&&N<te.fin;if(D(te,"ver",K,()=>{te.caja.style.visibility=K?"inherit":"hidden"}),!K)return;let z=te.i<M.length-1?Sn(N,te.fin-.28,.24):0;D(te,"va",z,()=>{te.caja.style.opacity=1-z,te.caja.style.transform=`translateY(${(-z*z*.6).toFixed(3)}em)`}),te.filas.forEach(ie=>{if(ie.linea){let j=Mo(Sn(N,ie.t-.22,.6));D(ie,"k",j,()=>{ie.linea.style.transform=`translateY(${ie.y}px) scaleX(${j.toFixed(4)})`}),ie.linea.style.opacity=j>0?1:0}ie.piezas.forEach(j=>{let ve=yo(Sn(N,j.t-.08,.6));j.corte&&D(j.corte,"k",`translate(${j.x.toFixed(1)}px, ${ie.y}px) scaleY(${(ve*.56).toFixed(3)})`,ye=>{j.corte.style.height=`${ie.h}px`,j.corte.style.transform=ye,j.corte.style.opacity=ve}),D(j,"k",`translate(${j.x.toFixed(1)}px, ${(ie.y+(1-ve)*R*.7).toFixed(1)}px)`,ye=>{j.el.style.transform=ye}),D(j,"luz",(ve*(.36+.64*Sn(N,j.voz-.12,.3))).toFixed(3),ye=>{j.el.style.opacity=ye}),ve>0&&ee(j,N)})})}),a){let te=yo(Sn(N,_e.cotiza-.1,.6)),K=Sn(N,_e.whatsapp,.3),z=Sn(N,_e.whatsapp,.7);S.el.style.opacity=te,S.el.style.visibility=te>0?"visible":"hidden",te>0&&(S.el.style.transform=`translate(${((d-S.w)/2).toFixed(1)}px, ${(h*f3-S.h+(1-te)*R).toFixed(1)}px) scale(${(1-.04*Math.sin(Math.PI*K)).toFixed(4)})`,ee(S,N),S.onda.style.opacity=z>0&&z<1?1-z:0,S.onda.style.transform=`scale(${(1+z*.1).toFixed(3)}, ${(1+z*.4).toFixed(3)})`)}let Ze=m.find(te=>N>=te.t-Gn&&N<te.t+Vn+.22),Oe=0;if(m.forEach(te=>D(te,"brillo",te===Ze&&N<te.t+.05?Sn(N,te.t-Gn,.2):0,K=>{te.desde.el.style.backgroundColor=K?`rgba(230,193,88,${(K*.16).toFixed(3)})`:""})),Ze){let te=Mo(Sn(N,Ze.t-Gn,Gn+Vn)),K=U(Ze.desde,M[Ze.de[0]]),z=f.toma,ie=W[Ze.a],j=null;if(Ze.film){let ve=(ct,ft)=>vo(ct,ft,te),[ye,Ge,We,qe]=f.P?[ve(K.x-K.w/2,z.x),ve(K.x+K.w/2,z.x+z.w),z.y,ve(z.y,z.y+z.h)]:[z.x,ve(z.x,z.x+z.w),ve(K.y-K.h/2,z.y),ve(K.y+K.h/2,z.y+z.h)];j={x:(ye+Ge)/2,y:(We+qe)/2,w:Ge-ye,h:qe-We,r:f.radio},L.ventana={film:Ze.film,...j,k:te>=.999?1:Math.max(.002,te)},Oe=Sn(N,Ze.t-Gn,.12)*(1-Sn(N,Ze.t+.1,.18))}else if(ie){let ve=R*vo(.5,.9,te);j={x:vo(K.x-K.w/2+R*2.1,ie.x,te),y:vo(K.y,ie.y,te),w:ve,h:ve,r:ve/2},Oe=Sn(N,Ze.t-Gn,.12)*(1-Sn(N,Ze.t+Vn-.05,.25))}if(j){let ve=Ze.film?"borde":"luz";u.dataset.piel!==ve&&(u.dataset.piel=ve),u.style.width=`${j.w.toFixed(1)}px`,u.style.height=`${j.h.toFixed(1)}px`,u.style.borderRadius=`${j.r.toFixed(1)}px`,u.style.transform=`translate(${(j.x-j.w/2).toFixed(1)}px, ${(j.y-j.h/2).toFixed(1)}px)`}}return u.style.opacity=Oe,u.style.visibility=Oe>0?"visible":"hidden",L}function ee(N,W){N.palabras?.forEach($=>{let Z=yo(Sn(W,$.t,.6));$.k!==Z&&($.k=Z,$.el.style.transform=`translateY(${((1-Z)*118).toFixed(1)}%)`)}),N.lineas.forEach($=>D($,"o",(.5+.5*Sn(W,$.v-.1,.35)).toFixed(3),Z=>{$.el.style.opacity=Z})),N.partes.forEach($=>{let Z=yo(Sn(W,N.t+$.r,.9));$.k!==Z&&($.k=Z,$.a==="traza"?$.el.style.strokeDashoffset=(1.02*(1-Z)).toFixed(3):$.el.style.transform=$.a==="baja"?`translateY(${((1-Z)*-9).toFixed(1)}px)`:$.a==="corre"?`translateX(${((1-Z)*-14).toFixed(1)}px)`:`scaleY(${Math.max(.001,Z).toFixed(3)})`)}),N.cifras.forEach($=>$.ruedas.forEach((Z,Fe)=>{let J=+Z.dataset.n,me=yo(Sn(W,$.t+Fe*.05,$.d));Z.style.transform=`translateY(${(-(10+J)*me*5).toFixed(2)}%)`})),N.vistos.forEach($=>{let Z=yo(Sn(W,$.t,.45));$.el.style.opacity=Z,$.traza.style.strokeDashoffset=(1.02*(1-Z)).toFixed(3)})}let X=(N,W)=>{let $=m[N];$.desde.el.style.backgroundColor="",$.brillo=0,$.de=W,$.desde=v(W)},re=N=>{let W=M[N[0]];return W.alto?U(v(N),W):{x:d/2,y:h/2}};return{raiz:l,ponerTextos:b,medir:C,pintar:q,cambiarPaso:X,centro:re,elemento:N=>v(N).el,cabecera:()=>{let N=re([0,"cabecera"]);return{x:f.hoja.x+R*2,y:N.y}}}}var _3={"zh-TW":"zh-CN",yue:"zh-CN","pt-PT":"pt","fr-CA":"fr",qu:"es",ay:"es",gn:"es"};function S1(s,e){let t=_3[s]||s||"es";return e[t]?t:e.en&&t!=="es"?"en":"es"}var x3={es:"es-PE",en:"en-US",pt:"pt-BR","zh-CN":"zh-CN",ja:"ja-JP",ko:"ko-KR",fr:"fr-FR",de:"de-DE"},v3={"zh-CN":4.6,ja:7,ko:6.2},M1=/paulina|sabina|dalia|camila|m[oó]nica|elena|samantha|jenny|aria|zira|luciana|francisca|tingting|ting-ting|xiaoxiao|kyoko|nanami|yuna|sunhi|amelie|amélie|audrey|denise|hortense|anna|katja|hedda|female|google/i;function b1(){let s=window.speechSynthesis,e=-1;if(!s)return{hablar(){},preparar(){},callar(){}};s.getVoices();let t=n=>{let i=n.slice(0,2),r=s.getVoices().filter(o=>o.lang.replace("_","-").toLowerCase().startsWith(i)),a=r.filter(o=>o.lang.replace("_","-")===n);return a.find(o=>M1.test(o.name))||r.find(o=>M1.test(o.name))||a[0]||r[0]||null};return{hablar(n,i,r){let a=i.findLastIndex(g=>n>=g.start);if(a<=e)return;e=a;let{start:o,end:l,text:c,tts:u}=i[a],d=x3[r]||r,h=(u||c).replace(/FYP CORP/g,"F-Y-P Corp").replace(/Corp\.(?=\s)/g,"Corp,").replace(/^(\.{3}|…+)|(\.{3}|…+)$/g,""),f=new SpeechSynthesisUtterance(h);f.lang=d,f.voice=t(d),f.rate=Math.min(1.4,Math.max(1,h.length/(v3[r]||14)/(l-o))),s.speak(f)},preparar(n,i,r){if(s.cancel(),e=i.findLastIndex(a=>n>a.start+.5),r){let a=new SpeechSynthesisUtterance(" ");a.volume=0,s.speak(a)}},callar(){s.cancel()}}}var y3="#D4AF37",Ap="#F1D27A",wp="#FAF6EC",M3="#0A0A0A",S3='"Plus Jakarta Sans", Arial, sans-serif',{lerp:Bs,clamp:In,smoothstep:hA}=hs,Fh=[{n:"Mango Maracuy\xE1",s:"Popping Jacky",img:"img/lata-mango.webp",c:"#F6B24A"},{n:"Lychee",s:"Popping Jacky",img:"img/lata-lychee.webp",c:"#6FC4EE"},{n:"Fresa Pitahaya",s:"Popping Jacky",img:"img/lata-fresa.webp",c:"#F08A92"},{n:"Durazno",s:"Popping Jacky",img:"img/lata-durazno.webp",c:"#B5DC63"},{n:"Caja x 24",s:"Popping Jacky",img:"img/caja-mango.png",c:"#F3C98A",caja:!0}],Uh=2,b3=[[139.7,35.7],[100.5,13.7],[77.2,28.6],[28.9,41],[12.5,41.9],[-3.7,40.4],[18.4,-33.9],[-46.6,-23.5],[-74,40.7],[-99.1,19.4],[-118,34]],E1=[[100,34],[12,50],[20,5],[-98,42],[-75.5,-10]],T1=[["Huancayo",-75.2,-12.07],["Lima",-76.9,-12],["Trujillo",-78.9,-8.1],["Tarapoto",-76.4,-6.5],["Cusco",-72,-13.5],["Arequipa",-71.5,-16.3]];function Fi(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e;let i=n.getContext("2d");t(i,s,e);let r=new Xi(n);return r.colorSpace=fn,r.anisotropy=8,r}var ji=(s,e,t)=>{let n=s.createLinearGradient(0,0,e,t);return[[0,"#9C7A23"],[.35,y3],[.55,Ap],[.78,"#C9A13B"],[1,"#9C7A23"]].forEach(([i,r])=>n.addColorStop(i,r)),n},ii=(s,e,t,n,i,r)=>{s.beginPath(),s.roundRect(e,t,n,i,r)},Ct=(s,e,t,n,i="left")=>{s.font=`${e} ${t}px ${S3}`,s.fillStyle=n,s.textAlign=i,s.textBaseline="middle"},rr=(s,e,t,n,i,r)=>{let a=Math.min(i/e.width,r/e.height);s.drawImage(e,t+(i-e.width*a)/2,n+(r-e.height*a)/2,e.width*a,e.height*a)},E3=()=>{let s="M98 80L42 160Q36 186 58 187";for(let e=0;e<10;e++){let t=80+e*36.4;s+=`Q${t-2} 187 ${t} 172Q${t+3} 188 ${t+18.2} 188Q${t+33} 188 ${t+36.4} 172`}return s+"Q446 187 466 187Q488 186 482 160L426 80"},Oh=[{p:[[87,58],[87,41],[437,41],[437,75],[87,75],[87,58]],r:16.9},{d:E3()},{p:[[83,186],[83,409],[439,409],[439,186]],r:6},{p:[[182,230],[233,230],[233,323],[132,323],[132,230],[182,230]],r:6},{p:[[291,405],[291,230],[388,230],[388,405]],r:6},{p:[[340,251],[367,251],[367,319],[311,319],[311,251],[340,251]],r:6}];function Rp({p:s,r:e,d:t}){let n=(o,l)=>new k((o-262)/100,(225-l)/100,0),i=new Br;if(t){let o=null;for(let[,l,c]of t.matchAll(/([MLQ])([^MLQ]+)/g)){let u=c.trim().split(/\s+/).map(Number);if(l==="M")o=n(u[0],u[1]);else if(l==="L"){let d=n(u[0],u[1]);i.add(new pr(o,d)),o=d}else{let d=n(u[2],u[3]);i.add(new Js(o,n(u[0],u[1]),d)),o=d}}return i}let r=s.map(([o,l])=>n(o,l)),a=r[0];for(let o=1;o<r.length;o++){if(o===r.length-1){i.add(new pr(a,r[o]));break}let l=r[o].clone().lerp(r[o-1],Math.min(.5,e/100/r[o].distanceTo(r[o-1]))),c=r[o].clone().lerp(r[o+1],Math.min(.5,e/100/r[o].distanceTo(r[o+1])));a.distanceTo(l)>1e-4&&i.add(new pr(a,l)),i.add(new Js(l,r[o],c)),a=c}return i}function ds(s,e,t,n,i){s.save(),s.translate(e-262*n,t-225*n),s.scale(n,n),s.strokeStyle=i,s.lineWidth=14,s.lineJoin=s.lineCap="round",Oh.forEach(r=>{if(r.d){s.stroke(new Path2D(r.d));return}s.beginPath(),s.moveTo(...r.p[0]);for(let a=1;a<r.p.length-1;a++)s.arcTo(...r.p[a],...r.p[a+1],r.r);s.lineTo(...r.p[r.p.length-1]),s.stroke()}),s.beginPath(),s.arc(365,346,9,0,7),s.fillStyle=i,s.fill(),s.restore()}function w1(s,e,t){let n=new ws,i=s/2,r=e/2;return n.moveTo(-i+t,-r),n.lineTo(i-t,-r),n.absarc(i-t,-r+t,t,-Math.PI/2,0),n.lineTo(i,r-t),n.absarc(i-t,r-t,t,0,Math.PI/2),n.lineTo(-i+t,r),n.absarc(-i+t,r-t,t,Math.PI/2,Math.PI),n.lineTo(-i,-r+t),n.absarc(-i+t,-r+t,t,Math.PI,Math.PI*1.5),n}function Pr(s,e,t){let n=new Hr(w1(s,e,t),10),i=n.attributes.position,r=n.attributes.uv;for(let a=0;a<i.count;a++)r.setXY(a,i.getX(a)/s+.5,i.getY(a)/e+.5);return n}var oa=(s,e,t,n,i=.03)=>new Za(w1(s-2*i,e-2*i,t-i),{depth:n,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:4,curveSegments:12}).translate(0,0,-n);function Cp(s){let e=[],t=0;for(let n of s){if(n===" "){t+=.24;continue}let i=o1[n],r=new dl;for(let[a,...o]of i.d){let l=o.map((c,u)=>u%2?c:c+t);a==="M"?r.moveTo(...l):a==="L"?r.lineTo(...l):a==="Q"?r.quadraticCurveTo(...l):r.bezierCurveTo(...l)}e.push(...r.toShapes()),t+=i.a-.015}return new Za(e,{depth:.12,bevelEnabled:!0,bevelSize:.012,bevelThickness:.02,bevelSegments:3,curveSegments:10}).translate(0,-.35,-.06)}function Pp(s){let e=new ur,t=(r,a,o,l,c)=>{let u=new it(new pn(r,a),new En({color:new yt(l).multiplyScalar(c),side:_i}));u.position.set(...o),u.lookAt(0,0,0),e.add(u)};e.background=new yt("#1a140a"),t(9,3,[0,8,3],"#fff3d6",7),t(2.2,10,[-9,1,4],"#ffd98a",6),t(1.4,10,[9,0,5],"#fff6e2",7),t(8,1.2,[0,-7,5],"#c98f2a",2.4),t(6,6,[2,2,11],"#fff0cf",1.3),t(12,1,[0,3,-9],"#ffd37a",5);let n=new io(s),i=n.fromScene(e,.03).texture;return n.dispose(),i}var Xl=s=>new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=s});async function A1(s,e={}){let t=e.base||"assets/",[n]=await Promise.all([Promise.all(Fh.map(Q=>Q.img?Xl(t+Q.img):null)),Promise.all(["300","500","700","800"].map(Q=>document.fonts.load(`${Q} 40px "Plus Jakarta Sans"`))).catch(()=>{})]),i=new so({antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.captura});i.setClearColor(M3,0),i.toneMapping=Xr,i.toneMappingExposure=1.08,i.localClippingEnabled=!0;let r=i.domElement;r.className="cine-lienzo",r.setAttribute("aria-hidden","true");let a=document.createElement("div");a.className="cine-capa notranslate",a.setAttribute("aria-hidden","true");let o=Nh(t);a.innerHTML='<p class="cine-sub"><span></span></p>',a.prepend(o.raiz);let l=Lh(e.contenido),c=document.createElement("div");c.className="cine-marco",c.setAttribute("aria-hidden","true"),s.append(l.fondo,r,c,l.frente,a);let u=Q=>a.querySelector(Q),d=new ur;d.environment=Pp(i);let h=new qn(30,16/9,.1,80),f=new Gr("#ffe9b8",1.6);f.position.set(-4,6,8),d.add(f);let g={value:-9},_=new qi({color:"#E0B63C",metalness:1,roughness:.24}),m=_.clone();m.onBeforeCompile=Q=>{Q.uniforms.uBarrido=g,Q.vertexShader=Q.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMundo;`).replace("#include <project_vertex>",`#include <project_vertex>
vMundo=(modelMatrix*vec4(transformed,1.)).xyz;`),Q.fragmentShader=Q.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vMundo; uniform float uBarrido;`).replace("#include <emissivemap_fragment>","float bz=(vMundo.x+vMundo.y*.45-uBarrido); totalEmissiveRadiance+=vec3(1.,.8,.42)*(exp(-bz*bz*5.)*.95+.05)+vec3(1.,.95,.8)*exp(-bz*bz*60.)*.9;")};let p=new qi({color:"#17130c",metalness:.85,roughness:.34}),M=(Q,he)=>new En({map:Q,transparent:!0,toneMapped:!1,...he}),S=Fi(128,128,Q=>{let he=Q.createRadialGradient(64,64,0,64,64,64);he.addColorStop(0,"rgba(255,240,200,1)"),he.addColorStop(.18,"rgba(255,205,105,.6)"),he.addColorStop(.5,"rgba(212,160,50,.14)"),he.addColorStop(1,"rgba(212,160,50,0)"),Q.fillStyle=he,Q.fillRect(0,0,128,128)}),v=Fi(512,32,Q=>{let he=Q.createRadialGradient(256,256,0,256,256,256);he.addColorStop(0,"#fff"),he.addColorStop(.25,"rgba(255,220,130,.9)"),he.addColorStop(1,"rgba(212,160,50,0)"),Q.setTransform(1,0,0,1/16,0,0),Q.fillStyle=he,Q.fillRect(0,0,512,512)}),E=(Q,he,He)=>{let je=new it(new pn(he,He),new En({map:Q,transparent:!0,blending:Yi,depthWrite:!1,depthTest:!1,toneMapped:!1}));return je.renderOrder=20,je},T=new it(new pn(40,26),new En({map:Fi(256,256,Q=>{let he=Q.createRadialGradient(128,128,0,128,128,128);he.addColorStop(0,"rgba(150,108,30,.55)"),he.addColorStop(.45,"rgba(90,64,18,.2)"),he.addColorStop(1,"rgba(10,10,10,0)"),Q.fillStyle=he,Q.fillRect(0,0,256,256)}),transparent:!0,depthWrite:!1,toneMapped:!1}));T.position.z=-11,T.renderOrder=-5,d.add(T);let x=240,b=new sn,R=new Float32Array(x*3).map((Q,he)=>Math.abs(Math.sin(he*91.7+3)*43758.5)%1);b.setAttribute("position",new Hn(new Float32Array(x*3),3));let C=new Or(b,new fr({map:S,size:.13,transparent:!0,depthWrite:!1,blending:Yi,opacity:.5,toneMapped:!1}));C.frustumCulled=!1,d.add(C);let L=new Ft,V=new Ft;d.add(L),L.add(V);let D=Oh.map(Q=>{let he=new As(Rp(Q),Q.d?340:180,.07,8,!1),He=new it(he,m);return He.userData.n=he.index.count,V.add(He),He}),U=new it(new gi(.09,16,12),m);U.position.set(1.03,-1.21,0),V.add(U);let q=Cp("FYP CORP");q.computeBoundingBox();let ee=q.boundingBox.max.x,X=new it(q,m);L.add(X);let re=new mi(new k(0,-1,0),0),N=new mi(new k(0,1,0),0);m.clippingPlanes=[re,N],m.transparent=!0;let W=E(v,13,.16),$=E(v,13,.16),Z=E(S,3,3);d.add(W,$,Z);let Fe=1.5,J=2.06,me=oa(Fe+.05,J+.05,.17,.05,.02),Ue=Pr(Fe,J,.15),Je=(Q,he)=>Fi(720,990,(He,je,St)=>{He.fillStyle=wp,He.fillRect(0,0,je,St);let Gt=He.createRadialGradient(je/2,330,20,je/2,380,560);Gt.addColorStop(0,"#fff"),Gt.addColorStop(.25,Q.c),Gt.addColorStop(1,Q.c),He.fillStyle=Gt,ii(He,30,30,je-60,740,52),He.fill(),n[he]&&he!==Uh&&(He.save(),He.shadowColor="rgba(60,30,0,.45)",He.shadowBlur=40,He.shadowOffsetY=24,rr(He,n[he],Q.caja?60:120,70,Q.caja?je-120:je-240,660),He.restore()),Ct(He,800,62,"#1A1A1A"),He.fillText(Q.n,46,842,je-92),Ct(He,500,44,"#6B5310"),He.fillText(Q.s,46,912,je-92)}),Re=Fh.map((Q,he)=>{let He=new Ft,je=Je(Q,he),St=new it(Ue,M(je));if(St.position.z=.025,He.add(new it(me,_),St),he===Uh&&n[he]){let Gt=new On(n[he]);Gt.colorSpace=fn,Gt.anisotropy=8,Gt.needsUpdate=!0;let at=1.36,lt=new it(new pn(at*n[he].width/n[he].height,at),M(Gt));lt.position.set(0,.2,.04),lt.renderOrder=3,He.add(lt),He.userData.lata=lt}return d.add(He),He}),Ve=new Ja(.965,1,80),Ze=new En({color:Ap,transparent:!0,depthTest:!1,toneMapped:!1,blending:Yi}),Oe=new gi(1,28,20),te=Array.from({length:13},(Q,he)=>{let He=new it(Oe,new qi({color:["#F2707E","#F6A04A","#F08A92"][he%3],roughness:.12,metalness:.15,transparent:!0,emissive:"#5a1520",emissiveIntensity:.5})),je=new it(Ve,Ze.clone());je.renderOrder=21,d.add(He,je);let St=he/13*Math.PI*2+.4;return{m:He,o:je,g:St,r:1.75+he*7%5*.17,tam:.13+he*5%4*.035,cuando:he*5%13/13}}),K=new Ft,z=new Ft,ie=2.5;K.add(z),d.add(K);let j=(Q,he,He=ie)=>{let je=he*Math.PI/180,St=Q*Math.PI/180;return new k(Math.cos(je)*Math.sin(St)*He,Math.sin(je)*He,Math.cos(je)*Math.cos(St)*He)},ve=new it(new gi(ie*.992,64,48),new Ci({vertexShader:"varying float vN; void main(){vec4 p=modelViewMatrix*vec4(position,1.); vN=dot(normalize(normalMatrix*normal),normalize(-p.xyz)); gl_Position=projectionMatrix*p;}",fragmentShader:"varying float vN; void main(){float b=pow(1.-clamp(vN,0.,1.),3.); gl_FragColor=vec4(vec3(.035,.028,.016)+vec3(.95,.68,.22)*b*.75,1.);}"}));z.add(ve);let ye=new hr(new el(.03,7),new En({color:"#E3BC4A",toneMapped:!1}),Ch.tierra.length),Ge=new Nn;Ch.tierra.forEach((Q,he)=>{let He=Math.asin(1-2*(Q+.5)/Ch.n)*180/Math.PI,je=j(Q*180*(3-Math.sqrt(5)),He);Ge.position.copy(je),Ge.lookAt(je.multiplyScalar(2)),Ge.updateMatrix(),ye.setMatrixAt(he,Ge.matrix)}),ye.frustumCulled=!1,z.add(ye);let We=[-75.5,-10],qe=b3.map(([Q,he],He)=>{let je=j(Q,he,1),St=j(...We,1),Gt=je.angleTo(St),at=je.clone().cross(St).normalize(),lt=.1+Gt*.13,Kt=new Ts(Array.from({length:41},(an,Bt)=>je.clone().applyAxisAngle(at,Gt*Bt/40).multiplyScalar(ie*(1.004+Math.sin(Math.PI*Bt/40)*lt)))),Et={value:0},Wt=E(S,.5,.5);return Wt.material.depthTest=!0,z.add(Wt),{c:Kt,u:Et,punta:Wt,i:He}}),ct=new Wi(new Vi({map:S,blending:Yi,transparent:!0,toneMapped:!1,depthTest:!1}));ct.position.copy(j(...We,ie*1.01)),z.add(ct);let ft=Q=>Fi(420,130,(he,He)=>{Ct(he,800,78,wp,"center"),he.shadowColor="#000",he.shadowBlur=16,he.fillText(Q,He/2,66,He-20),he.fillText(Q,He/2,66,He-20)}),G=E1.map(([Q,he],He)=>{let je=new Wi(new Vi({transparent:!0,depthTest:!1,toneMapped:!1}));return je.renderOrder=24,je.position.copy(j(Q,he,ie*1.03)),He===E1.length-1&&(je.position.y+=.32),je.scale.set(1.5,.464,1),z.add(je),je}),Tt=new Ft,Be=new Ft,vt=new Ft;d.add(Tt),Tt.add(Be),Be.add(vt);let Ee=.52,Vt=(Q,he,He=0)=>new k((Q+75)*Ee,He,-(he+9.4)*Ee),ot=(Q,he)=>ra.hex.reduce((He,je)=>{let St=Math.hypot(je[0]-Q,je[1]-he);return St<He[0]?[St,je[2]]:He},[9,0])[1]*Ee,Ke=T1.map(([,Q,he])=>Vt(Q,he,ot(Q,he)+.04)),P=new Br;Ke.slice(1).forEach((Q,he)=>{let He=Ke[he],je=He.distanceTo(Q),St=He.clone().lerp(Q,.5);St.y+=.35+je*.5,P.add(new Js(He,St,Q))});let w=P.getCurveLengths(),ne=w[w.length-1],Me=[0,...w.map(Q=>Q/ne)],de=Array.from({length:221},(Q,he)=>P.getPointAt(he/220)),De={value:0},Pe={value:1},ce={value:0},le=ra.hex.length,Ie=new Float32Array(le),Ye=new Float32Array(le),O=new Float32Array(le),ae=new zt,xe=new ci(ra.r*Ee*.95,ra.r*Ee*.95,1,6).translate(0,.5,0),Ce=new qi({color:"#2b2416",metalness:.75,roughness:.42});Ce.onBeforeCompile=Q=>{Q.uniforms.uCabeza=De,Q.uniforms.uVelo=Pe,Q.uniforms.uOla=ce,Q.vertexShader=Q.vertexShader.replace("#include <common>",`#include <common>
attribute float aP; attribute float aD; attribute float aH; varying float vH; varying float vP; varying float vD; varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=aP; vD=aD; vH=aH; vL=position;`),Q.fragmentShader=Q.fragmentShader.replace("#include <common>",`#include <common>
uniform float uCabeza; uniform float uVelo; uniform float uOla; varying float vH; varying float vP; varying float vD; varying vec3 vL;`).replace("#include <emissivemap_fragment>",`float an=atan(vL.x,vL.z), ap=${(ra.r*Ee*.95*Math.cos(Math.PI/6)).toFixed(4)};
        float bor=cos(mod(an,1.0471976)-.5235988)*length(vL.xz)/ap; float filo=smoothstep(.86,.97,bor)*step(.999,vL.y);
        float ya=smoothstep(vP-.012,vP+.012,uCabeza), chispa=ya*exp(-max(uCabeza-vP,0.)*14.), cerca=exp(-vD*vD*7.);
        totalEmissiveRadiance+=vec3(.83,.6,.17)*(filo*(.1+ya*cerca*.7+chispa*cerca*2.2)+step(.999,vL.y)*cerca*(ya*.09+chispa*.6));
        float ola=smoothstep(0.,.15,uOla)*smoothstep(6.4,5.,uOla), fr=vH-uOla;
        totalEmissiveRadiance+=vec3(.95,.7,.22)*step(.999,vL.y)*ola*(exp(-fr*fr*9.)*(.45+filo*1.4)+step(vH,uOla)*filo*.35);`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb*=uVelo;`)};let ze=new hr(xe,Ce,le);ra.hex.forEach(([Q,he,He],je)=>{let St=Vt(Q,he);ze.setMatrixAt(je,ae.makeScale(1,He*Ee,1).setPosition(St));let Gt=99;de.forEach((at,lt)=>{let Kt=Math.hypot(at.x-St.x,at.z-St.z);Kt<Gt&&(Gt=Kt,Ie[je]=lt/220)}),Ye[je]=Gt,O[je]=Math.hypot(St.x-Ke[0].x,St.z-Ke[0].z)}),xe.setAttribute("aP",new Es(Ie,1)),xe.setAttribute("aH",new Es(O,1)),xe.setAttribute("aD",new Es(Ye,1)),ze.frustumCulled=!1,vt.add(ze);let Le=(Q,he,He=P,je=vt,St=De,Gt=Pe)=>{let at=new it(new As(He,260,Q,8,!1),new Ci({uniforms:{uCabeza:St,f:{value:he},uVelo:Gt},transparent:!0,blending:Yi,depthWrite:!1,vertexShader:"varying vec2 vU; varying float vN; void main(){vU=uv; vec4 p=modelViewMatrix*vec4(position,1.); vN=abs(dot(normalize(normalMatrix*normal),normalize(-p.xyz))); gl_Position=projectionMatrix*p;}",fragmentShader:"uniform float uCabeza,f,uVelo; varying vec2 vU; varying float vN; void main(){float d=uCabeza-vU.x; if(d<0.)discard; float k=.3+exp(-d*9.)*1.6; gl_FragColor=vec4(mix(vec3(1.,.68,.2),vec3(1.,.95,.78),exp(-d*30.)),k*f*pow(vN,2.)*uVelo);}"}));at.renderOrder=10,je.add(at)};Le(.028,1),Le(.11,.3);let st={value:1};qe.forEach(({c:Q,u:he})=>{Le(.016,1.1,Q,z,he,st),Le(.05,.3,Q,z,he,st)});let ge=new Wi(new Vi({map:S,blending:Yi,depthTest:!1,transparent:!0,toneMapped:!1}));ge.renderOrder=12,vt.add(ge);let rt=T1.map(([Q],he)=>{let He=Fi(420,110,(Gt,at)=>{Ct(Gt,700,58,wp,"center"),Gt.shadowColor="#000",Gt.shadowBlur=14,Gt.fillText(Q,at/2,58),Gt.fillText(Q,at/2,58)}),je=new Wi(new Vi({map:He,transparent:!0,depthTest:!1,toneMapped:!1})),St=new Wi(ge.material.clone());return je.renderOrder=14,St.renderOrder=11,je.position.copy(Ke[he]).add(new k(0,.32,0)),St.position.copy(Ke[he]),vt.add(je,St),{s:je,p:St,u:Me[he]}}),Y=new Wi(new Vi({map:Fi(256,320,Q=>{Q.beginPath(),Q.moveTo(128,312),Q.lineTo(84,220),Q.lineTo(172,220),Q.closePath(),Q.fillStyle="#C9A13B",Q.fill(),Q.beginPath(),Q.arc(128,122,114,0,7),Q.fillStyle=ji(Q,256,256),Q.fill(),Q.beginPath(),Q.arc(128,122,98,0,7),Q.fillStyle="#14100a",Q.fill(),ds(Q,128,122,.32,Ap)}),transparent:!0,depthTest:!1,toneMapped:!1}));Y.center.set(.5,.02),Y.renderOrder=15,Y.position.copy(Ke[0]),vt.add(Y);let se=new Ft,fe=.62;vt.add(se),se.position.copy(Ke[Ke.length-1]);let Xe=new Ft;Xe.position.y=fe/2,se.add(Xe);let bt=new qi({color:"#14110a",metalness:.3,roughness:.45}),on=new qi({color:"#D9AE36",metalness:.92,roughness:.36}),en=M(Fi(1024,1024,Q=>{ds(Q,512,400,1.12,"#171207"),Ct(Q,800,136,"#171207","center"),Q.fillText("FYP CORP",512,790)}),{depthWrite:!1}),Mt=[new it(new Ai(fe*1.154,.004,fe*.16).translate(0,fe/2+.001,0),bt)];Xe.add(new it(new oo(fe*1.15,fe,fe,4,.022),on)),[-1,1].forEach(Q=>Mt.push(new it(new Ai(.004,fe*.3,fe*.16).translate(Q*(fe*.575+.001),fe*.35,0),bt))),Xe.add(...Mt);let Zt=new it(new pn(fe*.86,fe*.86),en);Zt.position.z=fe/2+.003,Xe.add(Zt);let Wn=new it(new Ja(.975,1,90).rotateX(-Math.PI/2),Ze.clone());Wn.material.depthTest=!0,Wn.position.copy(se.position).y+=.03,vt.add(Wn);let hn=E(v,9,.3),An=E(v,4,.22),Oi=E(S,2.6,2.6);An.rotation.z=Math.PI/2;let Bi=new Ft;Bi.add(hn,An,Oi),d.add(Bi);let ke={sube:0,fondo:0,linea:0,lineaA:0,abre:0,trazo:0,letras:0,logoA:0,logoZ:0,barrido:-9,out:Fh.map(()=>0),sale:0,acerca:0,lata:0,globo:0,rutas:0,perlas:0,pop:0,mapa:0,sede:0,ola:0,ruta:0,sigue:0,caja:0,cinta:0,aro:0,zoom:0,fin:0,finZ:0,flare:0,flareX:0},kt=Gl.timeline({paused:!0,defaults:{ease:"power3.out"}}),Qe=(Q,he,He,je,St)=>kt.to(ke,{...Q,duration:He,ease:je||"power3.out",...St},he);Qe({linea:1},.05,.8,"power4.inOut"),Qe({lineaA:1},.05,.3),Qe({fondo:.7},.3,1.2),Qe({logoA:1},.6,.05,"none"),Qe({abre:1},.62,.75,"expo.out"),Qe({trazo:1},.55,.9,"power2.inOut"),Qe({letras:1},.62,.8),Qe({lineaA:0},.95,.5,"power2.in"),Qe({barrido:6},.85,1.2,"power2.inOut"),Qe({logoZ:1},_e.distribuidora-.75,.8,"power3.inOut"),Qe({logoA:0},_e.distribuidora-.2,.25,"none"),Qe({globo:1},Ut[3]+.05,.9,"power3.out"),Qe({rutas:1},_e.exploramos-.3,2.5,"sine.inOut"),Qe({globo:2},_e.tendencias-.6,.75,"power3.in"),Qe({fondo:1},Ut[5],.5),Fh.forEach((Q,he)=>kt.to(ke.out,{[he]:1,duration:.8,ease:"power3.out"},Ut[5]+.1+[0,.08,.16,.05,.2][he])),Qe({sale:1},_e.marcaHoy-.25,.6,"power3.in"),Qe({acerca:1},_e.marcaHoy-.25,.8,"power3.inOut"),Qe({lata:1},_e.marcaHoy+.35,.7,"power3.out"),Qe({perlas:1},_e.perlas-.1,.8,"power3.out"),Qe({pop:1},_e.jugo+.15,1.2,"none"),Qe({mapa:1},Ut[8]-.15,.8,"expo.out"),Qe({sede:1},_e.desdeHuancayo,.6,"power3.out"),Qe({ruta:1},_e.despachamos,1.85,"sine.inOut"),Qe({sigue:1},_e.despachamos,.7,"sine.inOut"),Qe({ola:6.5},_e.provincias,1.5,"sine.inOut"),Qe({zoom:1},_e.cajas-.55,.7,"power3.inOut"),Qe({sede:0},_e.cajas-.55,.3,"power2.in"),Qe({caja:1},_e.cajas-.32,.6,"power3.out"),Qe({aro:1},_e.cajas-.12,.8,"power2.out"),Qe({cinta:1},_e.selladas,.4,"power3.inOut"),Qe({mapa:2},Ut[9]+.1,.01,"none");let Lt=Ut[12];Qe({trazo:0,letras:0,barrido:-9,logoZ:0},Lt-.5,.01,"none"),Qe({fin:1},Lt-.1,.05,"none"),Qe({trazo:1},Lt-.1,.75,"power2.inOut"),Qe({letras:1},Lt-.05,.75,"expo.out"),Qe({finZ:1},Lt-.1,1.4,"expo.out"),Qe({barrido:6},Lt+.7,1.15,"power2.inOut"),Qe({barrido:-9},Lt+2.5,.01,"none"),Qe({barrido:6},Lt+2.6,1.6,"power2.inOut"),Qe({flareX:1},Lt+2.7,1.3,"power2.inOut"),Qe({flare:1},Lt+2.8,.7,"power2.out"),Qe({flare:0},Lt+3.6,.9,"power2.inOut"),Qe({sube:1},_e.cotiza-.35,.8,"power3.inOut"),kt.to({},{duration:.01},aa);let ln=!1,tn=!1,Jt=16/9,Un=0,Xn=new k,F=new k,oe=new k,y=new k(0,1,0),A=(Q,he)=>tn?he:Q,B=3.75,I=Us(16,9),H={w:3.9,h:3.75,min:3.75},pe=[[-.6,.46,0],[.6,.46,0],[-.6,-.46,0],[.6,-.46,0]],Ae=u(".cine-sub"),Se=u(".cine-sub span"),Ne=null,nt=e.contenido?.SUBTITLES_I18N||{},ue=e.contenido?.TITULOS_I18N||{},Te="",be=[],tt=(Q,he)=>{Q.map?.dispose(),Q.map=he,Q.needsUpdate=!0};function gt(Q){let he=S1(Q,nt);if(he===Te)return;Te=he,be=nt[Te]||[],a.lang=Ae.lang=Te;let He=ue[Te]||ue.es;He&&(o.ponerTextos(He,Te,e.contenido.FERIAS||[]),G.forEach((je,St)=>tt(je.material,ft(He.continentes[St]))))}gt(e.idioma);function ht(Q){Un=Q;let he=Q;kt.time(Math.min(he,kt.duration()),!0);let He=_1(he),je=he>Ut[1]&&he<Ut[12]-.5,St=Math.sin(Q*.55),Gt=s.clientWidth,at=s.clientHeight,lt=I.objeto;h.position.set(St*.2,Math.sin(Q*.4)*.1,14),h.lookAt(0,0,0),je?h.setViewOffset(Gt,at,Gt/2-lt.x-lt.w/2,at/2-lt.y-lt.h/2,Gt,at):h.clearViewOffset(),h.updateMatrixWorld(),He>0&&Hs(he,St);let Kt=o.pintar(he,{pin:he>Ut[8]-.6&&he<Ut[8]+1?zi():null,globo:{x:lt.x+lt.w/2,y:lt.y+lt.h/2,r:_t*Math.min(lt.w,lt.h)/2}}),Et=he-_e.tendencias,Wt=Et>=-Gn&&Et<Vn?{film:"paises",...Cn(),k:In((Et+Gn)/.55,.002,1)}:Kt.ventana,an=l.pintar(he,ln,Wt);c.style.opacity=(In((he-_e.distribuidora+.7)/.5,0,1)*In((Ut[12]+.1-he)/.4,0,1)).toFixed(3),c.style.zIndex=je?1:0,r.style.zIndex=je?0:1,r.style.opacity=(He*(1-In((Et+.35)/.4,0,1)*(Et<1?1:0))).toFixed(3),r.style.visibility=He>0?"visible":"hidden",gn=an.producto||0,et=Math.max(an.somos||0,an.paises||0);let Bt=be.findIndex(Ln=>Q>=Ln.start&&Q<Ln.end),dn=Bt<0?"":Te+Bt;dn!==Ne&&(Ne=dn,Bt>=0&&(Se.textContent=be[Bt].text),Ae.classList.toggle("is-on",Bt>=0),Ae.classList.toggle("bajo-toma",Bt>=0&&Bt<be.length-1)),Ae.classList.toggle("is-limpio",Q<2)}let _t=.8,gn=0,et=0,Rn=Q=>(Q.project(h),{x:(Q.x+1)/2*s.clientWidth,y:(1-Q.y)/2*s.clientHeight}),Dt=({x:Q,y:he})=>[(Q/s.clientWidth*2-1)*B*Jt,(1-he/s.clientHeight*2)*B],zi=()=>{Tt.updateMatrixWorld(!0);let Q=Rn(Y.getWorldPosition(new k)),he=Math.min(s.clientWidth,s.clientHeight)*.035;return{...Q,y:Q.y-he*1.4,r:he}},Cn=()=>{let Q=Rn(K.position.clone()),he=Rn(K.position.clone().add(Xn.set(0,ie*K.scale.x*.97,0))),He=Q.y-he.y,je=In((Un-_e.tendencias+.1)/.35,0,1),St=s.clientWidth,Gt=s.clientHeight,at=1+je*je*3;return{...Q,w:Math.min(St*3,He*2*at),h:Math.min(Gt*3,He*2*at),r:He*at}};function Hs(Q,he){let He=Q;T.material.opacity=ke.fondo*(ke.mapa>0&&ke.mapa<2?.55:1)*.85*(1-et*.75),T.position.set(0,ke.mapa===1?2:-1.5,-11);let je=b.attributes.position;for(let at=0;at<x;at++){let lt=R[at*3],Kt=R[at*3+1],Et=R[at*3+2];je.setXYZ(at,(lt-.5)*20+Math.sin(He*.3+at)*.3,((Kt+He*(.012+Et*.03))%1-.5)*11,-6+Et*13)}je.needsUpdate=!0,C.material.opacity=.12+ke.fondo*.4;let St=ke.logoA>.01||ke.fin>0;if(L.visible=St,St){let at=A(1,Jt<.7?.62:.78),lt=ke.fin>0,Kt=A(.62,.72),Et=A(1.5,1.02),Wt=4.5*Kt,an=.55,Bt=Wt+an+ee*Et;V.scale.setScalar(Kt),X.scale.setScalar(Et),tn?(V.position.set(0,1.05,0),X.position.set(-ee*Et/2,-1.35,0)):(V.position.set(-Bt/2+Wt/2,0,0),X.position.set(-Bt/2+Wt+an,0,0)),X.position.y+=(1-ke.letras)*-1.6,D.forEach((Wp,q1)=>{let Y1=In(ke.trazo*1.5-q1*.1,0,1);Wp.geometry.setDrawRange(0,Math.floor(Wp.userData.n*Y1/48)*48)}),U.scale.setScalar(In(ke.trazo*4-3,.001,1));let dn=lt?1-ke.finZ:0,Ln=ke.logoZ,[Jl,X1]=Dt(o.cabecera()),Gp=ke.sube;L.scale.setScalar(at*(lt?(1+dn*.12)*(1-Gp*A(.1,.06)):Bs(1,.12,Ln))),L.position.set(lt?0:Jl*Ln,lt?.15+Gp*B*.16:Bs(.15,X1,Ln),0),L.rotation.set(0,lt?dn*-.35+he*.04:Math.sin(Q*1.2)*.04*(1-Ln),0);let Vp=lt?9:ke.abre*3.2+ke.logoZ*6;re.constant=.15+Vp,N.constant=-.15+Vp,m.opacity=lt?1:ke.logoA,g.value=ke.barrido*A(1,.55)}if([W,$].forEach((at,lt)=>{at.visible=ke.lineaA>.01,at.scale.set(Math.max(.001,ke.linea*A(1,.55)),1+ke.linea*.3,1),at.position.set(0,.15+(lt?-1:1)*ke.abre*2,.6),at.material.opacity=ke.lineaA}),Z.visible=ke.lineaA>.01&&Q<1.4,Z.position.set(0,.15,.5),Z.scale.set(1+ke.linea,.6,1),Z.material.opacity=ke.lineaA*(1-ke.abre)*.9,Re.forEach((at,lt)=>{let Kt=ke.out[lt],Et=lt===Uh;if(at.visible=Kt>.001&&Q<Ut[7]&&(Et||ke.sale<.999),!at.visible)return;let Wt=Et?[0,0,.6]:pe[lt-(lt>Uh?1:0)],an=Et?ke.acerca:0,Bt=at.userData.lata;at.position.set(Wt[0]*H.w,Wt[1]*H.h-(1-Kt)*H.h*.12+Math.sin(Q*1.1+lt*1.7)*.05,Wt[2]),at.rotation.set(Math.sin(Q*.9+lt)*.03,Math.sin(Q*.8+lt*2)*.06+(1-Kt)*.5+an*A(.18,.14),0),at.scale.setScalar(Math.max(1e-4,Bs(.82,1,Kt)*Kt**.3*Bs(H.min*A(.26,.27),Math.min(H.h*.6,H.w*.62),an)*(Et?1-gn:1-ke.sale))),Bt&&(Bt.position.z=.04+ke.lata*.32,Bt.scale.setScalar(1+ke.lata*.2),Bt.position.y=.2+ke.lata*.1,Bt.rotation.z=ke.lata*-.05)}),te.forEach(({m:at,o:lt,g:Kt,r:Et,tam:Wt,cuando:an})=>{let Bt=ke.perlas,dn=In((ke.pop-an*.72)/.28,0,1);if(at.visible=Bt>.01&&dn<.999,lt.visible=dn>.01&&dn<.99,!at.visible&&!lt.visible)return;let Ln=H.min/3.75,Jl=Kt+Q*.35;at.position.set(Math.cos(Jl)*Et*Bt*Ln*1.05,Math.sin(Jl)*Et*Bt*Ln,2.4+Math.sin(Kt*3)*.4),at.scale.setScalar(Math.max(.001,Wt*Bt*Ln*(1.1+dn*.9))),at.material.opacity=1-dn*dn,lt.position.copy(at.position),lt.scale.setScalar(Wt*(1+dn*3.4)*Ln),lt.material.opacity=1-dn}),K.visible=ke.globo>.001&&ke.globo<1.999,K.visible){let at=Math.min(1,ke.globo),lt=Math.max(0,ke.globo-1),Kt=In(ke.rutas,0,1);K.position.set(0,0,0),K.scale.setScalar(H.min*_t/ie*(.94+.06*at)*(1+lt*1.6)),z.rotation.y=-Bs(118,-72,Kt)*Math.PI/180,K.rotation.x=.12,qe.forEach(({c:Wt,u:an,punta:Bt,i:dn})=>{let Ln=In((Kt-dn*.035)/.62,0,1);an.value=Ln,Bt.visible=Ln>.01&&Ln<.99,Wt.getPointAt(Ln,Bt.position),Bt.quaternion.copy(z.quaternion).invert()});let Et=In((Kt-.72)*6,0,1);ct.scale.setScalar(.01+Et*(.8+Math.sin(Q*7)*.12)),G.forEach((Wt,an)=>{let Bt=Xn.copy(Wt.position).normalize().applyAxisAngle(y,z.rotation.y).z,dn=an===G.length-1;Wt.scale.set(A(1.5,1.8),A(.464,.557),1),Wt.material.opacity=In((Bt-.55)*5,0,1)*(1-lt)*(dn?Et:In(at*2-1,0,1))})}if(Tt.visible=ke.mapa>.001&&ke.mapa<2,Tt.visible){let at=ke.mapa,lt=ke.zoom,Kt=se.position;De.value=ke.ruta,ce.value=ke.ola,Pe.value=Bs(1,.5,lt)*In(at*1.4,0,1),P.getPointAt(In(ke.ruta,0,1),ge.position),F.copy(oe).lerp(ge.position,ke.sigue*.62).lerp(Xn.set(Kt.x,Kt.y+fe*.5,Kt.z),lt),vt.position.copy(F).negate(),Be.rotation.y=Bs(A(.62,.1),.5,lt)+(1-at)*-.25+(Q-48)*.02,Tt.rotation.x=Bs(A(.98,.85),.36,lt),Tt.scale.setScalar(Bs(H.min*.23*(1+ke.sigue*.32),H.min*1.45,lt)),Tt.position.set(0,Bs(-.02,-.06,lt)*H.h-(1-at)*H.h*.25,0),ge.visible=ke.ruta>.001&&ke.ruta<.999,ge.scale.setScalar(.95+Math.sin(Q*30)*.06),rt.forEach(({s:Et,p:Wt,u:an},Bt)=>{let dn=In((ke.ruta-an+.015)*16,0,1)*In(1-lt*3,0,1)*at;Wt.visible=dn>.01,Et.visible=Bt>0&&dn>.01;let Ln=A(1.5,1.9)*(.7+.3*dn);Et.scale.set(Ln,Ln*.262,1),Et.material.opacity=dn,Et.position.y=Ke[Bt].y+A(.3,.36),Wt.scale.setScalar(.42*dn)}),ke.ola>0&&lt<.3&&rt.forEach(({p:Et},Wt)=>{let an=In((ke.ola-Math.hypot(Ke[Wt].x-Ke[0].x,Ke[Wt].z-Ke[0].z))*3,0,1);Et.visible||(Et.visible=an>.01),Et.scale.setScalar(Math.max(Et.scale.x,.5*an))}),Y.visible=ke.sede>.001,Y.scale.set(A(.95,1.25)*ke.sede,A(1.19,1.56)*ke.sede,1),se.visible=ke.caja>.001,Mt.forEach((Et,Wt)=>{let an=In(ke.cinta*1.6-(Wt?.6:0),.001,1);Wt?(Et.scale.y=an,Et.position.y=fe/2*(1-an)):(Et.scale.x=an,Et.position.x=-fe*.575*(1-an))}),Zt.material.opacity=In(ke.cinta*3-2,0,1),Zt.scale.setScalar(1.35-.35*In(ke.cinta*3-2,0,1)),Xe.position.y=fe/2+(1-ke.caja)*.35,Xe.rotation.set(0,-.2+(1-ke.caja)*.4,0),Xe.scale.setScalar(Math.max(.001,ke.caja)),Wn.visible=ke.aro>.001&&ke.aro<.999,Wn.scale.setScalar(.2+ke.aro*2.2),Wn.material.opacity=1-ke.aro}Bi.visible=ke.flare>.004;let Gt=(ke.flareX-.5)*A(8.6,4);Bi.position.set(Gt,A(.75,-.7)+.1,1),Bi.scale.setScalar(.5+ke.flare*.7),[hn,An,Oi].forEach(at=>{at.material.opacity=ke.flare}),i.render(d,h)}let ri=Math.min(window.devicePixelRatio||1,2);function ki(){let Q=s.clientWidth,he=s.clientHeight;if(!Q||!he)return;Jt=Q/he,tn=Jt<1,a.classList.toggle("is-vertical",tn),[l.fondo,l.frente].forEach(je=>je.classList.toggle("is-vertical-medios",tn));let He=Math.max(3.75,(tn?4.6:12.4)/2/Jt);B=He,h.fov=2*Math.atan(He/14)*180/Math.PI,h.aspect=Jt,h.updateProjectionMatrix(),I=Us(Q,he,parseFloat(getComputedStyle(o.raiz).paddingTop)||0),H.w=B*Jt*I.objeto.w/Q,H.h=B*I.objeto.h/he,H.min=Math.min(H.w,H.h),c.classList.toggle("is-vertical",tn),c.style.setProperty("--toma",`${I.toma.x}px`),Object.assign(c.style,tn?{left:`${I.toma.x}px`,top:`${I.toma.y}px`,width:`${I.toma.w}px`,height:`${I.toma.h}px`,borderRadius:`${I.radio}px`}:{left:"",top:"",width:"",height:"",borderRadius:""}),Ae.style.setProperty("--sub",`${I.sub||0}px`),l.medir(Q,he,I),o.medir(Q,he,I),i.setPixelRatio(e.dpr||ri),i.setSize(Q,he,!1),ht(Un)}let Pt=0,bn=0,ai=0,Ht=!1,Ot=0,Jn=0,pa=null,ts=new Audio;ts.preload="none";let ma=!1;ts.addEventListener("error",()=>{ma=!0});let Jh=b1(),Kh=!1;function zp(){let Q=e.voces?.[Te];Kh=!!Q,ma=!1,ts.src=Q||e.musica||""}zp();let jh=aa+.6;function kp(Q){if(!ln)return;let he=Math.min(.1,(Q-bn)/1e3);if(bn=Q,Ot+=he,Ht&&!ma){let He=ts.currentTime-Ot;!ts.ended&&Math.abs(He)>.12?Ot=ts.currentTime:ts.ended||(Ot+=He*.1)}if(Ht&&(!Kh||ma)&&Jh.hablar(Ot,be,Te),he>.03&&he<.1?++Jn>40&&ri>1?(ri=Math.max(1,ri*.75),Jn=0,ki()):Jn>90&&a.classList.add("cv-simple"):Jn=Math.max(0,Jn-1),ht(Math.min(Ot,jh)),Ot>=jh){ln=!1,l.pausar(),pa&&pa(Ht);return}Pt=requestAnimationFrame(kp)}let Zl={get tiempo(){return Un},duracion:aa,get activo(){return ln},get conVoz(){return Ht},get lengua(){return Te},set alTerminar(Q){pa=Q},medir:ki,irA:Q=>{Ot=Q,ht(Q)},idioma(Q){let he=Te;if(gt(Q),Te===he)return;o.medir(s.clientWidth,s.clientHeight,I);let He=ln&&Ht;He&&Zl.pausar(),zp(),He?Zl.reproducir({voz:!0}):ht(Un)},async reproducir({voz:Q=!1,desde:he}={}){he!==void 0?Ot=he:Ot>=jh&&(Ot=0);let He=++ai;if(Ht=Q,Q&&Jh.preparar(Ot,be,!Kh),Q&&!ma){ts.currentTime=Ot;try{await ts.play()}catch(je){je.name!=="AbortError"&&(ma=!0)}}else ts.pause();He===ai&&(cancelAnimationFrame(Pt),ln=!0,bn=performance.now(),Pt=requestAnimationFrame(kp))},pausar(){ai++,ln=!1,cancelAnimationFrame(Pt),ts.pause(),Jh.callar(),l.pausar()},destruir(){Zl.pausar(),Hp.disconnect(),i.dispose(),i.forceContextLoss(),r.remove(),a.remove(),l.fondo.remove(),l.frente.remove()}},Hp=new ResizeObserver(ki);return Hp.observe(s),ki(),await i.compileAsync(d,h).catch(()=>{}),Zl}function C1(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new sn;l.morphTargetsRelative=o;let c=0;for(let u=0;u<s.length;++u){let d=s[u],h=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==s[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0,d=[];for(let h=0;h<s.length;++h){let f=s[h].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+u);u+=s[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=R1(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let _=0;_<a[u].length;++_)f.push(a[u][_][h]);let g=R1(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function R1(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?hi:u.gpuType;if(i===-1&&(i=d),i!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Hn(a,t,n),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let h=0,f=u.count;h<f;h++)for(let g=0;g<t;g++){let _=u.getComponent(h,g);o.setComponent(h+d,g,_)}}else a.set(u.array,l);l+=u.count*t}return i!==void 0&&(o.gpuType=i),o}var T3=new Float64Array(1),pA=new Int32Array(T3.buffer);var So="#D4AF37",Zn="#F1D27A",fs="#FAF6EC",kh="#0A0A0A",{clamp:zh}=hs,Yt=[{n:"Fresa Pitahaya",id:"fresa",c:"#F08A92",p:["#F2707E","#F08A92","#FFB3B8"]},{n:"Mango Maracuy\xE1",id:"mango",c:"#F6B24A",p:["#F6A04A","#F6B24A","#FFD27A"]},{n:"Lychee",id:"lychee",c:"#6FC4EE",p:["#6FC4EE","#A6DDF7","#4FA9DB"]},{n:"Durazno",id:"durazno",c:"#B5DC63",p:["#B5DC63","#D3EB92","#F3B77A"]}],Qi=(s,e=0,t=0,n=0,i=0,r=0,a=0)=>(r&&s.rotateX(r),a&&s.rotateZ(a),i&&s.rotateY(i),s.translate(e,t,n)),dt=(s,e,t,n,i,r,a=.03)=>Qi(new oo(s,e,t,2,Math.min(a,s/2.1,e/2.1,t/2.1)),n,i,r),zs=(s,e,t=!1)=>new As(new Ts(s.map(n=>new k(...n)),t,"catmullrom",.05),s.length*10,e,7,t),Bh=(s,e=24)=>new ll(s.map(t=>new we(...t)),e);function Ui(s){let e=new Ft,t=new Map;return s.forEach(([n,i])=>{let r=i.index?i.toNonIndexed():i;Object.keys(r.attributes).forEach(a=>{a!=="position"&&a!=="normal"&&r.deleteAttribute(a)}),t.has(n)||t.set(n,[]),t.get(n).push(r)}),t.forEach((n,i)=>e.add(new it(C1(n),i))),e}var Hh={carrito:s=>[[s.oro,zs([[-.46,.68,0],[-.32,.68,0],[-.2,.22,0],[.3,.22,0]],.03)],...[-.15,.15].flatMap(e=>[[s.oro,zs([[-.29,.56,e],[.42,.56,e],[.3,.28,e],[-.21,.28,e],[-.29,.56,e]],.022)],[s.oro,zs([[-.25,.42,e],[.36,.42,e]],.016)]]),...[-.08,.08,.24].flatMap(e=>[-.15,.15].map(t=>[s.oro,zs([[e,.28,t],[e,.56,t]],.013)])),[s.crema,dt(.2,.24,.2,-.06,.47,0)],[s.oro,dt(.2,.32,.2,.18,.5,0)],...[-.14,.24].flatMap(e=>[-.13,.13].map(t=>[s.crema,Qi(new Ka(.055,.026,8,16),e,.08,t)]))],copa:s=>[[s.oro,Bh([[0,0],[.2,0],[.2,.03],[.035,.06],[.03,.34],[.06,.38],[.27,.74],[.25,.74],[.05,.41],[0,.4]])],[s.jugo,Bh([[0,.43],[.05,.43],[.2,.67],[0,.67]])],[s.crema,zs([[.02,.5,0],[.24,.95,0]],.016)],[s.jugo,Qi(new gi(.07,14,10),-.08,.72,.05)],[s.oro,Qi(new gi(.06,14,10),.06,.72,.08)]],bolsa:s=>[[s.crema,dt(.56,.5,.26,0,.25,0,.04)],[s.oro,dt(.58,.07,.28,0,.47,0,.02)],...[-.09,.09].map(e=>[s.oro,zs([[-.15,.46,e],[-.14,.64,e],[0,.73,e],[.14,.64,e],[.15,.46,e]],.022)]),[s.oro,Qi(new ci(.1,.1,.02,24),0,.22,.135,0,Math.PI/2)]],taza:s=>[[s.oro,Bh([[0,0],[.32,.02],[.36,.06],[0,.05]])],[s.crema,Bh([[0,.06],[.15,.06],[.24,.16],[.28,.42],[.25,.42],[.2,.2],[0,.16]])],[s.oro,Qi(new Ka(.1,.03,8,18),.32,.26,0)],[s.cafe,Qi(new ci(.25,.25,.01,24),0,.37,0)],...[-.08,.08].map(e=>[s.oro,zs([[e,.5,0],[e+.05,.59,0],[e-.05,.69,0],[e,.79,0]],.016)])],cajas:s=>[[s.oro,dt(.34,.3,.32,-.2,.15,0)],[s.oro,dt(.34,.3,.32,.19,.15,.02)],[s.oro,dt(.34,.3,.32,0,.455,0)],...[-.2,.19,0].map((e,t)=>[s.cinta,dt(.07,.305,.325,e,t<2?.15:.455,t===1?.02:0,.005)])],mas:s=>[[s.oro,dt(.62,.17,.17,0,.4,0,.05)],[s.oro,dt(.17,.62,.17,0,.4,0,.05)]]};function w3(s,e,t,n){let i=null,r=null,a=null,o,l,c,u=null,d=null,h=null,f=async _=>{let m=await fetch(`${s}cine/${_}.mp3?v=${e}`);if(!m.ok)throw new Error(_);let p=await m.arrayBuffer();return new Promise((M,S)=>i.decodeAudioData(p,M,S))},g=()=>{if(d){try{d.stop()}catch{}d=null}};return{get reloj(){return i&&i.state==="running"?i.currentTime:null},preparar(){i||(i=new(window.AudioContext||window.webkitAudioContext),navigator.audioSession&&(navigator.audioSession.type="playback"),o=i.createGain(),l=i.createGain(),c=i.createGain(),o.gain.value=.32,c.gain.value=.5,[o,l,c].forEach(m=>m.connect(i.destination)));let _=i.resume();return h||(h=Promise.all([f(t),f("red-musica")]).then(([m,p])=>{r=m,a=p}).catch(()=>{h=null})),Promise.all([_,h])},musica(_){!i||!a||(u&&(u.stop(i.currentTime+.3),u=null),_&&(u=i.createBufferSource(),u.buffer=a,u.loop=!0,u.loopStart=1,u.loopEnd=17,u.connect(o),u.start(0,1),o.gain.setTargetAtTime(.32,i.currentTime,.2)))},hablar(_,m=0){if(!r)return;g();let[p,M]=n[_];if(m>=M)return;d=i.createBufferSource(),d.buffer=r,d.connect(l),d.start(0,p+m,M-m+.12);let S=i.currentTime;o.gain.cancelScheduledValues(S),o.gain.setTargetAtTime(.16,S,.08),o.gain.setTargetAtTime(.32,S+M-m,.25)},callar:g,bajar(){i&&o.gain.setTargetAtTime(0,i.currentTime,.35)},nota(_,m=_,p=.14,M=.3){if(!i||i.state!=="running")return;let S=i.createOscillator(),v=i.createGain(),E=i.currentTime;S.frequency.setValueAtTime(_,E),S.frequency.exponentialRampToValueAtTime(m,E+p),v.gain.setValueAtTime(M,E),v.gain.exponentialRampToValueAtTime(.001,E+p),S.connect(v).connect(c),S.start(),S.stop(E+p+.02)},pausar(){i&&i.suspend()},seguir(){return i?i.resume():null}}}var Fn=(s,e,t="")=>`<span class="cine-m"><span class="cine-l ${t}" data-l="${s}">${e}</span></span>`,es=(...s)=>`<div class="cine-rot red-rot">${s.join("")}</div>`,Gh=()=>Promise.all(["500","700","800"].map(s=>document.fonts.load(`${s} 40px "Plus Jakarta Sans"`))).catch(()=>{});function Vh(s,e,{textos:t,clase:n="",S:i}){let r=new so({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.captura});r.setClearColor(kh),r.toneMapping=Xr,r.toneMappingExposure=1.1;let a=r.domElement;a.className="cine-lienzo",a.setAttribute("aria-hidden","true");let o=document.createElement("div");o.className=`cine-capa red-capa notranslate ${n}`,o.setAttribute("aria-hidden","true"),o.innerHTML=t+'<div class="cine-destello"></div><p class="cine-sub"><span></span></p>',s.append(a,o);let l=K=>o.querySelector(K),c=new ur;c.environment=Pp(r);let u=new qn(30,1,.1,80),d=new Gr("#ffe9b8",1.7);d.position.set(-4,6,8),c.add(d);let h=(K,z,ie,j)=>new qi({color:K,metalness:z,roughness:ie,...j}),f={oro:h("#E0B63C",1,.25),oscuro:h("#1c160d",.75,.38),crema:h("#F3EAD2",.05,.5),cinta:h("#14110a",.3,.45),vidrio:h("#0c0b09",.9,.08),jugo:h("#F2707E",.1,.15,{emissive:"#7a1f2c",emissiveIntensity:.7}),cafe:h("#4a2a12",.1,.3),goma:h("#2b2720",.3,.55)},g=(K,z)=>new En({map:K,transparent:!0,toneMapped:!1,...z}),_=K=>({transparent:!0,blending:Yi,depthWrite:!1,toneMapped:!1,...K}),m=Fi(128,128,K=>{let z=K.createRadialGradient(64,64,0,64,64,64);z.addColorStop(0,"rgba(255,240,200,1)"),z.addColorStop(.18,"rgba(255,205,105,.6)"),z.addColorStop(.5,"rgba(212,160,50,.14)"),z.addColorStop(1,"rgba(212,160,50,0)"),K.fillStyle=z,K.fillRect(0,0,128,128)}),p=(K="#fff")=>new Wi(new Vi(_({map:m,color:K}))),M=K=>{let z=new On(K);return z.colorSpace=fn,z.anisotropy=8,z.needsUpdate=!0,z},S=()=>{let K=new Ft;return c.add(K),K.visible=!1,K},v=new it(new pn(40,26),new En({map:Fi(256,256,K=>{let z=K.createRadialGradient(128,128,0,128,128,128);z.addColorStop(0,"rgba(150,108,30,.55)"),z.addColorStop(.45,"rgba(90,64,18,.2)"),z.addColorStop(1,"rgba(10,10,10,0)"),K.fillStyle=z,K.fillRect(0,0,256,256)}),transparent:!0,depthWrite:!1,toneMapped:!1}));v.position.set(0,-1,-11),v.renderOrder=-5,c.add(v);let E=200,T=new sn,x=Array.from({length:E*3},(K,z)=>Math.abs(Math.sin(z*91.7+3)*43758.5)%1);T.setAttribute("position",new Hn(new Float32Array(E*3),3));let b=new Or(T,new fr(_({map:m,size:.13,opacity:.45})));b.frustumCulled=!1,c.add(b);let R=(K,z,ie)=>{let j=document.createElement("div");return j.className="red-opciones",j.hidden=!0,j.setAttribute("role","group"),j.setAttribute("aria-label",K),z.forEach((ve,ye)=>{let Ge=document.createElement("button");Ge.type="button",Ge.className="red-opcion",Ge.setAttribute("aria-label",ve),Ge.addEventListener("click",()=>ie(ye)),j.append(Ge)}),s.append(j),j},C={P:!0,asp:1,U:3.75,X:3,t:0,vivo:0,W:1,H:1,x0:0,y0:0,mx:0,my:0},L=new k,V=K=>C.U*(1-2*K),D=(K,z)=>C.P?z:K,U=K=>1-Math.pow(1-zh(K,0,1),3),q=(K,z,ie,j)=>{L.copy(z).project(u);let ve=C.x0+(L.x*.5+.5)*C.W,ye=C.y0+(.5-L.y*.5)*C.H,Ge=C.H/2/C.U;K.style.transform=`translate(${(ve-ie*Ge/2).toFixed(1)}px,${(ye-j*Ge/2).toFixed(1)}px)`,K.style.width=(ie*Ge).toFixed(1)+"px",K.style.height=(j*Ge).toFixed(1)+"px"},ee=Gl.timeline({paused:!0}),X=(K,z,ie,j="power3.out")=>ee.to(i,{...K,duration:ie,ease:j},z),W={renderer:r,canvas:a,capa:o,$:l,escena:c,camara:u,M:f,met:h,plano:g,suma:_,brillo:p,texDe:M,grupoEn:S,grupo:R,V:C,en:V,L:D,alza:U,poner:q,tl:ee,a:X,texto:(K,z,ie)=>{let j=l(`[data-l="${K}"]`);ee.fromTo(j,{yPercent:125},{yPercent:0,duration:.6,ease:"expo.out",immediateRender:!0},z),ie&&ee.to(j,{yPercent:-125,duration:.32,ease:"power3.in"},ie)},flash:(K,z=.8)=>{X({destello:z},K-.16,.16,"power2.in"),X({destello:0},K,.5)},S:i,sonido:null},$=90,Z=new hr(new gi(1,22,16),h("#fff",.15,.12),$),Fe=Array.from({length:$},()=>({v:9,d:1,p:new k,q:new k,r:0})),J=new Nn,me=new yt,Ue=0;Z.frustumCulled=!1;for(let K=0;K<$;K++)Z.setColorAt(K,me.set("#fff"));c.add(Z);function Je(K,z,ie,j,ve=16,ye=1){for(let Ge=0;Ge<ve;Ge++){let We=Ue++%$,qe=Fe[We],ct=Ge/ve*Math.PI*2+Math.random()*.5,ft=(1.6+Math.random()*2.2)*ye;qe.v=0,qe.d=.8+Math.random()*.6,qe.p.set(K,z,ie),qe.q.set(Math.cos(ct)*ft,Math.sin(ct)*ft+1.6*ye,.4+Math.random()*1.4),qe.r=(.09+Math.random()*.1)*Math.sqrt(ye),Z.setColorAt(We,me.set(j[Ge%j.length]))}Z.instanceColor.needsUpdate=!0;for(let Ge=0;Ge<4;Ge++)setTimeout(()=>W.sonido.nota(480+Math.random()*380,1100+Math.random()*500,.1,.16),Ge*45)}W.explotar=Je,W.vivas=Fe;let Re="";W.encima=()=>Re;let Ve=l(".cine-sub"),Ze=l(".cine-sub span"),Oe=l(".cine-destello"),te="";return W.pintar=(K,z,ie)=>{let{vivo:j,mx:ve,my:ye}=C;C.t=K,ee.time(Math.min(K,ee.duration()),!0),u.position.set(ve*.9+Math.sin(j*.5)*.14,ye*.5+Math.sin(j*.4)*.1,14),u.lookAt(0,0,0),u.updateMatrixWorld(),v.material.opacity=i.fondo*.85;let Ge=T.attributes.position;for(let qe=0;qe<E;qe++)Ge.setXYZ(qe,(x[qe*3]-.5)*20+Math.sin(j*.3+qe)*.3,((x[qe*3+1]+j*(.012+x[qe*3+2]*.03))%1-.5)*11,-6+x[qe*3+2]*13);Ge.needsUpdate=!0,z(K),Fe.forEach((qe,ct)=>{let ft=zh(qe.v/qe.d,0,1);J.position.copy(qe.p),J.scale.setScalar(ft>=1?0:qe.r*Math.min(1,ft*9)*(ft>.86?1+(ft-.86)*6:1)),J.updateMatrix(),Z.setMatrixAt(ct,J.matrix)}),Z.instanceMatrix.needsUpdate=!0,Oe.style.opacity=i.destello.toFixed(3);let We=ie(K)||"";We!==te&&(te=We,We&&(Ze.textContent=We),Ve.classList.toggle("is-on",!!We)),W.tapado||r.render(c,u)},W.sobre=(K,z)=>[...K.children].forEach((ie,j)=>{["pointerenter","focus"].forEach(ve=>ie.addEventListener(ve,()=>{Re=z+j})),["pointerleave","blur"].forEach(ve=>ie.addEventListener(ve,()=>{Re=""}))}),W}function Wh({M:s,plano:e,brillo:t,grupoEn:n},i){let r=n(),a=new Ft;r.add(a),a.add(Ui([[s.oro,dt(2.7,1.55,1.2,-.55,1.3,0,.07)],[s.oscuro,dt(3.95,.16,1.05,.05,.47,0,.03)],[s.oro,dt(1.02,1.12,1.14,1.42,1.06,0,.16)],[s.vidrio,dt(.5,.46,1.18,1.62,1.3,0,.06)],[s.vidrio,dt(.06,.46,.92,1.92,1.3,0,.02)],[s.oscuro,dt(.14,.22,1.16,1.95,.5,0,.04)],[s.crema,dt(.07,.13,.2,1.95,.78,.4,.03)]]));let o=[-1.35,1.35].flatMap(S=>[.5,-.5].map(v=>{let E=Ui([[s.goma,Qi(new ci(.38,.38,.24,28),0,0,0,0,Math.PI/2)],[s.oro,Qi(new ci(.2,.2,.26,6),0,0,0,0,Math.PI/2)]]);return E.position.set(S,.38,v),a.add(E),E})),l=document.createElement("canvas");l.width=1024,l.height=560;let c=l.getContext("2d"),u=new Xi(l);u.colorSpace=fn,u.anisotropy=8;let d=new it(Pr(2.52,1.38,.06),e(u));d.position.set(-.55,1.3,.607),a.add(d);let h=-1;function f(S){if(S===h)return;h=S;let v=c.createLinearGradient(0,0,1024,560);v.addColorStop(0,"#1b150a"),v.addColorStop(1,"#0b0905"),c.fillStyle=v,c.fillRect(0,0,1024,560);let E=c.createRadialGradient(800,290,20,800,290,330);E.addColorStop(0,Yt[S].c),E.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=E,c.fillRect(420,0,604,560),ds(c,300,205,.52,Zn),Ct(c,800,92,ji(c,600,500),"center"),c.fillText("FYP CORP",300,430),i[S]&&(c.save(),c.translate(800,285),c.rotate(.13),rr(c,i[S],-110,-262,220,524),c.restore()),u.needsUpdate=!0}let g=t();g.scale.set(2.6,1.5,1),g.position.set(2.2,.78,.4),a.add(g);let _=new it(new pn(40,3.4).rotateX(-Math.PI/2),new En({color:"#0d0b07",toneMapped:!1}));r.add(_);let m=Array.from({length:14},()=>{let S=new it(new pn(1.1,.09).rotateX(-Math.PI/2),new En({color:Zn,toneMapped:!1}));return S.position.set(0,.01,1.25),r.add(S),S});[-1.68,1.68].forEach(S=>r.add(new it(new Ai(40,.04,.05).translate(0,.01,S),s.oro)));let p=[[-4.5,2.6,"#1d170c",.5,5],[-7,4.2,"#120f08",.22,11]].map(([S,v,E,T,x])=>{let b=new Ft,R=Array.from({length:11},(C,L)=>[L*2,L===10?0:(L%2?v:v*.35)*(.7+.3*Math.abs(Math.sin(L*x)))]);return R[10][1]=R[0][1],[-20,0,20].forEach(C=>{let L=new ws;L.moveTo(C,-1),R.forEach(([D,U])=>L.lineTo(C+D,U)),L.lineTo(C+20,-1),b.add(new it(new Hr(L),new En({color:E,toneMapped:!1})));let V=new sn().setFromPoints(R.map(([D,U])=>new k(C+D,U,.01)));b.add(new Jo(V,new qa({color:So,transparent:!0,opacity:.75,toneMapped:!1})))}),b.position.z=S,r.add(b),{g:b,vel:T}});return{viaje:r,camion:a,rotularCamion:f,avanzarViaje:(S,v,E,T,x,b)=>{a.position.set(hs.lerp(-11,x,E)+T*10,Math.abs(Math.sin(v*3))*.02*b,0),a.rotation.z=Math.sin(S*9)*.004+(1-E)*.03,o.forEach(R=>{R.rotation.z=-(v+E*11+T*10)/.38}),m.forEach((R,C)=>{R.position.x=((C*2.4-v)%33.6+33.6)%33.6-16.8}),p.forEach(({g:R,vel:C})=>{R.position.x=-10-v*C%20})}}}function Xh(s,e,t,{duracion:n,voz:i,frases:r,guion:a,preguntas:o,eleccion:l,vestir:c,dibujar:u,subtitulo:d}){let{V:h,canvas:f,capa:g,camara:_,renderer:m,escena:p,vivas:M,explotar:S}=t,v=t.sonido=w3(e.base||"assets/",e.v||"",i,r),E={},T=Object.values(o).map(te=>te.g),x=0,b=0,R=Math.min(window.devicePixelRatio||1,2),C=0,L=0,V=!1,D=!1,U=0,q=0,ee=-1,X=null,re=0,N=0,W=0,$=null;t.activo=()=>V;let Z=te=>{t.pintar(te,u,d),e.alAvanzar&&e.alAvanzar(te)},Fe=()=>T.forEach(te=>{te.hidden=!0});function J(te,K,z){let ie=o[te];if(E[te]||h.t<ie.abre-.01||h.t>ie.t+.01)return;E[te]=!0,l[te]=K,b=0,ie.g.hidden=!0,z&&(v.nota(660,990,.16,.35),D&&v.callar());let j=ie.brota(K);j&&S(j.x,j.y,1.6,j.colores,j.n||18,j.f||1),c(te,z),U=Math.max(U,ie.t+.02),e.alElegir&&e.alElegir(te,K,z),V||Z(U)}s.addEventListener("pointermove",te=>{let K=s.getBoundingClientRect();(te.pointerType==="mouse"||$)&&(N=zh((te.clientX-K.left)/K.width*2-1,-1,1),W=zh(1-(te.clientY-K.top)/K.height*2,-1,1))}),s.addEventListener("pointerleave",()=>{N=W=0}),s.addEventListener("pointerdown",te=>{$=[te.clientX,te.clientY]}),s.addEventListener("pointercancel",()=>{$=null,N=W=0});let me=0;s.addEventListener("pointerup",te=>{if($&&Math.hypot(te.clientX-$[0],te.clientY-$[1])<9&&V&&!te.target.closest("button, a, .red-opcion")){let K=f.getBoundingClientRect();te.clientX>K.left&&te.clientX<K.right&&te.clientY>K.top&&te.clientY<K.bottom&&S(((te.clientX-K.left)/K.width*2-1)*h.X*.86,(1-(te.clientY-K.top)/K.height*2)*h.U*.86,2,Yt[me++%4].p,9,.6)}$=null,te.pointerType!=="mouse"&&(N=W=0)});function Ue(){let te=s.clientWidth,K=s.clientHeight;if(!te||!K)return;let z=t.cuadro?t.cuadro(te,K):{x:0,y:0,w:te,h:K};Object.assign(h,{W:z.w,H:z.h,x0:z.x,y0:z.y});let ie=h.asp=h.W/h.H;h.P=z.P??ie<1.05,g.classList.toggle("is-vertical",h.P),h.U=z.U||Math.max(3.75,(h.P?4.6:12.4)/2/ie),h.X=h.U*ie,_.fov=2*Math.atan(h.U/14)*180/Math.PI,_.aspect=ie,_.updateProjectionMatrix(),m.setPixelRatio(e.dpr||R),m.setSize(h.W,h.H,!1),Z(h.t)}let Je=()=>{for(let te in o)E[te]=!1;b=0,M.forEach(te=>{te.v=9}),Fe()};function Re(te){h.vivo+=te,h.mx+=(N-h.mx)*(1-Math.exp(-te*5)),h.my+=(W-h.my)*(1-Math.exp(-te*5));for(let z of M)z.v<z.d&&(z.v+=te,z.q.y-=5.5*te,z.p.addScaledVector(z.q,te));let K=U+te;for(let z in o){let ie=o[z];E[z]||(ie.g.hidden=K<ie.abre||K>ie.t+.5,U<=ie.t&&K>=ie.t&&(K=ie.t,b+=te,b>(D?12:4.5)&&(U=ie.t,J(z,ie.auto(x++)),K=U)))}if(U=K,D){let z=a.findLastIndex(([ie])=>U>=ie);if(z>ee){ee=z;let[ie,j]=a[z],ve=U-ie;v.hablar(typeof j=="function"?j():j,ve>.4?ve:0)}}}function Ve(te){if(!V)return;let K=te-L,z=Math.min(D?.25:.1,K/1e3);if(L=te,K>30&&K<100?++q>40&&R>1&&(R=Math.max(1,R*.75),q=0,Ue()):q=Math.max(0,q-1),Re(z),Z(U),U>=n){V=!1,t.alPausar?.(),D&&v.bajar(),X&&X(D);return}C=requestAnimationFrame(Ve)}let Ze={get tiempo(){return h.t},duracion:n,get activo(){return V},get conVoz(){return D},set alTerminar(te){X=te},medir:Ue,eleccion:l,responder:J,irA(te){v.callar(),U=te,b=0;for(let K in o)te<=o[K].t&&(E[K]=!1);Fe(),ee=a.findLastIndex(([K])=>te>K+.5),Z(te)},avanzar(te,K=Math.ceil(te*60)){for(let z=0;z<K;z++)Re(te/K);Z(U)},async reproducir({voz:te=!1,desde:K}={}){let z=++re;(K!==void 0||U>=n)&&(U=K||0,Je()),c();let ie=te!==D;if(D=te,te){if(await Promise.race([v.preparar().catch(()=>{}),new Promise(j=>setTimeout(j,8e3))]),z!==re)return;(ie||K!==void 0)&&(v.callar(),v.musica(!0),ee=a.findLastIndex(([j])=>U>j+.5))}else v.callar(),v.musica(!1);cancelAnimationFrame(C),V=!0,L=performance.now(),C=requestAnimationFrame(Ve)},pausar(){re++,V=!1,t.alPausar?.(),cancelAnimationFrame(C),D&&v.pausar()},destruir(){Ze.pausar(),Oe.disconnect(),m.dispose(),m.forceContextLoss(),[f,g,...T,...t.capas||[]].forEach(te=>te.remove())}},Oe=new ResizeObserver(Ue);return Oe.observe(s),c(),Ue(),m.compileAsync(p,_).catch(()=>{}).then(()=>Ze)}var Ip=37,I1=[[.1,4.26],[4.66,4.35],[9.31,2.05],[11.66,3.76],[15.71,3.52],[19.54,3.22],[23.06,3.83],[27.18,3.07],[30.55,3.01],[33.86,1.68],[35.84,3.98],[40.12,3.31],[43.73,3.01],[47.03,2.65]],L1=3,D1=[[.8,0],[5.5,1],[10.2,2],[13.2,null],[17.8,9],[20.9,10],[25.4,11],[29.2,12],[33.1,13]],N1=[[.8,2.05,"\xBFTienes un negocio?"],[2.1,5.1,"S\xFAmate a la red de distribuci\xF3n de FYP CORP"],[5.5,8.1,"Traemos marcas internacionales en tendencia"],[8.15,9.9,"100% originales"],[10.2,12.9,"Cu\xE9ntanos, \xBFqu\xE9 negocio tienes?"],[13.2,17.1,null],[17.8,20.3,"Ahora elige tu sabor"],[20.9,22.75,"Tu pedido sale de Huancayo"],[22.8,24.95,"y llega a tu local, en todo el Per\xFA"],[25.4,27.15,"Accedes a precios de distribuidor"],[27.2,28.8,"y material publicitario"],[29.2,30.6,"D\xE9janos tus datos"],[30.65,32.3,"y un asesor te escribe por WhatsApp"],[33.1,35.9,"Registra tu negocio hoy, sin costo"]],ql={negocio:{abre:11.3,t:12.6},sabor:{abre:18.7,t:20.1}},ks=[0,5.3,10,13.15,17.4,20.65,25.1,28.9,32.7,99],[,,F1,,,,qh,U1]=ks,O1={escenas:{paises:[ks[1]-.5,F1+.1,"fondo"],clientes:[qh-.5,U1+.1,"fondo"]},camara:{paises:[[5,.56,.45,1],[9.8,.58,.47,1.1]],clientes:[[25,.49,.5,1],[29,.49,.5,1.05]]}},Lp={red:"Red de distribuci\xF3n",inicio:["\xBFTienes un negocio?","S\xFAmate a nuestra red"],marcas:["Marcas internacionales","Tendencia"],sellos:["100% originales"],pregunta:["Toca una opci\xF3n","\xBFQu\xE9 negocio tienes?","Elige tu sabor"],negocio:["Tu negocio","Algo nuevo para tus clientes","Punto de venta oficial"],envio:["Tu pedido","Sale de Huancayo","Llega a tu local","A todo el Per\xFA"],recibes:["Lo que recibes","Precios de distribuidor","Material publicitario","Boleta o factura"],datos:["D\xE9janos tus datos","Un asesor te escribe"],cierre:["Registra tu negocio","Hoy y sin costo"]},A3={cajas:"bodega",carrito:"minimarket",taza:"cafeteria",copa:"copa",bolsa:"bolsa",mas:"mas"},P1=s=>s.reduce((e,t,n)=>(n%2?e[e.length-1].push(t):e.push([t]),e),[]),B1=(s,e)=>({cortes:ks,nace:.25,muere:99,cotiza:!1,escenario:()=>[[[pi("cabecera",.3,"cv-cabecera",Os.tienda+`<b>FYP CORP</b><span class="cv-pais">${ut("red",.3)}</span>`)],[un("inicio",.85,ut("inicio.0",.85,"cv-h"))],[un("sumate",2.1,ut("inicio.1",2.1,"cv-h2 cv-oro"))]],[[un("marcas",5.5,ut("marcas.0",5.6,"cv-h"))],[$t("tendencia",7.1,"tendencia","marcas.1"),pi("original",8.15,"cv-celda cv-cien",Dh("100",8.15,.8,"","%")+`<span class="cv-pila">${ut("original",8.6)}</span>`)]],[[un("negocio",10.1,ut("pregunta.0",10.1,"cv-ceja"),ut("pregunta.1",10.1,"cv-h"))],...P1(s.map((t,n)=>$t("n"+n,10.45+(n>>1)*.16,A3[t.adorno]||"mas",`negocios.${n}`)))],[[un("tuyo",13.2,ut("negocio.0",13.2,"cv-h"),ut("negocio.1",13.9,"cv-h2 cv-oro"))],[$t("oficial",15.4,"tienda","negocio.2")]],[[un("sabor",17.75,ut("pregunta.0",17.75,"cv-ceja"),ut("pregunta.2",17.75,"cv-h"))],...P1(e.map((t,n)=>pi("s"+n,18+(n>>1)*.16,"cv-celda",`<i class="cv-perla"></i><span class="cv-pila">${ut(`sabores.${n}`,18,"cv-fuerte")}</span>`)))],[[un("envio",20.9,ut("envio.0",20.9,"cv-ceja"),ut("envio.1",21.3,"cv-h"))],[$t("local",22.85,"pin","envio.2"),$t("peru",24,"cobertura","envio.3")]],[[un("recibes",qh+.2,ut("recibes.0",qh+.2,"cv-h"))],[$t("precios",26.1,"precios","recibes.1"),$t("material",27.3,"material","recibes.2")],[pi("recibo",28,"cv-celda",Os.recibo+`<span class="cv-pila">${ut("recibes.3",28,"cv-fuerte")}</span>`+Wl(28.2))]],[[un("datos",29.2,ut("datos.0",29.2,"cv-h"))],[$t("asesor",30.7,"whatsapp","datos.1")]],[[un("cierre",33.1,ut("cierre.0",33.1,"cv-h"),ut("cierre.1",34.5,"cv-h2 cv-oro"))]]],pasos:[{t:ks[1],de:[0,"sumate"],film:"paises"},{t:F1+.1,de:[1,"original"],a:"letrero"},{t:ks[3],de:[2,"n0"],a:"letrero"},{t:ks[4],de:[3,"oficial"],a:"centro"},{t:ks[5],de:[4,"s0"],a:"centro"},{t:qh,de:[5,"peru"],film:"clientes"},{t:U1+.1,de:[6,"recibo"],a:"centro"},{t:ks[8],de:[7,"asesor"],a:"centro"}]}),Dp={negocio:[2,2,"n"],sabor:[4,4,"s"]};var{lerp:ps,clamp:ua,smoothstep:R3}=hs;var[,la,Np,Fp,Yh,Yl,Up,$h,bo]=ks,Ir=(s,e,t)=>ua((s-e)/t,0,1),Op=s=>1-(1-s)**4,ca=s=>s*s*(3-2*s);async function z1(s,e={}){let t=e.base||"assets/",n=e.negocios,[i]=await Promise.all([Promise.all(Yt.map(Y=>Xl(`${t}img/lata-${Y.id}.webp`))),Gh()]),r={fondo:0,a:0,luz:0,abre:0,avance:0,llena:0,toca:0,chat:0,i:0,trazo:0,letras:0,destello:0},a=Vh(s,e,{textos:"",S:r}),{escena:o,canvas:l,capa:c,M:u,met:d,plano:h,brillo:f,texDe:g,grupoEn:_,grupo:m,V:p,poner:M,a:S,tl:v,camara:E}=a,T=i.map(Y=>Y&&g(Y)),x=Nh(t,B1(n,Yt)),b=Lh(e.contenido,O1);c.prepend(x.raiz);let R=document.createElement("div");R.className="cine-marco",R.setAttribute("aria-hidden","true"),R.style.opacity=1,b.fondo.classList.add("cine-media-frente"),l.after(b.fondo,R),a.capas=[b.fondo,R],a.alPausar=b.pausar,s.style.background=kh;let C=c.querySelector(".cine-sub");C.classList.add("bajo-toma"),Yt.forEach((Y,se)=>{x.elemento([4,"s"+se]).querySelector(".cv-perla").style.backgroundColor=Y.c});let L=Us(1,1);a.cuadro=(Y,se)=>{L=Us(Y,se,parseFloat(getComputedStyle(x.raiz).paddingTop)||0,1.25);let{P:fe,toma:Xe}=L;return c.classList.toggle("is-vertical",fe),b.fondo.classList.toggle("is-vertical-medios",fe),R.classList.toggle("is-vertical",fe),Object.assign(l.style,{inset:`${Xe.y}px auto auto ${Xe.x}px`,borderRadius:`${L.radio}px`}),l.style.setProperty("width",`${Xe.w}px`,"important"),l.style.setProperty("height",`${Xe.h}px`,"important"),R.style.setProperty("--toma",`${Xe.x}px`),Object.assign(R.style,fe?{left:`${Xe.x}px`,top:`${Xe.y}px`,width:`${Xe.w}px`,height:`${Xe.h}px`,borderRadius:`${L.radio}px`}:{left:"",top:"",width:"",height:"",borderRadius:""}),C.style.setProperty("--sub",`${L.sub||0}px`),b.medir(Y,se,L),x.medir(Y,se,L),{...Xe,P:fe,U:3.75}};let V=m("\xBFQu\xE9 negocio tienes?",n.map(Y=>Y.nombre),Y=>rt.responder("negocio",Y,!0)),D=m("Elige tu sabor",Yt.map(Y=>Y.n),Y=>rt.responder("sabor",Y,!0)),U=Yt.map((Y,se)=>{let fe=document.createElement("span");return fe.className="red-opcion",fe.setAttribute("aria-hidden","true"),fe.addEventListener("click",()=>rt.responder("sabor",se,!0)),D.append(fe),fe}),q={negocio:-1,sabor:-1},ee=(Y,se,fe)=>{["pointerenter","focus"].forEach(Xe=>se.addEventListener(Xe,()=>{q[Y]=fe})),["pointerleave","blur"].forEach(Xe=>se.addEventListener(Xe,()=>{q[Y]=-1}))};[...V.children].forEach((Y,se)=>ee("negocio",Y,se)),[...D.children].forEach((Y,se)=>ee("sabor",Y,se%Yt.length));let X=(Y,se)=>{let fe=x.centro(se);Y.style.transform=`translate(${(fe.x-fe.w/2).toFixed(1)}px,${(fe.y-fe.h/2).toFixed(1)}px)`,Y.style.width=`${fe.w.toFixed(1)}px`,Y.style.height=`${fe.h.toFixed(1)}px`},re=(Y,se,fe,Xe,bt)=>Xe>ql[Y].t?Pe[Y]:q[Y]>=0?q[Y]:Xe<fe?-1:Math.floor(bt/1.3)%se,N=(Y,se,fe,Xe)=>{for(let bt=0;bt<fe;bt++)x.elemento([Y,se+bt]).classList.toggle("es-turno",bt===Xe)},W=_(),$=4.4,Z=3.1,Fe=Fi(1024,720,(Y,se,fe)=>{let Xe=Y.createLinearGradient(0,0,0,fe);Xe.addColorStop(0,"#FFE7AE"),Xe.addColorStop(.5,"#E9B24E"),Xe.addColorStop(1,"#8A5A17"),Y.fillStyle=Xe,Y.fillRect(0,0,se,fe),[.36,.72].forEach((on,en)=>{for(let Mt=0;Mt<9;Mt++){let Zt=i[(Mt+en*2)%4];Zt&&rr(Y,Zt,18+Mt*76,fe*on-196,66,194)}Y.fillStyle="#5b3a10",Y.fillRect(0,fe*on,712,13),Y.fillStyle="rgba(255,240,200,.75)",Y.fillRect(0,fe*on,712,3)});let bt=Y.createRadialGradient(350,0,20,350,0,620);bt.addColorStop(0,"rgba(255,250,225,.75)"),bt.addColorStop(1,"rgba(255,240,200,0)"),Y.fillStyle=bt,Y.fillRect(0,0,se,fe)}),J=new En({map:Fe,toneMapped:!1});W.add(Ui([[u.oscuro,dt(.3,Z,.5,-$/2+.15,Z/2,0,.04)],[u.oscuro,dt(.3,Z,.5,$/2-.15,Z/2,0,.04)],[u.oscuro,dt(.22,1.95,.5,.86,.97,0,.03)],[u.oscuro,dt($,1.2,.5,0,Z-.6,0,.05)],[u.oscuro,dt(2.85,.56,.56,-.62,.28,.02,.03)],[u.oro,dt(2.95,.07,.66,-.62,.58,.06,.02)],...[-1.45,-.62,.21].map(Y=>[u.oro,dt(.68,.3,.02,Y,.27,.305,.008)]),...[-1.45,-.62,.21].map(Y=>[u.oscuro,dt(.62,.24,.03,Y,.27,.306,.008)]),[u.oro,dt($+.16,.09,.66,0,Z+.03,0,.03)],[u.oro,dt($+.3,.08,.95,0,-.04,.1,.02)],[u.oro,dt(.05,1.3,.05,-2,1.25,.24,.01)],[u.oro,dt(.05,1.3,.05,.74,1.25,.24,.01)],[u.oro,dt(.045,1.9,.05,.99,.95,.24,.01)],[u.oro,dt(.045,1.9,.05,1.86,.95,.24,.01)],[u.oro,dt(.05,.34,.07,1.12,.95,.27,.02)]]));let me=new it(new pn(4.1,2.05),J);me.position.set(0,.98,-.2),W.add(me);let Ue=new Ft;Ue.add(Ui(Array.from({length:15},(Y,se)=>[se%5===4?u.oro:u.oscuro,dt(3.95,.125,.07,0,-.07-se*.131,0,.03)]))),Ue.position.set(0,1.97,.17),W.add(Ue);let Je=[],Re=11,Ve=($+.3)/Re;for(let Y=0;Y<Re;Y++){let se=-($+.3)/2+Ve*(Y+.5),fe=Y%2?u.crema:u.oro;Je.push([fe,Qi(dt(Ve*.985,.045,.95,0,0,0,.015),se,2.02,.66,0,.5)],[fe,Qi(new ci(Ve*.49,Ve*.49,.045,18,1,!1,-Math.PI/2,Math.PI),se,1.79,1.08,0,Math.PI/2)])}W.add(Ui(Je));let Ze=document.createElement("canvas");Ze.width=1024,Ze.height=190;let Oe=Ze.getContext("2d"),te=new Xi(Ze);te.colorSpace=fn,te.anisotropy=8;let K=new it(Pr(3.7,.686,.12),h(te));K.position.set(0,2.68,.53),W.add(new it(oa(3.8,.78,.15,.06,.02).translate(0,2.68,.285),u.oro),K);let z="";function ie(Y){Y!==z&&(z=Y,Oe.fillStyle="#0d0a05",Oe.fillRect(0,0,1024,190),Ct(Oe,800,104,ji(Oe,1024,190),"center"),Oe.shadowColor="rgba(255,200,90,.8)",Oe.shadowBlur=22,Oe.fillText(Y,512,100,940),Oe.shadowBlur=0,te.needsUpdate=!0)}let j=new Ft,ve=n.map(Y=>{let se=Ui(Hh[Y.adorno==="mas"?"cajas":Y.adorno](u));return se.visible=!1,j.add(se),se});j.position.set(0,Z+.07,0),W.add(j);let ye=f();ye.scale.set(8,6,1),ye.position.set(0,1.2,-.7),W.add(ye);let Ge=_(),We=Yt.map((Y,se)=>{let fe=new Ft,Xe=i[se],bt=2.6,on=Xe?bt*Xe.width/Xe.height:1,en=new it(new pn(on,bt),h(T[se],{alphaTest:.02})),Mt=f(Y.c),Zt=new it(new ci(.62,.66,.12,48),u.oro);return en.position.y=bt/2+.08,en.renderOrder=3,Mt.scale.set(3.2,4.2,1),Mt.position.set(0,1.3,-.3),fe.add(Mt,Zt,en),Ge.add(fe),{o:fe,lata:en,luz:Mt,pie:Zt,enc:0}}),{viaje:qe,rotularCamion:ct,avanzarViaje:ft}=Wh(a,i),G=_();G.add(new it(oa(2.3,4.7,.36,.2,.05),u.oro),new it(oa(2.24,4.64,.33,.02,.03).translate(0,0,.065),u.oscuro));let Tt=document.createElement("canvas");Tt.width=640,Tt.height=1340;let Be=Tt.getContext("2d"),vt=new Xi(Tt);vt.colorSpace=fn,vt.anisotropy=8;let Ee=new it(Pr(2.14,4.5,.28),h(vt));Ee.position.z=.1,G.add(Ee);let Vt="";function ot(Y,se,fe){let Xe=n[Pe.negocio],bt=ce()||Xe.titulo,on=[Y.toFixed(2),se.toFixed(2),fe.toFixed(2),bt].join("|");if(on===Vt)return;Vt=on;let en=Be.createLinearGradient(0,0,0,1340);if(en.addColorStop(0,"#2a2010"),en.addColorStop(.4,"#141009"),en.addColorStop(1,kh),Be.fillStyle=en,Be.fillRect(0,0,640,1340),Be.fillStyle="#000",ii(Be,230,26,180,46,23),Be.fill(),ds(Be,92,150,.16,Zn),Ct(Be,800,38,fs),Be.fillText("FYP CORP",150,152),Ct(Be,800,50,Zn),Be.fillText("Registro de negocios",40,270,560),[["Negocio",bt],["Rubro",Xe.nombre],["WhatsApp","9\u2022\u2022 \u2022\u2022\u2022 \u2022\u2022\u2022"]].forEach(([Mt,Zt],Wn)=>{let hn=330+Wn*165,An=ua(Y*3-Wn,0,1);Ct(Be,700,28,"#CDBE93"),Be.fillText(Mt,44,hn+14),ii(Be,40,hn+40,560,92,26),Be.fillStyle="rgba(250,246,236,.08)",Be.fill(),Be.lineWidth=An>0&&An<1?5:3,Be.strokeStyle=An>0?So:"rgba(212,175,55,.4)",Be.stroke(),Ct(Be,700,38,fs),Be.fillText(Zt.slice(0,Math.round(Zt.length*An)),70,hn+88,500)}),ii(Be,40,860,560,112,56),Be.fillStyle=se>.5?"#FFF1C4":ji(Be,640,970),Be.fill(),Ct(Be,800,38,"#1A1A1A","center"),Be.fillText("REGISTRAR",320,918),fe>0){Be.globalAlpha=ua(fe*1.6,0,1);let Mt=1030+(1-fe)*70;Be.fillStyle=fs,ii(Be,40,Mt,560,210,36),Be.fill(),Be.fillStyle="#25A35A",Be.beginPath(),Be.arc(110,Mt+72,36,0,7),Be.fill(),Be.strokeStyle="#fff",Be.lineWidth=8,Be.lineCap=Be.lineJoin="round",Be.beginPath(),Be.moveTo(94,Mt+73),Be.lineTo(106,Mt+85),Be.lineTo(128,Mt+59),Be.stroke(),Ct(Be,800,36,"#1A1A1A"),Be.fillText("Asesor de FYP CORP",166,Mt+74,410),Ct(Be,500,34,"#3c3420"),Be.fillText("\xA1Hola! Te ayudo a empezar",70,Mt+152,500),Be.globalAlpha=1}vt.needsUpdate=!0}let Ke=_(),P=d("#E8BF48",1,.24,{emissive:"#6b4a0c",emissiveIntensity:.35}),w=new Ft,ne=Oh.map(Y=>{let se=new As(Rp(Y),Y.d?300:160,.07,8,!1),fe=new it(se,P);return fe.userData.n=se.index.count,w.add(fe),fe}),Me=Cp("FYP CORP");Me.computeBoundingBox();let de=Me.boundingBox.max.x,De=new it(Me,P);Ke.add(w,De);let Pe={negocio:0,sabor:0},ce=()=>e.nombre?e.nombre():"",le="";function Ie(){let Y=n[Pe.negocio],se=ce()||Y.titulo,fe=[Pe.negocio,Pe.sabor,se].join("|");if(fe!==le){le=fe,x.ponerTextos({...Lp,negocio:[se,Y.corta,Lp.negocio[2]],negocios:n.map(Xe=>Xe.nombre),sabores:Yt.map(Xe=>Xe.n)},"es",[]);for(let Xe in Dp){let[bt,on,en]=Dp[Xe];x.cambiarPaso(bt,[on,en+Pe[Xe]])}s.clientWidth&&x.medir(s.clientWidth,s.clientHeight,L),ct(Pe.sabor)}}S({fondo:1},.1,1.4),S({a:1},.1,2.2,"power3.out"),S({luz:1},1.5,.7,"sine.inOut"),S({abre:1},2.1,1.5,"power2.inOut"),S({avance:1},Yl,4.5,"sine.inOut"),S({llena:1},29.4,1.1,"none"),S({toca:1},30.55,.1,"none"),S({toca:0},30.75,.2,"none"),S({chat:1},30.8,.55,"power3.out"),S({i:1},bo,1.3,"expo.out"),S({trazo:1},bo,1,"power2.inOut"),S({letras:1},bo+.2,.9,"expo.out"),v.to({},{duration:.01},Ip);let Ye=new k,O={paises:0,clientes:0},ae=(Y,se,fe)=>(Ye.set(Y,se,fe).project(E),{x:p.x0+(Ye.x*.5+.5)*p.W,y:p.y0+(.5-Ye.y*.5)*p.H}),xe=[Yh,Yl,bo],Ce=[[la,Np,"paises"],[Up,$h,"clientes"]],ze=Y=>Math.min(...xe.map(se=>ca(ua(Math.abs(Y-se)/.3,0,1))),...Ce.map(([se,fe,Xe])=>O[Xe]?1-ca(Ir(Y,se-.1,.35))*(1-ca(Ir(Y,fe-.25,.3))):1)),Le=-1,st=0;function ge(Y){let{vivo:se,mx:fe,U:Xe,X:bt}=p,on=L.P?0:Xe*.1,en=bt*2,Mt=Xe*(L.P?2:1.76),Zt=(kt,Qe)=>Y>=kt&&Y<Qe,Wn=Zt(la,Np)&&!O.paises||Zt(Up,$h)&&!O.clientes,hn=Zt(Np-.3,Fp),An=Zt(Fp,Yh);if(W.visible=Y<la+.3||hn||An||Wn,W.visible){let kt=hn?re("negocio",n.length,10.6,Y,se):An?Pe.negocio:-1;kt!==Le&&(Le=kt,st=se);let Qe=kt>=0?1:0,Lt=ca(ua((se-st)/.45,0,1)),ln=An?ca(Ir(Y,Fp+1.3,2.6)):0,tn=Math.min(en*.9/4.75,Mt*.9/(Qe||hn?4.6:3.7))*(Y<la+.3?ps(.92,1.04,r.a):1+ln*.22);W.scale.setScalar(tn),W.position.set(ln*tn*.35,on-tn*ps(Qe||hn?2.2:1.6,1.75,ln),0),W.rotation.set(.05,ps(-.34,-.18,Y<la+.3?r.a:1)+fe*.12+Math.sin(se*.5)*.02,0);let Jt=Y<la+.3?r.luz:1;J.color.setScalar(.04+Jt*.96),ye.material.opacity=Jt*.5,Ue.scale.y=Y<la+.3?ps(1,.07,r.abre):.07,ie(kt<0?"TU NEGOCIO":(An&&ce()||n[kt].titulo).toUpperCase()),K.material.color.setScalar((.18+Jt*.82)*(kt<0?1:ps(.35,1,Lt))),ve.forEach((Un,Xn)=>{Un.visible=Xn===kt}),j.scale.setScalar(1.35*ps(.9,1,Lt)),j.rotation.y=Math.sin(se*.8)*.3}if(Ge.visible=Zt(Yh,Yl),Ge.visible){let kt=Op(Ir(Y,Yh,.9)),Qe=ca(Ir(Y,ql.sabor.t,.5)),Lt=Math.min(en*.94/4,Mt*.4),ln=Math.min(Lt/1.42,Mt*.84/2.8),tn=re("sabor",Yt.length,18.6,Y,se);Ge.scale.setScalar(ln),Ge.position.set(0,on-1.38*ln-(1-kt)*.8,0),We.forEach((Jt,Un)=>{let Xn=Pe.sabor===Un&&Qe>0,F=(Un-1.5)*Lt/ln;Jt.enc=ps(Jt.enc,tn===Un?1:0,.12),Jt.o.position.set(Xn?ps(F,0,Qe):F,Xn||!Qe?0:-Qe*4,Jt.enc*.35+(Xn?Qe*.8:0)),Jt.lata.position.y=1.38+Jt.enc*.07,Jt.lata.rotation.y=Math.sin(se*.9+Un)*.08,Jt.luz.material.opacity=.28+Jt.enc*.45,D.hidden||(Jt.o.updateWorldMatrix(!0,!1),M(U[Un],Ye.set(0,1.35,0).applyMatrix4(Jt.o.matrixWorld),Lt*.96,3*ln))})}if(qe.visible=Zt(Yl,Up+.3),qe.visible){let kt=Math.min(en*.6/4,Mt*.34);qe.scale.setScalar(kt),qe.position.set(0,on-Mt*.27,0),qe.rotation.set(.13,-.24+fe*.1,0),ft(se,r.avance*24,Op(Ir(Y,Yl,1.5)),0,.1,1-R3(r.avance,.8,1))}if(G.visible=Zt($h-.3,bo),G.visible){let kt=Math.min(en*.6/2.3,Mt*1.75/4.7),Qe=Mt/kt,Lt=Math.max(0,(4.7*1.04-Qe)/2),ln=ca(Ir(Y,30.35,.9)),tn=Op(Ir(Y,$h-.2,1));G.scale.setScalar(kt),G.position.set(0,on+kt*(ps(-ua(.5,0,Lt),Lt,ln)-(1-tn)*.5),0),G.rotation.set(0,ps(-.3,-.1,tn)+fe*.12,0),ot(r.llena,r.toca,r.chat)}if(Ke.visible=Y>=bo,Ke.visible){let Lt=2.84+de*1.25;Ke.scale.setScalar(en*.84/Lt*ps(1.12,1,r.i)),Ke.position.set(0,on,0),Ke.rotation.set(0,(1-r.i)*-.3+fe*.2+Math.sin(se*.6)*.04,0),w.scale.setScalar(.52),De.scale.setScalar(1.25),w.position.set(-Lt/2+2.25*.52,0,0),De.position.set(-Lt/2+4.5*.52+.5,-(1-r.letras)*.4,0),De.visible=r.letras>.02,ne.forEach((ln,tn)=>ln.geometry.setDrawRange(0,Math.floor(ln.userData.n*ua(r.trazo*1.5-tn*.1,0,1)/48)*48))}W.visible&&W.updateWorldMatrix(!0,!1);let Oi=Ye.set(0,2.68,.53).applyMatrix4(W.matrixWorld).clone(),Bi=x.pintar(Y,{letrero:ae(...Oi),centro:ae(0,on,0)});Object.assign(O,b.pintar(Y,a.activo?.()||!1,Bi.ventana));let ke=ze(Y);l.style.opacity=ke.toFixed(3),a.tapado=ke===0,hn&&N(2,"n",n.length,re("negocio",n.length,10.6,Y,se)),Ge.visible&&N(4,"s",Yt.length,re("sabor",Yt.length,18.6,Y,se)),V.hidden||n.forEach((kt,Qe)=>X(V.children[Qe],[2,"n"+Qe])),D.hidden||Yt.forEach((kt,Qe)=>X(D.children[Qe],[4,"s"+Qe]))}let rt=await Xh(s,e,a,{duracion:Ip,voz:"red-voz",frases:I1,guion:D1.map(([Y,se])=>[Y,se===null?()=>L1+Pe.negocio:se]),eleccion:Pe,vestir:Ie,dibujar:ge,subtitulo:Y=>{let se=N1.find(([fe,Xe])=>Y>=fe&&Y<Xe);return se&&(se[2]||n[Pe.negocio].frase)},preguntas:{negocio:{...ql.negocio,g:V,auto:Y=>(Y>>1)%n.length,brota:()=>null},sabor:{...ql.sabor,g:D,auto:Y=>(Y>>1)%4,brota:Y=>{let se=We[Y].o.getWorldPosition(new k);return{x:se.x,y:se.y+1.5,colores:Yt[Y].p,n:10,f:.7}}}}});return rt}var{lerp:si,clamp:Eo,smoothstep:k1}=hs,H1=50,V1=[6.05,17.75,37.55],G1=[[.1,2.37],[2.77,2.88],[5.95,.85],[7.1,1.49],[8.89,.59],[9.79,4.03],[14.12,1.65],[16.06,3.18],[19.55,1.13],[20.97,2.18],[23.45,.9],[24.65,2.61],[27.56,.64],[28.5,1.46],[30.25,.76],[31.31,3.35],[34.96,1.28],[36.54,2.36],[39.2,1.22],[40.72,2.35],[43.37,.64],[44.32,2.36],[46.98,1.12],[48.4,2.79]],C3=[[[0,"Hola, quiero hacer un pedido"],[.68,"\xBFC\xF3mo hago?"]],[[0,"\xA1Es muy f\xE1cil! Son solo 3 pasos"]],[[0,"\xBFCu\xE1l es el primero?"]],[[0,"Elige tu sabor favorito"]],[[0,"\xA1Este!"]],[[0,"\xBFCu\xE1ntas quieres?"],[.3,"Por unidad, por caja o en pack distribuidor"]],[[0,"Listo, ya est\xE1 en mi carrito"]],[[0,"Ahora escr\xEDbenos por WhatsApp"],[.52,"y dinos a d\xF3nde lo enviamos"]],[[0,"\xBFY si estoy cerca?"]],[[0,"La entrega es local, hasta tu puerta"]],[[0,"\xBFY a provincias?"]],[[0,"Te lo enviamos por agencia"],[.55,"con tu clave de recojo"]],[[0,"\xBFC\xF3mo pago?"]],[[0,"Elige c\xF3mo quieres pagar"]],[[0,"\xA1Perfecto!"]],[[0,"Pagas, nos env\xEDas la captura"],[.56,"y confirmamos tu pedido"]],[[0,"\xBFPuedo pagar al recibir?"]],[[0,"Claro, pagas cuando lo recibes en tu puerta"]],[[0,"\xBFMe dan comprobante?"]],[[0,"S\xED, boleta o factura electr\xF3nica"]],[[0,"\xA1Genial!"]],[[0,"Preparamos tu pedido y sale en camino"]],[[0,"\xA1Ya lleg\xF3 mi pedido!"]],[[0,"Ahora te toca a ti"],[.4,"Haz tu pedido por WhatsApp"]]],ha={sabor:{abre:7.2,t:9},cantidad:{abre:11.3,t:14.4},destino:{abre:20.4,t:21.5},pago:{abre:27.2,t:28.6}},da=[{n:"Por unidad",d:"Las latas que quieras",chat:"unas latas"},{n:"Por caja",d:"24 latas",chat:"1 caja"},{n:"Pack distribuidor",d:"4 cajas para tu negocio",chat:"1 pack distribuidor"}],fa=[{n:"El Tambo",d:"Hasta tu puerta",chat:"Estoy en El Tambo",r:"Entrega local, hasta tu puerta"},{n:"Huancayo",d:"Hasta tu puerta",chat:"Estoy en Huancayo",r:"Entrega local, hasta tu puerta"},{n:"Provincia",d:"Por agencia",chat:"Estoy en provincia",r:"Va por Shalom o Marvisur, con tu clave de recojo"}],$l=[{n:"Yape",d:"Al instante"},{n:"Plin",d:"Al instante"},{n:"Transferencia",d:"BCP o Interbank"},{n:"Contra entrega",d:"Solo en El Tambo"}],To=3,Bp=0,Zh=2;async function W1(s,e={}){let t=e.base||"assets/",n=F=>Xl(`${t}img/${F}`),[i,r,a]=await Promise.all([Promise.all(Yt.map(F=>n(`lata-${F.id}.webp`))),Promise.all(Yt.map(F=>n(`caja-${F.id}.png`))),Promise.all([n("logo-yape.webp"),n("logo-plin.webp")]),Gh()]),o=es(Fn("a1","Tu pedido"),Fn("a2","en 3 pasos","cine-oro"))+es(Fn("b0","Paso 1","cine-fina"),Fn("b1","Elige tu sabor","cine-oro"))+es(Fn("c0","Paso 1","cine-fina"),Fn("c1","\xBFCu\xE1ntas quieres?","cine-oro"))+es(Fn("d1","En tu carrito","cine-oro"))+es(Fn("e0","Paso 2","cine-fina"),Fn("e1","\xBFC\xF3mo pagas?","cine-oro"))+es(Fn("f1","","cine-oro"))+es(Fn("g1","Boleta o factura","cine-oro"),Fn("g2","Llega con tu pedido","cine-fina"))+es(Fn("h0","Paso 3","cine-fina"),Fn("h1","Lo preparamos","cine-oro"))+es(Fn("i1","Sale en camino"),Fn("i2","","cine-oro"))+es(Fn("j1","","cine-oro"))+es(Fn("k1","Haz tu pedido","cine-oro"),Fn("k2","Te respondemos por WhatsApp","cine-fina")),l={fondo:0,destello:0,a:0,as:0,nums:0,b:0,bs:0,c:0,cs:0,d:0,cae:0,ds:0,chat:0,m:[0,0,0,0],op:0,mapa:0,chs:0,e:0,es:0,pil:[0,0,0],fs:0,g:0,papel:0,gs:0,h:0,mete:0,tapa:0,hs:0,i:0,km:0,is:0,j:0,llega:0,abre:0,js:0,k:0},c=Vh(s,e,{textos:o,clase:"red-compra",S:l}),{escena:u,$:d,M:h,met:f,plano:g,brillo:_,texDe:m,grupoEn:p,grupo:M,V:S,en:v,alza:E,poner:T,a:x,texto:b,flash:R,tl:C,explotar:L}=c,V=i.map(F=>F&&m(F)),D=r.map(F=>F&&m(F)),U={sabor:0,cantidad:1,destino:0,pago:0},q=M("Elige tu sabor",Yt.map(F=>F.n),F=>Xn.responder("sabor",F,!0)),ee=M("\xBFCu\xE1ntas quieres?",da.map(F=>`${F.n}: ${F.d}`),F=>Xn.responder("cantidad",F,!0)),X=M("\xBFA d\xF3nde lo enviamos?",fa.map(F=>`${F.n}: ${F.d}`),F=>Xn.responder("destino",F,!0)),re=M("\xBFC\xF3mo pagas?",$l.map(F=>`${F.n}: ${F.d}`),F=>Xn.responder("pago",F,!0));c.sobre(q,"s"),c.sobre(ee,"c"),c.sobre(X,"d"),c.sobre(re,"p");let N=(F,oe,y,A,B=.15)=>{let I=document.createElement("canvas");I.width=y,I.height=Math.round(y*oe/F);let H=I.getContext("2d"),pe=new Xi(I);pe.colorSpace=fn,pe.anisotropy=8;let Ae=new it(Pr(F,oe,B),g(pe));return Ae.pinta=(...Se)=>{H.clearRect(0,0,I.width,I.height),A(H,I.width,I.height,...Se),pe.needsUpdate=!0},Ae.tex=pe,Ae},W=(F,oe,y,A)=>{let B=p(),I=N(F,oe,y,A,.17);I.position.z=.09;let H=new it(oa(F+.07,oe+.07,.19,.06,.02),h.oro);return B.add(H,I),B.pinta=I.pinta,B.frente=I,B.enc=0,B},$=(F,oe,y,A,B,I,H,pe)=>{F.fillStyle=fs,F.fillRect(0,0,oe,y);let Ae=(B+I)/2,Se=(H+pe)/2,Ne=F.createRadialGradient(Ae,Se,8,Ae,Se,(I-B)*.75);Ne.addColorStop(0,"#fff"),Ne.addColorStop(.4,A),Ne.addColorStop(1,A),F.fillStyle=Ne,ii(F,B,H,I-B,pe-H,38),F.fill()},Z=(F,oe,y)=>{let A=[""];return oe.split(" ").forEach(B=>{let I=A[A.length-1],H=I?I+" "+B:B;F.measureText(H).width>y&&I?A.push(B):A[A.length-1]=H}),A},Fe=(F,oe,y,A,B,I)=>{F.fillStyle=B,F.beginPath(),F.arc(oe,y,A,0,7),F.fill(),F.strokeStyle=I,F.lineWidth=A*.28,F.lineCap=F.lineJoin="round",F.beginPath(),F.moveTo(oe-A*.42,y+A*.04),F.lineTo(oe-A*.1,y+A*.36),F.lineTo(oe+A*.46,y-A*.32),F.stroke()},J=p(),me=(F,oe)=>{let y=i[F]?oe*i[F].width/i[F].height:oe*.38,A=new it(new pn(y,oe),g(V[F],{alphaTest:.02,side:_i}));return A.renderOrder=3,A},Ue=[0,1,2,3].map(F=>{let oe=new Ft,y=_(Yt[F].c);return y.scale.set(2.6,3.6,1),y.position.z=-.3,y.material.opacity=.42,oe.add(y,me(F,2.5)),J.add(oe),oe}),Je=["Elige","Escr\xEDbenos","Recibe"].map((F,oe)=>{let y=N(1.32,1.5,420,(A,B,I)=>{A.fillStyle=fs,A.fillRect(0,0,B,I),A.fillStyle=ji(A,B,I),A.beginPath(),A.arc(B/2,I*.38,112,0,7),A.fill(),Ct(A,800,140,"#1A1A1A","center"),A.fillText(oe+1,B/2,I*.39),Ct(A,800,66,"#1A1A1A","center"),A.fillText(F,B/2,I*.82,B-34)});return y.pinta(),u.add(y),y.visible=!1,y}),Re=Yt.map((F,oe)=>{let y=p(),A=_(F.c),B=new it(new ci(.62,.66,.12,48),h.oro),I=me(oe,2),H=N(1.9,.36,620,(pe,Ae,Se)=>{Ct(pe,700,66,fs,"center"),pe.fillText(F.n,Ae/2,Se/2,Ae-10)},.05);return H.pinta(),H.position.set(0,-.3,.4),A.scale.set(2.6,3.2,1),A.position.set(0,1,-.3),y.add(A,B,I,H),{g:y,l:A,m:I,b:B,n:H,enc:0}}),Ve=4,Ze=1.5,Oe=da.map((F,oe)=>W(Ve,Ze,880,(y,A,B)=>{let I=Yt[U.sabor],H=r[U.sabor],pe=i[U.sabor];$(y,A,B,I.c,22,380,22,B-22),oe===0&&pe&&[-1,0,1].forEach(Se=>{y.save(),y.translate(201+Se*82,B/2+Math.abs(Se)*8),y.rotate(Se*.1),rr(y,pe,-60,-128,120,256),y.restore()}),oe===1&&H&&rr(y,H,34,30,334,B-60),oe===2&&H&&[[96,176],[212,176],[96,92],[212,92]].forEach(([Se,Ne])=>rr(y,H,Se-60,Ne-20,206,150)),Ct(y,800,oe===2?54:64,"#1A1A1A");let Ae=Z(y,F.n,440);Ae.forEach((Se,Ne)=>y.fillText(Se,414,B*.42+(Ne-(Ae.length-1)/2)*58)),Ct(y,600,37,"#5a4a22"),y.fillText(F.d,414,B*(Ae.length>1?.78:.68),446)})),te=()=>{let F=new Ft,oe=[-1,0,1].map(A=>{let B=me(0,1.35);return B.position.set(A*.5,.7,A===0?.1:0),B.rotation.z=-A*.07,F.add(B),B}),y=[[0,0,0],[-.42,0,.06],[.42,0,.12],[-.42,.5,.18],[.42,.5,.24]].map(([A,B,I],H)=>{let pe=H?1.05:1.9,Ae=new it(new pn(pe,pe*.404),g(D[0],{alphaTest:.02}));return Ae.position.set(A,pe*.202+B,I),Ae.renderOrder=3,F.add(Ae),Ae});return F.viste=()=>{let{sabor:A,cantidad:B}=U;oe.forEach(I=>{I.visible=B===0,I.material.map=V[A]}),y.forEach((I,H)=>{I.visible=B===1?H===0:B===2&&H>0,I.material.map=D[A]})},F},K=p(),z=te(),ie=Ui([...Hh.carrito({...h,crema:h.goma}).filter((F,oe,y)=>oe!==y.length-6&&oe!==y.length-5),...[-.13,.13].flatMap(F=>[[h.oro,zs([[-.21,.28,F],[-.16,.17,F],[.3,.17,F]],.018)],...[-.14,.24].map(oe=>[h.oro,zs([[oe,.18,F],[oe,.09,F]],.014)])])]),j=_();ie.scale.setScalar(4.1),j.scale.set(6,5,1),j.position.set(0,1.5,-1),j.material.opacity=.4,z.scale.setScalar(1.12),K.add(j,z,ie);let ve=N(2.9,.66,760,(F,oe,y)=>{ii(F,3,3,oe-6,y-6,y/2-3),F.fillStyle=ji(F,oe,y),F.fill(),Fe(F,88,y/2,40,"#1A1A1A",Zn),Ct(F,800,58,"#1A1A1A"),F.fillText(da[U.cantidad].n,156,y/2+3,oe-190)},.33);u.add(ve),ve.visible=!1;let ye=p(),Ge=N(4.8,1.5,1e3,(F,oe,y)=>{F.fillStyle="#0F5C50",F.fillRect(0,0,oe,y),F.fillStyle="#0A0A0A",ii(F,70,150,118,118,28),F.fill(),F.strokeStyle=So,F.lineWidth=4,F.stroke(),ds(F,129,209,.2,Zn),Ct(F,800,56,"#fff"),F.fillText("FYP CORP",216,188),Ct(F,500,38,"#BFE3DA"),F.fillText("en l\xEDnea",216,242)},.001);Ge.pinta(),Ge.position.z=.5;let We=new it(new pn(6,12),new En({color:"#17140d",toneMapped:!1,transparent:!0}));We.position.z=-.6,ye.add(We,Ge);let qe=F=>{let oe=N(3.7,1.7,860,(y,A,B,I)=>{Ct(y,600,50,"#1A1A1A");let H=Z(y,I,A-90),pe=Math.max(...H.map(Ne=>y.measureText(Ne).width))+76,Ae=H.length*62+44,Se=F?A-pe-4:4;oe.alto=Ae/A*3.7,ii(y,Se,4,pe,Ae,34),y.fillStyle=F?"#DCF5C8":fs,y.fill(),y.fillStyle="#1A1A1A",H.forEach((Ne,nt)=>y.fillText(Ne,Se+38,58+nt*62))},.001);return ye.add(oe),oe},ct=[qe(!0),qe(!1),qe(!0),qe(!1)],ft=new Ft;[0,1,2].forEach(F=>{let oe=new it(new gi(.085,16,12),h.oro);oe.position.x=F*.28,ft.add(oe)}),ye.add(ft);let G=4.1,Tt=2.5,Be=[[.14,.7],[.3,.3],[.52,.82],[.66,.24],[.86,.42]],vt=new Ts(Be.map(([F,oe])=>new k((F-.5)*G,(.5-oe)*Tt,.16))),Ee=W(G,Tt,900,(F,oe,y)=>{F.fillStyle="#F3EAD2",F.fillRect(0,0,oe,y),F.strokeStyle="#fff",F.lineWidth=20,[[0,.2,1,.12],[0,.62,1,.5],[0,.95,1,.86],[.22,0,.16,1],[.46,0,.42,1],[.74,0,.78,1]].forEach(([Ae,Se,Ne,nt])=>{F.beginPath(),F.moveTo(Ae*oe,Se*y),F.lineTo(Ne*oe,nt*y),F.stroke()}),F.strokeStyle="#B48A28",F.lineWidth=13,F.lineCap="round",F.setLineDash([2,26]),F.beginPath(),vt.getPoints(80).forEach((Ae,Se)=>F[Se?"lineTo":"moveTo"]((Ae.x/G+.5)*oe,(.5-Ae.y/Tt)*y)),F.stroke(),F.setLineDash([]);let[A,B]=[.14*oe,.7*y],[I,H]=[.86*oe,.42*y];F.fillStyle="#0A0A0A",ii(F,A-62,B-58,124,116,28),F.fill(),ds(F,A,B,.22,Zn),F.fillStyle="#1A1A1A",F.beginPath(),F.arc(I,H-72,58,0,7),F.fill(),F.beginPath(),F.moveTo(I-48,H-42),F.lineTo(I+48,H-42),F.lineTo(I,H+14),F.fill(),F.fillStyle=Zn,F.beginPath(),F.arc(I,H-72,24,0,7),F.fill();let pe=U.destino===Zh?"Tu agencia":"Tu casa";Ct(F,800,44,"#1A1A1A","center"),F.fillText("FYP CORP",A+26,B+98),F.fillText(pe,I-14,H+62)}),Vt=new it(new gi(.13,24,16),h.oro);Ee.add(Vt);let ot=fa.map((F,oe)=>{let y=W(3.7,.8,860,(A,B,I)=>{A.fillStyle=ji(A,B,I),A.fillRect(0,0,B,I),A.fillStyle="#1A1A1A",A.beginPath(),A.arc(92,I*.43,38,0,7),A.fill(),A.beginPath(),A.moveTo(60,I*.56),A.lineTo(124,I*.56),A.lineTo(92,I*.84),A.fill(),A.fillStyle=Zn,A.beginPath(),A.arc(92,I*.43,15,0,7),A.fill(),Ct(A,800,60,"#1A1A1A"),A.fillText(F.n,166,I/2+3),Ct(A,700,38,"#3b2d08","right"),A.fillText(F.d,B-40,I/2+4)});return y.pinta(),y}),Ke=1.94,P=2.05,w=(F,oe,y)=>{F.fillStyle="#1A1A1A",F.beginPath(),F.moveTo(oe-100,y-30),F.lineTo(oe,y-92),F.lineTo(oe+100,y-30),F.fill(),[-72,-24,24,72].forEach(A=>F.fillRect(oe+A-11,y-16,22,78)),F.fillRect(oe-100,y+72,200,20)},ne=(F,oe,y)=>{F.fillStyle="#1A1A1A",ii(F,oe-118,y-66,236,132,20),F.fill(),F.strokeStyle=Zn,F.lineWidth=7,ii(F,oe-100,y-48,200,96,10),F.stroke(),F.beginPath(),F.arc(oe,y,28,0,7),F.stroke()},Me=["#D9B8E6","#A9E3EC","#F0D58A","#BFE0A8"],de=$l.map((F,oe)=>W(Ke,P,560,(A,B,I,H)=>{$(A,B,I,H?"#cfc8b6":Me[oe],24,B-24,24,I*.66);let pe=a[oe];H?(Ct(A,800,54,"#4a4231","center"),A.fillText("Solo en",B/2,I*.3),A.fillText("El Tambo",B/2,I*.41)):pe?(A.save(),ii(A,B/2-98,I*.35-98,196,196,44),A.clip(),A.drawImage(pe,B/2-98,I*.35-98,196,196),A.restore()):(oe===2?w:ne)(A,B/2,I*.35),Ct(A,800,62,"#1A1A1A","center"),A.fillText(F.n,B/2,I*.765,B-40),Ct(A,600,38,"#5a4a22","center"),A.fillText(H?"No disponible":F.d,B/2,I*.89,B-40),H&&(A.fillStyle="rgba(10,10,10,.42)",A.fillRect(0,0,B,I))})),De=[0,1,2].map(F=>{let oe=N(4,.74,960,(y,A,B,I)=>{ii(y,3,3,A-6,B-6,B/2-3),y.fillStyle=ji(y,A,B),y.fill(),F===2?Fe(y,92,B/2,48,"#1A1A1A",Zn):(y.fillStyle="#1A1A1A",y.beginPath(),y.arc(92,B/2,48,0,7),y.fill(),Ct(y,800,58,Zn,"center"),y.fillText(F+1,92,B/2+3)),Ct(y,800,58,"#1A1A1A"),y.fillText(I,170,B/2+3,A-215)},.37);return u.add(oe),oe.visible=!1,oe}),Pe=()=>[["Sabor",Yt[U.sabor].n],["Cantidad",da[U.cantidad].n],["Destino",fa[U.destino].n],["Pago",$l[U.pago].n]],ce=F=>(oe,y,A)=>{oe.fillStyle=fs,oe.fillRect(0,0,y,A),ds(oe,130,128,.27,"#9C7A23"),Ct(oe,800,66,"#1A1A1A"),oe.fillText("FYP CORP",214,106),Ct(oe,600,40,"#6d5a26"),oe.fillText(F,214,166,y-260),Pe().forEach(([B,I],H)=>{let pe=292+H*128;oe.strokeStyle="rgba(156,122,35,.45)",oe.lineWidth=3,oe.setLineDash([12,10]),oe.beginPath(),oe.moveTo(56,pe-62),oe.lineTo(y-56,pe-62),oe.stroke(),oe.setLineDash([]),Ct(oe,600,42,"#6d5a26"),oe.fillText(B,60,pe),Ct(oe,800,50,"#1A1A1A","right"),oe.fillText(I,y-60,pe,y-330)})},le=p(),Ie=N(3.3,3.3,800,ce("Boleta o factura electr\xF3nica"),.02),Ye=Ui([[h.oro,dt(4,.5,.7,0,0,.1,.16)],[h.oscuro,dt(3.5,.08,.5,0,.24,.12,.03)]]),O=Ie.geometry.attributes.position.array.slice();le.add(Ie,Ye);let ae=W(3.7,3.4,850,ce("As\xED queda tu pedido")),xe=me(0,2.1),Ce=_();u.add(xe,Ce),xe.renderOrder=6,xe.material.depthTest=!1;let ze=f("#C2925A",.05,.75),Le=p(),st=te(),ge=2.5,rt=1.5,Y=1.7;Le.add(Ui([[ze,dt(ge,rt,.06,0,rt/2,Y/2,.02)],[ze,dt(ge,rt,.06,0,rt/2,-Y/2,.02)],[ze,dt(.06,rt,Y,-ge/2,rt/2,0,.02)],[ze,dt(.06,rt,Y,ge/2,rt/2,0,.02)],[ze,dt(ge,.06,Y,0,.03,0,.02)]]),st);let se=[1,-1].map(F=>{let oe=new Ft;return oe.position.set(0,rt,F*Y/2),oe.add(new it(dt(ge,.05,Y/2,0,0,-F*Y/4,.02),ze)),Le.add(oe),oe}),fe=new it(dt(ge+.03,.03,.26,0,rt+.04,0,.01),h.oro);Le.add(fe);let Xe=N(1.5,1,480,(F,oe,y)=>{F.fillStyle="#0d0a05",F.fillRect(0,0,oe,y),ds(F,oe/2,118,.36,Zn),Ct(F,800,66,Zn,"center"),F.fillText("FYP CORP",oe/2,262)},.08);Xe.pinta(),Xe.position.set(0,rt/2,Y/2+.045),Le.add(Xe);let{viaje:bt,rotularCamion:on,avanzarViaje:en}=Wh(c,i),Mt=p();Mt.add(Ui([[h.oscuro,dt(4.1,3.6,.4,0,1.8,-.3,.05)],[h.oro,dt(4.4,.14,.8,0,3.66,-.2,.04)],[h.oro,dt(1.62,2.52,.12,-.85,1.26,-.06,.04)],[h.oro,dt(1.5,1.34,.1,1,1.75,-.07,.04)],[h.oro,dt(4.8,.12,2.2,0,-.06,.5,.03)]]));let Zt=new it(new pn(1.34,1.18),new En({color:"#FFDf9a",toneMapped:!1}));Zt.position.set(1,1.75,0),Mt.add(Zt,new it(dt(.05,1.18,.04,1,1.75,.02,.01),h.oro),new it(dt(1.34,.05,.04,1,1.75,.02,.01),h.oro));let Wn=new it(new pn(1.42,2.34),Zt.material);Wn.position.set(-.85,1.2,.01);let hn=Ui([[h.crema,dt(1.42,2.34,.08,.71,1.17,.04,.03)],[h.oro,dt(.09,.34,.12,1.24,1.17,.1,.03)]]);hn.position.set(-1.56,.03,.02),Mt.add(Wn,hn);let An=N(2.7,.6,760,(F,oe,y,A)=>{F.fillStyle="#0d0a05",F.fillRect(0,0,oe,y),Ct(F,800,84,ji(F,oe,y),"center"),F.fillText(A,oe/2,y/2+4,oe-50)},.08);An.position.set(0,3.1,.02),Mt.add(An);let Oi=_();Oi.scale.set(7,6,1),Oi.position.set(0,1.8,-.9),Oi.material.opacity=.45,Mt.add(Oi);function Bi(F){let{sabor:oe,cantidad:y,destino:A}=U;A!==Bp&&U.pago===To&&(U.pago=0);let B=U.pago,I=B===To,H=A===Zh;F!=="destino"&&F!=="pago"&&Oe.forEach(pe=>pe.pinta()),de.forEach((pe,Ae)=>pe.pinta(Ae===To&&A!==Bp)),re.children[To].disabled=A!==Bp,z.viste(),st.viste(),ve.pinta(),on(oe),Ie.pinta(),ae.pinta(),xe.material.map=V[oe],Ce.material.color.set(Yt[oe].c),ct[0].pinta(`Hola FYP CORP, quiero ${da[y].chat} de ${Yt[oe].n}`),ct[1].pinta("\xA1Hola! \xBFA d\xF3nde lo enviamos?"),ct[2].pinta(fa[A].chat),ct[3].pinta(fa[A].r),(I?["Recibes tu pedido","Pagas en tu puerta","Efectivo, Yape o Plin"]:["Pagas","Env\xEDas la captura","Confirmamos tu pedido"]).forEach((pe,Ae)=>De[Ae].pinta(pe)),Ee.pinta(),An.pinta(H?"TU AGENCIA":"TU CASA"),d('[data-l="f1"]').textContent=I?"Pagas al recibir":"Pago seguro",d('[data-l="i2"]').textContent=H?"hacia tu agencia":"hasta tu puerta",d('[data-l="j1"]').textContent=H?"Listo para recoger":"\xA1Pedido entregado!"}let ke=(F,oe,y,A=.6,B="back.out(1.5)")=>C.to(F,{[oe]:1,duration:A,ease:B},y);x({fondo:1},.1,1.2),x({a:1},.1,1.5,"expo.out"),b("a1",.4,5.75),b("a2",1,5.8),x({nums:1},3.1,1.5,"none"),x({as:1},5.6,.55,"power3.in"),R(6.1,.7),x({b:1},6.05,1.2,"expo.out"),b("b0",6.2,9.4),b("b1",6.35,9.45),x({bs:1},9.1,.8,"power3.inOut"),R(9.95,.6),x({c:1},9.9,1.2,"expo.out"),b("c0",10.05,14.7),b("c1",10.2,14.75),x({cs:1},14.5,.8,"power3.inOut"),x({d:1},15,.9,"expo.out"),x({cae:1},15.5,.75,"bounce.out"),b("d1",15.3,17.4),x({ds:1},17.2,.55,"power3.in"),R(17.78,.5),x({chat:1},17.75,.7,"expo.out"),ke(l.m,0,18.3,.45),ke(l.m,1,19.9,.45),x({op:1},20.15,.8,"expo.out"),x({op:2},21.55,.35,"power3.in"),ke(l.m,2,21.8,.45),ke(l.m,3,23.15,.45),x({mapa:1},23.5,.7,"back.out(1.3)"),x({chs:1},25.6,.45,"power3.in"),R(26,.5),x({e:1},25.95,1.1,"expo.out"),b("e0",26.05,28.85),b("e1",26.2,28.9),x({es:1},28.65,.8,"power3.inOut"),b("f1",29.3,33.1),[29.8,30.9,32].forEach((F,oe)=>ke(l.pil,oe,F)),x({fs:1},33.05,.45,"power3.in"),x({g:1},33.4,.9,"expo.out"),b("g1",33.6,37.2),b("g2",35.1,37.15),x({papel:1},34.1,1.7,"steps(14)"),x({gs:1},37.05,.45,"power3.in"),R(37.52,.5),x({h:1},37.5,.8,"expo.out"),b("h0",37.6,39.7),b("h1",37.75,39.75),x({mete:1},37.95,.7,"power2.in"),x({tapa:1},38.7,.55,"power2.inOut"),x({hs:1},39.6,.45,"power3.in"),x({i:1},39.95,1,"expo.out"),x({km:1},39.95,2.5,"none"),b("i1",40,42),b("i2",40.6,42.05),x({is:1},41.95,.45,"power3.in"),R(42.35,.7),x({j:1},42.3,.9,"expo.out"),x({llega:1},42.55,.7,"bounce.out"),x({abre:1},43,.9,"power2.inOut"),b("j1",42.6,45),x({js:1},44.85,.5,"power3.in"),x({k:1},45.2,1.1,"expo.out"),b("k1",45.4),b("k2",46.9),C.to({},{duration:.01},H1);let kt=new k,Qe=F=>F.getWorldPosition(new k),Lt=!1;function ln(F){let{X:oe,vivo:y,mx:A}=S,B=c.encima(),I=oe/2.3;J.visible=l.a>.001&&l.as<.999,J.visible&&(J.position.set(0,v(.45),0),J.scale.setScalar(I*si(.6,1,l.a)*(1+l.as*1.2)),Ue.forEach((ue,Te)=>{let be=y*.55+(1-l.a)*5+Te*Math.PI/2,tt=Math.cos(be);ue.position.set(Math.sin(be)*1.25,Math.sin(y*1.3+Te)*.06,tt*1.3),ue.children[1].material.color.setScalar(.55+.45*k1(tt,-1,.6)),ue.children[1].renderOrder=3+Math.round(tt*2),ue.rotation.z=Math.sin(y+Te)*.04})),Je.forEach((ue,Te)=>{let be=E(l.nums*2.2-Te*.6);ue.visible=be>.001&&l.as<.999,ue.visible&&(ue.scale.setScalar(I*si(.3,1,be)),ue.position.set((Te-1)*1.42*I,v(.76)-(1-be)*2+Math.sin(y*1.6+Te)*.03-l.as*5,0),ue.rotation.y=(1-be)*2.4+Math.sin(y+Te)*.08,ue.material.opacity=Eo(be*2,0,1))}),Re.forEach((ue,Te)=>{let be=E(l.b*1.5-Te*.14),tt=l.bs,gt=F>ha.sabor.t&&U.sabor===Te,ht=(Te%2?.53:-.53)*oe,_t=v(Te<2?.5:.82);ue.g.visible=l.b>.001&&tt<.999,ue.g.visible&&(ue.enc=si(ue.enc,B==="s"+Te?1:0,.18),ue.g.scale.setScalar(I*(gt?1+tt*.35:1)),ue.g.position.set(gt?si(ht,0,tt):ht*(1+tt*2),gt?si(_t,v(.62),tt):_t-(1-be)*7-tt*2,gt?tt*2.5:ue.enc*.4),ue.m.position.y=1.1+Math.sin(y*2+Te*1.2)*.05+ue.enc*.12,ue.m.rotation.set(0,gt?tt*Math.PI*2:(1-be)*2,Math.sin(y*1.5+Te)*.025),ue.l.material.opacity=be*(.32+ue.enc*.35+Math.max(0,Math.sin(y*2.4-Te*.9))*.2),ue.n.material.opacity=Eo(be*2-1,0,1)*(1-tt),q.hidden||T(q.children[Te],kt.set(ht,_t+.75*I,0),2*I,2.75*I))});let H=(ue,Te,be,tt,gt,ht,_t,gn,et,Rn,Dt,zi,Cn=1)=>{let Hs=E(_t*1.5-Te*.14);if(ue.visible=_t>.001&&ht<.999,!ue.visible)return;ue.enc=si(ue.enc,B===be+Te?1:0,.18);let ri=Math.max(0,Math.sin(y*2.2-Te*.9))*.025;gn?(ue.position.set(si(tt,0,ht),si(gt,v(.5),ht),ht*2+Math.sin(ht*Math.PI)),ue.rotation.set(0,et*ht*Math.PI*2,0),ue.scale.setScalar(I*Cn*(1+ht*.2))):(ue.position.set(tt+(1-Hs)*(Te%2?6:-6)+ht*(Te%2?7:-7),gt+Math.sin(y*1.2+Te*1.6)*.025,ue.enc*.5-ht),ue.rotation.set(0,(1-Hs)*1.6+Math.sin(y*.8+Te*2)*.05+A*.1,0),ue.scale.setScalar(I*Cn*(1+ri+ue.enc*.04))),zi.hidden||T(zi.children[Te],kt.set(tt,gt,0),Rn*I,Dt*I)};if(Oe.forEach((ue,Te)=>H(ue,Te,"c",0,v(.36+Te*.205),l.cs,l.c,F>ha.cantidad.t&&U.cantidad===Te,1,Ve,Ze,ee)),K.visible=l.d>.001&&l.ds<.999,K.visible){K.position.set((1-l.d)*-7+l.ds*8,v(.76),0),K.scale.setScalar(I),K.rotation.y=.28+Math.sin(y*.9)*.05+A*.2;let ue=U.cantidad;z.visible=l.cae>.001,z.position.set(.2,1.35+(1-l.cae)*4.5,0),z.scale.setScalar(ue===1?1.15:1.25)}if(ve.visible=l.cae>.5&&l.ds<.999,ve.visible){let ue=E((l.cae-.5)*2);ve.scale.setScalar(I*si(.5,1,ue)),ve.position.set(l.ds*8,v(.31),1),ve.material.opacity=ue}ye.visible=l.chat>.001&&l.chs<.999;let pe=0;if(ye.visible){let ue=1-l.chat,Te=l.chs*9;ye.position.set(0,-Te,0),Ge.scale.setScalar(I),Ge.position.set(0,S.U-.75*I+ue*2,.5),We.material.opacity=l.chat*.85;let be=S.U-1.75*I;ct.forEach((gt,ht)=>{let _t=l.m[ht],gn=(gt.alto+.2)*I;gt.visible=_t>.001,gt.scale.setScalar(I*si(.7,1,_t)),gt.position.set((ht%2?-1:1)*(oe-1.98*I)+(ht%2?-1:1)*(1-_t)*1.2,be-.85*I,.2+ht*.01),gt.material.opacity=Eo(_t*1.6,0,1),be-=gn}),pe=be;let tt=F>19&&F<19.9||F>22.6&&F<23.15;if(ft.visible=tt,tt){let gt=S.U-1.75*I-ct.slice(0,F<20?1:3).reduce((ht,_t)=>ht+(_t.alto+.2)*I,0);ft.position.set(-oe+.5*I,gt-.3,.3),ft.children.forEach((ht,_t)=>{ht.position.y=Math.max(0,Math.sin(y*9-_t*.9))*.14})}}if(Ee.visible=l.mapa>.001&&l.chs<.999,Ee.visible){let ue=l.mapa,Te=v(.875),be=pe-.1-Te,tt=Math.min(I,be/Tt);Ee.scale.setScalar(tt*si(.6,1,ue)),Ee.position.set(0,Math.max(v(.7),Te+Tt*tt/2)-(1-ue)*4-l.chs*9,.4),Ee.rotation.set(0,(1-ue)*.9+A*.15,0),Vt.position.copy(vt.getPoint(k1(F,23.9,25.5)))}let Ae=Eo(l.op,0,1),Se=Eo(l.op-1,0,1);if(ot.forEach((ue,Te)=>{H(ue,Te,"d",0,v(.53+Te*.125),Se,Ae,!1,0,3.7,.8,X)}),de.forEach((ue,Te)=>{let be=F>ha.pago.t&&U.pago===Te,tt=(Te%2?.5:-.5)*2.16*I,gt=v(Te<2?.41:.71);H(ue,Te,"p",tt,gt,l.es,l.e,be,1,Ke,P,re),be&&l.fs<.999&&(ue.visible=!0,ue.position.set(si(tt,0,l.es)+l.fs*8,si(gt,v(.39),l.es),Math.sin(l.es*Math.PI)*3),ue.rotation.y=l.es*Math.PI*2+(l.es>.99?Math.sin(y*1.2)*.12:0),ue.scale.setScalar(I*si(1,1.12,l.es)))}),De.forEach((ue,Te)=>{let be=l.pil[Te];ue.visible=be>.001&&l.fs<.999,ue.visible&&(ue.scale.setScalar(I*si(.4,1,be)),ue.position.set(-l.fs*8,v(.605+Te*.1)-(1-be)*1.4,1),ue.material.opacity=Eo(be*1.5,0,1))}),le.visible=l.g>.001&&l.gs<.999,le.visible){let ue=Math.max(l.papel,.001),Te=Ie.geometry.attributes.position;for(let be=0;be<Te.count;be++)Te.setXYZ(be,O[be*3],(O[be*3+1]+1.65)*ue,0);Te.needsUpdate=!0,Ie.tex.repeat.y=ue,Ie.tex.offset.y=1-ue,Ie.position.set(0,.22,.12),Ie.visible=l.papel>.01,le.position.set(l.gs*-8,v(.8)-(1-l.g)*5+(l.papel>0&&l.papel<1?Math.sin(y*60)*.012:0),0),le.scale.setScalar(I*1.12),le.rotation.set(-.04,Math.sin(y*.8)*.06+A*.15,0)}let Ne=l.h>.001&&l.hs<.999,nt=l.j>.001&&l.js<.999;if(Le.visible=Ne||nt&&l.llega>.001,Le.visible){let ue=Ne?l.tapa:1;se.forEach((Te,be)=>{Te.rotation.x=(be?1:-1)*-(1-ue)*2.1}),fe.visible=ue>.98,st.visible=Ne&&ue<.9,st.position.set(0,.15+(1-l.mete)*3.4,0),st.scale.setScalar(U.cantidad===1?.95:.85),Ne?(Le.scale.setScalar(I*1.25),Le.position.set(l.hs*8,v(.78)-(1-l.h)*5,0),Le.rotation.set(.32,-.35+Math.sin(y*.9)*.06+A*.2+ue*.2,0)):(Le.scale.setScalar(I*.62),Le.position.set((.95+l.js*-9)*I,v(.8)+(1-l.llega)*4,1.6),Le.rotation.set(.12,-.3,0))}if(bt.visible=l.i>.001&&l.is<.999,bt.visible&&(bt.scale.setScalar(I*.94),bt.position.set(0,v(.72),0),bt.rotation.set(.13,-.3+A*.12,0),en(y,l.km*17,l.i,l.is,0,1)),Mt.visible=nt,nt&&(hn.rotation.y=-l.abre*1.25,Mt.scale.setScalar(I*.98*si(1.4,1,l.j)),Mt.position.set(-l.js*9,v(.8),0),Mt.rotation.set(.05,.22+(1-l.j)*.5+Math.sin(y*.7)*.03+A*.15,0)),F>42.95&&F<44&&!Lt?(Lt=!0,L(.6,v(.68),2.2,Yt[U.sabor].p,26,1.1)):(F<42||F>45)&&(Lt=!1),ae.visible=xe.visible=Ce.visible=l.k>.001,ae.visible){let ue=l.k;ae.scale.setScalar(I*.98),ae.position.set(0,v(.5)-(1-ue)*8,0),ae.rotation.set(0,(1-ue)*-1.4+Math.sin(y*.8)*.05+A*.2,0),xe.scale.setScalar(I*.62),xe.position.set(1.42*I,v(.5)+1.4*I-(1-ue)*8+Math.sin(y*1.7)*.05,1),xe.rotation.z=-.14+Math.sin(y*1.3)*.04,Ce.position.set(0,v(.485),-1),Ce.scale.set(7,7,1),Ce.material.opacity=ue*.5}}let tn=[[.5,0],[3,1],[6.3,2],[7.25,3],[9.1,4],[10.2,5],[15.6,6],[18.1,7],[21.75,()=>U.destino===Zh?10:8],[23.1,()=>U.destino===Zh?11:9],[26.1,12],[26.95,13],[28.85,()=>U.pago===To?16:14],[30.2,()=>U.pago===To?17:15],[33.75,18],[35.1,19],[37.65,20],[38.55,21],[42.6,22],[45.4,23]].sort((F,oe)=>F[0]-oe[0]),Jt=F=>{let oe=tn.findLastIndex(([H])=>F>=H);if(oe<0)return"";let y=tn[oe][1],A=typeof y=="function"?y():y,B=G1[A][1],I=F-tn[oe][0];return I>B+.25?"":C3[A].findLast(([H])=>I>=H*B)[1]},Un=(F,oe)=>y=>{let{x:A,y:B}=Qe(F[y]);return{x:A,y:B,colores:oe||[So,Zn,fs]}},Xn=await Xh(s,e,c,{duracion:H1,voz:"comprar-voz",frases:G1,guion:tn,eleccion:U,vestir:Bi,dibujar:ln,subtitulo:Jt,preguntas:{sabor:{...ha.sabor,g:q,auto:F=>(F>>2)%4,brota:F=>{let{x:oe,y}=Qe(Re[F].g);return{x:oe,y:y+1,colores:Yt[F].p}}},cantidad:{...ha.cantidad,g:ee,auto:F=>((F>>2)+1)%3,brota:Un(Oe)},destino:{...ha.destino,g:X,auto:F=>(F>>2)%3,brota:Un(ot)},pago:{...ha.pago,g:re,auto:F=>(F>>2)%3,brota:Un(de)}}});return Xn}return Q1(P3);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)
*/
