var FypCine=(()=>{var Wu=Object.defineProperty;var T1=Object.getOwnPropertyDescriptor;var w1=Object.getOwnPropertyNames;var A1=Object.prototype.hasOwnProperty;var R1=(s,e)=>{for(var t in e)Wu(s,t,{get:e[t],enumerable:!0})},C1=(s,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of w1(e))!A1.call(s,i)&&i!==t&&Wu(s,i,{get:()=>e[i],enumerable:!(n=T1(e,i))||n.enumerable});return s};var P1=s=>C1(Wu({},"__esModule",{value:!0}),s);var c3={};R1(c3,{CANTIDADES:()=>ga,DESTINOS:()=>_a,DURACION:()=>fa,PAGOS:()=>Zl,PASOS_COMPRA:()=>b1,SABORES:()=>yn,montar:()=>m1,montarCompra:()=>E1,montarRed:()=>v1});var Sm=0,Cd=1,bm=2;var gl=1,Em=2,no=3,Er=0,mi=1,Ti=2,Jr=0,io=1,ns=2,Pd=3,Id=4,Tm=5;var Kr=100,wm=101,Am=102,Rm=103,Cm=104,Pm=200,Im=201,Lm=202,Dm=203,Ld=204,Dd=205,Nm=206,Um=207,Fm=208,Om=209,Bm=210,zm=211,km=212,Hm=213,Gm=214,Nc=0,Uc=1,Fc=2,Ba=3,Oc=4,Bc=5,zc=6,kc=7,Nd=0,Vm=1,Wm=2,Fs=0,Ud=1,Fd=2,Od=3,jr=4,Bd=5,zd=6,kd=7;var Hd=300,tr=301,Tr=302,_l=303,xl=304,Hc=1e3,Ts=1001,Gc=1002,mn=1003,_h=1004;var Gd=1005;var fi=1006,Xm=1007;var Qr=1008;var wi=1009,Vd=1010,Wd=1011,so=1012,xh=1013,_s=1014,gi=1015,xs=1016,vh=1017,yh=1018,ea=1020,Xd=35902,qd=35899,Yd=1021,$d=1022,vs=1023,As=1026,Os=1027,Mh=1028,Sh=1029,wr=1030,bh=1031;var Eh=1033,vl=33776,yl=33777,Ml=33778,Sl=33779,Th=35840,wh=35841,Ah=35842,Rh=35843,Ch=36196,Ph=37492,Ih=37496,Lh=37488,Dh=37489,bl=37490,Nh=37491,Uh=37808,Fh=37809,Oh=37810,Bh=37811,zh=37812,kh=37813,Hh=37814,Gh=37815,Vh=37816,Wh=37817,Xh=37818,qh=37819,Yh=37820,$h=37821,Zh=36492,Jh=36494,Kh=36495,jh=36283,Qh=36284,El=36285,eu=36286;var Wo=2300,Vc=2301,Lc=2302,xd=2303,vd=2400,yd=2401,Md=2402;var qm=3200;var tu=0,Ym=1,nr="",hn="srgb",Xo="srgb-linear",qo="linear",Yt="srgb";var Dc=7680;var $m=519,Zm=512,Jm=513,Km=514,Zd=515,jm=516,Qm=517,Jd=518,Kd=519,jd=35044;var Qd="300 es",Ki=2e3,za=2001;function I1(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var L1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(L1.Float16Array=Float16Array);function D1(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Yo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function e0(){let s=Yo("canvas");return s.style.display="block",s}var Dp={},ka=null;function $o(...s){let e="THREE."+s.shift();ka?ka("log",e,...s):console.log(e,...s)}function t0(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function pt(...s){s=t0(s);let e="THREE."+s.shift();if(ka)ka("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function mt(...s){s=t0(s);let e="THREE."+s.shift();if(ka)ka("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function ws(...s){let e=s.join(" ");e in Dp||(Dp[e]=!0,pt(...s))}function n0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var i0={[Nc]:Nc,[Fc]:zc,[Oc]:Oc,[Ba]:Bc,[Uc]:Uc,[zc]:Fc,[kc]:kc,[Bc]:Ba},Rs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Np=1234567,ko=Math.PI/180,Ha=180/Math.PI;function ir(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ii[s&255]+ii[s>>8&255]+ii[s>>16&255]+ii[s>>24&255]+"-"+ii[e&255]+ii[e>>8&255]+"-"+ii[e>>16&15|64]+ii[e>>24&255]+"-"+ii[t&63|128]+ii[t>>8&255]+"-"+ii[t>>16&255]+ii[t>>24&255]+ii[n&255]+ii[n>>8&255]+ii[n>>16&255]+ii[n>>24&255]).toLowerCase()}function Ct(s,e,t){return Math.max(e,Math.min(t,s))}function ef(s,e){return(s%e+e)%e}function N1(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function U1(s,e,t){return s!==e?(t-s)/(e-s):0}function Ho(s,e,t){return(1-t)*s+t*e}function F1(s,e,t,n){return Ho(s,e,1-Math.exp(-t*n))}function O1(s,e=1){return e-Math.abs(ef(s,e*2)-e)}function B1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function z1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function k1(s,e){return s+Math.floor(Math.random()*(e-s+1))}function H1(s,e){return s+Math.random()*(e-s)}function G1(s){return s*(.5-Math.random())}function V1(s){s!==void 0&&(Np=s);let e=Np+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function W1(s){return s*ko}function X1(s){return s*Ha}function q1(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Y1(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Tl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function $1(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*m,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*m,o*c);break;case"ZYZ":s.set(l*m,l*f,o*h,o*c);break;default:pt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function nu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tf(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function nf(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var ys={DEG2RAD:ko,RAD2DEG:Ha,generateUUID:ir,clamp:Ct,euclideanModulo:ef,mapLinear:N1,inverseLerp:U1,lerp:Ho,damp:F1,pingpong:O1,smoothstep:B1,smootherstep:z1,randInt:k1,randFloat:H1,randFloatSpread:G1,seededRandom:V1,degToRad:W1,radToDeg:X1,isPowerOfTwo:q1,ceilPowerOfTwo:Y1,floorPowerOfTwo:Tl,setQuaternionFromProperEuler:$1,normalize:nf,denormalize:tf},cf=class cf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cf.prototype.isVector2=!0;var Ee=cf,Cs=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],f=r[a+1],m=r[a+2],g=r[a+3];if(d!==g||l!==u||c!==f||h!==m){let p=l*u+c*f+h*m+d*g;p<0&&(u=-u,f=-f,m=-m,g=-g,p=-p);let x=1-o;if(p<.9995){let y=Math.acos(p),b=Math.sin(y);x=Math.sin(x*y)/b,o=Math.sin(o*y)/b,l=l*x+u*o,c=c*x+f*o,h=h*x+m*o,d=d*x+g*o}else{l=l*x+u*o,c=c*x+f*o,h=h*x+m*o,d=d*x+g*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*d+l*f-c*u,e[t+1]=l*m+h*u+c*d-o*f,e[t+2]=c*m+h*f+o*u-l*d,e[t+3]=h*m-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:pt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hf=class hf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Up.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Up.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xu.copy(this).projectOnVector(e),this.sub(Xu)}reflect(e){return this.sub(Xu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hf.prototype.isVector3=!0;var G=hf,Xu=new G,Up=new Cs,uf=class uf{constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],g=i[0],p=i[3],x=i[6],y=i[1],b=i[4],M=i[7],w=i[2],T=i[5],_=i[8];return r[0]=a*g+o*y+l*w,r[3]=a*p+o*b+l*T,r[6]=a*x+o*M+l*_,r[1]=c*g+h*y+d*w,r[4]=c*p+h*b+d*T,r[7]=c*x+h*M+d*_,r[2]=u*g+f*y+m*w,r[5]=u*p+f*b+m*T,r[8]=u*x+f*M+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=t*d+n*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=d*g,e[1]=(i*c-h*n)*g,e[2]=(o*n-i*a)*g,e[3]=u*g,e[4]=(h*t-i*l)*g,e[5]=(i*r-o*t)*g,e[6]=f*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ws("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qu.makeScale(e,t)),this}rotate(e){return ws("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qu.makeRotation(-e)),this}translate(e,t){return ws("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};uf.prototype.isMatrix3=!0;var St=uf,qu=new St,Fp=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Op=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Z1(){let s={enabled:!0,workingColorSpace:Xo,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Yt&&(i.r=Ks(i.r),i.g=Ks(i.g),i.b=Ks(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Yt&&(i.r=Oa(i.r),i.g=Oa(i.g),i.b=Oa(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===nr?qo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Xo]:{primaries:e,whitePoint:n,transfer:qo,toXYZ:Fp,fromXYZ:Op,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:Yt,toXYZ:Fp,fromXYZ:Op,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),s}var Nt=Z1();function Ks(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Oa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var va,Wc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{va===void 0&&(va=Yo("canvas")),va.width=e.width,va.height=e.height;let i=va.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=va}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ks(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ks(t[n]/255)*255):t[n]=Ks(t[n]);return{data:t,width:e.width,height:e.height}}else return pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},J1=0,Ga=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:J1++}),this.uuid=ir(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Yu(i[a].image)):r.push(Yu(i[a]))}else r=Yu(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Yu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Wc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(pt("Texture: Unable to serialize Texture."),{})}var K1=0,$u=new G,Hn=class s extends Rs{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Ts,i=Ts,r=fi,a=Qr,o=vs,l=wi,c=s.DEFAULT_ANISOTROPY,h=nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K1++}),this.uuid=ir(),this.name="",this.source=new Ga(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($u).x}get height(){return this.source.getSize($u).y}get depth(){return this.source.getSize($u).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){pt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){pt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hc:e.x=e.x-Math.floor(e.x);break;case Ts:e.x=e.x<0?0:1;break;case Gc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hc:e.y=e.y-Math.floor(e.y);break;case Ts:e.y=e.y<0?0:1;break;case Gc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Hd;Hn.DEFAULT_ANISOTROPY=1;var df=class df{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],g=l[2],p=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+g)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(f+1)/2,w=(x+1)/2,T=(h+u)/4,_=(d+g)/4,S=(m+p)/4;return b>M&&b>w?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=T/n,r=_/n):M>w?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=T/i,r=S/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=_/r,i=S/r),this.set(n,i,r,t),this}let y=Math.sqrt((p-m)*(p-m)+(d-g)*(d-g)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(d-g)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};df.prototype.isVector4=!0;var Qt=df,Xc=class extends Rs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Hn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:fi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ga(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oi=class extends Xc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zo=class extends Hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qc=class extends Hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var gh=class gh{constructor(e,t,n,i,r,a,o,l,c,h,d,u,f,m,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,d,u,f,m,g,p)}set(e,t,n,i,r,a,o,l,c,h,d,u,f,m,g,p){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=u,x[3]=f,x[7]=m,x[11]=g,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gh().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ya.setFromMatrixColumn(e,0).length(),r=1/ya.setFromMatrixColumn(e,1).length(),a=1/ya.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,m=o*h,g=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=u-g*c,t[9]=-o*l,t[2]=g-u*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,m=c*h,g=c*d;t[0]=u+g*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=g+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,m=c*h,g=c*d;t[0]=u-g*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=g-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,m=o*h,g=o*d;t[0]=l*h,t[4]=m*c-f,t[8]=u*c+g,t[1]=l*d,t[5]=g*c+u,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,m=o*l,g=o*c;t[0]=l*h,t[4]=g-u*d,t[8]=m*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+m,t[10]=u-g*d}else if(e.order==="XZY"){let u=a*l,f=a*c,m=o*l,g=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+g,t[5]=a*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*h,t[10]=g*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(j1,e,Q1)}lookAt(e,t,n){let i=this.elements;return Ui.subVectors(e,t),Ui.lengthSq()===0&&(Ui.z=1),Ui.normalize(),dr.crossVectors(n,Ui),dr.lengthSq()===0&&(Math.abs(n.z)===1?Ui.x+=1e-4:Ui.z+=1e-4,Ui.normalize(),dr.crossVectors(n,Ui)),dr.normalize(),Kl.crossVectors(Ui,dr),i[0]=dr.x,i[4]=Kl.x,i[8]=Ui.x,i[1]=dr.y,i[5]=Kl.y,i[9]=Ui.y,i[2]=dr.z,i[6]=Kl.z,i[10]=Ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],g=n[6],p=n[10],x=n[14],y=n[3],b=n[7],M=n[11],w=n[15],T=i[0],_=i[4],S=i[8],I=i[12],R=i[1],k=i[5],C=i[9],D=i[13],N=i[2],F=i[6],V=i[10],O=i[14],X=i[3],Y=i[7],J=i[11],pe=i[15];return r[0]=a*T+o*R+l*N+c*X,r[4]=a*_+o*k+l*F+c*Y,r[8]=a*S+o*C+l*V+c*J,r[12]=a*I+o*D+l*O+c*pe,r[1]=h*T+d*R+u*N+f*X,r[5]=h*_+d*k+u*F+f*Y,r[9]=h*S+d*C+u*V+f*J,r[13]=h*I+d*D+u*O+f*pe,r[2]=m*T+g*R+p*N+x*X,r[6]=m*_+g*k+p*F+x*Y,r[10]=m*S+g*C+p*V+x*J,r[14]=m*I+g*D+p*O+x*pe,r[3]=y*T+b*R+M*N+w*X,r[7]=y*_+b*k+M*F+w*Y,r[11]=y*S+b*C+M*V+w*J,r[15]=y*I+b*D+M*O+w*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],g=e[7],p=e[11],x=e[15],y=l*f-c*u,b=o*f-c*d,M=o*u-l*d,w=a*f-c*h,T=a*u-l*h,_=a*d-o*h;return t*(g*y-p*b+x*M)-n*(m*y-p*w+x*T)+i*(m*b-g*w+x*_)-r*(m*M-g*T+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],g=e[13],p=e[14],x=e[15],y=t*o-n*a,b=t*l-i*a,M=t*c-r*a,w=n*l-i*o,T=n*c-r*o,_=i*c-r*l,S=h*g-d*m,I=h*p-u*m,R=h*x-f*m,k=d*p-u*g,C=d*x-f*g,D=u*x-f*p,N=y*D-b*C+M*k+w*R-T*I+_*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/N;return e[0]=(o*D-l*C+c*k)*F,e[1]=(i*C-n*D-r*k)*F,e[2]=(g*_-p*T+x*w)*F,e[3]=(u*T-d*_-f*w)*F,e[4]=(l*R-a*D-c*I)*F,e[5]=(t*D-i*R+r*I)*F,e[6]=(p*M-m*_-x*b)*F,e[7]=(h*_-u*M+f*b)*F,e[8]=(a*C-o*R+c*S)*F,e[9]=(n*R-t*C-r*S)*F,e[10]=(m*T-g*M+x*y)*F,e[11]=(d*M-h*T-f*y)*F,e[12]=(o*I-a*k-l*S)*F,e[13]=(t*k-n*I+i*S)*F,e[14]=(g*b-m*w-p*y)*F,e[15]=(h*w-d*b+u*y)*F,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,g=a*h,p=a*d,x=o*d,y=l*c,b=l*h,M=l*d,w=n.x,T=n.y,_=n.z;return i[0]=(1-(g+x))*w,i[1]=(f+M)*w,i[2]=(m-b)*w,i[3]=0,i[4]=(f-M)*T,i[5]=(1-(u+x))*T,i[6]=(p+y)*T,i[7]=0,i[8]=(m+b)*_,i[9]=(p-y)*_,i[10]=(1-(u+g))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ya.set(i[0],i[1],i[2]).length(),o=ya.set(i[4],i[5],i[6]).length(),l=ya.set(i[8],i[9],i[10]).length();r<0&&(a=-a),us.copy(this);let c=1/a,h=1/o,d=1/l;return us.elements[0]*=c,us.elements[1]*=c,us.elements[2]*=c,us.elements[4]*=h,us.elements[5]*=h,us.elements[6]*=h,us.elements[8]*=d,us.elements[9]*=d,us.elements[10]*=d,t.setFromRotationMatrix(us),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=Ki,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),m,g;if(l)m=r/(a-r),g=a*r/(a-r);else if(o===Ki)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===za)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Ki,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i),m,g;if(l)m=1/(a-r),g=a/(a-r);else if(o===Ki)m=-2/(a-r),g=-(a+r)/(a-r);else if(o===za)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};gh.prototype.isMatrix4=!0;var Ht=gh,ya=new G,us=new Ht,j1=new G(0,0,0),Q1=new G(1,1,1),dr=new G,Kl=new G,Ui=new G,Bp=new Ht,zp=new Cs,js=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zp.setFromEuler(this),this.setFromQuaternion(zp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};js.DEFAULT_ORDER="XYZ";var Jo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},e_=0,kp=new G,Ma=new Cs,qs=new Ht,jl=new G,Co=new G,t_=new G,n_=new Cs,Hp=new G(1,0,0),Gp=new G(0,1,0),Vp=new G(0,0,1),Wp={type:"added"},i_={type:"removed"},Sa={type:"childadded",child:null},Zu={type:"childremoved",child:null},Ju=!0,Ku=!0,Nn=class s extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new G,t=new js,n=new Cs,i=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ht},normalMatrix:{value:new St}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=Ju,this.matrixWorldAutoUpdate=Ku,this.matrixWorldNeedsUpdate=!1,this.layers=new Jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ma.setFromAxisAngle(e,t),this.quaternion.multiply(Ma),this}rotateOnWorldAxis(e,t){return Ma.setFromAxisAngle(e,t),this.quaternion.premultiply(Ma),this}rotateX(e){return this.rotateOnAxis(Hp,e)}rotateY(e){return this.rotateOnAxis(Gp,e)}rotateZ(e){return this.rotateOnAxis(Vp,e)}translateOnAxis(e,t){return kp.copy(e).applyQuaternion(this.quaternion),this.position.add(kp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hp,e)}translateY(e){return this.translateOnAxis(Gp,e)}translateZ(e){return this.translateOnAxis(Vp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jl.copy(e):jl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qs.lookAt(Co,jl,this.up):qs.lookAt(jl,Co,this.up),this.quaternion.setFromRotationMatrix(qs),i&&(qs.extractRotation(i.matrixWorld),Ma.setFromRotationMatrix(qs),this.quaternion.premultiply(Ma.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wp),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(i_),Zu.child=e,this.dispatchEvent(Zu),Zu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qs.multiply(e.parent.matrixWorld)),e.applyMatrix4(qs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wp),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,e,t_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,n_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ws('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ju}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ws('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ju=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ws('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ku}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ws('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ku=e}};Nn.DEFAULT_UP=new G(0,1,0);var zt=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},s_={type:"move"},Va=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,n),x=this._getHandJoint(c,g);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(s_)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},s0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},zr={h:0,s:0,l:0};function ju(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Nt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Nt.workingColorSpace){if(e=ef(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ju(a,r,e+1/3),this.g=ju(a,r,e),this.b=ju(a,r,e-1/3)}return Nt.colorSpaceToWorking(this,i),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&pt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:pt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);pt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=s0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):pt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}copyLinearToSRGB(e){return this.r=Oa(e.r),this.g=Oa(e.g),this.b=Oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return Nt.workingToColorSpace(si.copy(this),e),Math.round(Ct(si.r*255,0,255))*65536+Math.round(Ct(si.g*255,0,255))*256+Math.round(Ct(si.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(si.copy(this),t);let n=si.r,i=si.g,r=si.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(si.copy(this),t),e.r=si.r,e.g=si.g,e.b=si.b,e}getStyle(e=hn){Nt.workingToColorSpace(si.copy(this),e);let t=si.r,n=si.g,i=si.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ds),this.setHSL(ds.h+e,ds.s+t,ds.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ds),e.getHSL(zr),ds.s===0&&(ds.h=zr.h),zr.s===0&&(zr.h=ds.h);let n=Ho(ds.h,zr.h,t),i=Ho(ds.s,zr.s,t),r=Ho(ds.l,zr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},si=new Et;Et.NAMES=s0;var gr=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new js,this.environmentIntensity=1,this.environmentRotation=new js,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fs=new G,Ys=new G,Qu=new G,$s=new G,ba=new G,Ea=new G,Xp=new G,ed=new G,td=new G,nd=new G,id=new Qt,sd=new Qt,rd=new Qt,Wa=class s{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),fs.subVectors(e,t),i.cross(fs);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){fs.subVectors(i,t),Ys.subVectors(n,t),Qu.subVectors(e,t);let a=fs.dot(fs),o=fs.dot(Ys),l=fs.dot(Qu),c=Ys.dot(Ys),h=Ys.dot(Qu),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,$s)===null?!1:$s.x>=0&&$s.y>=0&&$s.x+$s.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,$s)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$s.x),l.addScaledVector(a,$s.y),l.addScaledVector(o,$s.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return id.setScalar(0),sd.setScalar(0),rd.setScalar(0),id.fromBufferAttribute(e,t),sd.fromBufferAttribute(e,n),rd.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(id,r.x),a.addScaledVector(sd,r.y),a.addScaledVector(rd,r.z),a}static isFrontFacing(e,t,n,i){return fs.subVectors(n,t),Ys.subVectors(e,t),fs.cross(Ys).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fs.subVectors(this.c,this.b),Ys.subVectors(this.a,this.b),fs.cross(Ys).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;ba.subVectors(i,n),Ea.subVectors(r,n),ed.subVectors(e,n);let l=ba.dot(ed),c=Ea.dot(ed);if(l<=0&&c<=0)return t.copy(n);td.subVectors(e,i);let h=ba.dot(td),d=Ea.dot(td);if(h>=0&&d<=h)return t.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(ba,a);nd.subVectors(e,r);let f=ba.dot(nd),m=Ea.dot(nd);if(m>=0&&f<=m)return t.copy(r);let g=f*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Ea,o);let p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return Xp.subVectors(r,i),o=(d-h)/(d-h+(f-m)),t.copy(i).addScaledVector(Xp,o);let x=1/(p+g+u);return a=g*x,o=u*x,t.copy(n).addScaledVector(ba,a).addScaledVector(Ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ps=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ps.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ps.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ps.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ps):ps.fromBufferAttribute(r,a),ps.applyMatrix4(e.matrixWorld),this.expandByPoint(ps);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ql.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ql.copy(n.boundingBox)),Ql.applyMatrix4(e.matrixWorld),this.union(Ql)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ps),ps.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Po),ec.subVectors(this.max,Po),Ta.subVectors(e.a,Po),wa.subVectors(e.b,Po),Aa.subVectors(e.c,Po),!ad(r_,Ta,wa,Aa,ec)))return!1;fr.subVectors(wa,Ta),pr.subVectors(Aa,wa),kr.subVectors(Ta,Aa);let t=[0,-fr.z,fr.y,0,-pr.z,pr.y,0,-kr.z,kr.y,fr.z,0,-fr.x,pr.z,0,-pr.x,kr.z,0,-kr.x,-fr.y,fr.x,0,-pr.y,pr.x,0,-kr.y,kr.x,0];return ad(t,Ta,wa,Aa,ec)?(tc.crossVectors(fr,pr),t=[tc.x,tc.y,tc.z],ad(t,Ta,wa,Aa,ec)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ps).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ps).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zs=[new G,new G,new G,new G,new G,new G,new G,new G],ps=new G,Ql=new Ps,Ta=new G,wa=new G,Aa=new G,fr=new G,pr=new G,kr=new G,Po=new G,ec=new G,tc=new G,Hr=new G,r_=[1,0,0,0,1,0,0,0,1];function ad(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Hr.fromArray(s,r);let o=i.x*Math.abs(Hr.x)+i.y*Math.abs(Hr.y)+i.z*Math.abs(Hr.z),l=e.dot(Hr),c=t.dot(Hr),h=n.dot(Hr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Dn=new G,nc=new Ee,a_=0,qn=class extends Rs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jd,this.updateRanges=[],this.gpuType=gi,this.version=0,this._normalizationScale=e!==void 0?nu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nc.fromBufferAttribute(this,t),nc.applyMatrix3(e),this.setXY(t,nc.x,nc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix3(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):nf(e,this.array)}};var Xa=class extends qn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qa=class extends qn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pt=class extends qn{constructor(e,t,n){super(new Float32Array(e),t,n)}},o_=new Ps,Io=new G,od=new G,Is=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):o_.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Io.subVectors(e,this.center);let t=Io.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Io,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(od.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Io.copy(e.center).add(od)),this.expandByPoint(Io.copy(e.center).sub(od))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},l_=0,Ji=new Ht,ld=new Nn,Ra=new G,Fi=new Ps,Lo=new Ps,bs=new G,ic=new G,sc=new G,en=class s extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l_++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(I1(e)?qa:Xa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new St().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ji.makeRotationFromQuaternion(e),this.applyMatrix4(Ji),this}rotateX(e){return Ji.makeRotationX(e),this.applyMatrix4(Ji),this}rotateY(e){return Ji.makeRotationY(e),this.applyMatrix4(Ji),this}rotateZ(e){return Ji.makeRotationZ(e),this.applyMatrix4(Ji),this}translate(e,t,n){return Ji.makeTranslation(e,t,n),this.applyMatrix4(Ji),this}scale(e,t,n){return Ji.makeScale(e,t,n),this.applyMatrix4(Ji),this}lookAt(e){return ld.lookAt(e),ld.updateMatrix(),this.applyMatrix4(ld.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ra).negate(),this.translate(Ra.x,Ra.y,Ra.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ps);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Fi.setFromBufferAttribute(r),this.morphTargetsRelative?(ic.addVectors(this.boundingBox.min,Fi.min),sc.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint(ic),this.boundingBox.expandByPoint(sc)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Fi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Lo.setFromBufferAttribute(o),this.morphTargetsRelative?(ic.addVectors(Fi.min,Lo.min),sc.addVectors(Fi.max,Lo.max),Fi.expandByPoint(ic),Fi.expandByPoint(sc)):(Fi.expandByPoint(Lo.min),Fi.expandByPoint(Lo.max))}Fi.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)bs.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(bs));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)bs.fromBufferAttribute(o,c),l&&(Ra.fromBufferAttribute(e,c),bs.add(Ra)),i=Math.max(i,n.distanceToSquared(bs))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new qn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new G,l[I]=new G;let h=new G,d=new G,u=new G,f=new Ee,m=new Ee,g=new Ee,p=new G,x=new G;function y(I,R,k){c[I]=c[R]=c[k]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,k),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,R),g.fromBufferAttribute(r,k),d.sub(h),u.sub(h),m.sub(f),g.sub(f);let C=1/(m.x*g.y-g.x*m.y);isFinite(C)&&(p.copy(d).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(C),x.copy(u).multiplyScalar(m.x).addScaledVector(d,-g.x).multiplyScalar(C),o[I].add(p),o[R].add(p),o[k].add(p),l[I].add(x),l[R].add(x),l[k].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,R=b.length;I<R;++I){let k=b[I],C=k.start,D=k.count;for(let N=C,F=Math.min(e.count,C+D);N<F;N+=3)y(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let M=new G,w=new G,T=new G,_=new G;function S(I){T.fromBufferAttribute(i,I),_.copy(T);let R=o[I];M.copy(R),M.sub(T.multiplyScalar(T.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),w.crossVectors(_,R);let C=w.dot(l[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,C)}for(let I=0,R=n.count;I<R;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new qn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new G,r=new G,a=new G,o=new G,l=new G,c=new G,h=new G,d=new G;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),g=e.getX(u+1),p=e.getX(u+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bs.fromBufferAttribute(e,t),bs.normalize(),e.setXYZ(t,bs.x,bs.y,bs.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let g=0,p=l.length;g<p;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let x=0;x<h;x++)u[m++]=c[f++]}return new qn(u,h,d)}if(this.index===null)return pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ko=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jd,this.updateRanges=[],this.version=0,this.uuid=ir()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function qp(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ir()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var di=new G,Ya=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?nu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)di.fromBufferAttribute(this,t),di.applyMatrix4(e),this.setXYZ(t,di.x,di.y,di.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)di.fromBufferAttribute(this,t),di.applyNormalMatrix(e),this.setXYZ(t,di.x,di.y,di.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)di.fromBufferAttribute(this,t),di.transformDirection(e),this.setXYZ(t,di.x,di.y,di.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){$o("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new qn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$o("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):nf(e,this.data.array)}},cd=new G,c_=new G,h_=new St,bi=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=cd.subVectors(n,t).cross(c_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(cd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||h_.getNormalMatrix(e),i=this.coplanarPoint(cd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},u_=0,gs=class extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=io,this.side=Er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ld,this.blendDst=Dd,this.blendEquation=Kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Ba,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$m,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dc,this.stencilZFail=Dc,this.stencilZPass=Dc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){pt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){pt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new bi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ji=class extends gs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ca,Do=new G,Pa=new G,Ia=new G,La=new Ee,No=new Ee,r0=new Ht,rc=new G,Uo=new G,ac=new G,Yp=new Ee,hd=new Ee,$p=new Ee,Qi=class extends Nn{constructor(e=new ji){if(super(),this.isSprite=!0,this.type="Sprite",Ca===void 0){Ca=new en;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ko(t,5);Ca.setIndex([0,1,2,0,2,3]),Ca.setAttribute("position",new Ya(n,3,0,!1)),Ca.setAttribute("uv",new Ya(n,2,3,!1))}this.geometry=Ca,this.material=e,this.center=new Ee(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pa.setFromMatrixScale(this.matrixWorld),r0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ia.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pa.multiplyScalar(-Ia.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;oc(rc.set(-.5,-.5,0),Ia,a,Pa,i,r),oc(Uo.set(.5,-.5,0),Ia,a,Pa,i,r),oc(ac.set(.5,.5,0),Ia,a,Pa,i,r),Yp.set(0,0),hd.set(1,0),$p.set(1,1);let o=e.ray.intersectTriangle(rc,Uo,ac,!1,Do);if(o===null&&(oc(Uo.set(-.5,.5,0),Ia,a,Pa,i,r),hd.set(0,1),o=e.ray.intersectTriangle(rc,ac,Uo,!1,Do),o===null))return;let l=e.ray.origin.distanceTo(Do);l<e.near||l>e.far||t.push({distance:l,point:Do.clone(),uv:Wa.getInterpolation(Do,rc,Uo,ac,Yp,hd,$p,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function oc(s,e,t,n,i,r){La.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(No.x=r*La.x-i*La.y,No.y=i*La.x+r*La.y):No.copy(La),s.copy(e),s.x+=No.x,s.y+=No.y,s.applyMatrix4(r0)}var Js=new G,ud=new G,lc=new G,cc=new G,$a=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Js)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Js.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Js.copy(this.origin).addScaledVector(this.direction,t),Js.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ud.copy(e).add(t).multiplyScalar(.5),lc.copy(t).sub(e).normalize(),cc.copy(this.origin).sub(ud);let r=e.distanceTo(t)*.5,a=-this.direction.dot(lc),o=cc.dot(this.direction),l=-cc.dot(lc),c=cc.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let g=1/h;d*=g,u*=g,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ud).addScaledVector(lc,u),f}intersectSphere(e,t){if(e.radius<0)return null;Js.subVectors(e.center,this.origin);let n=Js.dot(this.direction),i=Js.dot(Js)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Js)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,m=t.x-a.x,g=t.y-a.y,p=t.z-a.z,x=n.x-a.x,y=n.y-a.y,b=n.z-a.z,M=Math.abs(l),w=Math.abs(c),T=Math.abs(h),_,S,I,R,k,C,D,N,F,V,O,X;if(M>=w&&M>=T?(I=l,C=d,F=m,X=x,l>=0?(_=c,S=h,R=u,k=f,D=g,N=p,V=y,O=b):(_=h,S=c,R=f,k=u,D=p,N=g,V=b,O=y)):w>=T?(I=c,C=u,F=g,X=y,c>=0?(_=h,S=l,R=f,k=d,D=p,N=m,V=b,O=x):(_=l,S=h,R=d,k=f,D=m,N=p,V=x,O=b)):(I=h,C=f,F=p,X=b,h>=0?(_=l,S=c,R=d,k=u,D=m,N=g,V=x,O=y):(_=c,S=l,R=u,k=d,D=g,N=m,V=y,O=x)),I===0)return null;let Y=_/I,J=S/I,pe=1/I,fe=R-Y*C,ke=k-J*C,Z=D-Y*F,te=N-J*F,xe=V-Y*X,He=O-J*X,Me=xe*te-He*Z,Ve=fe*He-ke*xe,xt=Z*ke-te*fe;if(i){if(Me<0||Ve<0||xt<0)return null}else if((Me<0||Ve<0||xt<0)&&(Me>0||Ve>0||xt>0))return null;let Xe=Me+Ve+xt;if(Xe===0)return null;let oe=pe*(Me*C+Ve*F+xt*X);return(Xe>0?oe<0:oe>0)?null:this.at(oe/Xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bn=class extends gs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new js,this.combine=Nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zp=new Ht,Gr=new $a,hc=new Is,Jp=new G,uc=new G,dc=new G,fc=new G,Kp=new G,jp=new G,Qp=new G,pc=new Ee,mc=new Ee,gc=new Ee,dd=new Qt,_c=new Qt,em=new G,xc=new G,je=class extends Nn{constructor(e=new en,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){_c.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(dd.fromBufferAttribute(a[c],t),o?_c.addScaledVector(dd,d):_c.addScaledVector(dd.sub(n),d))}n.add(_c)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(r),Gr.copy(e.ray).recast(e.near),!(hc.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(hc,Jp)===null||Gr.origin.distanceToSquared(Jp)>(e.far-e.near)**2))&&(Zp.copy(r).invert(),Gr.copy(e.ray).applyMatrix4(Zp),!(n.boundingBox!==null&&Gr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gr)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=u.length;m<g;m++){let p=u[m],x=a[p.materialIndex],y=Math.max(p.start,f.start),b=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=y,w=b;M<w;M+=3){let T=o.getX(M),_=o.getX(M+1),S=o.getX(M+2);i=vc(this,x,e,n,c,h,d,T,_,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let p=m,x=g;p<x;p+=3){let y=o.getX(p),b=o.getX(p+1),M=o.getX(p+2);i=vc(this,a,e,n,c,h,d,y,b,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=u.length;m<g;m++){let p=u[m],x=a[p.materialIndex],y=Math.max(p.start,f.start),b=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=y,w=b;M<w;M+=3){let T=M,_=M+1,S=M+2;i=vc(this,x,e,n,c,h,d,T,_,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let p=m,x=g;p<x;p+=3){let y=p,b=p+1,M=p+2;i=vc(this,a,e,n,c,h,d,y,b,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function d_(s,e,t,n,i,r,a,o){let l;if(e.side===mi?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Er,o),l===null)return null;xc.copy(o),xc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(xc);return c<t.near||c>t.far?null:{distance:c,point:xc.clone(),object:s}}function vc(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,uc),s.getVertexAttribute("position",l,dc),s.getVertexAttribute("position",c,fc);let h=d_(s,e,t,n,uc,dc,fc,em);if(h){let d=new G;Wa.getBarycoord(em,uc,dc,fc,d),i&&(s.getVertexAttribute("uv",o,pc),s.getVertexAttribute("uv",l,mc),s.getVertexAttribute("uv",c,gc),h.uv=new Ee().addScaledVector(pc,d.x).addScaledVector(mc,d.y).addScaledVector(gc,d.z)),r&&(s.getVertexAttribute("uv1",o,pc),s.getVertexAttribute("uv1",l,mc),s.getVertexAttribute("uv1",c,gc),h.uv1=new Ee().addScaledVector(pc,d.x).addScaledVector(mc,d.y).addScaledVector(gc,d.z)),a&&(s.getVertexAttribute("normal",o,Kp),s.getVertexAttribute("normal",l,jp),s.getVertexAttribute("normal",c,Qp),h.normal=new G().addScaledVector(Kp,d.x).addScaledVector(jp,d.y).addScaledVector(Qp,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new G,materialIndex:0};Wa.getNormal(uc,dc,fc,u.normal),h.face=u,h.barycoord=d}return h}var jo=class extends Hn{constructor(e=null,t=1,n=1,i,r,a,o,l,c=mn,h=mn,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ls=class extends qn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Da=new Ht,tm=new Ht,yc=[],nm=new Ps,f_=new Ht,Fo=new je,Oo=new Is,_r=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,f_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ps),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Da),nm.copy(e.boundingBox).applyMatrix4(Da),this.boundingBox.union(nm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Is),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Da),Oo.copy(e.boundingSphere).applyMatrix4(Da),this.boundingSphere.union(Oo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Fo.geometry=this.geometry,Fo.material=this.material,Fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oo.copy(this.boundingSphere),Oo.applyMatrix4(n),e.ray.intersectsSphere(Oo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Da),tm.multiplyMatrices(n,Da),Fo.matrixWorld=tm,Fo.raycast(e,yc);for(let a=0,o=yc.length;a<o;a++){let l=yc[a];l.instanceId=r,l.object=this,t.push(l)}yc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new jo(new Float32Array(i*this.count),i,this.count,Mh,gi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Vr=new Is,p_=new Ee(.5,.5),Mc=new G,xr=class{constructor(e=new bi,t=new bi,n=new bi,i=new bi,r=new bi,a=new bi){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ki,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],g=r[9],p=r[10],x=r[11],y=r[12],b=r[13],M=r[14],w=r[15];if(i[0].setComponents(c-a,f-h,x-m,w-y).normalize(),i[1].setComponents(c+a,f+h,x+m,w+y).normalize(),i[2].setComponents(c+o,f+d,x+g,w+b).normalize(),i[3].setComponents(c-o,f-d,x-g,w-b).normalize(),n)i[4].setComponents(l,u,p,M).normalize(),i[5].setComponents(c-l,f-u,x-p,w-M).normalize();else if(i[4].setComponents(c-l,f-u,x-p,w-M).normalize(),t===Ki)i[5].setComponents(c+l,f+u,x+p,w+M).normalize();else if(t===za)i[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(e){Vr.center.set(0,0,0);let t=p_.distanceTo(e.center);return Vr.radius=.7071067811865476+t,Vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Mc.x=i.normal.x>0?e.max.x:e.min.x,Mc.y=i.normal.y>0?e.max.y:e.min.y,Mc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Mc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},im=new Ht,Yc=class s{constructor(){this.coordinateSystem=Ki,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];im.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new xr),n[i].setFromProjectionMatrix(im,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new xr),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Za=class extends gs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$c=new G,Zc=new G,sm=new Ht,Bo=new $a,Sc=new Is,fd=new G,rm=new G,Qo=class extends Nn{constructor(e=new en,t=new Za){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)$c.fromBufferAttribute(t,i-1),Zc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=$c.distanceTo(Zc);e.setAttribute("lineDistance",new Pt(n,1))}else pt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sc.copy(n.boundingSphere),Sc.applyMatrix4(i),Sc.radius+=r,e.ray.intersectsSphere(Sc)===!1)return;sm.copy(i).invert(),Bo.copy(e.ray).applyMatrix4(sm);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let g=f,p=m-1;g<p;g+=c){let x=h.getX(g),y=h.getX(g+1),b=bc(this,e,Bo,l,x,y,g);b&&t.push(b)}if(this.isLineLoop){let g=h.getX(m-1),p=h.getX(f),x=bc(this,e,Bo,l,g,p,m-1);x&&t.push(x)}}else{let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let g=f,p=m-1;g<p;g+=c){let x=bc(this,e,Bo,l,g,g+1,g);x&&t.push(x)}if(this.isLineLoop){let g=bc(this,e,Bo,l,m-1,f,m-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bc(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if($c.fromBufferAttribute(o,i),Zc.fromBufferAttribute(o,r),t.distanceSqToSegment($c,Zc,fd,rm)>n)return;fd.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(fd);if(!(c<e.near||c>e.far))return{distance:c,point:rm.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var vr=class extends gs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},am=new Ht,Sd=new $a,Ec=new Is,Tc=new G,Wr=class extends Nn{constructor(e=new en,t=new vr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ec.copy(n.boundingSphere),Ec.applyMatrix4(i),Ec.radius+=r,e.ray.intersectsSphere(Ec)===!1)return;am.copy(i).invert(),Sd.copy(e.ray).applyMatrix4(am);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=u,g=f;m<g;m++){let p=c.getX(m);Tc.fromBufferAttribute(d,p),om(Tc,p,l,i,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,g=f;m<g;m++)Tc.fromBufferAttribute(d,m),om(Tc,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function om(s,e,t,n,i,r,a){let o=Sd.distanceSqToPoint(s);if(o<t){let l=new G;Sd.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var el=class extends Hn{constructor(e=[],t=tr,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},es=class extends Hn{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qs=class extends Hn{constructor(e,t,n=_s,i,r,a,o=mn,l=mn,c,h=As,d=1){if(h!==As&&h!==Os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ga(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tl=class extends Qs{constructor(e,t=_s,n=tr,i,r,a=mn,o=mn,l,c=As){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nl=class extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Bi=class s extends en{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(d,2));function m(g,p,x,y,b,M,w,T,_,S,I){let R=M/_,k=w/S,C=M/2,D=w/2,N=T/2,F=_+1,V=S+1,O=0,X=0,Y=new G;for(let J=0;J<V;J++){let pe=J*k-D;for(let fe=0;fe<F;fe++){let ke=fe*R-C;Y[g]=ke*y,Y[p]=pe*b,Y[x]=N,c.push(Y.x,Y.y,Y.z),Y[g]=0,Y[p]=0,Y[x]=T>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(fe/_),d.push(1-J/S),O+=1}}for(let J=0;J<S;J++)for(let pe=0;pe<_;pe++){let fe=u+pe+F*J,ke=u+pe+F*(J+1),Z=u+(pe+1)+F*(J+1),te=u+(pe+1)+F*J;l.push(fe,ke,te),l.push(ke,Z,te),X+=6}o.addGroup(f,X,I),f+=X,u+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var il=class s extends en{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new G,h=new Ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Pt(a,3)),this.setAttribute("normal",new Pt(o,3)),this.setAttribute("uv",new Pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},pi=class s extends en{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,g=[],p=n/2,x=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Pt(d,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(f,2));function y(){let M=new G,w=new G,T=0,_=(t-e)/n;for(let S=0;S<=r;S++){let I=[],R=S/r,k=R*(t-e)+e;for(let C=0;C<=i;C++){let D=C/i,N=D*l+o,F=Math.sin(N),V=Math.cos(N);w.x=k*F,w.y=-R*n+p,w.z=k*V,d.push(w.x,w.y,w.z),M.set(F,_,V).normalize(),u.push(M.x,M.y,M.z),f.push(D,1-R),I.push(m++)}g.push(I)}for(let S=0;S<i;S++)for(let I=0;I<r;I++){let R=g[I][S],k=g[I+1][S],C=g[I+1][S+1],D=g[I][S+1];(e>0||I!==0)&&(h.push(R,k,D),T+=3),(t>0||I!==r-1)&&(h.push(k,C,D),T+=3)}c.addGroup(x,T,0),x+=T}function b(M){let w=m,T=new Ee,_=new G,S=0,I=M===!0?e:t,R=M===!0?1:-1;for(let C=1;C<=i;C++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),m++;let k=m;for(let C=0;C<=i;C++){let N=C/i*l+o,F=Math.cos(N),V=Math.sin(N);_.x=I*V,_.y=p*R,_.z=I*F,d.push(_.x,_.y,_.z),u.push(0,R,0),T.x=F*.5+.5,T.y=V*.5*R+.5,f.push(T.x,T.y),m++}for(let C=0;C<i;C++){let D=w+C,N=k+C;M===!0?h.push(N,N+1,D):h.push(N+1,N,D),S+=3}c.addGroup(x,S,M===!0?1:2),x+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var zi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],u=n[i+1]-h,f=(a-h)/u;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new Ee:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,i=[],r=[],a=[],o=new G,l=new Ht;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new G)}r[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ct(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Ct(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ja=class extends zi{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ee){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jc=class extends Ja{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function sf(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,i(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var lm=new G,cm=new G,pd=new sf,md=new sf,gd=new sf,Ds=class extends zi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new G){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(cm.subVectors(i[0],i[1]).add(i[0]),c=cm);let d=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(lm.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=lm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);g<1e-4&&(g=1),m<1e-4&&(m=g),p<1e-4&&(p=g),pd.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,g,p),md.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,g,p),gd.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,g,p)}else this.curveType==="catmullrom"&&(pd.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),md.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),gd.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(pd.calc(l),md.calc(l),gd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new G().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hm(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function m_(s,e){let t=1-s;return t*t*e}function g_(s,e){return 2*(1-s)*s*e}function __(s,e){return s*s*e}function Go(s,e,t,n){return m_(s,e)+g_(s,t)+__(s,n)}function x_(s,e){let t=1-s;return t*t*t*e}function v_(s,e){let t=1-s;return 3*t*t*s*e}function y_(s,e){return 3*(1-s)*s*s*e}function M_(s,e){return s*s*s*e}function Vo(s,e,t,n,i){return x_(s,e)+v_(s,t)+y_(s,n)+M_(s,i)}var sl=class extends zi{constructor(e=new Ee,t=new Ee,n=new Ee,i=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ee){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vo(e,i.x,r.x,a.x,o.x),Vo(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kc=class extends zi{constructor(e=new G,t=new G,n=new G,i=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new G){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vo(e,i.x,r.x,a.x,o.x),Vo(e,i.y,r.y,a.y,o.y),Vo(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rl=class extends zi{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yr=class extends zi{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},al=class extends zi{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Go(e,i.x,r.x,a.x),Go(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},er=class extends zi{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Go(e,i.x,r.x,a.x),Go(e,i.y,r.y,a.y),Go(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ol=class extends zi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(hm(o,l.x,c.x,h.x,d.x),hm(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ee().fromArray(i))}return this}},jc=Object.freeze({__proto__:null,ArcCurve:Jc,CatmullRomCurve3:Ds,CubicBezierCurve:sl,CubicBezierCurve3:Kc,EllipseCurve:Ja,LineCurve:rl,LineCurve3:yr,QuadraticBezierCurve:al,QuadraticBezierCurve3:er,SplineCurve:ol}),Xr=class extends zi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new jc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},qr=class extends Xr{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new rl(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new al(this.currentPoint.clone(),new Ee(e,t),new Ee(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new sl(this.currentPoint.clone(),new Ee(e,t),new Ee(n,i),new Ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ol(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new Ja(e,t,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ns=class extends qr{constructor(e){super(e),this.uuid=ir(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new qr().fromJSON(i))}return this}};function S_(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=a0(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=A_(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,d=l;for(let u=t;u<i;u+=t){let f=s[u],m=s[u+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ll(r,a,t,o,l,c,0),a}function a0(s,e,t,n,i){let r;if(i===B_(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=um(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=um(a/n|0,s[a],s[a+1],r);return r&&Ka(r,r.next)&&(hl(r),r=r.next),r}function Yr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ka(t,t.next)||pn(t.prev,t,t.next)===0)){if(hl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ll(s,e,t,n,i,r,a){if(!s)return;!a&&r&&L_(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?E_(s,n,i,r):b_(s)){e.push(l.i,s.i,c.i),hl(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=T_(Yr(s),e),ll(s,e,t,n,i,r,2)):a===2&&w_(s,e,t,n,i,r):ll(Yr(s),e,t,n,i,r,1);break}}}function b_(s){let e=s.prev,t=s,n=s.next;if(pn(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),d=Math.min(o,l,c),u=Math.max(i,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&zo(i,o,r,l,a,c,m.x,m.y)&&pn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function E_(s,e,t,n){let i=s.prev,r=s,a=s.next;if(pn(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,u=a.y,f=Math.min(o,l,c),m=Math.min(h,d,u),g=Math.max(o,l,c),p=Math.max(h,d,u),x=bd(f,m,e,t,n),y=bd(g,p,e,t,n),b=s.prevZ,M=s.nextZ;for(;b&&b.z>=x&&M&&M.z<=y;){if(b.x>=f&&b.x<=g&&b.y>=m&&b.y<=p&&b!==i&&b!==a&&zo(o,h,l,d,c,u,b.x,b.y)&&pn(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=f&&M.x<=g&&M.y>=m&&M.y<=p&&M!==i&&M!==a&&zo(o,h,l,d,c,u,M.x,M.y)&&pn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=x;){if(b.x>=f&&b.x<=g&&b.y>=m&&b.y<=p&&b!==i&&b!==a&&zo(o,h,l,d,c,u,b.x,b.y)&&pn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=g&&M.y>=m&&M.y<=p&&M!==i&&M!==a&&zo(o,h,l,d,c,u,M.x,M.y)&&pn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function T_(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Ka(n,i)&&l0(n,t,t.next,i)&&cl(n,i)&&cl(i,n)&&(e.push(n.i,t.i,i.i),hl(t),hl(t.next),t=s=i),t=t.next}while(t!==s);return Yr(t)}function w_(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&U_(a,o)){let l=c0(a,o);a=Yr(a,a.next),l=Yr(l,l.next),ll(a,e,t,n,i,r,0),ll(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function A_(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=a0(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(N_(c))}i.sort(R_);for(let r=0;r<i.length;r++)t=C_(i[r],t);return t}function R_(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function C_(s,e){let t=P_(s,e);if(!t)return e;let n=c0(t,s);return Yr(n,n.next),Yr(t,t.next)}function P_(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(Ka(s,t))return t;do{if(Ka(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&o0(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let d=Math.abs(i-t.y)/(n-t.x);cl(t,s)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&I_(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function I_(s,e){return pn(s.prev,s,e.prev)<0&&pn(e.next,s,s.next)<0}function L_(s,e,t,n){let i=s;do i.z===0&&(i.z=bd(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,D_(i)}function D_(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function bd(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function N_(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function o0(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function zo(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&o0(s,e,t,n,i,r,a,o)}function U_(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!F_(s,e)&&(cl(s,e)&&cl(e,s)&&O_(s,e)&&(pn(s.prev,s,e.prev)||pn(s,e.prev,e))||Ka(s,e)&&pn(s.prev,s,s.next)>0&&pn(e.prev,e,e.next)>0)}function pn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ka(s,e){return s.x===e.x&&s.y===e.y}function l0(s,e,t,n){let i=Ac(pn(s,e,t)),r=Ac(pn(s,e,n)),a=Ac(pn(t,n,s)),o=Ac(pn(t,n,e));return!!(i!==r&&a!==o||i===0&&wc(s,t,e)||r===0&&wc(s,n,e)||a===0&&wc(t,s,n)||o===0&&wc(t,e,n))}function wc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ac(s){return s>0?1:s<0?-1:0}function F_(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&l0(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function cl(s,e){return pn(s.prev,s,s.next)<0?pn(s,e,s.next)>=0&&pn(s,s.prev,e)>=0:pn(s,e,s.prev)<0||pn(s,s.next,e)<0}function O_(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function c0(s,e){let t=Ed(s.i,s.x,s.y),n=Ed(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function um(s,e,t,n){let i=Ed(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function hl(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ed(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function B_(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Td=class{static triangulate(e,t,n=2){return S_(e,t,n)}},ms=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];dm(e),fm(n,e);let a=e.length;t.forEach(dm);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,fm(n,t[l]);let o=Td.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function dm(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function fm(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var ja=class s extends en{constructor(e=new Ns([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Pt(i,3)),this.setAttribute("uv",new Pt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:z_,b,M=!1,w,T,_,S;if(x){b=x.getSpacedPoints(h),M=!0,u=!1;let q=x.isCatmullRomCurve3?x.closed:!1;w=x.computeFrenetFrames(h,q),T=new G,_=new G,S=new G}u||(p=0,f=0,m=0,g=0);let I=o.extractPoints(c),R=I.shape,k=I.holes;!ms.isClockWise(R)&&(R=R.reverse());for(let q=0,ne=k.length;q<ne;q++){let ae=k[q];ms.isClockWise(ae)&&(k[q]=ae.reverse())}function D(q){let ae=10000000000000001e-36,Te=q[0];for(let Q=1;Q<=q.length;Q++){let Le=Q%q.length,ze=q[Le],We=ze.x-Te.x,it=ze.y-Te.y,ot=We*We+it*it,W=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(Te.x),Math.abs(Te.y)),bt=ae*W*W;if(ot<=bt){q.splice(Le,1),Q--;continue}Te=ze}}D(R),k.forEach(D);let N=k.length,F=R;for(let q=0;q<N;q++){let ne=k[q];R=R.concat(ne)}function V(q,ne,ae){return ne||mt("ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(ne,ae)}let O=R.length;function X(q,ne,ae){let Te,Q,Le,ze=q.x-ne.x,We=q.y-ne.y,it=ae.x-q.x,ot=ae.y-q.y,W=ze*ze+We*We,bt=ze*ot-We*it;if(Math.abs(bt)>Number.EPSILON){let st=Math.sqrt(W),_t=Math.sqrt(it*it+ot*ot),we=ne.x-We/st,qt=ne.y+ze/st,qe=ae.x-ot/_t,tt=ae.y+it/_t,L=((qe-we)*ot-(tt-qt)*it)/(ze*ot-We*it);Te=we+ze*L-q.x,Q=qt+We*L-q.y;let E=Te*Te+Q*Q;if(E<=2)return new Ee(Te,Q);Le=Math.sqrt(E/2)}else{let st=!1;ze>Number.EPSILON?it>Number.EPSILON&&(st=!0):ze<-Number.EPSILON?it<-Number.EPSILON&&(st=!0):Math.sign(We)===Math.sign(ot)&&(st=!0),st?(Te=-We,Q=ze,Le=Math.sqrt(W)):(Te=ze,Q=We,Le=Math.sqrt(W/2))}return new Ee(Te/Le,Q/Le)}let Y=[];for(let q=0,ne=F.length,ae=ne-1,Te=q+1;q<ne;q++,ae++,Te++)ae===ne&&(ae=0),Te===ne&&(Te=0),Y[q]=X(F[q],F[ae],F[Te]);let J=[],pe,fe=Y.concat();for(let q=0,ne=N;q<ne;q++){let ae=k[q];pe=[];for(let Te=0,Q=ae.length,Le=Q-1,ze=Te+1;Te<Q;Te++,Le++,ze++)Le===Q&&(Le=0),ze===Q&&(ze=0),pe[Te]=X(ae[Te],ae[Le],ae[ze]);J.push(pe),fe=fe.concat(pe)}let ke;if(p===0)ke=ms.triangulateShape(F,k);else{let q=[],ne=[];for(let ae=0;ae<p;ae++){let Te=ae/p,Q=f*Math.cos(Te*Math.PI/2),Le=m*Math.sin(Te*Math.PI/2)+g;for(let ze=0,We=F.length;ze<We;ze++){let it=V(F[ze],Y[ze],Le);Ve(it.x,it.y,-Q),Te===0&&q.push(it)}for(let ze=0,We=N;ze<We;ze++){let it=k[ze];pe=J[ze];let ot=[];for(let W=0,bt=it.length;W<bt;W++){let st=V(it[W],pe[W],Le);Ve(st.x,st.y,-Q),Te===0&&ot.push(st)}Te===0&&ne.push(ot)}}ke=ms.triangulateShape(q,ne)}let Z=ke.length,te=m+g;for(let q=0;q<O;q++){let ne=u?V(R[q],fe[q],te):R[q];M?(_.copy(w.normals[0]).multiplyScalar(ne.x),T.copy(w.binormals[0]).multiplyScalar(ne.y),S.copy(b[0]).add(_).add(T),Ve(S.x,S.y,S.z)):Ve(ne.x,ne.y,0)}for(let q=1;q<=h;q++)for(let ne=0;ne<O;ne++){let ae=u?V(R[ne],fe[ne],te):R[ne];M?(_.copy(w.normals[q]).multiplyScalar(ae.x),T.copy(w.binormals[q]).multiplyScalar(ae.y),S.copy(b[q]).add(_).add(T),Ve(S.x,S.y,S.z)):Ve(ae.x,ae.y,d/h*q)}for(let q=p-1;q>=0;q--){let ne=q/p,ae=f*Math.cos(ne*Math.PI/2),Te=m*Math.sin(ne*Math.PI/2)+g;for(let Q=0,Le=F.length;Q<Le;Q++){let ze=V(F[Q],Y[Q],Te);Ve(ze.x,ze.y,d+ae)}for(let Q=0,Le=k.length;Q<Le;Q++){let ze=k[Q];pe=J[Q];for(let We=0,it=ze.length;We<it;We++){let ot=V(ze[We],pe[We],Te);M?Ve(ot.x,ot.y+b[h-1].y,b[h-1].x+ae):Ve(ot.x,ot.y,d+ae)}}}xe(),He();function xe(){let q=i.length/3;if(u){let ne=0,ae=O*ne;for(let Te=0;Te<Z;Te++){let Q=ke[Te];xt(Q[2]+ae,Q[1]+ae,Q[0]+ae)}ne=h+p*2,ae=O*ne;for(let Te=0;Te<Z;Te++){let Q=ke[Te];xt(Q[0]+ae,Q[1]+ae,Q[2]+ae)}}else{for(let ne=0;ne<Z;ne++){let ae=ke[ne];xt(ae[2],ae[1],ae[0])}for(let ne=0;ne<Z;ne++){let ae=ke[ne];xt(ae[0]+O*h,ae[1]+O*h,ae[2]+O*h)}}n.addGroup(q,i.length/3-q,0)}function He(){let q=i.length/3,ne=0;Me(F,ne),ne+=F.length;for(let ae=0,Te=k.length;ae<Te;ae++){let Q=k[ae];Me(Q,ne),ne+=Q.length}n.addGroup(q,i.length/3-q,1)}function Me(q,ne){let ae=q.length;for(;--ae>=0;){let Te=ae,Q=ae-1;Q<0&&(Q=q.length-1);for(let Le=0,ze=h+p*2;Le<ze;Le++){let We=O*Le,it=O*(Le+1),ot=ne+Te+We,W=ne+Q+We,bt=ne+Q+it,st=ne+Te+it;Xe(ot,W,bt,st)}}}function Ve(q,ne,ae){l.push(q),l.push(ne),l.push(ae)}function xt(q,ne,ae){oe(q),oe(ne),oe(ae);let Te=i.length/3,Q=y.generateTopUV(n,i,Te-3,Te-2,Te-1);j(Q[0]),j(Q[1]),j(Q[2])}function Xe(q,ne,ae,Te){oe(q),oe(ne),oe(Te),oe(ne),oe(ae),oe(Te);let Q=i.length/3,Le=y.generateSideWallUV(n,i,Q-6,Q-3,Q-2,Q-1);j(Le[0]),j(Le[1]),j(Le[3]),j(Le[1]),j(Le[2]),j(Le[3])}function oe(q){i.push(l[q*3+0]),i.push(l[q*3+1]),i.push(l[q*3+2])}function j(q){r.push(q.x),r.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return k_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new jc[i.type]().fromJSON(i)),new s(n,e.options)}},z_={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new Ee(r,a),new Ee(o,l),new Ee(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[i*3],f=e[i*3+1],m=e[i*3+2],g=e[r*3],p=e[r*3+1],x=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ee(a,1-l),new Ee(c,1-d),new Ee(u,1-m),new Ee(g,1-x)]:[new Ee(o,1-l),new Ee(h,1-d),new Ee(f,1-m),new Ee(p,1-x)]}};function k_(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ul=class s extends en{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ct(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new G,u=new Ee,f=new G,m=new G,g=new G,p=0,x=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,x=e[y+1].y-e[y].y,f.x=x*1,f.y=-p,f.z=x*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:p=e[y+1].x-e[y].x,x=e[y+1].y-e[y].y,f.x=x*1,f.y=-p,f.z=x*0,m.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(m)}for(let y=0;y<=t;y++){let b=n+y*h*i,M=Math.sin(b),w=Math.cos(b);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*M,d.y=e[T].y,d.z=e[T].x*w,a.push(d.x,d.y,d.z),u.x=y/t,u.y=T/(e.length-1),o.push(u.x,u.y);let _=l[3*T+0]*M,S=l[3*T+1],I=l[3*T+0]*w;c.push(_,S,I)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){let M=b+y*e.length,w=M,T=M+e.length,_=M+e.length+1,S=M+1;r.push(w,T,S),r.push(_,S,T)}this.setIndex(r),this.setAttribute("position",new Pt(a,3)),this.setAttribute("uv",new Pt(o,2)),this.setAttribute("normal",new Pt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var sn=class s extends en{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,f=[],m=[],g=[],p=[];for(let x=0;x<h;x++){let y=x*u-a;for(let b=0;b<c;b++){let M=b*d-r;m.push(M,-y,0),g.push(0,0,1),p.push(b/o),p.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<o;y++){let b=y+c*x,M=y+c*(x+1),w=y+1+c*(x+1),T=y+1+c*x;f.push(b,M,T),f.push(M,w,T)}this.setIndex(f),this.setAttribute("position",new Pt(m,3)),this.setAttribute("normal",new Pt(g,3)),this.setAttribute("uv",new Pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Qa=class s extends en{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/i,f=new G,m=new Ee;for(let g=0;g<=i;g++){for(let p=0;p<=n;p++){let x=r+p/n*a;f.x=d*Math.cos(x),f.y=d*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let g=0;g<i;g++){let p=g*(n+1);for(let x=0;x<n;x++){let y=x+p,b=y,M=y+n+1,w=y+n+2,T=y+1;o.push(b,M,T),o.push(M,w,T)}}this.setIndex(o),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(c,3)),this.setAttribute("uv",new Pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},$r=class s extends en{constructor(e=new Ns([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Pt(i,3)),this.setAttribute("normal",new Pt(r,3)),this.setAttribute("uv",new Pt(a,2));function c(h){let d=i.length/3,u=h.extractPoints(t),f=u.shape,m=u.holes;ms.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,x=m.length;p<x;p++){let y=m[p];ms.isClockWise(y)===!0&&(m[p]=y.reverse())}let g=ms.triangulateShape(f,m);for(let p=0,x=m.length;p<x;p++){let y=m[p];f=f.concat(y)}for(let p=0,x=f.length;p<x;p++){let y=f[p];i.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let p=0,x=g.length;p<x;p++){let y=g[p],b=y[0]+d,M=y[1]+d,w=y[2]+d;n.push(b,M,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return H_(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function H_(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Ei=class s extends en{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new G,u=new G,f=[],m=[],g=[],p=[];for(let x=0;x<=n;x++){let y=[],b=x/n,M=a+b*o,w=e*Math.cos(M),T=Math.sqrt(e*e-w*w),_=0;x===0&&a===0?_=.5/t:x===n&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let I=S/t,R=i+I*r;d.x=-T*Math.cos(R),d.y=w,d.z=T*Math.sin(R),m.push(d.x,d.y,d.z),u.copy(d).normalize(),g.push(u.x,u.y,u.z),p.push(I+_,1-b),y.push(c++)}h.push(y)}for(let x=0;x<n;x++)for(let y=0;y<t;y++){let b=h[x][y+1],M=h[x][y],w=h[x+1][y],T=h[x+1][y+1];(x!==0||a>0)&&f.push(b,M,T),(x!==n-1||l<Math.PI)&&f.push(M,w,T)}this.setIndex(f),this.setAttribute("position",new Pt(m,3)),this.setAttribute("normal",new Pt(g,3)),this.setAttribute("uv",new Pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var eo=class s extends en{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],u=new G,f=new G,m=new G;for(let g=0;g<=n;g++){let p=a+g/n*o;for(let x=0;x<=i;x++){let y=x/i*r;f.x=(e+t*Math.cos(p))*Math.cos(y),f.y=(e+t*Math.cos(p))*Math.sin(y),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(x/i),d.push(g/n)}}for(let g=1;g<=n;g++)for(let p=1;p<=i;p++){let x=(i+1)*g+p-1,y=(i+1)*(g-1)+p-1,b=(i+1)*(g-1)+p,M=(i+1)*g+p;l.push(x,y,M),l.push(y,b,M)}this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Us=class s extends en{constructor(e=new er(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,l=new G,c=new Ee,h=new G,d=[],u=[],f=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new Pt(d,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(f,2));function g(){for(let b=0;b<t;b++)p(b);p(r===!1?t:0),y(),x()}function p(b){h=e.getPointAt(b/t,h);let M=a.normals[b],w=a.binormals[b];for(let T=0;T<=i;T++){let _=T/i*Math.PI*2,S=Math.sin(_),I=-Math.cos(_);l.x=I*M.x+S*w.x,l.y=I*M.y+S*w.y,l.z=I*M.z+S*w.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function x(){for(let b=1;b<=t;b++)for(let M=1;M<=i;M++){let w=(i+1)*(b-1)+(M-1),T=(i+1)*b+(M-1),_=(i+1)*b+M,S=(i+1)*(b-1)+M;m.push(w,T,S),m.push(T,_,S)}}function y(){for(let b=0;b<=t;b++)for(let M=0;M<=i;M++)c.x=b/t,c.y=M/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new jc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ta(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(pm(i))i.isRenderTargetTexture?(pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(pm(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function ri(s){let e={};for(let t=0;t<s.length;t++){let n=ta(s[t]);for(let i in n)e[i]=n[i]}return e}function pm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function G_(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function rf(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}var h0={clone:ta,merge:ri},V_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,W_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ki=class extends gs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V_,this.fragmentShader=W_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ta(e.uniforms),this.uniformsGroups=G_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Et().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(i.value);break;case"v3":this.uniforms[n].value=new G().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Qt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new St().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ht().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qc=class extends ki{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ts=class extends gs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tu,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new js,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var eh=class extends gs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},th=class extends gs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Na(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Rc(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Mr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nh=class extends Mr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vd,endingEnd:vd}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case yd:r=e,o=2*t-n;break;case Md:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yd:a=e,l=2*n-t;break;case Md:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),g=m*m,p=g*m,x=-u*p+2*u*g-u*m,y=(1+u)*p+(-1.5-2*u)*g+(-.5+u)*m+1,b=(-1-f)*p+(1.5+f)*g+.5*m,M=f*p-f*g;for(let w=0;w!==o;++w)r[w]=x*a[h+w]+y*a[c+w]+b*a[l+w]+M*a[d+w];return r}},ih=class extends Mr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},sh=class extends Mr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},rh=class extends Mr{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-t)/(i-t),g=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*g+a[l+p]*m;return r}let u=o*2,f=e-1;for(let m=0;m!==o;++m){let g=a[c+m],p=a[l+m],x=f*u+m*2,y=d[x],b=d[x+1],M=e*u+m*2,w=h[M],T=h[M+1],_=q_(n,t,y,w,i);r[m]=u0(_,g,b,T,p)}return r}};function u0(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function X_(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function q_(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=u0(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=X_(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Hi=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Na(t,this.TimeBufferType),this.values=Na(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Na(e.times,Array),values:Na(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Rc(e.settings)&&(n.settings={inTangents:Na(e.settings.inTangents,Array),outTangents:Na(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ih(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Wo:t=this.InterpolantFactoryMethodDiscrete;break;case Vc:t=this.InterpolantFactoryMethodLinear;break;case Lc:t=this.InterpolantFactoryMethodSmooth;break;case xd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return pt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wo;case this.InterpolantFactoryMethodLinear:return Vc;case this.InterpolantFactoryMethodSmooth:return Lc;case this.InterpolantFactoryMethodBezier:return xd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Rc(this.settings)&&(mm(this.settings.inTangents,e),mm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Rc(this.settings)&&(gm(this.settings.inTangents,e),gm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(mt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(mt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){mt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){mt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&D1(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){mt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Lc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let g=t[d+m];if(g!==t[u+m]||g!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Rc(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function mm(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function gm(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Hi.prototype.ValueTypeName="";Hi.prototype.TimeBufferType=Float32Array;Hi.prototype.ValueBufferType=Float32Array;Hi.prototype.DefaultInterpolation=Vc;var Sr=class extends Hi{constructor(e,t,n){super(e,t,n)}};Sr.prototype.ValueTypeName="bool";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=Wo;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var ah=class extends Hi{constructor(e,t,n,i){super(e,t,n,i)}};ah.prototype.ValueTypeName="color";var oh=class extends Hi{constructor(e,t,n,i){super(e,t,n,i)}};oh.prototype.ValueTypeName="number";var lh=class extends Mr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Cs.slerpFlat(r,0,a,c-o,a,c,l);return r}},dl=class extends Hi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new lh(this.times,this.values,this.getValueSize(),e)}};dl.prototype.ValueTypeName="quaternion";dl.prototype.InterpolantFactoryMethodSmooth=void 0;var br=class extends Hi{constructor(e,t,n){super(e,t,n)}};br.prototype.ValueTypeName="string";br.prototype.ValueBufferType=Array;br.prototype.DefaultInterpolation=Wo;br.prototype.InterpolantFactoryMethodLinear=void 0;br.prototype.InterpolantFactoryMethodSmooth=void 0;var ch=class extends Hi{constructor(e,t,n,i){super(e,t,n,i)}};ch.prototype.ValueTypeName="vector";var hh=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},d0=new hh,uh=class{constructor(e){this.manager=e!==void 0?e:d0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};uh.DEFAULT_MATERIAL_NAME="__DEFAULT";var dh=class extends Nn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var _d=new Ht,_m=new G,xm=new G,fh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=wi,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_m.setFromMatrixPosition(e.matrixWorld),t.position.copy(_m),xm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){_d.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_d,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===za||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(_d)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cc=new G,Pc=new Cs,Es=new G,fl=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cc,Pc,Es),Es.x===1&&Es.y===1&&Es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cc,Pc,Es.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Cc,Pc,Es),Es.x===1&&Es.y===1&&Es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cc,Pc,Es.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},mr=new G,vm=new Ee,ym=new Ee,Qn=class extends fl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ha*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ko*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ha*2*Math.atan(Math.tan(ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mr.x,mr.y).multiplyScalar(-e/mr.z),mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mr.x,mr.y).multiplyScalar(-e/mr.z)}getViewSize(e,t){return this.getViewBounds(e,vm,ym),t.subVectors(ym,vm)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ko*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var pl=class extends fl{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wd=class extends fh{constructor(){super(new pl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zr=class extends dh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new wd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ua=-90,Fa=1,to=class extends Nn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Qn(Ua,Fa,e,t);i.layers=this.layers,this.add(i);let r=new Qn(Ua,Fa,e,t);r.layers=this.layers,this.add(r);let a=new Qn(Ua,Fa,e,t);a.layers=this.layers,this.add(a);let o=new Qn(Ua,Fa,e,t);o.layers=this.layers,this.add(o);let l=new Qn(Ua,Fa,e,t);l.layers=this.layers,this.add(l);let c=new Qn(Ua,Fa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ki)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===za)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ph=class extends Qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var af="\\[\\]\\.:\\/",Y_=new RegExp("["+af+"]","g"),of="[^"+af+"]",$_="[^"+af.replace("\\.","")+"]",Z_=/((?:WC+[\/:])*)/.source.replace("WC",of),J_=/(WCOD+)?/.source.replace("WCOD",$_),K_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",of),j_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",of),Q_=new RegExp("^"+Z_+J_+K_+j_+"$"),ex=["material","materials","bones","map"],Ic=["__proto__","constructor","prototype"],Ad=class{constructor(e,t,n){let i=n||an.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},an=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Y_,"")}static parseTrackName(e){let t=Q_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);ex.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ic.includes(n)||Ic.includes(t.objectIndex)||Ic.includes(i)||Ic.includes(r)){mt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){mt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){mt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){mt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){mt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){mt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;mt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){mt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};an.Composite=Ad;an.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};an.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};an.prototype.GetterByBindingType=[an.prototype._getValue_direct,an.prototype._getValue_array,an.prototype._getValue_arrayElement,an.prototype._getValue_toArray];an.prototype.SetterByBindingTypeAndVersioning=[[an.prototype._setValue_direct,an.prototype._setValue_direct_setNeedsUpdate,an.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[an.prototype._setValue_array,an.prototype._setValue_array_setNeedsUpdate,an.prototype._setValue_array_setMatrixWorldNeedsUpdate],[an.prototype._setValue_arrayElement,an.prototype._setValue_arrayElement_setNeedsUpdate,an.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[an.prototype._setValue_fromArray,an.prototype._setValue_fromArray_setNeedsUpdate,an.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var u3=new Float32Array(1);var ff=class ff{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};ff.prototype.isMatrix2=!0;var Rd=ff,Mm=new Ee,mh=class{constructor(e=new Ee(1/0,1/0),t=new Ee(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mm.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mm).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var ml=class{constructor(){this.type="ShapePath",this.color=new Et,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new qr,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,a){return this.currentPath.bezierCurveTo(e,t,n,i,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,d=c.length;for(let u=0,f=d-1;u<d;f=u++){let m=c[u],g=c[f];m.y>l.y!=g.y>l.y&&l.x<(g.x-m.x)*(l.y-m.y)/(g.y-m.y)+m.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new Ee);if(e(h,l))return h;let d=h.y,u=[],f=l.length;for(let m=0;m<f;m++){let g=l[m],p=l[(m+1)%f];if(g.y>d!=p.y>d){let x=g.x+(d-g.y)*(p.x-g.x)/(p.y-g.y);u.push(x)}}return u.length>1&&(u.sort((m,g)=>m-g),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(pt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=ms.area(c);if(h===0)continue;let d=new mh;for(let u=0;u<c.length;u++)d.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:t(c,d),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let d=l-1;d>=0;d--){let u=r[d];if(u.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Ns;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new qr;h.curves=l.subPath.curves,c.holes.push(h)}return a}};function lf(s,e,t,n){let i=tx(n);switch(t){case Yd:return s*e;case Mh:return s*e/i.components*i.byteLength;case Sh:return s*e/i.components*i.byteLength;case wr:return s*e*2/i.components*i.byteLength;case bh:return s*e*2/i.components*i.byteLength;case $d:return s*e*3/i.components*i.byteLength;case vs:return s*e*4/i.components*i.byteLength;case Eh:return s*e*4/i.components*i.byteLength;case vl:case yl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ml:case Sl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case wh:case Rh:return Math.max(s,16)*Math.max(e,8)/4;case Th:case Ah:return Math.max(s,8)*Math.max(e,8)/2;case Ch:case Ph:case Lh:case Dh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ih:case bl:case Nh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Uh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Oh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Bh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case zh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case kh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Hh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Gh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Vh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Wh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Xh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case qh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Yh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case $h:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Zh:case Jh:case Kh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case jh:case Qh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case El:case eu:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tx(s){switch(s){case wi:case Vd:return{byteLength:1,components:1};case so:case Wd:case xs:return{byteLength:2,components:1};case vh:case yh:return{byteLength:2,components:4};case _s:case xh:case gi:return{byteLength:4,components:1};case Xd:case qd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function N0(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function ax(s){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=s.HALF_FLOAT;else if(h instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=s.SHORT;else if(h instanceof Uint32Array)m=s.UNSIGNED_INT;else if(h instanceof Int32Array)m=s.INT;else if(h instanceof Int8Array)m=s.BYTE;else if(h instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,d);else{u.sort(i);let f=0;for(let m=1;m<u.length;m++){let g=u[f],p=u[m];p.start<=g.start+g.count+1?g.count=Math.max(g.count,p.start+p.count-g.start):(++f,u[f]=p)}u.length=f+1;for(let m=0,g=u.length;m<g;m++){let p=u[m];s.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var ox=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lx=`#ifdef USE_ALPHAHASH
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
#endif`,cx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ux=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fx=`#ifdef USE_AOMAP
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
#endif`,px=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mx=`#ifdef USE_BATCHING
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
#endif`,gx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_x=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yx=`#ifdef USE_IRIDESCENCE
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
#endif`,Mx=`#ifdef USE_BUMPMAP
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
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Px=`#define PI 3.141592653589793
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
} // validated`,Ix=`vec3 transformedNormal = objectNormal;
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
#endif`,Lx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ux=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ox=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yx=`#ifdef USE_GRADIENTMAP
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
}`,$x=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jx=`#ifdef USE_ANISOTROPY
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
#endif`,Qx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iv=`PhysicalMaterial material;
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
#endif`,sv=`uniform sampler2D dfgLUT;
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
}`,rv=`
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
#endif`,av=`#if defined( RE_IndirectDiffuse )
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
#endif`,ov=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gv=`#if defined( USE_POINTS_UV )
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
#endif`,_v=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sv=`#ifdef USE_MORPHTARGETS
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
#endif`,bv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ev=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cv=`#ifdef USE_NORMALMAP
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
#endif`,Pv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Iv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ov=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xv=`float getShadowMask() {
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
}`,qv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yv=`#ifdef USE_SKINNING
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
#endif`,$v=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zv=`#ifdef USE_SKINNING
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
#endif`,Jv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ey=`#ifdef USE_TRANSMISSION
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
#endif`,ty=`#ifdef USE_TRANSMISSION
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ay=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,oy=`uniform sampler2D t2D;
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cy=`uniform float backgroundBlurriness;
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
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`#include <common>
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
}`,fy=`#if DEPTH_PACKING == 3200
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
}`,py=`#define DISTANCE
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
}`,my=`#define DISTANCE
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_y=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`uniform float scale;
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
}`,vy=`uniform vec3 diffuse;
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
}`,yy=`#include <common>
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
}`,My=`uniform vec3 diffuse;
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
}`,Sy=`#define LAMBERT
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
}`,by=`#define LAMBERT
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
}`,Ey=`#define MATCAP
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
}`,Ty=`#define MATCAP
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
}`,wy=`#define NORMAL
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
}`,Ay=`#define NORMAL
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
}`,Ry=`#define PHONG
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
}`,Cy=`#define PHONG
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
}`,Py=`#define STANDARD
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
}`,Iy=`#define STANDARD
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
}`,Ly=`#define TOON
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
}`,Dy=`#define TOON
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
}`,Ny=`uniform float size;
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
}`,Uy=`uniform vec3 diffuse;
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
}`,Fy=`#include <common>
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
}`,Oy=`uniform vec3 color;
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
}`,By=`uniform float rotation;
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
}`,zy=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:ox,alphahash_pars_fragment:lx,alphamap_fragment:cx,alphamap_pars_fragment:hx,alphatest_fragment:ux,alphatest_pars_fragment:dx,aomap_fragment:fx,aomap_pars_fragment:px,batching_pars_vertex:mx,batching_vertex:gx,begin_vertex:_x,beginnormal_vertex:xx,bsdfs:vx,iridescence_fragment:yx,bumpmap_pars_fragment:Mx,clipping_planes_fragment:Sx,clipping_planes_pars_fragment:bx,clipping_planes_pars_vertex:Ex,clipping_planes_vertex:Tx,color_fragment:wx,color_pars_fragment:Ax,color_pars_vertex:Rx,color_vertex:Cx,common:Px,defaultnormal_vertex:Ix,displacementmap_pars_vertex:Lx,displacementmap_vertex:Dx,emissivemap_fragment:Nx,emissivemap_pars_fragment:Ux,colorspace_fragment:Fx,colorspace_pars_fragment:Ox,envmap_fragment:Bx,envmap_common_pars_fragment:zx,envmap_pars_fragment:kx,envmap_pars_vertex:Hx,envmap_physical_pars_fragment:jx,envmap_vertex:Gx,fog_vertex:Vx,fog_pars_vertex:Wx,fog_fragment:Xx,fog_pars_fragment:qx,gradientmap_pars_fragment:Yx,lightmap_pars_fragment:$x,lights_lambert_fragment:Zx,lights_lambert_pars_fragment:Jx,lights_pars_begin:Kx,lights_toon_fragment:Qx,lights_toon_pars_fragment:ev,lights_phong_fragment:tv,lights_phong_pars_fragment:nv,lights_physical_fragment:iv,lights_physical_pars_fragment:sv,lights_fragment_begin:rv,lights_fragment_maps:av,lights_fragment_end:ov,lightprobes_pars_fragment:lv,logdepthbuf_fragment:cv,logdepthbuf_pars_fragment:hv,logdepthbuf_pars_vertex:uv,logdepthbuf_vertex:dv,map_fragment:fv,map_pars_fragment:pv,map_particle_fragment:mv,map_particle_pars_fragment:gv,metalnessmap_fragment:_v,metalnessmap_pars_fragment:xv,morphinstance_vertex:vv,morphcolor_vertex:yv,morphnormal_vertex:Mv,morphtarget_pars_vertex:Sv,morphtarget_vertex:bv,normal_fragment_begin:Ev,normal_fragment_maps:Tv,normal_pars_fragment:wv,normal_pars_vertex:Av,normal_vertex:Rv,normalmap_pars_fragment:Cv,clearcoat_normal_fragment_begin:Pv,clearcoat_normal_fragment_maps:Iv,clearcoat_pars_fragment:Lv,iridescence_pars_fragment:Dv,opaque_fragment:Nv,packing:Uv,premultiplied_alpha_fragment:Fv,project_vertex:Ov,dithering_fragment:Bv,dithering_pars_fragment:zv,roughnessmap_fragment:kv,roughnessmap_pars_fragment:Hv,shadowmap_pars_fragment:Gv,shadowmap_pars_vertex:Vv,shadowmap_vertex:Wv,shadowmask_pars_fragment:Xv,skinbase_vertex:qv,skinning_pars_vertex:Yv,skinning_vertex:$v,skinnormal_vertex:Zv,specularmap_fragment:Jv,specularmap_pars_fragment:Kv,tonemapping_fragment:jv,tonemapping_pars_fragment:Qv,transmission_fragment:ey,transmission_pars_fragment:ty,uv_pars_fragment:ny,uv_pars_vertex:iy,uv_vertex:sy,worldpos_vertex:ry,background_vert:ay,background_frag:oy,backgroundCube_vert:ly,backgroundCube_frag:cy,cube_vert:hy,cube_frag:uy,depth_vert:dy,depth_frag:fy,distance_vert:py,distance_frag:my,equirect_vert:gy,equirect_frag:_y,linedashed_vert:xy,linedashed_frag:vy,meshbasic_vert:yy,meshbasic_frag:My,meshlambert_vert:Sy,meshlambert_frag:by,meshmatcap_vert:Ey,meshmatcap_frag:Ty,meshnormal_vert:wy,meshnormal_frag:Ay,meshphong_vert:Ry,meshphong_frag:Cy,meshphysical_vert:Py,meshphysical_frag:Iy,meshtoon_vert:Ly,meshtoon_frag:Dy,points_vert:Ny,points_frag:Uy,shadow_vert:Fy,shadow_frag:Oy,sprite_vert:By,sprite_frag:zy},Rl=class extends Oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new el(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Bi(5,5,5),r=new ki({name:"CubemapFromEquirect",uniforms:ta(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mi,blending:Jr});r.uniforms.tEquirect.value=t;let a=new je(i,r),o=t.minFilter;return t.minFilter===Qr&&(t.minFilter=fi),new to(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},ru=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new to(1,10,null),this._boxMesh=new je(new Bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===tr||e.mapping===Tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=p0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=f0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=p0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=f0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function au(s,e,t){return new Rl(s,{minFilter:Qr,generateMipmaps:e,type:xs,colorSpace:Xo,depthBuffer:t})}function lo(s,e,t){return new ki({name:s,uniforms:e,vertexShader:It.cube_vert,fragmentShader:t,side:mi,blending:Jr,depthTest:!1,depthWrite:!1})}function f0(s){return lo(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function p0(s){return lo(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ky=256,m0=256,Hy=512,gf=class{constructor(e){this._cubeMapGenerator=new ru(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Tl(6/r),16),ky),o=Math.min(2*a,m0),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=au(a,!1,!1),n.texture.minFilter=fi);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Gy());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===tr||e.mapping===Tr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Tl(i),m0),Hy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=au(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Gy(){return lo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var $e={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},zs={basic:{uniforms:ri([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:ri([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:ri([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:ri([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:ri([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new Et(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:ri([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:ri([$e.points,$e.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:ri([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:ri([$e.common,$e.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:ri([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:ri([$e.sprite,$e.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distance:{uniforms:ri([$e.common,$e.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distance_vert,fragmentShader:It.distance_frag},shadow:{uniforms:ri([$e.lights,$e.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};zs.physical={uniforms:ri([zs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};var iu={r:0,b:0,g:0},Vy=new Ht,U0=new St;U0.set(-1,0,0,0,1,0,0,0,1);function Wy(s,e,t,n,i,r){let a=new Et(0),o=i===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,m=null;function g(w){let T=w.isScene===!0?w.background:null;if(T&&T.isTexture){let _=T.mapping;(_===tr||_===Tr||_===_l||_===xl)&&w.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(w):T=e.get(T)}return T}function p(w){let T=w.background,_=f.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(w,_));let S=w.backgroundBlurriness;if(_.texture!==T||_.version!==T.pmremVersion||_.blurriness!==S){let I=T.image;if(!(I&&(T.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new gf(s)),_.renderTarget=m.fromTexture(T,S,_.renderTarget),_.texture!==T&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),T.addEventListener("dispose",_.onTextureDispose),_.texture=T),_.version=T.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function x(w){let T=!1,_=g(w);_===null?b(a,o):_&&_.isColor&&(b(_,1),T=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(w,T){let _=g(T);_&&_.isCubeTexture?(c===void 0&&(c=new je(new Bi(1,1,1),new ki({name:"BackgroundCubeMaterial",uniforms:ta(zs.backgroundCube.uniforms),vertexShader:zs.backgroundCube.vertexShader,fragmentShader:zs.backgroundCube.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vy.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(U0),c.material.toneMapped=Nt.getTransfer(_.colorSpace)!==Yt,(h!==_||d!==_.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new je(new sn(2,2),new ki({name:"BackgroundMaterial",uniforms:ta(zs.background.uniforms),vertexShader:zs.background.vertexShader,fragmentShader:zs.background.fragmentShader,side:Er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Nt.getTransfer(_.colorSpace)!==Yt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function b(w,T){w.getRGB(iu,rf(s)),t.buffers.color.setClear(iu.r,iu.g,iu.b,T,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(w,T=1){a.set(w),o=T,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,b(a,o)},render:x,addToRenderList:y,dispose:M}}function Xy(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(k,C,D,N,F){let V=!1,O=d(k,N,D,C);r!==O&&(r=O,c(r.object)),V=f(k,N,D,F),V&&m(k,N,D,F),F!==null&&e.update(F,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(k,C,D,N),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return s.createVertexArray()}function c(k){return s.bindVertexArray(k)}function h(k){return s.deleteVertexArray(k)}function d(k,C,D,N){let F=N.wireframe===!0,V=n[C.id];V===void 0&&(V={},n[C.id]=V);let O=k.isInstancedMesh===!0?k.id:0,X=V[O];X===void 0&&(X={},V[O]=X);let Y=X[D.id];Y===void 0&&(Y={},X[D.id]=Y);let J=Y[F];return J===void 0&&(J=u(l()),Y[F]=J),J}function u(k){let C=[],D=[],N=[];for(let F=0;F<t;F++)C[F]=0,D[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:N,object:k,attributes:{},index:null}}function f(k,C,D,N){let F=r.attributes,V=C.attributes,O=0,X=D.getAttributes();for(let Y in X)if(X[Y].location>=0){let pe=F[Y],fe=V[Y];if(fe===void 0&&(Y==="instanceMatrix"&&k.instanceMatrix&&(fe=k.instanceMatrix),Y==="instanceColor"&&k.instanceColor&&(fe=k.instanceColor)),pe===void 0||pe.attribute!==fe||fe&&pe.data!==fe.data)return!0;O++}return r.attributesNum!==O||r.index!==N}function m(k,C,D,N){let F={},V=C.attributes,O=0,X=D.getAttributes();for(let Y in X)if(X[Y].location>=0){let pe=V[Y];pe===void 0&&(Y==="instanceMatrix"&&k.instanceMatrix&&(pe=k.instanceMatrix),Y==="instanceColor"&&k.instanceColor&&(pe=k.instanceColor));let fe={};fe.attribute=pe,pe&&pe.data&&(fe.data=pe.data),F[Y]=fe,O++}r.attributes=F,r.attributesNum=O,r.index=N}function g(){let k=r.newAttributes;for(let C=0,D=k.length;C<D;C++)k[C]=0}function p(k){x(k,0)}function x(k,C){let D=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;D[k]=1,N[k]===0&&(s.enableVertexAttribArray(k),N[k]=1),F[k]!==C&&(s.vertexAttribDivisor(k,C),F[k]=C)}function y(){let k=r.newAttributes,C=r.enabledAttributes;for(let D=0,N=C.length;D<N;D++)C[D]!==k[D]&&(s.disableVertexAttribArray(D),C[D]=0)}function b(k,C,D,N,F,V,O){O===!0?s.vertexAttribIPointer(k,C,D,F,V):s.vertexAttribPointer(k,C,D,N,F,V)}function M(k,C,D,N){g();let F=N.attributes,V=D.getAttributes(),O=C.defaultAttributeValues;for(let X in V){let Y=V[X];if(Y.location>=0){let J=F[X];if(J===void 0&&(X==="instanceMatrix"&&k.instanceMatrix&&(J=k.instanceMatrix),X==="instanceColor"&&k.instanceColor&&(J=k.instanceColor)),J!==void 0){let pe=J.normalized,fe=J.itemSize,ke=e.get(J);if(ke===void 0)continue;let Z=ke.buffer,te=ke.type,xe=ke.bytesPerElement,He=te===s.INT||te===s.UNSIGNED_INT||J.gpuType===xh;if(J.isInterleavedBufferAttribute){let Me=J.data,Ve=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,xt=J.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Xe=0;Xe<Y.locationSize;Xe++)x(Y.location+Xe,Me.meshPerAttribute);k.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Xe=0;Xe<Y.locationSize;Xe++)p(Y.location+Xe);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Xe=0;Xe<Y.locationSize;Xe++)b(Y.location+Xe,fe/Y.locationSize,te,pe,Ve*xe,(xt+fe/Y.locationSize*Xe)*xe,He)}else{if(J.isInstancedBufferAttribute){for(let Me=0;Me<Y.locationSize;Me++)x(Y.location+Me,J.meshPerAttribute);k.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Me=0;Me<Y.locationSize;Me++)p(Y.location+Me);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Me=0;Me<Y.locationSize;Me++)b(Y.location+Me,fe/Y.locationSize,te,pe,fe*xe,fe/Y.locationSize*Me*xe,He)}}else if(O!==void 0){let pe=O[X];if(pe!==void 0)switch(pe.length){case 2:s.vertexAttrib2fv(Y.location,pe);break;case 3:s.vertexAttrib3fv(Y.location,pe);break;case 4:s.vertexAttrib4fv(Y.location,pe);break;default:s.vertexAttrib1fv(Y.location,pe)}}}}y()}function w(){I();for(let k in n){let C=n[k];for(let D in C){let N=C[D];for(let F in N){let V=N[F];for(let O in V)h(V[O].object),delete V[O];delete N[F]}}delete n[k]}}function T(k){if(n[k.id]===void 0)return;let C=n[k.id];for(let D in C){let N=C[D];for(let F in N){let V=N[F];for(let O in V)h(V[O].object),delete V[O];delete N[F]}}delete n[k.id]}function _(k){for(let C in n){let D=n[C];for(let N in D){let F=D[N];if(F[k.id]===void 0)continue;let V=F[k.id];for(let O in V)h(V[O].object),delete V[O];delete F[k.id]}}}function S(k){for(let C in n){let D=n[C],N=k.isInstancedMesh===!0?k.id:0,F=D[N];if(F!==void 0){for(let V in F){let O=F[V];for(let X in O)h(O[X].object),delete O[X];delete F[V]}delete D[N],Object.keys(D).length===0&&delete n[C]}}}function I(){R(),a=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:g,enableAttribute:p,disableUnusedAttributes:y}}function qy(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yy(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==vs&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===xs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==wi&&_!==gi&&!S&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(pt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:M,maxSamples:w,samples:T}}function $y(s){let e=this,t=null,n=0,i=!1,r=!1,a=new bi,o=new St,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,g=d.clipIntersection,p=d.clipShadows,x=s.get(d);if(!i||m===null||m.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,b=y*4,M=x.clippingState||null;l.value=M,M=h(m,u,b,f);for(let w=0;w!==b;++w)M[w]=t[w];x.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,m){let g=d!==null?d.length:0,p=null;if(g!==0){if(p=l.value,m!==!0||p===null){let x=f+g*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<x)&&(p=new Float32Array(x));for(let b=0,M=f;b!==g;++b,M+=4)a.copy(d[b]).applyMatrix4(y,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}var g0=256,Zy=3,Jy=20,F0=256,O0=16,Ky=3,jy=new G,Qy=new Et,ao=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ru(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=jy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(Qy));let p=new to(n,i,h);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,e.background=g,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(g0,Tl(e))}_fromTexture(e,t){e.mapping===tr||e.mapping===Tr?this._setSize(e.image.length===0?g0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=au(e,!1,!1),n=Math.log2(e)-Zy;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=au(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=e2(),this._integrationMaterial=t2());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/O0);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Ky)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(F0*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=n2());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function e2(){return lo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${F0}u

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
	`)}function t2(){return lo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:O0}},`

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
	`)}function n2(){return lo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jy}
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
	`)}function i2(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===_l||f===xl)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let g=new Rl(m.height);return g.fromEquirectangularTexture(s,u),e.set(u,g),u.addEventListener("dispose",c),o(g.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===_l||f===xl,g=f===tr||f===Tr;if(m||g){let p=t.get(u),x=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new ao(s)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return m&&y&&y.height>0||g&&y&&l(y)?(n===null&&(n=new ao(s)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===_l?u.mapping=tr:f===xl&&(u.mapping=Tr),u}function l(u){let f=0,m=6;for(let g=0;g<m;g++)u[g]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function s2(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ws("WebGLRenderer: "+n+" extension not supported."),i}}}function r2(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);let g=r.get(m);g&&(e.remove(g),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,g){return i[g.id]!==void 0||(g.addEventListener("dispose",o),i[g.id]=new WeakRef(g),a.register(g,g.id,g),t.memory.geometries++),g}function h(m){let g=m.attributes;for(let p in g)e.update(g[p],s.ARRAY_BUFFER)}function d(m){let g=m.index,p=m.attributes.position,x=0;if(p===void 0)return;let y=g!==null?g.count:p.count-1,b=p.count>=65535?qa:Xa,M=new b(Math.ceil(y/3)*6,1),w=M.array;if(g!==null){let _=g.array;x=g.version;for(let S=0,I=0;S<y;S+=3){let R=_[S+0],k=_[S+1],C=_[S+2];w[I++]=R,w[I++]=k,w[I++]=k,w[I++]=C,w[I++]=C,w[I++]=R}}else{x=p.version;for(let _=0,S=0;_<y;_+=3){let I=_+0,R=_+1,k=_+2;w[S++]=I,w[S++]=R,w[S++]=R,w[S++]=k,w[S++]=k,w[S++]=I}}M.version=x;let T=r.get(m);T&&e.remove(T),r.set(m,M)}function u(m){let g=r.get(m);if(g){let p=m.index;p!==null&&g.version<p.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in i){let g=i[m].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function a2(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let g=0;for(let p=0;p<f;p++)g+=u[p];t.update(g,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function o2(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:mt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function l2(s,e,t){let n=new WeakMap,i=new Qt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let I=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),g===!0&&(b=3);let M=o.attributes.position.count*b,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*w*4*d),_=new Zo(T,M,w,d);_.type=gi,_.needsUpdate=!0;let S=b*4;for(let R=0;R<d;R++){let k=p[R],C=x[R],D=y[R],N=M*w*4*R;for(let F=0;F<k.count;F++){let V=F*S;f===!0&&(i.fromBufferAttribute(k,F),T[N+V+0]=i.x,T[N+V+1]=i.y,T[N+V+2]=i.z,T[N+V+3]=0),m===!0&&(i.fromBufferAttribute(C,F),T[N+V+4]=i.x,T[N+V+5]=i.y,T[N+V+6]=i.z,T[N+V+7]=0),g===!0&&(i.fromBufferAttribute(D,F),T[N+V+8]=i.x,T[N+V+9]=i.y,T[N+V+10]=i.z,T[N+V+11]=D.itemSize===4?i.w:1)}}u={count:d,texture:_,size:new Ee(M,w)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function c2(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var h2={[Ud]:"LINEAR_TONE_MAPPING",[Fd]:"REINHARD_TONE_MAPPING",[Od]:"CINEON_TONE_MAPPING",[jr]:"ACES_FILMIC_TONE_MAPPING",[zd]:"AGX_TONE_MAPPING",[kd]:"NEUTRAL_TONE_MAPPING",[Bd]:"CUSTOM_TONE_MAPPING"};function u2(s,e,t,n,i,r){let a=new Oi(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new en;h.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Pt([0,2,0,0,2,0],2));let d=new Qc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new je(h,d),f=new pl(-1,1,1,-1,0,1),m=null,g=null,p=!1,x,y=null,b=[],M=!1,w=performance.now();this.setSize=function(T,_){a.setSize(T,_),o!==null&&o.setSize(T,_),l!==null&&l.setSize(T,_);for(let S=0;S<b.length;S++){let I=b[S];I.setSize&&I.setSize(T,_)}},this.setEffects=function(T){b=T,M=b.length>0&&b[0].isRenderPass===!0;let _=a.width,S=a.height;b.length>0&&o===null&&(o=new Oi(_,S,{type:xs,depthBuffer:!1,stencilBuffer:!1}),l=new Oi(_,S,{type:xs,depthBuffer:!1,stencilBuffer:!1}));let I=i===!0&&b.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Qs(_,S),r===!0&&(c.format=Os,c.type=ea)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<b.length;R++){let k=b[R];k.setSize&&k.setSize(_,S),I&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(T,_){if(p||T.toneMapping===Fs&&b.length===0)return!1;if(y=_,_!==null){let S=_.width,I=_.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return M===!1&&T.setRenderTarget(a),x=T.toneMapping,T.toneMapping=Fs,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=x,p=!0;let _=performance.now(),S=(_-w)/1e3;w=_;let I=a,R=o;for(let k=0;k<b.length;k++){let C=b[k];C.enabled!==!1&&(C.render(T,R,I,S),C.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(m!==T.outputColorSpace||g!==T.toneMapping){m=T.outputColorSpace,g=T.toneMapping,d.defines={},Nt.getTransfer(m)===Yt&&(d.defines.SRGB_TRANSFER="");let k=h2[g];k&&(d.defines[k]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,T.setRenderTarget(y),T.render(u,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var B0=new Hn,z0=new Qs(1,1),k0=new tl(1),H0=new Zo,G0=new qc,V0=new el,_0=[],x0=[],v0=new Float32Array(16),y0=new Float32Array(9),M0=new Float32Array(4);function co(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=_0[i];if(r===void 0&&(r=new Float32Array(i),_0[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Gn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Vn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ou(s,e){let t=x0[e];t===void 0&&(t=new Int32Array(e),x0[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function d2(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function f2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gn(t,e))return;s.uniform2fv(this.addr,e),Vn(t,e)}}function p2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gn(t,e))return;s.uniform3fv(this.addr,e),Vn(t,e)}}function m2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gn(t,e))return;s.uniform4fv(this.addr,e),Vn(t,e)}}function g2(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Vn(t,e)}else{if(Gn(t,n))return;M0.set(n),s.uniformMatrix2fv(this.addr,!1,M0),Vn(t,n)}}function _2(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Vn(t,e)}else{if(Gn(t,n))return;y0.set(n),s.uniformMatrix3fv(this.addr,!1,y0),Vn(t,n)}}function x2(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Vn(t,e)}else{if(Gn(t,n))return;v0.set(n),s.uniformMatrix4fv(this.addr,!1,v0),Vn(t,n)}}function v2(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function y2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gn(t,e))return;s.uniform2iv(this.addr,e),Vn(t,e)}}function M2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gn(t,e))return;s.uniform3iv(this.addr,e),Vn(t,e)}}function S2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gn(t,e))return;s.uniform4iv(this.addr,e),Vn(t,e)}}function b2(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function E2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gn(t,e))return;s.uniform2uiv(this.addr,e),Vn(t,e)}}function T2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gn(t,e))return;s.uniform3uiv(this.addr,e),Vn(t,e)}}function w2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gn(t,e))return;s.uniform4uiv(this.addr,e),Vn(t,e)}}function lu(s){return s.version===0&&(s.compareFunction=Kd,s.needsUpdate=!0),s}function A2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=lu(z0):r=B0,t.setTexture2D(e||r,i)}function R2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||G0,i)}function C2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=lu(k0):r=V0,t.setTextureCube(e||r,i)}function P2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||H0,i)}function I2(s){switch(s){case 5126:return d2;case 35664:return f2;case 35665:return p2;case 35666:return m2;case 35674:return g2;case 35675:return _2;case 35676:return x2;case 5124:case 35670:return v2;case 35667:case 35671:return y2;case 35668:case 35672:return M2;case 35669:case 35673:return S2;case 5125:return b2;case 36294:return E2;case 36295:return T2;case 36296:return w2;case 35678:case 36198:case 36298:case 36306:case 35682:return A2;case 35679:case 36299:case 36307:return R2;case 35680:case 36300:case 36308:case 36293:return C2;case 36289:case 36303:case 36311:case 36292:return P2}}function L2(s,e){s.uniform1fv(this.addr,e)}function D2(s,e){let t=co(e,this.size,2);s.uniform2fv(this.addr,t)}function N2(s,e){let t=co(e,this.size,3);s.uniform3fv(this.addr,t)}function U2(s,e){let t=co(e,this.size,4);s.uniform4fv(this.addr,t)}function F2(s,e){let t=co(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function O2(s,e){let t=co(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function B2(s,e){let t=co(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function z2(s,e){s.uniform1iv(this.addr,e)}function k2(s,e){s.uniform2iv(this.addr,e)}function H2(s,e){s.uniform3iv(this.addr,e)}function G2(s,e){s.uniform4iv(this.addr,e)}function V2(s,e){s.uniform1uiv(this.addr,e)}function W2(s,e){s.uniform2uiv(this.addr,e)}function X2(s,e){s.uniform3uiv(this.addr,e)}function q2(s,e){s.uniform4uiv(this.addr,e)}function Y2(s,e,t){let n=this.cache,i=e.length,r=ou(t,i);Gn(n,r)||(s.uniform1iv(this.addr,r),Vn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=lu(z0):a=B0;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function $2(s,e,t){let n=this.cache,i=e.length,r=ou(t,i);Gn(n,r)||(s.uniform1iv(this.addr,r),Vn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||G0,r[a])}function Z2(s,e,t){let n=this.cache,i=e.length,r=ou(t,i);Gn(n,r)||(s.uniform1iv(this.addr,r),Vn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=lu(k0):a=V0;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function J2(s,e,t){let n=this.cache,i=e.length,r=ou(t,i);Gn(n,r)||(s.uniform1iv(this.addr,r),Vn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||H0,r[a])}function K2(s){switch(s){case 5126:return L2;case 35664:return D2;case 35665:return N2;case 35666:return U2;case 35674:return F2;case 35675:return O2;case 35676:return B2;case 5124:case 35670:return z2;case 35667:case 35671:return k2;case 35668:case 35672:return H2;case 35669:case 35673:return G2;case 5125:return V2;case 36294:return W2;case 36295:return X2;case 36296:return q2;case 35678:case 36198:case 36298:case 36306:case 35682:return Y2;case 35679:case 36299:case 36307:return $2;case 35680:case 36300:case 36308:case 36293:return Z2;case 36289:case 36303:case 36311:case 36292:return J2}}var _f=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=I2(t.type)}},xf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=K2(t.type)}},vf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},pf=/(\w+)(\])?(\[|\.)?/g;function S0(s,e){s.seq.push(e),s.map[e.id]=e}function j2(s,e,t){let n=s.name,i=n.length;for(pf.lastIndex=0;;){let r=pf.exec(n),a=pf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){S0(t,c===void 0?new _f(o,s,e):new xf(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new vf(o),S0(t,d)),t=d}}}var ro=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);j2(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function b0(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Q2=37297,eM=0;function tM(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var E0=new St;function nM(s){Nt._getMatrix(E0,Nt.workingColorSpace,s);let e=`mat3( ${E0.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(s)){case qo:return[e,"LinearTransferOETF"];case Yt:return[e,"sRGBTransferOETF"];default:return pt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function T0(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+tM(s.getShaderSource(e),o)}else return r}function iM(s,e){let t=nM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sM={[Ud]:"Linear",[Fd]:"Reinhard",[Od]:"Cineon",[jr]:"ACESFilmic",[zd]:"AgX",[kd]:"Neutral",[Bd]:"Custom"};function rM(s,e){let t=sM[e];return t===void 0?(pt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var su=new G;function aM(){Nt.getLuminanceCoefficients(su);let s=su.x.toFixed(4),e=su.y.toFixed(4),t=su.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Al).join(`
`)}function lM(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cM(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Al(s){return s!==""}function w0(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function A0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hM=/^[ \t]*#include +<([\w\d./]+)>/gm;function yf(s){return s.replace(hM,uM)}function uM(s,e){let t=It[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yf(t)}var dM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function R0(s){return s.replace(dM,fM)}function fM(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function C0(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var pM={[gl]:"SHADOWMAP_TYPE_PCF",[no]:"SHADOWMAP_TYPE_VSM"};function mM(s){return pM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gM={[Tr]:"ENVMAP_MODE_REFRACTION"};function _M(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":gM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xM={[Nd]:"ENVMAP_BLENDING_MULTIPLY",[Vm]:"ENVMAP_BLENDING_MIX",[Wm]:"ENVMAP_BLENDING_ADD"};function vM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":xM[s.combine]||"ENVMAP_BLENDING_NONE"}function yM(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=mM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_M(t),d=vM(t),u=oM(t),f=lM(r),m=i.createProgram(),g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Al).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Al).join(`
`),p.length>0&&(p+=`
`)):(g=[C0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Al).join(`
`),p=[C0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fs?"#define TONE_MAPPING":"",t.toneMapping!==Fs?It.tonemapping_pars_fragment:"",t.toneMapping!==Fs?rM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,iM("linearToOutputTexel",t.outputColorSpace),aM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Al).join(`
`)),a=yf(a),a=w0(a,t),a=A0(a,t),o=yf(o),o=w0(o,t),o=A0(o,t),a=R0(a),o=R0(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Qd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=x+g+a,b=x+p+o,M=b0(i,i.VERTEX_SHADER,y),w=b0(i,i.FRAGMENT_SHADER,b);i.attachShader(m,M),i.attachShader(m,w),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function T(R){if(s.debug.checkShaderErrors){let k=i.getProgramInfoLog(m)||"",C=i.getShaderInfoLog(M)||"",D=i.getShaderInfoLog(w)||"",N=k.trim(),F=C.trim(),V=D.trim(),O=!0,X=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,M,w);else{let Y=T0(i,M,"vertex"),J=T0(i,w,"fragment");mt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+Y+`
`+J)}else N!==""?pt("WebGLProgram: Program Info Log:",N):(F===""||V==="")&&(X=!1);X&&(R.diagnostics={runnable:O,programLog:N,vertexShader:{log:F,prefix:g},fragmentShader:{log:V,prefix:p}})}i.deleteShader(M),i.deleteShader(w),_=new ro(i,m),S=cM(i,m)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(m,Q2)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=eM++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=w,this}var MM=0,Mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sf(e),t.set(e,n)),n}},Sf=class{constructor(e){this.id=MM++,this.code=e,this.usedTimes=0}};function SM(s){return s===wr||s===bl||s===El}function bM(s,e,t,n,i,r){let a=new Jo,o=new Mf,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,S,I,R,k,C){let D=R.fog,N=k.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=e.get(_.envMap||F,V),X=u[_.type],Y=n.precision;_.precision!==null&&(Y=n.getMaxPrecision(_.precision),Y!==_.precision&&pt("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));let J=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,pe=J!==void 0?J.length:0,fe=0;N.morphAttributes.position!==void 0&&(fe=1),N.morphAttributes.normal!==void 0&&(fe=2),N.morphAttributes.color!==void 0&&(fe=3);let ke,Z,te,xe;if(X){let Pe=zs[X];ke=Pe.vertexShader,Z=Pe.fragmentShader}else{ke=_.vertexShader,Z=_.fragmentShader;let Pe=o.getVertexShaderStage(_),dt=o.getFragmentShaderStage(_);o.update(_,Pe,dt),te=Pe.id,xe=dt.id}let He=s.getRenderTarget(),Me=s.state.buffers.depth.getReversed(),Ve=k.isInstancedMesh===!0,xt=k.isBatchedMesh===!0,Xe=!!_.map,oe=!!_.matcap,j=!!O,q=j&&O.isPMREMTexture===!0,ne=!!_.aoMap,ae=!!_.lightMap,Te=!!_.bumpMap&&_.wireframe===!1,Q=!!_.normalMap,Le=!!_.displacementMap,ze=!!_.emissiveMap,We=!!_.metalnessMap,it=!!_.roughnessMap,ot=_.anisotropy>0,W=_.clearcoat>0,bt=_.diffuseRoughness>0,st=_.dispersion>0,_t=_.retroreflectivity>0,we=_.iridescence>0,qt=_.sheen>0,qe=_.transmission>0,tt=ot&&!!_.anisotropyMap,L=W&&!!_.clearcoatMap,E=W&&!!_.clearcoatNormalMap,K=W&&!!_.clearcoatRoughnessMap,ve=bt&&!!_.diffuseRoughnessMap,he=we&&!!_.iridescenceMap,Ne=we&&!!_.iridescenceThicknessMap,Ue=qt&&!!_.sheenColorMap,le=qt&&!!_.sheenRoughnessMap,re=!!_.specularMap,Ie=!!_.specularColorMap,Ze=!!_.specularIntensityMap,z=qe&&!!_.transmissionMap,ee=qe&&!!_.thicknessMap,me=!!_.gradientMap,Se=!!_.alphaMap,Fe=_.alphaTest>0,Ce=!!_.alphaHash,Ke=!!_.extensions,ue=Fs;_.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(ue=s.toneMapping);let nt=q?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ge={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:ke,fragmentShader:Z,defines:_.defines,customVertexShaderID:te,customFragmentShaderID:xe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:xt,batchingColor:xt&&k._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&k.instanceColor!==null,instancingMorph:Ve&&k.morphTexture!==null,outputColorSpace:He===null?s.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:Nt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Xe,matcap:oe,envMap:j,envMapMode:j&&O.mapping,envMapPMREM:q,envMapMaxLod:q?nt.length-1:null,envMapSize:q?nt[0].width:null,aoMap:ne,lightMap:ae,bumpMap:Te,normalMap:Q,displacementMap:Le,emissiveMap:ze,normalMapObjectSpace:Q&&_.normalMapType===Ym,normalMapTangentSpace:Q&&_.normalMapType===tu,packedNormalMap:Q&&_.normalMapType===tu&&SM(_.normalMap.format),metalnessMap:We,roughnessMap:it,anisotropy:ot,anisotropyMap:tt,clearcoat:W,clearcoatMap:L,clearcoatNormalMap:E,clearcoatRoughnessMap:K,diffuseRoughness:bt,diffuseRoughnessMap:ve,dispersion:st,retroreflection:_t,iridescence:we,iridescenceMap:he,iridescenceThicknessMap:Ne,sheen:qt,sheenColorMap:Ue,sheenRoughnessMap:le,specularMap:re,specularColorMap:Ie,specularIntensityMap:Ze,transmission:qe,transmissionMap:z,thicknessMap:ee,gradientMap:me,opaque:_.transparent===!1&&_.blending===io&&_.alphaToCoverage===!1,alphaMap:Se,alphaTest:Fe,alphaHash:Ce,combine:_.combine,mapUv:Xe&&f(_.map.channel),aoMapUv:ne&&f(_.aoMap.channel),lightMapUv:ae&&f(_.lightMap.channel),bumpMapUv:Te&&f(_.bumpMap.channel),normalMapUv:Q&&f(_.normalMap.channel),displacementMapUv:Le&&f(_.displacementMap.channel),emissiveMapUv:ze&&f(_.emissiveMap.channel),metalnessMapUv:We&&f(_.metalnessMap.channel),roughnessMapUv:it&&f(_.roughnessMap.channel),anisotropyMapUv:tt&&f(_.anisotropyMap.channel),clearcoatMapUv:L&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:he&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:le&&f(_.sheenRoughnessMap.channel),specularMapUv:re&&f(_.specularMap.channel),specularColorMapUv:Ie&&f(_.specularColorMap.channel),specularIntensityMapUv:Ze&&f(_.specularIntensityMap.channel),transmissionMapUv:z&&f(_.transmissionMap.channel),thicknessMapUv:ee&&f(_.thicknessMap.channel),alphaMapUv:Se&&f(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Q||ot),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!N.attributes.uv&&(Xe||Se),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&Q===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:fe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:ue,decodeVideoTexture:Xe&&_.map.isVideoTexture===!0&&Nt.getTransfer(_.map.colorSpace)===Yt,decodeVideoTextureEmissive:ze&&_.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(_.emissiveMap.colorSpace)===Yt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ti,flipSided:_.side===mi,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ke&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&_.extensions.multiDraw===!0||xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function g(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)S.push(I),S.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(p(S,_),x(S,_)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function x(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let S=u[_.type],I;if(S){let R=zs[S];I=h0.clone(R.uniforms)}else I=_.uniforms;return I}function b(_,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new yM(s,S,_,i),c.push(I),h.set(S,I)),I}function M(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:T}}function EM(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function TM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function P0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function I0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,g,p,x){let y=s[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:g,renderOrder:u.renderOrder,z:p,group:x},s[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=m,y.materialVariant=a(u),y.groupOrder=g,y.renderOrder=u.renderOrder,y.z=p,y.group=x),e++,y}function l(u,f,m,g,p,x,y){y.reversedDepth===!0&&(p=-p);let b=o(u,f,m,g,p,x);m.transmission>0?n.push(b):m.transparent===!0?i.push(b):t.push(b)}function c(u,f,m,g,p,x){let y=o(u,f,m,g,p,x);m.transmission>0?n.unshift(y):m.transparent===!0?i.unshift(y):t.unshift(y)}function h(u,f){t.length>1&&t.sort(u||TM),n.length>1&&n.sort(f||P0),i.length>1&&i.sort(f||P0)}function d(){for(let u=e,f=s.length;u<f;u++){let m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function wM(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new I0,s.set(n,[a])):i>=r.length?(a=new I0,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function AM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Et};break;case"SpotLight":t={position:new G,direction:new G,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":t={color:new Et,position:new G,halfWidth:new G,halfHeight:new G};break}return s[e.id]=t,t}}}function RM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var CM=0;function PM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function IM(s){let e=new AM,t=RM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,r=new Ht,a=new Ht;function o(c){let h=0,d=0,u=0,f=0,m=0,g=0,p=0,x=0,y=0,b=0,M=0,w=0,T=0,_=0,S=0,I=0;c.sort(PM);for(let k=0,C=c.length;k<C;k++){let D=c[k],N=D.color,F=D.intensity,V=D.distance,O=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===wr?O=D.shadow.map.texture:O=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=N.r*F,d+=N.g*F,u+=N.b*F;else if(D.isSunLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Y=D.shadow,J=t.get(D);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[m]=J,n.sunShadowMap[m]=O;let pe=Y.getViewportCount();for(let fe=0;fe<pe;fe++)n.sunShadowMatrix[g+fe]=Y.getMatrix(fe),n.sunShadowCascade[g+fe]=Y._cascadeData[fe];g+=pe,m++}n.sun[f]=X,f++}else if(D.isDirectionalLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Y=D.shadow,J=t.get(D);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,n.directionalShadow[p]=J,n.directionalShadowMap[p]=O,n.directionalShadowMatrix[p]=D.shadow.matrix,w++}n.directional[p]=X,p++}else if(D.isSpotLight){let X=e.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(N).multiplyScalar(F),X.distance=V,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,n.spot[y]=X;let Y=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,Y.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[y]=Y.matrix,D.castShadow){let J=t.get(D);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,n.spotShadow[y]=J,n.spotShadowMap[y]=O,_++}y++}else if(D.isRectAreaLight){let X=e.get(D);X.color.copy(N).multiplyScalar(F),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),n.rectArea[b]=X,b++}else if(D.isPointLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){let Y=D.shadow,J=t.get(D);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,J.shadowCameraNear=Y.camera.near,J.shadowCameraFar=Y.camera.far,n.pointShadow[x]=J,n.pointShadowMap[x]=O,n.pointShadowMatrix[x]=D.shadow.matrix,T++}n.point[x]=X,x++}else if(D.isHemisphereLight){let X=e.get(D);X.skyColor.copy(D.color).multiplyScalar(F),X.groundColor.copy(D.groundColor).multiplyScalar(F),n.hemi[M]=X,M++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$e.LTC_FLOAT_1,n.rectAreaLTC2=$e.LTC_FLOAT_2):(n.rectAreaLTC1=$e.LTC_HALF_1,n.rectAreaLTC2=$e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==x||R.spotLength!==y||R.rectAreaLength!==b||R.hemiLength!==M||R.numSunShadows!==m||R.numDirectionalShadows!==w||R.numPointShadows!==T||R.numSpotShadows!==_||R.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=p,n.spot.length=y,n.rectArea.length=b,n.point.length=x,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,R.sunLength=f,R.directionalLength=p,R.pointLength=x,R.spotLength=y,R.rectAreaLength=b,R.hemiLength=M,R.numSunShadows=m,R.numDirectionalShadows=w,R.numPointShadows=T,R.numSpotShadows=_,R.numSpotMaps=S,n.version=CM++)}function l(c,h){let d=0,u=0,f=0,m=0,g=0,p=0,x=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let M=c[y];if(M.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(x),d++}else if(M.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(x),u++}else if(M.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(x),m++}else if(M.isRectAreaLight){let w=n.rectArea[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),a.identity(),r.copy(M.matrixWorld),r.premultiply(x),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),f++}else if(M.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(x),p++}}}return{setup:o,setupView:l,state:n}}function L0(s){let e=new IM(s),t=[],n=[],i=[];function r(d){h.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function LM(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new L0(s),e.set(i,[o])):r>=a.length?(o=new L0(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var DM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NM=`uniform sampler2D shadow_pass;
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
}`,UM=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],FM=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],D0=new Ht,wl=new G,mf=new G;function OM(s,e,t){let n=new xr,i=new Ee,r=new Ee,a=new Qt,o=new eh,l=new th,c={},h=t.maxTextureSize,d={[Er]:mi,[mi]:Er,[Ti]:Ti},u=new ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:DM,fragmentShader:NM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new en;m.setAttribute("position",new qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new je(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gl;let x=this.type;this.render=function(T,_,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Em&&(pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gl);let I=s.getRenderTarget(),R=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),C=s.state;C.setBlending(Jr),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let D=x!==this.type;D&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(F=>F.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,F=T.length;N<F;N++){let V=T[N],O=V.shadow;if(O===void 0){pt("WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let X=O.getFrameExtents();i.multiply(X),r.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/X.x),i.x=r.x*X.x,O.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/X.y),i.y=r.y*X.y,O.mapSize.y=r.y));let Y=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=Y,O.map===null||D===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===no){if(V.isPointLight){pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Oi(i.x,i.y,{format:wr,type:xs,minFilter:fi,magFilter:fi,generateMipmaps:!1}),O.map.texture.name=V.name+".shadowMap",O.map.depthTexture=new Qs(i.x,i.y,gi),O.map.depthTexture.name=V.name+".shadowMapDepth",O.map.depthTexture.format=As,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=mn,O.map.depthTexture.magFilter=mn}else V.isPointLight?(O.map=new Rl(i.x),O.map.depthTexture=new tl(i.x,_s)):(O.map=new Oi(i.x,i.y),O.map.depthTexture=new Qs(i.x,i.y,_s)),O.map.depthTexture.name=V.name+".shadowMap",O.map.depthTexture.format=As,this.type===gl?(O.map.depthTexture.compareFunction=Y?Jd:Zd,O.map.depthTexture.minFilter=fi,O.map.depthTexture.magFilter=fi):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=mn,O.map.depthTexture.magFilter=mn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);let J=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();V.isPointLight!==!0&&O.updateMatrices(V,S);let pe=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:S.layers;for(let fe=0;fe<J;fe++){let ke=O.getCamera(fe);if(V.isPointLight){let Z=O.camera,te=O.matrix,xe=V.distance||Z.far;xe!==Z.far&&(Z.far=xe,Z.updateProjectionMatrix()),wl.setFromMatrixPosition(V.matrixWorld),Z.position.copy(wl),mf.copy(Z.position),mf.add(UM[fe]),Z.up.copy(FM[fe]),Z.lookAt(mf),Z.updateMatrixWorld(),te.makeTranslation(-wl.x,-wl.y,-wl.z),D0.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),O._frustum.setFromProjectionMatrix(D0,Z.coordinateSystem,Z.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,fe),s.clear();else{fe===0&&(s.setRenderTarget(O.map),s.clear());let Z=O.getViewport(fe);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),C.viewport(a)}n=O.getFrustum(fe),M(_,S,ke,V,pe,this.type)}O.isPointLightShadow!==!0&&this.type===no&&y(O,S),O.needsUpdate=!1}x=this.type,p.needsUpdate=!1,s.setRenderTarget(I,R,k)};function y(T,_){let S=e.update(g);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Oi(i.x,i.y,{format:wr,type:xs}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(_,null,S,u,g,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(_,null,S,f,g,null)}function b(T,_,S,I){let R=null,k=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(k!==void 0)R=k;else if(R=S.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let C=R.uuid,D=_.uuid,N=c[C];N===void 0&&(N={},c[C]=N);let F=N[D];F===void 0&&(F=R.clone(),N[D]=F,_.addEventListener("dispose",w)),R=F}if(R.visible=_.visible,R.wireframe=_.wireframe,I===no?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:d[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let C=s.properties.get(R);C.light=S}return R}function M(T,_,S,I,R,k){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&k===no)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let N=e.update(T),F=T.material;if(Array.isArray(F)){let V=N.groups;for(let O=0,X=V.length;O<X;O++){let Y=V[O],J=F[Y.materialIndex];if(J&&J.visible){let pe=b(T,J,I,k);T.onBeforeShadow(s,T,_,S,N,pe,Y),s.renderBufferDirect(S,null,N,pe,T,Y),T.onAfterShadow(s,T,_,S,N,pe,Y)}}}else if(F.visible){let V=b(T,F,I,k);T.onBeforeShadow(s,T,_,S,N,V,null),s.renderBufferDirect(S,null,N,V,T,null),T.onAfterShadow(s,T,_,S,N,V,null)}}let D=T.children;for(let N=0,F=D.length;N<F;N++)M(D[N],_,S,I,R,k)}function w(T){T.target.removeEventListener("dispose",w);for(let S in c){let I=c[S],R=T.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function BM(s,e){function t(){let z=!1,ee=new Qt,me=null,Se=new Qt(0,0,0,0);return{setMask:function(Fe){me!==Fe&&!z&&(s.colorMask(Fe,Fe,Fe,Fe),me=Fe)},setLocked:function(Fe){z=Fe},setClear:function(Fe,Ce,Ke,ue,nt){nt===!0&&(Fe*=ue,Ce*=ue,Ke*=ue),ee.set(Fe,Ce,Ke,ue),Se.equals(ee)===!1&&(s.clearColor(Fe,Ce,Ke,ue),Se.copy(ee))},reset:function(){z=!1,me=null,Se.set(-1,0,0,0)}}}function n(){let z=!1,ee=!1,me=null,Se=null,Fe=null;return{setReversed:function(Ce){if(ee!==Ce){let Ke=e.get("EXT_clip_control");Ce?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),ee=Ce;let ue=Fe;Fe=null,this.setClear(ue)}},getReversed:function(){return ee},setTest:function(Ce){Ce?Me(s.DEPTH_TEST):Ve(s.DEPTH_TEST)},setMask:function(Ce){me!==Ce&&!z&&(s.depthMask(Ce),me=Ce)},setFunc:function(Ce){if(ee&&(Ce=i0[Ce]),Se!==Ce){switch(Ce){case Nc:s.depthFunc(s.NEVER);break;case Uc:s.depthFunc(s.ALWAYS);break;case Fc:s.depthFunc(s.LESS);break;case Ba:s.depthFunc(s.LEQUAL);break;case Oc:s.depthFunc(s.EQUAL);break;case Bc:s.depthFunc(s.GEQUAL);break;case zc:s.depthFunc(s.GREATER);break;case kc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Se=Ce}},setLocked:function(Ce){z=Ce},setClear:function(Ce){Fe!==Ce&&(Fe=Ce,ee&&(Ce=1-Ce),s.clearDepth(Ce))},reset:function(){z=!1,me=null,Se=null,Fe=null,ee=!1}}}function i(){let z=!1,ee=null,me=null,Se=null,Fe=null,Ce=null,Ke=null,ue=null,nt=null;return{setTest:function(Ge){z||(Ge?Me(s.STENCIL_TEST):Ve(s.STENCIL_TEST))},setMask:function(Ge){ee!==Ge&&!z&&(s.stencilMask(Ge),ee=Ge)},setFunc:function(Ge,Pe,dt){(me!==Ge||Se!==Pe||Fe!==dt)&&(s.stencilFunc(Ge,Pe,dt),me=Ge,Se=Pe,Fe=dt)},setOp:function(Ge,Pe,dt){(Ce!==Ge||Ke!==Pe||ue!==dt)&&(s.stencilOp(Ge,Pe,dt),Ce=Ge,Ke=Pe,ue=dt)},setLocked:function(Ge){z=Ge},setClear:function(Ge){nt!==Ge&&(s.clearStencil(Ge),nt=Ge)},reset:function(){z=!1,ee=null,me=null,Se=null,Fe=null,Ce=null,Ke=null,ue=null,nt=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],g=null,p=!1,x=null,y=null,b=null,M=null,w=null,T=null,_=null,S=new Et(0,0,0),I=0,R=!1,k=null,C=null,D=null,N=null,F=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,X=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(Y)[1]),O=X>=1):Y.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),O=X>=2);let J=null,pe={},fe=s.getParameter(s.SCISSOR_BOX),ke=s.getParameter(s.VIEWPORT),Z=new Qt().fromArray(fe),te=new Qt().fromArray(ke);function xe(z,ee,me,Se){let Fe=new Uint8Array(4),Ce=s.createTexture();s.bindTexture(z,Ce),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ke=0;Ke<me;Ke++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(ee,0,s.RGBA,1,1,Se,0,s.RGBA,s.UNSIGNED_BYTE,Fe):s.texImage2D(ee+Ke,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Fe);return Ce}let He={};He[s.TEXTURE_2D]=xe(s.TEXTURE_2D,s.TEXTURE_2D,1),He[s.TEXTURE_CUBE_MAP]=xe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[s.TEXTURE_2D_ARRAY]=xe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),He[s.TEXTURE_3D]=xe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(s.DEPTH_TEST),a.setFunc(Ba),Q(!1),Le(Cd),Me(s.CULL_FACE),ae(Jr);function Me(z){h[z]!==!0&&(s.enable(z),h[z]=!0)}function Ve(z){h[z]!==!1&&(s.disable(z),h[z]=!1)}function xt(z,ee){return z===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===ee&&u[s.READ_FRAMEBUFFER]===ee?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ee),u[s.DRAW_FRAMEBUFFER]=ee,u[s.READ_FRAMEBUFFER]=ee,!0):u[z]===ee?!1:(s.bindFramebuffer(z,ee),u[z]=ee,!0)}function Xe(z){return z===s.FRAMEBUFFER&&(z=s.DRAW_FRAMEBUFFER),u[z]||null}function oe(z,ee){let me=m,Se=!1;if(z){me=f.get(ee),me===void 0&&(me=[],f.set(ee,me));let Fe=z.textures;if(me.length!==Fe.length||me[0]!==s.COLOR_ATTACHMENT0){for(let Ce=0,Ke=Fe.length;Ce<Ke;Ce++)me[Ce]=s.COLOR_ATTACHMENT0+Ce;me.length=Fe.length,Se=!0}}else me[0]!==s.BACK&&(me[0]=s.BACK,Se=!0);Se&&s.drawBuffers(me)}function j(z){return g!==z?(s.useProgram(z),g=z,!0):!1}let q={[Kr]:s.FUNC_ADD,[wm]:s.FUNC_SUBTRACT,[Am]:s.FUNC_REVERSE_SUBTRACT};q[Rm]=s.MIN,q[Cm]=s.MAX;let ne={[Pm]:s.ZERO,[Im]:s.ONE,[Lm]:s.SRC_COLOR,[Ld]:s.SRC_ALPHA,[Bm]:s.SRC_ALPHA_SATURATE,[Fm]:s.DST_COLOR,[Nm]:s.DST_ALPHA,[Dm]:s.ONE_MINUS_SRC_COLOR,[Dd]:s.ONE_MINUS_SRC_ALPHA,[Om]:s.ONE_MINUS_DST_COLOR,[Um]:s.ONE_MINUS_DST_ALPHA,[zm]:s.CONSTANT_COLOR,[km]:s.ONE_MINUS_CONSTANT_COLOR,[Hm]:s.CONSTANT_ALPHA,[Gm]:s.ONE_MINUS_CONSTANT_ALPHA};function ae(z,ee,me,Se,Fe,Ce,Ke,ue,nt,Ge){if(z===Jr){p===!0&&(Ve(s.BLEND),p=!1);return}if(p===!1&&(Me(s.BLEND),p=!0),z!==Tm){if(z!==x||Ge!==R){if((y!==Kr||w!==Kr)&&(s.blendEquation(s.FUNC_ADD),y=Kr,w=Kr),Ge)switch(z){case io:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ns:s.blendFunc(s.ONE,s.ONE);break;case Pd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Id:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:mt("WebGLState: Invalid blending: ",z);break}else switch(z){case io:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ns:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Pd:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Id:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",z);break}b=null,M=null,T=null,_=null,S.set(0,0,0),I=0,x=z,R=Ge}return}Fe=Fe||ee,Ce=Ce||me,Ke=Ke||Se,(ee!==y||Fe!==w)&&(s.blendEquationSeparate(q[ee],q[Fe]),y=ee,w=Fe),(me!==b||Se!==M||Ce!==T||Ke!==_)&&(s.blendFuncSeparate(ne[me],ne[Se],ne[Ce],ne[Ke]),b=me,M=Se,T=Ce,_=Ke),(ue.equals(S)===!1||nt!==I)&&(s.blendColor(ue.r,ue.g,ue.b,nt),S.copy(ue),I=nt),x=z,R=!1}function Te(z,ee){z.side===Ti?Ve(s.CULL_FACE):Me(s.CULL_FACE);let me=z.side===mi;ee&&(me=!me),Q(me),z.blending===io&&z.transparent===!1?ae(Jr):ae(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let Se=z.stencilWrite;o.setTest(Se),Se&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),We(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Me(s.SAMPLE_ALPHA_TO_COVERAGE):Ve(s.SAMPLE_ALPHA_TO_COVERAGE)}function Q(z){k!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),k=z)}function Le(z){z!==Sm?(Me(s.CULL_FACE),z!==C&&(z===Cd?s.cullFace(s.BACK):z===bm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ve(s.CULL_FACE),C=z}function ze(z){z!==D&&(O&&s.lineWidth(z),D=z)}function We(z,ee,me){z?(Me(s.POLYGON_OFFSET_FILL),(N!==ee||F!==me)&&(N=ee,F=me,a.getReversed()&&(ee=-ee,me=-me),s.polygonOffset(ee,me))):Ve(s.POLYGON_OFFSET_FILL)}function it(z){z?Me(s.SCISSOR_TEST):Ve(s.SCISSOR_TEST)}function ot(z){z===void 0&&(z=s.TEXTURE0+V-1),J!==z&&(s.activeTexture(z),J=z)}function W(z,ee,me){me===void 0&&(J===null?me=s.TEXTURE0+V-1:me=J);let Se=pe[me];Se===void 0&&(Se={type:void 0,texture:void 0},pe[me]=Se),(Se.type!==z||Se.texture!==ee)&&(J!==me&&(s.activeTexture(me),J=me),s.bindTexture(z,ee||He[z]),Se.type=z,Se.texture=ee)}function bt(){let z=pe[J];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function st(){try{s.compressedTexImage2D(...arguments)}catch(z){mt("WebGLState:",z)}}function _t(){try{s.compressedTexImage3D(...arguments)}catch(z){mt("WebGLState:",z)}}function we(){try{s.texSubImage2D(...arguments)}catch(z){mt("WebGLState:",z)}}function qt(){try{s.texSubImage3D(...arguments)}catch(z){mt("WebGLState:",z)}}function qe(){try{s.compressedTexSubImage2D(...arguments)}catch(z){mt("WebGLState:",z)}}function tt(){try{s.compressedTexSubImage3D(...arguments)}catch(z){mt("WebGLState:",z)}}function L(){try{s.texStorage2D(...arguments)}catch(z){mt("WebGLState:",z)}}function E(){try{s.texStorage3D(...arguments)}catch(z){mt("WebGLState:",z)}}function K(){try{s.texImage2D(...arguments)}catch(z){mt("WebGLState:",z)}}function ve(){try{s.texImage3D(...arguments)}catch(z){mt("WebGLState:",z)}}function he(z){return d[z]!==void 0?d[z]:s.getParameter(z)}function Ne(z,ee){d[z]!==ee&&(s.pixelStorei(z,ee),d[z]=ee)}function Ue(z){Z.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),Z.copy(z))}function le(z){te.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),te.copy(z))}function re(z,ee){let me=c.get(ee);me===void 0&&(me=new WeakMap,c.set(ee,me));let Se=me.get(z);Se===void 0&&(Se=s.getUniformBlockIndex(ee,z.name),s.uniformBlockBinding(ee,Se,Se),me.set(z,Se))}function Ie(z,ee,me){let Fe=c.get(ee).get(z);l[Fe]!==me&&(s.bindBufferBase(s.UNIFORM_BUFFER,Fe,me),l[Fe]=me)}function Ze(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},J=null,pe={},u={},l={},f=new WeakMap,m=[],g=null,p=!1,x=null,y=null,b=null,M=null,w=null,T=null,_=null,S=new Et(0,0,0),I=0,R=!1,k=null,C=null,D=null,N=null,F=null,Z.set(0,0,s.canvas.width,s.canvas.height),te.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Me,disable:Ve,bindFramebuffer:xt,getBoundFramebuffer:Xe,drawBuffers:oe,useProgram:j,setBlending:ae,setMaterial:Te,setFlipSided:Q,setCullFace:Le,setLineWidth:ze,setPolygonOffset:We,setScissorTest:it,activeTexture:ot,bindTexture:W,unbindTexture:bt,compressedTexImage2D:st,compressedTexImage3D:_t,texImage2D:K,texImage3D:ve,pixelStorei:Ne,getParameter:he,updateUBOMapping:re,uniformBlockBinding:Ie,texStorage2D:L,texStorage3D:E,texSubImage2D:we,texSubImage3D:qt,compressedTexSubImage2D:qe,compressedTexSubImage3D:tt,scissor:Ue,viewport:le,reset:Ze}}function zM(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,g=new FinalizationRegistry(L=>m.delete(L)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,E){return p?new OffscreenCanvas(L,E):Yo("canvas")}function y(L,E,K){let ve=1,he=tt(L);if((he.width>K||he.height>K)&&(ve=K/Math.max(he.width,he.height)),ve<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Ne=Math.floor(ve*he.width),Ue=Math.floor(ve*he.height);u===void 0&&(u=x(Ne,Ue));let le=E?x(Ne,Ue):u;return le.width=Ne,le.height=Ue,le.getContext("2d").drawImage(L,0,0,Ne,Ue),pt("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Ne+"x"+Ue+")."),le}else return"data"in L&&pt("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),L;return L}function b(L){return L.type===gi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){s.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(L,E,K,ve,he,Ne=!1){if(L!==null){if(s[L]!==void 0)return s[L];pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ue;ve&&(Ue=e.get("EXT_texture_norm16"),Ue||pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=E;if(E===s.RED&&(K===s.FLOAT&&(le=s.R32F),K===s.HALF_FLOAT&&(le=s.R16F),K===s.UNSIGNED_BYTE&&(le=s.R8),K===s.UNSIGNED_SHORT&&Ue&&(le=Ue.R16_EXT),K===s.SHORT&&Ue&&(le=Ue.R16_SNORM_EXT)),E===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(le=s.R8UI),K===s.UNSIGNED_SHORT&&(le=s.R16UI),K===s.UNSIGNED_INT&&(le=s.R32UI),K===s.BYTE&&(le=s.R8I),K===s.SHORT&&(le=s.R16I),K===s.INT&&(le=s.R32I)),E===s.RG&&(K===s.FLOAT&&(le=s.RG32F),K===s.HALF_FLOAT&&(le=s.RG16F),K===s.UNSIGNED_BYTE&&(le=s.RG8),K===s.UNSIGNED_SHORT&&Ue&&(le=Ue.RG16_EXT),K===s.SHORT&&Ue&&(le=Ue.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(K===s.UNSIGNED_BYTE&&(le=s.RG8UI),K===s.UNSIGNED_SHORT&&(le=s.RG16UI),K===s.UNSIGNED_INT&&(le=s.RG32UI),K===s.BYTE&&(le=s.RG8I),K===s.SHORT&&(le=s.RG16I),K===s.INT&&(le=s.RG32I)),E===s.RGB_INTEGER&&(K===s.UNSIGNED_BYTE&&(le=s.RGB8UI),K===s.UNSIGNED_SHORT&&(le=s.RGB16UI),K===s.UNSIGNED_INT&&(le=s.RGB32UI),K===s.BYTE&&(le=s.RGB8I),K===s.SHORT&&(le=s.RGB16I),K===s.INT&&(le=s.RGB32I)),E===s.RGBA_INTEGER&&(K===s.UNSIGNED_BYTE&&(le=s.RGBA8UI),K===s.UNSIGNED_SHORT&&(le=s.RGBA16UI),K===s.UNSIGNED_INT&&(le=s.RGBA32UI),K===s.BYTE&&(le=s.RGBA8I),K===s.SHORT&&(le=s.RGBA16I),K===s.INT&&(le=s.RGBA32I)),E===s.RGB&&(K===s.UNSIGNED_SHORT&&Ue&&(le=Ue.RGB16_EXT),K===s.SHORT&&Ue&&(le=Ue.RGB16_SNORM_EXT),K===s.UNSIGNED_INT_5_9_9_9_REV&&(le=s.RGB9_E5),K===s.UNSIGNED_INT_10F_11F_11F_REV&&(le=s.R11F_G11F_B10F)),E===s.RGBA){let re=Ne?qo:Nt.getTransfer(he);K===s.FLOAT&&(le=s.RGBA32F),K===s.HALF_FLOAT&&(le=s.RGBA16F),K===s.UNSIGNED_BYTE&&(le=re===Yt?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT&&Ue&&(le=Ue.RGBA16_EXT),K===s.SHORT&&Ue&&(le=Ue.RGBA16_SNORM_EXT),K===s.UNSIGNED_SHORT_4_4_4_4&&(le=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(le=s.RGB5_A1)}return(le===s.R16F||le===s.R32F||le===s.RG16F||le===s.RG32F||le===s.RGBA16F||le===s.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function _(L,E){let K;return L?E===null||E===_s||E===ea?K=s.DEPTH24_STENCIL8:E===gi?K=s.DEPTH32F_STENCIL8:E===so&&(K=s.DEPTH24_STENCIL8,pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===_s||E===ea?K=s.DEPTH_COMPONENT24:E===gi?K=s.DEPTH_COMPONENT32F:E===so&&(K=s.DEPTH_COMPONENT16),K}function S(L,E){return b(L)===!0||L.isFramebufferTexture&&L.minFilter!==mn&&L.minFilter!==fi?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function I(L){let E=new WeakRef(L);n.get(L).__ref=E,m.add(E),g.register(L,E,E)}function R(L){let E=n.get(L).__ref;E!==void 0&&(m.delete(E),g.unregister(E))}function k(L){D(L.target)}function C(L){N(L.target)}function D(L){L.removeEventListener("dispose",k),R(L),V(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&d.delete(L)}function N(L){L.removeEventListener("dispose",C),R(L),X(L)}function F(){for(let L of m){let E=L.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):D(E))}m.clear(),d.clear()}function V(L){let E=n.get(L);if(E.__webglInit===void 0)return;let K=L.source,ve=f.get(K);if(ve){let he=ve[E.__cacheKey];he.usedTimes--,he.usedTimes===0&&O(L),Object.keys(ve).length===0&&f.delete(K)}n.remove(L)}function O(L){let E=n.get(L);s.deleteTexture(E.__webglTexture);let K=L.source,ve=f.get(K);delete ve[E.__cacheKey],a.memory.textures--}function X(L){let E=n.get(L);E.__depthDisposeCallback&&E.__depthDisposeCallback();let K=L.depthTexture;if(K&&K.renderTarget===L&&D(K),L.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(E.__webglFramebuffer[he]))for(let Ne=0;Ne<E.__webglFramebuffer[he].length;Ne++)s.deleteFramebuffer(E.__webglFramebuffer[he][Ne]);else s.deleteFramebuffer(E.__webglFramebuffer[he]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[he])}else{if(Array.isArray(E.__webglFramebuffer))for(let he=0;he<E.__webglFramebuffer.length;he++)s.deleteFramebuffer(E.__webglFramebuffer[he]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let he=0;he<E.__webglColorRenderbuffer.length;he++)E.__webglColorRenderbuffer[he]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[he]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ve=L.textures;for(let he=0,Ne=ve.length;he<Ne;he++){let Ue=n.get(ve[he]);Ue.__webglTexture&&(s.deleteTexture(Ue.__webglTexture),a.memory.textures--),n.remove(ve[he])}n.remove(L)}let Y=0;function J(){Y=0}function pe(){return Y}function fe(L){Y=L}function ke(){let L=Y;return L>=i.maxTextures&&pt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),Y+=1,L}function Z(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.mipmapsAutoUpdate),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function te(L,E){let K=n.get(L);if(L.isVideoTexture&&qt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&K.__version!==L.version){let ve=L.image;if(ve===null)pt("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)pt("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(K,L,E);return}}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+E)}function xe(L,E){let K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){ae(K,L,E);return}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+E)}function He(L,E){let K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){ae(K,L,E);return}t.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+E)}function Me(L,E){let K=n.get(L);if(L.version>0&&K.__version!==L.version){Te(K,L,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+E)}let Ve={[Hc]:s.REPEAT,[Ts]:s.CLAMP_TO_EDGE,[Gc]:s.MIRRORED_REPEAT},xt={[mn]:s.NEAREST,[_h]:s.NEAREST_MIPMAP_NEAREST,[Gd]:s.NEAREST_MIPMAP_LINEAR,[fi]:s.LINEAR,[Xm]:s.LINEAR_MIPMAP_NEAREST,[Qr]:s.LINEAR_MIPMAP_LINEAR},Xe={[Zm]:s.NEVER,[Kd]:s.ALWAYS,[Jm]:s.LESS,[Zd]:s.LEQUAL,[Km]:s.EQUAL,[Jd]:s.GEQUAL,[jm]:s.GREATER,[Qm]:s.NOTEQUAL};function oe(L,E){let K=E.magFilter,ve=E.minFilter;if(E.type===gi&&E.format!==As&&E.format!==Os&&e.has("OES_texture_float_linear")===!1&&((K!==mn||ve!==mn&&ve!==_h)&&ws("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=mn,ve=ve!==mn&&ve!==fi&&E.mipmaps.length>0?_h:mn),s.texParameteri(L,s.TEXTURE_WRAP_S,Ve[E.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,Ve[E.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,Ve[E.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,xt[K]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,xt[ve]),E.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Xe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===mn||E.minFilter!==Gd&&E.minFilter!==Qr||E.type===gi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function j(L,E){let K=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",k),I(E));let ve=E.source,he=f.get(ve);he===void 0&&(he={},f.set(ve,he));let Ne=Z(E);if(Ne!==L.__cacheKey){he[Ne]===void 0&&(he[Ne]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,K=!0),he[Ne].usedTimes++;let Ue=he[L.__cacheKey];Ue!==void 0&&(he[L.__cacheKey].usedTimes--,Ue.usedTimes===0&&O(E)),L.__cacheKey=Ne,L.__webglTexture=he[Ne].texture}return K}function q(L,E,K){return Math.floor(Math.floor(L/K)/E)}function ne(L,E,K,ve){let Ne=L.updateRanges;if(Ne.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,K,ve,E.data);else{Ne.sort((Ze,z)=>Ze.start-z.start);let Ue=0;for(let Ze=1;Ze<Ne.length;Ze++){let z=Ne[Ue],ee=Ne[Ze],me=z.start+z.count,Se=q(ee.start,E.width,4),Fe=q(z.start,E.width,4);ee.start<=me+1&&Se===Fe&&q(ee.start+ee.count-1,E.width,4)===Se?z.count=Math.max(z.count,ee.start+ee.count-z.start):(++Ue,Ne[Ue]=ee)}Ne.length=Ue+1;let le=t.getParameter(s.UNPACK_ROW_LENGTH),re=t.getParameter(s.UNPACK_SKIP_PIXELS),Ie=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let Ze=0,z=Ne.length;Ze<z;Ze++){let ee=Ne[Ze],me=Math.floor(ee.start/4),Se=Math.ceil(ee.count/4),Fe=me%E.width,Ce=Math.floor(me/E.width),Ke=Se,ue=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(s.TEXTURE_2D,0,Fe,Ce,Ke,ue,K,ve,E.data)}L.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,le),t.pixelStorei(s.UNPACK_SKIP_PIXELS,re),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ie)}}function ae(L,E,K){let ve=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ve=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ve=s.TEXTURE_3D);let he=j(L,E),Ne=E.source;t.bindTexture(ve,L.__webglTexture,s.TEXTURE0+K);let Ue=n.get(Ne);if(Ne.version!==Ue.__version||he===!0){if(t.activeTexture(s.TEXTURE0+K),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ue=Nt.getPrimaries(Nt.workingColorSpace),nt=E.colorSpace===nr?null:Nt.getPrimaries(E.colorSpace),Ge=E.colorSpace===nr||ue===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let re=y(E.image,!1,i.maxTextureSize);re=qe(E,re);let Ie=r.convert(E.format,E.colorSpace),Ze=r.convert(E.type),z=T(E.internalFormat,Ie,Ze,E.normalized,E.colorSpace,E.isVideoTexture);oe(ve,E);let ee,me=E.mipmaps,Se=E.isVideoTexture!==!0,Fe=Ue.__version===void 0||he===!0,Ce=Ne.dataReady,Ke=S(E,re);if(E.isDepthTexture)z=_(E.format===Os,E.type),Fe&&(Se?t.texStorage2D(s.TEXTURE_2D,1,z,re.width,re.height):t.texImage2D(s.TEXTURE_2D,0,z,re.width,re.height,0,Ie,Ze,null));else if(E.isDataTexture)if(me.length>0){Se&&Fe&&t.texStorage2D(s.TEXTURE_2D,Ke,z,me[0].width,me[0].height);for(let ue=0,nt=me.length;ue<nt;ue++)ee=me[ue],Se?Ce&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,ee.width,ee.height,Ie,Ze,ee.data):t.texImage2D(s.TEXTURE_2D,ue,z,ee.width,ee.height,0,Ie,Ze,ee.data);E.generateMipmaps=!1}else Se?(Fe&&t.texStorage2D(s.TEXTURE_2D,Ke,z,re.width,re.height),Ce&&ne(E,re,Ie,Ze)):t.texImage2D(s.TEXTURE_2D,0,z,re.width,re.height,0,Ie,Ze,re.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Se&&Fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ke,z,me[0].width,me[0].height,re.depth);for(let ue=0,nt=me.length;ue<nt;ue++)if(ee=me[ue],E.format!==vs)if(Ie!==null)if(Se){if(Ce)if(E.layerUpdates.size>0){let Ge=lf(ee.width,ee.height,E.format,E.type);for(let Pe of E.layerUpdates){let dt=ee.data.subarray(Pe*Ge/ee.data.BYTES_PER_ELEMENT,(Pe+1)*Ge/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,Pe,ee.width,ee.height,1,Ie,dt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,ee.width,ee.height,re.depth,Ie,ee.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ue,z,ee.width,ee.height,re.depth,0,ee.data,0,0);else pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Ce&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,ee.width,ee.height,re.depth,Ie,Ze,ee.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ue,z,ee.width,ee.height,re.depth,0,Ie,Ze,ee.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Se&&Fe&&t.texStorage2D(s.TEXTURE_2D,Ke,z,me[0].width,me[0].height);for(let ue=0,nt=me.length;ue<nt;ue++)ee=me[ue],E.format!==vs?Ie!==null?Se?Ce&&t.compressedTexSubImage2D(s.TEXTURE_2D,ue,0,0,ee.width,ee.height,Ie,ee.data):t.compressedTexImage2D(s.TEXTURE_2D,ue,z,ee.width,ee.height,0,ee.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Ce&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,ee.width,ee.height,Ie,Ze,ee.data):t.texImage2D(s.TEXTURE_2D,ue,z,ee.width,ee.height,0,Ie,Ze,ee.data)}else if(E.isDataArrayTexture)if(Se){if(Fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ke,z,re.width,re.height,re.depth),Ce)if(E.layerUpdates.size>0){let ue=lf(re.width,re.height,E.format,E.type);for(let nt of E.layerUpdates){let Ge=re.data.subarray(nt*ue/re.data.BYTES_PER_ELEMENT,(nt+1)*ue/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,nt,re.width,re.height,1,Ie,Ze,Ge)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Ie,Ze,re.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,z,re.width,re.height,re.depth,0,Ie,Ze,re.data);else if(E.isData3DTexture)Se?(Fe&&t.texStorage3D(s.TEXTURE_3D,Ke,z,re.width,re.height,re.depth),Ce&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Ie,Ze,re.data)):t.texImage3D(s.TEXTURE_3D,0,z,re.width,re.height,re.depth,0,Ie,Ze,re.data);else if(E.isFramebufferTexture){if(Fe)if(Se)t.texStorage2D(s.TEXTURE_2D,Ke,z,re.width,re.height);else{let ue=re.width,nt=re.height;for(let Ge=0;Ge<Ke;Ge++)t.texImage2D(s.TEXTURE_2D,Ge,z,ue,nt,0,Ie,Ze,null),ue>>=1,nt>>=1}}else if(E.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ue=s.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==ue){ue.appendChild(re),d.add(E),ue.onpaint=dt=>{let Wt=dt.changedElements;for(let dn of d)Wt.includes(dn.image)&&(dn.needsUpdate=!0)},ue.requestPaint();return}let nt;try{nt=ue.getElementImageDefaultSize(re)}catch(dt){if(dt.name!=="InvalidStateError")throw dt;ue.requestPaint();return}let Ge=Math.ceil(nt.width),Pe=Math.ceil(nt.height);if(Ge===0||Pe===0)return;(Fe||L.__width!==Ge||L.__height!==Pe)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ge,Pe,0,s.RGBA,s.UNSIGNED_BYTE,null),L.__width=Ge,L.__height=Pe),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,re,{width:Ge,height:Pe}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(me.length>0){if(Se&&Fe){let ue=tt(me[0]);t.texStorage2D(s.TEXTURE_2D,Ke,z,ue.width,ue.height)}for(let ue=0,nt=me.length;ue<nt;ue++)ee=me[ue],Se?Ce&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,Ie,Ze,ee):t.texImage2D(s.TEXTURE_2D,ue,z,Ie,Ze,ee);E.generateMipmaps=!1}else if(Se){if(Fe){let ue=tt(re);t.texStorage2D(s.TEXTURE_2D,Ke,z,ue.width,ue.height)}Ce&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ie,Ze,re)}else t.texImage2D(s.TEXTURE_2D,0,z,Ie,Ze,re);b(E)&&E.mipmapsAutoUpdate===!0&&M(ve),Ue.__version=Ne.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Te(L,E,K){if(E.image.length!==6)return;let ve=j(L,E),he=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+K);let Ne=n.get(he);if(he.version!==Ne.__version||ve===!0){t.activeTexture(s.TEXTURE0+K);let Ue=Nt.getPrimaries(Nt.workingColorSpace),le=E.colorSpace===nr?null:Nt.getPrimaries(E.colorSpace),re=E.colorSpace===nr||Ue===le?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Ie=E.isCompressedTexture||E.image[0].isCompressedTexture,Ze=E.image[0]&&E.image[0].isDataTexture,z=[];for(let Pe=0;Pe<6;Pe++)!Ie&&!Ze?z[Pe]=y(E.image[Pe],!0,i.maxCubemapSize):z[Pe]=Ze?E.image[Pe].image:E.image[Pe],z[Pe]=qe(E,z[Pe]);let ee=z[0],me=r.convert(E.format,E.colorSpace),Se=r.convert(E.type),Fe=T(E.internalFormat,me,Se,E.normalized,E.colorSpace),Ce=E.isVideoTexture!==!0,Ke=Ne.__version===void 0||ve===!0,ue=he.dataReady,nt=S(E,ee);oe(s.TEXTURE_CUBE_MAP,E);let Ge;if(E.isDepthTexture){if(Fe=_(E.format===Os,E.type),Ke)if(Ce)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Fe,ee.width,ee.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Fe,ee.width,ee.height,0,me,Se,null)}else if(Ie){Ce&&Ke&&t.texStorage2D(s.TEXTURE_CUBE_MAP,nt,Fe,ee.width,ee.height);for(let Pe=0;Pe<6;Pe++){Ge=z[Pe].mipmaps;for(let dt=0;dt<Ge.length;dt++){let Wt=Ge[dt];E.format!==vs?me!==null?Ce?ue&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,dt,0,0,Wt.width,Wt.height,me,Wt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,dt,Fe,Wt.width,Wt.height,0,Wt.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,dt,0,0,Wt.width,Wt.height,me,Se,Wt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,dt,Fe,Wt.width,Wt.height,0,me,Se,Wt.data)}}}else{if(Ge=E.mipmaps,Ce&&Ke){Ge.length>0&&nt++;let Pe=tt(z[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,nt,Fe,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(Ze){Ce?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,z[Pe].width,z[Pe].height,me,Se,z[Pe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Fe,z[Pe].width,z[Pe].height,0,me,Se,z[Pe].data);for(let dt=0;dt<Ge.length;dt++){let dn=Ge[dt].image[Pe].image;Ce?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,dt+1,0,0,dn.width,dn.height,me,Se,dn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,dt+1,Fe,dn.width,dn.height,0,me,Se,dn.data)}}else{Ce?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,me,Se,z[Pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Fe,me,Se,z[Pe]);for(let dt=0;dt<Ge.length;dt++){let Wt=Ge[dt];Ce?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,dt+1,0,0,me,Se,Wt.image[Pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,dt+1,Fe,me,Se,Wt.image[Pe])}}}b(E)&&E.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),Ne.__version=he.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Q(L,E,K,ve,he,Ne){let Ue=r.convert(K.format,K.colorSpace),le=r.convert(K.type),re=T(K.internalFormat,Ue,le,K.normalized,K.colorSpace),Ie=n.get(E),Ze=n.get(K);if(Ze.__renderTarget=E,!Ie.__hasExternalTextures){let z=Math.max(1,E.width>>Ne),ee=Math.max(1,E.height>>Ne);he===s.TEXTURE_3D||he===s.TEXTURE_2D_ARRAY?t.texImage3D(he,Ne,re,z,ee,E.depth,0,Ue,le,null):t.texImage2D(he,Ne,re,z,ee,0,Ue,le,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),we(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,he,Ze.__webglTexture,0,_t(E)):(he===s.TEXTURE_2D||he>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ve,he,Ze.__webglTexture,Ne),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Le(L,E,K){if(s.bindRenderbuffer(s.RENDERBUFFER,L),E.depthBuffer){let ve=E.depthTexture,he=ve&&ve.isDepthTexture?ve.type:null,Ne=_(E.stencilBuffer,he),Ue=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;we(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_t(E),Ne,E.width,E.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,_t(E),Ne,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Ne,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ue,s.RENDERBUFFER,L)}else{let ve=E.textures;for(let he=0;he<ve.length;he++){let Ne=ve[he],Ue=r.convert(Ne.format,Ne.colorSpace),le=r.convert(Ne.type),re=T(Ne.internalFormat,Ue,le,Ne.normalized,Ne.colorSpace);we(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_t(E),re,E.width,E.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,_t(E),re,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,re,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ze(L,E,K){let ve=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=n.get(E.depthTexture);he.__renderTarget=E;let Ne=ve?E.depthTexture.image[0]:E.depthTexture.image;(!he.__webglTexture||Ne.width!==E.width||Ne.height!==E.height)&&(Ne.width=E.width,Ne.height=E.height,E.depthTexture.needsUpdate=!0),ve?Me(E.depthTexture,0):te(E.depthTexture,0);let Ue=he.__webglTexture,le=_t(E),re=ve?s.TEXTURE_CUBE_MAP_POSITIVE_X+K:s.TEXTURE_2D,Ie=E.depthTexture.format===Os?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===As)we(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ie,re,Ue,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,Ie,re,Ue,0);else if(E.depthTexture.format===Os)we(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ie,re,Ue,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,Ie,re,Ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(L){let E=n.get(L),K=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let ve=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ve){let he=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ve.removeEventListener("dispose",he)};ve.addEventListener("dispose",he),E.__depthDisposeCallback=he}E.__boundDepthTexture=ve}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(K)for(let ve=0;ve<6;ve++)ze(E.__webglFramebuffer[ve],L,ve);else L.texture.mipmaps.length>0?ze(E.__webglFramebuffer[0],L,0):ze(E.__webglFramebuffer,L,0);else if(K){E.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[ve]),E.__webglDepthbuffer[ve]===void 0)E.__webglDepthbuffer[ve]=s.createRenderbuffer(),Le(E.__webglDepthbuffer[ve],L,!1);else{let he=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ne=E.__webglDepthbuffer[ve];s.bindRenderbuffer(s.RENDERBUFFER,Ne),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,Ne)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Le(E.__webglDepthbuffer,L,!1);else{let he=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ne=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ne),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,Ne)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function it(L,E,K){let ve=n.get(L);E!==void 0&&Q(ve.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&We(L)}function ot(L){let E=L.texture,K=n.get(L),ve=n.get(E);L.addEventListener("dispose",C),I(L);let he=L.textures,Ne=L.isWebGLCubeRenderTarget===!0,Ue=he.length>1;if(Ue||(ve.__webglTexture===void 0&&(ve.__webglTexture=s.createTexture()),ve.__version=E.version,a.memory.textures++),Ne){K.__webglFramebuffer=[];for(let le=0;le<6;le++)if(E.mipmaps.length>0){K.__webglFramebuffer[le]=[];for(let re=0;re<E.mipmaps.length;re++)K.__webglFramebuffer[le][re]=s.createFramebuffer()}else K.__webglFramebuffer[le]=s.createFramebuffer()}else{if(E.mipmaps.length>0){K.__webglFramebuffer=[];for(let le=0;le<E.mipmaps.length;le++)K.__webglFramebuffer[le]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(Ue)for(let le=0,re=he.length;le<re;le++){let Ie=n.get(he[le]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&we(L)===!1){K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let le=0;le<he.length;le++){let re=he[le];K.__webglColorRenderbuffer[le]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[le]);let Ie=r.convert(re.format,re.colorSpace),Ze=r.convert(re.type),z=T(re.internalFormat,Ie,Ze,re.normalized,re.colorSpace,L.isXRRenderTarget===!0),ee=_t(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,ee,z,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,K.__webglColorRenderbuffer[le])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),Le(K.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ne){t.bindTexture(s.TEXTURE_CUBE_MAP,ve.__webglTexture),oe(s.TEXTURE_CUBE_MAP,E);for(let le=0;le<6;le++)if(E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)Q(K.__webglFramebuffer[le][re],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,re);else Q(K.__webglFramebuffer[le],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);b(E)?M(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Ue){for(let le=0,re=he.length;le<re;le++){let Ie=he[le],Ze=n.get(Ie),z=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(z=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(z,Ze.__webglTexture),oe(z,Ie),Q(K.__webglFramebuffer,L,Ie,s.COLOR_ATTACHMENT0+le,z,0),b(Ie)&&M(z)}t.unbindTexture()}else{let le=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(le=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(le,ve.__webglTexture),oe(le,E),E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)Q(K.__webglFramebuffer[re],L,E,s.COLOR_ATTACHMENT0,le,re);else Q(K.__webglFramebuffer,L,E,s.COLOR_ATTACHMENT0,le,0);b(E)?M(le):E.mipmaps.length>0&&s.texParameteri(le,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&We(L)}function W(L){let E=L.textures;for(let K=0,ve=E.length;K<ve;K++){let he=E[K];if(b(he)&&he.mipmapsAutoUpdate===!0){let Ne=w(L),Ue=n.get(he).__webglTexture;t.bindTexture(Ne,Ue),M(Ne),t.unbindTexture()}}}let bt=[];function st(L){if(L.samples>0){if(we(L)===!1){let E=L.textures,K=L.width,ve=L.height,he=s.COLOR_BUFFER_BIT,Ne=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ue=n.get(L),le=E.length>1;if(le)for(let Ie=0;Ie<E.length;Ie++)t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ie=0;Ie<E.length;Ie++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(he|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(he|=s.STENCIL_BUFFER_BIT)),le){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ie]);let Ze=n.get(E[Ie]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ze,0)}s.blitFramebuffer(0,0,K,ve,0,0,K,ve,he,s.NEAREST),l===!0&&(bt.length=0,bt.push(s.COLOR_ATTACHMENT0+Ie),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&bt.push(Ne),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),le)for(let Ie=0;Ie<E.length;Ie++){t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ie]);let Ze=n.get(E[Ie]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,Ze,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let E=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function _t(L){return Math.min(i.maxSamples,L.samples)}function we(L){let E=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function qt(L){let E=a.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function qe(L,E){let K=L.colorSpace,ve=L.format,he=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||K!==Xo&&K!==nr&&(Nt.getTransfer(K)===Yt?(ve!==vs||he!==wi)&&pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",K)),E}function tt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ke,this.resetTextureUnits=J,this.getTextureUnits=pe,this.setTextureUnits=fe,this.setTexture2D=te,this.setTexture2DArray=xe,this.setTexture3D=He,this.setTextureCube=Me,this.rebindTextures=it,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=we,this.dispose=F}function kM(s,e){function t(n,i=nr){let r,a=Nt.getTransfer(i);if(n===wi)return s.UNSIGNED_BYTE;if(n===vh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===yh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Xd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===qd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vd)return s.BYTE;if(n===Wd)return s.SHORT;if(n===so)return s.UNSIGNED_SHORT;if(n===xh)return s.INT;if(n===_s)return s.UNSIGNED_INT;if(n===gi)return s.FLOAT;if(n===xs)return s.HALF_FLOAT;if(n===Yd)return s.ALPHA;if(n===$d)return s.RGB;if(n===vs)return s.RGBA;if(n===As)return s.DEPTH_COMPONENT;if(n===Os)return s.DEPTH_STENCIL;if(n===Mh)return s.RED;if(n===Sh)return s.RED_INTEGER;if(n===wr)return s.RG;if(n===bh)return s.RG_INTEGER;if(n===Eh)return s.RGBA_INTEGER;if(n===vl||n===yl||n===Ml||n===Sl)if(a===Yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ml)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Th||n===wh||n===Ah||n===Rh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Th)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ah)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ch||n===Ph||n===Ih||n===Lh||n===Dh||n===bl||n===Nh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ch||n===Ph)return a===Yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ih)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Lh)return r.COMPRESSED_R11_EAC;if(n===Dh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===bl)return r.COMPRESSED_RG11_EAC;if(n===Nh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Uh||n===Fh||n===Oh||n===Bh||n===zh||n===kh||n===Hh||n===Gh||n===Vh||n===Wh||n===Xh||n===qh||n===Yh||n===$h)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uh)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fh)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oh)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bh)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zh)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kh)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hh)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gh)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vh)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wh)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xh)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qh)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yh)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$h)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zh||n===Jh||n===Kh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Zh)return a===Yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jh||n===Qh||n===El||n===eu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===jh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ea?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var HM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GM=`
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

}`,bf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ki({vertexShader:HM,fragmentShader:GM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ef=class extends Rs{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,g=typeof XRWebGLBinding<"u",p=new bf,x={},y=t.getContextAttributes(),b=null,M=null,w=[],T=[],_=new Ee,S=null,I=null,R=new Qn;R.viewport=new Qt;let k=new Qn;k.viewport=new Qt;let C=[R,k],D=new ph,N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let te=w[Z];return te===void 0&&(te=new Va,w[Z]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Z){let te=w[Z];return te===void 0&&(te=new Va,w[Z]=te),te.getGripSpace()},this.getHand=function(Z){let te=w[Z];return te===void 0&&(te=new Va,w[Z]=te),te.getHandSpace()};function V(Z){let te=T.indexOf(Z.inputSource);if(te===-1)return;let xe=w[te];xe!==void 0&&(xe.update(Z.inputSource,Z.frame,c||a),xe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",X);for(let Z=0;Z<w.length;Z++){let te=T[Z];te!==null&&(T[Z]=null,w[Z].disconnect(te))}N=null,F=null,p.reset();for(let Z in x)delete x[Z];if(e.setRenderTarget(b),f=null,u=null,d=null,i=null,M=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",O),i.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,He=null,Me=null;y.depth&&(Me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=y.stencil?Os:As,He=y.stencil?ea:_s);let Ve={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ve),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Oi(u.textureWidth,u.textureHeight,{format:vs,type:wi,depthTexture:new Qs(u.textureWidth,u.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let xe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,xe),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Oi(f.framebufferWidth,f.framebufferHeight,{format:vs,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ke.setContext(i),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function X(Z){for(let te=0;te<Z.removed.length;te++){let xe=Z.removed[te],He=T.indexOf(xe);He>=0&&(T[He]=null,w[He].disconnect(xe))}for(let te=0;te<Z.added.length;te++){let xe=Z.added[te],He=T.indexOf(xe);if(He===-1){for(let Ve=0;Ve<w.length;Ve++)if(Ve>=T.length){T.push(xe),He=Ve;break}else if(T[Ve]===null){T[Ve]=xe,He=Ve;break}if(He===-1)break}let Me=w[He];Me&&Me.connect(xe)}}function Y(Z,te){te===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(te.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let te=Z.near,xe=Z.far;p.texture!==null&&(p.depthNear>0&&(te=p.depthNear),p.depthFar>0&&(xe=p.depthFar)),D.near=k.near=R.near=te,D.far=k.far=R.far=xe,(N!==D.near||F!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),N=D.near,F=D.far),D.layers.mask=Z.layers.mask|6,R.layers.mask=D.layers.mask&-5,k.layers.mask=D.layers.mask&-3;let He=Z.parent,Me=D.cameras;Y(D,He);for(let Ve=0;Ve<Me.length;Ve++)Y(Me[Ve],He);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),J(Z,D,He)};function J(Z,te,xe){xe===null?Z.matrix.copy(te.matrixWorld):(Z.matrix.copy(xe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(te.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(te.projectionMatrix),Z.projectionMatrixInverse.copy(te.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ha*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(Z){return x[Z]};let pe=null;function fe(Z,te){if(h=te.getViewerPose(c||a),m=te,h!==null){let xe=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let He=!1;xe.length!==D.cameras.length&&(D.cameras.length=0,He=!0);for(let Xe=0;Xe<xe.length;Xe++){let oe=xe[Xe],j=null;if(f!==null)j=f.getViewport(oe);else{let ne=d.getViewSubImage(u,oe);j=ne.viewport,Xe===0&&(e.setRenderTargetTextures(M,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(M))}let q=C[Xe];q===void 0&&(q=new Qn,q.layers.enable(Xe),q.viewport=new Qt,C[Xe]=q),q.matrix.fromArray(oe.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(oe.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(j.x,j.y,j.width,j.height),Xe===0&&(D.matrix.copy(q.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),He===!0&&D.cameras.push(q)}let Me=i.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){d=n.getBinding();let Xe=d.getDepthInformation(xe[0]);Xe&&Xe.isValid&&Xe.texture&&p.init(Xe,i.renderState)}if(Me&&Me.includes("camera-access")&&g){e.state.unbindTexture(),d=n.getBinding();for(let Xe=0;Xe<xe.length;Xe++){let oe=xe[Xe].camera;if(oe){let j=x[oe];j||(j=new nl,x[oe]=j);let q=d.getCameraImage(oe);j.sourceTexture=q}}}}for(let xe=0;xe<w.length;xe++){let He=T[xe],Me=w[xe];He!==null&&Me!==void 0&&Me.update(He,te,c||a)}pe&&pe(Z,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),m=null}let ke=new N0;ke.setAnimationLoop(fe),this.setAnimationLoop=function(Z){pe=Z},this.dispose=function(){}}},VM=new Ht,W0=new St;W0.set(-1,0,0,0,1,0,0,0,1);function WM(s,e){function t(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function n(p,x){x.color.getRGB(p.fogColor.value,rf(s)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function i(p,x,y,b,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),d(p,x)):x.isMeshPhongMaterial?(r(p,x),h(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),u(p,x),x.isMeshPhysicalMaterial&&f(p,x,M)):x.isMeshMatcapMaterial?(r(p,x),m(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),g(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(a(p,x),x.isLineDashedMaterial&&o(p,x)):x.isPointsMaterial?l(p,x,y,b):x.isSpriteMaterial?c(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,t(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===mi&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,t(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===mi&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,t(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,t(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let y=e.get(x),b=y.envMap,M=y.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(VM.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(W0),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,p.aoMapTransform))}function a(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform))}function o(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function l(p,x,y,b){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*y,p.scale.value=b*.5,x.map&&(p.map.value=x.map,t(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function c(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function h(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function d(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function u(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function f(p,x,y){p.ior.value=x.ior,x.diffuseRoughness>0&&(p.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===mi&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,x){x.matcap&&(p.matcap.value=x.matcap)}function g(p,x){let y=e.get(x).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function XM(s,e,t,n){let i={},r={};function a(y,b){let M=b.program;n.uniformBlockBinding(y,M,i[y.id])}function o(y,b){let M=i[y.id];M===void 0&&(m(y),M=l(y),i[y.id]=M,y.addEventListener("dispose",p));let w=b.program;n.updateUBOMapping(y,w);let T=e.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let b=s.createBuffer(),M=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,M,w),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(y){let b=i[y.id],M=y.uniforms,w=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let T=0,_=M.length;T<_;T++){let S=M[T];if(Array.isArray(S))for(let I=0,R=S.length;I<R;I++)h(S[I],T,I,w);else h(S,T,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,b,M,w){if(u(y,b,M,w)===!0){let T=y.__offset,_=y.value;if(Array.isArray(_)){let S=0;for(let I=0;I<_.length;I++){let R=_[I],k=g(R,!0);d(R,y.__data,S),S+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,y.__data)}}function d(y,b,M){typeof y=="number"||typeof y=="boolean"?b[M]=y:y.isMatrix3?(b[M]=y.elements[0],b[M+1]=y.elements[1],b[M+2]=y.elements[2],b[M+3]=0,b[M+4]=y.elements[3],b[M+5]=y.elements[4],b[M+6]=y.elements[5],b[M+7]=0,b[M+8]=y.elements[6],b[M+9]=y.elements[7],b[M+10]=y.elements[8],b[M+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-M),M):y.toArray(b,M)}function u(y,b,M,w){let T=y.value,_=b+"_"+M;if(Array.isArray(T)){w[_]===void 0&&(w[_]=[]);let S=w[_],I=!1;for(let R=0;R<T.length;R++)f(T[R],S,R)===!0&&(I=!0);return I}return f(T,w,_)}function f(y,b,M){if(b[M]===void 0)return typeof y=="number"||typeof y=="boolean"?b[M]=y:ArrayBuffer.isView(y)?b[M]=y.slice():b[M]=y.clone(),!0;{let w=b[M];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return b[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function m(y){let b=y.uniforms,M=0,w=16;for(let _=0,S=b.length;_<S;_++){let I=Array.isArray(b[_])?b[_]:[b[_]];for(let R=0,k=I.length;R<k;R++){let C=I[R],D=Array.isArray(C.value)?C.value:[C.value],N=Array.isArray(b[_])||Array.isArray(C.value),F=M;for(let O=0,X=D.length;O<X;O++){let Y=D[O],J=g(Y,N),pe=M%w,fe=pe%J.boundary,ke=pe+fe;M+=fe,ke!==0&&w-ke<J.storage&&(M+=w-ke),O===0&&(F=M),M+=J.storage}let V=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new V((M-F)/Float32Array.BYTES_PER_ELEMENT),C.__offset=F}}let T=M%w;return T>0&&(M+=w-T),y.__size=M,y.__cache={},this}function g(y,b){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):pt("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(y){let b=y.target;b.removeEventListener("dispose",p),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function x(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:a,update:o,dispose:x}}var qM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bs=null;function YM(){return Bs===null&&(Bs=new jo(qM,16,16,wr,xs),Bs.name="DFG_LUT",Bs.minFilter=fi,Bs.magFilter=fi,Bs.wrapS=Ts,Bs.wrapT=Ts,Bs.generateMipmaps=!1,Bs.needsUpdate=!0),Bs}var oo=class{constructor(e={}){let{canvas:t=e0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=wi}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=f,p=new Set([Eh,bh,Sh]),x=new Set([wi,_s,so,ea,vh,yh]),y=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,T=null,_=[],S=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,k=!1,C=null,D=null,N=null,F=null;this._outputColorSpace=hn;let V=0,O=0,X=null,Y=-1,J=null,pe=new Qt,fe=new Qt,ke=null,Z=new Et(0),te=0,xe=t.width,He=t.height,Me=1,Ve=null,xt=null,Xe=new Qt(0,0,xe,He),oe=new Qt(0,0,xe,He),j=!1,q=new xr,ne=new Yc,ae=!1,Te=!1,Q=new Ht,Le=new G,ze=new Qt,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function ot(){return X===null?Me:1}let W=n;function bt(v,A){return t.getContext(v,A)}let st,_t,we,qt,qe,tt,L,E,K,ve,he,Ne,Ue,le,re,Ie,Ze,z,ee,me,Se,Fe,Ce;try{let v={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),W===null){let A="webgl2";if(W=bt(A,v),W===null)throw bt(A)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(v){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),mt("WebGLRenderer: "+v.message),v}function Ke(){st=new s2(W),st.init(),Se=new kM(W,st),_t=new Yy(W,st,e,Se),we=new BM(W,st),_t.reversedDepthBuffer&&u&&we.buffers.depth.setReversed(!0),D=W.createFramebuffer(),N=W.createFramebuffer(),F=W.createFramebuffer(),qt=new o2(W),qe=new EM,tt=new zM(W,st,we,qe,_t,Se,qt),L=new i2(R),E=new ax(W),Fe=new Xy(W,E),K=new r2(W,E,qt,Fe),ve=new c2(W,K,E,Fe,qt),z=new l2(W,_t,tt),re=new $y(qe),he=new bM(R,L,st,_t,Fe,re),Ne=new WM(R,qe),Ue=new wM,le=new LM(st),Ze=new Wy(R,L,we,ve,m,l),Ie=new OM(R,ve,_t),Ce=new XM(W,qt,_t,we),ee=new qy(W,st,qt),me=new a2(W,st,qt),qt.programs=he.programs,R.capabilities=_t,R.extensions=st,R.properties=qe,R.renderLists=Ue,R.shadowMap=Ie,R.state=we,R.info=qt}g!==wi&&(I=new u2(g,t.width,t.height,o,i,r));let ue=new Ef(R,W);this.xr=ue,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let v=st.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=st.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(v){v===void 0||v===Me||(Me=v,this.setSize(xe,He,!1))},this.getSize=function(v){return v.set(xe,He)},this.setSize=function(v,A,U=!0){if(ue.isPresenting){pt("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=v,He=A,t.width=Math.floor(v*Me),t.height=Math.floor(A*Me),U===!0&&(t.style.width=v+"px",t.style.height=A+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,v,A)},this.getDrawingBufferSize=function(v){return v.set(xe*Me,He*Me).floor()},this.setDrawingBufferSize=function(v,A,U){xe=v,He=A,Me=U,t.width=Math.floor(v*U),t.height=Math.floor(A*U),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,v,A)},this.setEffects=function(v){if(g===wi){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let A=0;A<v.length;A++)if(v[A].isOutputPass===!0){pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(pe)},this.getViewport=function(v){return v.copy(Xe)},this.setViewport=function(v,A,U,P){v.isVector4?Xe.set(v.x,v.y,v.z,v.w):Xe.set(v,A,U,P),we.viewport(pe.copy(Xe).multiplyScalar(ot()).round())},this.getScissor=function(v){return v.copy(oe)},this.setScissor=function(v,A,U,P){v.isVector4?oe.set(v.x,v.y,v.z,v.w):oe.set(v,A,U,P),we.scissor(fe.copy(oe).multiplyScalar(ot()).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(v){we.setScissorTest(j=v)},this.setOpaqueSort=function(v){Ve=v},this.setTransparentSort=function(v){xt=v},this.getClearColor=function(v){return v.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(v=!0,A=!0,U=!0){let P=0;if(v){let H=!1;if(X!==null){let se=X.texture.format;H=p.has(se)}if(H){let se=X.texture.type,_e=x.has(se),ge=Ze.getClearColor(),Ae=Ze.getClearAlpha(),Ye=ge.r,ce=ge.g,Oe=ge.b;_e?(y[0]=Ye,y[1]=ce,y[2]=Oe,y[3]=Ae,W.clearBufferuiv(W.COLOR,0,y)):(b[0]=Ye,b[1]=ce,b[2]=Oe,b[3]=Ae,W.clearBufferiv(W.COLOR,0,b))}else P|=W.COLOR_BUFFER_BIT}A&&(P|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),U&&(P|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P!==0&&W.clear(P)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),C=v},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),I!==null&&I.dispose(),Ze.dispose(),Ue.dispose(),le.dispose(),tt.dispose(),qe.dispose(),L.dispose(),ve.dispose(),K.dispose(),Fe.dispose(),Ce.dispose(),he.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Lt),ue.removeEventListener("sessionend",jt),ht.stop()};function nt(v){v.preventDefault(),$o("WebGLRenderer: Context Lost."),k=!0}function Ge(){$o("WebGLRenderer: Context Restored."),k=!1;let v=qt.autoReset,A=Ie.enabled,U=Ie.autoUpdate,P=Ie.needsUpdate,H=Ie.type;Ke(),qt.autoReset=v,Ie.enabled=A,Ie.autoUpdate=U,Ie.needsUpdate=P,Ie.type=H}function Pe(v){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function dt(v){let A=v.target;A.removeEventListener("dispose",dt),Wt(A)}function Wt(v){dn(v),qe.remove(v)}function dn(v){let A=qe.get(v).programs;A!==void 0&&(A.forEach(function(U){he.releaseProgram(U)}),(v.isShaderMaterial||v.isNodeMaterial)&&he.releaseShaderCache(v))}this.renderBufferDirect=function(v,A,U,P,H,se){A===null&&(A=We);let _e=H.isMesh&&H.matrixWorld.determinantAffine()<0,ge=Jn(v,A,U,P,H);we.setMaterial(P,_e);let Ae=U.index,Ye=1;if(P.wireframe===!0){if(Ae=K.getWireframeAttribute(U),Ae===void 0)return;Ye=2}let ce=U.drawRange,Oe=U.attributes.position,Re=ce.start*Ye,Je=(ce.start+ce.count)*Ye;se!==null&&(Re=Math.max(Re,se.start*Ye),Je=Math.min(Je,(se.start+se.count)*Ye)),Ae!==null?(Re=Math.max(Re,0),Je=Math.min(Je,Ae.count)):Oe!=null&&(Re=Math.max(Re,0),Je=Math.min(Je,Oe.count));let Mt=Je-Re;if(Mt<0||Mt===1/0)return;Fe.setup(H,P,ge,U,Ae);let ft,yt=ee;if(Ae!==null&&(ft=E.get(Ae),yt=me,yt.setIndex(ft)),H.isMesh)P.wireframe===!0?(we.setLineWidth(P.wireframeLinewidth*ot()),yt.setMode(W.LINES)):yt.setMode(W.TRIANGLES);else if(H.isLine){let Mn=P.linewidth;Mn===void 0&&(Mn=1),we.setLineWidth(Mn*ot()),H.isLineSegments?yt.setMode(W.LINES):H.isLineLoop?yt.setMode(W.LINE_LOOP):yt.setMode(W.LINE_STRIP)}else H.isPoints?yt.setMode(W.POINTS):H.isSprite&&yt.setMode(W.TRIANGLES);if(H.isBatchedMesh)if(st.get("WEBGL_multi_draw"))yt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Mn=H._multiDrawStarts,et=H._multiDrawCounts,zn=H._multiDrawCount,Ot=Ae?E.get(Ae).bytesPerElement:1,ui=qe.get(P).currentProgram.getUniforms();for(let on=0;on<zn;on++)ui.setValue(W,"_gl_DrawID",on),yt.render(Mn[on]/Ot,et[on])}else if(H.isInstancedMesh)yt.renderInstances(Re,Mt,H.count);else if(U.isInstancedBufferGeometry){let Mn=U._maxInstanceCount!==void 0?U._maxInstanceCount:1/0,et=Math.min(U.instanceCount,Mn);yt.renderInstances(Re,Mt,et)}else yt.render(Re,Mt)};function De(v,A,U,P){C!==null&&v.isNodeMaterial&&C.setObject(P,v),ae===!0&&re.setState(v,U,!1),v.transparent===!0&&v.side===Ti&&v.forceSinglePass===!1?(v.side=mi,v.needsUpdate=!0,Ln(v,A,P),v.side=Er,v.needsUpdate=!0,Ln(v,A,P),v.side=Ti):Ln(v,A,P)}this.compile=function(v,A,U=null){U===null&&(U=v),C!==null&&C.renderStart(v,A,U),T=le.get(U),T.init(A),S.push(T),U.traverseVisible(function(H){H.isLight&&H.layers.test(A.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),v!==U&&v.traverseVisible(function(H){H.isLight&&H.layers.test(A.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),T.setupLights(),C!==null&&C.updateLights(T.state.lightsArray),Te=this.localClippingEnabled,ae=re.init(this.clippingPlanes,Te),ae===!0&&re.setGlobalState(this.clippingPlanes,A),C!==null&&Ie.render(T.state.shadowsArray,U,A);let P=new Set;return v.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let se=H.material;if(se)if(Array.isArray(se))for(let _e=0;_e<se.length;_e++){let ge=se[_e];De(ge,U,A,H),P.add(ge)}else De(se,U,A,H),P.add(se)}),T=S.pop(),C!==null&&C.renderEnd(),P},this.compileAsync=function(v,A,U=null){let P=this.compile(v,A,U);return new Promise(H=>{function se(){if(P.forEach(function(_e){let Ae=qe.get(_e).currentProgram;(Ae===void 0||Ae.isReady())&&P.delete(_e)}),P.size===0){H(v);return}setTimeout(se,10)}st.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let rt=null;function lt(v){rt&&rt(v)}function Lt(){ht.stop()}function jt(){ht.start()}let ht=new N0;ht.setAnimationLoop(lt),typeof self<"u"&&ht.setContext(self),this.setAnimationLoop=function(v){rt=v,ue.setAnimationLoop(v),v===null?ht.stop():ht.start()},ue.addEventListener("sessionstart",Lt),ue.addEventListener("sessionend",jt),this.render=function(v,A){if(A!==void 0&&A.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;C!==null&&C.renderStart(v,A);let U=ue.enabled===!0&&ue.isPresenting===!0,P=I!==null&&(X===null||U)&&I.begin(R,X);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(A),A=ue.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,A,X),T=le.get(v,S.length),T.init(A),T.state.textureUnits=tt.getTextureUnits(),S.push(T),Q.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),A.isArrayCamera?ne.setFromArrayCamera(A):q.setFromProjectionMatrix(Q,Ki,A.reversedDepth),Te=this.localClippingEnabled,ae=re.init(this.clippingPlanes,Te),w=Ue.get(v,_.length),w.init(),_.push(w),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let _e=R.xr.getDepthSensingMesh();_e!==null&&ct(_e,A,-1/0,R.sortObjects)}ct(v,A,0,R.sortObjects),w.finish(),C!==null&&C.updateLights(T.state.lightsArray),R.sortObjects===!0&&w.sort(Ve,xt),it=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,it&&Ze.addToRenderList(w,v),this.info.autoReset===!0&&this.info.reset(),ae===!0&&re.beginShadows();let H=T.state.shadowsArray;if(Ie.render(H,v,A),ae===!0&&re.endShadows(),(P&&I.hasRenderPass())===!1){let _e=w.opaque,ge=w.transmissive;if(T.setupLights(),A.isArrayCamera){let Ae=A.cameras;if(ge.length>0)for(let Ye=0,ce=Ae.length;Ye<ce;Ye++){let Oe=Ae[Ye];be(_e,ge,v,Oe)}it&&Ze.render(v);for(let Ye=0,ce=Ae.length;Ye<ce;Ye++){let Oe=Ae[Ye];vt(w,v,Oe,Oe.viewport)}}else ge.length>0&&be(_e,ge,v,A),it&&Ze.render(v),vt(w,v,A)}X!==null&&O===0&&(tt.updateMultisampleRenderTarget(X),tt.updateRenderTargetMipmap(X)),P&&I.end(R),v.isScene===!0&&v.onAfterRender(R,v,A),Fe.resetDefaultState(),Y=-1,J=null,S.pop(),S.length>0?(T=S[S.length-1],tt.setTextureUnits(T.state.textureUnits),ae===!0&&re.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,C!==null&&C.renderEnd()};function ct(v,A,U,P){if(v.visible===!1)return;if(v.layers.test(A.layers)){if(v.isGroup)U=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(A);else if(v.isLight)T.pushLight(v),v.castShadow&&T.pushShadow(v);else if(v.isSprite){let _e=A.isArrayCamera?ne:q;if(!v.frustumCulled||v.intersectsFrustum(_e)){P&&ze.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Q);let ge=ve.update(v),Ae=v.material;Ae.visible&&w.push(v,ge,Ae,U,ze.z,null,A)}}else if(v.isMesh||v.isLine||v.isPoints){let _e=A.isArrayCamera?ne:q;if(!v.frustumCulled||v.intersectsFrustum(_e)){let ge=ve.update(v),Ae=v.material;if(P&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),ze.copy(v.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),ze.copy(ge.boundingSphere.center)),ze.applyMatrix4(v.matrixWorld).applyMatrix4(Q)),Array.isArray(Ae)){let Ye=ge.groups;for(let ce=0,Oe=Ye.length;ce<Oe;ce++){let Re=Ye[ce],Je=Ae[Re.materialIndex];Je&&Je.visible&&w.push(v,ge,Je,U,ze.z,Re,A)}}else Ae.visible&&w.push(v,ge,Ae,U,ze.z,null,A)}}}let se=v.children;for(let _e=0,ge=se.length;_e<ge;_e++)ct(se[_e],A,U,P)}function vt(v,A,U,P){let{opaque:H,transmissive:se,transparent:_e}=v;T.setupLightsView(U),ae===!0&&re.setGlobalState(R.clippingPlanes,U),P&&we.viewport(pe.copy(P)),H.length>0&&$t(H,A,U),se.length>0&&$t(se,A,U),_e.length>0&&$t(_e,A,U),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function be(v,A,U,P){if((U.isScene===!0?U.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[P.id]===void 0){let Re=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[P.id]=new Oi(1,1,{generateMipmaps:!0,type:Re?xs:wi,minFilter:Qr,samples:Math.max(4,_t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Nt.workingColorSpace})}let se=T.state.transmissionRenderTarget[P.id],_e=P.viewport||pe;se.setSize(_e.z*R.transmissionResolutionScale,_e.w*R.transmissionResolutionScale);let ge=R.getRenderTarget(),Ae=R.getActiveCubeFace(),Ye=R.getActiveMipmapLevel();R.setRenderTarget(se),R.getClearColor(Z),te=R.getClearAlpha(),te<1&&R.setClearColor(16777215,.5),R.clear(),it&&Ze.render(U);let ce=R.toneMapping;R.toneMapping=Fs;let Oe=P.viewport;if(P.viewport!==void 0&&(P.viewport=void 0),T.setupLightsView(P),ae===!0&&re.setGlobalState(R.clippingPlanes,P),$t(v,U,P),tt.updateMultisampleRenderTarget(se),tt.updateRenderTargetMipmap(se),st.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let Je=0,Mt=A.length;Je<Mt;Je++){let ft=A[Je],{object:yt,geometry:Mn,material:et,group:zn}=ft;if(et.side===Ti&&yt.layers.test(P.layers)){let Ot=et.side;et.side=mi,et.needsUpdate=!0,at(yt,U,P,Mn,et,zn),et.side=Ot,et.needsUpdate=!0,Re=!0}}Re===!0&&(tt.updateMultisampleRenderTarget(se),tt.updateRenderTargetMipmap(se))}R.setRenderTarget(ge,Ae,Ye),R.setClearColor(Z,te),Oe!==void 0&&(P.viewport=Oe),R.toneMapping=ce}function $t(v,A,U){let P=A.isScene===!0?A.overrideMaterial:null;for(let H=0,se=v.length;H<se;H++){let _e=v[H],{object:ge,geometry:Ae,group:Ye}=_e,ce=_e.material;ce.allowOverride===!0&&P!==null&&(ce=P),ge.layers.test(U.layers)&&at(ge,A,U,Ae,ce,Ye)}}function at(v,A,U,P,H,se){C!==null&&H.isNodeMaterial&&C.setObject(v,H),v.onBeforeRender(R,A,U,P,H,se),v.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),H.onBeforeRender(R,A,U,P,v,se),H.transparent===!0&&H.side===Ti&&H.forceSinglePass===!1?(H.side=mi,H.needsUpdate=!0,R.renderBufferDirect(U,A,P,H,v,se),H.side=Er,H.needsUpdate=!0,R.renderBufferDirect(U,A,P,H,v,se),H.side=Ti):R.renderBufferDirect(U,A,P,H,v,se),v.onAfterRender(R,A,U,P,H,se)}function Jt(v){let A=0;for(let U of v)U.texture!==null&&A++;return A}function Ln(v,A,U){A.isScene!==!0&&(A=We);let P=qe.get(v),H=T.state.lights,se=T.state.shadowsArray,_e=H.state.version,ge=he.getParameters(v,H.state,se,A,U,T.state.lightProbeGridArray),Ae=he.getProgramCacheKey(ge),Ye=P.programs;P.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,P.fog=A.fog;let ce=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;P.envMap=L.get(v.envMap||P.environment,ce),P.envMapRotation=P.environment!==null&&v.envMap===null?A.environmentRotation:v.envMapRotation,Ye===void 0&&(v.addEventListener("dispose",dt),Ye=new Map,P.programs=Ye,P.programVariants=new Map);let Oe=Ye.get(Ae);if(Oe!==void 0){if(P.currentProgram===Oe&&P.lightsStateVersion===_e)return Zn(v,ge),Oe}else ge.uniforms=he.getUniforms(v),C!==null&&v.isNodeMaterial&&C.build(v,U,ge),v.onBeforeCompile(ge,R),Oe=he.acquireProgram(ge,Ae),Ye.set(Ae,Oe),P.uniforms=ge.uniforms;let Re=P.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Re.clippingPlanes=re.uniform),Zn(v,ge),P.needsLights=B(v),P.lightsStateVersion=_e,P.needsLights&&(Re.ambientLightColor.value=H.state.ambient,Re.sunLights.value=H.state.sun,Re.sunLightShadows.value=H.state.sunShadow,Re.directionalLights.value=H.state.directional,Re.directionalLightShadows.value=H.state.directionalShadow,Re.spotLights.value=H.state.spot,Re.spotLightShadows.value=H.state.spotShadow,Re.rectAreaLights.value=H.state.rectArea,Re.ltc_1.value=H.state.rectAreaLTC1,Re.ltc_2.value=H.state.rectAreaLTC2,Re.pointLights.value=H.state.point,Re.pointLightShadows.value=H.state.pointShadow,Re.hemisphereLights.value=H.state.hemi,Re.sunShadowMatrix.value=H.state.sunShadowMatrix,Re.sunShadowCascade.value=H.state.sunShadowCascade,Re.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Re.spotLightMatrix.value=H.state.spotLightMatrix,Re.spotLightMap.value=H.state.spotLightMap,Re.pointShadowMatrix.value=H.state.pointShadowMatrix),P.numLightProbeGrids=Jt(T.state.lightProbeGridArray),P.currentProgram=Oe,P.uniformsList=null,Oe}function ni(v,A,U,P,H){let se=qe.get(v),_e=se.currentProgram.id+","+P+","+H,ge=se.programVariants.get(_e);return ge===void 0?(ge=Ln(v,A,U),se.programVariants.set(_e,ge)):(se.currentProgram=ge,se.uniformsList=null,se.outputColorSpace=P,se.toneMapping=H),ge}function Bn(v){if(v.uniformsList===null){let A=v.currentProgram.getUniforms();v.uniformsList=ro.seqWithValue(A.seq,v.uniforms)}return v.uniformsList}function Zn(v,A){let U=qe.get(v);U.outputColorSpace=A.outputColorSpace,U.batching=A.batching,U.batchingColor=A.batchingColor,U.instancing=A.instancing,U.instancingColor=A.instancingColor,U.instancingMorph=A.instancingMorph,U.skinning=A.skinning,U.morphTargets=A.morphTargets,U.morphNormals=A.morphNormals,U.morphColors=A.morphColors,U.morphTargetsCount=A.morphTargetsCount,U.numClippingPlanes=A.numClippingPlanes,U.numIntersection=A.numClipIntersection,U.vertexAlphas=A.vertexAlphas,U.vertexTangents=A.vertexTangents,U.toneMapping=A.toneMapping}function Jn(v,A,U,P,H){A.isScene!==!0&&(A=We),tt.resetTextureUnits();let se=A.fog,_e=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?A.environment:null,ge=X===null?R.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Nt.workingColorSpace,Ae=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap,Ye=L.get(P.envMap||_e,Ae),ce=P.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,Oe=!!U.attributes.tangent&&(!!P.normalMap||P.anisotropy>0),Re=!!U.morphAttributes.position,Je=!!U.morphAttributes.normal,Mt=!!U.morphAttributes.color,ft=Fs;P.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(ft=R.toneMapping);let yt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Mn=yt!==void 0?yt.length:0,et=qe.get(P),zn=T.state.lights;if(ae===!0&&(Te===!0||v!==J)){let Zt=v===J&&P.id===Y;re.setState(P,v,Zt)}let Ot=!1,ui=!1;P.version===et.__version?et.needsLights&&et.lightsStateVersion!==zn.state.version||H.isBatchedMesh&&et.batching===!1||!H.isBatchedMesh&&et.batching===!0||H.isBatchedMesh&&et.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&et.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&et.instancing===!1||!H.isInstancedMesh&&et.instancing===!0||H.isSkinnedMesh&&et.skinning===!1||!H.isSkinnedMesh&&et.skinning===!0||H.isInstancedMesh&&et.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&et.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&et.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&et.instancingMorph===!1&&H.morphTexture!==null||et.envMap!==Ye||P.fog===!0&&et.fog!==se||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==re.numPlanes||et.numIntersection!==re.numIntersection)||et.vertexAlphas!==ce||et.vertexTangents!==Oe||et.morphTargets!==Re||et.morphNormals!==Je||et.morphColors!==Mt||et.morphTargetsCount!==Mn||et.numLightProbeGrids!==Jt(T.state.lightProbeGridArray)?Ot=!0:(et.outputColorSpace!==ge||et.toneMapping!==ft)&&(ui=!0):(Ot=!0,et.__version=P.version);let on=et.currentProgram;(Ot===!0||ui===!0)&&(on=ui===!0?ni(P,A,H,ge,ft):Ln(P,A,H),C&&P.isNodeMaterial&&C.onUpdateProgram(P,on,et));let Zi=!1,Mi=!1,cs=!1,Rt=on.getUniforms(),Gt=et.uniforms;if(we.useProgram(on.program)&&(Zi=!0,Mi=!0,cs=!0),P.id!==Y&&(Y=P.id,Mi=!0),Zi||J!==v){we.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Rt.setValue(W,"projectionMatrix",v.projectionMatrix),Rt.setValue(W,"viewMatrix",v.matrixWorldInverse);let Xt=Rt.map.cameraPosition;Xt!==void 0&&Xt.setValue(W,Le.setFromMatrixPosition(v.matrixWorld)),_t.logarithmicDepthBuffer&&Rt.setValue(W,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(P.isMeshPhongMaterial||P.isMeshToonMaterial||P.isMeshLambertMaterial||P.isMeshBasicMaterial||P.isMeshStandardMaterial||P.isShaderMaterial)&&Rt.setValue(W,"isOrthographic",v.isOrthographicCamera===!0),J!==v&&(J=v,Mi=!0,cs=!0)}if(et.needsLights&&(zn.state.sunShadowMap.length>0&&Rt.setValue(W,"sunShadowMap",zn.state.sunShadowMap,tt),zn.state.directionalShadowMap.length>0&&Rt.setValue(W,"directionalShadowMap",zn.state.directionalShadowMap,tt),zn.state.spotShadowMap.length>0&&Rt.setValue(W,"spotShadowMap",zn.state.spotShadowMap,tt),zn.state.pointShadowMap.length>0&&Rt.setValue(W,"pointShadowMap",zn.state.pointShadowMap,tt)),H.isSkinnedMesh){Rt.setOptional(W,H,"bindMatrix"),Rt.setOptional(W,H,"bindMatrixInverse");let Zt=H.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),Rt.setValue(W,"boneTexture",Zt.boneTexture,tt))}H.isBatchedMesh&&(Rt.setOptional(W,H,"batchingTexture"),Rt.setValue(W,"batchingTexture",H._matricesTexture,tt),Rt.setOptional(W,H,"batchingIdTexture"),Rt.setValue(W,"batchingIdTexture",H._indirectTexture,tt),Rt.setOptional(W,H,"batchingColorTexture"),H._colorsTexture!==null&&Rt.setValue(W,"batchingColorTexture",H._colorsTexture,tt));let Kn=U.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&z.update(H,U,on),(Mi||et.receiveShadow!==H.receiveShadow)&&(et.receiveShadow=H.receiveShadow,Rt.setValue(W,"receiveShadow",H.receiveShadow)),(P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial)&&P.envMap===null&&A.environment!==null&&(Gt.envMapIntensity.value=A.environmentIntensity),Gt.dfgLUT!==void 0&&(Gt.dfgLUT.value=YM()),Mi){if(Rt.setValue(W,"toneMappingExposure",R.toneMappingExposure),et.needsLights&&$i(Gt,cs),se&&P.fog===!0&&Ne.refreshFogUniforms(Gt,se),Ne.refreshMaterialUniforms(Gt,P,Me,He,T.state.transmissionRenderTarget[v.id]),et.needsLights&&et.numLightProbeGrids>0){let Zt=M,Xt=0;for(let jn of T.state.lightProbeGridArray)jn.texture!==null&&(Zt.textures[Xt]=jn.texture,Zt.min[Xt]=jn.boundingBox.min,Zt.max[Xt]=jn.boundingBox.max,Zt.resolution[Xt]=jn.resolution,Zt.intensity[Xt]=jn.intensity,Xt++);for(let jn in Zt)Zt[jn].length=Xt;Gt.probesSH.value=Zt.textures,Gt.probesMin.value=Zt.min,Gt.probesMax.value=Zt.max,Gt.probesResolution.value=Zt.resolution,Gt.probesIntensity.value=Zt.intensity}ro.upload(W,Bn(et),Gt,tt)}if(P.isShaderMaterial&&P.uniformsNeedUpdate===!0&&(ro.upload(W,Bn(et),Gt,tt),P.uniformsNeedUpdate=!1),P.isSpriteMaterial&&Rt.setValue(W,"center",H.center),Rt.setValue(W,"modelViewMatrix",H.modelViewMatrix),Rt.setValue(W,"normalMatrix",H.normalMatrix),Rt.setValue(W,"modelMatrix",H.matrixWorld),P.uniformsGroups!==void 0){let Zt=P.uniformsGroups;for(let Xt=0,jn=Zt.length;Xt<jn;Xt++){let xa=Zt[Xt];Ce.update(xa,on),Ce.bind(xa,on)}}return on}function $i(v,A){v.ambientLightColor.needsUpdate=A,v.sunLights.needsUpdate=A,v.sunLightShadows.needsUpdate=A,v.directionalLights.needsUpdate=A,v.directionalLightShadows.needsUpdate=A,v.pointLights.needsUpdate=A,v.pointLightShadows.needsUpdate=A,v.spotLights.needsUpdate=A,v.spotLightShadows.needsUpdate=A,v.rectAreaLights.needsUpdate=A,v.hemisphereLights.needsUpdate=A}function B(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(v,A,U){let P=qe.get(v);P.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,P.__autoAllocateDepthBuffer===!1&&(P.__useRenderToTexture=!1),qe.get(v.texture).__webglTexture=A,qe.get(v.depthTexture).__webglTexture=P.__autoAllocateDepthBuffer?void 0:U,P.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,A){let U=qe.get(v);U.__webglFramebuffer=A,U.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(v,A=0,U=0){X=v,V=A,O=U;let P=null,H=!1,se=!1;if(v){let ge=qe.get(v);if(ge.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(W.FRAMEBUFFER,ge.__webglFramebuffer),pe.copy(v.viewport),fe.copy(v.scissor),ke=v.scissorTest,we.viewport(pe),we.scissor(fe),we.setScissorTest(ke),Y=-1;return}else if(ge.__webglFramebuffer===void 0)tt.setupRenderTarget(v);else if(ge.__hasExternalTextures)tt.rebindTextures(v,qe.get(v.texture).__webglTexture,qe.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let ce=v.depthTexture;if(ge.__boundDepthTexture!==ce){if(ce!==null&&qe.has(ce)&&(v.width!==ce.image.width||v.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(v)}}let Ae=v.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(se=!0);let Ye=qe.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ye[A])?P=Ye[A][U]:P=Ye[A],H=!0):v.samples>0&&tt.useMultisampledRTT(v)===!1?P=qe.get(v).__webglMultisampledFramebuffer:Array.isArray(Ye)?P=Ye[U]:P=Ye,pe.copy(v.viewport),fe.copy(v.scissor),ke=v.scissorTest}else pe.copy(Xe).multiplyScalar(Me).round(),fe.copy(oe).multiplyScalar(Me).round(),ke=j;if(U!==0&&(P=D),we.bindFramebuffer(W.FRAMEBUFFER,P)&&we.drawBuffers(v,P),we.viewport(pe),we.scissor(fe),we.setScissorTest(ke),H){let ge=qe.get(v.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+A,ge.__webglTexture,U)}else if(se){let ge=A;for(let Ae=0;Ae<v.textures.length;Ae++){let Ye=qe.get(v.textures[Ae]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ae,Ye.__webglTexture,U,ge)}}else if(v!==null&&U!==0){let ge=qe.get(v.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ge.__webglTexture,U)}Y=-1};function ie(v){let A=qe.get(v);return(A.__readFormat!==v.format||A.__readType!==v.type)&&(A.__readFormat=v.format,A.__readType=v.type,A.__formatReadable=_t.textureFormatReadable(v.format),A.__typeReadable=_t.textureTypeReadable(v.type)),A}this.readRenderTargetPixels=function(v,A,U,P,H,se,_e,ge=0){if(!(v&&v.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=qe.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&_e!==void 0&&(Ae=Ae[_e]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let Ye=we.getBoundFramebuffer(W.READ_FRAMEBUFFER);we.bindFramebuffer(W.READ_FRAMEBUFFER,Ae);try{let ce=v.textures[ge],Oe=ce.format,Re=ce.type;v.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+ge);let Je=ie(ce);if(Je.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=v.width-P&&U>=0&&U<=v.height-H&&W.readPixels(A,U,P,H,Se.convert(Oe),Se.convert(Re),se)}finally{we.bindFramebuffer(W.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(v,A,U,P,H,se,_e,ge=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=qe.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&_e!==void 0&&(Ae=Ae[_e]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(A>=0&&A<=v.width-P&&U>=0&&U<=v.height-H){let Ye=we.getBoundFramebuffer(W.READ_FRAMEBUFFER);we.bindFramebuffer(W.READ_FRAMEBUFFER,Ae);let ce=v.textures[ge],Oe=ce.format,Re=ce.type;v.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+ge);let Je=ie(ce);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Mt),W.bufferData(W.PIXEL_PACK_BUFFER,se.byteLength,W.STREAM_READ),W.readPixels(A,U,P,H,Se.convert(Oe),Se.convert(Re),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),we.bindFramebuffer(W.READ_FRAMEBUFFER,Ye);let ft=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await n0(W,ft,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Mt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,se),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Mt),W.deleteSync(ft),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,A=null,U=0){let P=Math.pow(2,-U),H=Math.floor(v.image.width*P),se=Math.floor(v.image.height*P),_e=A!==null?A.x:0,ge=A!==null?A.y:0;tt.setTexture2D(v,0),we.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,U,0,0,_e,ge,H,se),we.unbindTexture()},this.copyTextureToTexture=function(v,A,U=null,P=null,H=0,se=0){let _e,ge,Ae,Ye,ce,Oe,Re,Je,Mt,ft=v.isCompressedTexture?v.mipmaps[se]:v.image;if(U!==null)_e=U.max.x-U.min.x,ge=U.max.y-U.min.y,Ae=U.isBox3?U.max.z-U.min.z:1,Ye=U.min.x,ce=U.min.y,Oe=U.isBox3?U.min.z:0;else{let Rt=Math.pow(2,-H);_e=Math.floor(v.width*Rt),ge=Math.floor(v.height*Rt),v.isDataArrayTexture?Ae=ft.depth:v.isData3DTexture?Ae=Math.floor(ft.depth*Rt):Ae=1,Ye=0,ce=0,Oe=0}P!==null?(Re=P.x,Je=P.y,Mt=P.z):(Re=0,Je=0,Mt=0);let yt=Se.convert(A.format),Mn=Se.convert(A.type),et;A.isData3DTexture?(tt.setTexture3D(A,0),et=W.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(tt.setTexture2DArray(A,0),et=W.TEXTURE_2D_ARRAY):(tt.setTexture2D(A,0),et=W.TEXTURE_2D),we.activeTexture(W.TEXTURE0),we.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,A.flipY),we.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),we.pixelStorei(W.UNPACK_ALIGNMENT,A.unpackAlignment);let zn=we.getParameter(W.UNPACK_ROW_LENGTH),Ot=we.getParameter(W.UNPACK_IMAGE_HEIGHT),ui=we.getParameter(W.UNPACK_SKIP_PIXELS),on=we.getParameter(W.UNPACK_SKIP_ROWS),Zi=we.getParameter(W.UNPACK_SKIP_IMAGES);we.pixelStorei(W.UNPACK_ROW_LENGTH,ft.width),we.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ft.height),we.pixelStorei(W.UNPACK_SKIP_PIXELS,Ye),we.pixelStorei(W.UNPACK_SKIP_ROWS,ce),we.pixelStorei(W.UNPACK_SKIP_IMAGES,Oe);let Mi=v.isDataArrayTexture||v.isData3DTexture,cs=A.isDataArrayTexture||A.isData3DTexture;if(v.isDepthTexture){let Rt=qe.get(v),Gt=qe.get(A),Kn=qe.get(Rt.__renderTarget),Zt=qe.get(Gt.__renderTarget);we.bindFramebuffer(W.READ_FRAMEBUFFER,Kn.__webglFramebuffer),we.bindFramebuffer(W.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Xt=0;Xt<Ae;Xt++)Mi&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,qe.get(v).__webglTexture,H,Oe+Xt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,qe.get(A).__webglTexture,se,Mt+Xt)),W.blitFramebuffer(Ye,ce,Ye+_e,ce+ge,Re,Je,Re+_e,Je+ge,W.DEPTH_BUFFER_BIT,W.NEAREST);we.bindFramebuffer(W.READ_FRAMEBUFFER,null),we.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(H!==0||v.isRenderTargetTexture||qe.has(v)){let Rt=qe.get(v),Gt=qe.get(A);we.bindFramebuffer(W.READ_FRAMEBUFFER,N),we.bindFramebuffer(W.DRAW_FRAMEBUFFER,F);for(let Kn=0;Kn<Ae;Kn++)Mi?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Rt.__webglTexture,H,Oe+Kn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Rt.__webglTexture,H),cs?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Gt.__webglTexture,se,Mt+Kn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Gt.__webglTexture,se),H!==0?W.blitFramebuffer(Ye,ce,Ye+_e,ce+ge,Re,Je,Re+_e,Je+ge,W.COLOR_BUFFER_BIT,W.NEAREST):cs?W.copyTexSubImage3D(et,se,Re,Je,Mt+Kn,Ye,ce,_e,ge):W.copyTexSubImage2D(et,se,Re,Je,Ye,ce,_e,ge);we.bindFramebuffer(W.READ_FRAMEBUFFER,null),we.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else cs?v.isDataTexture||v.isData3DTexture?W.texSubImage3D(et,se,Re,Je,Mt,_e,ge,Ae,yt,Mn,ft.data):A.isCompressedArrayTexture?W.compressedTexSubImage3D(et,se,Re,Je,Mt,ft.width,ft.height,Ae,yt,ft.data):W.texSubImage3D(et,se,Re,Je,Mt,_e,ge,Ae,yt,Mn,ft):v.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,se,Re,Je,_e,ge,yt,Mn,ft.data):v.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,se,Re,Je,ft.width,ft.height,yt,ft.data):W.texSubImage2D(W.TEXTURE_2D,se,Re,Je,_e,ge,yt,Mn,ft);we.pixelStorei(W.UNPACK_ROW_LENGTH,zn),we.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ot),we.pixelStorei(W.UNPACK_SKIP_PIXELS,ui),we.pixelStorei(W.UNPACK_SKIP_ROWS,on),we.pixelStorei(W.UNPACK_SKIP_IMAGES,Zi),se===0&&A.generateMipmaps===!0&&A.mipmapsAutoUpdate===!0&&W.generateMipmap(et),we.unbindTexture()},this.initRenderTarget=function(v){qe.get(v).__webglFramebuffer===void 0&&tt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?tt.setTextureCube(v,0):v.isData3DTexture?tt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?tt.setTexture2DArray(v,0):tt.setTexture2D(v,0),we.unbindTexture()},this.resetState=function(){V=0,O=0,X=null,we.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}};var Cl=new G;function is(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;Cl.copy(e),Cl[n]=0,Cl.normalize();let c=.5*a/(a+o),h=1-Cl.angleTo(s)/l;return Math.sign(Cl[t])===1?h*c:o/(a+o)+c+c*(1-h)}var ho=class s extends Bi{constructor(e=1,t=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new G,c=new G,h=new G(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,g=new G,p=.5/a;for(let x=0,y=0;x<d.length;x+=3,y+=2)switch(l.fromArray(d,x),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),d[x+0]=h.x*Math.sign(l.x)+c.x*r,d[x+1]=h.y*Math.sign(l.y)+c.y*r,d[x+2]=h.z*Math.sign(l.z)+c.z*r,u[x+0]=c.x,u[x+1]=c.y,u[x+2]=c.z,Math.floor(x/m)){case 0:g.set(1,0,0),f[y+0]=is(g,c,"z","y",r,n),f[y+1]=1-is(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),f[y+0]=1-is(g,c,"z","y",r,n),f[y+1]=1-is(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),f[y+0]=1-is(g,c,"x","z",r,e),f[y+1]=is(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),f[y+0]=1-is(g,c,"x","z",r,e),f[y+1]=1-is(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),f[y+0]=1-is(g,c,"x","y",r,e),f[y+1]=1-is(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),f[y+0]=is(g,c,"x","y",r,e),f[y+1]=1-is(g,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function sr(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function Q0(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}var Pi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ul={duration:.5,overwrite:!1,delay:0},kf,ei,un,rs=1e8,Kt=1/rs,Lf=Math.PI*2,$M=Lf/4,ZM=0,eg=Math.sqrt,JM=Math.cos,KM=Math.sin,Wn=function(e){return typeof e=="string"},En=function(e){return typeof e=="function"},ar=function(e){return typeof e=="number"},Mu=function(e){return typeof e>"u"},Gs=function(e){return typeof e=="object"},Ci=function(e){return e!==!1},Hf=function(){return typeof window<"u"},hu=function(e){return En(e)||Wn(e)},tg=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},oi=Array.isArray,jM=/random\([^)]+\)/g,QM=/,\s*/g,X0=/(?:-?\.?\d|\.)+/gi,Gf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ra=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Tf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Vf=/[+-]=-?[.\d]+/,eS=/[^,'"\[\]\s]+/gi,tS=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,_n,ks,Df,Wf,Vi={},pu={},ng,ig=function(e){return(pu=fo(e,Vi))&&li},Su=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Fl=function(e,t){return!t&&console.warn(e)},sg=function(e,t){return e&&(Vi[e]=t)&&pu&&(pu[e]=t)||Vi},Ol=function(){return 0},nS={suppressEvents:!0,isStart:!0,kill:!1},uu={suppressEvents:!0,kill:!1},iS={suppressEvents:!0},Xf={},Rr=[],Nf={},rg,Ai={},wf={},q0=30,du=[],qf="",Yf=function(e){var t=e[0],n,i;if(Gs(t)||En(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=du.length;i--&&!du[i].targetTest(t););n=du[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Kf(e[i],n)))||e.splice(i,1);return e},Cr=function(e){return e._gsap||Yf(as(e))[0]._gsap},$f=function(e,t,n){return(n=e[t])&&En(n)?e[t]():Mu(n)&&e.getAttribute&&e.getAttribute(t)||n},_i=function(e,t){return(e=e.split(",")).forEach(t)||e},Tn=function(e){return Math.round(e*1e5)/1e5||0},gn=function(e){return Math.round(e*1e7)/1e7||0},aa=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},sS=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},mu=function(){var e=Rr.length,t=Rr.slice(0),n,i;for(Nf={},Rr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Zf=function(e){return!!(e._initted||e._startAt||e.add)},ag=function(e,t,n,i){Rr.length&&!ei&&mu(),e.render(t,n,i||!!(ei&&t<0&&Zf(e))),Rr.length&&!ei&&mu()},og=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(eS).length<2?t:Wn(e)?e.trim():e},lg=function(e){return e},Wi=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},rS=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},fo=function(e,t){for(var n in t)e[n]=t[n];return e},Y0=function s(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Gs(t[n])?s(e[n]||(e[n]={}),t[n]):t[n]);return e},gu=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},Ll=function(e){var t=e.parent||_n,n=e.keyframes?rS(oi(e.keyframes)):Wi;if(Ci(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},aS=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},cg=function(e,t,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var a=e[i],o;if(r)for(o=t[r];a&&a[r]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=a,t.parent=t._dp=e,t},bu=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,a=t._next;r?r._next=a:e[n]===t&&(e[n]=a),a?a._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},Pr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},na=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},oS=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Uf=function(e,t,n,i){return e._startAt&&(ei?e._startAt.revert(uu):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},lS=function s(e){return!e||e._ts&&s(e.parent)},$0=function(e){return e._repeat?po(e._tTime,e=e.duration()+e._rDelay)*e:0},po=function(e,t){var n=Math.floor(e=gn(e/t));return e&&n===e?n-1:n},_u=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Eu=function(e){return e._end=gn(e._start+(e._tDur/Math.abs(e._ts||e._rts||Kt)||0))},Tu=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=gn(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Eu(e),n._dirty||na(n,e)),e},hg=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=_u(e.rawTime(),t),(!t._dur||Hl(0,t.totalDuration(),n)-t._tTime>Kt)&&t.render(n,!0)),na(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Kt}},Hs=function(e,t,n,i){return t.parent&&Pr(t),t._start=gn((ar(n)?n:!n&&xu(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==_n?ss(e,n,t):e._time)+t._delay),t._end=gn(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),cg(e,t,"_first","_last",e._sort?"_start":0),xu(t)||(e._recent=t),i||hg(e,t),e._ts<0&&Tu(e,e._tTime),e},ug=function(e,t){return(Vi.ScrollTrigger||Su("scrollTrigger",t))&&Vi.ScrollTrigger.create(t,e)},dg=function(e,t,n,i,r){if(ep(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!ei&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&rg!==Ri.frame)return Rr.push(e),e._lazy=[r,i],1},cS=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},xu=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},hS=function(e,t,n,i){var r=e.ratio,a=t<0||!t&&(!e._start&&cS(e)&&!(!e._initted&&xu(e))||(e._ts<0||e._dp._ts<0)&&!xu(e))?0:1,o=e._rDelay,l=0,c,h,d;if(o&&e._repeat&&(l=Hl(0,e._tDur,t),h=po(l,o),e._yoyo&&h&1&&(a=1-a),h!==po(e._tTime,o)&&(r=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==r||ei||i||e._zTime===Kt||!t&&e._zTime){if(!e._initted&&dg(e,t,i,n,l))return;for(d=e._zTime,e._zTime=t||(n?Kt:0),n||(n=t&&!d),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Uf(e,t,n,!0),e._onUpdate&&!n&&Gi(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&Gi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Pr(e,1),!n&&!ei&&(Gi(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},uS=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},mo=function(e,t,n,i){var r=e._repeat,a=gn(t)||0,o=e._tTime/e._tDur;return o&&!i&&(e._time*=a/e._dur),e._dur=a,e._tDur=r?r<0?1e10:gn(a*(r+1)+e._rDelay*r):a,o>0&&!i&&Tu(e,e._tTime=e._tDur*o),e.parent&&Eu(e),n||na(e.parent,e),e},Z0=function(e){return e instanceof ai?na(e):mo(e,e._dur)},dS={_start:0,endTime:Ol,totalDuration:Ol},ss=function s(e,t,n){var i=e.labels,r=e._recent||dS,a=e.duration()>=rs?r.endTime(!1):e._dur,o,l,c;return Wn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?r:n).totalDuration()/100:1)):o<0?(t in i||(i[t]=a),i[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&n&&(l=l/100*(oi(n)?n[0]:n).totalDuration()),o>1?s(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},Dl=function(e,t,n){var i=ar(t[1]),r=(i?2:1)+(e<2?0:1),a=t[r],o,l;if(i&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Ci(l.vars.inherit)&&l.parent;a.immediateRender=Ci(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[r-1]}return new Cn(t[0],a,t[r+1])},Ir=function(e,t){return e||e===0?t(e):t},Hl=function(e,t,n){return n<e?e:n>t?t:n},ti=function(e,t){return!Wn(e)||!(t=tS.exec(e))?"":t[1]},fS=function(e,t,n){return Ir(n,function(i){return Hl(e,t,i)})},Ff=[].slice,fg=function(e,t){return e&&Gs(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Gs(e[0]))&&!e.nodeType&&e!==ks},pS=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return Wn(i)&&!t||fg(i,1)?(r=n).push.apply(r,as(i)):n.push(i)})||n},as=function(e,t,n){return un&&!t&&un.selector?un.selector(e):Wn(e)&&!n&&(Df||!go())?Ff.call((t||Wf).querySelectorAll(e),0):oi(e)?pS(e,n):fg(e)?Ff.call(e,0):e?[e]:[]},Of=function(e){return e=as(e)[0]||Fl("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return as(t,n.querySelectorAll?n:n===e?Fl("Invalid scope")||Wf.createElement("div"):e)}},pg=function(e){return e.sort(function(){return .5-Math.random()})},mg=function(e){if(En(e))return e;var t=Gs(e)?e:{each:e},n=ia(t.ease),i=t.from||0,r=parseFloat(t.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=t.axis,h=i,d=i;return Wn(i)?h=d={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(h=i[0],d=i[1]),function(u,f,m){var g=(m||t).length,p=a[g],x,y,b,M,w,T,_,S,I;if(!p){if(I=t.grid==="auto"?0:(t.grid||[1,rs])[1],!I){for(_=-rs;_<(_=m[I++].getBoundingClientRect().left)&&I<g;);I<g&&I--}for(p=a[g]=[],x=l?Math.min(I,g)*h-.5:i%I,y=I===rs?0:l?g*d/I-.5:i/I|0,_=0,S=rs,T=0;T<g;T++)b=T%I-x,M=y-(T/I|0),p[T]=w=c?Math.abs(c==="y"?M:b):eg(b*b+M*M),w>_&&(_=w),w<S&&(S=w);i==="random"&&pg(p),p.max=_-S,p.min=S,p.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(I>g?g-1:c?c==="y"?g/I:I:Math.max(I,g/I))||0)*(i==="edges"?-1:1),p.b=g<0?r-g:r,p.u=ti(t.amount||t.each)||0,n=n&&g<0?AS(n):n}return g=(p[u]-p.min)/p.max||0,gn(p.b+(n?n(g):g)*p.v)+p.u}},Bf=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=gn(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(ar(n)?0:ti(n))}},gg=function(e,t){var n=oi(e),i,r;return!n&&Gs(e)&&(i=n=e.radius||rs,e.values?(e=as(e.values),(r=!ar(e[0]))&&(i*=i)):e=Bf(e.increment)),Ir(t,n?En(e)?function(a){return r=e(a),Math.abs(r-a)<=i?r:a}:function(a){for(var o=parseFloat(r?a.x:a),l=parseFloat(r?a.y:0),c=rs,h=0,d=e.length,u,f;d--;)r?(u=e[d].x-o,f=e[d].y-l,u=u*u+f*f):u=Math.abs(e[d]-o),u<c&&(c=u,h=d);return h=!i||c<=i?e[h]:a,r||h===a||ar(a)?h:h+ti(a)}:Bf(e))},_g=function(e,t,n,i){return Ir(oi(e)?!t:n===!0?!!(n=0):!i,function(){return oi(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},mS=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,a){return a(r)},i)}},gS=function(e,t){return function(n){return e(parseFloat(n))+(t||ti(n))}},_S=function(e,t,n){return vg(e,t,0,1,n)},xg=function(e,t,n){return Ir(n,function(i){return e[~~t(i)]})},xS=function s(e,t,n){var i=t-e;return oi(e)?xg(e,s(0,e.length),t):Ir(n,function(r){return(i+(r-e)%i)%i+e})},vS=function s(e,t,n){var i=t-e,r=i*2;return oi(e)?xg(e,s(0,e.length-1),t):Ir(n,function(a){return a=(r+(a-e)%r)%r||0,e+(a>i?r-a:a)})},_o=function(e){return e.replace(jM,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(QM);return _g(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},vg=function(e,t,n,i,r){var a=t-e,o=i-n;return Ir(r,function(l){return n+((l-e)/a*o||0)})},yS=function s(e,t,n,i){var r=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!r){var a=Wn(e),o={},l,c,h,d,u;if(n===!0&&(i=1)&&(n=null),a)e={p:e},t={p:t};else if(oi(e)&&!oi(t)){for(h=[],d=e.length,u=d-2,c=1;c<d;c++)h.push(s(e[c-1],e[c]));d--,r=function(m){m*=d;var g=Math.min(u,~~m);return h[g](m-g)},n=t}else i||(e=fo(oi(e)?[]:{},e));if(!h){for(l in t)jf.call(o,e,l,"get",t[l]);r=function(m){return ip(m,o)||(a?e.p:e)}}}return Ir(n,r)},J0=function(e,t,n){var i=e.labels,r=rs,a,o,l;for(a in i)o=i[a]-t,o<0==!!n&&o&&r>(o=Math.abs(o))&&(l=a,r=o);return l},Gi=function(e,t,n){var i=e.vars,r=i[t],a=un,o=e._ctx,l,c,h;if(r)return l=i[t+"Params"],c=i.callbackScope||e,n&&Rr.length&&mu(),o&&(un=o),h=l?r.apply(c,l):r.call(c),un=a,h},Pl=function(e){return Pr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!ei),e.progress()<1&&Gi(e,"onInterrupt"),e},uo,yg=[],Mg=function(e){if(e)if(e=!e.name&&e.default||e,Hf()||e.headless){var t=e.name,n=En(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:Ol,render:ip,add:jf,kill:OS,modifier:FS,rawVars:0},a={targetTest:0,get:0,getSetter:wu,aliases:{},register:0};if(go(),e!==i){if(Ai[t])return;Wi(i,Wi(gu(e,r),a)),fo(i.prototype,fo(r,gu(e,a))),Ai[i.prop=t]=i,e.targetTest&&(du.push(i),Xf[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}sg(t,i),e.register&&e.register(li,i,xi)}else yg.push(e)},tn=255,Il={aqua:[0,tn,tn],lime:[0,tn,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,tn],navy:[0,0,128],white:[tn,tn,tn],olive:[128,128,0],yellow:[tn,tn,0],orange:[tn,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[tn,0,0],pink:[tn,192,203],cyan:[0,tn,tn],transparent:[tn,tn,tn,0]},Af=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*tn+.5|0},Sg=function(e,t,n){var i=e?ar(e)?[e>>16,e>>8&tn,e&tn]:0:Il.black,r,a,o,l,c,h,d,u,f,m;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Il[e])i=Il[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+r+r+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&tn,i&tn,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&tn,e&tn]}else if(e.substr(0,3)==="hsl"){if(i=m=e.match(X0),!t)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,a=h<=.5?h*(c+1):h+c-h*c,r=h*2-a,i.length>3&&(i[3]*=1),i[0]=Af(l+1/3,r,a),i[1]=Af(l,r,a),i[2]=Af(l-1/3,r,a);else if(~e.indexOf("="))return i=e.match(Gf),n&&i.length<4&&(i[3]=1),i}else i=e.match(X0)||Il.transparent;i=i.map(Number)}return t&&!m&&(r=i[0]/tn,a=i[1]/tn,o=i[2]/tn,d=Math.max(r,a,o),u=Math.min(r,a,o),h=(d+u)/2,d===u?l=c=0:(f=d-u,c=h>.5?f/(2-d-u):f/(d+u),l=d===r?(a-o)/f+(a<o?6:0):d===a?(o-r)/f+2:(r-a)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},bg=function(e){var t=[],n=[],i=-1;return e.split(rr).forEach(function(r){var a=r.match(ra)||[];t.push.apply(t,a),n.push(i+=a.length+1)}),t.c=n,t},K0=function(e,t,n){var i="",r=(e+i).match(rr),a=t?"hsla(":"rgba(",o=0,l,c,h,d;if(!r)return e;if(r=r.map(function(u){return(u=Sg(u,t,1))&&a+(t?u[0]+","+u[1]+"%,"+u[2]+"%,"+u[3]:u.join(","))+")"}),n&&(h=bg(e),l=n.c,l.join(i)!==h.c.join(i)))for(c=e.replace(rr,"1").split(ra),d=c.length-1;o<d;o++)i+=c[o]+(~l.indexOf(o)?r.shift()||a+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!c)for(c=e.split(rr),d=c.length-1;o<d;o++)i+=c[o]+r[o];return i+c[d]},rr=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Il)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),MS=/hsl[a]?\(/,Jf=function(e){var t=e.join(" "),n;if(rr.lastIndex=0,rr.test(t))return n=MS.test(t),e[1]=K0(e[1],n),e[0]=K0(e[0],n,bg(e[1])),!0},Bl,Ri=(function(){var s=Date.now,e=500,t=33,n=s(),i=n,r=1e3/240,a=r,o=[],l,c,h,d,u,f,m=function g(p){var x=s()-i,y=p===!0,b,M,w,T;if((x>e||x<0)&&(n+=x-t),i+=x,w=i-n,b=w-a,(b>0||y)&&(T=++d.frame,u=w-d.time*1e3,d.time=w=w/1e3,a+=b+(b>=r?0:r-b),M=1),y||(l=c(g)),M)for(f=0;f<o.length;f++)o[f](w,u,T,p)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(p){return u/(1e3/(p||60))},wake:function(){ng&&(!Df&&Hf()&&(ks=Df=window,Wf=ks.document||{},Vi.gsap=li,(ks.gsapVersions||(ks.gsapVersions=[])).push(li.version),ig(pu||ks.GreenSockGlobals||!ks.gsap&&ks||{}),yg.forEach(Mg)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=h||function(p){return setTimeout(p,a-d.time*1e3+1|0)},Bl=1,m(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),Bl=0,c=Ol},lagSmoothing:function(p,x){e=p||1/0,t=Math.min(x||33,e)},fps:function(p){r=1e3/(p||240),a=d.time*1e3+r},add:function(p,x,y){var b=x?function(M,w,T,_){p(M,w,T,_),d.remove(b)}:p;return d.remove(p),o[y?"unshift":"push"](b),go(),b},remove:function(p,x){~(x=o.indexOf(p))&&o.splice(x,1)&&f>=x&&f--},_listeners:o},d})(),go=function(){return!Bl&&Ri.wake()},Bt={},SS=/^[\d.\-M][\d.\-,\s]/,bS=/["']/g,ES=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,a=n.length,o,l,c;r<a;r++)l=n[r],o=r!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[i]=isNaN(c)?c.replace(bS,"").trim():+c,i=l.substr(o+1).trim();return t},TS=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},wS=function(e){var t=(e+"").split("("),n=Bt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[ES(t[1])]:TS(e).split(",").map(og)):Bt._CE&&SS.test(e)?Bt._CE("",e):n},AS=function(e){return function(t){return 1-e(1-t)}},ia=function(e,t){return e&&(En(e)?e:Bt[e]||wS(e))||t},oa=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},a;return _i(e,function(o){Bt[o]=Vi[o]=r,Bt[a=o.toLowerCase()]=n;for(var l in r)Bt[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Bt[o+"."+l]=r[l]}),r},Eg=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Rf=function s(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),a=r/Lf*(Math.asin(1/i)||0),o=function(h){return h===1?1:i*Math.pow(2,-10*h)*KM((h-a)*r)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:Eg(o);return r=Lf/r,l.config=function(c,h){return s(e,c,h)},l},Cf=function s(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:Eg(n);return i.config=function(r){return s(e,r)},i};_i("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;oa(s+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});Bt.Linear.easeNone=Bt.none=Bt.Linear.easeIn;oa("Elastic",Rf("in"),Rf("out"),Rf());(function(s,e){var t=1/e,n=2*t,i=2.5*t,r=function(o){return o<t?s*o*o:o<n?s*Math.pow(o-1.5/e,2)+.75:o<i?s*(o-=2.25/e)*o+.9375:s*Math.pow(o-2.625/e,2)+.984375};oa("Bounce",function(a){return 1-r(1-a)},r)})(7.5625,2.75);oa("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});oa("Circ",function(s){return-(eg(1-s*s)-1)});oa("Sine",function(s){return s===1?1:-JM(s*$M)+1});oa("Back",Cf("in"),Cf("out"),Cf());Bt.SteppedEase=Bt.steps=Vi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,a=1-Kt;return function(o){return((i*Hl(0,a,o)|0)+r)*n}}};Ul.ease=Bt["quad.out"];_i("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return qf+=s+","+s+"Params,"});var Kf=function(e,t){this.id=ZM++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:$f,this.set=t?t.getSetter:wu},zl=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,mo(this,+t.duration,1,1),this.data=t.data,un&&(this._ctx=un,un.data.push(this)),Bl||Ri.wake()}var e=s.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,mo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(go(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Tu(this,n),!r._dp||r.parent||hg(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Hs(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Kt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),ag(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+$0(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+$0(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?po(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Kt?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?_u(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Kt?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||r>0&&r<o)&&this.totalTime(Hl(-Math.abs(this._delay),o,r),i!==!1),Eu(this),oS(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{go(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Kt,a;if(r)for(this._tTime-=Kt,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+Kt){r=!1;break}a=a._next}this.totalTime(i,r)}return this},e.startTime=function(n){if(arguments.length){this._start=gn(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Hs(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Ci(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?_u(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=iS);var i=ei;return ei=n,Zf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),ei=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Z0(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Z0(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(ss(this,n),Ci(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Ci(i)),this._dur||(this._zTime=-Kt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Kt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Kt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-Kt)},e.eventCallback=function(n,i,r){var a=this.vars;return arguments.length>1?(i?(a[n]=i,r&&(a[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},e.then=function(n){var i=this,r=i._prom;return new Promise(function(a){var o=En(n)?n:lg,l=function(){var h=i.then;i.then=null,r&&r(),En(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=h),a(o),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){Pl(this)},s})();Wi(zl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Kt,_prom:0,_ps:!1,_rts:1});var ai=(function(s){Q0(e,s);function e(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=Ci(n.sortChildren),_n&&Hs(n.parent||_n,sr(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&ug(sr(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,a){return Dl(0,arguments,this),this},t.from=function(i,r,a){return Dl(1,arguments,this),this},t.fromTo=function(i,r,a,o){return Dl(2,arguments,this),this},t.set=function(i,r,a){return r.duration=0,r.parent=this,Ll(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Cn(i,r,ss(this,a),1),this},t.call=function(i,r,a){return Hs(this,Cn.delayedCall(0,i,r),a)},t.staggerTo=function(i,r,a,o,l,c,h){return a.duration=r,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=h,a.parent=this,new Cn(i,a,ss(this,l)),this},t.staggerFrom=function(i,r,a,o,l,c,h){return a.runBackwards=1,Ll(a).immediateRender=Ci(a.immediateRender),this.staggerTo(i,r,a,o,l,c,h)},t.staggerFromTo=function(i,r,a,o,l,c,h,d){return o.startAt=a,Ll(o).immediateRender=Ci(o.immediateRender),this.staggerTo(i,r,o,l,c,h,d)},t.render=function(i,r,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:gn(i),d=this._zTime<0!=i<0&&(this._initted||!c),u,f,m,g,p,x,y,b,M,w,T,_;if(this!==_n&&h>l&&i>=0&&(h=l),h!==this._tTime||a||d){if(o!==this._time&&c&&(h+=this._time-o,i+=this._time-o),u=h,M=this._start,b=this._ts,x=!b,d&&(c||(o=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(T=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,r,a);if(u=gn(h%p),h===l?(g=this._repeat,u=c):(w=gn(h/p),g=~~w,g&&g===w&&(u=c,g--),u>c&&(u=c)),w=po(this._tTime,p),!o&&this._tTime&&w!==g&&this._tTime-w*p-this._dur<=0&&(w=g),T&&g&1&&(u=c-u,_=1),g!==w&&!this._lock){var S=T&&w&1,I=S===(T&&g&1);if(g<w&&(S=!S),o=S?0:h%c?c:h,this._lock=1,this.render(o||(_?0:gn(g*p)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&Gi(this,"onRepeat"),this.vars.repeatRefresh&&!_&&(this.invalidate()._lock=1,w=g),o&&o!==this._time||x!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,I&&(this._lock=2,o=S?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!_&&this.invalidate()),this._lock=0,!this._ts&&!x)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=uS(this,gn(o),gn(u)),y&&(h-=u-(u=y._start))),this._tTime=h,this._time=u,this._act=!!b,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&h&&c&&!r&&!w&&(Gi(this,"onStart"),this._tTime!==h))return this;if(u>=o&&i>=0)for(f=this._first;f;){if(m=f._next,(f._act||u>=f._start)&&f._ts&&y!==f){if(f.parent!==this)return this.render(i,r,a);if(f.render(f._ts>0?(u-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(u-f._start)*f._ts,r,a),u!==this._time||!this._ts&&!x){y=0,m&&(h+=this._zTime=-Kt);break}}f=m}else{f=this._last;for(var R=i<0?i:u;f;){if(m=f._prev,(f._act||R<=f._end)&&f._ts&&y!==f){if(f.parent!==this)return this.render(i,r,a);if(f.render(f._ts>0?(R-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(R-f._start)*f._ts,r,a||ei&&Zf(f)),u!==this._time||!this._ts&&!x){y=0,m&&(h+=this._zTime=R?-Kt:Kt);break}}f=m}}if(y&&!r&&(this.pause(),y.render(u>=o?0:-Kt)._zTime=u>=o?1:-1,this._ts))return this._start=M,Eu(this),this.render(i,r,a);this._onUpdate&&!r&&Gi(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&o)&&(M===this._start||Math.abs(b)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Pr(this,1),!r&&!(i<0&&!o)&&(h||o||!l)&&(Gi(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var a=this;if(ar(r)||(r=ss(this,r,i)),!(i instanceof zl)){if(oi(i))return i.forEach(function(o){return a.add(o,r)}),this;if(Wn(i))return this.addLabel(i,r);if(En(i))i=Cn.delayedCall(0,i);else return this}return this!==i?Hs(this,i,r):this},t.getChildren=function(i,r,a,o){i===void 0&&(i=!0),r===void 0&&(r=!0),a===void 0&&(a=!0),o===void 0&&(o=-rs);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Cn?r&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,a)))),c=c._next;return l},t.getById=function(i){for(var r=this.getChildren(1,1,1),a=r.length;a--;)if(r[a].vars.id===i)return r[a]},t.remove=function(i){return Wn(i)?this.removeLabel(i):En(i)?this.killTweensOf(i):(i.parent===this&&bu(this,i),i===this._recent&&(this._recent=this._last),na(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=gn(Ri.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=ss(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,a){var o=Cn.delayedCall(0,r||Ol,a);return o.data="isPause",this._hasPause=1,Hs(this,o,ss(this,i))},t.removePause=function(i){var r=this._first;for(i=ss(this,i);r;)r._start===i&&r.data==="isPause"&&Pr(r),r=r._next},t.killTweensOf=function(i,r,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)Ar!==o[l]&&o[l].kill(i,r);return this},t.getTweensOf=function(i,r){for(var a=[],o=as(i),l=this._first,c=ar(r),h;l;)l instanceof Cn?sS(l._targets,o)&&(c?(!Ar||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&a.push(l):(h=l.getTweensOf(o,r)).length&&a.push.apply(a,h),l=l._next;return a},t.tweenTo=function(i,r){r=r||{};var a=this,o=ss(a,i),l=r,c=l.startAt,h=l.onStart,d=l.onStartParams,u=l.immediateRender,f,m=Cn.to(a,Wi({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||Kt,onStart:function(){if(a.pause(),!f){var p=r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());m._dur!==p&&mo(m,p,0,1).render(m._time,!0,!0),f=1}h&&h.apply(m,d||[])}},r));return u?m.render(0):m},t.tweenFromTo=function(i,r,a){return this.tweenTo(r,Wi({startAt:{time:ss(this,i)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),J0(this,ss(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),J0(this,ss(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Kt)},t.shiftChildren=function(i,r,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=gn(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(r)for(c in l)l[c]>=a&&(l[c]+=i);return na(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,a;r;)a=r._next,this.remove(r),r=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),na(this)},t.totalDuration=function(i){var r=0,a=this,o=a._last,l=rs,c,h,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(d=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),h=o._start,h>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Hs(a,o,h-o._delay,1)._lock=0):l=h,h<0&&o._ts&&(r-=h,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=gn(h/a._ts),a._time-=h,a._tTime-=h),a.shiftChildren(-h,!1,-1/0),l=0),o._end>r&&o._ts&&(r=o._end),o=c;mo(a,a===_n&&a._time>r?a._time:r,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(i){if(_n._ts&&(ag(_n,_u(i,_n)),rg=Ri.frame),Ri.frame>=q0){q0+=Pi.autoSleep||120;var r=_n._first;if((!r||!r._ts)&&Pi.autoSleep&&Ri._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||Ri.sleep()}}},e})(zl);Wi(ai.prototype,{_lock:0,_hasPause:0,_forcing:0});var RS=function(e,t,n,i,r,a,o){var l=new xi(this._pt,e,t,0,1,np,null,r),c=0,h=0,d,u,f,m,g,p,x,y;for(l.b=n,l.e=i,n+="",i+="",(x=~i.indexOf("random("))&&(i=_o(i)),a&&(y=[n,i],a(y,e,t),n=y[0],i=y[1]),u=n.match(Tf)||[];d=Tf.exec(i);)m=d[0],g=i.substring(c,d.index),f?f=(f+1)%5:g.substr(-5)==="rgba("&&(f=1),m!==u[h++]&&(p=parseFloat(u[h-1])||0,l._pt={_next:l._pt,p:g||h===1?g:",",s:p,c:m.charAt(1)==="="?aa(p,m)-p:parseFloat(m)-p,m:f&&f<4?Math.round:0},c=Tf.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(Vf.test(i)||x)&&(l.e=0),this._pt=l,l},jf=function(e,t,n,i,r,a,o,l,c,h){En(i)&&(i=i(r||0,e,a));var d=e[t],u=n!=="get"?n:En(d)?c?e[t.indexOf("set")||!En(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,f=En(d)?c?DS:wg:tp,m;if(Wn(i)&&(~i.indexOf("random(")&&(i=_o(i)),i.charAt(1)==="="&&(m=aa(u,i)+(ti(u)||0),(m||m===0)&&(i=m))),!h||u!==i||zf)return!isNaN(u*i)&&i!==""?(m=new xi(this._pt,e,t,+u||0,i-(u||0),typeof d=="boolean"?US:Ag,0,f),c&&(m.fp=c),o&&m.modifier(o,this,e),this._pt=m):(!d&&!(t in e)&&Su(t,i),RS.call(this,e,t,u,i,f,l||Pi.stringFilter,c))},CS=function(e,t,n,i,r){if(En(e)&&(e=Nl(e,r,t,n,i)),!Gs(e)||e.style&&e.nodeType||oi(e)||tg(e))return Wn(e)?Nl(e,r,t,n,i):e;var a={},o;for(o in e)a[o]=Nl(e[o],r,t,n,i);return a},Qf=function(e,t,n,i,r,a){var o,l,c,h;if(Ai[e]&&(o=new Ai[e]).init(r,o.rawVars?t[e]:CS(t[e],i,r,a,n),n,i,a)!==!1&&(n._pt=l=new xi(n._pt,r,e,0,1,o.render,o,0,o.priority),n!==uo))for(c=n._ptLookup[n._targets.indexOf(r)],h=o._props.length;h--;)c[o._props[h]]=l;return o},Ar,zf,ep=function s(e,t,n){var i=e.vars,r=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,d=i.yoyoEase,u=i.keyframes,f=i.autoRevert,m=e._dur,g=e._startAt,p=e._targets,x=e.parent,y=x&&x.data==="nested"?x.vars.targets:p,b=e._overwrite==="auto"&&!kf,M=e.timeline,w=i.easeReverse||d,T,_,S,I,R,k,C,D,N,F,V,O,X;if(M&&(!u||!r)&&(r="none"),e._ease=ia(r,Ul.ease),e._rEase=w&&(ia(w)||e._ease),e._from=!M&&!!i.runBackwards,e._from&&(e.ratio=1),!M||u&&!i.stagger){if(D=p[0]?Cr(p[0]).harness:0,O=D&&i[D.prop],T=gu(i,Xf),g&&(g._zTime<0&&g.progress(1),t<0&&h&&o&&!f?g.render(-1,!0):g.revert(h&&m?uu:nS),g._lazy=0),a){if(Pr(e._startAt=Cn.set(p,Wi({data:"isStart",overwrite:!1,parent:x,immediateRender:!0,lazy:!g&&Ci(l),startAt:null,delay:0,onUpdate:c&&function(){return Gi(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(ei||!o&&!f)&&e._startAt.revert(uu),o&&m&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(h&&m&&!g){if(t&&(o=!1),S=Wi({overwrite:!1,data:"isFromStart",lazy:o&&!g&&Ci(l),immediateRender:o,stagger:0,parent:x},T),O&&(S[D.prop]=O),Pr(e._startAt=Cn.set(p,S)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(ei?e._startAt.revert(uu):e._startAt.render(-1,!0)),e._zTime=t,!o)s(e._startAt,Kt,Kt);else if(!t)return}for(e._pt=e._ptCache=0,l=m&&Ci(l)||l&&!m,_=0;_<p.length;_++){if(R=p[_],C=R._gsap||Yf(p)[_]._gsap,e._ptLookup[_]=F={},Nf[C.id]&&Rr.length&&mu(),V=y===p?_:y.indexOf(R),D&&(N=new D).init(R,O||T,e,V,y)!==!1&&(e._pt=I=new xi(e._pt,R,N.name,0,1,N.render,N,0,N.priority),N._props.forEach(function(Y){F[Y]=I}),N.priority&&(k=1)),!D||O)for(S in T)Ai[S]&&(N=Qf(S,T,e,V,R,y))?N.priority&&(k=1):F[S]=I=jf.call(e,R,S,"get",T[S],V,y,0,i.stringFilter);e._op&&e._op[_]&&e.kill(R,e._op[_]),b&&e._pt&&(Ar=e,_n.killTweensOf(R,F,e.globalTime(t)),X=!e.parent,Ar=0),e._pt&&l&&(Nf[C.id]=1)}k&&sp(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!X,u&&t<=0&&M.render(rs,!0,!0)},PS=function(e,t,n,i,r,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],h,d,u,f;if(!c)for(c=e._ptCache[t]=[],u=e._ptLookup,f=e._targets.length;f--;){if(h=u[f][t],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==t&&h.fp!==t;)h=h._next;if(!h)return zf=1,e.vars[t]="+=0",ep(e,o),zf=0,l?Fl(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(f=c.length;f--;)d=c[f],h=d._pt||d,h.s=(i||i===0)&&!r?i:h.s+(i||0)+a*h.c,h.c=n-h.s,d.e&&(d.e=Tn(n)+ti(d.e)),d.b&&(d.b=h.s+ti(d.b))},IS=function(e,t){var n=e[0]?Cr(e[0]).harness:0,i=n&&n.aliases,r,a,o,l;if(!i)return t;r=fo({},t);for(a in i)if(a in r)for(l=i[a].split(","),o=l.length;o--;)r[l[o]]=r[a];return r},LS=function(e,t,n,i){var r=t.ease||i||"power1.inOut",a,o;if(oi(t))o=n[e]||(n[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:r})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:r})},Nl=function(e,t,n,i,r){return En(e)?e.call(t,n,i,r):Wn(e)&&~e.indexOf("random(")?_o(e):e},vu=qf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Tg={};_i(vu+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return Tg[s]=1});vu=vu.split(",");var Cn=(function(s){Q0(e,s);function e(n,i,r,a){var o;typeof i=="number"&&(r.duration=i,i=r,r=null),o=s.call(this,a?i:Ll(i))||this;var l=o.vars,c=l.duration,h=l.delay,d=l.immediateRender,u=l.stagger,f=l.overwrite,m=l.keyframes,g=l.defaults,p=l.scrollTrigger,x=i.parent||_n,y=(oi(n)||tg(n)?ar(n[0]):"length"in i)?[n]:as(n),b,M,w,T,_,S,I,R;if(o._targets=y.length?Yf(y):Fl("GSAP target "+n+" not found. https://gsap.com",!Pi.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=f,m||u||hu(c)||hu(h)){i=o.vars;var k=i.easeReverse||i.yoyoEase;if(b=o.timeline=new ai({data:"nested",defaults:g||{},targets:x&&x.data==="nested"?x.vars.targets:y}),b.kill(),b.parent=b._dp=sr(o),b._start=0,u||hu(c)||hu(h)){if(T=y.length,I=u&&mg(u),Gs(u))for(_ in u)~vu.indexOf(_)&&(R||(R={}),R[_]=u[_]);for(M=0;M<T;M++)w=gu(i,Tg),w.stagger=0,k&&(w.easeReverse=k),R&&fo(w,R),S=y[M],w.duration=+Nl(c,sr(o),M,S,y),w.delay=(+Nl(h,sr(o),M,S,y)||0)-o._delay,!u&&T===1&&w.delay&&(o._delay=h=w.delay,o._start+=h,w.delay=0),b.to(S,w,I?I(M,S,y):0),b._ease=Bt.none;b.duration()?c=h=0:o.timeline=0}else if(m){Ll(Wi(b.vars.defaults,{ease:"none"})),b._ease=ia(m.ease||i.ease||"none");var C=0,D,N,F;if(oi(m))m.forEach(function(V){return b.to(y,V,">")}),b.duration();else{w={};for(_ in m)_==="ease"||_==="easeEach"||LS(_,m[_],w,m.easeEach);for(_ in w)for(D=w[_].sort(function(V,O){return V.t-O.t}),C=0,M=0;M<D.length;M++)N=D[M],F={ease:N.e,duration:(N.t-(M?D[M-1].t:0))/100*c},F[_]=N.v,b.to(y,F,C),C+=F.duration;b.duration()<c&&b.to({},{duration:c-b.duration()})}}c||o.duration(c=b.duration())}else o.timeline=0;return f===!0&&!kf&&(Ar=sr(o),_n.killTweensOf(y),Ar=0),Hs(x,sr(o),r),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(d||!c&&!m&&o._start===gn(x._time)&&Ci(d)&&lS(sr(o))&&x.data!=="nested")&&(o._tTime=-Kt,o.render(Math.max(0,-h)||0)),p&&ug(sr(o),p),o}var t=e.prototype;return t.render=function(i,r,a){var o=this._time,l=this._tDur,c=this._dur,h=i<0,d=i>l-Kt&&!h?l:i<Kt?0:i,u,f,m,g,p,x,y,b;if(!c)hS(this,i,r,a);else if(d!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(u=d,b=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(g*100+i,r,a);if(u=gn(d%g),d===l?(m=this._repeat,u=c):(p=gn(d/g),m=~~p,m&&m===p?(u=c,m--):u>c&&(u=c)),x=this._yoyo&&m&1,x&&(u=c-u),p=po(this._tTime,g),u===o&&!a&&this._initted&&m===p)return this._tTime=d,this;m!==p&&this.vars.repeatRefresh&&!x&&!this._lock&&u!==g&&this._initted&&(this._lock=a=1,this.render(gn(g*m),!0).invalidate()._lock=0)}if(!this._initted){if(dg(this,h?i:u,a,r,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&m!==p))return this;if(c!==this._dur)return this.render(i,r,a)}if(this._rEase){var M=u<o;if(M!==this._inv){var w=M?o:c-o;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=w?(M?-1:1)/w:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((u-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(u/c);if(this._from&&(this.ratio=y=1-y),this._tTime=d,this._time=u,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!r&&!p&&(Gi(this,"onStart"),this._tTime!==d))return this;for(f=this._pt;f;)f.r(y,f.d),f=f._next;b&&b.render(i<0?i:b._dur*b._ease(u/this._dur),r,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(h&&Uf(this,i,r,a),Gi(this,"onUpdate")),this._repeat&&m!==p&&this.vars.onRepeat&&!r&&this.parent&&Gi(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(h&&!this._onUpdate&&Uf(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Pr(this,1),!r&&!(h&&!o)&&(d||o||x)&&(Gi(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,a,o,l){Bl||Ri.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||ep(this,c),h=this._ease(c/this._dur),PS(this,i,r,a,o,h,c,l)?this.resetTo(i,r,a,o,1):(Tu(this,0),this.parent||cg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Pl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!ei),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Ar&&Ar.vars.overwrite!==!0)._first||Pl(this),this.parent&&a!==this.timeline.totalDuration()&&mo(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?as(i):o,c=this._ptLookup,h=this._pt,d,u,f,m,g,p,x;if((!r||r==="all")&&aS(o,l))return r==="all"&&(this._pt=0),Pl(this);for(d=this._op=this._op||[],r!=="all"&&(Wn(r)&&(g={},_i(r,function(y){return g[y]=1}),r=g),r=IS(o,r)),x=o.length;x--;)if(~l.indexOf(o[x])){u=c[x],r==="all"?(d[x]=r,m=u,f={}):(f=d[x]=d[x]||{},m=r);for(g in m)p=u&&u[g],p&&((!("kill"in p.d)||p.d.kill(g)===!0)&&bu(this,p,"_pt"),delete u[g]),f!=="all"&&(f[g]=1)}return this._initted&&!this._pt&&h&&Pl(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return Dl(1,arguments)},e.delayedCall=function(i,r,a,o){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(i,r,a){return Dl(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,a){return _n.killTweensOf(i,r,a)},e})(zl);Wi(Cn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});_i("staggerTo,staggerFrom,staggerFromTo",function(s){Cn[s]=function(){var e=new ai,t=Ff.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});var tp=function(e,t,n){return e[t]=n},wg=function(e,t,n){return e[t](n)},DS=function(e,t,n,i){return e[t](i.fp,n)},NS=function(e,t,n){return e.setAttribute(t,n)},wu=function(e,t){return En(e[t])?wg:Mu(e[t])&&e.setAttribute?NS:tp},Ag=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},US=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},np=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},ip=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},FS=function(e,t,n,i){for(var r=this._pt,a;r;)a=r._next,r.p===i&&r.modifier(e,t,n),r=a},OS=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?bu(this,t,"_pt"):t.dep||(n=1),t=i;return!n},BS=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},sp=function(e){for(var t=e._pt,n,i,r,a;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:a)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:a=t,t=n}e._pt=r},xi=(function(){function s(t,n,i,r,a,o,l,c,h){this.t=n,this.s=r,this.c=a,this.p=i,this.r=o||Ag,this.d=l||this,this.set=c||tp,this.pr=h||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=BS,this.m=n,this.mt=r,this.tween=i},s})();_i(qf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return Xf[s]=1});Vi.TweenMax=Vi.TweenLite=Cn;Vi.TimelineLite=Vi.TimelineMax=ai;_n=new ai({sortChildren:!1,defaults:Ul,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Pi.stringFilter=Jf;var sa=[],fu={},zS=[],j0=0,kS=0,Pf=function(e){return(fu[e]||zS).map(function(t){return t()})},kl=function(){var e=Date.now(),t=[];e-j0>2&&(Pf("matchMediaInit"),sa.forEach(function(n){var i=n.queries,r=n.conditions,a,o,l,c;for(o in i)a=ks.matchMedia(i[o]).matches,a&&(l=1),a!==r[o]&&(r[o]=a,c=1);c&&(n.revert(),l&&t.push(n))}),Pf("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),j0=e,Pf("matchMedia"))},Rg=(function(){function s(t,n){this.selector=n&&Of(n),this.data=[],this._r=[],this.isReverted=!1,this.id=kS++,t&&this.add(t)}var e=s.prototype;return e.add=function(n,i,r){En(n)&&(r=i,i=n,n=En);var a=this,o=function(){var c=un,h=a.selector,d;return c&&c!==a&&c.data.push(a),r&&(a.selector=Of(r)),un=a,d=i.apply(a,arguments),En(d)&&a._r.push(d),un=c,a.selector=h,a.isReverted=!1,d};return a.last=o,n===En?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var i=un;un=null,n(this),un=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof Cn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var o=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return o.splice(o.indexOf(h),1)}));for(o.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,d){return d.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof ai?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Cn)&&c.revert&&c.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=sa.length;a--;)sa[a].id===this.id&&sa.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(kl):o.removeEventListener("change",kl)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},s})(),HS=(function(){function s(t){this.contexts=[],this.scope=t,un&&un.data.push(this)}var e=s.prototype;return e.add=function(n,i,r){Gs(n)||(n={matches:n});var a=new Rg(0,r||this.scope),o=a.conditions={},l,c,h;un&&!a.selector&&(a.selector=un.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?h=1:(l=ks.matchMedia(n[c]),l&&(sa.indexOf(a)<0&&sa.push(a),(o[c]=l.matches)&&(h=1),l.addListener?l.addListener(kl):l.addEventListener("change",kl),(a._mqs||(a._mqs=[])).push(l)));return h&&i(a,function(d){return a.add(null,d)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),yu={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return Mg(i)})},timeline:function(e){return new ai(e)},getTweensOf:function(e,t){return _n.getTweensOf(e,t)},getProperty:function(e,t,n,i){Wn(e)&&(e=as(e)[0]);var r=Cr(e||{}).get,a=n?lg:og;return n==="native"&&(n=""),e&&(t?a((Ai[t]&&Ai[t].get||r)(e,t,n,i)):function(o,l,c){return a((Ai[o]&&Ai[o].get||r)(e,o,l,c))})},quickSetter:function(e,t,n){if(e=as(e),e.length>1){var i=e.map(function(h){return li.quickSetter(h,t,n)}),r=i.length;return function(h){for(var d=r;d--;)i[d](h)}}e=e[0]||{};var a=Ai[t],o=Cr(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(h){var d=new a;uo._pt=0,d.init(e,n?h+n:h,uo,0,[e]),d.render(1,d),uo._pt&&ip(1,uo)}:o.set(e,l);return a?c:function(h){return c(e,l,n?h+n:h,o,1)}},quickTo:function(e,t,n){var i,r=li.to(e,Wi((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,h){return r.resetTo(t,l,c,h)};return a.tween=r,a},isTweening:function(e){return _n.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ia(e.ease,Ul.ease)),Y0(Ul,e||{})},config:function(e){return Y0(Pi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,a=e.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!Ai[o]&&!Vi[o]&&Fl(t+" effect requires "+o+" plugin.")}),wf[t]=function(o,l,c){return n(as(o),Wi(l||{},r),c)},a&&(ai.prototype[t]=function(o,l,c){return this.add(wf[t](o,Gs(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){Bt[e]=ia(t)},parseEase:function(e,t){return arguments.length?ia(e,t):Bt},getById:function(e){return _n.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new ai(e),i,r;for(n.smoothChildTiming=Ci(e.smoothChildTiming),_n.remove(n),n._dp=0,n._time=n._tTime=_n._time,i=_n._first;i;)r=i._next,(t||!(!i._dur&&i instanceof Cn&&i.vars.onComplete===i._targets[0]))&&Hs(n,i,i._start-i._delay),i=r;return Hs(_n,n,0),n},context:function(e,t){return e?new Rg(e,t):un},matchMedia:function(e){return new HS(e)},matchMediaRefresh:function(){return sa.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||kl()},addEventListener:function(e,t){var n=fu[e]||(fu[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=fu[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:xS,wrapYoyo:vS,distribute:mg,random:_g,snap:gg,normalize:_S,getUnit:ti,clamp:fS,splitColor:Sg,toArray:as,selector:Of,mapRange:vg,pipe:mS,unitize:gS,interpolate:yS,shuffle:pg},install:ig,effects:wf,ticker:Ri,updateRoot:ai.updateRoot,plugins:Ai,globalTimeline:_n,core:{PropTween:xi,globals:sg,Tween:Cn,Timeline:ai,Animation:zl,getCache:Cr,_removeLinkedListItem:bu,reverting:function(){return ei},context:function(e){return e&&un&&(un.data.push(e),e._ctx=un),un},suppressOverwrites:function(e){return kf=e}}};_i("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return yu[s]=Cn[s]});Ri.add(ai.updateRoot);uo=yu.to({},{duration:0});var GS=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},VS=function(e,t){var n=e._targets,i,r,a;for(i in t)for(r=n.length;r--;)a=e._ptLookup[r][i],a&&(a=a.d)&&(a._pt&&(a=GS(a,i)),a&&a.modifier&&a.modifier(t[i],e,n[r],i))},If=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,a){a._onInit=function(o){var l,c;if(Wn(r)&&(l={},_i(r,function(h){return l[h]=1}),r=l),t){l={};for(c in r)l[c]=t(r[c]);r=l}VS(o,r)}}}},li=yu.registerPlugin({name:"attr",init:function(e,t,n,i,r){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],i,r,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)ei?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},If("roundProps",Bf),If("modifiers"),If("snap",gg))||yu;Cn.version=ai.version=li.version="3.15.1";ng=1;Hf()&&go();var WS=Bt.Power0,XS=Bt.Power1,qS=Bt.Power2,YS=Bt.Power3,$S=Bt.Power4,ZS=Bt.Linear,JS=Bt.Quad,KS=Bt.Cubic,jS=Bt.Quart,QS=Bt.Quint,eb=Bt.Strong,tb=Bt.Elastic,nb=Bt.Back,ib=Bt.SteppedEase,sb=Bt.Bounce,rb=Bt.Sine,ab=Bt.Expo,ob=Bt.Circ;var Cg,Lr,vo,hp,ua,lb,Pg,up,cb=function(){return typeof window<"u"},lr={},ha=180/Math.PI,yo=Math.PI/180,xo=Math.atan2,Ig=1e8,dp=/([A-Z])/g,hb=/(left|right|width|margin|padding|x)/i,ub=/[\s,\(]\S/,Vs={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},ap=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},db=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},fb=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},pb=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},mb=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},zg=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},kg=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},gb=function(e,t,n){return e.style[t]=n},_b=function(e,t,n){return e.style.setProperty(t,n)},xb=function(e,t,n){return e._gsap[t]=n},vb=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},yb=function(e,t,n,i,r){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(r,a)},Mb=function(e,t,n,i,r){var a=e._gsap;a[t]=n,a.renderTransform(r,a)},xn="transform",Ii=xn+"Origin",Sb=function s(e,t){var n=this,i=this.target,r=i.style,a=i._gsap;if(e in lr&&r){if(this.tfm=this.tfm||{},e!=="transform")e=Vs[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=or(i,o)}):this.tfm[e]=a.x?a[e]:or(i,e),e===Ii&&(this.tfm.zOrigin=a.zOrigin);else return Vs.transform.split(",").forEach(function(o){return s.call(n,o,t)});if(this.props.indexOf(xn)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Ii,t,"")),e=xn}(r||t)&&this.props.push(e,t,r[e])},Hg=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},bb=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,a;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(dp,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=up(),(!r||!r.isStart)&&!n[xn]&&(Hg(n),i.zOrigin&&n[Ii]&&(n[Ii]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Gg=function(e,t){var n={target:e,props:[],revert:bb,save:Sb};return e._gsap||li.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},Vg,op=function(e,t){var n=Lr.createElementNS?Lr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Lr.createElement(e);return n&&n.style?n:Lr.createElement(e)},Xi=function s(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(dp,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&s(e,Mo(t)||t,1)||""},Lg="O,Moz,ms,Ms,Webkit".split(","),Mo=function(e,t,n){var i=t||ua,r=i.style,a=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(Lg[a]+e in r););return a<0?null:(a===3?"ms":a>=0?Lg[a]:"")+e},lp=function(){cb()&&window.document&&(Cg=window,Lr=Cg.document,vo=Lr.documentElement,ua=op("div")||{style:{}},lb=op("div"),xn=Mo(xn),Ii=xn+"Origin",ua.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Vg=!!Mo("perspective"),up=li.core.reverting,hp=1)},Dg=function(e){var t=e.ownerSVGElement,n=op("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),r;i.style.display="block",n.appendChild(i),vo.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),vo.removeChild(n),r},Ng=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Wg=function(e){var t,n;try{t=e.getBBox()}catch{t=Dg(e),n=1}return t&&(t.width||t.height)||n||(t=Dg(e)),t&&!t.width&&!t.x&&!t.y?{x:+Ng(e,["x","cx","x1"])||0,y:+Ng(e,["y","cy","y1"])||0,width:0,height:0}:t},Xg=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Wg(e))},Nr=function(e,t){if(t){var n=e.style,i;t in lr&&t!==Ii&&(t=xn),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(dp,"-$1").toLowerCase())):n.removeAttribute(t)}},Dr=function(e,t,n,i,r,a){var o=new xi(e._pt,t,n,0,1,a?kg:zg);return e._pt=o,o.b=i,o.e=r,e._props.push(n),o},Ug={deg:1,rad:1,turn:1},Eb={grid:1,flex:1},Ur=function s(e,t,n,i){var r=parseFloat(n)||0,a=(n+"").trim().substr((r+"").length)||"px",o=ua.style,l=hb.test(t),c=e.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),d=100,u=i==="px",f=i==="%",m,g,p,x;if(i===a||!r||Ug[i]||Ug[a])return r;if(a!=="px"&&!u&&(r=s(e,t,n,"px")),x=e.getCTM&&Xg(e),(f||a==="%")&&(lr[t]||~t.indexOf("adius")))return m=x?e.getBBox()[l?"width":"height"]:e[h],Tn(f?r/m*d:r/100*m);if(o[l?"width":"height"]=d+(u?a:i),g=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,x&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===Lr||!g.appendChild)&&(g=Lr.body),p=g._gsap,p&&f&&p.width&&l&&p.time===Ri.time&&!p.uncache)return Tn(r/p.width*d);if(f&&(t==="height"||t==="width")){var y=e.style[t];e.style[t]=d+i,m=e[h],y?e.style[t]=y:Nr(e,t)}else(f||a==="%")&&!Eb[Xi(g,"display")]&&(o.position=Xi(e,"position")),g===e&&(o.position="static"),g.appendChild(ua),m=ua[h],g.removeChild(ua),o.position="absolute";return l&&f&&(p=Cr(g),p.time=Ri.time,p.width=g[h]),Tn(u?m*r/d:m&&r?d/m*r:0)},or=function(e,t,n,i){var r;return hp||lp(),t in Vs&&t!=="transform"&&(t=Vs[t],~t.indexOf(",")&&(t=t.split(",")[0])),lr[t]&&t!=="transform"?(r=Wl(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:Ru(Xi(e,Ii))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=Au[t]&&Au[t](e,t,n)||Xi(e,t)||$f(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Ur(e,t,r,n)+n:r},Tb=function(e,t,n,i){if(!n||n==="none"){var r=Mo(t,e,1),a=r&&Xi(e,r,1);a&&a!==n?(t=r,n=a):t==="borderColor"&&(n=Xi(e,"borderTopColor"))}var o=new xi(this._pt,e.style,t,0,1,np),l=0,c=0,h,d,u,f,m,g,p,x,y,b,M,w;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Xi(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=e.style[t],e.style[t]=i,i=Xi(e,t)||i,g?e.style[t]=g:Nr(e,t)),h=[n,i],Jf(h),n=h[0],i=h[1],u=n.match(ra)||[],w=i.match(ra)||[],w.length){for(;d=ra.exec(i);)p=d[0],y=i.substring(l,d.index),m?m=(m+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(m=1),p!==(g=u[c++]||"")&&(f=parseFloat(g)||0,M=g.substr((f+"").length),p.charAt(1)==="="&&(p=aa(f,p)+M),x=parseFloat(p),b=p.substr((x+"").length),l=ra.lastIndex-b.length,b||(b=b||Pi.units[t]||M,l===i.length&&(i+=b,o.e+=b)),M!==b&&(f=Ur(e,t,g,b)||0),o._pt={_next:o._pt,p:y||c===1?y:",",s:f,c:x-f,m:m&&m<4||t==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=t==="display"&&i==="none"?kg:zg;return Vf.test(i)&&(o.e=0),this._pt=o,o},Fg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},wb=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Fg[n]||n,t[1]=Fg[i]||i,t.join(" ")},Ab=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,a=n._gsap,o,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)o=r[c],lr[o]&&(l=1,o=o==="transformOrigin"?Ii:xn),Nr(n,o);l&&(Nr(n,xn),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Wl(n,1),a.uncache=1,Hg(i)))}},Au={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var a=e._pt=new xi(e._pt,t,n,0,0,Ab);return a.u=i,a.pr=-10,a.tween=r,e._props.push(n),1}}},Vl=[1,0,0,1,0,0],qg={},Yg=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Og=function(e){var t=Xi(e,xn);return Yg(t)?Vl:t.substr(7).match(Gf).map(Tn)},fp=function(e,t){var n=e._gsap||Cr(e),i=e.style,r=Og(e),a,o,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Vl:r):(r===Vl&&!e.offsetParent&&e!==vo&&!n.svg&&(l=i.display,i.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,vo.appendChild(e)),r=Og(e),l?i.display=l:Nr(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):vo.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},cp=function(e,t,n,i,r,a){var o=e._gsap,l=r||fp(e,!0),c=o.xOrigin||0,h=o.yOrigin||0,d=o.xOffset||0,u=o.yOffset||0,f=l[0],m=l[1],g=l[2],p=l[3],x=l[4],y=l[5],b=t.split(" "),M=parseFloat(b[0])||0,w=parseFloat(b[1])||0,T,_,S,I;n?l!==Vl&&(_=f*p-m*g)&&(S=M*(p/_)+w*(-g/_)+(g*y-p*x)/_,I=M*(-m/_)+w*(f/_)-(f*y-m*x)/_,M=S,w=I):(T=Wg(e),M=T.x+(~b[0].indexOf("%")?M/100*T.width:M),w=T.y+(~(b[1]||b[0]).indexOf("%")?w/100*T.height:w)),i||i!==!1&&o.smooth?(x=M-c,y=w-h,o.xOffset=d+(x*f+y*g)-x,o.yOffset=u+(x*m+y*p)-y):o.xOffset=o.yOffset=0,o.xOrigin=M,o.yOrigin=w,o.smooth=!!i,o.origin=t,o.originIsAbsolute=!!n,e.style[Ii]="0px 0px",a&&(Dr(a,o,"xOrigin",c,M),Dr(a,o,"yOrigin",h,w),Dr(a,o,"xOffset",d,o.xOffset),Dr(a,o,"yOffset",u,o.yOffset)),e.setAttribute("data-svg-origin",M+" "+w)},Wl=function(e,t){var n=e._gsap||new Kf(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=Xi(e,Ii)||"0",h,d,u,f,m,g,p,x,y,b,M,w,T,_,S,I,R,k,C,D,N,F,V,O,X,Y,J,pe,fe,ke,Z,te;return h=d=u=g=p=x=y=b=M=0,f=m=1,n.svg=!!(e.getCTM&&Xg(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[xn]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[xn]!=="none"?l[xn]:"")),i.scale=i.rotate=i.translate="none"),_=fp(e,n.svg),n.svg&&(n.uncache?(X=e.getBBox(),c=n.xOrigin-X.x+"px "+(n.yOrigin-X.y)+"px",O=""):O=!t&&e.getAttribute("data-svg-origin"),cp(e,O||c,!!O||n.originIsAbsolute,n.smooth!==!1,_)),w=n.xOrigin||0,T=n.yOrigin||0,_!==Vl&&(k=_[0],C=_[1],D=_[2],N=_[3],h=F=_[4],d=V=_[5],_.length===6?(f=Math.sqrt(k*k+C*C),m=Math.sqrt(N*N+D*D),g=k||C?xo(C,k)*ha:0,y=D||N?xo(D,N)*ha+g:0,y&&(m*=Math.abs(Math.cos(y*yo))),n.svg&&(h-=w-(w*k+T*D),d-=T-(w*C+T*N))):(te=_[6],ke=_[7],J=_[8],pe=_[9],fe=_[10],Z=_[11],h=_[12],d=_[13],u=_[14],S=xo(te,fe),p=S*ha,S&&(I=Math.cos(-S),R=Math.sin(-S),O=F*I+J*R,X=V*I+pe*R,Y=te*I+fe*R,J=F*-R+J*I,pe=V*-R+pe*I,fe=te*-R+fe*I,Z=ke*-R+Z*I,F=O,V=X,te=Y),S=xo(-D,fe),x=S*ha,S&&(I=Math.cos(-S),R=Math.sin(-S),O=k*I-J*R,X=C*I-pe*R,Y=D*I-fe*R,Z=N*R+Z*I,k=O,C=X,D=Y),S=xo(C,k),g=S*ha,S&&(I=Math.cos(S),R=Math.sin(S),O=k*I+C*R,X=F*I+V*R,C=C*I-k*R,V=V*I-F*R,k=O,F=X),p&&Math.abs(p)+Math.abs(g)>359.9&&(p=g=0,x=180-x),f=Tn(Math.sqrt(k*k+C*C+D*D)),m=Tn(Math.sqrt(V*V+te*te)),S=xo(F,V),y=Math.abs(S)>2e-4?S*ha:0,M=Z?1/(Z<0?-Z:Z):0),n.svg&&(O=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!Yg(Xi(e,xn)),O&&e.setAttribute("transform",O))),Math.abs(y)>90&&Math.abs(y)<270&&(r?(f*=-1,y+=g<=0?180:-180,g+=g<=0?180:-180):(m*=-1,y+=y<=0?180:-180)),t=t||n.uncache,n.x=h-((n.xPercent=h&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-h)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=u+a,n.scaleX=Tn(f),n.scaleY=Tn(m),n.rotation=Tn(g)+o,n.rotationX=Tn(p)+o,n.rotationY=Tn(x)+o,n.skewX=y+o,n.skewY=b+o,n.transformPerspective=M+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Ii]=Ru(c)),n.xOffset=n.yOffset=0,n.force3D=Pi.force3D,n.renderTransform=n.svg?Cb:Vg?$g:Rb,n.uncache=0,n},Ru=function(e){return(e=e.split(" "))[0]+" "+e[1]},rp=function(e,t,n){var i=ti(t);return Tn(parseFloat(t)+parseFloat(Ur(e,"x",n+"px",i)))+i},Rb=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,$g(e,t)},la="0deg",Gl="0px",ca=") ",$g=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,h=n.rotationY,d=n.rotationX,u=n.skewX,f=n.skewY,m=n.scaleX,g=n.scaleY,p=n.transformPerspective,x=n.force3D,y=n.target,b=n.zOrigin,M="",w=x==="auto"&&e&&e!==1||x===!0;if(b&&(d!==la||h!==la)){var T=parseFloat(h)*yo,_=Math.sin(T),S=Math.cos(T),I;T=parseFloat(d)*yo,I=Math.cos(T),a=rp(y,a,_*I*-b),o=rp(y,o,-Math.sin(T)*-b),l=rp(y,l,S*I*-b+b)}p!==Gl&&(M+="perspective("+p+ca),(i||r)&&(M+="translate("+i+"%, "+r+"%) "),(w||a!==Gl||o!==Gl||l!==Gl)&&(M+=l!==Gl||w?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+ca),c!==la&&(M+="rotate("+c+ca),h!==la&&(M+="rotateY("+h+ca),d!==la&&(M+="rotateX("+d+ca),(u!==la||f!==la)&&(M+="skew("+u+", "+f+ca),(m!==1||g!==1)&&(M+="scale("+m+", "+g+ca),y.style[xn]=M||"translate(0, 0)"},Cb=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,h=n.skewY,d=n.scaleX,u=n.scaleY,f=n.target,m=n.xOrigin,g=n.yOrigin,p=n.xOffset,x=n.yOffset,y=n.forceCSS,b=parseFloat(a),M=parseFloat(o),w,T,_,S,I;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=yo,c*=yo,w=Math.cos(l)*d,T=Math.sin(l)*d,_=Math.sin(l-c)*-u,S=Math.cos(l-c)*u,c&&(h*=yo,I=Math.tan(c-h),I=Math.sqrt(1+I*I),_*=I,S*=I,h&&(I=Math.tan(h),I=Math.sqrt(1+I*I),w*=I,T*=I)),w=Tn(w),T=Tn(T),_=Tn(_),S=Tn(S)):(w=d,S=u,T=_=0),(b&&!~(a+"").indexOf("px")||M&&!~(o+"").indexOf("px"))&&(b=Ur(f,"x",a,"px"),M=Ur(f,"y",o,"px")),(m||g||p||x)&&(b=Tn(b+m-(m*w+g*_)+p),M=Tn(M+g-(m*T+g*S)+x)),(i||r)&&(I=f.getBBox(),b=Tn(b+i/100*I.width),M=Tn(M+r/100*I.height)),I="matrix("+w+","+T+","+_+","+S+","+b+","+M+")",f.setAttribute("transform",I),y&&(f.style[xn]=I)},Pb=function(e,t,n,i,r){var a=360,o=Wn(r),l=parseFloat(r)*(o&&~r.indexOf("rad")?ha:1),c=l-i,h=i+c+"deg",d,u;return o&&(d=r.split("_")[1],d==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),d==="cw"&&c<0?c=(c+a*Ig)%a-~~(c/a)*a:d==="ccw"&&c>0&&(c=(c-a*Ig)%a-~~(c/a)*a)),e._pt=u=new xi(e._pt,t,n,i,c,db),u.e=h,u.u="deg",e._props.push(n),u},Bg=function(e,t){for(var n in t)e[n]=t[n];return e},Ib=function(e,t,n){var i=Bg({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,h,d,u,f,m;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[xn]=t,o=Wl(n,1),Nr(n,xn),n.setAttribute("transform",c)):(c=getComputedStyle(n)[xn],a[xn]=t,o=Wl(n,1),a[xn]=c);for(l in lr)c=i[l],h=o[l],c!==h&&r.indexOf(l)<0&&(f=ti(c),m=ti(h),d=f!==m?Ur(n,l,c,m):parseFloat(c),u=parseFloat(h),e._pt=new xi(e._pt,o,l,d,u-d,ap),e._pt.u=m||0,e._props.push(l));Bg(o,i)};_i("padding,margin,Width,Radius",function(s,e){var t="Top",n="Right",i="Bottom",r="Left",a=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(o){return e<2?s+o:"border"+o+s});Au[e>1?"border"+s:s]=function(o,l,c,h,d){var u,f;if(arguments.length<4)return u=a.map(function(m){return or(o,m,c)}),f=u.join(" "),f.split(u[0]).length===5?u[0]:f;u=(h+"").split(" "),f={},a.forEach(function(m,g){return f[m]=u[g]=u[g]||u[(g-1)/2|0]}),o.init(l,f,d)}});var pp={name:"css",register:lp,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var a=this._props,o=e.style,l=n.vars.startAt,c,h,d,u,f,m,g,p,x,y,b,M,w,T,_,S,I;hp||lp(),this.styles=this.styles||Gg(e),S=this.styles.props,this.tween=n;for(g in t)if(g!=="autoRound"&&(h=t[g],!(Ai[g]&&Qf(g,t,n,i,e,r)))){if(f=typeof h,m=Au[g],f==="function"&&(h=h.call(n,i,e,r),f=typeof h),f==="string"&&~h.indexOf("random(")&&(h=_o(h)),m)m(this,e,g,h,n)&&(_=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(g)+"").trim(),h+="",rr.lastIndex=0,rr.test(c)||(p=ti(c),x=ti(h),x?p!==x&&(c=Ur(e,g,c,x)+x):p&&(h+=p)),this.add(o,"setProperty",c,h,i,r,0,0,g),a.push(g),S.push(g,0,o[g]);else if(f!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,e,r):l[g],Wn(c)&&~c.indexOf("random(")&&(c=_o(c)),ti(c+"")||c==="auto"||(c+=Pi.units[g]||ti(or(e,g))||""),(c+"").charAt(1)==="="&&(c=or(e,g))):c=or(e,g),u=parseFloat(c),y=f==="string"&&h.charAt(1)==="="&&h.substr(0,2),y&&(h=h.substr(2)),d=parseFloat(h),g in Vs&&(g==="autoAlpha"&&(u===1&&or(e,"visibility")==="hidden"&&d&&(u=0),S.push("visibility",0,o.visibility),Dr(this,o,"visibility",u?"inherit":"hidden",d?"inherit":"hidden",!d)),g!=="scale"&&g!=="transform"&&(g=Vs[g],~g.indexOf(",")&&(g=g.split(",")[0]))),b=g in lr,b){if(this.styles.save(g),I=h,f==="string"&&h.substring(0,6)==="var(--"){if(h=Xi(e,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var R=e.style.perspective;e.style.perspective=h,h=Xi(e,"perspective"),R?e.style.perspective=R:Nr(e,"perspective")}d=parseFloat(h)}if(M||(w=e._gsap,w.renderTransform&&!t.parseTransform||Wl(e,t.parseTransform),T=t.smoothOrigin!==!1&&w.smooth,M=this._pt=new xi(this._pt,o,xn,0,1,w.renderTransform,w,0,-1),M.dep=1),g==="scale")this._pt=new xi(this._pt,w,"scaleY",w.scaleY,(y?aa(w.scaleY,y+d):d)-w.scaleY||0,ap),this._pt.u=0,a.push("scaleY",g),g+="X";else if(g==="transformOrigin"){S.push(Ii,0,o[Ii]),h=wb(h),w.svg?cp(e,h,0,T,0,this):(x=parseFloat(h.split(" ")[2])||0,x!==w.zOrigin&&Dr(this,w,"zOrigin",w.zOrigin,x),Dr(this,o,g,Ru(c),Ru(h)));continue}else if(g==="svgOrigin"){cp(e,h,1,T,0,this);continue}else if(g in qg){Pb(this,w,g,u,y?aa(u,y+h):h);continue}else if(g==="smoothOrigin"){Dr(this,w,"smooth",w.smooth,h);continue}else if(g==="force3D"){w[g]=h;continue}else if(g==="transform"){Ib(this,h,e);continue}}else g in o||(g=Mo(g)||g);if(b||(d||d===0)&&(u||u===0)&&!ub.test(h)&&g in o)p=(c+"").substr((u+"").length),d||(d=0),x=ti(h)||(g in Pi.units?Pi.units[g]:p),p!==x&&(u=Ur(e,g,c,x)),this._pt=new xi(this._pt,b?w:o,g,u,(y?aa(u,y+d):d)-u,!b&&(x==="px"||g==="zIndex")&&t.autoRound!==!1?mb:ap),this._pt.u=x||0,b&&I!==h?(this._pt.b=c,this._pt.e=I,this._pt.r=pb):p!==x&&x!=="%"&&(this._pt.b=c,this._pt.r=fb);else if(g in o)Tb.call(this,e,g,c,y?y+h:h);else if(g in e)this.add(e,g,c||e[g],y?y+h:h,i,r);else if(g!=="parseTransform"){Su(g,h);continue}b||(g in o?S.push(g,0,o[g]):typeof e[g]=="function"?S.push(g,2,e[g]()):S.push(g,1,c||e[g])),a.push(g)}}_&&sp(this)},render:function(e,t){if(t.tween._time||!up())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:or,aliases:Vs,getSetter:function(e,t,n){var i=Vs[t];return i&&i.indexOf(",")<0&&(t=i),t in lr&&t!==Ii&&(e._gsap.x||or(e,"x"))?n&&Pg===n?t==="scale"?vb:xb:(Pg=n||{})&&(t==="scale"?yb:Mb):e.style&&!Mu(e.style[t])?gb:~t.indexOf("-")?_b:wu(e,t)},core:{_removeProperty:Nr,_getMatrix:fp}};li.utils.checkPrefix=Mo;li.core.getStyleSaver=Gg;(function(s,e,t,n){var i=_i(s+","+e+","+t,function(r){lr[r]=1});_i(e,function(r){Pi.units[r]="deg",qg[r]=1}),Vs[i[13]]=s+","+e,_i(n,function(r){var a=r.split(":");Vs[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");_i("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){Pi.units[s]="px"});li.registerPlugin(pp);var Xl=li.registerPlugin(pp)||li,vw=Xl.core.Tween;var Zg={F:{a:.587,d:[["M",.066,0],["L",.066,.745],["L",.576,.745],["L",.576,.61],["L",.221,.61],["L",.221,.421],["L",.526,.421],["L",.526,.286],["L",.221,.286],["L",.221,0]]},Y:{a:.672,d:[["M",.259,0],["L",.259,.325],["L",.011,.745],["L",.188,.745],["L",.368,.429],["L",.305,.429],["L",.484,.745],["L",.661,.745],["L",.414,.326],["L",.414,0]]},P:{a:.649,d:[["M",.066,0],["L",.066,.745],["L",.352,.745],["Q",.429,.745,.4885,.718],["Q",.548,.691,.582,.638],["Q",.616,.585,.616,.507],["Q",.616,.431,.5815,.378],["Q",.547,.325,.4875,.2975],["Q",.428,.27,.352,.27],["L",.221,.27],["L",.221,0],["M",.221,.405],["L",.353,.405],["Q",.386,.405,.41,.418],["Q",.434,.431,.4475,.454],["Q",.461,.477,.461,.507],["Q",.461,.538,.4475,.561],["Q",.434,.584,.41,.597],["Q",.386,.61,.353,.61],["L",.221,.61]]},C:{a:.772,d:[["M",.42,-.012],["Q",.34,-.012,.2715,.017],["Q",.203,.046,.152,.098],["Q",.101,.15,.0725,.22],["Q",.044,.29,.044,.373],["Q",.044,.456,.072,.5265],["Q",.1,.597,.151,.6485],["Q",.202,.7,.2705,.7285],["Q",.339,.757,.42,.757],["Q",.501,.757,.5655,.73],["Q",.63,.703,.675,.658],["Q",.72,.613,.739,.558],["L",.602,.492],["Q",.583,.546,.5355,.5815],["Q",.488,.617,.42,.617],["Q",.354,.617,.304,.586],["Q",.254,.555,.2265,.5005],["Q",.199,.446,.199,.373],["Q",.199,.3,.2265,.245],["Q",.254,.19,.304,.159],["Q",.354,.128,.42,.128],["Q",.488,.128,.5355,.1635],["Q",.583,.199,.602,.253],["L",.739,.187],["Q",.72,.132,.675,.087],["Q",.63,.042,.5655,.015],["Q",.501,-.012,.42,-.012]]},O:{a:.878,d:[["M",.439,-.012],["Q",.355,-.012,.283,.017],["Q",.211,.046,.1575,.0985],["Q",.104,.151,.074,.221],["Q",.044,.291,.044,.373],["Q",.044,.455,.0735,.525],["Q",.103,.595,.1565,.647],["Q",.21,.699,.282,.728],["Q",.354,.757,.439,.757],["Q",.524,.757,.596,.728],["Q",.668,.699,.7215,.647],["Q",.775,.595,.8045,.525],["Q",.834,.455,.834,.373],["Q",.834,.291,.804,.221],["Q",.774,.151,.7205,.0985],["Q",.667,.046,.595,.017],["Q",.523,-.012,.439,-.012],["M",.439,.128],["Q",.49,.128,.5335,.146],["Q",.577,.164,.61,.1965],["Q",.643,.229,.661,.274],["Q",.679,.319,.679,.373],["Q",.679,.427,.661,.4715],["Q",.643,.516,.61,.549],["Q",.577,.582,.5335,.5995],["Q",.49,.617,.439,.617],["Q",.388,.617,.3445,.5995],["Q",.301,.582,.268,.549],["Q",.235,.516,.217,.4715],["Q",.199,.427,.199,.373],["Q",.199,.319,.217,.274],["Q",.235,.229,.268,.1965],["Q",.301,.164,.3445,.146],["Q",.388,.128,.439,.128]]},R:{a:.667,d:[["M",.066,0],["L",.066,.745],["L",.351,.745],["Q",.428,.745,.4875,.718],["Q",.547,.691,.581,.638],["Q",.615,.585,.615,.507],["Q",.615,.431,.58,.3775],["Q",.545,.324,.486,.297],["L",.656,0],["L",.482,0],["L",.298,.329],["L",.398,.27],["L",.221,.27],["L",.221,0],["M",.221,.405],["L",.352,.405],["Q",.385,.405,.409,.418],["Q",.433,.431,.4465,.454],["Q",.46,.477,.46,.507],["Q",.46,.538,.4465,.561],["Q",.433,.584,.409,.597],["Q",.385,.61,.352,.61],["L",.221,.61]]}};var da={r:.27,hex:[[-75.053,-.51,.148],[-74.585,-.51,.18],[-74.819,-.915,.194],[-74.351,-.915,.181],[-75.053,-1.32,.164],[-74.585,-1.32,.194],[-74.118,-1.32,.199],[-73.65,-1.32,.13],[-75.287,-1.725,.156],[-74.819,-1.725,.196],[-74.351,-1.725,.192],[-73.884,-1.725,.122],[-75.988,-2.13,.12],[-75.521,-2.13,.126],[-75.053,-2.13,.128],[-74.585,-2.13,.152],[-74.118,-2.13,.156],[-73.65,-2.13,.193],[-73.182,-2.13,.138],[-76.222,-2.535,.151],[-75.754,-2.535,.139],[-75.287,-2.535,.124],[-74.819,-2.535,.152],[-74.351,-2.535,.175],[-73.884,-2.535,.178],[-73.416,-2.535,.184],[-72.948,-2.535,.136],[-72.481,-2.535,.148],[-72.013,-2.535,.191],[-71.545,-2.535,.129],[-71.078,-2.535,.144],[-70.61,-2.535,.157],[-77.391,-2.94,.164],[-76.923,-2.94,.139],[-76.456,-2.94,.141],[-75.988,-2.94,.148],[-75.521,-2.94,.175],[-75.053,-2.94,.176],[-74.585,-2.94,.167],[-74.118,-2.94,.15],[-73.65,-2.94,.15],[-73.182,-2.94,.139],[-72.715,-2.94,.192],[-72.247,-2.94,.169],[-71.779,-2.94,.187],[-71.312,-2.94,.165],[-70.844,-2.94,.133],[-70.376,-2.94,.192],[-78.093,-3.345,.217],[-77.625,-3.345,.154],[-77.157,-3.345,.164],[-76.69,-3.345,.128],[-76.222,-3.345,.155],[-75.754,-3.345,.149],[-75.287,-3.345,.162],[-74.819,-3.345,.16],[-74.351,-3.345,.134],[-73.884,-3.345,.18],[-73.416,-3.345,.161],[-72.948,-3.345,.169],[-72.481,-3.345,.159],[-72.013,-3.345,.163],[-71.545,-3.345,.188],[-71.078,-3.345,.166],[-70.61,-3.345,.145],[-80.665,-3.75,.176],[-78.326,-3.75,.283],[-77.859,-3.75,.219],[-77.391,-3.75,.169],[-76.923,-3.75,.14],[-76.456,-3.75,.163],[-75.988,-3.75,.176],[-75.521,-3.75,.177],[-75.053,-3.75,.172],[-74.585,-3.75,.172],[-74.118,-3.75,.16],[-73.65,-3.75,.135],[-73.182,-3.75,.198],[-72.715,-3.75,.169],[-72.247,-3.75,.129],[-71.779,-3.75,.127],[-71.312,-3.75,.123],[-70.844,-3.75,.156],[-80.899,-4.155,.244],[-78.56,-4.155,.347],[-78.093,-4.155,.245],[-77.625,-4.155,.158],[-77.157,-4.155,.173],[-76.69,-4.155,.18],[-76.222,-4.155,.197],[-75.754,-4.155,.139],[-75.287,-4.155,.124],[-74.819,-4.155,.19],[-74.351,-4.155,.167],[-73.884,-4.155,.128],[-73.416,-4.155,.192],[-72.948,-4.155,.198],[-72.481,-4.155,.187],[-72.013,-4.155,.145],[-71.545,-4.155,.177],[-71.078,-4.155,.125],[-70.61,-4.155,.137],[-70.142,-4.155,.143],[-81.132,-4.56,.224],[-80.665,-4.56,.236],[-80.197,-4.56,.484],[-79.729,-4.56,.744],[-78.326,-4.56,.498],[-77.859,-4.56,.237],[-77.391,-4.56,.208],[-76.923,-4.56,.178],[-76.456,-4.56,.182],[-75.988,-4.56,.149],[-75.521,-4.56,.193],[-75.053,-4.56,.137],[-74.585,-4.56,.179],[-74.118,-4.56,.177],[-73.65,-4.56,.166],[-73.182,-4.56,.156],[-72.715,-4.56,.192],[-72.247,-4.56,.138],[-80.899,-4.965,.299],[-80.431,-4.965,.392],[-79.963,-4.965,.841],[-79.496,-4.965,1.125],[-78.56,-4.965,.5],[-78.093,-4.965,.347],[-77.625,-4.965,.267],[-77.157,-4.965,.179],[-76.69,-4.965,.156],[-76.222,-4.965,.137],[-75.754,-4.965,.177],[-75.287,-4.965,.192],[-74.819,-4.965,.161],[-74.351,-4.965,.13],[-73.884,-4.965,.175],[-73.416,-4.965,.186],[-72.948,-4.965,.196],[-80.665,-5.37,.226],[-80.197,-5.37,.64],[-79.729,-5.37,.569],[-79.262,-5.37,1.012],[-78.794,-5.37,.821],[-78.326,-5.37,.578],[-77.859,-5.37,.283],[-77.391,-5.37,.209],[-76.923,-5.37,.187],[-76.456,-5.37,.198],[-75.988,-5.37,.177],[-75.521,-5.37,.127],[-75.053,-5.37,.191],[-74.585,-5.37,.16],[-74.118,-5.37,.146],[-73.65,-5.37,.132],[-73.182,-5.37,.132],[-80.431,-5.775,.246],[-79.963,-5.775,.431],[-79.496,-5.775,.904],[-79.028,-5.775,1.002],[-78.56,-5.775,.965],[-78.093,-5.775,.673],[-77.625,-5.775,.316],[-77.157,-5.775,.154],[-76.69,-5.775,.168],[-76.222,-5.775,.141],[-75.754,-5.775,.188],[-75.287,-5.775,.195],[-74.819,-5.775,.192],[-74.351,-5.775,.153],[-73.884,-5.775,.19],[-73.416,-5.775,.198],[-80.665,-6.18,.204],[-80.197,-6.18,.264],[-79.729,-6.18,.601],[-79.262,-6.18,.613],[-78.794,-6.18,1.131],[-78.326,-6.18,.637],[-77.859,-6.18,.449],[-77.391,-6.18,.328],[-76.923,-6.18,.239],[-76.456,-6.18,.188],[-75.988,-6.18,.136],[-75.521,-6.18,.138],[-75.053,-6.18,.166],[-74.585,-6.18,.125],[-74.118,-6.18,.177],[-73.65,-6.18,.177],[-79.963,-6.585,.488],[-79.496,-6.585,.727],[-79.028,-6.585,1.069],[-78.56,-6.585,.953],[-78.093,-6.585,.55],[-77.625,-6.585,.358],[-77.157,-6.585,.28],[-76.69,-6.585,.186],[-76.222,-6.585,.135],[-75.754,-6.585,.181],[-75.287,-6.585,.18],[-74.819,-6.585,.168],[-74.351,-6.585,.142],[-73.884,-6.585,.157],[-73.416,-6.585,.13],[-79.729,-6.99,.473],[-79.262,-6.99,.788],[-78.794,-6.99,.974],[-78.326,-6.99,.688],[-77.859,-6.99,.511],[-77.391,-6.99,.515],[-76.923,-6.99,.267],[-76.456,-6.99,.165],[-75.988,-6.99,.153],[-75.521,-6.99,.184],[-75.053,-6.99,.146],[-74.585,-6.99,.142],[-74.118,-6.99,.191],[-79.496,-7.395,.458],[-79.028,-7.395,.614],[-78.56,-7.395,.737],[-78.093,-7.395,.988],[-77.625,-7.395,.76],[-77.157,-7.395,.459],[-76.69,-7.395,.25],[-76.222,-7.395,.209],[-75.754,-7.395,.203],[-75.287,-7.395,.184],[-74.819,-7.395,.15],[-74.351,-7.395,.146],[-79.262,-7.8,.596],[-78.794,-7.8,.823],[-78.326,-7.8,1.156],[-77.859,-7.8,1.094],[-77.391,-7.8,.548],[-76.923,-7.8,.38],[-76.456,-7.8,.268],[-75.988,-7.8,.136],[-75.521,-7.8,.197],[-75.053,-7.8,.165],[-74.585,-7.8,.166],[-74.118,-7.8,.151],[-78.56,-8.205,.878],[-78.093,-8.205,1.112],[-77.625,-8.205,.633],[-77.157,-8.205,.627],[-76.69,-8.205,.343],[-76.222,-8.205,.203],[-75.754,-8.205,.166],[-75.287,-8.205,.204],[-74.819,-8.205,.197],[-74.351,-8.205,.154],[-73.884,-8.205,.141],[-78.326,-8.61,1.087],[-77.859,-8.61,1.064],[-77.391,-8.61,.955],[-76.923,-8.61,.669],[-76.456,-8.61,.327],[-75.988,-8.61,.272],[-75.521,-8.61,.175],[-75.053,-8.61,.131],[-74.585,-8.61,.184],[-74.118,-8.61,.15],[-73.65,-8.61,.148],[-78.56,-9.015,.694],[-78.093,-9.015,.741],[-77.625,-9.015,1.223],[-77.157,-9.015,.835],[-76.69,-9.015,.572],[-76.222,-9.015,.362],[-75.754,-9.015,.189],[-75.287,-9.015,.141],[-74.819,-9.015,.193],[-74.351,-9.015,.16],[-73.884,-9.015,.132],[-73.416,-9.015,.148],[-78.326,-9.42,.474],[-77.859,-9.42,.765],[-77.391,-9.42,1.01],[-76.923,-9.42,.674],[-76.456,-9.42,.431],[-75.988,-9.42,.288],[-75.521,-9.42,.18],[-75.053,-9.42,.187],[-74.585,-9.42,.195],[-74.118,-9.42,.165],[-73.65,-9.42,.157],[-73.182,-9.42,.147],[-78.093,-9.825,.603],[-77.625,-9.825,1.101],[-77.157,-9.825,1.021],[-76.69,-9.825,.73],[-76.222,-9.825,.445],[-75.754,-9.825,.385],[-75.287,-9.825,.187],[-74.819,-9.825,.153],[-74.351,-9.825,.203],[-73.884,-9.825,.192],[-73.416,-9.825,.128],[-72.948,-9.825,.173],[-72.481,-9.825,.142],[-77.859,-10.23,.488],[-77.391,-10.23,.728],[-76.923,-10.23,.787],[-76.456,-10.23,.967],[-75.988,-10.23,.523],[-75.521,-10.23,.299],[-75.053,-10.23,.239],[-74.585,-10.23,.17],[-74.118,-10.23,.125],[-73.65,-10.23,.161],[-73.182,-10.23,.138],[-72.715,-10.23,.14],[-72.247,-10.23,.181],[-71.779,-10.23,.143],[-71.312,-10.23,.184],[-70.844,-10.23,.178],[-77.625,-10.635,.491],[-77.157,-10.635,.87],[-76.69,-10.635,1.207],[-76.222,-10.635,.801],[-75.754,-10.635,.755],[-75.287,-10.635,.48],[-74.819,-10.635,.295],[-74.351,-10.635,.15],[-73.884,-10.635,.13],[-73.416,-10.635,.165],[-72.948,-10.635,.125],[-72.481,-10.635,.169],[-72.013,-10.635,.177],[-71.545,-10.635,.145],[-71.078,-10.635,.132],[-77.391,-11.04,.728],[-76.923,-11.04,.607],[-76.456,-11.04,1.197],[-75.988,-11.04,1.092],[-75.521,-11.04,.615],[-75.053,-11.04,.459],[-74.585,-11.04,.344],[-74.118,-11.04,.151],[-73.65,-11.04,.18],[-73.182,-11.04,.189],[-72.715,-11.04,.139],[-72.247,-11.04,.158],[-71.779,-11.04,.174],[-71.312,-11.04,.149],[-70.844,-11.04,.182],[-69.909,-11.04,.128],[-77.157,-11.445,.518],[-76.69,-11.445,.777],[-76.222,-11.445,1.192],[-75.754,-11.445,.943],[-75.287,-11.445,.655],[-74.819,-11.445,.617],[-74.351,-11.445,.263],[-73.884,-11.445,.182],[-73.416,-11.445,.216],[-72.948,-11.445,.128],[-72.481,-11.445,.126],[-72.013,-11.445,.142],[-71.545,-11.445,.123],[-71.078,-11.445,.173],[-70.61,-11.445,.133],[-70.142,-11.445,.134],[-69.675,-11.445,.18],[-76.923,-11.85,.535],[-76.456,-11.85,.845],[-75.988,-11.85,.787],[-75.521,-11.85,.714],[-75.053,-11.85,.641],[-74.585,-11.85,.516],[-74.118,-11.85,.415],[-73.65,-11.85,.215],[-73.182,-11.85,.239],[-72.715,-11.85,.171],[-72.247,-11.85,.203],[-71.779,-11.85,.15],[-71.312,-11.85,.14],[-70.844,-11.85,.148],[-70.376,-11.85,.195],[-69.909,-11.85,.178],[-69.441,-11.85,.195],[-76.69,-12.255,.518],[-76.222,-12.255,.701],[-75.754,-12.255,.819],[-75.287,-12.255,1.071],[-74.819,-12.255,.791],[-74.351,-12.255,.467],[-73.884,-12.255,.353],[-73.416,-12.255,.272],[-72.948,-12.255,.227],[-72.481,-12.255,.211],[-72.013,-12.255,.139],[-71.545,-12.255,.178],[-71.078,-12.255,.166],[-70.61,-12.255,.156],[-70.142,-12.255,.161],[-69.675,-12.255,.188],[-69.207,-12.255,.151],[-76.456,-12.66,.474],[-75.988,-12.66,.738],[-75.521,-12.66,1.02],[-75.053,-12.66,1.075],[-74.585,-12.66,1.032],[-74.118,-12.66,.787],[-73.65,-12.66,.638],[-73.182,-12.66,.391],[-72.715,-12.66,.332],[-72.247,-12.66,.204],[-71.779,-12.66,.191],[-71.312,-12.66,.139],[-70.844,-12.66,.138],[-70.376,-12.66,.19],[-69.909,-12.66,.192],[-69.441,-12.66,.173],[-68.973,-12.66,.199],[-76.222,-13.065,.338],[-75.754,-13.065,.727],[-75.287,-13.065,.796],[-74.819,-13.065,.765],[-74.351,-13.065,1.173],[-73.884,-13.065,.669],[-73.416,-13.065,.496],[-72.948,-13.065,.521],[-72.481,-13.065,.362],[-72.013,-13.065,.319],[-71.545,-13.065,.326],[-71.078,-13.065,.175],[-70.61,-13.065,.168],[-70.142,-13.065,.173],[-69.675,-13.065,.155],[-69.207,-13.065,.169],[-75.988,-13.47,.389],[-75.521,-13.47,.483],[-75.053,-13.47,1.009],[-74.585,-13.47,1.009],[-74.118,-13.47,1.194],[-73.65,-13.47,1.123],[-73.182,-13.47,.64],[-72.715,-13.47,.655],[-72.247,-13.47,.461],[-71.779,-13.47,.515],[-71.312,-13.47,.399],[-70.844,-13.47,.255],[-70.376,-13.47,.174],[-69.909,-13.47,.221],[-69.441,-13.47,.14],[-76.222,-13.875,.2],[-75.754,-13.875,.324],[-75.287,-13.875,.637],[-74.819,-13.875,.507],[-74.351,-13.875,.743],[-73.884,-13.875,.698],[-73.416,-13.875,1.005],[-72.948,-13.875,1.18],[-72.481,-13.875,.74],[-72.013,-13.875,.741],[-71.545,-13.875,.674],[-71.078,-13.875,.414],[-70.61,-13.875,.355],[-70.142,-13.875,.209],[-69.675,-13.875,.244],[-69.207,-13.875,.202],[-75.988,-14.28,.215],[-75.521,-14.28,.323],[-75.053,-14.28,.293],[-74.585,-14.28,.53],[-74.118,-14.28,.827],[-73.65,-14.28,.711],[-73.182,-14.28,1.077],[-72.715,-14.28,1.077],[-72.247,-14.28,1.076],[-71.779,-14.28,.727],[-71.312,-14.28,.791],[-70.844,-14.28,.581],[-70.376,-14.28,.386],[-69.909,-14.28,.232],[-69.441,-14.28,.233],[-75.754,-14.685,.164],[-75.287,-14.685,.281],[-74.819,-14.685,.277],[-74.351,-14.685,.349],[-73.884,-14.685,.539],[-73.416,-14.685,.517],[-72.948,-14.685,.642],[-72.481,-14.685,.797],[-72.013,-14.685,.715],[-71.545,-14.685,1.117],[-71.078,-14.685,.615],[-70.61,-14.685,.519],[-70.142,-14.685,.436],[-69.675,-14.685,.408],[-75.053,-15.09,.235],[-74.585,-15.09,.166],[-74.118,-15.09,.323],[-73.65,-15.09,.341],[-73.182,-15.09,.539],[-72.715,-15.09,.671],[-72.247,-15.09,.611],[-71.779,-15.09,.868],[-71.312,-15.09,.984],[-70.844,-15.09,.844],[-70.376,-15.09,.807],[-69.909,-15.09,.675],[-69.441,-15.09,.549],[-74.819,-15.495,.171],[-74.351,-15.495,.197],[-73.884,-15.495,.266],[-73.416,-15.495,.285],[-72.948,-15.495,.299],[-72.481,-15.495,.494],[-72.013,-15.495,.729],[-71.545,-15.495,.799],[-71.078,-15.495,1.088],[-70.61,-15.495,.807],[-70.142,-15.495,.963],[-69.675,-15.495,.64],[-74.118,-15.9,.159],[-73.65,-15.9,.158],[-73.182,-15.9,.154],[-72.715,-15.9,.277],[-72.247,-15.9,.417],[-71.779,-15.9,.358],[-71.312,-15.9,.656],[-70.844,-15.9,.586],[-70.376,-15.9,.767],[-69.909,-15.9,.808],[-69.441,-15.9,.503],[-72.948,-16.305,.202],[-72.481,-16.305,.263],[-72.013,-16.305,.29],[-71.545,-16.305,.273],[-71.078,-16.305,.444],[-70.61,-16.305,.897],[-70.142,-16.305,1.08],[-69.675,-16.305,.951],[-69.207,-16.305,.498],[-72.247,-16.71,.206],[-71.779,-16.71,.198],[-71.312,-16.71,.409],[-70.844,-16.71,.467],[-70.376,-16.71,.71],[-69.909,-16.71,1.159],[-69.441,-16.71,.583],[-71.545,-17.115,.267],[-71.078,-17.115,.406],[-70.61,-17.115,.565],[-70.142,-17.115,1.03],[-69.675,-17.115,1.113],[-71.312,-17.52,.187],[-70.844,-17.52,.297],[-70.376,-17.52,.761],[-69.909,-17.52,.667],[-70.61,-17.925,.344],[-70.142,-17.925,.407]]};var Cu={n:7e3,tierra:[26,36,39,44,47,52,57,60,65,73,81,86,91,94,95,96,99,104,107,111,113,115,116,117,128,129,130,141,142,146,149,150,158,162,163,166,167,170,171,172,176,180,183,184,189,192,196,197,200,201,204,205,206,207,210,211,213,214,217,218,221,222,224,227,229,230,232,233,235,236,237,238,240,243,245,246,248,249,251,253,254,256,258,259,261,264,266,267,269,270,272,274,277,279,280,282,285,287,288,290,292,293,295,298,300,301,303,306,308,309,311,313,314,316,319,321,322,324,326,327,329,330,331,332,333,334,335,336,337,338,339,340,341,342,344,346,349,350,351,352,354,355,357,358,359,362,363,364,365,367,368,370,371,372,373,375,376,378,380,381,383,384,386,388,389,391,392,393,394,395,396,397,398,399,400,401,402,404,405,406,407,409,410,412,414,417,418,419,420,422,423,425,426,427,430,431,433,435,438,439,440,441,443,444,446,448,451,452,453,454,455,456,457,459,460,461,464,465,467,469,472,473,477,478,480,481,482,485,486,487,488,490,493,494,495,498,501,503,506,507,508,510,511,512,514,515,516,519,520,522,524,527,528,530,531,532,535,536,537,540,541,544,545,548,549,550,553,555,556,558,561,562,565,566,569,570,571,574,579,582,583,584,585,587,590,591,592,595,596,597,599,600,603,604,605,608,613,616,617,619,620,621,624,625,626,629,630,633,634,635,637,638,639,642,645,646,647,650,651,654,655,658,659,660,663,668,671,672,673,675,676,679,680,681,684,685,686,688,689,692,693,694,697,699,700,701,702,705,706,707,709,710,713,714,715,718,719,720,721,723,726,727,728,730,731,734,735,736,739,740,741,743,744,747,748,749,752,754,755,756,757,760,761,762,764,765,768,769,770,773,775,777,778,781,782,783,785,786,788,789,790,791,794,795,796,798,799,802,803,804,807,809,811,812,815,816,817,820,823,824,825,828,829,830,832,833,836,837,838,841,844,845,846,849,850,851,853,854,857,858,859,862,864,866,867,870,871,872,874,875,878,879,880,883,885,887,888,891,892,893,896,898,899,900,901,904,905,906,909,912,913,914,917,919,921,922,925,926,927,929,930,933,934,935,938,939,940,942,943,946,947,951,953,954,955,956,959,960,961,964,967,968,969,972,974,976,977,980,981,985,987,988,989,993,994,995,997,998,1001,1002,1003,1006,1008,1010,1011,1014,1015,1016,1019,1022,1023,1027,1028,1029,1031,1032,1035,1036,1040,1042,1044,1045,1048,1049,1050,1053,1056,1057,1058,1061,1063,1065,1066,1069,1070,1074,1078,1082,1083,1084,1087,1090,1091,1095,1097,1098,1099,1100,1103,1104,1105,1108,1110,1111,1112,1113,1116,1117,1118,1120,1121,1124,1125,1129,1131,1133,1134,1137,1138,1139,1142,1145,1146,1150,1152,1154,1155,1158,1159,1163,1165,1167,1171,1172,1176,1179,1180,1184,1188,1189,1192,1193,1194,1197,1199,1200,1201,1202,1205,1209,1210,1213,1214,1215,1218,1220,1222,1226,1227,1228,1231,1234,1235,1236,1239,1243,1244,1247,1248,1249,1252,1254,1256,1257,1260,1261,1265,1269,1270,1273,1277,1278,1281,1282,1283,1286,1290,1291,1294,1299,1302,1303,1304,1307,1309,1311,1315,1316,1320,1324,1325,1328,1332,1333,1336,1337,1341,1343,1345,1346,1349,1351,1354,1357,1358,1359,1362,1366,1370,1371,1375,1379,1380,1383,1387,1388,1391,1392,1393,1396,1398,1400,1401,1404,1405,1409,1412,1413,1417,1419,1421,1422,1425,1426,1430,1433,1434,1435,1438,1443,1446,1447,1451,1454,1455,1456,1459,1460,1464,1468,1469,1472,1474,1476,1477,1480,1481,1485,1487,1489,1490,1493,1498,1501,1502,1506,1508,1510,1511,1514,1515,1519,1523,1524,1527,1529,1532,1535,1536,1540,1542,1543,1544,1545,1548,1553,1557,1558,1561,1563,1565,1566,1569,1570,1574,1576,1577,1578,1579,1582,1587,1590,1591,1595,1597,1599,1600,1603,1608,1612,1613,1616,1618,1621,1624,1625,1629,1631,1633,1634,1637,1639,1642,1645,1646,1647,1650,1652,1654,1655,1658,1659,1660,1663,1665,1667,1668,1671,1673,1676,1679,1680,1681,1684,1686,1688,1689,1692,1697,1701,1702,1705,1707,1710,1713,1714,1715,1718,1720,1722,1723,1726,1728,1731,1734,1735,1736,1739,1741,1743,1744,1747,1749,1752,1756,1757,1760,1762,1765,1768,1769,1770,1773,1775,1781,1783,1786,1789,1790,1791,1794,1796,1798,1799,1802,1804,1807,1809,1812,1815,1817,1820,1823,1824,1825,1828,1830,1833,1836,1838,1841,1845,1846,1849,1851,1854,1857,1858,1859,1862,1864,1867,1870,1872,1875,1878,1879,1883,1885,1888,1891,1893,1896,1898,1901,1904,1906,1909,1912,1913,1914,1917,1919,1922,1925,1927,1930,1934,1935,1938,1940,1943,1946,1947,1948,1951,1953,1956,1959,1961,1964,1967,1968,1969,1972,1974,1980,1982,1985,1987,1990,1993,1995,1998,2001,2003,2006,2008,2011,2014,2016,2019,2023,2027,2029,2032,2035,2037,2040,2042,2045,2048,2050,2056,2057,2058,2061,2063,2066,2069,2071,2074,2076,2078,2079,2082,2084,2090,2092,2095,2097,2100,2103,2105,2112,2113,2116,2118,2121,2124,2126,2129,2131,2134,2137,2139,2145,2147,2150,2152,2155,2158,2160,2165,2167,2171,2173,2175,2176,2179,2181,2184,2186,2189,2192,2194,2201,2202,2205,2207,2210,2213,2215,2218,2220,2222,2223,2226,2228,2230,2236,2239,2241,2243,2244,2247,2249,2256,2257,2262,2265,2270,2273,2275,2278,2281,2283,2285,2291,2294,2296,2299,2302,2304,2309,2311,2317,2323,2325,2328,2330,2333,2336,2338,2340,2345,2346,2351,2354,2359,2362,2364,2366,2372,2380,2383,2385,2387,2388,2391,2393,2395,2399,2400,2401,2406,2409,2414,2417,2419,2421,2422,2425,2427,2435,2440,2443,2446,2448,2453,2455,2461,2469,2472,2474,2476,2477,2480,2482,2490,2495,2501,2503,2506,2508,2510,2514,2516,2524,2529,2532,2535,2537,2542,2545,2550,2558,2561,2563,2565,2566,2571,2579,2584,2586,2590,2592,2597,2600,2605,2613,2618,2620,2621,2624,2626,2631,2634,2639,2645,2647,2650,2652,2660,2668,2673,2675,2679,2681,2686,2687,2689,2694,2702,2705,2707,2713,2715,2723,2728,2730,2734,2736,2741,2744,2749,2757,2762,2770,2775,2778,2783,2789,2791,2794,2796,2804,2812,2817,2819,2823,2825,2830,2831,2833,2838,2846,2849,2851,2854,2859,2861,2867,2872,2880,2882,2885,2888,2893,2895,2901,2906,2909,2914,2916,2920,2922,2927,2929,2935,2938,2940,2943,2948,2950,2954,2956,2961,2969,2971,2974,2975,2977,2982,2984,2990,2993,2995,2998,3003,3005,3011,3016,3018,3024,3026,3029,3032,3037,3039,3045,3050,3058,3060,3066,3071,3079,3081,3084,3087,3092,3094,3100,3105,3113,3115,3118,3121,3126,3128,3134,3136,3139,3145,3147,3149,3155,3168,3170,3173,3176,3179,3181,3183,3187,3189,3191,3202,3204,3210,3215,3223,3225,3231,3236,3238,3244,3257,3259,3265,3270,3272,3276,3278,3280,3289,3291,3293,3299,3312,3314,3320,3323,3325,3327,3333,3335,3346,3348,3354,3361,3365,3367,3369,3378,3380,3382,3388,3401,3403,3409,3414,3416,3420,3422,3424,3435,3437,3441,3443,3450,3454,3456,3458,3467,3469,3471,3477,3490,3492,3498,3503,3505,3509,3511,3513,3522,3524,3526,3532,3539,3543,3545,3547,3558,3560,3566,3568,3579,3581,3587,3594,3598,3600,3602,3606,3613,3615,3619,3621,3623,3634,3636,3647,3649,3653,3655,3657,3666,3668,3670,3676,3678,3683,3689,3691,3702,3704,3710,3712,3716,3723,3725,3733,3738,3744,3746,3757,3759,3763,3765,3767,3771,3772,3778,3780,3788,3791,3793,3799,3801,3810,3812,3814,3822,3826,3827,3833,3835,3843,3846,3848,3854,3856,3860,3867,3869,3877,3881,3882,3888,3890,3901,3902,3903,3909,3911,3915,3916,3920,3922,3924,3932,3935,3937,3943,3945,3956,3958,3966,3970,3971,3975,3977,3979,3987,3990,3992,3998,4e3,4004,4011,4013,4021,4026,4032,4034,4045,4047,4053,4055,4060,4066,4068,4076,4079,4081,4085,4087,4089,4100,4102,4110,4115,4121,4123,4134,4136,4142,4144,4155,4156,4157,4165,4170,4176,4178,4189,4191,4197,4199,4204,4210,4212,4216,4223,4225,4231,4233,4244,4246,4254,4259,4265,4267,4271,4278,4280,4286,4288,4292,4299,4301,4305,4309,4312,4314,4320,4322,4333,4335,4343,4348,4354,4356,4360,4362,4367,4369,4375,4377,4388,4390,4398,4403,4409,4411,4422,4424,4430,4432,4436,4443,4445,4449,4451,4456,4458,4464,4466,4477,4479,4483,4487,4498,4500,4504,4511,4513,4519,4521,4525,4532,4534,4538,4540,4542,4545,4553,4555,4559,4566,4568,4572,4575,4576,4580,4587,4589,4593,4595,4600,4602,4608,4610,4614,4621,4623,4627,4631,4642,4644,4648,4655,4657,4661,4665,4669,4676,4678,4682,4684,4689,4697,4699,4703,4710,4712,4716,4720,4724,4731,4733,4737,4744,4746,4750,4754,4758,4765,4767,4771,4773,4784,4786,4788,4792,4799,4801,4805,4809,4813,4820,4822,4826,4828,4833,4835,4839,4841,4843,4847,4854,4856,4860,4864,4868,4873,4875,4877,4881,4888,4890,4894,4898,4902,4909,4911,4915,4917,4923,4928,4930,4932,4936,4943,4945,4949,4957,4964,4966,4970,4977,4979,4983,4987,4991,4998,5e3,5004,5012,5017,5019,5021,5025,5032,5034,5038,5046,5053,5055,5059,5067,5068,5072,5076,5080,5087,5089,5093,5101,5106,5108,5110,5114,5121,5123,5127,5135,5142,5144,5148,5156,5161,5165,5169,5176,5178,5182,5190,5197,5199,5203,5211,5212,5216,5224,5231,5233,5237,5245,5250,5252,5254,5258,5265,5267,5271,5279,5286,5288,5292,5300,5301,5305,5309,5313,5320,5322,5326,5334,5341,5343,5347,5356,5360,5368,5375,5377,5389,5394,5398,5402,5409,5411,5423,5432,5445,5449,5457,5466,5478,5487,5500,5512,5521,5534,5555,5567,5589,5601,5610,5622,5644,5651,5656,5665,5678,5699,5733,5767,5788,5800,5822,5829,5855,5877,5911,5918,5966,6e3,6007,6055,6110,6144,6199,6233,6288,6343]};var Ut=[2,8.5,14,19.5,24,28.5,35,40,46,50.5,54.5,60.5,64.5,70],fa=Ut[13],ye={distribuidora:3.63,marcas:4.88,sede:6.34,huancayo:7.23,mision:8.84,importar:9.68,distribuir:10.28,calidad:10.81,peru:12.73,directo:14.54,conMarcas:15.55,permiso:16.42,todo:17.29,original:18.39,exploramos:20,otrosPaises:20.85,tendencias:22.42,ferias:24.34,feria1:25.36,feria2:26.66,feria3:27.34,distribuimos:28.66,marcaHoy:29.39,te:30.47,perlas:30.83,jugo:31.22,anio:32.01,marcaNueva:33.39,registro:36,sanitario:36.44,venta:37.72,boleta:38.38,factura:38.92,abastecemos:40.35,bodegas:40.95,minimarkets:41.47,cafeterias:42.23,precios:43.35,volumen:43.84,material:44.3,desdeHuancayo:46.34,despachamos:46.95,provincias:47.48,cajas:49.1,selladas:49.41,universidades:51.52,enFerias:52.64,eventos:53.15,vision:54.95,lideres:56,internacionales:56.56,solidez:58.46,cobertura:59.09,integridad:60.6,valorCalidad:61.55,compromiso:62.39,cercania:63.29,cierre:64.55,cotiza:66.42,whatsapp:67.32},ci=.5,Un=.28,[Ub,mp,Jg,gp,_p,xp,vp,Kg,Qg,Iu,Pu,jg]=Ut,e1={somos:[Ub,mp+Un,"fondo"],mision:[mp-ci,Jg+Un,"fondo"],directo:[Jg-ci,gp+Un,"fondo"],paises:[gp-ci,_p,"fondo"],ferias:[_p-ci,xp+Un,"fondo"],producto:[xp+.8,vp-.1,"producto"],garantia:[vp-.2,ye.venta+.4,"fondo"],boleta:[ye.venta-.15,Kg+Un,"fondo"],clientes:[Kg-ci,Qg+.2,"fondo"],eventoA:[Iu-.1,Pu+Un,"tarjeta"],eventoB:[Iu+.6,Pu+Un,"tarjeta"],eventoC:[Iu+.9,Pu+Un,"tarjeta"],vision:[Pu-ci,jg+Un,"fondo"],valores:[jg-ci,Ut[12]+.05,"fondo"]},Fb=[[0,mp],[gp-.3,_p+.15],[xp,vp+.1],[Qg-.2,Iu+.1],[Ut[12]-.1,fa+9]],t1=s=>Math.max(0,...Fb.map(([e,t])=>Math.min(1,(s-e)/.25+(e?0:1),(t-s)/.3)));var Ob=6,n1=s=>/\.(mp4|webm|mov|m4v)$/i.test(s),Bb={directo:.42,clientes:.5,paises:.42,valores:.5},zb=.54,kb=.2,Hb={directo:[.3,.12]},Gb={somos:[[2,.3,.6,1.02],[5,.49,.45,1.12],[8.6,.5,.45,1.3]],mision:[[8,.47,.62,1.7],[9.7,.47,.6,1.3],[12.6,.47,.6,1.3],[14,.47,.6,1.5]],directo:[[13.6,.5,.5,1],[16.2,.5,.5,1],[19.6,.5,.55,1.06]],paises:[[19,.56,.45,1.05],[21,.56,.45,1.02],[24,.6,.5,1.25]],ferias:[[23.5,.4,.55,1.1],[25.3,.5,.5,1],[28.5,.52,.45,1.12]],garantia:[[34.8,.5,.55,1],[38,.5,.6,1.12]],boleta:[[37.5,.46,.5,1],[40,.46,.5,1.1]],clientes:[[39.5,.48,.5,1.12],[42.2,.48,.5,1],[46,.48,.5,1.06]],vision:[[54,.5,.6,1.3],[56,.5,.55,1.05],[60.5,.48,.5,1]],valores:[[60,.47,.5,1.12],[61.5,.47,.5,1],[64.6,.47,.5,1.04]]},i1=s=>s*s*(3-2*s),yp=(s,e,t)=>Math.min(t,Math.max(e,s));function Vb(s,e){let t=Gb[s];if(!t)return[.5,.5,1];if(e<=t[0][0])return t[0].slice(1);let n=t.findIndex(o=>e<o[0]);if(n<0)return t[t.length-1].slice(1);let[i,r]=[t[n-1],t[n]],a=i1((e-i[0])/(r[0]-i[0]));return[1,2,3].map(o=>i[o]+(r[o]-i[o])*a)}function s1(s){let e=s?.REAL_MEDIA||{},t=s?.disponibles,n=f=>{let m=document.createElement("div");return m.className=f,m.setAttribute("aria-hidden","true"),m},i=n("cine-media"),r=n("cine-media cine-media-frente"),a={},o=1,l=1,c=Object.entries(e1).map(([f,[m,g,p]])=>{let x=e[f]||{};a[f]=0;let y=[x.src,x.fallbackSrc].filter(b=>b&&(!t||t.includes(b)));return{nombre:f,ini:m,fin:g,modo:p,c:x,fuentes:y,caja:null,el:null,lista:!1,pedida:!1,donde:null}}).filter(f=>f.fuentes.length);function h(f){f.pedida=!0;let m=f.fuentes.shift();if(!m)return;let g=n1(m),p=document.createElement(g?"video":"img"),x=f.modo==="producto"&&!g&&f.c.isCutoutPng;if(f.caja||(f.caja=n(""),(f.donde||(f.modo==="fondo"?i:r)).append(f.caja)),f.caja.className=`cine-medio cine-medio-${f.modo} medio-${f.nombre}${x?" es-recorte":""}`,f.caja.replaceChildren(p),f.modo==="fondo"){let b=n("cine-velo");b.style.opacity=f.c.overlayOpacity??.55,f.caja.append(b,n("cine-sombra"))}let y=()=>{f.el===p&&(f.lista=!1,f.el=null,h(f))};f.el=p,p.addEventListener("error",y,{once:!0}),g?(p.muted=p.defaultMuted=!0,p.loop=!0,p.playsInline=!0,p.preload="auto",p.addEventListener("loadeddata",()=>{p.playbackRate=Math.min(1,Math.max(.75,p.duration/(f.fin-f.ini)||1)),f.lista=!0},{once:!0})):(p.alt="",p.decoding="async",p.addEventListener("load",()=>{f.lista=!0},{once:!0})),p.src=m,g&&p.load()}let d=(f,m,g)=>i1(yp(Math.min((f-m)/.4,(g-f)/.3),0,1));function u(f,m,g){let p=f.el,x=p.videoWidth||p.naturalWidth||16,y=p.videoHeight||p.naturalHeight||9,b=o<l,M=f.nombre==="somos",w=b&&!M?Bb[f.nombre]||zb:1,T=!b&&Hb[f.nombre],_=b||M?0:o*(T?T[0]:kb),S=T?l*T[1]:0,I=o-_,R=T?I/x:Math.max(I/x,l*w/y),k=T?Math.min(y*R,l-S):l*w,[C,D,N]=Vb(f.nombre,m),F=N*g.z,V=x*R*F,O=y*R*F,X=_+I*(b||M?.5:.56),Y=k*(M?.3:.48),J=o+"x"+l;f.medida!==J&&(f.medida=J,p.style.width=`${x*R}px`,p.style.height=`${y*R}px`,f.caja.style.setProperty("--alto",w)),p.style.transform=`translate(${yp(X-C*V+g.x,o-V,_).toFixed(1)}px, ${(S+yp(Y-D*O+g.y,k-O,0)).toFixed(1)}px) scale(${F.toFixed(4)})`}return{fondo:i,frente:r,medir(f,m){o=f,l=m},ubicar(f,m){let g=c.find(p=>p.nombre===f);g&&(g.donde=m,g.caja&&m.append(g.caja))},pintar(f,m,g=[0,0],p=null,x={x:0,y:0,z:1}){for(let y of c){let b=f>=y.ini&&f<y.fin,M=p?.film===y.nombre?p:null;!y.pedida&&m&&f>=y.ini-Ob&&f<y.fin&&h(y);let w=c.some(_=>_!==y&&_.modo==="fondo"&&Math.abs(_.ini-y.fin)<1.2&&_.ini<y.fin&&_.lista),T=a[y.nombre]=!y.lista||!b?0:M?Math.min(1,M.k*4):y.modo==="tarjeta"?1:d(f,["somos","garantia","boleta"].includes(y.nombre)||y.modo==="producto"?y.ini:-9,w?999:y.fin);if(y.caja){if(y.caja.style.opacity=T,y.caja.style.visibility=T>0?"visible":"hidden",y.modo==="producto")y.caja.style.transform=`translate(${g[0].toFixed(2)}cqw, ${(g[1]+Math.sin(f*1.4)*1.2).toFixed(2)}cqh) rotate(${(Math.sin(f*.9)*1.6).toFixed(2)}deg) scale(${(.86+T*.14).toFixed(3)})`;else if(y.modo==="fondo"&&T>0){let _=M&&M.k<1?`inset(${[M.y-M.h/2,o-M.x-M.w/2,l-M.y-M.h/2,M.x-M.w/2].map(S=>Math.max(0,S).toFixed(1)+"px").join(" ")} round ${M.r.toFixed(1)}px)`:"none";y.corte!==_&&(y.corte=_,y.caja.style.clipPath=y.caja.style.webkitClipPath=_),y.el&&u(y,f,x)}y.el?.tagName==="VIDEO"&&y.lista&&(b&&m?y.el.paused&&!y.negado&&(y.negado=!0,y.el.play().then(()=>{y.negado=!1},_=>{_.name==="NotAllowedError"&&y.fuentes[0]&&!n1(y.fuentes[0])&&(y.lista=!1,h(y))})):(!y.el.paused||!b&&y.el.currentTime>0)&&(y.el.pause(),y.negado=!1,b||(y.el.currentTime=0)))}}return a},pausar(){c.forEach(f=>{f.el?.tagName==="VIDEO"&&f.el.pause(),f.negado=!1})}}}var Ws=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),So=(s,e,t)=>s+(e-s)*t,bo=s=>1-(1-s)**4,Wb=s=>s*s*(1.6*s-.6),ql=s=>s*s*(3-2*s),r1=s=>1+2.1*(s-1)**3+1.1*(s-1)**2,Xb=s=>s<=0?0:s>=1?1:s<.5?2**(14*s-8):1-2**(6-14*s),rn=(s,e,t)=>Ws((s-e)/t),Pn=s=>`<svg class="cv-ico" viewBox="0 0 48 48" aria-hidden="true">${s}</svg>`,Fn=(s,e=0)=>`<path d="${s}" pathLength="1" stroke-dasharray="1.02" data-a="traza" data-r="${e}"/>`,Yl={importar:Pn('<path d="M4 33h40l-5 9H10z"/><g data-a="baja" data-r=".1"><path d="M24 4v7M15 11h18v11H15zM21 11v11M27 11v11"/></g><path d="M12 33v-7h24v7"/>'),distribuir:Pn('<g data-a="corre"><path d="M4 13h24v20H4zM28 20h9l6 7v6H28z"/><circle cx="13" cy="36" r="4"/><circle cx="35" cy="36" r="4"/></g><path d="M2 42h44" stroke-dasharray="5 4"/>'),marca:Pn(`${Fn("M24 5a19 19 0 1 1 0 38a19 19 0 1 1 0-38")}${Fn("M5 24h38M24 5c-7 6-9 12-9 19s2 13 9 19c7-6 9-12 9-19s-2-13-9-19",.2)}`),tienda:Pn('<path d="M8 8h32l5 11c0 4-6 5-7 1-1 4-8 4-9 0-1 4-9 4-10 0-1 4-8 4-9 0-1 4-7 3-7-1z"/><path d="M8 23v18h32V23"/><path d="M27 41V29h8v12M13 29h9v7h-9z"/>'),permiso:Pn(`${Fn("M12 4h18l8 8v32H12zM30 4v8h8")}${Fn("M18 27l6 6 10-12",.25)}`),tendencia:Pn(`<path d="M5 5v38h38"/>${Fn("M10 36l9-10 7 6 14-20")}${Fn("M31 11l9 1 0 9",.45)}`),gafete:Pn(`<path d="M16 3l8 10 8-10"/><rect x="9" y="13" width="30" height="31" rx="5"/><circle cx="24" cy="25" r="5"/>${Fn("M15 38c2-5 16-5 18 0",.1)}`),documento:Pn(`<path d="M12 4h18l8 8v32H12z"/><path d="M30 4v8h8"/>${Fn("M18 20h14")}${Fn("M18 27h14",.15)}${Fn("M18 34h9",.3)}`),bodega:Pn('<path d="M6 9h36l3 9H3z"/><path d="M7 22v20h34V22M20 42V29h9v13"/><g data-a="baja"><path d="M3 18c0 5 8 5 8 0 0 5 9 5 9 0 0 5 8 5 8 0 0 5 9 5 9 0 0 5 8 5 8 0"/></g>'),minimarket:Pn('<g data-a="corre"><path d="M3 7h7l6 23h20l6-17H13"/><circle cx="19" cy="38" r="3.4"/><circle cx="33" cy="38" r="3.4"/></g>'),cafeteria:Pn(`<path d="M8 20h27v12a10 10 0 0 1-10 10h-7A10 10 0 0 1 8 32zM35 23h3a5 5 0 0 1 0 11h-3"/>${Fn("M16 14c-3-4 3-5 0-10")}${Fn("M26 14c-3-4 3-5 0-10",.2)}`),precios:Pn('<g data-a="crece"><path d="M4 32h10v11H4z"/></g><g data-a="crece" data-r=".18"><path d="M19 21h10v22H19zM19 32h10"/></g><g data-a="crece" data-r=".36"><path d="M34 7h10v36H34zM34 19h10M34 31h10"/></g>'),material:Pn('<path d="M12 44h24M24 44V40"/><g data-a="crece" data-r=".05"><path d="M12 4h24v36H12z"/><path d="M18 12h12M18 19h12"/><circle cx="24" cy="30" r="5"/></g>'),pin:Pn('<g data-a="baja"><path d="M24 44C14 31 9 25 9 18a15 15 0 0 1 30 0c0 7-5 13-15 26z"/><circle cx="24" cy="18" r="6"/></g>'),solidez:Pn('<g data-a="crece"><path d="M4 34h19v9H4zM25 34h19v9H25z"/></g><g data-a="baja" data-r=".15"><path d="M14 23h20v9H14z"/></g><g data-a="baja" data-r=".32"><path d="M19 12h10v9H19z"/></g>'),cobertura:Pn(`${Fn("M24 24L9 11M24 24l17-9M24 24L10 38M24 24l15 14M24 24V5")}<circle cx="24" cy="24" r="4.5"/><circle cx="8" cy="10" r="3"/><circle cx="42" cy="14" r="3"/><circle cx="9" cy="39" r="3"/><circle cx="40" cy="39" r="3"/><circle cx="24" cy="5" r="3"/>`),integridad:Pn(`${Fn("M24 4l17 6v13c0 11-8 17-17 21C15 40 7 34 7 23V10z")}${Fn("M16 24l6 6 11-13",.3)}`),calidad:Pn(Fn("M24 5l6 13 14 1-11 9 4 14-13-8-13 8 4-14L4 19l14-1z")),compromiso:Pn(`${Fn("M4 14l9-4 11 6 11-6 9 4v18l-7 3")}${Fn("M11 35l10 7c2 1 4 0 4-2 2 2 5 1 5-1 3 1 5-1 4-3 2 0 4-2 3-4L24 22l-6 5c-3 1-5-2-4-4l6-7",.2)}`),cercania:Pn(Fn("M24 42C9 32 4 25 4 17A10 10 0 0 1 24 13a10 10 0 0 1 20 4c0 8-5 15-20 25z")),whatsapp:'<svg class="cv-ico cv-ico-wa" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.200-1.400A10 10 0 1 0 12 2zm5.800 14.100c-.2.700-1.400 1.300-2 1.400-.5.100-1.200.1-1.900-.1-.4-.1-1-.3-1.700-.6-3-1.300-5-4.300-5.100-4.500-.2-.2-1.200-1.600-1.200-3.100s.8-2.200 1.100-2.500c.3-.3.600-.4.800-.4h.6c.2 0 .4 0 .6.5l.9 2.100c.1.2.1.300 0 .5l-.3.5-.5.500c-.1.100-.3.300-.1.600.2.300.800 1.300 1.700 2.100 1.200 1 2.100 1.400 2.400 1.500.3.100.5.100.6-.1l.9-1.100c.2-.3.4-.2.6-.1l2 1c.3.100.5.200.6.300.1.200.1.700-.1 1.400z"/></svg>'},Ft=(s,e,t="")=>`<span class="cv-t ${t}" data-t="${s}" data-v="${e}"></span>`,a1=(s,e,t,n="",i="")=>`<span class="cv-cifra ${n}" data-v="${e}" data-d="${t}">${[...s].map(r=>`<span class="cv-dig"><span class="cv-rueda" data-n="${r}">${"01234567890123456789".split("").map(a=>`<i>${a}</i>`).join("")}</span></span>`).join("")}${i&&`<b>${i}</b>`}</span>`,vn=(s,e,t,n,i)=>({id:s,t:e,c:t,html:n,...i}),vi=(s,e,t,n,i)=>vn(s,e,"cv-ficha",Yl[t]+Ft(n,e+.02),i),Mp=(s,e,t,n,i)=>vn(s,e,"cv-barra",Yl[t]+`<span class="cv-pila">${n}</span>`,i),cr=(...s)=>({eje:"x",hijos:s}),qi=(...s)=>({eje:"y",hijos:s}),Eo={h:[.27,.44,.2,.82],v:[.5,.9,.47,.81],ancla:1},qb=s=>[{zona:{h:[.5,.6,.4,.82],v:[.5,.86,.45,.8],ancla:1},arbol:qi(vn("somos",ye.distribuidora,"cv-panel cv-centro",`<span class="cv-ceja"><img src="${s.base}img/banderas/pe.svg" alt="">${Ft("somos.0",ye.distribuidora)}</span>${Ft("somos.1",ye.distribuidora+.1,"cv-h")}${Ft("somos.2",ye.marcas,"cv-h2 cv-oro")}`),Mp("sede",ye.sede,"pin",Ft("sede.0",ye.sede,"cv-peq")+Ft("sede.1",ye.huancayo-.15,"cv-fuerte")))},{zona:Eo,arbol:qi(vn("mision",ye.mision,"cv-pildora",Ft("mision.0",ye.mision)),cr(vi("importar",ye.importar,"importar","accion.importar"),vi("distribuir",ye.distribuir,"distribuir","accion.distribuir")),vn("calidad",ye.calidad,"cv-panel",Ft("mision.1",ye.calidad,"cv-h")+Ft("mision.2",ye.peru-.15,"cv-h2 cv-oro")))},{zona:Eo,arbol:qi(vn("directo",ye.directo,"cv-panel",Ft("directo.0",ye.directo-.1,"cv-peq")+Ft("directo.1",ye.directo,"cv-h"),{hasta:ye.todo}),{eje:"x",junta:!0,hijos:[vi("marca",ye.conMarcas,"marca","accion.marca",{desde:[-1,0]}),vn("fyp",ye.conMarcas,"cv-ficha",Yl.tienda+'<span class="cv-t"><b>FYP CORP</b></span>',{desde:[1,0]})]},cr(vi("permiso",ye.permiso,"permiso","accion.permiso"),vn("original",ye.todo,"cv-sello",a1("100",ye.todo,ye.original-ye.todo,"","%")+Ft("original",ye.original))))},{zona:{h:[.27,.44,.08,.42],v:[.5,.86,.32,.5],ancla:.5},arbol:qi(vn("paises",ye.exploramos,"cv-panel",Ft("paises.0",ye.exploramos,"cv-peq")+Ft("paises.1",ye.exploramos+.2,"cv-h cv-oro")+Ft("paises.2",ye.otrosPaises,"cv-h2")),Mp("tendencia",ye.tendencias,"tendencia",Ft("accion.tendencias",ye.tendencias,"cv-fuerte")))},{zona:Eo,arbol:qi(vn("ferias",ye.ferias,"cv-panel",Ft("ferias.0",ye.ferias,"cv-peq")+Ft("ferias.1",ye.ferias+.15,"cv-h")),...[0,1,2].map(e=>Mp("feria"+e,ye["feria"+(e+1)],"gafete",Ft("ferias_nombres."+e,ye["feria"+(e+1)],"cv-fuerte"))))},{grande:1.3,zona:{h:[.65,.42,.12,.82],v:[.5,.86,.45,.8],ancla:.5},arbol:qi(vn("hoy",ye.marcaHoy,"cv-panel",Ft("marca",ye.marcaHoy,"cv-h cv-oro")+Ft("producto.0",ye.te,"cv-h2")+Ft("producto.1",ye.jugo,"cv-h2")),vn("nueva",ye.anio,"cv-panel cv-anio",a1("2027",ye.anio,.95,"cv-oro")+Ft("accion.nueva",ye.marcaNueva,"cv-fuerte")))},{zona:Eo,arbol:qi(cr(vn("registro",Ut[6]+Un,"cv-doc",Yl.documento+Ft("sellos.1",ye.registro)+`<span class="cv-check" data-v="${ye.sanitario+.2}">${Pn(Fn("M8 25l11 11 21-24"))}</span>`,{fija:!0}),vn("recibo",ye.venta,"cv-doc",`<span class="cv-papel" data-v="${ye.venta}"><span><i></i><i></i><i></i><i></i></span></span>`+Ft("sellos.2",ye.boleta))),vn("confianza",ye.factura+.15,"cv-pildora",Ft("garantia.0",ye.factura+.15)))},{zona:Eo,arbol:qi(vn("abastecemos",ye.abastecemos,"cv-panel",Ft("clientes.0",ye.abastecemos,"cv-h"),{hasta:ye.precios}),cr(vi("c0",ye.bodegas,"bodega","clientes.1.0"),vi("c1",ye.minimarkets,"minimarket","clientes.1.1"),vi("c2",ye.cafeterias,"cafeteria","clientes.1.2")),cr(vi("precios",ye.precios,"precios","clientes.1.3"),vi("material",ye.material,"material","clientes.1.4")))},{grande:1.25,zona:{h:[.24,.4,.15,.8],v:[.5,.86,.115,.35],ancla:.5},fin:ye.cajas-.45,arbol:qi(vn("huancayo",ye.desdeHuancayo+.1,"cv-pildora",Ft("sede.1",ye.desdeHuancayo+.1),{desde:[0,-1]}),vn("envios",ye.despachamos,"cv-panel",Ft("envios.0",ye.despachamos,"cv-h2")+Ft("envios.1",ye.provincias,"cv-h cv-oro")))},{cerca:.25,grande:1.35,zona:{h:[.5,.8,.06,.82],v:[.5,.88,.115,.8],ancla:.5},arbol:qi(vn("encuentras",Ut[9]+.45,"cv-pildora",Ft("eventos.0",Ut[9]+.45),{desde:[0,-1]}),{...cr(...[["A","universidades",ye.universidades],["B","ferias",ye.enFerias],["C","eventos",ye.eventos]].map(([e,t,n])=>vn("evento"+e,n,"cv-foto",'<span class="cv-toma"></span>'+Ft("accion."+t,n),e==="A"&&{fija:!0}))),junta:!0})},{zona:Eo,arbol:qi(vn("vision",ye.vision,"cv-pildora",Ft("vision.0",ye.vision)),vn("lideres",ye.lideres,"cv-panel",Ft("vision.1",ye.lideres,"cv-h cv-grande")+Ft("vision.2",ye.internacionales,"cv-h2 cv-oro")),cr(vi("solidez",ye.solidez,"solidez","accion.solidez"),vi("cobertura",ye.cobertura,"cobertura","accion.cobertura")))},{zona:{h:[.24,.38,.2,.82],v:[.5,.9,.47,.81],ancla:.5},converge:!0,arbol:qi(cr(vi("v0",ye.integridad,"integridad","valores.0"),vi("v1",ye.valorCalidad,"calidad","valores.1")),cr(vi("v2",ye.compromiso,"compromiso","valores.2"),vi("v3",ye.cercania,"cercania","valores.3")))},{zona:{h:[.5,.6,.66,.84],v:[.5,.86,.66,.84],ancla:1},fin:999,arbol:qi(vn("cotiza",ye.cotiza,"cv-wa",Yl.whatsapp+Ft("accion.whatsapp",ye.cotiza)+'<span class="cv-onda"></span>',{toque:ye.whatsapp}))}],o1=[{t:Ut[1],de:[0,"sede"],film:"mision"},{t:Ut[2],de:[1,"calidad"],film:"directo"},{t:Ut[3],de:[2,"original"],film:"paises"},{t:Ut[5],de:[4,"feria2"],piel:"noche"},{t:Ut[6],de:[5,"nueva"],a:[6,"registro"]},{t:Ut[7],de:[6,"recibo"],film:"clientes"},{t:Ut[8]+.1,de:[7,"material"],a:"pin",piel:"oro"},{t:Ut[9]+.25,de:"pantalla",a:[9,"eventoA"],piel:"oro"},{t:Ut[10],de:[9,"eventoC"],film:"vision"},{t:Ut[11],de:[10,"cobertura"],film:"valores"}];function l1(s){let e=document.createElement("div");e.className="cv-capa";let t=1,n=1,i=!1,r="es",a=null,o=C=>C.hijos?C.hijos.flatMap(o):[C],l=qb({base:s}).map((C,D)=>{C.ini=Ut[D]||0,C.fin??(C.fin=Ut[D+1]),C.caja=document.createElement("div"),C.caja.className="cv-escena cv-e"+D,C.piezas=o(C.arbol),C.piezas.forEach(F=>{F.el=document.createElement("div"),F.el.className=`cv ${F.c}`,F.el.innerHTML=F.html+'<span class="cv-luz"><i></i></span>',C.caja.append(F.el);let V=O=>[...F.el.querySelectorAll(O)];F.textos=V("[data-t]"),F.luz=F.el.lastChild.firstChild,F.partes=V("[data-a]").map(O=>({el:O,a:O.dataset.a,r:+O.dataset.r||0})),F.cifras=V(".cv-cifra").map(O=>({t:+O.dataset.v,d:+O.dataset.d,ruedas:[...O.querySelectorAll(".cv-rueda")]})),F.papel=V(".cv-papel")[0],F.check=V(".cv-check")[0],F.onda=V(".cv-onda")[0]});let N=F=>F.t=F.hijos?Math.min(...F.hijos.map(N)):F.t;return N(C.arbol),e.append(C.caja),C}),c=document.createElement("div");c.className="cv-viajero",e.append(c);let h=([C,D])=>l[C].piezas.find(N=>N.id===D);o1.forEach(C=>{Array.isArray(C.de)&&(C.desde=h(C.de),C.desde.crece=C),Array.isArray(C.a)&&(C.hacia=h(C.a),C.hacia.nace=C)});let d=C=>C==="marca"?"Popping Jacky":C==="original"?a.sellos[0].replace(/100\s*%\s*/,""):C.split(".").reduce((D,N)=>D?.[N],a)??"",u=C=>/^(ja|zh)/.test(r)&&/[\u3040-\u9fff]/.test(C);function f(C){return u(C)?Intl.Segmenter?[...new Intl.Segmenter(r,{granularity:"word"}).segment(C)].reduce((D,{segment:N,isWordLike:F})=>(F===!1&&D.length?D[D.length-1]+=N:D.push(N),D),[]):[C]:C.split(" ")}function m(C,D,N){r=D,a={...C,ferias_nombres:N},l.forEach(F=>F.piezas.forEach(V=>{V.palabras=[],V.textos.forEach(O=>{let X=d(O.dataset.t),Y=f(X),J=u(X);O.replaceChildren(),Y.forEach((pe,fe)=>{let ke=document.createElement("span"),Z=document.createElement("b");ke.className="cv-m",Z.textContent=pe,ke.append(Z),fe&&!J&&O.append(" "),O.append(ke),V.palabras.push({el:Z,t:+O.dataset.v+(fe-fe*fe*.035)*.075})})})}))}let g=.55,p=16;function x(C,D){if(!C.hijos){C.w=C.el.offsetWidth,C.h=C.el.offsetHeight;return}C.hijos.forEach(X=>x(X,D));let N=C.eje==="x",F=C.hijos.filter(X=>!X.hasta);C.g=g*D*(C.junta?.6:1);let V=F.reduce((X,Y)=>X+(N?Y.w:Y.h),0)+C.g*(F.length-1),O=Math.max(...C.hijos.map(X=>N?X.h:X.w));C.w=N?V:O,C.h=N?O:V}function y(C,D){t=C,n=D,i=C/D<1,p=i?Math.min(t*.0435,n*.0262):Math.max(7.5,Math.min(t*.0165,n*.0293)),e.classList.toggle("es-vertical",i),l.forEach(N=>{let F=[...i?N.zona.v:N.zona.h],V=i?Ws(t*.039,13,24):Ws(t*.0235,11,26);N.fin!==999&&(F[3]=Math.min(F[3],1-(i?.06:.05)-V*(i?4.5:3.2)/n)),N.z4=F;let[,O,X,Y]=F,J=p*(i?1:N.grande||1);for(let pe=0;pe<3;pe++){N.caja.style.fontSize=`${J}px`,N.piezas.forEach(ke=>{ke.c==="cv-ficha"&&ke.textos.forEach(Z=>{Z.style.fontSize="";let te=ke.palabras.reduce((He,Me)=>Math.max(He,Me.el.offsetWidth),0),xe=ke.el.clientWidth-J*.9;te>xe&&(Z.style.fontSize=`${.86*xe/te}em`)})}),x(N.arbol,J);let fe=Math.min(1,O*t/N.arbol.w,(Y-X)*n/N.arbol.h);if(fe>.995)break;J*=fe}N.px=J})}let b=.32,M=.55;function w(C,D,N,F,V,O){if(!C.hijos){C.x=N,C.y=F,C.k=V;return}let X=C.eje==="x",Y=te=>X?te.w:te.h,J=C.hijos,pe=J.filter(te=>!te.hasta),fe=te=>te.fija||te.hijos?.[0].fija,ke=J.map((te,xe)=>!xe||fe(te)?1:te.t>D?0:r1(rn(D,te.t,M))),Z=-pe.reduce((te,xe)=>te+Y(xe),0)/2-C.g*(pe.length-1)/2-J.filter(te=>te.hasta).reduce((te,xe)=>te+Y(xe)+C.g,0);J.forEach((te,xe)=>{let He=Z+Y(te)/2;Z+=Y(te)+C.g;for(let ne=Math.max(xe,1);ne<J.length;ne++)He+=(1-ke[ne])*(Y(J[ne])+C.g)*O;let Me=xe||!C.dentro||te.desde,Ve=fe(te)||!Me?1:Wb(rn(D,te.t-b,b)),xt=te.junta?0:1-Ve,Xe=X?N+He:N,oe=X?F:F+He,j=te.desde||(X?[1,0]:[0,1]);!X&&T&&(Xe+=(te.w-C.w)/2),Xe+=j[0]*xt*t*(i?.9:.5),oe+=j[1]*xt*n*.55;let q=J[xe+1];te.golpe=q&&!fe(q)&&D>q.t?Math.sin(Math.PI*rn(D,q.t,.26))*.07:0,te.golpeX=X,te.hasta&&(te.ido=ql(rn(D,te.hasta-.02,.4))),te.dentro=!0,w(te,D,Xe,oe,Ve*V,.5)})}let T=!1,_={ventana:null,camara:{x:0,y:0,z:1}},S=(C,D,N,F,V,O,X=1,Y=1)=>{C.style.transform=`translate(${(D-F/2).toFixed(2)}px, ${(N-V/2).toFixed(2)}px) scale(${(O*X).toFixed(4)}, ${(O*Y).toFixed(4)})`};function I(C,D){_.ventana=null;let N=_.camara;N.x=N.y=0,N.z=1;let F=o1.find(X=>C>=X.t-ci&&C<X.t+Un+.22),V=F?Xb(rn(C,F.t-ci,ci+Un)):0;l.forEach((X,Y)=>{let J=a&&C>X.ini-.35-(Y===9?.1:0)&&C<X.fin+Un;if(X.ver!==J&&(X.ver=J,X.caja.style.visibility=J?"visible":"hidden"),!J)return;let pe=F&&X.ini>=F.t-.3?2:0;X.z!==pe&&(X.z=pe,X.caja.style.zIndex=pe);let[fe,ke,Z,te]=X.z4,xe=Y>0&&Y<12,He=i&&xe?.5:X.zona.ancla;T=!i&&He===1&&xe,w(X.arbol,C,T?(fe-ke/2)*t+X.arbol.w/2:fe*t,He===1?te*n-X.arbol.h/2:(Z+te)/2*n,1,He);let Me=X.orden||(X.orden=[...X.piezas].sort((Q,Le)=>Q.t-Le.t)),Ve=Me[0].x,xt=Me[0].y,Xe=1;Me.slice(1).forEach(Q=>{let Le=ql(rn(C,Q.t-.1,.8));Ve=So(Ve,Q.x,Le),xt=So(xt,Q.y,Le)}),Me.forEach(Q=>{C>Q.t&&(Xe+=.028*Math.exp(-(C-Q.t)*2.2)*rn(C,Q.t,.12))});{let Q=Me.length-1,Le=Q?Me.slice(1).reduce((ze,We)=>ze-ql(rn(C,We.t-.25,.8))/Q,1):0;Xe+=(X.cerca??.1)*(i?1:.4)*Le}Xe+=.02*ql(rn(C,X.ini,X.fin===999?5:X.fin-X.ini));let oe=Ws((fe*t-Ve)*.16,-t*.02,t*.02),j=Ws((So(Z,te,.6)*n-xt)*.1,-n*.02,n*.02),q=X.fin===999?0:rn(C,X.fin-(X.converge?.4:ci)+.02,.36),ne=F?.desde&&X.piezas.includes(F.desde)?F.desde:null,ae=ne?ne.x:fe*t,Te=ne?ne.y:(Z+te)/2*n;C>X.ini&&C<X.fin&&(N.x=oe*1.6,N.y=j*1.6,N.z=1+(Xe-1)*.7),X.piezas.forEach(Q=>{let Le=Ve+(Q.x-Ve)*Xe+oe,ze=xt+(Q.y-xt)*Xe+j,We=Xe,it=Ws(Q.k*3);if(X.converge&&q){let bt=q*q;Le=So(Le,t/2,bt),ze=So(ze,n*.46,bt),We*=1-bt*.92,it*=1-rn(q,.8,.2)}else if(q&&Q!==ne){let bt=q*q,st=Le-ae,_t=ze-Te,we=Math.hypot(st,_t)||1;Le+=st/we*bt*t*.35,ze+=(_t/we||-1)*bt*n*.3,it*=1-q}if(Q.ido&&(ze-=Q.ido*Q.h*.3,it*=1-Ws(Q.ido*1.8)),Q===ne&&(it*=1-rn(V,.02,.12)),Q.nace){let bt=Q.nace;it=C<bt.t+Un-.16?0:rn(C,bt.t+Un-.16,.16)}if(Q.rx=Le,Q.ry=ze,Q.rw=Q.w*We,Q.rh=Q.h*We,Q.toque){let bt=C-Q.toque;if(We*=1-.07*Math.sin(Math.PI*Ws(bt/.3)),Q.onda){let st=Ws(bt/.7);Q.onda.style.opacity=st>0&&st<1?1-st:0,Q.onda.style.transform=`scale(${(1+st*.22).toFixed(3)}, ${(1+st*.75).toFixed(3)})`}}let ot=Q.golpe||0;S(Q.el,Le,ze,Q.w,Q.h,We,Q.golpeX?1-ot:1+ot*.3,Q.golpeX?1+ot*.3:1-ot);let W=it.toFixed(3);Q.op!==W&&(Q.op=W,Q.el.style.opacity=W,Q.el.style.visibility=it>.004?"inherit":"hidden"),it>.004&&R(Q,C)})});let O=0;if(F&&a){let X={x:t/2,y:n/2,w:t+6,h:n+6,r:0},Y=xe=>({x:xe.rx,y:xe.ry,w:xe.rw,h:xe.rh,r:xe.c==="cv-sello"||xe.c.includes("pildora")?Math.min(xe.rw,xe.rh)/2:p*1.1}),J=F.de==="pantalla"?X:Y(F.desde),pe=F.a==="pin"?D?{...D,w:D.r*2,h:D.r*2}:J:F.hacia?Y(F.hacia):X,fe=Object.fromEntries(["x","y","w","h","r"].map(xe=>[xe,So(J[xe],pe[xe],V)]));F.a==="pin"&&(fe.y-=Math.sin(Math.PI*V)*n*.08),O=F.film||F.piel==="noche"?1-rn(C,F.t+Un,.2):1-rn(C,F.t+Un-.06,.16),O*=F.de==="pantalla"?rn(C,F.t-ci,.1):rn(V,.01,.1);let ke=F.film?1-rn(V,.08,.5):1,Z=`blur(${(14*ke).toFixed(1)}px)`;F.film&&(O*=.3+.7*ke),c.vb!==Z&&(c.vb=Z,c.style.backdropFilter=c.style.webkitBackdropFilter=ke>.02?Z:"none"),F.film&&(_.ventana={film:F.film,...fe,k:V>=.999?1:Math.max(.002,V)});let te=F.piel||"vidrio";c.dataset.piel!==te&&(c.dataset.piel=te),c.style.width=`${fe.w.toFixed(1)}px`,c.style.height=`${fe.h.toFixed(1)}px`,c.style.borderRadius=`${fe.r.toFixed(1)}px`,c.style.transform=`translate(${(fe.x-fe.w/2).toFixed(1)}px, ${(fe.y-fe.h/2).toFixed(1)}px)`}return c.style.opacity=O,c.style.visibility=O>0?"visible":"hidden",_}function R(C,D){C.palabras?.forEach(V=>{let O=bo(rn(D,V.t,.55));V.k!==O&&(V.k=O,V.el.style.transform=`translateY(${((1-O)*118).toFixed(1)}%)`)});let N=C.fija?C.t+.1:C.t,F=rn(D,N-.02,.95);if(C.l!==F&&(C.l=F,C.luz.style.transform=`translateX(${(-130+ql(F)*460).toFixed(0)}%) skewX(-18deg)`),C.partes.forEach(V=>{let O=bo(rn(D,N+.04+V.r,.8));V.k!==O&&(V.k=O,V.a==="traza"?V.el.style.strokeDashoffset=(1.02*(1-O)).toFixed(3):V.el.style.transform=V.a==="baja"?`translateY(${((1-O)*-26).toFixed(1)}px)`:V.a==="corre"?`translateX(${((1-O)*-46).toFixed(1)}px)`:`scaleY(${Math.max(.001,O).toFixed(3)})`)}),C.cifras.forEach(V=>V.ruedas.forEach((O,X)=>{let Y=+O.dataset.n,J=bo(rn(D,V.t+X*.05,V.d)),pe=(10+Y)*J;O.style.transform=`translateY(${(-pe*5).toFixed(2)}%)`})),C.papel&&(C.papel.firstChild.style.transform=`translateY(${((1-bo(rn(D,+C.papel.dataset.v,1.3)))*-100).toFixed(1)}%)`),C.check){let V=rn(D,+C.check.dataset.v,.22),O=bo(V);C.check.style.opacity=Ws(V*3),C.check.style.transform=`scale(${(2.4-1.4*O).toFixed(3)}) rotate(${(-28+16*O).toFixed(1)}deg)`,C.check.querySelector("path").style.strokeDashoffset=(1.02*(1-bo(rn(D,+C.check.dataset.v+.1,.4)))).toFixed(3)}}let k=h([2,"original"]);return{raiz:e,sello:()=>k.rx?{x:k.rx,y:k.ry}:{x:t/2,y:n/2},ponerTextos:m,medir:y,pintar:I,toma:C=>h([9,"evento"+C]).el.querySelector(".cv-toma"),choque:(C,D)=>r1(rn(C,D,M))}}var Yb={"zh-TW":"zh-CN",yue:"zh-CN","pt-PT":"pt","fr-CA":"fr",qu:"es",ay:"es",gn:"es"};function h1(s,e){let t=Yb[s]||s||"es";return e[t]?t:e.en&&t!=="es"?"en":"es"}var $b={es:"es-PE",en:"en-US",pt:"pt-BR","zh-CN":"zh-CN",ja:"ja-JP",ko:"ko-KR",fr:"fr-FR",de:"de-DE"},Zb={"zh-CN":4.6,ja:7,ko:6.2},c1=/paulina|sabina|dalia|camila|m[oó]nica|elena|samantha|jenny|aria|zira|luciana|francisca|tingting|ting-ting|xiaoxiao|kyoko|nanami|yuna|sunhi|amelie|amélie|audrey|denise|hortense|anna|katja|hedda|female|google/i;function u1(){let s=window.speechSynthesis,e=-1;if(!s)return{hablar(){},preparar(){},callar(){}};s.getVoices();let t=n=>{let i=n.slice(0,2),r=s.getVoices().filter(o=>o.lang.replace("_","-").toLowerCase().startsWith(i)),a=r.filter(o=>o.lang.replace("_","-")===n);return a.find(o=>c1.test(o.name))||r.find(o=>c1.test(o.name))||a[0]||r[0]||null};return{hablar(n,i,r){let a=i.findLastIndex(m=>n>=m.start);if(a<=e)return;e=a;let{start:o,end:l,text:c,tts:h}=i[a],d=$b[r]||r,u=(h||c).replace(/FYP CORP/g,"F-Y-P Corp").replace(/Corp\.(?=\s)/g,"Corp,").replace(/^(\.{3}|…+)|(\.{3}|…+)$/g,""),f=new SpeechSynthesisUtterance(u);f.lang=d,f.voice=t(d),f.rate=Math.min(1.4,Math.max(1,u.length/(Zb[r]||14)/(l-o))),s.speak(f)},preparar(n,i,r){if(s.cancel(),e=i.findLastIndex(a=>n>a.start+.5),r){let a=new SpeechSynthesisUtterance(" ");a.volume=0,s.speak(a)}},callar(){s.cancel()}}}var Jb="#D4AF37",Ep="#F1D27A",Sp="#FAF6EC",Kb="#0A0A0A",jb='"Plus Jakarta Sans", Arial, sans-serif',{lerp:In,clamp:On,smoothstep:zw}=ys,Lu=[{n:"Mango Maracuy\xE1",s:"Popping Jacky",img:"img/lata-mango.webp",c:"#F6B24A"},{n:"Lychee",s:"Popping Jacky",img:"img/lata-lychee.webp",c:"#6FC4EE"},{n:"Fresa Pitahaya",s:"Popping Jacky",img:"img/lata-fresa.webp",c:"#F08A92"},{n:"Durazno",s:"Popping Jacky",img:"img/lata-durazno.webp",c:"#B5DC63"},{n:"Caja x 24",s:"Popping Jacky",img:"img/caja-mango.png",c:"#F3C98A",caja:!0}],bp=2,Qb=[[139.7,35.7],[100.5,13.7],[77.2,28.6],[28.9,41],[12.5,41.9],[-3.7,40.4],[18.4,-33.9],[-46.6,-23.5],[-74,40.7],[-99.1,19.4],[-118,34]],d1=[[100,34],[12,50],[20,5],[-98,42],[-75.5,-10]],f1=[["Huancayo",-75.2,-12.07],["Lima",-76.9,-12],["Trujillo",-78.9,-8.1],["Tarapoto",-76.4,-6.5],["Cusco",-72,-13.5],["Arequipa",-71.5,-16.3]];function yi(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e;let i=n.getContext("2d");t(i,s,e);let r=new es(n);return r.colorSpace=hn,r.anisotropy=8,r}var Yi=(s,e,t)=>{let n=s.createLinearGradient(0,0,e,t);return[[0,"#9C7A23"],[.35,Jb],[.55,Ep],[.78,"#C9A13B"],[1,"#9C7A23"]].forEach(([i,r])=>n.addColorStop(i,r)),n},Yn=(s,e,t,n,i,r)=>{s.beginPath(),s.roundRect(e,t,n,i,r)},Tt=(s,e,t,n,i="left")=>{s.font=`${e} ${t}px ${jb}`,s.fillStyle=n,s.textAlign=i,s.textBaseline="middle"},hr=(s,e,t,n,i,r)=>{let a=Math.min(i/e.width,r/e.height);s.drawImage(e,t+(i-e.width*a)/2,n+(r-e.height*a)/2,e.width*a,e.height*a)},e3=()=>{let s="M98 80L42 160Q36 186 58 187";for(let e=0;e<10;e++){let t=80+e*36.4;s+=`Q${t-2} 187 ${t} 172Q${t+3} 188 ${t+18.2} 188Q${t+33} 188 ${t+36.4} 172`}return s+"Q446 187 466 187Q488 186 482 160L426 80"},Du=[{p:[[87,58],[87,41],[437,41],[437,75],[87,75],[87,58]],r:16.9},{d:e3()},{p:[[83,186],[83,409],[439,409],[439,186]],r:6},{p:[[182,230],[233,230],[233,323],[132,323],[132,230],[182,230]],r:6},{p:[[291,405],[291,230],[388,230],[388,405]],r:6},{p:[[340,251],[367,251],[367,319],[311,319],[311,251],[340,251]],r:6}];function Tp({p:s,r:e,d:t}){let n=(o,l)=>new G((o-262)/100,(225-l)/100,0),i=new Xr;if(t){let o=null;for(let[,l,c]of t.matchAll(/([MLQ])([^MLQ]+)/g)){let h=c.trim().split(/\s+/).map(Number);if(l==="M")o=n(h[0],h[1]);else if(l==="L"){let d=n(h[0],h[1]);i.add(new yr(o,d)),o=d}else{let d=n(h[2],h[3]);i.add(new er(o,n(h[0],h[1]),d)),o=d}}return i}let r=s.map(([o,l])=>n(o,l)),a=r[0];for(let o=1;o<r.length;o++){if(o===r.length-1){i.add(new yr(a,r[o]));break}let l=r[o].clone().lerp(r[o-1],Math.min(.5,e/100/r[o].distanceTo(r[o-1]))),c=r[o].clone().lerp(r[o+1],Math.min(.5,e/100/r[o].distanceTo(r[o+1])));a.distanceTo(l)>1e-4&&i.add(new yr(a,l)),i.add(new er(l,r[o],c)),a=c}return i}function Ms(s,e,t,n,i){s.save(),s.translate(e-262*n,t-225*n),s.scale(n,n),s.strokeStyle=i,s.lineWidth=14,s.lineJoin=s.lineCap="round",Du.forEach(r=>{if(r.d){s.stroke(new Path2D(r.d));return}s.beginPath(),s.moveTo(...r.p[0]);for(let a=1;a<r.p.length-1;a++)s.arcTo(...r.p[a],...r.p[a+1],r.r);s.lineTo(...r.p[r.p.length-1]),s.stroke()}),s.beginPath(),s.arc(365,346,9,0,7),s.fillStyle=i,s.fill(),s.restore()}function p1(s,e,t){let n=new Ns,i=s/2,r=e/2;return n.moveTo(-i+t,-r),n.lineTo(i-t,-r),n.absarc(i-t,-r+t,t,-Math.PI/2,0),n.lineTo(i,r-t),n.absarc(i-t,r-t,t,0,Math.PI/2),n.lineTo(-i+t,r),n.absarc(-i+t,r-t,t,Math.PI/2,Math.PI),n.lineTo(-i,-r+t),n.absarc(-i+t,-r+t,t,Math.PI,Math.PI*1.5),n}function ur(s,e,t){let n=new $r(p1(s,e,t),10),i=n.attributes.position,r=n.attributes.uv;for(let a=0;a<i.count;a++)r.setXY(a,i.getX(a)/s+.5,i.getY(a)/e+.5);return n}var Fr=(s,e,t,n,i=.03)=>new ja(p1(s-2*i,e-2*i,t-i),{depth:n,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:4,curveSegments:12}).translate(0,0,-n);function wp(s){let e=[],t=0;for(let n of s){if(n===" "){t+=.24;continue}let i=Zg[n],r=new ml;for(let[a,...o]of i.d){let l=o.map((c,h)=>h%2?c:c+t);a==="M"?r.moveTo(...l):a==="L"?r.lineTo(...l):a==="Q"?r.quadraticCurveTo(...l):r.bezierCurveTo(...l)}e.push(...r.toShapes()),t+=i.a-.015}return new ja(e,{depth:.12,bevelEnabled:!0,bevelSize:.012,bevelThickness:.02,bevelSegments:3,curveSegments:10}).translate(0,-.35,-.06)}function Ap(s){let e=new gr,t=(r,a,o,l,c)=>{let h=new je(new sn(r,a),new bn({color:new Et(l).multiplyScalar(c),side:Ti}));h.position.set(...o),h.lookAt(0,0,0),e.add(h)};e.background=new Et("#1a140a"),t(9,3,[0,8,3],"#fff3d6",7),t(2.2,10,[-9,1,4],"#ffd98a",6),t(1.4,10,[9,0,5],"#fff6e2",7),t(8,1.2,[0,-7,5],"#c98f2a",2.4),t(6,6,[2,2,11],"#fff0cf",1.3),t(12,1,[0,3,-9],"#ffd37a",5);let n=new ao(s),i=n.fromScene(e,.03).texture;return n.dispose(),i}var To=s=>new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=s});async function m1(s,e={}){let t=e.base||"assets/",[n]=await Promise.all([Promise.all(Lu.map($=>$.img?To(t+$.img):null)),Promise.all(["300","500","700","800"].map($=>document.fonts.load(`${$} 40px "Plus Jakarta Sans"`))).catch(()=>{})]),i=new oo({antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.captura});i.setClearColor(Kb,0),i.toneMapping=jr,i.toneMappingExposure=1.08,i.localClippingEnabled=!0;let r=i.domElement;r.className="cine-lienzo",r.setAttribute("aria-hidden","true");let a=document.createElement("div");a.className="cine-capa notranslate",a.setAttribute("aria-hidden","true");let o=l1(t);a.innerHTML='<p class="cine-sub"><span></span></p>',a.prepend(o.raiz);let l=s1(e.contenido);["A","B","C"].forEach($=>l.ubicar("evento"+$,o.toma($))),s.append(l.fondo,r,l.frente,a);let c=$=>a.querySelector($),h=new gr;h.environment=Ap(i);let d=new Qn(30,16/9,.1,80),u=new Zr("#ffe9b8",1.6);u.position.set(-4,6,8),h.add(u);let f={value:-9},m=new ts({color:"#E0B63C",metalness:1,roughness:.24}),g=m.clone();g.onBeforeCompile=$=>{$.uniforms.uBarrido=f,$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMundo;`).replace("#include <project_vertex>",`#include <project_vertex>
vMundo=(modelMatrix*vec4(transformed,1.)).xyz;`),$.fragmentShader=$.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vMundo; uniform float uBarrido;`).replace("#include <emissivemap_fragment>","float bz=(vMundo.x+vMundo.y*.45-uBarrido); totalEmissiveRadiance+=vec3(1.,.8,.42)*(exp(-bz*bz*5.)*.95+.05)+vec3(1.,.95,.8)*exp(-bz*bz*60.)*.9;")};let p=new ts({color:"#17130c",metalness:.85,roughness:.34}),x=($,de)=>new bn({map:$,transparent:!0,toneMapped:!1,...de}),y=yi(128,128,$=>{let de=$.createRadialGradient(64,64,0,64,64,64);de.addColorStop(0,"rgba(255,240,200,1)"),de.addColorStop(.18,"rgba(255,205,105,.6)"),de.addColorStop(.5,"rgba(212,160,50,.14)"),de.addColorStop(1,"rgba(212,160,50,0)"),$.fillStyle=de,$.fillRect(0,0,128,128)}),b=yi(512,32,$=>{let de=$.createRadialGradient(256,256,0,256,256,256);de.addColorStop(0,"#fff"),de.addColorStop(.25,"rgba(255,220,130,.9)"),de.addColorStop(1,"rgba(212,160,50,0)"),$.setTransform(1,0,0,1/16,0,0),$.fillStyle=de,$.fillRect(0,0,512,512)}),M=($,de,Be)=>{let Qe=new je(new sn(de,Be),new bn({map:$,transparent:!0,blending:ns,depthWrite:!1,depthTest:!1,toneMapped:!1}));return Qe.renderOrder=20,Qe},w=new je(new sn(40,26),new bn({map:yi(256,256,$=>{let de=$.createRadialGradient(128,128,0,128,128,128);de.addColorStop(0,"rgba(150,108,30,.55)"),de.addColorStop(.45,"rgba(90,64,18,.2)"),de.addColorStop(1,"rgba(10,10,10,0)"),$.fillStyle=de,$.fillRect(0,0,256,256)}),transparent:!0,depthWrite:!1,toneMapped:!1}));w.position.z=-11,w.renderOrder=-5,h.add(w);let T=240,_=new en,S=new Float32Array(T*3).map(($,de)=>Math.abs(Math.sin(de*91.7+3)*43758.5)%1);_.setAttribute("position",new qn(new Float32Array(T*3),3));let I=new Wr(_,new vr({map:y,size:.13,transparent:!0,depthWrite:!1,blending:ns,opacity:.5,toneMapped:!1}));I.frustumCulled=!1,h.add(I);let R=new zt,k=new zt;h.add(R),R.add(k);let C=Du.map($=>{let de=new Us(Tp($),$.d?340:180,.07,8,!1),Be=new je(de,g);return Be.userData.n=de.index.count,k.add(Be),Be}),D=new je(new Ei(.09,16,12),g);D.position.set(1.03,-1.21,0),k.add(D);let N=wp("FYP CORP");N.computeBoundingBox();let F=N.boundingBox.max.x,V=new je(N,g);R.add(V);let O=new bi(new G(0,-1,0),0),X=new bi(new G(0,1,0),0);g.clippingPlanes=[O,X],g.transparent=!0;let Y=M(b,13,.16),J=M(b,13,.16),pe=M(y,3,3);h.add(Y,J,pe);let fe=1.5,ke=2.06,Z=Fr(fe+.05,ke+.05,.17,.05,.02),te=ur(fe,ke,.15),xe=($,de)=>yi(720,990,(Be,Qe,wt)=>{Be.fillStyle=Sp,Be.fillRect(0,0,Qe,wt);let kt=Be.createRadialGradient(Qe/2,330,20,Qe/2,380,560);kt.addColorStop(0,"#fff"),kt.addColorStop(.25,$.c),kt.addColorStop(1,$.c),Be.fillStyle=kt,Yn(Be,30,30,Qe-60,740,52),Be.fill(),n[de]&&de!==bp&&(Be.save(),Be.shadowColor="rgba(60,30,0,.45)",Be.shadowBlur=40,Be.shadowOffsetY=24,hr(Be,n[de],$.caja?60:120,70,$.caja?Qe-120:Qe-240,660),Be.restore()),Tt(Be,800,62,"#1A1A1A"),Be.fillText($.n,46,842,Qe-92),Tt(Be,500,44,"#6B5310"),Be.fillText($.s,46,912,Qe-92)}),He=Lu.map(($,de)=>{let Be=new zt,Qe=xe($,de),wt=new je(te,x(Qe));if(wt.position.z=.025,Be.add(new je(Z,m),wt),de===bp&&n[de]){let kt=new Hn(n[de]);kt.colorSpace=hn,kt.anisotropy=8,kt.needsUpdate=!0;let ln=1.36,Di=new je(new sn(ln*n[de].width/n[de].height,ln),x(kt));Di.position.set(0,.2,.04),Di.renderOrder=3,Be.add(Di),Be.userData.lata=Di}return h.add(Be),Be}),Me=new Qa(.965,1,80),Ve=new bn({color:Ep,transparent:!0,depthTest:!1,toneMapped:!1,blending:ns}),xt=new Ei(1,28,20),Xe=Array.from({length:13},($,de)=>{let Be=new je(xt,new ts({color:["#F2707E","#F6A04A","#F08A92"][de%3],roughness:.12,metalness:.15,transparent:!0,emissive:"#5a1520",emissiveIntensity:.5})),Qe=new je(Me,Ve.clone());Qe.renderOrder=21,h.add(Be,Qe);let wt=de/13*Math.PI*2+.4;return{m:Be,o:Qe,g:wt,r:1.75+de*7%5*.17,tam:.13+de*5%4*.035,cuando:de*5%13/13}}),oe=new zt,j=new zt,q=2.5;oe.add(j),h.add(oe);let ne=($,de,Be=q)=>{let Qe=de*Math.PI/180,wt=$*Math.PI/180;return new G(Math.cos(Qe)*Math.sin(wt)*Be,Math.sin(Qe)*Be,Math.cos(Qe)*Math.cos(wt)*Be)},ae=new je(new Ei(q*.992,64,48),new ki({vertexShader:"varying float vN; void main(){vec4 p=modelViewMatrix*vec4(position,1.); vN=dot(normalize(normalMatrix*normal),normalize(-p.xyz)); gl_Position=projectionMatrix*p;}",fragmentShader:"varying float vN; void main(){float b=pow(1.-clamp(vN,0.,1.),3.); gl_FragColor=vec4(vec3(.035,.028,.016)+vec3(.95,.68,.22)*b*.75,1.);}"}));j.add(ae);let Te=new _r(new il(.03,7),new bn({color:"#E3BC4A",toneMapped:!1}),Cu.tierra.length),Q=new Nn;Cu.tierra.forEach(($,de)=>{let Be=Math.asin(1-2*($+.5)/Cu.n)*180/Math.PI,Qe=ne($*180*(3-Math.sqrt(5)),Be);Q.position.copy(Qe),Q.lookAt(Qe.multiplyScalar(2)),Q.updateMatrix(),Te.setMatrixAt(de,Q.matrix)}),Te.frustumCulled=!1,j.add(Te);let Le=[-75.5,-10],ze=Qb.map(([$,de],Be)=>{let Qe=ne($,de,1),wt=ne(...Le,1),kt=Qe.angleTo(wt),ln=Qe.clone().cross(wt).normalize(),Di=.1+kt*.13,Ss=new Ds(Array.from({length:41},(At,gt)=>Qe.clone().applyAxisAngle(ln,kt*gt/40).multiplyScalar(q*(1.004+Math.sin(Math.PI*gt/40)*Di)))),Or={value:0},hs=M(y,.5,.5);return hs.material.depthTest=!0,j.add(hs),{c:Ss,u:Or,punta:hs,i:Be}}),We=new Qi(new ji({map:y,blending:ns,transparent:!0,toneMapped:!1,depthTest:!1}));We.position.copy(ne(...Le,q*1.01)),j.add(We);let it=$=>yi(420,130,(de,Be)=>{Tt(de,800,78,Sp,"center"),de.shadowColor="#000",de.shadowBlur=16,de.fillText($,Be/2,66,Be-20),de.fillText($,Be/2,66,Be-20)}),ot=d1.map(([$,de],Be)=>{let Qe=new Qi(new ji({transparent:!0,depthTest:!1,toneMapped:!1}));return Qe.renderOrder=24,Qe.position.copy(ne($,de,q*1.03)),Be===d1.length-1&&(Qe.position.y+=.32),Qe.scale.set(1.5,.464,1),j.add(Qe),Qe}),W=new zt,bt=new zt,st=new zt;h.add(W),W.add(bt),bt.add(st);let _t=.52,we=($,de,Be=0)=>new G(($+75)*_t,Be,-(de+9.4)*_t),qt=($,de)=>da.hex.reduce((Be,Qe)=>{let wt=Math.hypot(Qe[0]-$,Qe[1]-de);return wt<Be[0]?[wt,Qe[2]]:Be},[9,0])[1]*_t,qe=f1.map(([,$,de])=>we($,de,qt($,de)+.04)),tt=new Xr;qe.slice(1).forEach(($,de)=>{let Be=qe[de],Qe=Be.distanceTo($),wt=Be.clone().lerp($,.5);wt.y+=.35+Qe*.5,tt.add(new er(Be,wt,$))});let L=tt.getCurveLengths(),E=L[L.length-1],K=[0,...L.map($=>$/E)],ve=Array.from({length:221},($,de)=>tt.getPointAt(de/220)),he={value:0},Ne={value:1},Ue={value:0},le=da.hex.length,re=new Float32Array(le),Ie=new Float32Array(le),Ze=new Float32Array(le),z=new Ht,ee=new pi(da.r*_t*.95,da.r*_t*.95,1,6).translate(0,.5,0),me=new ts({color:"#2b2416",metalness:.75,roughness:.42});me.onBeforeCompile=$=>{$.uniforms.uCabeza=he,$.uniforms.uVelo=Ne,$.uniforms.uOla=Ue,$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
attribute float aP; attribute float aD; attribute float aH; varying float vH; varying float vP; varying float vD; varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=aP; vD=aD; vH=aH; vL=position;`),$.fragmentShader=$.fragmentShader.replace("#include <common>",`#include <common>
uniform float uCabeza; uniform float uVelo; uniform float uOla; varying float vH; varying float vP; varying float vD; varying vec3 vL;`).replace("#include <emissivemap_fragment>",`float an=atan(vL.x,vL.z), ap=${(da.r*_t*.95*Math.cos(Math.PI/6)).toFixed(4)};
        float bor=cos(mod(an,1.0471976)-.5235988)*length(vL.xz)/ap; float filo=smoothstep(.86,.97,bor)*step(.999,vL.y);
        float ya=smoothstep(vP-.012,vP+.012,uCabeza), chispa=ya*exp(-max(uCabeza-vP,0.)*14.), cerca=exp(-vD*vD*7.);
        totalEmissiveRadiance+=vec3(.83,.6,.17)*(filo*(.1+ya*cerca*.7+chispa*cerca*2.2)+step(.999,vL.y)*cerca*(ya*.09+chispa*.6));
        float ola=smoothstep(0.,.15,uOla)*smoothstep(6.4,5.,uOla), fr=vH-uOla;
        totalEmissiveRadiance+=vec3(.95,.7,.22)*step(.999,vL.y)*ola*(exp(-fr*fr*9.)*(.45+filo*1.4)+step(vH,uOla)*filo*.35);`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb*=uVelo;`)};let Se=new _r(ee,me,le);da.hex.forEach(([$,de,Be],Qe)=>{let wt=we($,de);Se.setMatrixAt(Qe,z.makeScale(1,Be*_t,1).setPosition(wt));let kt=99;ve.forEach((ln,Di)=>{let Ss=Math.hypot(ln.x-wt.x,ln.z-wt.z);Ss<kt&&(kt=Ss,re[Qe]=Di/220)}),Ie[Qe]=kt,Ze[Qe]=Math.hypot(wt.x-qe[0].x,wt.z-qe[0].z)}),ee.setAttribute("aP",new Ls(re,1)),ee.setAttribute("aH",new Ls(Ze,1)),ee.setAttribute("aD",new Ls(Ie,1)),Se.frustumCulled=!1,st.add(Se);let Fe=($,de,Be=tt,Qe=st,wt=he,kt=Ne)=>{let ln=new je(new Us(Be,260,$,8,!1),new ki({uniforms:{uCabeza:wt,f:{value:de},uVelo:kt},transparent:!0,blending:ns,depthWrite:!1,vertexShader:"varying vec2 vU; varying float vN; void main(){vU=uv; vec4 p=modelViewMatrix*vec4(position,1.); vN=abs(dot(normalize(normalMatrix*normal),normalize(-p.xyz))); gl_Position=projectionMatrix*p;}",fragmentShader:"uniform float uCabeza,f,uVelo; varying vec2 vU; varying float vN; void main(){float d=uCabeza-vU.x; if(d<0.)discard; float k=.3+exp(-d*9.)*1.6; gl_FragColor=vec4(mix(vec3(1.,.68,.2),vec3(1.,.95,.78),exp(-d*30.)),k*f*pow(vN,2.)*uVelo);}"}));ln.renderOrder=10,Qe.add(ln)};Fe(.028,1),Fe(.11,.3);let Ce={value:1};ze.forEach(({c:$,u:de})=>{Fe(.016,1.1,$,j,de,Ce),Fe(.05,.3,$,j,de,Ce)});let Ke=new Qi(new ji({map:y,blending:ns,depthTest:!1,transparent:!0,toneMapped:!1}));Ke.renderOrder=12,st.add(Ke);let ue=f1.map(([$],de)=>{let Be=yi(420,110,(kt,ln)=>{Tt(kt,700,58,Sp,"center"),kt.shadowColor="#000",kt.shadowBlur=14,kt.fillText($,ln/2,58),kt.fillText($,ln/2,58)}),Qe=new Qi(new ji({map:Be,transparent:!0,depthTest:!1,toneMapped:!1})),wt=new Qi(Ke.material.clone());return Qe.renderOrder=14,wt.renderOrder=11,Qe.position.copy(qe[de]).add(new G(0,.32,0)),wt.position.copy(qe[de]),st.add(Qe,wt),{s:Qe,p:wt,u:K[de]}}),nt=new Qi(new ji({map:yi(256,320,$=>{$.beginPath(),$.moveTo(128,312),$.lineTo(84,220),$.lineTo(172,220),$.closePath(),$.fillStyle="#C9A13B",$.fill(),$.beginPath(),$.arc(128,122,114,0,7),$.fillStyle=Yi($,256,256),$.fill(),$.beginPath(),$.arc(128,122,98,0,7),$.fillStyle="#14100a",$.fill(),Ms($,128,122,.32,Ep)}),transparent:!0,depthTest:!1,toneMapped:!1}));nt.center.set(.5,.02),nt.renderOrder=15,nt.position.copy(qe[0]),st.add(nt);let Ge=new zt,Pe=.62;st.add(Ge),Ge.position.copy(qe[qe.length-1]);let dt=new zt;dt.position.y=Pe/2,Ge.add(dt);let Wt=new ts({color:"#14110a",metalness:.3,roughness:.45}),dn=new ts({color:"#D9AE36",metalness:.92,roughness:.36}),De=x(yi(1024,1024,$=>{Ms($,512,400,1.12,"#171207"),Tt($,800,136,"#171207","center"),$.fillText("FYP CORP",512,790)}),{depthWrite:!1}),rt=[new je(new Bi(Pe*1.154,.004,Pe*.16).translate(0,Pe/2+.001,0),Wt)];dt.add(new je(new ho(Pe*1.15,Pe,Pe,4,.022),dn)),[-1,1].forEach($=>rt.push(new je(new Bi(.004,Pe*.3,Pe*.16).translate($*(Pe*.575+.001),Pe*.35,0),Wt))),dt.add(...rt);let lt=new je(new sn(Pe*.86,Pe*.86),De);lt.position.z=Pe/2+.003,dt.add(lt);let Lt=new je(new Qa(.975,1,90).rotateX(-Math.PI/2),Ve.clone());Lt.material.depthTest=!0,Lt.position.copy(Ge.position).y+=.03,st.add(Lt);let jt=M(b,9,.3),ht=M(b,4,.22),ct=M(y,2.6,2.6);ht.rotation.z=Math.PI/2;let vt=new zt;vt.add(jt,ht,ct),h.add(vt);let be={fondo:0,linea:0,lineaA:0,abre:0,trazo:0,letras:0,logoA:0,logoZ:0,barrido:-9,out:Lu.map(()=>0),sale:0,acerca:0,lata:0,fin3:0,globo:0,rutas:0,perlas:0,pop:0,mapa:0,sede:0,ola:0,ruta:0,sigue:0,caja:0,cinta:0,aro:0,zoom:0,fin:0,finZ:0,flare:0,flareX:0},$t=Xl.timeline({paused:!0,defaults:{ease:"power3.out"}}),at=($,de,Be,Qe,wt)=>$t.to(be,{...$,duration:Be,ease:Qe||"power3.out",...wt},de);at({linea:1},.05,.8,"power4.inOut"),at({lineaA:1},.05,.3),at({fondo:.7},.3,1.2),at({logoA:1},.6,.05,"none"),at({abre:1},.62,.75,"expo.out"),at({trazo:1},.55,.9,"power2.inOut"),at({letras:1},.62,.8),at({lineaA:0},.95,.5,"power2.in"),at({barrido:6},.85,1.2,"power2.inOut"),at({logoZ:1},Ut[1]-.55,.6,"power2.in"),at({logoA:0},Ut[1]-.45,.4,"power1.in"),at({globo:1},Ut[3]-.25,1.1,"expo.out"),at({rutas:1},ye.exploramos-.3,3.3,"sine.inOut"),at({globo:2},Ut[4]-.6,.75,"power3.in"),at({fondo:1},Ut[5],.5),Lu.forEach(($,de)=>$t.to(be.out,{[de]:1,duration:.8,ease:"back.out(1.25)"},Ut[5]+.1+[0,.08,.16,.05,.2][de])),at({sale:1},ye.marcaHoy-.25,.6,"power3.in"),at({acerca:1},ye.marcaHoy-.25,.8,"power3.inOut"),at({lata:1},ye.marcaHoy+.35,.7,"back.out(1.8)"),at({perlas:1},ye.perlas-.1,.8,"back.out(1.3)"),at({pop:1},ye.jugo+.15,1.2,"none"),at({fin3:1},Ut[6]-.5,.5,"power3.in"),at({mapa:1},Ut[8]-.15,.8,"expo.out"),at({sede:1},ye.desdeHuancayo,.6,"back.out(1.8)"),at({ruta:1},ye.despachamos,1.85,"sine.inOut"),at({sigue:1},ye.despachamos,.7,"sine.inOut"),at({ola:6.5},ye.provincias,1.5,"sine.inOut"),at({zoom:1},ye.cajas-.55,.7,"power3.inOut"),at({sede:0},ye.cajas-.55,.3,"power2.in"),at({caja:1},ye.cajas-.32,.5,"bounce.out"),at({aro:1},ye.cajas-.12,.8,"power2.out"),at({cinta:1},ye.selladas,.4,"power3.inOut"),at({zoom:1.35},Ut[9]-.55,.5,"power2.in"),at({mapa:2},Ut[9]+.05,.01,"none");let Jt=Ut[12];at({trazo:0,letras:0,barrido:-9,logoZ:0},Jt-.5,.01,"none"),at({fin:1},Jt-.1,.05,"none"),at({trazo:1},Jt-.1,.75,"power2.inOut"),at({letras:1},Jt-.05,.75,"expo.out"),at({finZ:1},Jt-.1,1.4,"expo.out"),at({barrido:6},Jt+.7,1.15,"power2.inOut"),at({barrido:-9},Jt+2.5,.01,"none"),at({barrido:6},Jt+2.6,1.6,"power2.inOut"),at({flareX:1},Jt+2.7,1.3,"power2.inOut"),at({flare:1},Jt+2.8,.7,"power2.out"),at({flare:0},Jt+3.6,.9,"power2.inOut"),$t.to({},{duration:.01},fa);let Ln=!1,ni=!1,Bn=16/9,Zn=0,Jn=new G,$i=new G,B=new G,ie=new G(0,1,0),v=($,de)=>ni?de:$,A=3.75,U=($,de=0)=>A*(1-2*$)*(14-de)/14,P=[[[-3,1.7,-1],[-1.55,2.05,-.4]],[[3,1.6,.3],[1.55,2,.3]],[[-2.95,-1.3,1],[-1.5,-1.55,1]],[[5.3,.1,-.8],[1.7,.2,-.5]],[[2.95,-1.35,.8],[1.5,-1.6,.9]]],H=c(".cine-sub"),se=c(".cine-sub span"),_e=null,ge=e.contenido?.SUBTITLES_I18N||{},Ae=e.contenido?.TITULOS_I18N||{},Ye="",ce=[],Oe=($,de)=>{$.map?.dispose(),$.map=de,$.needsUpdate=!0};function Re($){let de=h1($,ge);if(de===Ye)return;Ye=de,ce=ge[Ye]||[],a.lang=H.lang=Ye;let Be=Ae[Ye]||Ae.es;Be&&(o.ponerTextos(Be,Ye,e.contenido.FERIAS||[]),ot.forEach((Qe,wt)=>Oe(Qe.material,it(Be.continentes[wt]))))}Re(e.idioma);function Je($){Zn=$;let de=$;$t.time(Math.min(de,$t.duration()),!0);let Be=t1(de),Qe=o.choque(de,ye.distribuidora),wt=o.choque(de,ye.sede),kt=o.choque(de,ye.marcaHoy),ln=o.choque(de,ye.anio),Di=o.choque(de,ye.cotiza),Ss=Math.sin($*.55);d.position.set(Ss*.35,Math.sin($*.4)*.15,14),d.lookAt(0,0,0),d.updateMatrixWorld(),Be>0&&Ot(de,Ss,Qe,wt,kt,ln,Di);let Or=o.pintar(de,de>Ut[8]-.6&&de<Ut[8]+1?et():null),hs=de-Ut[4],At=hs>=-ci&&hs<Un?{film:"ferias",...zn(),k:On((hs+ci)/.55,.002,1)}:Or.ventana,gt=l.pintar(de,Ln,ni?[0,(1-kt)*9-ln*2]:[(1-kt)*24-ln*3,0],At,Or.camara);r.style.opacity=(Be*(1-On((hs+.35)/.4,0,1)*(hs<1?1:0))).toFixed(3),r.style.visibility=Be>0?"visible":"hidden",Mt=gt.producto||0,ft=Math.max(gt.somos||0,gt.paises||0);let nn=ce.findIndex(An=>$>=An.start&&$<An.end),Sn=nn<0?"":Ye+nn;Sn!==_e&&(_e=Sn,nn>=0&&(se.textContent=ce[nn].text),H.classList.toggle("is-on",nn>=0)),H.classList.toggle("is-limpio",$<2)}let Mt=0,ft=0,yt=$=>($.project(d),{x:($.x+1)/2*s.clientWidth,y:(1-$.y)/2*s.clientHeight}),Mn=({x:$,y:de})=>[($/s.clientWidth*2-1)*A*Bn,(1-de/s.clientHeight*2)*A],et=()=>{W.updateMatrixWorld(!0);let $=yt(nt.getWorldPosition(new G)),de=Math.min(s.clientWidth,s.clientHeight)*.035;return{...$,y:$.y-de*1.4,r:de}},zn=()=>{let $=yt(oe.position.clone()),de=yt(oe.position.clone().add(Jn.set(0,q*oe.scale.x*.97,0))),Be=$.y-de.y,Qe=On((Zn-Ut[4]+.1)/.35,0,1),wt=s.clientWidth,kt=s.clientHeight,ln=1+Qe*Qe*3;return{...$,w:Math.min(wt*3,Be*2*ln),h:Math.min(kt*3,Be*2*ln),r:Be*ln}};function Ot($,de,Be,Qe,wt,kt,ln){let Di=$;w.material.opacity=be.fondo*(be.mapa>0&&be.mapa<2?.55:1)*.85*(1-ft*.75),w.position.set(0,be.mapa===1?2:-1.5,-11);let Ss=_.attributes.position;for(let At=0;At<T;At++){let gt=S[At*3],nn=S[At*3+1],Sn=S[At*3+2];Ss.setXYZ(At,(gt-.5)*20+Math.sin(Di*.3+At)*.3,((nn+Di*(.012+Sn*.03))%1-.5)*11,-6+Sn*13)}Ss.needsUpdate=!0,I.material.opacity=.12+be.fondo*.4;let Or=be.logoA>.01||be.fin>0;if(R.visible=Or,Or){let At=v(1,Bn<.7?.62:.78),gt=be.fin>0,nn=v(.62,.72),Sn=v(1.5,1.02),An=4.5*nn,cn=.55,fn=An+cn+F*Sn;k.scale.setScalar(nn),V.scale.setScalar(Sn),ni?(k.position.set(0,1.05,0),V.position.set(-F*Sn/2,-1.35,0)):(k.position.set(-fn/2+An/2,0,0),V.position.set(-fn/2+An+cn,0,0)),V.position.y+=(1-be.letras)*-1.6,C.forEach((Si,Ni)=>{let Br=On(be.trazo*1.5-Ni*.1,0,1);Si.geometry.setDrawRange(0,Math.floor(Si.userData.n*Br/48)*48)}),D.scale.setScalar(On(be.trazo*4-3,.001,1));let Vt=gt?1-be.finZ:0;R.scale.setScalar(At*(gt?1+Vt*.5:1));let kn=gt?ln*.45:Be;R.scale.multiplyScalar(In(1,v(.6,.74),gt?ln*.3:Be)),R.position.set(0,.15+kn*v(1.85,U(.27)-.15)+(gt?0:(Be>.5?Qe:0)*v(.25,.3)+be.logoZ*1.1),gt?0:-be.logoZ*7),R.rotation.set(Vt*-.25,gt?Vt*-.9+de*.05:Math.sin($*1.2)*.05,0);let Rn=gt?9:be.abre*3.2+Be*6;O.constant=.15+Rn,X.constant=-.15+Rn,g.opacity=gt?1:be.logoA,f.value=be.barrido*v(1,.55)}if([Y,J].forEach((At,gt)=>{At.visible=be.lineaA>.01,At.scale.set(Math.max(.001,be.linea*v(1,.55)),1+be.linea*.3,1),At.position.set(0,.15+(gt?-1:1)*be.abre*2,.6),At.material.opacity=be.lineaA}),pe.visible=be.lineaA>.01&&$<1.4,pe.position.set(0,.15,.5),pe.scale.set(1+be.linea,.6,1),pe.material.opacity=be.lineaA*(1-be.abre)*.9,He.forEach((At,gt)=>{let nn=be.out[gt],Sn=gt===bp;if(At.visible=nn>.001&&(Sn?be.fin3:be.sale)<.999,!At.visible)return;let An=P[gt][ni?1:0],cn=v(1.14,.8),fn=On(nn,0,1);Jn.set(In(0,An[0],nn),In(.1,An[1],nn)+Math.sin($*1.1+gt*1.7)*.09*fn,In(-.3,An[2],nn)+Math.sin(Math.PI*fn)*1.6);let Vt=Math.sin($*.9+gt)*.06,kn=In(1.4*Math.sign(An[0]),-Math.sign(An[0])*.3,fn)+Math.sin($*.8+gt*2)*.08,Rn=Math.sin($*.7+gt*1.3)*.04,Si=In(.15,1,nn)*cn;if(Sn){let Ni=be.acerca;Jn.lerp(new G(v(In(0,-2.6,wt)-kt*.35,0),v(.15,U(In(.45,.31,wt)-kt*.015,1.2)),1.2),Ni),Si=In(Si,v(2,Math.min(1.2,A*.285)),Ni),Vt=In(Vt,.02,Ni),kn=In(kn,v(.3,.16)+de*.1,Ni)+Math.sin(Ni*Math.PI)*.5,Rn=In(Rn,-.03,Ni),Jn.x-=be.fin3*v(7,5),kn+=be.fin3*1.2,Si*=Math.max(1e-4,1-Mt);let Br=At.userData.lata;Br&&(Br.position.z=.04+be.lata*.32,Br.scale.setScalar(1+be.lata*.2),Br.position.y=.2+be.lata*.1,Br.rotation.z=be.lata*-.09)}else Jn.x+=Math.sign(An[0])*be.sale*5,Jn.z+=be.sale*5,kn+=be.sale*Math.sign(An[0])*-.8;At.position.copy(Jn),At.rotation.set(Vt,kn,Rn),At.scale.setScalar(Si)}),Xe.forEach(({m:At,o:gt,g:nn,r:Sn,tam:An,cuando:cn})=>{let fn=be.perlas,Vt=On((be.pop-cn*.72)/.28,0,1);if(At.visible=fn>.01&&Vt<.999,gt.visible=Vt>.01&&Vt<.99,!At.visible&&!gt.visible)return;let kn=v(1,Math.min(.62,A*.14)),Rn=nn+$*.35;At.position.set(v(-2.75,0)+Math.cos(Rn)*Sn*fn*kn*1.05,v(.4,U(.295,2.4))+Math.sin(Rn)*Sn*fn*kn,2.4+Math.sin(nn*3)*.4),At.scale.setScalar(Math.max(.001,An*fn*kn*(1.1+Vt*.9))),At.material.opacity=1-Vt*Vt,gt.position.copy(At.position),gt.scale.setScalar(An*(1+Vt*3.4)*kn),gt.material.opacity=1-Vt}),oe.visible=be.globo>.001&&be.globo<1.999,oe.visible){let At=Math.min(1,be.globo),gt=Math.max(0,be.globo-1),nn=On(be.rutas,0,1),Sn=(1-At)**2,[An,cn]=Mn(o.sello());oe.position.set(In(v(-.46*A*Bn,0),An,Sn),In(U(v(.622,.665)),cn,Sn),0),oe.scale.setScalar(v(.56,Math.min(.62,A*.118))*(.12+.88*At)*(1+gt*1.6)),oe.position.x+=gt*v(1.6,0),oe.position.y-=gt*q*oe.scale.x*.1,j.rotation.y=-In(118,-72,nn)*Math.PI/180,oe.rotation.x=.12,ze.forEach(({c:Vt,u:kn,punta:Rn,i:Si})=>{let Ni=On((nn-Si*.035)/.62,0,1);kn.value=Ni,Rn.visible=Ni>.01&&Ni<.99,Vt.getPointAt(Ni,Rn.position),Rn.quaternion.copy(j.quaternion).invert()});let fn=On((nn-.72)*6,0,1);We.scale.setScalar(.01+fn*(.8+Math.sin($*7)*.12)),ot.forEach((Vt,kn)=>{let Rn=Jn.copy(Vt.position).normalize().applyAxisAngle(ie,j.rotation.y).z,Si=kn===ot.length-1;Vt.scale.set(v(1.5,1.8),v(.464,.557),1),Vt.material.opacity=On((Rn-.55)*5,0,1)*(1-gt)*(Si?fn:On(At*2-1,0,1))})}if(W.visible=be.mapa>.001&&be.mapa<2,W.visible){let At=be.mapa,gt=Math.min(1,be.zoom),nn=Math.max(0,be.zoom-1),Sn=Ge.position;he.value=be.ruta,Ue.value=be.ola,Ne.value=In(1,.5,gt)*On(At*1.4,0,1),tt.getPointAt(On(be.ruta,0,1),Ke.position),$i.copy(B).lerp(Ke.position,be.sigue*.62).lerp(Jn.set(Sn.x,Sn.y+Pe*.5,Sn.z),gt),st.position.copy($i).negate(),bt.rotation.y=In(v(.62,.1),.5,gt)+(1-At)*-.7+($-48)*.03,W.rotation.x=In(v(.98,.85),.36,gt);let An=In(v(.92,Math.min(.7,A*.137))*(1+be.sigue*.32),v(5.6,Bn<.7?3.9:4.7),gt)*(1+nn*4);W.scale.setScalar(An),W.position.set(In(v(1.75,-.3),0,gt),In(v(-.1,U(.545)),.3,gt)-(1-At)*3,0),Ke.visible=be.ruta>.001&&be.ruta<.999,Ke.scale.setScalar(.95+Math.sin($*30)*.06),ue.forEach(({s:cn,p:fn,u:Vt},kn)=>{let Rn=On((be.ruta-Vt+.015)*16,0,1)*On(1-gt*3,0,1)*At;fn.visible=Rn>.01,cn.visible=kn>0&&Rn>.01;let Si=v(1.5,1.9)*(.7+.3*Rn);cn.scale.set(Si,Si*.262,1),cn.material.opacity=Rn,cn.position.y=qe[kn].y+v(.3,.36),fn.scale.setScalar(.42*Rn)}),be.ola>0&&gt<.3&&ue.forEach(({p:cn},fn)=>{let Vt=On((be.ola-Math.hypot(qe[fn].x-qe[0].x,qe[fn].z-qe[0].z))*3,0,1);cn.visible||(cn.visible=Vt>.01),cn.scale.setScalar(Math.max(cn.scale.x,.5*Vt))}),nt.visible=be.sede>.001,nt.scale.set(v(.95,1.25)*be.sede,v(1.19,1.56)*be.sede,1),Ge.visible=be.caja>.001,rt.forEach((cn,fn)=>{let Vt=On(be.cinta*1.6-(fn?.6:0),.001,1);fn?(cn.scale.y=Vt,cn.position.y=Pe/2*(1-Vt)):(cn.scale.x=Vt,cn.position.x=-Pe*.575*(1-Vt))}),lt.material.opacity=On(be.cinta*3-2,0,1),lt.scale.setScalar(1.35-.35*On(be.cinta*3-2,0,1)),dt.position.y=Pe/2+(1-be.caja)*2.2,dt.rotation.set(0,-.2+(1-be.caja)*1.6,(1-be.caja)*.3),Lt.visible=be.aro>.001&&be.aro<.999,Lt.scale.setScalar(.2+be.aro*2.2),Lt.material.opacity=1-be.aro}vt.visible=be.flare>.004;let hs=(be.flareX-.5)*v(8.6,4);vt.position.set(hs,v(.75,-.7)+.1,1),vt.scale.setScalar(.5+be.flare*.7),[jt,ht,ct].forEach(At=>{At.material.opacity=be.flare}),i.render(h,d)}let ui=Math.min(window.devicePixelRatio||1,2);function on(){let $=s.clientWidth,de=s.clientHeight;if(!$||!de)return;Bn=$/de,ni=Bn<1,a.classList.toggle("is-vertical",ni),[l.fondo,l.frente].forEach(Qe=>Qe.classList.toggle("is-vertical-medios",ni));let Be=Math.max(3.75,(ni?4.6:12.4)/2/Bn);A=Be,d.fov=2*Math.atan(Be/14)*180/Math.PI,d.aspect=Bn,d.updateProjectionMatrix(),l.medir($,de),o.medir($,de),i.setPixelRatio(e.dpr||ui),i.setSize($,de,!1),Je(Zn)}let Zi=0,Mi=0,cs=0,Rt=!1,Gt=0,Kn=0,Zt=null,Xt=new Audio;Xt.preload="none";let jn=!1;Xt.addEventListener("error",()=>{jn=!0});let xa=u1(),Gu=!1;function Pp(){let $=e.voces?.[Ye];Gu=!!$,jn=!1,Xt.src=$||e.musica||""}Pp();let Vu=fa+.6;function Ip($){if(!Ln)return;let de=Math.min(.1,($-Mi)/1e3);if(Mi=$,Gt+=de,Rt&&!jn){let Be=Xt.currentTime-Gt;!Xt.ended&&Math.abs(Be)>.12?Gt=Xt.currentTime:Xt.ended||(Gt+=Be*.1)}if(Rt&&(!Gu||jn)&&xa.hablar(Gt,ce,Ye),de>.03&&de<.1?++Kn>40&&ui>1?(ui=Math.max(1,ui*.75),Kn=0,on()):Kn>90&&a.classList.add("cv-simple"):Kn=Math.max(0,Kn-1),Je(Math.min(Gt,Vu)),Gt>=Vu){Ln=!1,l.pausar(),Zt&&Zt(Rt);return}Zi=requestAnimationFrame(Ip)}let Jl={get tiempo(){return Zn},duracion:fa,get activo(){return Ln},get conVoz(){return Rt},get lengua(){return Ye},set alTerminar($){Zt=$},medir:on,irA:$=>{Gt=$,Je($)},idioma($){let de=Ye;if(Re($),Ye===de)return;o.medir(s.clientWidth,s.clientHeight);let Be=Ln&&Rt;Be&&Jl.pausar(),Pp(),Be?Jl.reproducir({voz:!0}):Je(Zn)},async reproducir({voz:$=!1,desde:de}={}){de!==void 0?Gt=de:Gt>=Vu&&(Gt=0);let Be=++cs;if(Rt=$,$&&xa.preparar(Gt,ce,!Gu),$&&!jn){Xt.currentTime=Gt;try{await Xt.play()}catch(Qe){Qe.name!=="AbortError"&&(jn=!0)}}else Xt.pause();Be===cs&&(cancelAnimationFrame(Zi),Ln=!0,Mi=performance.now(),Zi=requestAnimationFrame(Ip))},pausar(){cs++,Ln=!1,cancelAnimationFrame(Zi),Xt.pause(),xa.callar(),l.pausar()},destruir(){Jl.pausar(),Lp.disconnect(),i.dispose(),i.forceContextLoss(),r.remove(),a.remove(),l.fondo.remove(),l.frente.remove()}},Lp=new ResizeObserver(on);return Lp.observe(s),on(),await i.compileAsync(h,d).catch(()=>{}),Jl}function _1(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new en;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let d=s[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==s[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,d=[];for(let u=0;u<s.length;++u){let f=s[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=s[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=g1(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let g=0;g<a[h].length;++g)f.push(a[h][g][u]);let m=g1(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function g1(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?gi:h.gpuType;if(i===-1&&(i=d),i!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new qn(a,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<t;m++){let g=h.getComponent(u,m);o.setComponent(u+d,m,g)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}var t3=new Float64Array(1),Gw=new Int32Array(t3.buffer);var pa="#D4AF37",Xn="#F1D27A",ls="#FAF6EC",Rp="#0A0A0A",{clamp:Uu}=ys,yn=[{n:"Fresa Pitahaya",id:"fresa",c:"#F08A92",p:["#F2707E","#F08A92","#FFB3B8"]},{n:"Mango Maracuy\xE1",id:"mango",c:"#F6B24A",p:["#F6A04A","#F6B24A","#FFD27A"]},{n:"Lychee",id:"lychee",c:"#6FC4EE",p:["#6FC4EE","#A6DDF7","#4FA9DB"]},{n:"Durazno",id:"durazno",c:"#B5DC63",p:["#B5DC63","#D3EB92","#F3B77A"]}],os=(s,e=0,t=0,n=0,i=0,r=0,a=0)=>(r&&s.rotateX(r),a&&s.rotateZ(a),i&&s.rotateY(i),s.translate(e,t,n)),ut=(s,e,t,n,i,r,a=.03)=>os(new ho(s,e,t,2,Math.min(a,s/2.1,e/2.1,t/2.1)),n,i,r),Xs=(s,e,t=!1)=>new Us(new Ds(s.map(n=>new G(...n)),t,"catmullrom",.05),s.length*10,e,7,t),Nu=(s,e=24)=>new ul(s.map(t=>new Ee(...t)),e);function Li(s){let e=new zt,t=new Map;return s.forEach(([n,i])=>{let r=i.index?i.toNonIndexed():i;Object.keys(r.attributes).forEach(a=>{a!=="position"&&a!=="normal"&&r.deleteAttribute(a)}),t.has(n)||t.set(n,[]),t.get(n).push(r)}),t.forEach((n,i)=>e.add(new je(_1(n),i))),e}var $l={carrito:s=>[[s.oro,Xs([[-.46,.68,0],[-.32,.68,0],[-.2,.22,0],[.3,.22,0]],.03)],...[-.15,.15].flatMap(e=>[[s.oro,Xs([[-.29,.56,e],[.42,.56,e],[.3,.28,e],[-.21,.28,e],[-.29,.56,e]],.022)],[s.oro,Xs([[-.25,.42,e],[.36,.42,e]],.016)]]),...[-.08,.08,.24].flatMap(e=>[-.15,.15].map(t=>[s.oro,Xs([[e,.28,t],[e,.56,t]],.013)])),[s.crema,ut(.2,.24,.2,-.06,.47,0)],[s.oro,ut(.2,.32,.2,.18,.5,0)],...[-.14,.24].flatMap(e=>[-.13,.13].map(t=>[s.crema,os(new eo(.055,.026,8,16),e,.08,t)]))],copa:s=>[[s.oro,Nu([[0,0],[.2,0],[.2,.03],[.035,.06],[.03,.34],[.06,.38],[.27,.74],[.25,.74],[.05,.41],[0,.4]])],[s.jugo,Nu([[0,.43],[.05,.43],[.2,.67],[0,.67]])],[s.crema,Xs([[.02,.5,0],[.24,.95,0]],.016)],[s.jugo,os(new Ei(.07,14,10),-.08,.72,.05)],[s.oro,os(new Ei(.06,14,10),.06,.72,.08)]],bolsa:s=>[[s.crema,ut(.56,.5,.26,0,.25,0,.04)],[s.oro,ut(.58,.07,.28,0,.47,0,.02)],...[-.09,.09].map(e=>[s.oro,Xs([[-.15,.46,e],[-.14,.64,e],[0,.73,e],[.14,.64,e],[.15,.46,e]],.022)]),[s.oro,os(new pi(.1,.1,.02,24),0,.22,.135,0,Math.PI/2)]],taza:s=>[[s.oro,Nu([[0,0],[.32,.02],[.36,.06],[0,.05]])],[s.crema,Nu([[0,.06],[.15,.06],[.24,.16],[.28,.42],[.25,.42],[.2,.2],[0,.16]])],[s.oro,os(new eo(.1,.03,8,18),.32,.26,0)],[s.cafe,os(new pi(.25,.25,.01,24),0,.37,0)],...[-.08,.08].map(e=>[s.oro,Xs([[e,.5,0],[e+.05,.59,0],[e-.05,.69,0],[e,.79,0]],.016)])],cajas:s=>[[s.oro,ut(.34,.3,.32,-.2,.15,0)],[s.oro,ut(.34,.3,.32,.19,.15,.02)],[s.oro,ut(.34,.3,.32,0,.455,0)],...[-.2,.19,0].map((e,t)=>[s.cinta,ut(.07,.305,.325,e,t<2?.15:.455,t===1?.02:0,.005)])],mas:s=>[[s.oro,ut(.62,.17,.17,0,.4,0,.05)],[s.oro,ut(.17,.62,.17,0,.4,0,.05)]]};function n3(s,e,t,n){let i=null,r=null,a=null,o,l,c,h=null,d=null,u=null,f=async g=>{let p=await fetch(`${s}cine/${g}.mp3?v=${e}`);if(!p.ok)throw new Error(g);let x=await p.arrayBuffer();return new Promise((y,b)=>i.decodeAudioData(x,y,b))},m=()=>{if(d){try{d.stop()}catch{}d=null}};return{get reloj(){return i&&i.state==="running"?i.currentTime:null},preparar(){i||(i=new(window.AudioContext||window.webkitAudioContext),navigator.audioSession&&(navigator.audioSession.type="playback"),o=i.createGain(),l=i.createGain(),c=i.createGain(),o.gain.value=.32,c.gain.value=.5,[o,l,c].forEach(p=>p.connect(i.destination)));let g=i.resume();return u||(u=Promise.all([f(t),f("red-musica")]).then(([p,x])=>{r=p,a=x}).catch(()=>{u=null})),Promise.all([g,u])},musica(g){!i||!a||(h&&(h.stop(i.currentTime+.3),h=null),g&&(h=i.createBufferSource(),h.buffer=a,h.loop=!0,h.loopStart=1,h.loopEnd=17,h.connect(o),h.start(0,1),o.gain.setTargetAtTime(.32,i.currentTime,.2)))},hablar(g,p=0){if(!r)return;m();let[x,y]=n[g];if(p>=y)return;d=i.createBufferSource(),d.buffer=r,d.connect(l),d.start(0,x+p,y-p+.12);let b=i.currentTime;o.gain.cancelScheduledValues(b),o.gain.setTargetAtTime(.16,b,.08),o.gain.setTargetAtTime(.32,b+y-p,.25)},callar:m,bajar(){i&&o.gain.setTargetAtTime(0,i.currentTime,.35)},nota(g,p=g,x=.14,y=.3){if(!i||i.state!=="running")return;let b=i.createOscillator(),M=i.createGain(),w=i.currentTime;b.frequency.setValueAtTime(g,w),b.frequency.exponentialRampToValueAtTime(p,w+x),M.gain.setValueAtTime(y,w),M.gain.exponentialRampToValueAtTime(.001,w+x),b.connect(M).connect(c),b.start(),b.stop(w+x+.02)},pausar(){i&&i.suspend()},seguir(){return i?i.resume():null}}}var Dt=(s,e,t="")=>`<span class="cine-m"><span class="cine-l ${t}" data-l="${s}">${e}</span></span>`,wn=(...s)=>`<div class="cine-rot red-rot">${s.join("")}</div>`,Fu=()=>Promise.all(["500","700","800"].map(s=>document.fonts.load(`${s} 40px "Plus Jakarta Sans"`))).catch(()=>{});function Ou(s,e,{textos:t,clase:n="",S:i}){let r=new oo({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.captura});r.setClearColor(Rp),r.toneMapping=jr,r.toneMappingExposure=1.1;let a=r.domElement;a.className="cine-lienzo",a.setAttribute("aria-hidden","true");let o=document.createElement("div");o.className=`cine-capa red-capa notranslate ${n}`,o.setAttribute("aria-hidden","true"),o.innerHTML=t+'<div class="cine-destello"></div><p class="cine-sub"><span></span></p>',s.append(a,o);let l=j=>o.querySelector(j),c=new gr;c.environment=Ap(r);let h=new Qn(30,1,.1,80),d=new Zr("#ffe9b8",1.7);d.position.set(-4,6,8),c.add(d);let u=(j,q,ne,ae)=>new ts({color:j,metalness:q,roughness:ne,...ae}),f={oro:u("#E0B63C",1,.25),oscuro:u("#1c160d",.75,.38),crema:u("#F3EAD2",.05,.5),cinta:u("#14110a",.3,.45),vidrio:u("#0c0b09",.9,.08),jugo:u("#F2707E",.1,.15,{emissive:"#7a1f2c",emissiveIntensity:.7}),cafe:u("#4a2a12",.1,.3),goma:u("#2b2720",.3,.55)},m=(j,q)=>new bn({map:j,transparent:!0,toneMapped:!1,...q}),g=j=>({transparent:!0,blending:ns,depthWrite:!1,toneMapped:!1,...j}),p=yi(128,128,j=>{let q=j.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,"rgba(255,240,200,1)"),q.addColorStop(.18,"rgba(255,205,105,.6)"),q.addColorStop(.5,"rgba(212,160,50,.14)"),q.addColorStop(1,"rgba(212,160,50,0)"),j.fillStyle=q,j.fillRect(0,0,128,128)}),x=(j="#fff")=>new Qi(new ji(g({map:p,color:j}))),y=j=>{let q=new Hn(j);return q.colorSpace=hn,q.anisotropy=8,q.needsUpdate=!0,q},b=()=>{let j=new zt;return c.add(j),j.visible=!1,j},M=new je(new sn(40,26),new bn({map:yi(256,256,j=>{let q=j.createRadialGradient(128,128,0,128,128,128);q.addColorStop(0,"rgba(150,108,30,.55)"),q.addColorStop(.45,"rgba(90,64,18,.2)"),q.addColorStop(1,"rgba(10,10,10,0)"),j.fillStyle=q,j.fillRect(0,0,256,256)}),transparent:!0,depthWrite:!1,toneMapped:!1}));M.position.set(0,-1,-11),M.renderOrder=-5,c.add(M);let w=200,T=new en,_=Array.from({length:w*3},(j,q)=>Math.abs(Math.sin(q*91.7+3)*43758.5)%1);T.setAttribute("position",new qn(new Float32Array(w*3),3));let S=new Wr(T,new vr(g({map:p,size:.13,opacity:.45})));S.frustumCulled=!1,c.add(S);let I=(j,q,ne)=>{let ae=document.createElement("div");return ae.className="red-opciones",ae.hidden=!0,ae.setAttribute("role","group"),ae.setAttribute("aria-label",j),q.forEach((Te,Q)=>{let Le=document.createElement("button");Le.type="button",Le.className="red-opcion",Le.setAttribute("aria-label",Te),Le.addEventListener("click",()=>ne(Q)),ae.append(Le)}),s.append(ae),ae},R={P:!0,asp:1,U:3.75,X:3,t:0,vivo:0,W:1,H:1,mx:0,my:0},k=new G,C=j=>R.U*(1-2*j),D=(j,q)=>R.P?q:j,N=j=>1-Math.pow(1-Uu(j,0,1),3),F=(j,q,ne,ae)=>{k.copy(q).project(h);let Te=(k.x*.5+.5)*R.W,Q=(.5-k.y*.5)*R.H,Le=R.H/2/R.U;j.style.transform=`translate(${(Te-ne*Le/2).toFixed(1)}px,${(Q-ae*Le/2).toFixed(1)}px)`,j.style.width=(ne*Le).toFixed(1)+"px",j.style.height=(ae*Le).toFixed(1)+"px"},V=Xl.timeline({paused:!0}),O=(j,q,ne,ae="power3.out")=>V.to(i,{...j,duration:ne,ease:ae},q),J={renderer:r,canvas:a,capa:o,$:l,escena:c,camara:h,M:f,met:u,plano:m,suma:g,brillo:x,texDe:y,grupoEn:b,grupo:I,V:R,en:C,L:D,alza:N,poner:F,tl:V,a:O,texto:(j,q,ne)=>{let ae=l(`[data-l="${j}"]`);V.fromTo(ae,{yPercent:125},{yPercent:0,duration:.6,ease:"expo.out",immediateRender:!0},q),ne&&V.to(ae,{yPercent:-125,duration:.32,ease:"power3.in"},ne)},flash:(j,q=.8)=>{O({destello:q},j-.16,.16,"power2.in"),O({destello:0},j,.5)},S:i,sonido:null},pe=90,fe=new _r(new Ei(1,22,16),u("#fff",.15,.12),pe),ke=Array.from({length:pe},()=>({v:9,d:1,p:new G,q:new G,r:0})),Z=new Nn,te=new Et,xe=0;fe.frustumCulled=!1;for(let j=0;j<pe;j++)fe.setColorAt(j,te.set("#fff"));c.add(fe);function He(j,q,ne,ae,Te=16,Q=1){for(let Le=0;Le<Te;Le++){let ze=xe++%pe,We=ke[ze],it=Le/Te*Math.PI*2+Math.random()*.5,ot=(1.6+Math.random()*2.2)*Q;We.v=0,We.d=.8+Math.random()*.6,We.p.set(j,q,ne),We.q.set(Math.cos(it)*ot,Math.sin(it)*ot+1.6*Q,.4+Math.random()*1.4),We.r=(.09+Math.random()*.1)*Math.sqrt(Q),fe.setColorAt(ze,te.set(ae[Le%ae.length]))}fe.instanceColor.needsUpdate=!0;for(let Le=0;Le<4;Le++)setTimeout(()=>J.sonido.nota(480+Math.random()*380,1100+Math.random()*500,.1,.16),Le*45)}J.explotar=He,J.vivas=ke;let Me="";J.encima=()=>Me;let Ve=l(".cine-sub"),xt=l(".cine-sub span"),Xe=l(".cine-destello"),oe="";return J.pintar=(j,q,ne)=>{let{vivo:ae,mx:Te,my:Q}=R;R.t=j,V.time(Math.min(j,V.duration()),!0),h.position.set(Te*.9+Math.sin(ae*.5)*.14,Q*.5+Math.sin(ae*.4)*.1,14),h.lookAt(0,0,0),h.updateMatrixWorld(),M.material.opacity=i.fondo*.85;let Le=T.attributes.position;for(let We=0;We<w;We++)Le.setXYZ(We,(_[We*3]-.5)*20+Math.sin(ae*.3+We)*.3,((_[We*3+1]+ae*(.012+_[We*3+2]*.03))%1-.5)*11,-6+_[We*3+2]*13);Le.needsUpdate=!0,q(j),ke.forEach((We,it)=>{let ot=Uu(We.v/We.d,0,1);Z.position.copy(We.p),Z.scale.setScalar(ot>=1?0:We.r*Math.min(1,ot*9)*(ot>.86?1+(ot-.86)*6:1)),Z.updateMatrix(),fe.setMatrixAt(it,Z.matrix)}),fe.instanceMatrix.needsUpdate=!0,Xe.style.opacity=i.destello.toFixed(3);let ze=ne(j)||"";ze!==oe&&(oe=ze,ze&&(xt.textContent=ze),Ve.classList.toggle("is-on",!!ze)),r.render(c,h)},J.sobre=(j,q)=>[...j.children].forEach((ne,ae)=>{["pointerenter","focus"].forEach(Te=>ne.addEventListener(Te,()=>{Me=q+ae})),["pointerleave","blur"].forEach(Te=>ne.addEventListener(Te,()=>{Me=""}))}),J}function Bu({M:s,plano:e,brillo:t,grupoEn:n},i){let r=n(),a=new zt;r.add(a),a.add(Li([[s.oro,ut(2.7,1.55,1.2,-.55,1.3,0,.07)],[s.oscuro,ut(3.95,.16,1.05,.05,.47,0,.03)],[s.oro,ut(1.02,1.12,1.14,1.42,1.06,0,.16)],[s.vidrio,ut(.5,.46,1.18,1.62,1.3,0,.06)],[s.vidrio,ut(.06,.46,.92,1.92,1.3,0,.02)],[s.oscuro,ut(.14,.22,1.16,1.95,.5,0,.04)],[s.crema,ut(.07,.13,.2,1.95,.78,.4,.03)]]));let o=[-1.35,1.35].flatMap(b=>[.5,-.5].map(M=>{let w=Li([[s.goma,os(new pi(.38,.38,.24,28),0,0,0,0,Math.PI/2)],[s.oro,os(new pi(.2,.2,.26,6),0,0,0,0,Math.PI/2)]]);return w.position.set(b,.38,M),a.add(w),w})),l=document.createElement("canvas");l.width=1024,l.height=560;let c=l.getContext("2d"),h=new es(l);h.colorSpace=hn,h.anisotropy=8;let d=new je(ur(2.52,1.38,.06),e(h));d.position.set(-.55,1.3,.607),a.add(d);let u=-1;function f(b){if(b===u)return;u=b;let M=c.createLinearGradient(0,0,1024,560);M.addColorStop(0,"#1b150a"),M.addColorStop(1,"#0b0905"),c.fillStyle=M,c.fillRect(0,0,1024,560);let w=c.createRadialGradient(800,290,20,800,290,330);w.addColorStop(0,yn[b].c),w.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=w,c.fillRect(420,0,604,560),Ms(c,300,205,.52,Xn),Tt(c,800,92,Yi(c,600,500),"center"),c.fillText("FYP CORP",300,430),i[b]&&(c.save(),c.translate(800,285),c.rotate(.13),hr(c,i[b],-110,-262,220,524),c.restore()),h.needsUpdate=!0}let m=t();m.scale.set(2.6,1.5,1),m.position.set(2.2,.78,.4),a.add(m);let g=new je(new sn(40,3.4).rotateX(-Math.PI/2),new bn({color:"#0d0b07",toneMapped:!1}));r.add(g);let p=Array.from({length:14},()=>{let b=new je(new sn(1.1,.09).rotateX(-Math.PI/2),new bn({color:Xn,toneMapped:!1}));return b.position.set(0,.01,1.25),r.add(b),b});[-1.68,1.68].forEach(b=>r.add(new je(new Bi(40,.04,.05).translate(0,.01,b),s.oro)));let x=[[-4.5,2.6,"#1d170c",.5,5],[-7,4.2,"#120f08",.22,11]].map(([b,M,w,T,_])=>{let S=new zt,I=Array.from({length:11},(R,k)=>[k*2,k===10?0:(k%2?M:M*.35)*(.7+.3*Math.abs(Math.sin(k*_)))]);return I[10][1]=I[0][1],[-20,0,20].forEach(R=>{let k=new Ns;k.moveTo(R,-1),I.forEach(([D,N])=>k.lineTo(R+D,N)),k.lineTo(R+20,-1),S.add(new je(new $r(k),new bn({color:w,toneMapped:!1})));let C=new en().setFromPoints(I.map(([D,N])=>new G(R+D,N,.01)));S.add(new Qo(C,new Za({color:pa,transparent:!0,opacity:.75,toneMapped:!1})))}),S.position.z=b,r.add(S),{g:S,vel:T}});return{viaje:r,camion:a,rotularCamion:f,avanzarViaje:(b,M,w,T,_,S)=>{a.position.set(ys.lerp(-11,_,w)+T*10,Math.abs(Math.sin(M*3))*.02*S,0),a.rotation.z=Math.sin(b*9)*.004+(1-w)*.03,o.forEach(I=>{I.rotation.z=-(M+w*11+T*10)/.38}),p.forEach((I,R)=>{I.position.x=((R*2.4-M)%33.6+33.6)%33.6-16.8}),x.forEach(({g:I,vel:R})=>{I.position.x=-10-M*R%20})}}}function zu(s,e,t,{duracion:n,voz:i,frases:r,guion:a,preguntas:o,eleccion:l,vestir:c,dibujar:h,subtitulo:d}){let{V:u,canvas:f,capa:m,camara:g,renderer:p,escena:x,vivas:y,explotar:b}=t,M=t.sonido=n3(e.base||"assets/",e.v||"",i,r),w={},T=Object.values(o).map(oe=>oe.g),_=0,S=0,I=Math.min(window.devicePixelRatio||1,2),R=0,k=0,C=!1,D=!1,N=0,F=0,V=-1,O=null,X=0,Y=0,J=0,pe=null,fe=oe=>{t.pintar(oe,h,d),e.alAvanzar&&e.alAvanzar(oe)},ke=()=>T.forEach(oe=>{oe.hidden=!0});function Z(oe,j,q){let ne=o[oe];if(w[oe]||u.t<ne.abre-.01||u.t>ne.t+.01)return;w[oe]=!0,l[oe]=j,S=0,ne.g.hidden=!0,q&&(M.nota(660,990,.16,.35),D&&M.callar());let{x:ae,y:Te,colores:Q}=ne.brota(j);b(ae,Te,1.6,Q,18),c(oe,q),N=Math.max(N,ne.t+.02),e.alElegir&&e.alElegir(oe,j,q),C||fe(N)}s.addEventListener("pointermove",oe=>{let j=s.getBoundingClientRect();(oe.pointerType==="mouse"||pe)&&(Y=Uu((oe.clientX-j.left)/j.width*2-1,-1,1),J=Uu(1-(oe.clientY-j.top)/j.height*2,-1,1))}),s.addEventListener("pointerleave",()=>{Y=J=0}),s.addEventListener("pointerdown",oe=>{pe=[oe.clientX,oe.clientY]}),s.addEventListener("pointercancel",()=>{pe=null,Y=J=0});let te=0;s.addEventListener("pointerup",oe=>{if(pe&&Math.hypot(oe.clientX-pe[0],oe.clientY-pe[1])<9&&C&&!oe.target.closest("button, a")){let j=s.getBoundingClientRect();b(((oe.clientX-j.left)/j.width*2-1)*u.X*.86,(1-(oe.clientY-j.top)/j.height*2)*u.U*.86,2,yn[te++%4].p,9,.6)}pe=null,oe.pointerType!=="mouse"&&(Y=J=0)});function xe(){if(u.W=s.clientWidth,u.H=s.clientHeight,!u.W||!u.H)return;let oe=u.asp=u.W/u.H;u.P=oe<1.05,m.classList.toggle("is-vertical",u.P),u.U=Math.max(3.75,(u.P?4.6:12.4)/2/oe),u.X=u.U*oe,g.fov=2*Math.atan(u.U/14)*180/Math.PI,g.aspect=oe,g.updateProjectionMatrix(),p.setPixelRatio(e.dpr||I),p.setSize(u.W,u.H,!1),fe(u.t)}let He=()=>{for(let oe in o)w[oe]=!1;S=0,y.forEach(oe=>{oe.v=9}),ke()};function Me(oe){u.vivo+=oe,u.mx+=(Y-u.mx)*(1-Math.exp(-oe*5)),u.my+=(J-u.my)*(1-Math.exp(-oe*5));for(let q of y)q.v<q.d&&(q.v+=oe,q.q.y-=5.5*oe,q.p.addScaledVector(q.q,oe));let j=N+oe;for(let q in o){let ne=o[q];w[q]||(ne.g.hidden=j<ne.abre||j>ne.t+.5,N<=ne.t&&j>=ne.t&&(j=ne.t,S+=oe,S>(D?12:4.5)&&(N=ne.t,Z(q,ne.auto(_++)),j=N)))}if(N=j,D){let q=a.findLastIndex(([ne])=>N>=ne);if(q>V){V=q;let[ne,ae]=a[q],Te=N-ne;M.hablar(typeof ae=="function"?ae():ae,Te>.4?Te:0)}}}function Ve(oe){if(!C)return;let j=oe-k,q=Math.min(D?.25:.1,j/1e3);if(k=oe,j>30&&j<100?++F>40&&I>1&&(I=Math.max(1,I*.75),F=0,xe()):F=Math.max(0,F-1),Me(q),fe(N),N>=n){C=!1,D&&M.bajar(),O&&O(D);return}R=requestAnimationFrame(Ve)}let xt={get tiempo(){return u.t},duracion:n,get activo(){return C},get conVoz(){return D},set alTerminar(oe){O=oe},medir:xe,eleccion:l,responder:Z,irA(oe){M.callar(),N=oe,S=0;for(let j in o)oe<=o[j].t&&(w[j]=!1);ke(),V=a.findLastIndex(([j])=>oe>j+.5),fe(oe)},avanzar(oe,j=Math.ceil(oe*60)){for(let q=0;q<j;q++)Me(oe/j);fe(N)},async reproducir({voz:oe=!1,desde:j}={}){let q=++X;(j!==void 0||N>=n)&&(N=j||0,He()),c();let ne=oe!==D;if(D=oe,oe){if(await Promise.race([M.preparar().catch(()=>{}),new Promise(ae=>setTimeout(ae,8e3))]),q!==X)return;(ne||j!==void 0)&&(M.callar(),M.musica(!0),V=a.findLastIndex(([ae])=>N>ae+.5))}else M.callar(),M.musica(!1);cancelAnimationFrame(R),C=!0,k=performance.now(),R=requestAnimationFrame(Ve)},pausar(){X++,C=!1,cancelAnimationFrame(R),D&&M.pausar()},destruir(){xt.pausar(),Xe.disconnect(),p.dispose(),p.forceContextLoss(),[f,m,...T].forEach(oe=>oe.remove())}},Xe=new ResizeObserver(xe);return Xe.observe(s),c(),xe(),p.compileAsync(x,g).catch(()=>{}).then(()=>xt)}var{lerp:$n,clamp:wo,smoothstep:i3}=ys,x1=37,s3=[[.1,4.26],[4.66,4.35],[9.31,2.05],[11.66,3.76],[15.71,3.52],[19.54,3.22],[23.06,3.83],[27.18,3.07],[30.55,3.01],[33.86,1.68],[35.84,3.98],[40.12,3.31],[43.73,3.01],[47.03,2.65]],r3=3,a3=[[.8,0],[5.5,1],[10.2,2],[13.2,null],[17.8,9],[20.9,10],[25.4,11],[29.2,12],[33.1,13]],o3=[[.8,2.05,"\xBFTienes un negocio?"],[2.1,5.1,"S\xFAmate a la red de distribuci\xF3n de FYP CORP"],[5.5,8.1,"Traemos marcas internacionales en tendencia"],[8.15,9.9,"100% originales"],[10.2,12.9,"Cu\xE9ntanos, \xBFqu\xE9 negocio tienes?"],[13.2,17.1,null],[17.8,20.3,"Ahora elige tu sabor"],[20.9,22.75,"Tu pedido sale de Huancayo"],[22.8,24.95,"y llega a tu local, en todo el Per\xFA"],[25.4,27.15,"Accedes a precios de distribuidor"],[27.2,28.8,"y material publicitario"],[29.2,30.6,"D\xE9janos tus datos"],[30.65,32.3,"y un asesor te escribe por WhatsApp"],[33.1,35.9,"Registra tu negocio hoy, sin costo"]],ku={negocio:{abre:11.3,t:12.6},sabor:{abre:18.7,t:20.1}};async function v1(s,e={}){let t=e.base||"assets/",n=e.negocios,[i,r]=await Promise.all([Promise.all(yn.map(De=>To(`${t}img/lata-${De.id}.webp`))),Promise.all(yn.map(De=>To(`${t}img/caja-${De.id}.png`))),Fu()]),a=wn(Dt("a1","\xBFTienes un negocio?"),Dt("a2","S\xFAmate a nuestra red","cine-oro"))+wn(Dt("b1","Marcas internacionales"),Dt("b2","en tendencia","cine-oro"))+wn(Dt("c1","\xBFQu\xE9 negocio tienes?","cine-oro"),Dt("c2","T\xF3calo para continuar","cine-fina"))+wn(Dt("d1","","cine-oro"),Dt("d2","","cine-fina"))+wn(Dt("e1","Elige tu sabor","cine-oro"),Dt("e2","T\xF3calo para continuar","cine-fina"))+wn(Dt("f1","Sale de Huancayo"),Dt("f2","y llega a todo el Per\xFA","cine-oro"))+wn(Dt("g1","Lo que recibes","cine-oro"))+wn(Dt("h1","D\xE9janos tus datos"),Dt("h2","y te escribimos","cine-oro"))+wn(Dt("i1","Registra tu negocio","cine-oro"),Dt("i2","Hoy y sin costo","cine-fina")),o={fondo:0,a:0,luz:0,abre:0,aZ:0,b:0,orig:0,bs:0,c:0,cs:0,d:0,cor:0,ds:0,e:0,es:0,f:0,avance:0,fs:0,g:0,rec:[0,0,0],gs:0,h:0,llena:0,toca:0,chat:0,hs:0,i:0,trazo:0,letras:0,destello:0},l=Ou(s,e,{textos:a,S:o}),{escena:c,$:h,M:d,met:u,plano:f,brillo:m,texDe:g,grupoEn:p,grupo:x,V:y,en:b,L:M,alza:w,poner:T,a:_,texto:S,flash:I,tl:R,explotar:k}=l,C=i.map(De=>De&&g(De)),D=r.map(De=>De&&g(De)),N=x("\xBFQu\xE9 negocio tienes?",n.map(De=>De.nombre),De=>dn.responder("negocio",De,!0)),F=x("Elige tu sabor",yn.map(De=>De.n),De=>dn.responder("sabor",De,!0));l.sobre(N,"n"),l.sobre(F,"s");let V=p(),O=4.4,X=3.1,Y=yi(1024,720,(De,rt,lt)=>{let Lt=De.createLinearGradient(0,0,0,lt);Lt.addColorStop(0,"#FFE7AE"),Lt.addColorStop(.5,"#E9B24E"),Lt.addColorStop(1,"#8A5A17"),De.fillStyle=Lt,De.fillRect(0,0,rt,lt),[.36,.72].forEach((ht,ct)=>{for(let vt=0;vt<9;vt++){let be=i[(vt+ct*2)%4];be&&hr(De,be,18+vt*76,lt*ht-196,66,194)}De.fillStyle="#5b3a10",De.fillRect(0,lt*ht,712,13),De.fillStyle="rgba(255,240,200,.75)",De.fillRect(0,lt*ht,712,3)});let jt=De.createRadialGradient(350,0,20,350,0,620);jt.addColorStop(0,"rgba(255,250,225,.75)"),jt.addColorStop(1,"rgba(255,240,200,0)"),De.fillStyle=jt,De.fillRect(0,0,rt,lt)}),J=new bn({map:Y,toneMapped:!1});V.add(Li([[d.oscuro,ut(.3,X,.5,-O/2+.15,X/2,0,.04)],[d.oscuro,ut(.3,X,.5,O/2-.15,X/2,0,.04)],[d.oscuro,ut(.22,1.95,.5,.86,.97,0,.03)],[d.oscuro,ut(O,1.2,.5,0,X-.6,0,.05)],[d.oscuro,ut(2.85,.56,.56,-.62,.28,.02,.03)],[d.oro,ut(2.95,.07,.66,-.62,.58,.06,.02)],...[-1.45,-.62,.21].map(De=>[d.oro,ut(.68,.3,.02,De,.27,.305,.008)]),...[-1.45,-.62,.21].map(De=>[d.oscuro,ut(.62,.24,.03,De,.27,.306,.008)]),[d.oro,ut(O+.16,.09,.66,0,X+.03,0,.03)],[d.oro,ut(O+.3,.08,.95,0,-.04,.1,.02)],[d.oro,ut(.05,1.3,.05,-2,1.25,.24,.01)],[d.oro,ut(.05,1.3,.05,.74,1.25,.24,.01)],[d.oro,ut(.045,1.9,.05,.99,.95,.24,.01)],[d.oro,ut(.045,1.9,.05,1.86,.95,.24,.01)],[d.oro,ut(.05,.34,.07,1.12,.95,.27,.02)]]));let pe=new je(new sn(4.1,2.05),J);pe.position.set(0,.98,-.2),V.add(pe);let fe=new zt;fe.add(Li(Array.from({length:15},(De,rt)=>[rt%5===4?d.oro:d.oscuro,ut(3.95,.125,.07,0,-.07-rt*.131,0,.03)]))),fe.position.set(0,1.97,.17),V.add(fe);let ke=[],Z=11,te=(O+.3)/Z;for(let De=0;De<Z;De++){let rt=-(O+.3)/2+te*(De+.5),lt=De%2?d.crema:d.oro;ke.push([lt,os(ut(te*.985,.045,.95,0,0,0,.015),rt,2.02,.66,0,.5)],[lt,os(new pi(te*.49,te*.49,.045,18,1,!1,-Math.PI/2,Math.PI),rt,1.79,1.08,0,Math.PI/2)])}V.add(Li(ke));let xe=document.createElement("canvas");xe.width=1024,xe.height=190;let He=xe.getContext("2d"),Me=new es(xe);Me.colorSpace=hn,Me.anisotropy=8;let Ve=new je(ur(3.7,.686,.12),f(Me));Ve.position.set(0,2.68,.53),V.add(new je(Fr(3.8,.78,.15,.06,.02).translate(0,2.68,.285),d.oro),Ve);let xt="";function Xe(De){De!==xt&&(xt=De,He.fillStyle="#0d0a05",He.fillRect(0,0,1024,190),Tt(He,800,104,Yi(He,1024,190),"center"),He.shadowColor="rgba(255,200,90,.8)",He.shadowBlur=22,He.fillText(De,512,100,940),He.shadowBlur=0,Me.needsUpdate=!0)}let oe=new zt;oe.position.set(0,X+.07,0),V.add(oe);let j=m();j.scale.set(8,6,1),j.position.set(0,1.2,-.7),V.add(j);let q=[0,1].map(()=>{let De=p();return{g:De,l:yn.map((rt,lt)=>{let Lt=new zt,jt=i[lt],ht=2.6,ct=jt?ht*jt.width/jt.height:1,vt=new je(new sn(ct,ht),f(C[lt],{alphaTest:.02})),be=m(rt.c),$t=new je(new pi(.62,.66,.12,48),d.oro);return vt.position.y=ht/2+.08,vt.renderOrder=3,be.scale.set(3.2,4.2,1),be.position.set(0,1.3,-.3),be.material.opacity=.4,Lt.add(be,$t,vt),De.add(Lt),{o:Lt,lata:vt,luz:be,base:$t}})}}),ne=De=>{let rt=document.createElement("canvas").getContext("2d");Tt(rt,800,64,"#000");let lt=Math.ceil(rt.measureText(De).width)+170,Lt=136,jt=yi(lt,Lt,ct=>{Yn(ct,3,3,lt-6,Lt-6,65),ct.fillStyle=Yi(ct,lt,Lt),ct.fill(),ct.lineWidth=3,ct.strokeStyle="#FCEBB4",ct.stroke(),ct.fillStyle="#1A1A1A",ct.beginPath(),ct.arc(72,Lt/2,27,0,7),ct.fill(),ct.strokeStyle=Xn,ct.lineWidth=8,ct.lineCap=ct.lineJoin="round",ct.beginPath(),ct.moveTo(60,69),ct.lineTo(69,78),ct.lineTo(85,58),ct.stroke(),Tt(ct,800,64,"#1A1A1A"),ct.fillText(De,118,Lt/2+3)}),ht=new je(new sn(lt/Lt,1),f(jt,{depthTest:!1}));return ht.userData.w=lt/Lt,ht.renderOrder=8,c.add(ht),ht.visible=!1,ht},ae=ne("100% originales"),Te=["Precios de distribuidor","Material publicitario","Boleta o factura"].map(ne),Q=1.5,Le=1.9,ze=Fr(Q+.06,Le+.06,.17,.06,.02),We=ur(Q,Le,.15),it=["#F3C98A","#B5DC63","#F0B48A","#F08A92","#8FD0F2","#E9CF7D"],ot=n.map((De,rt)=>{let lt=p(),Lt=yi(600,760,ct=>{ct.fillStyle=ls,ct.fillRect(0,0,600,760);let vt=ct.createRadialGradient(300,260,10,300,300,430);vt.addColorStop(0,"#fff"),vt.addColorStop(.35,it[rt]),vt.addColorStop(1,it[rt]),ct.fillStyle=vt,Yn(ct,26,26,548,560,44),ct.fill(),Tt(ct,800,82,"#1A1A1A","center"),ct.fillText(De.nombre,300,672,540)}),jt=new je(We,f(Lt));jt.position.z=.09;let ht=Li($l[De.adorno](d));return ht.scale.setScalar(1.25),ht.position.set(0,-.28,.42),ht.rotation.x=.16,lt.add(new je(ze,d.oro),jt,ht),lt.userData={ico:ht,enc:0},lt}),{viaje:W,rotularCamion:bt,avanzarViaje:st}=Bu(l,i),_t=p(),we=f(D[0],{alphaTest:.02}),qt=new je(new sn(4.2,4.2*.404),we),qe=m();qt.renderOrder=3,qe.scale.set(6.5,4.5,1),qe.position.z=-.4,_t.add(qe,qt);let tt=p();tt.add(new je(Fr(2.3,4.7,.36,.2,.05),d.oro),new je(Fr(2.24,4.64,.33,.02,.03).translate(0,0,.065),d.oscuro));let L=document.createElement("canvas");L.width=640,L.height=1340;let E=L.getContext("2d"),K=new es(L);K.colorSpace=hn,K.anisotropy=8;let ve=new je(ur(2.14,4.5,.28),f(K));ve.position.z=.1,tt.add(ve);let he="";function Ne(De,rt,lt){let Lt=n[me.negocio],jt=Se()||Lt.titulo,ht=[De.toFixed(2),rt.toFixed(2),lt.toFixed(2),jt].join("|");if(ht===he)return;he=ht;let ct=E.createLinearGradient(0,0,0,1340);if(ct.addColorStop(0,"#2a2010"),ct.addColorStop(.4,"#141009"),ct.addColorStop(1,Rp),E.fillStyle=ct,E.fillRect(0,0,640,1340),E.fillStyle="#000",Yn(E,230,26,180,46,23),E.fill(),Ms(E,92,150,.16,Xn),Tt(E,800,38,ls),E.fillText("FYP CORP",150,152),Tt(E,800,50,Xn),E.fillText("Registro de negocios",40,270,560),[["Negocio",jt],["Rubro",Lt.nombre],["WhatsApp","9\u2022\u2022 \u2022\u2022\u2022 \u2022\u2022\u2022"]].forEach(([vt,be],$t)=>{let at=330+$t*165,Jt=wo(De*3-$t,0,1);Tt(E,700,28,"#CDBE93"),E.fillText(vt,44,at+14),Yn(E,40,at+40,560,92,26),E.fillStyle="rgba(250,246,236,.08)",E.fill(),E.lineWidth=Jt>0&&Jt<1?5:3,E.strokeStyle=Jt>0?pa:"rgba(212,175,55,.4)",E.stroke(),Tt(E,700,38,ls),E.fillText(be.slice(0,Math.round(be.length*Jt)),70,at+88,500)}),Yn(E,40,860,560,112,56),E.fillStyle=rt>.5?"#FFF1C4":Yi(E,640,970),E.fill(),Tt(E,800,38,"#1A1A1A","center"),E.fillText("REGISTRAR",320,918),lt>0){E.globalAlpha=wo(lt*1.6,0,1);let vt=1030+(1-lt)*70;E.fillStyle=ls,Yn(E,40,vt,560,210,36),E.fill(),E.fillStyle="#25A35A",E.beginPath(),E.arc(110,vt+72,36,0,7),E.fill(),E.strokeStyle="#fff",E.lineWidth=8,E.lineCap=E.lineJoin="round",E.beginPath(),E.moveTo(94,vt+73),E.lineTo(106,vt+85),E.lineTo(128,vt+59),E.stroke(),Tt(E,800,36,"#1A1A1A"),E.fillText("Asesor de FYP CORP",166,vt+74,410),Tt(E,500,34,"#3c3420"),E.fillText("\xA1Hola! Te ayudo a empezar",70,vt+152,500),E.globalAlpha=1}K.needsUpdate=!0}let Ue=p(),le=u("#E8BF48",1,.24,{emissive:"#6b4a0c",emissiveIntensity:.35}),re=new zt,Ie=Du.map(De=>{let rt=new Us(Tp(De),De.d?300:160,.07,8,!1),lt=new je(rt,le);return lt.userData.n=rt.index.count,re.add(lt),lt}),Ze=wp("FYP CORP");Ze.computeBoundingBox();let z=Ze.boundingBox.max.x,ee=new je(Ze,le);Ue.add(re,ee);let me={negocio:0,sabor:0},Se=()=>e.nombre?e.nombre():"";function Fe(){let De=n[me.negocio];h('[data-l="d1"]').textContent=Se()||De.titulo,h('[data-l="d2"]').textContent=De.corta,oe.clear(),oe.add(Li($l[De.adorno==="mas"?"cajas":De.adorno](d))),oe.scale.setScalar(1.35),bt(me.sabor),D[me.sabor]&&(we.map=D[me.sabor])}_({fondo:1},.1,1.4),_({a:1},.1,1.5,"expo.out"),_({luz:1},1.7,.5,"none"),_({abre:1},2.1,1.4,"power3.inOut"),S("a1",.7,5),S("a2",2.4,5.05),_({aZ:1},4.7,.65,"power2.in"),I(5.32,.75),_({b:1},5.25,1.3,"expo.out"),S("b1",5.6,9.75),S("b2",6.9,9.8),_({orig:1},8.1,.6,"back.out(1.6)"),_({bs:1},9.6,.5,"power3.in"),_({c:1},10,1.3,"expo.out"),S("c1",10.15,12.7),S("c2",10.7,12.65),_({cs:1},12.65,.75,"power3.inOut"),I(13.32,.85),_({d:1},13.25,1.1,"expo.out"),_({cor:1},13.75,.75,"bounce.out"),S("d1",13.3,17.3),S("d2",14,17.35),_({ds:1},17.2,.5,"power3.in"),_({e:1},17.5,1.1,"expo.out"),S("e1",17.65,20.5),S("e2",18.2,20.45),_({es:1},20.15,.75,"power3.inOut"),I(20.86,.7),_({f:1},20.88,1.1,"expo.out"),_({avance:1},20.8,4.3,"power1.inOut"),S("f1",20.95,25),S("f2",22.7,25.05),_({fs:1},24.9,.45,"power3.in"),_({g:1},25.15,1,"expo.out"),S("g1",25.3,28.8),[25.7,27.2,28].forEach((De,rt)=>R.to(o.rec,{[rt]:1,duration:.6,ease:"back.out(1.5)"},De)),_({gs:1},28.75,.45,"power3.in"),_({h:1},29,1,"expo.out"),S("h1",29.15,32.5),S("h2",30.6,32.55),_({llena:1},29.5,1.3,"none"),_({toca:1},30.95,.1,"none"),_({toca:0},31.15,.2,"none"),_({chat:1},31.2,.5,"back.out(1.4)"),_({hs:1},32.45,.45,"power3.in"),_({i:1},32.8,1.2,"expo.out"),_({trazo:1},32.8,1,"power2.inOut"),_({letras:1},33,.8,"expo.out"),S("i1",33.2),S("i2",34.5),R.to({},{duration:.01},x1);let{P:Ce,U:Ke,X:ue}=y,nt=new G,Ge=()=>Ce?{x:0,y:b(.555),w:ue*2*.9,h:Ke*2*.55}:{x:ue*.47,y:b(.49),w:ue*.94,h:Ke*2*.7},Pe=()=>Ce?{x:0,y:b(.58),w:ue*2*.94,h:Ke*2*.56}:{x:0,y:b(.58),w:ue*2*.9,h:Ke*2*.5};function dt(De){({P:Ce,U:Ke,X:ue}=y);let{vivo:rt,mx:lt}=y,Lt=n[me.negocio],jt=l.encima(),ht=Ge(),ct=Pe(),vt=De<5.35,be=De>13.2&&De<17.75;if(V.visible=vt||be,V.visible){let v=Math.min(ht.w/4.75,ht.h/(be?4.35:3.5)),A=vt?o.a:o.d,U=vt?o.aZ:0;V.scale.setScalar(v*(vt?$n(.8,1,A)+U*1.5:$n(1.5,1,A)));let P=(be?4.1:3.2)*V.scale.x;V.position.set($n(ht.x,0,U)-(be?o.ds*(ue*2+2):0),ht.y-P/2-U*.6*v,0),V.rotation.set(.05,(vt?$n(-.75,-.2,A):$n(.6,.2,A))*(1-U)+lt*.16+Math.sin(rt*.6)*.03,0);let H=o.luz<.999&&o.luz>0?Math.sin(o.luz*40)>-.2?1:.25:1,se=vt?o.luz*H:1;J.color.setScalar(.04+se*.96),j.material.opacity=se*.5,Ve.material.color.setScalar(.18+se*.82),fe.scale.y=vt?$n(1,.07,o.abre):.07,Xe(vt?"TU NEGOCIO":(Se()||Lt.titulo).toUpperCase()),oe.visible=be&&o.cor>.001,oe.position.y=X+.07+(1-o.cor)*1.7,oe.rotation.y=Math.sin(rt*1.1)*.35}let[$t,at]=q;if($t.g.visible=o.b>.001&&o.bs<.999,at.g.visible=o.e>.001&&o.es<.999,$t.g.visible){let v=Math.min(ht.w/M(5.4,4.9),ht.h/3.4);$t.g.position.set(ht.x,ht.y-1.35*v,0),$t.g.scale.setScalar(v),$t.g.rotation.y=lt*.2,$t.l.forEach((A,U)=>{let P=wo(o.b*1.45-U*.15,0,1),H=U-1.5;A.o.position.set(H*1.18+(1-P)*9-o.bs*12,[.1,.42,.42,.1][U]*P+Math.sin(rt*1.4+U)*.05,[0,.7,.7,0][U]),A.o.rotation.set(0,(1-P)*2.6-H*.1,(1-P)*-.5-H*.035),A.base.visible=!1,A.luz.material.opacity=.4*P})}if(ae.visible=o.orig>.01&&o.bs<.999,ae.visible){let v=Math.min(.62,ht.w/ae.userData.w*.72);ae.scale.setScalar(v*$n(.5,1,o.orig)),ae.position.set(ht.x-o.bs*12,ht.y-ht.h*M(.4,.37),2),ae.material.opacity=wo(o.orig*1.5,0,1)}if(at.g.visible){let v=ct.w/4,A=Math.min(v/1.42,ct.h/3.5,1.35),U=Math.min(v,1.75*A);at.g.position.set(0,ct.y-1.45*A,0),at.g.scale.setScalar(A),at.l.forEach((P,H)=>{let se=w(o.e*1.5-H*.14),_e=me.sabor===H&&De>ku.sabor.t,ge=o.es,Ae=(H-1.5)*U/A;P.enc=$n(P.enc||0,jt==="s"+H?1:0,.18),P.base.visible=!0,P.o.position.set($n(Ae,_e?0:Ae,ge),-(1-se)*5-(_e?0:ge*7)+(_e?Math.sin(ge*Math.PI)*.7:0),_e?ge*5:P.enc*.5),P.lata.position.y=1.38+Math.sin(rt*2+H*1.2)*.06*se+P.enc*.16,P.lata.rotation.set(0,_e?ge*Math.PI*2:(1-se)*2,Math.sin(rt*1.5+H)*.025),P.luz.material.opacity=se*(.34+P.enc*.35+Math.max(0,Math.sin(rt*2.4-H*.9))*.2),F.hidden||(P.o.updateWorldMatrix(!0,!1),T(F.children[H],nt.set(0,1.35,0).applyMatrix4(P.o.matrixWorld),U*.96,3.1*A))})}let Jt=Ce?3:6,Ln=n.length/Jt,ni=ct.w/Jt,Bn=ct.h/Ln,Zn=Math.min(ni/(Q+.22),Bn/(Le+.26),1.35),Jn=Ce?ni:Math.min(ni,(Q+.3)*Zn),$i=Math.min(Bn,(Le+.3)*Zn);if(ot.forEach((v,A)=>{let U=w(o.c*1.6-A*.1),P=o.cs,H=De>ku.negocio.t&&me.negocio===A,se=v.userData;if(v.visible=o.c>.001&&P<.999,!v.visible)return;se.enc=$n(se.enc,jt==="n"+A?1:0,.18);let _e=(A%Jt-(Jt-1)/2)*Jn,ge=ct.y+((Ln-1)/2-Math.floor(A/Jt))*$i,Ae=Math.max(0,Math.sin(rt*2.2-A*.8))*.04;H?(v.position.set($n(_e,0,P),$n(ge,b(.5),P),P*7),v.rotation.set(0,P*Math.PI*2,0),v.scale.setScalar(Zn*(1+P*.6))):(v.position.set(_e+(1-U)*1.5+P*Math.sign(_e||.5)*7,ge-(1-U)*8+Math.sin(rt*1.2+A*1.6)*.03,se.enc*.7-P*2),v.rotation.set(Math.sin(rt*.9+A)*.04-se.enc*.1,(1-U)*2.2-_e/ue*.16+Math.sin(rt*.8+A*2)*.06,P*Math.sign(_e||1)*-.6),v.scale.setScalar(Zn*(1+Ae+se.enc*.07))),se.ico.rotation.y=Math.sin(rt*1.1+A)*.4+se.enc*.5,se.ico.position.z=.42+se.enc*.2,N.hidden||T(N.children[A],nt.set(v.position.x,ge,0),Q*Zn,Le*Zn)}),W.visible=o.f>.001&&o.fs<.999,W.visible){let v=M(1.35,Math.min(1.15,ue*2/4.9)),A=o.avance*26,U=1-i3(o.avance,.8,1);W.scale.setScalar(v),W.position.set(0,b(M(.8,.72)),0),W.rotation.set(.13,M(-.24,-.3)+lt*.12,0),st(rt,A,o.f,o.fs,M(2,0),U)}_t.visible=o.g>.001&&o.gs<.999;let B=M(-ue*.45,0),ie=b(Ce?.42:.5);if(_t.visible){let v=Math.min(M(ue*.95,ue*1.75)/4.2,1.25);_t.scale.setScalar(v*$n(.6,1,o.g)),_t.position.set(B-(1-o.g)*6-o.gs*12,ie+Math.sin(rt*1.3)*.06,0),_t.rotation.set(0,(1-o.g)*-1.2+.12+lt*.25,-.03),qe.material.color.set(yn[me.sabor].c),qe.material.opacity=.55}if(Te.forEach((v,A)=>{let U=o.rec[A];if(v.visible=U>.001&&o.gs<.999,!v.visible)return;let P=Math.min(M(.78,.62),M(ue*.92,ue*1.62)/Te[0].userData.w),H=M(b(.4+A*.155),b(.61+A*.105));v.scale.setScalar(P*$n(.4,1,U)),v.position.set(M(ue*.46,0)+[-.12,.12,-.05][A]+o.gs*10,H+Math.sin(rt*1.5+A*1.4)*.04-(1-U)*1.2,1.2),v.rotation.y=M(-.14,0),v.material.opacity=wo(U*1.5,0,1)}),tt.visible=o.h>.001&&o.hs<.999,tt.visible&&(tt.scale.setScalar(Math.min(ht.h/4.8,1.3)*M(1.08,1.2)),tt.position.set(ht.x,$n(-9,ht.y,o.h)+Math.sin(rt*1.3)*.05+o.hs*11,0),tt.rotation.set($n(-.7,-.03,o.h),$n(-1.1,M(-.24,.1),o.h)+lt*.25+Math.sin(rt*.7)*.04,0),Ne(o.llena,o.toca,o.chat)),Ue.visible=o.i>.001,Ue.visible){let v=M(.52,.62),A=M(1.25,.95),U=Math.min(1,ue*2*.86/(z*A));if(Ue.scale.setScalar(U*$n(1.5,1,o.i)),Ue.position.set(0,b(M(.36,.4)),0),Ue.rotation.set((1-o.i)*-.25,(1-o.i)*-.9+lt*.3+Math.sin(rt*.7)*.06,0),re.scale.setScalar(v),ee.scale.setScalar(A),Ce)re.position.set(0,.95,0),ee.position.set(-z*A/2,-1.2-(1-o.letras)*1.6,0);else{let P=4.5*v+.5+z*A;re.position.set(-P/2+2.25*v,0,0),ee.position.set(-P/2+4.5*v+.5,-(1-o.letras)*1.6,0)}Ie.forEach((P,H)=>P.geometry.setDrawRange(0,Math.floor(P.userData.n*wo(o.trazo*1.5-H*.1,0,1)/48)*48))}}let Wt=De=>De.getWorldPosition(new G),dn=await zu(s,e,l,{duracion:x1,voz:"red-voz",frases:s3,guion:a3.map(([De,rt])=>[De,rt===null?()=>r3+me.negocio:rt]),eleccion:me,vestir:Fe,dibujar:dt,subtitulo:De=>{let rt=o3.find(([lt,Lt])=>De>=lt&&De<Lt);return rt&&(rt[2]||n[me.negocio].frase)},preguntas:{negocio:{...ku.negocio,g:N,auto:De=>(De>>1)%n.length,brota:De=>({x:Wt(ot[De]).x,y:Wt(ot[De]).y,colores:[pa,Xn,it[De]]})},sabor:{...ku.sabor,g:F,auto:De=>(De>>1)%4,brota:De=>{let{x:rt,y:lt}=Wt(q[1].l[De].o);return{x:rt,y:lt+1,colores:yn[De].p}}}}});return dn}var{lerp:hi,clamp:Ao,smoothstep:y1}=ys,M1=50,b1=[6.05,17.75,37.55],S1=[[.1,2.37],[2.77,2.88],[5.95,.85],[7.1,1.49],[8.89,.59],[9.79,4.03],[14.12,1.65],[16.06,3.18],[19.55,1.13],[20.97,2.18],[23.45,.9],[24.65,2.61],[27.56,.64],[28.5,1.46],[30.25,.76],[31.31,3.35],[34.96,1.28],[36.54,2.36],[39.2,1.22],[40.72,2.35],[43.37,.64],[44.32,2.36],[46.98,1.12],[48.4,2.79]],l3=[[[0,"Hola, quiero hacer un pedido"],[.68,"\xBFC\xF3mo hago?"]],[[0,"\xA1Es muy f\xE1cil! Son solo 3 pasos"]],[[0,"\xBFCu\xE1l es el primero?"]],[[0,"Elige tu sabor favorito"]],[[0,"\xA1Este!"]],[[0,"\xBFCu\xE1ntas quieres?"],[.3,"Por unidad, por caja o en pack distribuidor"]],[[0,"Listo, ya est\xE1 en mi carrito"]],[[0,"Ahora escr\xEDbenos por WhatsApp"],[.52,"y dinos a d\xF3nde lo enviamos"]],[[0,"\xBFY si estoy cerca?"]],[[0,"La entrega es local, hasta tu puerta"]],[[0,"\xBFY a provincias?"]],[[0,"Te lo enviamos por agencia"],[.55,"con tu clave de recojo"]],[[0,"\xBFC\xF3mo pago?"]],[[0,"Elige c\xF3mo quieres pagar"]],[[0,"\xA1Perfecto!"]],[[0,"Pagas, nos env\xEDas la captura"],[.56,"y confirmamos tu pedido"]],[[0,"\xBFPuedo pagar al recibir?"]],[[0,"Claro, pagas cuando lo recibes en tu puerta"]],[[0,"\xBFMe dan comprobante?"]],[[0,"S\xED, boleta o factura electr\xF3nica"]],[[0,"\xA1Genial!"]],[[0,"Preparamos tu pedido y sale en camino"]],[[0,"\xA1Ya lleg\xF3 mi pedido!"]],[[0,"Ahora te toca a ti"],[.4,"Haz tu pedido por WhatsApp"]]],ma={sabor:{abre:7.2,t:9},cantidad:{abre:11.3,t:14.4},destino:{abre:20.4,t:21.5},pago:{abre:27.2,t:28.6}},ga=[{n:"Por unidad",d:"Las latas que quieras",chat:"unas latas"},{n:"Por caja",d:"24 latas",chat:"1 caja"},{n:"Pack distribuidor",d:"4 cajas para tu negocio",chat:"1 pack distribuidor"}],_a=[{n:"El Tambo",d:"Hasta tu puerta",chat:"Estoy en El Tambo",r:"Entrega local, hasta tu puerta"},{n:"Huancayo",d:"Hasta tu puerta",chat:"Estoy en Huancayo",r:"Entrega local, hasta tu puerta"},{n:"Provincia",d:"Por agencia",chat:"Estoy en provincia",r:"Va por Shalom o Marvisur, con tu clave de recojo"}],Zl=[{n:"Yape",d:"Al instante"},{n:"Plin",d:"Al instante"},{n:"Transferencia",d:"BCP o Interbank"},{n:"Contra entrega",d:"Solo en El Tambo"}],Ro=3,Cp=0,Hu=2;async function E1(s,e={}){let t=e.base||"assets/",n=B=>To(`${t}img/${B}`),[i,r,a]=await Promise.all([Promise.all(yn.map(B=>n(`lata-${B.id}.webp`))),Promise.all(yn.map(B=>n(`caja-${B.id}.png`))),Promise.all([n("logo-yape.webp"),n("logo-plin.webp")]),Fu()]),o=wn(Dt("a1","Tu pedido"),Dt("a2","en 3 pasos","cine-oro"))+wn(Dt("b0","Paso 1","cine-fina"),Dt("b1","Elige tu sabor","cine-oro"))+wn(Dt("c0","Paso 1","cine-fina"),Dt("c1","\xBFCu\xE1ntas quieres?","cine-oro"))+wn(Dt("d1","En tu carrito","cine-oro"))+wn(Dt("e0","Paso 2","cine-fina"),Dt("e1","\xBFC\xF3mo pagas?","cine-oro"))+wn(Dt("f1","","cine-oro"))+wn(Dt("g1","Boleta o factura","cine-oro"),Dt("g2","Llega con tu pedido","cine-fina"))+wn(Dt("h0","Paso 3","cine-fina"),Dt("h1","Lo preparamos","cine-oro"))+wn(Dt("i1","Sale en camino"),Dt("i2","","cine-oro"))+wn(Dt("j1","","cine-oro"))+wn(Dt("k1","Haz tu pedido","cine-oro"),Dt("k2","Te respondemos por WhatsApp","cine-fina")),l={fondo:0,destello:0,a:0,as:0,nums:0,b:0,bs:0,c:0,cs:0,d:0,cae:0,ds:0,chat:0,m:[0,0,0,0],op:0,mapa:0,chs:0,e:0,es:0,pil:[0,0,0],fs:0,g:0,papel:0,gs:0,h:0,mete:0,tapa:0,hs:0,i:0,km:0,is:0,j:0,llega:0,abre:0,js:0,k:0},c=Ou(s,e,{textos:o,clase:"red-compra",S:l}),{escena:h,$:d,M:u,met:f,plano:m,brillo:g,texDe:p,grupoEn:x,grupo:y,V:b,en:M,alza:w,poner:T,a:_,texto:S,flash:I,tl:R,explotar:k}=c,C=i.map(B=>B&&p(B)),D=r.map(B=>B&&p(B)),N={sabor:0,cantidad:1,destino:0,pago:0},F=y("Elige tu sabor",yn.map(B=>B.n),B=>$i.responder("sabor",B,!0)),V=y("\xBFCu\xE1ntas quieres?",ga.map(B=>`${B.n}: ${B.d}`),B=>$i.responder("cantidad",B,!0)),O=y("\xBFA d\xF3nde lo enviamos?",_a.map(B=>`${B.n}: ${B.d}`),B=>$i.responder("destino",B,!0)),X=y("\xBFC\xF3mo pagas?",Zl.map(B=>`${B.n}: ${B.d}`),B=>$i.responder("pago",B,!0));c.sobre(F,"s"),c.sobre(V,"c"),c.sobre(O,"d"),c.sobre(X,"p");let Y=(B,ie,v,A,U=.15)=>{let P=document.createElement("canvas");P.width=v,P.height=Math.round(v*ie/B);let H=P.getContext("2d"),se=new es(P);se.colorSpace=hn,se.anisotropy=8;let _e=new je(ur(B,ie,U),m(se));return _e.pinta=(...ge)=>{H.clearRect(0,0,P.width,P.height),A(H,P.width,P.height,...ge),se.needsUpdate=!0},_e.tex=se,_e},J=(B,ie,v,A)=>{let U=x(),P=Y(B,ie,v,A,.17);P.position.z=.09;let H=new je(Fr(B+.07,ie+.07,.19,.06,.02),u.oro);return U.add(H,P),U.pinta=P.pinta,U.frente=P,U.enc=0,U},pe=(B,ie,v,A,U,P,H,se)=>{B.fillStyle=ls,B.fillRect(0,0,ie,v);let _e=(U+P)/2,ge=(H+se)/2,Ae=B.createRadialGradient(_e,ge,8,_e,ge,(P-U)*.75);Ae.addColorStop(0,"#fff"),Ae.addColorStop(.4,A),Ae.addColorStop(1,A),B.fillStyle=Ae,Yn(B,U,H,P-U,se-H,38),B.fill()},fe=(B,ie,v)=>{let A=[""];return ie.split(" ").forEach(U=>{let P=A[A.length-1],H=P?P+" "+U:U;B.measureText(H).width>v&&P?A.push(U):A[A.length-1]=H}),A},ke=(B,ie,v,A,U,P)=>{B.fillStyle=U,B.beginPath(),B.arc(ie,v,A,0,7),B.fill(),B.strokeStyle=P,B.lineWidth=A*.28,B.lineCap=B.lineJoin="round",B.beginPath(),B.moveTo(ie-A*.42,v+A*.04),B.lineTo(ie-A*.1,v+A*.36),B.lineTo(ie+A*.46,v-A*.32),B.stroke()},Z=x(),te=(B,ie)=>{let v=i[B]?ie*i[B].width/i[B].height:ie*.38,A=new je(new sn(v,ie),m(C[B],{alphaTest:.02,side:Ti}));return A.renderOrder=3,A},xe=[0,1,2,3].map(B=>{let ie=new zt,v=g(yn[B].c);return v.scale.set(2.6,3.6,1),v.position.z=-.3,v.material.opacity=.42,ie.add(v,te(B,2.5)),Z.add(ie),ie}),He=["Elige","Escr\xEDbenos","Recibe"].map((B,ie)=>{let v=Y(1.32,1.5,420,(A,U,P)=>{A.fillStyle=ls,A.fillRect(0,0,U,P),A.fillStyle=Yi(A,U,P),A.beginPath(),A.arc(U/2,P*.38,112,0,7),A.fill(),Tt(A,800,140,"#1A1A1A","center"),A.fillText(ie+1,U/2,P*.39),Tt(A,800,66,"#1A1A1A","center"),A.fillText(B,U/2,P*.82,U-34)});return v.pinta(),h.add(v),v.visible=!1,v}),Me=yn.map((B,ie)=>{let v=x(),A=g(B.c),U=new je(new pi(.62,.66,.12,48),u.oro),P=te(ie,2),H=Y(1.9,.36,620,(se,_e,ge)=>{Tt(se,700,66,ls,"center"),se.fillText(B.n,_e/2,ge/2,_e-10)},.05);return H.pinta(),H.position.set(0,-.3,.4),A.scale.set(2.6,3.2,1),A.position.set(0,1,-.3),v.add(A,U,P,H),{g:v,l:A,m:P,b:U,n:H,enc:0}}),Ve=4,xt=1.5,Xe=ga.map((B,ie)=>J(Ve,xt,880,(v,A,U)=>{let P=yn[N.sabor],H=r[N.sabor],se=i[N.sabor];pe(v,A,U,P.c,22,380,22,U-22),ie===0&&se&&[-1,0,1].forEach(ge=>{v.save(),v.translate(201+ge*82,U/2+Math.abs(ge)*8),v.rotate(ge*.1),hr(v,se,-60,-128,120,256),v.restore()}),ie===1&&H&&hr(v,H,34,30,334,U-60),ie===2&&H&&[[96,176],[212,176],[96,92],[212,92]].forEach(([ge,Ae])=>hr(v,H,ge-60,Ae-20,206,150)),Tt(v,800,ie===2?54:64,"#1A1A1A");let _e=fe(v,B.n,440);_e.forEach((ge,Ae)=>v.fillText(ge,414,U*.42+(Ae-(_e.length-1)/2)*58)),Tt(v,600,37,"#5a4a22"),v.fillText(B.d,414,U*(_e.length>1?.78:.68),446)})),oe=()=>{let B=new zt,ie=[-1,0,1].map(A=>{let U=te(0,1.35);return U.position.set(A*.5,.7,A===0?.1:0),U.rotation.z=-A*.07,B.add(U),U}),v=[[0,0,0],[-.42,0,.06],[.42,0,.12],[-.42,.5,.18],[.42,.5,.24]].map(([A,U,P],H)=>{let se=H?1.05:1.9,_e=new je(new sn(se,se*.404),m(D[0],{alphaTest:.02}));return _e.position.set(A,se*.202+U,P),_e.renderOrder=3,B.add(_e),_e});return B.viste=()=>{let{sabor:A,cantidad:U}=N;ie.forEach(P=>{P.visible=U===0,P.material.map=C[A]}),v.forEach((P,H)=>{P.visible=U===1?H===0:U===2&&H>0,P.material.map=D[A]})},B},j=x(),q=oe(),ne=Li([...$l.carrito({...u,crema:u.goma}).filter((B,ie,v)=>ie!==v.length-6&&ie!==v.length-5),...[-.13,.13].flatMap(B=>[[u.oro,Xs([[-.21,.28,B],[-.16,.17,B],[.3,.17,B]],.018)],...[-.14,.24].map(ie=>[u.oro,Xs([[ie,.18,B],[ie,.09,B]],.014)])])]),ae=g();ne.scale.setScalar(4.1),ae.scale.set(6,5,1),ae.position.set(0,1.5,-1),ae.material.opacity=.4,q.scale.setScalar(1.12),j.add(ae,q,ne);let Te=Y(2.9,.66,760,(B,ie,v)=>{Yn(B,3,3,ie-6,v-6,v/2-3),B.fillStyle=Yi(B,ie,v),B.fill(),ke(B,88,v/2,40,"#1A1A1A",Xn),Tt(B,800,58,"#1A1A1A"),B.fillText(ga[N.cantidad].n,156,v/2+3,ie-190)},.33);h.add(Te),Te.visible=!1;let Q=x(),Le=Y(4.8,1.5,1e3,(B,ie,v)=>{B.fillStyle="#0F5C50",B.fillRect(0,0,ie,v),B.fillStyle="#0A0A0A",Yn(B,70,150,118,118,28),B.fill(),B.strokeStyle=pa,B.lineWidth=4,B.stroke(),Ms(B,129,209,.2,Xn),Tt(B,800,56,"#fff"),B.fillText("FYP CORP",216,188),Tt(B,500,38,"#BFE3DA"),B.fillText("en l\xEDnea",216,242)},.001);Le.pinta(),Le.position.z=.5;let ze=new je(new sn(6,12),new bn({color:"#17140d",toneMapped:!1,transparent:!0}));ze.position.z=-.6,Q.add(ze,Le);let We=B=>{let ie=Y(3.7,1.7,860,(v,A,U,P)=>{Tt(v,600,50,"#1A1A1A");let H=fe(v,P,A-90),se=Math.max(...H.map(Ae=>v.measureText(Ae).width))+76,_e=H.length*62+44,ge=B?A-se-4:4;ie.alto=_e/A*3.7,Yn(v,ge,4,se,_e,34),v.fillStyle=B?"#DCF5C8":ls,v.fill(),v.fillStyle="#1A1A1A",H.forEach((Ae,Ye)=>v.fillText(Ae,ge+38,58+Ye*62))},.001);return Q.add(ie),ie},it=[We(!0),We(!1),We(!0),We(!1)],ot=new zt;[0,1,2].forEach(B=>{let ie=new je(new Ei(.085,16,12),u.oro);ie.position.x=B*.28,ot.add(ie)}),Q.add(ot);let W=4.1,bt=2.5,st=[[.14,.7],[.3,.3],[.52,.82],[.66,.24],[.86,.42]],_t=new Ds(st.map(([B,ie])=>new G((B-.5)*W,(.5-ie)*bt,.16))),we=J(W,bt,900,(B,ie,v)=>{B.fillStyle="#F3EAD2",B.fillRect(0,0,ie,v),B.strokeStyle="#fff",B.lineWidth=20,[[0,.2,1,.12],[0,.62,1,.5],[0,.95,1,.86],[.22,0,.16,1],[.46,0,.42,1],[.74,0,.78,1]].forEach(([_e,ge,Ae,Ye])=>{B.beginPath(),B.moveTo(_e*ie,ge*v),B.lineTo(Ae*ie,Ye*v),B.stroke()}),B.strokeStyle="#B48A28",B.lineWidth=13,B.lineCap="round",B.setLineDash([2,26]),B.beginPath(),_t.getPoints(80).forEach((_e,ge)=>B[ge?"lineTo":"moveTo"]((_e.x/W+.5)*ie,(.5-_e.y/bt)*v)),B.stroke(),B.setLineDash([]);let[A,U]=[.14*ie,.7*v],[P,H]=[.86*ie,.42*v];B.fillStyle="#0A0A0A",Yn(B,A-62,U-58,124,116,28),B.fill(),Ms(B,A,U,.22,Xn),B.fillStyle="#1A1A1A",B.beginPath(),B.arc(P,H-72,58,0,7),B.fill(),B.beginPath(),B.moveTo(P-48,H-42),B.lineTo(P+48,H-42),B.lineTo(P,H+14),B.fill(),B.fillStyle=Xn,B.beginPath(),B.arc(P,H-72,24,0,7),B.fill();let se=N.destino===Hu?"Tu agencia":"Tu casa";Tt(B,800,44,"#1A1A1A","center"),B.fillText("FYP CORP",A+26,U+98),B.fillText(se,P-14,H+62)}),qt=new je(new Ei(.13,24,16),u.oro);we.add(qt);let qe=_a.map((B,ie)=>{let v=J(3.7,.8,860,(A,U,P)=>{A.fillStyle=Yi(A,U,P),A.fillRect(0,0,U,P),A.fillStyle="#1A1A1A",A.beginPath(),A.arc(92,P*.43,38,0,7),A.fill(),A.beginPath(),A.moveTo(60,P*.56),A.lineTo(124,P*.56),A.lineTo(92,P*.84),A.fill(),A.fillStyle=Xn,A.beginPath(),A.arc(92,P*.43,15,0,7),A.fill(),Tt(A,800,60,"#1A1A1A"),A.fillText(B.n,166,P/2+3),Tt(A,700,38,"#3b2d08","right"),A.fillText(B.d,U-40,P/2+4)});return v.pinta(),v}),tt=1.94,L=2.05,E=(B,ie,v)=>{B.fillStyle="#1A1A1A",B.beginPath(),B.moveTo(ie-100,v-30),B.lineTo(ie,v-92),B.lineTo(ie+100,v-30),B.fill(),[-72,-24,24,72].forEach(A=>B.fillRect(ie+A-11,v-16,22,78)),B.fillRect(ie-100,v+72,200,20)},K=(B,ie,v)=>{B.fillStyle="#1A1A1A",Yn(B,ie-118,v-66,236,132,20),B.fill(),B.strokeStyle=Xn,B.lineWidth=7,Yn(B,ie-100,v-48,200,96,10),B.stroke(),B.beginPath(),B.arc(ie,v,28,0,7),B.stroke()},ve=["#D9B8E6","#A9E3EC","#F0D58A","#BFE0A8"],he=Zl.map((B,ie)=>J(tt,L,560,(A,U,P,H)=>{pe(A,U,P,H?"#cfc8b6":ve[ie],24,U-24,24,P*.66);let se=a[ie];H?(Tt(A,800,54,"#4a4231","center"),A.fillText("Solo en",U/2,P*.3),A.fillText("El Tambo",U/2,P*.41)):se?(A.save(),Yn(A,U/2-98,P*.35-98,196,196,44),A.clip(),A.drawImage(se,U/2-98,P*.35-98,196,196),A.restore()):(ie===2?E:K)(A,U/2,P*.35),Tt(A,800,62,"#1A1A1A","center"),A.fillText(B.n,U/2,P*.765,U-40),Tt(A,600,38,"#5a4a22","center"),A.fillText(H?"No disponible":B.d,U/2,P*.89,U-40),H&&(A.fillStyle="rgba(10,10,10,.42)",A.fillRect(0,0,U,P))})),Ne=[0,1,2].map(B=>{let ie=Y(4,.74,960,(v,A,U,P)=>{Yn(v,3,3,A-6,U-6,U/2-3),v.fillStyle=Yi(v,A,U),v.fill(),B===2?ke(v,92,U/2,48,"#1A1A1A",Xn):(v.fillStyle="#1A1A1A",v.beginPath(),v.arc(92,U/2,48,0,7),v.fill(),Tt(v,800,58,Xn,"center"),v.fillText(B+1,92,U/2+3)),Tt(v,800,58,"#1A1A1A"),v.fillText(P,170,U/2+3,A-215)},.37);return h.add(ie),ie.visible=!1,ie}),Ue=()=>[["Sabor",yn[N.sabor].n],["Cantidad",ga[N.cantidad].n],["Destino",_a[N.destino].n],["Pago",Zl[N.pago].n]],le=B=>(ie,v,A)=>{ie.fillStyle=ls,ie.fillRect(0,0,v,A),Ms(ie,130,128,.27,"#9C7A23"),Tt(ie,800,66,"#1A1A1A"),ie.fillText("FYP CORP",214,106),Tt(ie,600,40,"#6d5a26"),ie.fillText(B,214,166,v-260),Ue().forEach(([U,P],H)=>{let se=292+H*128;ie.strokeStyle="rgba(156,122,35,.45)",ie.lineWidth=3,ie.setLineDash([12,10]),ie.beginPath(),ie.moveTo(56,se-62),ie.lineTo(v-56,se-62),ie.stroke(),ie.setLineDash([]),Tt(ie,600,42,"#6d5a26"),ie.fillText(U,60,se),Tt(ie,800,50,"#1A1A1A","right"),ie.fillText(P,v-60,se,v-330)})},re=x(),Ie=Y(3.3,3.3,800,le("Boleta o factura electr\xF3nica"),.02),Ze=Li([[u.oro,ut(4,.5,.7,0,0,.1,.16)],[u.oscuro,ut(3.5,.08,.5,0,.24,.12,.03)]]),z=Ie.geometry.attributes.position.array.slice();re.add(Ie,Ze);let ee=J(3.7,3.4,850,le("As\xED queda tu pedido")),me=te(0,2.1),Se=g();h.add(me,Se),me.renderOrder=6,me.material.depthTest=!1;let Fe=f("#C2925A",.05,.75),Ce=x(),Ke=oe(),ue=2.5,nt=1.5,Ge=1.7;Ce.add(Li([[Fe,ut(ue,nt,.06,0,nt/2,Ge/2,.02)],[Fe,ut(ue,nt,.06,0,nt/2,-Ge/2,.02)],[Fe,ut(.06,nt,Ge,-ue/2,nt/2,0,.02)],[Fe,ut(.06,nt,Ge,ue/2,nt/2,0,.02)],[Fe,ut(ue,.06,Ge,0,.03,0,.02)]]),Ke);let Pe=[1,-1].map(B=>{let ie=new zt;return ie.position.set(0,nt,B*Ge/2),ie.add(new je(ut(ue,.05,Ge/2,0,0,-B*Ge/4,.02),Fe)),Ce.add(ie),ie}),dt=new je(ut(ue+.03,.03,.26,0,nt+.04,0,.01),u.oro);Ce.add(dt);let Wt=Y(1.5,1,480,(B,ie,v)=>{B.fillStyle="#0d0a05",B.fillRect(0,0,ie,v),Ms(B,ie/2,118,.36,Xn),Tt(B,800,66,Xn,"center"),B.fillText("FYP CORP",ie/2,262)},.08);Wt.pinta(),Wt.position.set(0,nt/2,Ge/2+.045),Ce.add(Wt);let{viaje:dn,rotularCamion:De,avanzarViaje:rt}=Bu(c,i),lt=x();lt.add(Li([[u.oscuro,ut(4.1,3.6,.4,0,1.8,-.3,.05)],[u.oro,ut(4.4,.14,.8,0,3.66,-.2,.04)],[u.oro,ut(1.62,2.52,.12,-.85,1.26,-.06,.04)],[u.oro,ut(1.5,1.34,.1,1,1.75,-.07,.04)],[u.oro,ut(4.8,.12,2.2,0,-.06,.5,.03)]]));let Lt=new je(new sn(1.34,1.18),new bn({color:"#FFDf9a",toneMapped:!1}));Lt.position.set(1,1.75,0),lt.add(Lt,new je(ut(.05,1.18,.04,1,1.75,.02,.01),u.oro),new je(ut(1.34,.05,.04,1,1.75,.02,.01),u.oro));let jt=new je(new sn(1.42,2.34),Lt.material);jt.position.set(-.85,1.2,.01);let ht=Li([[u.crema,ut(1.42,2.34,.08,.71,1.17,.04,.03)],[u.oro,ut(.09,.34,.12,1.24,1.17,.1,.03)]]);ht.position.set(-1.56,.03,.02),lt.add(jt,ht);let ct=Y(2.7,.6,760,(B,ie,v,A)=>{B.fillStyle="#0d0a05",B.fillRect(0,0,ie,v),Tt(B,800,84,Yi(B,ie,v),"center"),B.fillText(A,ie/2,v/2+4,ie-50)},.08);ct.position.set(0,3.1,.02),lt.add(ct);let vt=g();vt.scale.set(7,6,1),vt.position.set(0,1.8,-.9),vt.material.opacity=.45,lt.add(vt);function be(B){let{sabor:ie,cantidad:v,destino:A}=N;A!==Cp&&N.pago===Ro&&(N.pago=0);let U=N.pago,P=U===Ro,H=A===Hu;B!=="destino"&&B!=="pago"&&Xe.forEach(se=>se.pinta()),he.forEach((se,_e)=>se.pinta(_e===Ro&&A!==Cp)),X.children[Ro].disabled=A!==Cp,q.viste(),Ke.viste(),Te.pinta(),De(ie),Ie.pinta(),ee.pinta(),me.material.map=C[ie],Se.material.color.set(yn[ie].c),it[0].pinta(`Hola FYP CORP, quiero ${ga[v].chat} de ${yn[ie].n}`),it[1].pinta("\xA1Hola! \xBFA d\xF3nde lo enviamos?"),it[2].pinta(_a[A].chat),it[3].pinta(_a[A].r),(P?["Recibes tu pedido","Pagas en tu puerta","Efectivo, Yape o Plin"]:["Pagas","Env\xEDas la captura","Confirmamos tu pedido"]).forEach((se,_e)=>Ne[_e].pinta(se)),we.pinta(),ct.pinta(H?"TU AGENCIA":"TU CASA"),d('[data-l="f1"]').textContent=P?"Pagas al recibir":"Pago seguro",d('[data-l="i2"]').textContent=H?"hacia tu agencia":"hasta tu puerta",d('[data-l="j1"]').textContent=H?"Listo para recoger":"\xA1Pedido entregado!"}let $t=(B,ie,v,A=.6,U="back.out(1.5)")=>R.to(B,{[ie]:1,duration:A,ease:U},v);_({fondo:1},.1,1.2),_({a:1},.1,1.5,"expo.out"),S("a1",.4,5.75),S("a2",1,5.8),_({nums:1},3.1,1.5,"none"),_({as:1},5.6,.55,"power3.in"),I(6.1,.7),_({b:1},6.05,1.2,"expo.out"),S("b0",6.2,9.4),S("b1",6.35,9.45),_({bs:1},9.1,.8,"power3.inOut"),I(9.95,.6),_({c:1},9.9,1.2,"expo.out"),S("c0",10.05,14.7),S("c1",10.2,14.75),_({cs:1},14.5,.8,"power3.inOut"),_({d:1},15,.9,"expo.out"),_({cae:1},15.5,.75,"bounce.out"),S("d1",15.3,17.4),_({ds:1},17.2,.55,"power3.in"),I(17.78,.5),_({chat:1},17.75,.7,"expo.out"),$t(l.m,0,18.3,.45),$t(l.m,1,19.9,.45),_({op:1},20.15,.8,"expo.out"),_({op:2},21.55,.35,"power3.in"),$t(l.m,2,21.8,.45),$t(l.m,3,23.15,.45),_({mapa:1},23.5,.7,"back.out(1.3)"),_({chs:1},25.6,.45,"power3.in"),I(26,.5),_({e:1},25.95,1.1,"expo.out"),S("e0",26.05,28.85),S("e1",26.2,28.9),_({es:1},28.65,.8,"power3.inOut"),S("f1",29.3,33.1),[29.8,30.9,32].forEach((B,ie)=>$t(l.pil,ie,B)),_({fs:1},33.05,.45,"power3.in"),_({g:1},33.4,.9,"expo.out"),S("g1",33.6,37.2),S("g2",35.1,37.15),_({papel:1},34.1,1.7,"steps(14)"),_({gs:1},37.05,.45,"power3.in"),I(37.52,.5),_({h:1},37.5,.8,"expo.out"),S("h0",37.6,39.7),S("h1",37.75,39.75),_({mete:1},37.95,.7,"power2.in"),_({tapa:1},38.7,.55,"power2.inOut"),_({hs:1},39.6,.45,"power3.in"),_({i:1},39.95,1,"expo.out"),_({km:1},39.95,2.5,"none"),S("i1",40,42),S("i2",40.6,42.05),_({is:1},41.95,.45,"power3.in"),I(42.35,.7),_({j:1},42.3,.9,"expo.out"),_({llega:1},42.55,.7,"bounce.out"),_({abre:1},43,.9,"power2.inOut"),S("j1",42.6,45),_({js:1},44.85,.5,"power3.in"),_({k:1},45.2,1.1,"expo.out"),S("k1",45.4),S("k2",46.9),R.to({},{duration:.01},M1);let at=new G,Jt=B=>B.getWorldPosition(new G),Ln=!1;function ni(B){let{X:ie,vivo:v,mx:A}=b,U=c.encima(),P=ie/2.3;Z.visible=l.a>.001&&l.as<.999,Z.visible&&(Z.position.set(0,M(.45),0),Z.scale.setScalar(P*hi(.6,1,l.a)*(1+l.as*1.2)),xe.forEach((ce,Oe)=>{let Re=v*.55+(1-l.a)*5+Oe*Math.PI/2,Je=Math.cos(Re);ce.position.set(Math.sin(Re)*1.25,Math.sin(v*1.3+Oe)*.06,Je*1.3),ce.children[1].material.color.setScalar(.55+.45*y1(Je,-1,.6)),ce.children[1].renderOrder=3+Math.round(Je*2),ce.rotation.z=Math.sin(v+Oe)*.04})),He.forEach((ce,Oe)=>{let Re=w(l.nums*2.2-Oe*.6);ce.visible=Re>.001&&l.as<.999,ce.visible&&(ce.scale.setScalar(P*hi(.3,1,Re)),ce.position.set((Oe-1)*1.42*P,M(.76)-(1-Re)*2+Math.sin(v*1.6+Oe)*.03-l.as*5,0),ce.rotation.y=(1-Re)*2.4+Math.sin(v+Oe)*.08,ce.material.opacity=Ao(Re*2,0,1))}),Me.forEach((ce,Oe)=>{let Re=w(l.b*1.5-Oe*.14),Je=l.bs,Mt=B>ma.sabor.t&&N.sabor===Oe,ft=(Oe%2?.53:-.53)*ie,yt=M(Oe<2?.5:.82);ce.g.visible=l.b>.001&&Je<.999,ce.g.visible&&(ce.enc=hi(ce.enc,U==="s"+Oe?1:0,.18),ce.g.scale.setScalar(P*(Mt?1+Je*.35:1)),ce.g.position.set(Mt?hi(ft,0,Je):ft*(1+Je*2),Mt?hi(yt,M(.62),Je):yt-(1-Re)*7-Je*2,Mt?Je*2.5:ce.enc*.4),ce.m.position.y=1.1+Math.sin(v*2+Oe*1.2)*.05+ce.enc*.12,ce.m.rotation.set(0,Mt?Je*Math.PI*2:(1-Re)*2,Math.sin(v*1.5+Oe)*.025),ce.l.material.opacity=Re*(.32+ce.enc*.35+Math.max(0,Math.sin(v*2.4-Oe*.9))*.2),ce.n.material.opacity=Ao(Re*2-1,0,1)*(1-Je),F.hidden||T(F.children[Oe],at.set(ft,yt+.75*P,0),2*P,2.75*P))});let H=(ce,Oe,Re,Je,Mt,ft,yt,Mn,et,zn,Ot,ui,on=1)=>{let Zi=w(yt*1.5-Oe*.14);if(ce.visible=yt>.001&&ft<.999,!ce.visible)return;ce.enc=hi(ce.enc,U===Re+Oe?1:0,.18);let Mi=Math.max(0,Math.sin(v*2.2-Oe*.9))*.025;Mn?(ce.position.set(hi(Je,0,ft),hi(Mt,M(.5),ft),ft*2+Math.sin(ft*Math.PI)),ce.rotation.set(0,et*ft*Math.PI*2,0),ce.scale.setScalar(P*on*(1+ft*.2))):(ce.position.set(Je+(1-Zi)*(Oe%2?6:-6)+ft*(Oe%2?7:-7),Mt+Math.sin(v*1.2+Oe*1.6)*.025,ce.enc*.5-ft),ce.rotation.set(0,(1-Zi)*1.6+Math.sin(v*.8+Oe*2)*.05+A*.1,0),ce.scale.setScalar(P*on*(1+Mi+ce.enc*.04))),ui.hidden||T(ui.children[Oe],at.set(Je,Mt,0),zn*P,Ot*P)};if(Xe.forEach((ce,Oe)=>H(ce,Oe,"c",0,M(.36+Oe*.205),l.cs,l.c,B>ma.cantidad.t&&N.cantidad===Oe,1,Ve,xt,V)),j.visible=l.d>.001&&l.ds<.999,j.visible){j.position.set((1-l.d)*-7+l.ds*8,M(.76),0),j.scale.setScalar(P),j.rotation.y=.28+Math.sin(v*.9)*.05+A*.2;let ce=N.cantidad;q.visible=l.cae>.001,q.position.set(.2,1.35+(1-l.cae)*4.5,0),q.scale.setScalar(ce===1?1.15:1.25)}if(Te.visible=l.cae>.5&&l.ds<.999,Te.visible){let ce=w((l.cae-.5)*2);Te.scale.setScalar(P*hi(.5,1,ce)),Te.position.set(l.ds*8,M(.31),1),Te.material.opacity=ce}Q.visible=l.chat>.001&&l.chs<.999;let se=0;if(Q.visible){let ce=1-l.chat,Oe=l.chs*9;Q.position.set(0,-Oe,0),Le.scale.setScalar(P),Le.position.set(0,b.U-.75*P+ce*2,.5),ze.material.opacity=l.chat*.85;let Re=b.U-1.75*P;it.forEach((Mt,ft)=>{let yt=l.m[ft],Mn=(Mt.alto+.2)*P;Mt.visible=yt>.001,Mt.scale.setScalar(P*hi(.7,1,yt)),Mt.position.set((ft%2?-1:1)*(ie-1.98*P)+(ft%2?-1:1)*(1-yt)*1.2,Re-.85*P,.2+ft*.01),Mt.material.opacity=Ao(yt*1.6,0,1),Re-=Mn}),se=Re;let Je=B>19&&B<19.9||B>22.6&&B<23.15;if(ot.visible=Je,Je){let Mt=b.U-1.75*P-it.slice(0,B<20?1:3).reduce((ft,yt)=>ft+(yt.alto+.2)*P,0);ot.position.set(-ie+.5*P,Mt-.3,.3),ot.children.forEach((ft,yt)=>{ft.position.y=Math.max(0,Math.sin(v*9-yt*.9))*.14})}}if(we.visible=l.mapa>.001&&l.chs<.999,we.visible){let ce=l.mapa,Oe=M(.875),Re=se-.1-Oe,Je=Math.min(P,Re/bt);we.scale.setScalar(Je*hi(.6,1,ce)),we.position.set(0,Math.max(M(.7),Oe+bt*Je/2)-(1-ce)*4-l.chs*9,.4),we.rotation.set(0,(1-ce)*.9+A*.15,0),qt.position.copy(_t.getPoint(y1(B,23.9,25.5)))}let _e=Ao(l.op,0,1),ge=Ao(l.op-1,0,1);if(qe.forEach((ce,Oe)=>{H(ce,Oe,"d",0,M(.53+Oe*.125),ge,_e,!1,0,3.7,.8,O)}),he.forEach((ce,Oe)=>{let Re=B>ma.pago.t&&N.pago===Oe,Je=(Oe%2?.5:-.5)*2.16*P,Mt=M(Oe<2?.41:.71);H(ce,Oe,"p",Je,Mt,l.es,l.e,Re,1,tt,L,X),Re&&l.fs<.999&&(ce.visible=!0,ce.position.set(hi(Je,0,l.es)+l.fs*8,hi(Mt,M(.39),l.es),Math.sin(l.es*Math.PI)*3),ce.rotation.y=l.es*Math.PI*2+(l.es>.99?Math.sin(v*1.2)*.12:0),ce.scale.setScalar(P*hi(1,1.12,l.es)))}),Ne.forEach((ce,Oe)=>{let Re=l.pil[Oe];ce.visible=Re>.001&&l.fs<.999,ce.visible&&(ce.scale.setScalar(P*hi(.4,1,Re)),ce.position.set(-l.fs*8,M(.605+Oe*.1)-(1-Re)*1.4,1),ce.material.opacity=Ao(Re*1.5,0,1))}),re.visible=l.g>.001&&l.gs<.999,re.visible){let ce=Math.max(l.papel,.001),Oe=Ie.geometry.attributes.position;for(let Re=0;Re<Oe.count;Re++)Oe.setXYZ(Re,z[Re*3],(z[Re*3+1]+1.65)*ce,0);Oe.needsUpdate=!0,Ie.tex.repeat.y=ce,Ie.tex.offset.y=1-ce,Ie.position.set(0,.22,.12),Ie.visible=l.papel>.01,re.position.set(l.gs*-8,M(.8)-(1-l.g)*5+(l.papel>0&&l.papel<1?Math.sin(v*60)*.012:0),0),re.scale.setScalar(P*1.12),re.rotation.set(-.04,Math.sin(v*.8)*.06+A*.15,0)}let Ae=l.h>.001&&l.hs<.999,Ye=l.j>.001&&l.js<.999;if(Ce.visible=Ae||Ye&&l.llega>.001,Ce.visible){let ce=Ae?l.tapa:1;Pe.forEach((Oe,Re)=>{Oe.rotation.x=(Re?1:-1)*-(1-ce)*2.1}),dt.visible=ce>.98,Ke.visible=Ae&&ce<.9,Ke.position.set(0,.15+(1-l.mete)*3.4,0),Ke.scale.setScalar(N.cantidad===1?.95:.85),Ae?(Ce.scale.setScalar(P*1.25),Ce.position.set(l.hs*8,M(.78)-(1-l.h)*5,0),Ce.rotation.set(.32,-.35+Math.sin(v*.9)*.06+A*.2+ce*.2,0)):(Ce.scale.setScalar(P*.62),Ce.position.set((.95+l.js*-9)*P,M(.8)+(1-l.llega)*4,1.6),Ce.rotation.set(.12,-.3,0))}if(dn.visible=l.i>.001&&l.is<.999,dn.visible&&(dn.scale.setScalar(P*.94),dn.position.set(0,M(.72),0),dn.rotation.set(.13,-.3+A*.12,0),rt(v,l.km*17,l.i,l.is,0,1)),lt.visible=Ye,Ye&&(ht.rotation.y=-l.abre*1.25,lt.scale.setScalar(P*.98*hi(1.4,1,l.j)),lt.position.set(-l.js*9,M(.8),0),lt.rotation.set(.05,.22+(1-l.j)*.5+Math.sin(v*.7)*.03+A*.15,0)),B>42.95&&B<44&&!Ln?(Ln=!0,k(.6,M(.68),2.2,yn[N.sabor].p,26,1.1)):(B<42||B>45)&&(Ln=!1),ee.visible=me.visible=Se.visible=l.k>.001,ee.visible){let ce=l.k;ee.scale.setScalar(P*.98),ee.position.set(0,M(.5)-(1-ce)*8,0),ee.rotation.set(0,(1-ce)*-1.4+Math.sin(v*.8)*.05+A*.2,0),me.scale.setScalar(P*.62),me.position.set(1.42*P,M(.5)+1.4*P-(1-ce)*8+Math.sin(v*1.7)*.05,1),me.rotation.z=-.14+Math.sin(v*1.3)*.04,Se.position.set(0,M(.485),-1),Se.scale.set(7,7,1),Se.material.opacity=ce*.5}}let Bn=[[.5,0],[3,1],[6.3,2],[7.25,3],[9.1,4],[10.2,5],[15.6,6],[18.1,7],[21.75,()=>N.destino===Hu?10:8],[23.1,()=>N.destino===Hu?11:9],[26.1,12],[26.95,13],[28.85,()=>N.pago===Ro?16:14],[30.2,()=>N.pago===Ro?17:15],[33.75,18],[35.1,19],[37.65,20],[38.55,21],[42.6,22],[45.4,23]].sort((B,ie)=>B[0]-ie[0]),Zn=B=>{let ie=Bn.findLastIndex(([H])=>B>=H);if(ie<0)return"";let v=Bn[ie][1],A=typeof v=="function"?v():v,U=S1[A][1],P=B-Bn[ie][0];return P>U+.25?"":l3[A].findLast(([H])=>P>=H*U)[1]},Jn=(B,ie)=>v=>{let{x:A,y:U}=Jt(B[v]);return{x:A,y:U,colores:ie||[pa,Xn,ls]}},$i=await zu(s,e,c,{duracion:M1,voz:"comprar-voz",frases:S1,guion:Bn,eleccion:N,vestir:be,dibujar:ni,subtitulo:Zn,preguntas:{sabor:{...ma.sabor,g:F,auto:B=>(B>>2)%4,brota:B=>{let{x:ie,y:v}=Jt(Me[B].g);return{x:ie,y:v+1,colores:yn[B].p}}},cantidad:{...ma.cantidad,g:V,auto:B=>((B>>2)+1)%3,brota:Jn(Xe)},destino:{...ma.destino,g:O,auto:B=>(B>>2)%3,brota:Jn(qe)},pago:{...ma.pago,g:X,auto:B=>(B>>2)%3,brota:Jn(he)}}});return $i}return P1(c3);})();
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
