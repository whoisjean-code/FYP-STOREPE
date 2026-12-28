var FypCine=(()=>{var zu=Object.defineProperty;var w1=Object.getOwnPropertyDescriptor;var A1=Object.getOwnPropertyNames;var R1=Object.prototype.hasOwnProperty;var C1=(s,e)=>{for(var t in e)zu(s,t,{get:e[t],enumerable:!0})},P1=(s,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of A1(e))!R1.call(s,i)&&i!==t&&zu(s,i,{get:()=>e[i],enumerable:!(n=w1(e,i))||n.enumerable});return s};var I1=s=>P1(zu({},"__esModule",{value:!0}),s);var l3={};C1(l3,{CANTIDADES:()=>la,DESTINOS:()=>ca,DURACION:()=>sa,PAGOS:()=>Hl,PASOS_COMPRA:()=>M1,SABORES:()=>Mn,montar:()=>f1,montarCompra:()=>S1,montarRed:()=>_1});var _m=0,Ed=1,xm=2;var cl=1,vm=2,Za=3,_r=0,ui=1,xi=2,Hr=0,Ja=1,Zi=2,Td=3,wd=4,ym=5;var Gr=100,Mm=101,Sm=102,bm=103,Em=104,Tm=200,wm=201,Am=202,Rm=203,Ad=204,Rd=205,Cm=206,Pm=207,Im=208,Lm=209,Dm=210,Nm=211,Fm=212,Um=213,Om=214,Ac=0,Rc=1,Cc=2,Ia=3,Pc=4,Ic=5,Lc=6,Dc=7,Cd=0,Bm=1,zm=2,As=0,Pd=1,Id=2,Ld=3,Vr=4,Dd=5,Nd=6,Fd=7;var Ud=300,$s=301,xr=302,hl=303,ul=304,Nc=1e3,gs=1001,Fc=1002,gn=1003,hh=1004;var Od=1005;var ci=1006,km=1007;var Wr=1008;var vi=1009,Bd=1010,zd=1011,Ka=1012,uh=1013,cs=1014,di=1015,hs=1016,dh=1017,fh=1018,Xr=1020,kd=35902,Hd=35899,Gd=1021,Vd=1022,us=1023,xs=1026,Rs=1027,ph=1028,mh=1029,vr=1030,gh=1031;var _h=1033,dl=33776,fl=33777,pl=33778,ml=33779,xh=35840,vh=35841,yh=35842,Mh=35843,Sh=36196,bh=37492,Eh=37496,Th=37488,wh=37489,gl=37490,Ah=37491,Rh=37808,Ch=37809,Ph=37810,Ih=37811,Lh=37812,Dh=37813,Nh=37814,Fh=37815,Uh=37816,Oh=37817,Bh=37818,zh=37819,kh=37820,Hh=37821,Gh=36492,Vh=36494,Wh=36495,Xh=36283,qh=36284,_l=36285,Yh=36286;var Oo=2300,Uc=2301,Tc=2302,fd=2303,pd=2400,md=2401,gd=2402;var Hm=3200;var $h=0,Gm=1,Zs="",dn="srgb",Bo="srgb-linear",zo="linear",Jt="srgb";var wc=7680;var Vm=519,Wm=512,Xm=513,qm=514,Wd=515,Ym=516,$m=517,Xd=518,qd=519,Yd=35044;var $d="300 es",Wi=2e3,La=2001;function L1(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var D1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(D1.Float16Array=Float16Array);function N1(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ko(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Zm(){let s=ko("canvas");return s.style.display="block",s}var Rp={},Da=null;function Ho(...s){let e="THREE."+s.shift();Da?Da("log",e,...s):console.log(e,...s)}function Jm(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function mt(...s){s=Jm(s);let e="THREE."+s.shift();if(Da)Da("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function gt(...s){s=Jm(s);let e="THREE."+s.shift();if(Da)Da("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function _s(...s){let e=s.join(" ");e in Rp||(Rp[e]=!0,mt(...s))}function Km(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var jm={[Ac]:Ac,[Cc]:Lc,[Pc]:Pc,[Ia]:Ic,[Rc]:Rc,[Lc]:Cc,[Dc]:Dc,[Ic]:Ia},vs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cp=1234567,Do=Math.PI/180,Na=180/Math.PI;function Js(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jn[s&255]+jn[s>>8&255]+jn[s>>16&255]+jn[s>>24&255]+"-"+jn[e&255]+jn[e>>8&255]+"-"+jn[e>>16&15|64]+jn[e>>24&255]+"-"+jn[t&63|128]+jn[t>>8&255]+"-"+jn[t>>16&255]+jn[t>>24&255]+jn[n&255]+jn[n>>8&255]+jn[n>>16&255]+jn[n>>24&255]).toLowerCase()}function Rt(s,e,t){return Math.max(e,Math.min(t,s))}function Zd(s,e){return(s%e+e)%e}function F1(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function U1(s,e,t){return s!==e?(t-s)/(e-s):0}function No(s,e,t){return(1-t)*s+t*e}function O1(s,e,t,n){return No(s,e,1-Math.exp(-t*n))}function B1(s,e=1){return e-Math.abs(Zd(s,e*2)-e)}function z1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function k1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function H1(s,e){return s+Math.floor(Math.random()*(e-s+1))}function G1(s,e){return s+Math.random()*(e-s)}function V1(s){return s*(.5-Math.random())}function W1(s){s!==void 0&&(Cp=s);let e=Cp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function X1(s){return s*Do}function q1(s){return s*Na}function Y1(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function $1(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function xl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Z1(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*h,o*c);break;default:mt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Zh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jd(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Zh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Kd(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Zh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var ds={DEG2RAD:Do,RAD2DEG:Na,generateUUID:Js,clamp:Rt,euclideanModulo:Zd,mapLinear:F1,inverseLerp:U1,lerp:No,damp:O1,pingpong:B1,smoothstep:z1,smootherstep:k1,randInt:H1,randFloat:G1,randFloatSpread:V1,seededRandom:W1,degToRad:X1,radToDeg:q1,isPowerOfTwo:Y1,ceilPowerOfTwo:$1,floorPowerOfTwo:xl,setQuaternionFromProperEuler:Z1,normalize:Kd,denormalize:Jd},sf=class sf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sf.prototype.isVector2=!0;var we=sf,ys=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],f=r[a+1],g=r[a+2],m=r[a+3];if(d!==m||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*m;p<0&&(u=-u,f=-f,g=-g,m=-m,p=-p);let x=1-o;if(p<.9995){let v=Math.acos(p),b=Math.sin(v);x=Math.sin(x*v)/b,o=Math.sin(o*v)/b,l=l*x+u*o,c=c*x+f*o,h=h*x+g*o,d=d*x+m*o}else{l=l*x+u*o,c=c*x+f*o,h=h*x+g*o,d=d*x+m*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:mt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},rf=class rf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ku.copy(this).projectOnVector(e),this.sub(ku)}reflect(e){return this.sub(ku.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};rf.prototype.isVector3=!0;var k=rf,ku=new k,Pp=new ys,af=class af{constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],m=i[0],p=i[3],x=i[6],v=i[1],b=i[4],M=i[7],w=i[2],T=i[5],_=i[8];return r[0]=a*m+o*v+l*w,r[3]=a*p+o*b+l*T,r[6]=a*x+o*M+l*_,r[1]=c*m+h*v+d*w,r[4]=c*p+h*b+d*T,r[7]=c*x+h*M+d*_,r[2]=u*m+f*v+g*w,r[5]=u*p+f*b+g*T,r[8]=u*x+f*M+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=t*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/g;return e[0]=d*m,e[1]=(i*c-h*n)*m,e[2]=(o*n-i*a)*m,e[3]=u*m,e[4]=(h*t-i*l)*m,e[5]=(i*r-o*t)*m,e[6]=f*m,e[7]=(n*l-c*t)*m,e[8]=(a*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return _s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hu.makeScale(e,t)),this}rotate(e){return _s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hu.makeRotation(-e)),this}translate(e,t){return _s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};af.prototype.isMatrix3=!0;var St=af,Hu=new St,Ip=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lp=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function J1(){let s={enabled:!0,workingColorSpace:Bo,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Jt&&(i.r=Ws(i.r),i.g=Ws(i.g),i.b=Ws(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Jt&&(i.r=Pa(i.r),i.g=Pa(i.g),i.b=Pa(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zs?zo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Bo]:{primaries:e,whitePoint:n,transfer:zo,toXYZ:Ip,fromXYZ:Lp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:n,transfer:Jt,toXYZ:Ip,fromXYZ:Lp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),s}var Ut=J1();function Ws(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Pa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var da,Oc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{da===void 0&&(da=ko("canvas")),da.width=e.width,da.height=e.height;let i=da.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=da}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ko("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ws(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ws(t[n]/255)*255):t[n]=Ws(t[n]);return{data:t,width:e.width,height:e.height}}else return mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},K1=0,Fa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:K1++}),this.uuid=Js(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Gu(i[a].image)):r.push(Gu(i[a]))}else r=Gu(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Gu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Oc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(mt("Texture: Unable to serialize Texture."),{})}var j1=0,Vu=new k,Bn=class s extends vs{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=gs,i=gs,r=ci,a=Wr,o=us,l=vi,c=s.DEFAULT_ANISOTROPY,h=Zs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:j1++}),this.uuid=Js(),this.name="",this.source=new Fa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vu).x}get height(){return this.source.getSize(Vu).y}get depth(){return this.source.getSize(Vu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){mt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){mt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ud)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nc:e.x=e.x-Math.floor(e.x);break;case gs:e.x=e.x<0?0:1;break;case Fc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nc:e.y=e.y-Math.floor(e.y);break;case gs:e.y=e.y<0?0:1;break;case Fc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Ud;Bn.DEFAULT_ANISOTROPY=1;var of=class of{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Rt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],m=l[2],p=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-m)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+m)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(f+1)/2,w=(x+1)/2,T=(h+u)/4,_=(d+m)/4,S=(g+p)/4;return b>M&&b>w?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=T/n,r=_/n):M>w?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=T/i,r=S/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=_/r,i=S/r),this.set(n,i,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(d-m)*(d-m)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-m)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this.w=Rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this.w=Rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};of.prototype.isVector4=!0;var en=of,Bc=class extends vs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Bn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ci,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Fa(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class extends Bc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Go=class extends Bn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=gn,this.minFilter=gn,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zc=class extends Bn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=gn,this.minFilter=gn,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ch=class ch{constructor(e,t,n,i,r,a,o,l,c,h,d,u,f,g,m,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,d,u,f,g,m,p)}set(e,t,n,i,r,a,o,l,c,h,d,u,f,g,m,p){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=u,x[3]=f,x[7]=g,x[11]=m,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ch().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/fa.setFromMatrixColumn(e,0).length(),r=1/fa.setFromMatrixColumn(e,1).length(),a=1/fa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,m=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-m*c,t[9]=-o*l,t[2]=m-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,m=c*d;t[0]=u+m*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=m+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,m=c*d;t[0]=u-m*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=m-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,m=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+m,t[1]=l*d,t[5]=m*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,g=o*l,m=o*c;t[0]=l*h,t[4]=m-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-m*d}else if(e.order==="XZY"){let u=a*l,f=a*c,g=o*l,m=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+m,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=m*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Q1,e,e_)}lookAt(e,t,n){let i=this.elements;return Ci.subVectors(e,t),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),rr.crossVectors(n,Ci),rr.lengthSq()===0&&(Math.abs(n.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),rr.crossVectors(n,Ci)),rr.normalize(),Wl.crossVectors(Ci,rr),i[0]=rr.x,i[4]=Wl.x,i[8]=Ci.x,i[1]=rr.y,i[5]=Wl.y,i[9]=Ci.y,i[2]=rr.z,i[6]=Wl.z,i[10]=Ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],m=n[6],p=n[10],x=n[14],v=n[3],b=n[7],M=n[11],w=n[15],T=i[0],_=i[4],S=i[8],I=i[12],L=i[1],P=i[5],O=i[9],D=i[13],R=i[2],H=i[6],q=i[10],G=i[14],J=i[3],$=i[7],j=i[11],le=i[15];return r[0]=a*T+o*L+l*R+c*J,r[4]=a*_+o*P+l*H+c*$,r[8]=a*S+o*O+l*q+c*j,r[12]=a*I+o*D+l*G+c*le,r[1]=h*T+d*L+u*R+f*J,r[5]=h*_+d*P+u*H+f*$,r[9]=h*S+d*O+u*q+f*j,r[13]=h*I+d*D+u*G+f*le,r[2]=g*T+m*L+p*R+x*J,r[6]=g*_+m*P+p*H+x*$,r[10]=g*S+m*O+p*q+x*j,r[14]=g*I+m*D+p*G+x*le,r[3]=v*T+b*L+M*R+w*J,r[7]=v*_+b*P+M*H+w*$,r[11]=v*S+b*O+M*q+w*j,r[15]=v*I+b*D+M*G+w*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],m=e[7],p=e[11],x=e[15],v=l*f-c*u,b=o*f-c*d,M=o*u-l*d,w=a*f-c*h,T=a*u-l*h,_=a*d-o*h;return t*(m*v-p*b+x*M)-n*(g*v-p*w+x*T)+i*(g*b-m*w+x*_)-r*(g*M-m*T+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],m=e[13],p=e[14],x=e[15],v=t*o-n*a,b=t*l-i*a,M=t*c-r*a,w=n*l-i*o,T=n*c-r*o,_=i*c-r*l,S=h*m-d*g,I=h*p-u*g,L=h*x-f*g,P=d*p-u*m,O=d*x-f*m,D=u*x-f*p,R=v*D-b*O+M*P+w*L-T*I+_*S;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/R;return e[0]=(o*D-l*O+c*P)*H,e[1]=(i*O-n*D-r*P)*H,e[2]=(m*_-p*T+x*w)*H,e[3]=(u*T-d*_-f*w)*H,e[4]=(l*L-a*D-c*I)*H,e[5]=(t*D-i*L+r*I)*H,e[6]=(p*M-g*_-x*b)*H,e[7]=(h*_-u*M+f*b)*H,e[8]=(a*O-o*L+c*S)*H,e[9]=(n*L-t*O-r*S)*H,e[10]=(g*T-m*M+x*v)*H,e[11]=(d*M-h*T-f*v)*H,e[12]=(o*I-a*P-l*S)*H,e[13]=(t*P-n*I+i*S)*H,e[14]=(m*b-g*w-p*v)*H,e[15]=(h*w-d*b+u*v)*H,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,m=a*h,p=a*d,x=o*d,v=l*c,b=l*h,M=l*d,w=n.x,T=n.y,_=n.z;return i[0]=(1-(m+x))*w,i[1]=(f+M)*w,i[2]=(g-b)*w,i[3]=0,i[4]=(f-M)*T,i[5]=(1-(u+x))*T,i[6]=(p+v)*T,i[7]=0,i[8]=(g+b)*_,i[9]=(p-v)*_,i[10]=(1-(u+m))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=fa.set(i[0],i[1],i[2]).length(),o=fa.set(i[4],i[5],i[6]).length(),l=fa.set(i[8],i[9],i[10]).length();r<0&&(a=-a),is.copy(this);let c=1/a,h=1/o,d=1/l;return is.elements[0]*=c,is.elements[1]*=c,is.elements[2]*=c,is.elements[4]*=h,is.elements[5]*=h,is.elements[6]*=h,is.elements[8]*=d,is.elements[9]*=d,is.elements[10]*=d,t.setFromRotationMatrix(is),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=Wi,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),g,m;if(l)g=r/(a-r),m=a*r/(a-r);else if(o===Wi)g=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===La)g=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Wi,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i),g,m;if(l)g=1/(a-r),m=a/(a-r);else if(o===Wi)g=-2/(a-r),m=-(a+r)/(a-r);else if(o===La)g=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ch.prototype.isMatrix4=!0;var Vt=ch,fa=new k,is=new Vt,Q1=new k(0,0,0),e_=new k(1,1,1),rr=new k,Wl=new k,Ci=new k,Dp=new Vt,Np=new ys,Xs=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Dp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Np.setFromEuler(this),this.setFromQuaternion(Np,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xs.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},t_=0,Fp=new k,pa=new ys,zs=new Vt,Xl=new k,So=new k,n_=new k,i_=new ys,Up=new k(1,0,0),Op=new k(0,1,0),Bp=new k(0,0,1),zp={type:"added"},s_={type:"removed"},ma={type:"childadded",child:null},Wu={type:"childremoved",child:null},Xu=!0,qu=!0,Nn=class s extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t_++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new k,t=new Xs,n=new ys,i=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Vt},normalMatrix:{value:new St}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=Xu,this.matrixWorldAutoUpdate=qu,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pa.setFromAxisAngle(e,t),this.quaternion.multiply(pa),this}rotateOnWorldAxis(e,t){return pa.setFromAxisAngle(e,t),this.quaternion.premultiply(pa),this}rotateX(e){return this.rotateOnAxis(Up,e)}rotateY(e){return this.rotateOnAxis(Op,e)}rotateZ(e){return this.rotateOnAxis(Bp,e)}translateOnAxis(e,t){return Fp.copy(e).applyQuaternion(this.quaternion),this.position.add(Fp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Up,e)}translateY(e){return this.translateOnAxis(Op,e)}translateZ(e){return this.translateOnAxis(Bp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xl.copy(e):Xl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),So.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zs.lookAt(So,Xl,this.up):zs.lookAt(Xl,So,this.up),this.quaternion.setFromRotationMatrix(zs),i&&(zs.extractRotation(i.matrixWorld),pa.setFromRotationMatrix(zs),this.quaternion.premultiply(pa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zp),ma.child=e,this.dispatchEvent(ma),ma.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(s_),Wu.child=e,this.dispatchEvent(Wu),Wu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zs.multiply(e.parent.matrixWorld)),e.applyMatrix4(zs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zp),ma.child=e,this.dispatchEvent(ma),ma.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,e,n_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,i_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _s('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_s('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _s('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_s('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qu=e}};Nn.DEFAULT_UP=new k(0,1,0);var Ht=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},r_={type:"move"},Ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let m of e.hand.values()){let p=t.getJointPose(m,n),x=this._getHandJoint(c,m);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(r_)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function Yu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var bt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ut.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ut.workingColorSpace){if(e=Zd(e,1),t=Rt(t,0,1),n=Rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Yu(a,r,e+1/3),this.g=Yu(a,r,e),this.b=Yu(a,r,e-1/3)}return Ut.colorSpaceToWorking(this,i),this}setStyle(e,t=dn){function n(r){r!==void 0&&parseFloat(r)<1&&mt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:mt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){let n=Qm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}copyLinearToSRGB(e){return this.r=Pa(e.r),this.g=Pa(e.g),this.b=Pa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return Ut.workingToColorSpace(Qn.copy(this),e),Math.round(Rt(Qn.r*255,0,255))*65536+Math.round(Rt(Qn.g*255,0,255))*256+Math.round(Rt(Qn.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.workingToColorSpace(Qn.copy(this),t);let n=Qn.r,i=Qn.g,r=Qn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ut.workingColorSpace){return Ut.workingToColorSpace(Qn.copy(this),t),e.r=Qn.r,e.g=Qn.g,e.b=Qn.b,e}getStyle(e=dn){Ut.workingToColorSpace(Qn.copy(this),e);let t=Qn.r,n=Qn.g,i=Qn.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(Pr),ss.s===0&&(ss.h=Pr.h),Pr.s===0&&(Pr.h=ss.h);let n=No(ss.h,Pr.h,t),i=No(ss.s,Pr.s,t),r=No(ss.l,Pr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qn=new bt;bt.NAMES=Qm;var cr=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xs,this.environmentIntensity=1,this.environmentRotation=new Xs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},rs=new k,ks=new k,$u=new k,Hs=new k,ga=new k,_a=new k,kp=new k,Zu=new k,Ju=new k,Ku=new k,ju=new en,Qu=new en,ed=new en,Oa=class s{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),rs.subVectors(e,t),i.cross(rs);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){rs.subVectors(i,t),ks.subVectors(n,t),$u.subVectors(e,t);let a=rs.dot(rs),o=rs.dot(ks),l=rs.dot($u),c=ks.dot(ks),h=ks.dot($u),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Hs)===null?!1:Hs.x>=0&&Hs.y>=0&&Hs.x+Hs.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Hs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hs.x),l.addScaledVector(a,Hs.y),l.addScaledVector(o,Hs.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return ju.setScalar(0),Qu.setScalar(0),ed.setScalar(0),ju.fromBufferAttribute(e,t),Qu.fromBufferAttribute(e,n),ed.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(ju,r.x),a.addScaledVector(Qu,r.y),a.addScaledVector(ed,r.z),a}static isFrontFacing(e,t,n,i){return rs.subVectors(n,t),ks.subVectors(e,t),rs.cross(ks).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rs.subVectors(this.c,this.b),ks.subVectors(this.a,this.b),rs.cross(ks).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;ga.subVectors(i,n),_a.subVectors(r,n),Zu.subVectors(e,n);let l=ga.dot(Zu),c=_a.dot(Zu);if(l<=0&&c<=0)return t.copy(n);Ju.subVectors(e,i);let h=ga.dot(Ju),d=_a.dot(Ju);if(h>=0&&d<=h)return t.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(ga,a);Ku.subVectors(e,r);let f=ga.dot(Ku),g=_a.dot(Ku);if(g>=0&&f<=g)return t.copy(r);let m=f*c-l*g;if(m<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(_a,o);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return kp.subVectors(r,i),o=(d-h)/(d-h+(f-g)),t.copy(i).addScaledVector(kp,o);let x=1/(p+m+u);return a=m*x,o=u*x,t.copy(n).addScaledVector(ga,a).addScaledVector(_a,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ms=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(as.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(as.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=as.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,as):as.fromBufferAttribute(r,a),as.applyMatrix4(e.matrixWorld),this.expandByPoint(as);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ql.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ql.copy(n.boundingBox)),ql.applyMatrix4(e.matrixWorld),this.union(ql)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,as),as.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(bo),Yl.subVectors(this.max,bo),xa.subVectors(e.a,bo),va.subVectors(e.b,bo),ya.subVectors(e.c,bo),!td(a_,xa,va,ya,Yl)))return!1;ar.subVectors(va,xa),or.subVectors(ya,va),Ir.subVectors(xa,ya);let t=[0,-ar.z,ar.y,0,-or.z,or.y,0,-Ir.z,Ir.y,ar.z,0,-ar.x,or.z,0,-or.x,Ir.z,0,-Ir.x,-ar.y,ar.x,0,-or.y,or.x,0,-Ir.y,Ir.x,0];return td(t,xa,va,ya,Yl)?($l.crossVectors(ar,or),t=[$l.x,$l.y,$l.z],td(t,xa,va,ya,Yl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,as).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(as).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gs=[new k,new k,new k,new k,new k,new k,new k,new k],as=new k,ql=new Ms,xa=new k,va=new k,ya=new k,ar=new k,or=new k,Ir=new k,bo=new k,Yl=new k,$l=new k,Lr=new k,a_=[1,0,0,0,1,0,0,0,1];function td(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Lr.fromArray(s,r);let o=i.x*Math.abs(Lr.x)+i.y*Math.abs(Lr.y)+i.z*Math.abs(Lr.z),l=e.dot(Lr),c=t.dot(Lr),h=n.dot(Lr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Dn=new k,Zl=new we,o_=0,Vn=class extends vs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:o_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yd,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=e!==void 0?Zh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zl.fromBufferAttribute(this,t),Zl.applyMatrix3(e),this.setXY(t,Zl.x,Zl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix3(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Kd(e,this.array)}};var Ba=class extends Vn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var za=class extends Vn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ct=class extends Vn{constructor(e,t,n){super(new Float32Array(e),t,n)}},l_=new Ms,Eo=new k,nd=new k,Ss=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):l_.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Eo.subVectors(e,this.center);let t=Eo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Eo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Eo.copy(e.center).add(nd)),this.expandByPoint(Eo.copy(e.center).sub(nd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},c_=0,Vi=new Vt,id=new Nn,Ma=new k,Pi=new Ms,To=new Ms,ps=new k,Jl=new k,Kl=new k,tn=class s extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c_++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(L1(e)?za:Ba)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new St().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vi.makeRotationFromQuaternion(e),this.applyMatrix4(Vi),this}rotateX(e){return Vi.makeRotationX(e),this.applyMatrix4(Vi),this}rotateY(e){return Vi.makeRotationY(e),this.applyMatrix4(Vi),this}rotateZ(e){return Vi.makeRotationZ(e),this.applyMatrix4(Vi),this}translate(e,t,n){return Vi.makeTranslation(e,t,n),this.applyMatrix4(Vi),this}scale(e,t,n){return Vi.makeScale(e,t,n),this.applyMatrix4(Vi),this}lookAt(e){return id.lookAt(e),id.updateMatrix(),this.applyMatrix4(id.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ma).negate(),this.translate(Ma.x,Ma.y,Ma.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ct(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Jl.addVectors(this.boundingBox.min,Pi.min),Kl.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(Jl),this.boundingBox.expandByPoint(Kl)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Pi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];To.setFromBufferAttribute(o),this.morphTargetsRelative?(Jl.addVectors(Pi.min,To.min),Kl.addVectors(Pi.max,To.max),Pi.expandByPoint(Jl),Pi.expandByPoint(Kl)):(Pi.expandByPoint(To.min),Pi.expandByPoint(To.max))}Pi.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)ps.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(ps));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ps.fromBufferAttribute(o,c),l&&(Ma.fromBufferAttribute(e,c),ps.add(Ma)),i=Math.max(i,n.distanceToSquared(ps))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Vn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new k,l[I]=new k;let h=new k,d=new k,u=new k,f=new we,g=new we,m=new we,p=new k,x=new k;function v(I,L,P){c[I]=c[L]=c[P]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,L),u.fromBufferAttribute(n,P),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,L),m.fromBufferAttribute(r,P),d.sub(h),u.sub(h),g.sub(f),m.sub(f);let O=1/(g.x*m.y-m.x*g.y);isFinite(O)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(u,-g.y).multiplyScalar(O),x.copy(u).multiplyScalar(g.x).addScaledVector(d,-m.x).multiplyScalar(O),o[I].add(p),o[L].add(p),o[P].add(p),l[I].add(x),l[L].add(x),l[P].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,L=b.length;I<L;++I){let P=b[I],O=P.start,D=P.count;for(let R=O,H=Math.min(e.count,O+D);R<H;R+=3)v(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let M=new k,w=new k,T=new k,_=new k;function S(I){T.fromBufferAttribute(i,I),_.copy(T);let L=o[I];M.copy(L),M.sub(T.multiplyScalar(T.dot(L))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),w.crossVectors(_,L);let O=w.dot(l[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,O)}for(let I=0,L=n.count;I<L;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Vn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,d=new k;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),m=e.getX(u+1),p=e.getX(u+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ps.fromBufferAttribute(e,t),ps.normalize(),e.setXYZ(t,ps.x,ps.y,ps.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let m=0,p=l.length;m<p;m++){o.isInterleavedBufferAttribute?f=l[m]*o.data.stride+o.offset:f=l[m]*h;for(let x=0;x<h;x++)u[g++]=c[f++]}return new Vn(u,h,d)}if(this.index===null)return mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yd,this.updateRanges=[],this.version=0,this.uuid=Js()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Hp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Hp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Hp(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Js()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var li=new k,ka=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Zh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)li.fromBufferAttribute(this,t),li.applyMatrix4(e),this.setXYZ(t,li.x,li.y,li.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.applyNormalMatrix(e),this.setXYZ(t,li.x,li.y,li.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.transformDirection(e),this.setXYZ(t,li.x,li.y,li.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ho("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Vn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ho("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Kd(e,this.data.array)}},sd=new k,h_=new k,u_=new St,gi=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=sd.subVectors(n,t).cross(h_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(sd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||u_.getNormalMatrix(e),i=this.coplanarPoint(sd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},d_=0,ls=class extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d_++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=Ja,this.side=_r,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ad,this.blendDst=Rd,this.blendEquation=Gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wc,this.stencilZFail=wc,this.stencilZPass=wc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){mt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new gi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new we().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new we().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Xi=class extends ls{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sa,wo=new k,ba=new k,Ea=new k,Ta=new we,Ao=new we,e0=new Vt,jl=new k,Ro=new k,Ql=new k,Gp=new we,rd=new we,Vp=new we,qi=class extends Nn{constructor(e=new Xi){if(super(),this.isSprite=!0,this.type="Sprite",Sa===void 0){Sa=new tn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wo(t,5);Sa.setIndex([0,1,2,0,2,3]),Sa.setAttribute("position",new ka(n,3,0,!1)),Sa.setAttribute("uv",new ka(n,2,3,!1))}this.geometry=Sa,this.material=e,this.center=new we(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ba.setFromMatrixScale(this.matrixWorld),e0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ea.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ba.multiplyScalar(-Ea.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;ec(jl.set(-.5,-.5,0),Ea,a,ba,i,r),ec(Ro.set(.5,-.5,0),Ea,a,ba,i,r),ec(Ql.set(.5,.5,0),Ea,a,ba,i,r),Gp.set(0,0),rd.set(1,0),Vp.set(1,1);let o=e.ray.intersectTriangle(jl,Ro,Ql,!1,wo);if(o===null&&(ec(Ro.set(-.5,.5,0),Ea,a,ba,i,r),rd.set(0,1),o=e.ray.intersectTriangle(jl,Ql,Ro,!1,wo),o===null))return;let l=e.ray.origin.distanceTo(wo);l<e.near||l>e.far||t.push({distance:l,point:wo.clone(),uv:Oa.getInterpolation(wo,jl,Ro,Ql,Gp,rd,Vp,new we),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ec(s,e,t,n,i,r){Ta.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Ao.x=r*Ta.x-i*Ta.y,Ao.y=i*Ta.x+r*Ta.y):Ao.copy(Ta),s.copy(e),s.x+=Ao.x,s.y+=Ao.y,s.applyMatrix4(e0)}var Vs=new k,ad=new k,tc=new k,nc=new k,Ha=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vs.copy(this.origin).addScaledVector(this.direction,t),Vs.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ad.copy(e).add(t).multiplyScalar(.5),tc.copy(t).sub(e).normalize(),nc.copy(this.origin).sub(ad);let r=e.distanceTo(t)*.5,a=-this.direction.dot(tc),o=nc.dot(this.direction),l=-nc.dot(tc),c=nc.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let m=1/h;d*=m,u*=m,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ad).addScaledVector(tc,u),f}intersectSphere(e,t){if(e.radius<0)return null;Vs.subVectors(e.center,this.origin);let n=Vs.dot(this.direction),i=Vs.dot(Vs)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Vs)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,m=t.y-a.y,p=t.z-a.z,x=n.x-a.x,v=n.y-a.y,b=n.z-a.z,M=Math.abs(l),w=Math.abs(c),T=Math.abs(h),_,S,I,L,P,O,D,R,H,q,G,J;if(M>=w&&M>=T?(I=l,O=d,H=g,J=x,l>=0?(_=c,S=h,L=u,P=f,D=m,R=p,q=v,G=b):(_=h,S=c,L=f,P=u,D=p,R=m,q=b,G=v)):w>=T?(I=c,O=u,H=m,J=v,c>=0?(_=h,S=l,L=f,P=d,D=p,R=g,q=b,G=x):(_=l,S=h,L=d,P=f,D=g,R=p,q=x,G=b)):(I=h,O=f,H=p,J=b,h>=0?(_=l,S=c,L=d,P=u,D=g,R=m,q=x,G=v):(_=c,S=l,L=u,P=d,D=m,R=g,q=v,G=x)),I===0)return null;let $=_/I,j=S/I,le=1/I,se=L-$*O,He=P-j*O,X=D-$*H,fe=R-j*H,xe=q-$*J,Oe=G-j*J,pe=xe*fe-Oe*X,Be=se*Oe-He*xe,_t=X*He-fe*se;if(i){if(pe<0||Be<0||_t<0)return null}else if((pe<0||Be<0||_t<0)&&(pe>0||Be>0||_t>0))return null;let Ke=pe+Be+_t;if(Ke===0)return null;let me=le*(pe*O+Be*H+_t*J);return(Ke>0?me<0:me>0)?null:this.at(me/Ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bn=class extends ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xs,this.combine=Cd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wp=new Vt,Dr=new Ha,ic=new Ss,Xp=new k,sc=new k,rc=new k,ac=new k,qp=new k,Yp=new k,$p=new k,oc=new we,lc=new we,cc=new we,od=new en,hc=new en,Zp=new k,uc=new k,$e=class extends Nn{constructor(e=new tn,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){hc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(od.fromBufferAttribute(a[c],t),o?hc.addScaledVector(od,d):hc.addScaledVector(od.sub(n),d))}n.add(hc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(r),Dr.copy(e.ray).recast(e.near),!(ic.containsPoint(Dr.origin)===!1&&(Dr.intersectSphere(ic,Xp)===null||Dr.origin.distanceToSquared(Xp)>(e.far-e.near)**2))&&(Wp.copy(r).invert(),Dr.copy(e.ray).applyMatrix4(Wp),!(n.boundingBox!==null&&Dr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Dr)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,m=u.length;g<m;g++){let p=u[g],x=a[p.materialIndex],v=Math.max(p.start,f.start),b=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,w=b;M<w;M+=3){let T=o.getX(M),_=o.getX(M+1),S=o.getX(M+2);i=dc(this,x,e,n,c,h,d,T,_,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),m=Math.min(o.count,f.start+f.count);for(let p=g,x=m;p<x;p+=3){let v=o.getX(p),b=o.getX(p+1),M=o.getX(p+2);i=dc(this,a,e,n,c,h,d,v,b,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,m=u.length;g<m;g++){let p=u[g],x=a[p.materialIndex],v=Math.max(p.start,f.start),b=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,w=b;M<w;M+=3){let T=M,_=M+1,S=M+2;i=dc(this,x,e,n,c,h,d,T,_,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let p=g,x=m;p<x;p+=3){let v=p,b=p+1,M=p+2;i=dc(this,a,e,n,c,h,d,v,b,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function f_(s,e,t,n,i,r,a,o){let l;if(e.side===ui?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===_r,o),l===null)return null;uc.copy(o),uc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(uc);return c<t.near||c>t.far?null:{distance:c,point:uc.clone(),object:s}}function dc(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,sc),s.getVertexAttribute("position",l,rc),s.getVertexAttribute("position",c,ac);let h=f_(s,e,t,n,sc,rc,ac,Zp);if(h){let d=new k;Oa.getBarycoord(Zp,sc,rc,ac,d),i&&(s.getVertexAttribute("uv",o,oc),s.getVertexAttribute("uv",l,lc),s.getVertexAttribute("uv",c,cc),h.uv=new we().addScaledVector(oc,d.x).addScaledVector(lc,d.y).addScaledVector(cc,d.z)),r&&(s.getVertexAttribute("uv1",o,oc),s.getVertexAttribute("uv1",l,lc),s.getVertexAttribute("uv1",c,cc),h.uv1=new we().addScaledVector(oc,d.x).addScaledVector(lc,d.y).addScaledVector(cc,d.z)),a&&(s.getVertexAttribute("normal",o,qp),s.getVertexAttribute("normal",l,Yp),s.getVertexAttribute("normal",c,$p),h.normal=new k().addScaledVector(qp,d.x).addScaledVector(Yp,d.y).addScaledVector($p,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new k,materialIndex:0};Oa.getNormal(sc,rc,ac,u.normal),h.face=u,h.barycoord=d}return h}var Xo=class extends Bn{constructor(e=null,t=1,n=1,i,r,a,o,l,c=gn,h=gn,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bs=class extends Vn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wa=new Vt,Jp=new Vt,fc=[],Kp=new Ms,p_=new Vt,Co=new $e,Po=new Ss,hr=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,p_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ms),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wa),Kp.copy(e.boundingBox).applyMatrix4(wa),this.boundingBox.union(Kp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ss),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wa),Po.copy(e.boundingSphere).applyMatrix4(wa),this.boundingSphere.union(Po)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Co.geometry=this.geometry,Co.material=this.material,Co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(n),e.ray.intersectsSphere(Po)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,wa),Jp.multiplyMatrices(n,wa),Co.matrixWorld=Jp,Co.raycast(e,fc);for(let a=0,o=fc.length;a<o;a++){let l=fc[a];l.instanceId=r,l.object=this,t.push(l)}fc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xo(new Float32Array(i*this.count),i,this.count,ph,di));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Nr=new Ss,m_=new we(.5,.5),pc=new k,ur=class{constructor(e=new gi,t=new gi,n=new gi,i=new gi,r=new gi,a=new gi){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wi,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],m=r[9],p=r[10],x=r[11],v=r[12],b=r[13],M=r[14],w=r[15];if(i[0].setComponents(c-a,f-h,x-g,w-v).normalize(),i[1].setComponents(c+a,f+h,x+g,w+v).normalize(),i[2].setComponents(c+o,f+d,x+m,w+b).normalize(),i[3].setComponents(c-o,f-d,x-m,w-b).normalize(),n)i[4].setComponents(l,u,p,M).normalize(),i[5].setComponents(c-l,f-u,x-p,w-M).normalize();else if(i[4].setComponents(c-l,f-u,x-p,w-M).normalize(),t===Wi)i[5].setComponents(c+l,f+u,x+p,w+M).normalize();else if(t===La)i[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(e){Nr.center.set(0,0,0);let t=m_.distanceTo(e.center);return Nr.radius=.7071067811865476+t,Nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(pc.x=i.normal.x>0?e.max.x:e.min.x,pc.y=i.normal.y>0?e.max.y:e.min.y,pc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(pc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jp=new Vt,kc=class s{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];jp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ur),n[i].setFromProjectionMatrix(jp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new ur),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Ga=class extends ls{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Hc=new k,Gc=new k,Qp=new Vt,Io=new Ha,mc=new Ss,ld=new k,em=new k,qo=class extends Nn{constructor(e=new tn,t=new Ga){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Hc.fromBufferAttribute(t,i-1),Gc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Hc.distanceTo(Gc);e.setAttribute("lineDistance",new Ct(n,1))}else mt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mc.copy(n.boundingSphere),mc.applyMatrix4(i),mc.radius+=r,e.ray.intersectsSphere(mc)===!1)return;Qp.copy(i).invert(),Io.copy(e.ray).applyMatrix4(Qp);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let m=f,p=g-1;m<p;m+=c){let x=h.getX(m),v=h.getX(m+1),b=gc(this,e,Io,l,x,v,m);b&&t.push(b)}if(this.isLineLoop){let m=h.getX(g-1),p=h.getX(f),x=gc(this,e,Io,l,m,p,g-1);x&&t.push(x)}}else{let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let m=f,p=g-1;m<p;m+=c){let x=gc(this,e,Io,l,m,m+1,m);x&&t.push(x)}if(this.isLineLoop){let m=gc(this,e,Io,l,g-1,f,g-1);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function gc(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Hc.fromBufferAttribute(o,i),Gc.fromBufferAttribute(o,r),t.distanceSqToSegment(Hc,Gc,ld,em)>n)return;ld.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ld);if(!(c<e.near||c>e.far))return{distance:c,point:em.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var dr=class extends ls{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tm=new Vt,_d=new Ha,_c=new Ss,xc=new k,Fr=class extends Nn{constructor(e=new tn,t=new dr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_c.copy(n.boundingSphere),_c.applyMatrix4(i),_c.radius+=r,e.ray.intersectsSphere(_c)===!1)return;tm.copy(i).invert(),_d.copy(e.ray).applyMatrix4(tm);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,m=f;g<m;g++){let p=c.getX(g);xc.fromBufferAttribute(d,p),nm(xc,p,l,i,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,m=f;g<m;g++)xc.fromBufferAttribute(d,g),nm(xc,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function nm(s,e,t,n,i,r,a){let o=_d.distanceSqToPoint(s);if(o<t){let l=new k;_d.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Yo=class extends Bn{constructor(e=[],t=$s,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yi=class extends Bn{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qs=class extends Bn{constructor(e,t,n=cs,i,r,a,o=gn,l=gn,c,h=xs,d=1){if(h!==xs&&h!==Rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$o=class extends qs{constructor(e,t=cs,n=$s,i,r,a=gn,o=gn,l,c=xs){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Zo=class extends Bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Li=class s extends tn{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(d,2));function g(m,p,x,v,b,M,w,T,_,S,I){let L=M/_,P=w/S,O=M/2,D=w/2,R=T/2,H=_+1,q=S+1,G=0,J=0,$=new k;for(let j=0;j<q;j++){let le=j*P-D;for(let se=0;se<H;se++){let He=se*L-O;$[m]=He*v,$[p]=le*b,$[x]=R,c.push($.x,$.y,$.z),$[m]=0,$[p]=0,$[x]=T>0?1:-1,h.push($.x,$.y,$.z),d.push(se/_),d.push(1-j/S),G+=1}}for(let j=0;j<S;j++)for(let le=0;le<_;le++){let se=u+le+H*j,He=u+le+H*(j+1),X=u+(le+1)+H*(j+1),fe=u+(le+1)+H*j;l.push(se,He,fe),l.push(He,X,fe),J+=6}o.addGroup(f,J,I),f+=J,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Jo=class s extends tn{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new k,h=new we;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ct(a,3)),this.setAttribute("normal",new Ct(o,3)),this.setAttribute("uv",new Ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},hi=class s extends tn{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,m=[],p=n/2,x=0;v(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ct(d,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(f,2));function v(){let M=new k,w=new k,T=0,_=(t-e)/n;for(let S=0;S<=r;S++){let I=[],L=S/r,P=L*(t-e)+e;for(let O=0;O<=i;O++){let D=O/i,R=D*l+o,H=Math.sin(R),q=Math.cos(R);w.x=P*H,w.y=-L*n+p,w.z=P*q,d.push(w.x,w.y,w.z),M.set(H,_,q).normalize(),u.push(M.x,M.y,M.z),f.push(D,1-L),I.push(g++)}m.push(I)}for(let S=0;S<i;S++)for(let I=0;I<r;I++){let L=m[I][S],P=m[I+1][S],O=m[I+1][S+1],D=m[I][S+1];(e>0||I!==0)&&(h.push(L,P,D),T+=3),(t>0||I!==r-1)&&(h.push(P,O,D),T+=3)}c.addGroup(x,T,0),x+=T}function b(M){let w=g,T=new we,_=new k,S=0,I=M===!0?e:t,L=M===!0?1:-1;for(let O=1;O<=i;O++)d.push(0,p*L,0),u.push(0,L,0),f.push(.5,.5),g++;let P=g;for(let O=0;O<=i;O++){let R=O/i*l+o,H=Math.cos(R),q=Math.sin(R);_.x=I*q,_.y=p*L,_.z=I*H,d.push(_.x,_.y,_.z),u.push(0,L,0),T.x=H*.5+.5,T.y=q*.5*L+.5,f.push(T.x,T.y),g++}for(let O=0;O<i;O++){let D=w+O,R=P+O;M===!0?h.push(R,R+1,D):h.push(R+1,R,D),S+=3}c.addGroup(x,S,M===!0?1:2),x+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){mt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],u=n[i+1]-h,f=(a-h)/u;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new we:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,i=[],r=[],a=[],o=new k,l=new Vt;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Rt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Rt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Va=class extends Di{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new we){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Vc=class extends Va{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function jd(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,i(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var im=new k,sm=new k,cd=new jd,hd=new jd,ud=new jd,Es=class extends Di{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new k){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(sm.subVectors(i[0],i[1]).add(i[0]),c=sm);let d=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(im.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=im),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);m<1e-4&&(m=1),g<1e-4&&(g=m),p<1e-4&&(p=m),cd.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,m,p),hd.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,m,p),ud.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,m,p)}else this.curveType==="catmullrom"&&(cd.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),hd.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),ud.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(cd.calc(l),hd.calc(l),ud.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new k().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function rm(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function g_(s,e){let t=1-s;return t*t*e}function __(s,e){return 2*(1-s)*s*e}function x_(s,e){return s*s*e}function Fo(s,e,t,n){return g_(s,e)+__(s,t)+x_(s,n)}function v_(s,e){let t=1-s;return t*t*t*e}function y_(s,e){let t=1-s;return 3*t*t*s*e}function M_(s,e){return 3*(1-s)*s*s*e}function S_(s,e){return s*s*s*e}function Uo(s,e,t,n,i){return v_(s,e)+y_(s,t)+M_(s,n)+S_(s,i)}var Ko=class extends Di{constructor(e=new we,t=new we,n=new we,i=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new we){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Uo(e,i.x,r.x,a.x,o.x),Uo(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wc=class extends Di{constructor(e=new k,t=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new k){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Uo(e,i.x,r.x,a.x,o.x),Uo(e,i.y,r.y,a.y,o.y),Uo(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jo=class extends Di{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fr=class extends Di{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends Di{constructor(e=new we,t=new we,n=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new we){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Fo(e,i.x,r.x,a.x),Fo(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ys=class extends Di{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Fo(e,i.x,r.x,a.x),Fo(e,i.y,r.y,a.y),Fo(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=class extends Di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(rm(o,l.x,c.x,h.x,d.x),rm(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new we().fromArray(i))}return this}},Xc=Object.freeze({__proto__:null,ArcCurve:Vc,CatmullRomCurve3:Es,CubicBezierCurve:Ko,CubicBezierCurve3:Wc,EllipseCurve:Va,LineCurve:jo,LineCurve3:fr,QuadraticBezierCurve:Qo,QuadraticBezierCurve3:Ys,SplineCurve:el}),Ur=class extends Di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Xc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Or=class extends Ur{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new jo(this.currentPoint.clone(),new we(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Qo(this.currentPoint.clone(),new we(e,t),new we(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new Ko(this.currentPoint.clone(),new we(e,t),new we(n,i),new we(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new el(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new Va(e,t,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ts=class extends Or{constructor(e){super(e),this.uuid=Js(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Or().fromJSON(i))}return this}};function b_(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=t0(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=R_(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,d=l;for(let u=t;u<i;u+=t){let f=s[u],g=s[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return tl(r,a,t,o,l,c,0),a}function t0(s,e,t,n,i){let r;if(i===z_(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=am(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=am(a/n|0,s[a],s[a+1],r);return r&&Wa(r,r.next)&&(il(r),r=r.next),r}function Br(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Wa(t,t.next)||mn(t.prev,t,t.next)===0)){if(il(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function tl(s,e,t,n,i,r,a){if(!s)return;!a&&r&&D_(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?T_(s,n,i,r):E_(s)){e.push(l.i,s.i,c.i),il(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=w_(Br(s),e),tl(s,e,t,n,i,r,2)):a===2&&A_(s,e,t,n,i,r):tl(Br(s),e,t,n,i,r,1);break}}}function E_(s){let e=s.prev,t=s,n=s.next;if(mn(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),d=Math.min(o,l,c),u=Math.max(i,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Lo(i,o,r,l,a,c,g.x,g.y)&&mn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function T_(s,e,t,n){let i=s.prev,r=s,a=s.next;if(mn(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),m=Math.max(o,l,c),p=Math.max(h,d,u),x=xd(f,g,e,t,n),v=xd(m,p,e,t,n),b=s.prevZ,M=s.nextZ;for(;b&&b.z>=x&&M&&M.z<=v;){if(b.x>=f&&b.x<=m&&b.y>=g&&b.y<=p&&b!==i&&b!==a&&Lo(o,h,l,d,c,u,b.x,b.y)&&mn(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=f&&M.x<=m&&M.y>=g&&M.y<=p&&M!==i&&M!==a&&Lo(o,h,l,d,c,u,M.x,M.y)&&mn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=x;){if(b.x>=f&&b.x<=m&&b.y>=g&&b.y<=p&&b!==i&&b!==a&&Lo(o,h,l,d,c,u,b.x,b.y)&&mn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=m&&M.y>=g&&M.y<=p&&M!==i&&M!==a&&Lo(o,h,l,d,c,u,M.x,M.y)&&mn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function w_(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Wa(n,i)&&i0(n,t,t.next,i)&&nl(n,i)&&nl(i,n)&&(e.push(n.i,t.i,i.i),il(t),il(t.next),t=s=i),t=t.next}while(t!==s);return Br(t)}function A_(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&U_(a,o)){let l=s0(a,o);a=Br(a,a.next),l=Br(l,l.next),tl(a,e,t,n,i,r,0),tl(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function R_(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=t0(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(F_(c))}i.sort(C_);for(let r=0;r<i.length;r++)t=P_(i[r],t);return t}function C_(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function P_(s,e){let t=I_(s,e);if(!t)return e;let n=s0(t,s);return Br(n,n.next),Br(t,t.next)}function I_(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(Wa(s,t))return t;do{if(Wa(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&n0(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let d=Math.abs(i-t.y)/(n-t.x);nl(t,s)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&L_(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function L_(s,e){return mn(s.prev,s,e.prev)<0&&mn(e.next,s,s.next)<0}function D_(s,e,t,n){let i=s;do i.z===0&&(i.z=xd(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,N_(i)}function N_(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function xd(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function F_(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function n0(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Lo(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&n0(s,e,t,n,i,r,a,o)}function U_(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!O_(s,e)&&(nl(s,e)&&nl(e,s)&&B_(s,e)&&(mn(s.prev,s,e.prev)||mn(s,e.prev,e))||Wa(s,e)&&mn(s.prev,s,s.next)>0&&mn(e.prev,e,e.next)>0)}function mn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Wa(s,e){return s.x===e.x&&s.y===e.y}function i0(s,e,t,n){let i=yc(mn(s,e,t)),r=yc(mn(s,e,n)),a=yc(mn(t,n,s)),o=yc(mn(t,n,e));return!!(i!==r&&a!==o||i===0&&vc(s,t,e)||r===0&&vc(s,n,e)||a===0&&vc(t,s,n)||o===0&&vc(t,e,n))}function vc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function yc(s){return s>0?1:s<0?-1:0}function O_(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&i0(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function nl(s,e){return mn(s.prev,s,s.next)<0?mn(s,e,s.next)>=0&&mn(s,s.prev,e)>=0:mn(s,e,s.prev)<0||mn(s,s.next,e)<0}function B_(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function s0(s,e){let t=vd(s.i,s.x,s.y),n=vd(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function am(s,e,t,n){let i=vd(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function il(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function vd(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function z_(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var yd=class{static triangulate(e,t,n=2){return b_(e,t,n)}},os=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];om(e),lm(n,e);let a=e.length;t.forEach(om);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,lm(n,t[l]);let o=yd.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function om(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function lm(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Xa=class s extends tn{constructor(e=new Ts([new we(.5,.5),new we(-.5,.5),new we(-.5,-.5),new we(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ct(i,3)),this.setAttribute("uv",new Ct(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:k_,b,M=!1,w,T,_,S;if(x){b=x.getSpacedPoints(h),M=!0,u=!1;let W=x.isCatmullRomCurve3?x.closed:!1;w=x.computeFrenetFrames(h,W),T=new k,_=new k,S=new k}u||(p=0,f=0,g=0,m=0);let I=o.extractPoints(c),L=I.shape,P=I.holes;!os.isClockWise(L)&&(L=L.reverse());for(let W=0,re=P.length;W<re;W++){let ne=P[W];os.isClockWise(ne)&&(P[W]=ne.reverse())}function D(W){let ne=10000000000000001e-36,Pe=W[0];for(let ye=1;ye<=W.length;ye++){let ke=ye%W.length,Ve=W[ke],Ze=Ve.x-Pe.x,ht=Ve.y-Pe.y,pt=Ze*Ze+ht*ht,V=Math.max(Math.abs(Ve.x),Math.abs(Ve.y),Math.abs(Pe.x),Math.abs(Pe.y)),Dt=ne*V*V;if(pt<=Dt){W.splice(ke,1),ye--;continue}Pe=Ve}}D(L),P.forEach(D);let R=P.length,H=L;for(let W=0;W<R;W++){let re=P[W];L=L.concat(re)}function q(W,re,ne){return re||gt("ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(re,ne)}let G=L.length;function J(W,re,ne){let Pe,ye,ke,Ve=W.x-re.x,Ze=W.y-re.y,ht=ne.x-W.x,pt=ne.y-W.y,V=Ve*Ve+Ze*Ze,Dt=Ve*pt-Ze*ht;if(Math.abs(Dt)>Number.EPSILON){let vt=Math.sqrt(V),xt=Math.sqrt(ht*ht+pt*pt),be=re.x-Ze/vt,qt=re.y+Ve/vt,nt=ne.x-pt/xt,Xe=ne.y+ht/xt,N=((nt-be)*pt-(Xe-qt)*ht)/(Ve*pt-Ze*ht);Pe=be+Ve*N-W.x,ye=qt+Ze*N-W.y;let E=Pe*Pe+ye*ye;if(E<=2)return new we(Pe,ye);ke=Math.sqrt(E/2)}else{let vt=!1;Ve>Number.EPSILON?ht>Number.EPSILON&&(vt=!0):Ve<-Number.EPSILON?ht<-Number.EPSILON&&(vt=!0):Math.sign(Ze)===Math.sign(pt)&&(vt=!0),vt?(Pe=-Ze,ye=Ve,ke=Math.sqrt(V)):(Pe=Ve,ye=Ze,ke=Math.sqrt(V/2))}return new we(Pe/ke,ye/ke)}let $=[];for(let W=0,re=H.length,ne=re-1,Pe=W+1;W<re;W++,ne++,Pe++)ne===re&&(ne=0),Pe===re&&(Pe=0),$[W]=J(H[W],H[ne],H[Pe]);let j=[],le,se=$.concat();for(let W=0,re=R;W<re;W++){let ne=P[W];le=[];for(let Pe=0,ye=ne.length,ke=ye-1,Ve=Pe+1;Pe<ye;Pe++,ke++,Ve++)ke===ye&&(ke=0),Ve===ye&&(Ve=0),le[Pe]=J(ne[Pe],ne[ke],ne[Ve]);j.push(le),se=se.concat(le)}let He;if(p===0)He=os.triangulateShape(H,P);else{let W=[],re=[];for(let ne=0;ne<p;ne++){let Pe=ne/p,ye=f*Math.cos(Pe*Math.PI/2),ke=g*Math.sin(Pe*Math.PI/2)+m;for(let Ve=0,Ze=H.length;Ve<Ze;Ve++){let ht=q(H[Ve],$[Ve],ke);Be(ht.x,ht.y,-ye),Pe===0&&W.push(ht)}for(let Ve=0,Ze=R;Ve<Ze;Ve++){let ht=P[Ve];le=j[Ve];let pt=[];for(let V=0,Dt=ht.length;V<Dt;V++){let vt=q(ht[V],le[V],ke);Be(vt.x,vt.y,-ye),Pe===0&&pt.push(vt)}Pe===0&&re.push(pt)}}He=os.triangulateShape(W,re)}let X=He.length,fe=g+m;for(let W=0;W<G;W++){let re=u?q(L[W],se[W],fe):L[W];M?(_.copy(w.normals[0]).multiplyScalar(re.x),T.copy(w.binormals[0]).multiplyScalar(re.y),S.copy(b[0]).add(_).add(T),Be(S.x,S.y,S.z)):Be(re.x,re.y,0)}for(let W=1;W<=h;W++)for(let re=0;re<G;re++){let ne=u?q(L[re],se[re],fe):L[re];M?(_.copy(w.normals[W]).multiplyScalar(ne.x),T.copy(w.binormals[W]).multiplyScalar(ne.y),S.copy(b[W]).add(_).add(T),Be(S.x,S.y,S.z)):Be(ne.x,ne.y,d/h*W)}for(let W=p-1;W>=0;W--){let re=W/p,ne=f*Math.cos(re*Math.PI/2),Pe=g*Math.sin(re*Math.PI/2)+m;for(let ye=0,ke=H.length;ye<ke;ye++){let Ve=q(H[ye],$[ye],Pe);Be(Ve.x,Ve.y,d+ne)}for(let ye=0,ke=P.length;ye<ke;ye++){let Ve=P[ye];le=j[ye];for(let Ze=0,ht=Ve.length;Ze<ht;Ze++){let pt=q(Ve[Ze],le[Ze],Pe);M?Be(pt.x,pt.y+b[h-1].y,b[h-1].x+ne):Be(pt.x,pt.y,d+ne)}}}xe(),Oe();function xe(){let W=i.length/3;if(u){let re=0,ne=G*re;for(let Pe=0;Pe<X;Pe++){let ye=He[Pe];_t(ye[2]+ne,ye[1]+ne,ye[0]+ne)}re=h+p*2,ne=G*re;for(let Pe=0;Pe<X;Pe++){let ye=He[Pe];_t(ye[0]+ne,ye[1]+ne,ye[2]+ne)}}else{for(let re=0;re<X;re++){let ne=He[re];_t(ne[2],ne[1],ne[0])}for(let re=0;re<X;re++){let ne=He[re];_t(ne[0]+G*h,ne[1]+G*h,ne[2]+G*h)}}n.addGroup(W,i.length/3-W,0)}function Oe(){let W=i.length/3,re=0;pe(H,re),re+=H.length;for(let ne=0,Pe=P.length;ne<Pe;ne++){let ye=P[ne];pe(ye,re),re+=ye.length}n.addGroup(W,i.length/3-W,1)}function pe(W,re){let ne=W.length;for(;--ne>=0;){let Pe=ne,ye=ne-1;ye<0&&(ye=W.length-1);for(let ke=0,Ve=h+p*2;ke<Ve;ke++){let Ze=G*ke,ht=G*(ke+1),pt=re+Pe+Ze,V=re+ye+Ze,Dt=re+ye+ht,vt=re+Pe+ht;Ke(pt,V,Dt,vt)}}}function Be(W,re,ne){l.push(W),l.push(re),l.push(ne)}function _t(W,re,ne){me(W),me(re),me(ne);let Pe=i.length/3,ye=v.generateTopUV(n,i,Pe-3,Pe-2,Pe-1);K(ye[0]),K(ye[1]),K(ye[2])}function Ke(W,re,ne,Pe){me(W),me(re),me(Pe),me(re),me(ne),me(Pe);let ye=i.length/3,ke=v.generateSideWallUV(n,i,ye-6,ye-3,ye-2,ye-1);K(ke[0]),K(ke[1]),K(ke[3]),K(ke[1]),K(ke[2]),K(ke[3])}function me(W){i.push(l[W*3+0]),i.push(l[W*3+1]),i.push(l[W*3+2])}function K(W){r.push(W.x),r.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return H_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Xc[i.type]().fromJSON(i)),new s(n,e.options)}},k_={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new we(r,a),new we(o,l),new we(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[i*3],f=e[i*3+1],g=e[i*3+2],m=e[r*3],p=e[r*3+1],x=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new we(a,1-l),new we(c,1-d),new we(u,1-g),new we(m,1-x)]:[new we(o,1-l),new we(h,1-d),new we(f,1-g),new we(p,1-x)]}};function H_(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var sl=class s extends tn{constructor(e=[new we(0,-.5),new we(.5,0),new we(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Rt(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new k,u=new we,f=new k,g=new k,m=new k,p=0,x=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,f.x=x*1,f.y=-p,f.z=x*0,m.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:p=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,f.x=x*1,f.y=-p,f.z=x*0,g.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),l.push(f.x,f.y,f.z),m.copy(g)}for(let v=0;v<=t;v++){let b=n+v*h*i,M=Math.sin(b),w=Math.cos(b);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*M,d.y=e[T].y,d.z=e[T].x*w,a.push(d.x,d.y,d.z),u.x=v/t,u.y=T/(e.length-1),o.push(u.x,u.y);let _=l[3*T+0]*M,S=l[3*T+1],I=l[3*T+0]*w;c.push(_,S,I)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let M=b+v*e.length,w=M,T=M+e.length,_=M+e.length+1,S=M+1;r.push(w,T,S),r.push(_,S,T)}this.setIndex(r),this.setAttribute("position",new Ct(a,3)),this.setAttribute("uv",new Ct(o,2)),this.setAttribute("normal",new Ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var rn=class s extends tn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],m=[],p=[];for(let x=0;x<h;x++){let v=x*u-a;for(let b=0;b<c;b++){let M=b*d-r;g.push(M,-v,0),m.push(0,0,1),p.push(b/o),p.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let b=v+c*x,M=v+c*(x+1),w=v+1+c*(x+1),T=v+1+c*x;f.push(b,M,T),f.push(M,w,T)}this.setIndex(f),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(m,3)),this.setAttribute("uv",new Ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},qa=class s extends tn{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/i,f=new k,g=new we;for(let m=0;m<=i;m++){for(let p=0;p<=n;p++){let x=r+p/n*a;f.x=d*Math.cos(x),f.y=d*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let m=0;m<i;m++){let p=m*(n+1);for(let x=0;x<n;x++){let v=x+p,b=v,M=v+n+1,w=v+n+2,T=v+1;o.push(b,M,T),o.push(M,w,T)}}this.setIndex(o),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(c,3)),this.setAttribute("uv",new Ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},zr=class s extends tn{constructor(e=new Ts([new we(0,.5),new we(-.5,-.5),new we(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ct(i,3)),this.setAttribute("normal",new Ct(r,3)),this.setAttribute("uv",new Ct(a,2));function c(h){let d=i.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;os.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,x=g.length;p<x;p++){let v=g[p];os.isClockWise(v)===!0&&(g[p]=v.reverse())}let m=os.triangulateShape(f,g);for(let p=0,x=g.length;p<x;p++){let v=g[p];f=f.concat(v)}for(let p=0,x=f.length;p<x;p++){let v=f[p];i.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,x=m.length;p<x;p++){let v=m[p],b=v[0]+d,M=v[1]+d,w=v[2]+d;n.push(b,M,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return G_(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function G_(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var _i=class s extends tn{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new k,u=new k,f=[],g=[],m=[],p=[];for(let x=0;x<=n;x++){let v=[],b=x/n,M=a+b*o,w=e*Math.cos(M),T=Math.sqrt(e*e-w*w),_=0;x===0&&a===0?_=.5/t:x===n&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let I=S/t,L=i+I*r;d.x=-T*Math.cos(L),d.y=w,d.z=T*Math.sin(L),g.push(d.x,d.y,d.z),u.copy(d).normalize(),m.push(u.x,u.y,u.z),p.push(I+_,1-b),v.push(c++)}h.push(v)}for(let x=0;x<n;x++)for(let v=0;v<t;v++){let b=h[x][v+1],M=h[x][v],w=h[x+1][v],T=h[x+1][v+1];(x!==0||a>0)&&f.push(b,M,T),(x!==n-1||l<Math.PI)&&f.push(M,w,T)}this.setIndex(f),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(m,3)),this.setAttribute("uv",new Ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ya=class s extends tn{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],u=new k,f=new k,g=new k;for(let m=0;m<=n;m++){let p=a+m/n*o;for(let x=0;x<=i;x++){let v=x/i*r;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(x/i),d.push(m/n)}}for(let m=1;m<=n;m++)for(let p=1;p<=i;p++){let x=(i+1)*m+p-1,v=(i+1)*(m-1)+p-1,b=(i+1)*(m-1)+p,M=(i+1)*m+p;l.push(x,v,M),l.push(v,b,M)}this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ws=class s extends tn{constructor(e=new Ys(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,l=new k,c=new we,h=new k,d=[],u=[],f=[],g=[];m(),this.setIndex(g),this.setAttribute("position",new Ct(d,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(f,2));function m(){for(let b=0;b<t;b++)p(b);p(r===!1?t:0),v(),x()}function p(b){h=e.getPointAt(b/t,h);let M=a.normals[b],w=a.binormals[b];for(let T=0;T<=i;T++){let _=T/i*Math.PI*2,S=Math.sin(_),I=-Math.cos(_);l.x=I*M.x+S*w.x,l.y=I*M.y+S*w.y,l.z=I*M.z+S*w.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function x(){for(let b=1;b<=t;b++)for(let M=1;M<=i;M++){let w=(i+1)*(b-1)+(M-1),T=(i+1)*b+(M-1),_=(i+1)*b+M,S=(i+1)*(b-1)+M;g.push(w,T,S),g.push(T,_,S)}}function v(){for(let b=0;b<=t;b++)for(let M=0;M<=i;M++)c.x=b/t,c.y=M/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Xc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function qr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(cm(i))i.isRenderTargetTexture?(mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(cm(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function ei(s){let e={};for(let t=0;t<s.length;t++){let n=qr(s[t]);for(let i in n)e[i]=n[i]}return e}function cm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function V_(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Qd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}var r0={clone:qr,merge:ei},W_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,X_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ni=class extends ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=W_,this.fragmentShader=X_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qr(e.uniforms),this.uniformsGroups=V_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new bt().setHex(i.value);break;case"v2":this.uniforms[n].value=new we().fromArray(i.value);break;case"v3":this.uniforms[n].value=new k().fromArray(i.value);break;case"v4":this.uniforms[n].value=new en().fromArray(i.value);break;case"m3":this.uniforms[n].value=new St().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Vt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},qc=class extends Ni{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$i=class extends ls{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$h,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Yc=class extends ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$c=class extends ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Aa(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Mc(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var pr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zc=class extends pr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pd,endingEnd:pd}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case md:r=e,o=2*t-n;break;case gd:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case md:a=e,l=2*n-t;break;case gd:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),m=g*g,p=m*g,x=-u*p+2*u*m-u*g,v=(1+u)*p+(-1.5-2*u)*m+(-.5+u)*g+1,b=(-1-f)*p+(1.5+f)*m+.5*g,M=f*p-f*m;for(let w=0;w!==o;++w)r[w]=x*a[h+w]+v*a[c+w]+b*a[l+w]+M*a[d+w];return r}},Jc=class extends pr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Kc=class extends pr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},jc=class extends pr{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(i-t),m=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*m+a[l+p]*g;return r}let u=o*2,f=e-1;for(let g=0;g!==o;++g){let m=a[c+g],p=a[l+g],x=f*u+g*2,v=d[x],b=d[x+1],M=e*u+g*2,w=h[M],T=h[M+1],_=Y_(n,t,v,w,i);r[g]=a0(_,m,b,T,p)}return r}};function a0(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function q_(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Y_(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=a0(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=q_(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Fi=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Aa(t,this.TimeBufferType),this.values=Aa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Aa(e.times,Array),values:Aa(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Mc(e.settings)&&(n.settings={inTangents:Aa(e.settings.inTangents,Array),outTangents:Aa(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new jc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Oo:t=this.InterpolantFactoryMethodDiscrete;break;case Uc:t=this.InterpolantFactoryMethodLinear;break;case Tc:t=this.InterpolantFactoryMethodSmooth;break;case fd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return mt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oo;case this.InterpolantFactoryMethodLinear:return Uc;case this.InterpolantFactoryMethodSmooth:return Tc;case this.InterpolantFactoryMethodBezier:return fd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Mc(this.settings)&&(hm(this.settings.inTangents,e),hm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Mc(this.settings)&&(um(this.settings.inTangents,e),um(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(gt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(gt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){gt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){gt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&N1(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){gt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Tc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let m=t[d+g];if(m!==t[u+g]||m!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Mc(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function hm(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function um(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Fi.prototype.ValueTypeName="";Fi.prototype.TimeBufferType=Float32Array;Fi.prototype.ValueBufferType=Float32Array;Fi.prototype.DefaultInterpolation=Uc;var mr=class extends Fi{constructor(e,t,n){super(e,t,n)}};mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=Oo;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Qc=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}};Qc.prototype.ValueTypeName="color";var eh=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}};eh.prototype.ValueTypeName="number";var th=class extends pr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)ys.slerpFlat(r,0,a,c-o,a,c,l);return r}},rl=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new th(this.times,this.values,this.getValueSize(),e)}};rl.prototype.ValueTypeName="quaternion";rl.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends Fi{constructor(e,t,n){super(e,t,n)}};gr.prototype.ValueTypeName="string";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=Oo;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var nh=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}};nh.prototype.ValueTypeName="vector";var ih=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},o0=new ih,sh=class{constructor(e){this.manager=e!==void 0?e:o0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sh.DEFAULT_MATERIAL_NAME="__DEFAULT";var rh=class extends Nn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var dd=new Vt,dm=new k,fm=new k,ah=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;dm.setFromMatrixPosition(e.matrixWorld),t.position.copy(dm),fm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){dd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(dd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===La||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(dd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sc=new k,bc=new ys,ms=new k,al=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sc,bc,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sc,bc,ms.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Sc,bc,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sc,bc,ms.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},lr=new k,pm=new we,mm=new we,$n=class extends al{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Na*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lr.x,lr.y).multiplyScalar(-e/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lr.x,lr.y).multiplyScalar(-e/lr.z)}getViewSize(e,t){return this.getViewBounds(e,pm,mm),t.subVectors(mm,pm)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Do*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ol=class extends al{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Md=class extends ah{constructor(){super(new ol(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kr=class extends rh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new Md}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ra=-90,Ca=1,$a=class extends Nn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new $n(Ra,Ca,e,t);i.layers=this.layers,this.add(i);let r=new $n(Ra,Ca,e,t);r.layers=this.layers,this.add(r);let a=new $n(Ra,Ca,e,t);a.layers=this.layers,this.add(a);let o=new $n(Ra,Ca,e,t);o.layers=this.layers,this.add(o);let l=new $n(Ra,Ca,e,t);l.layers=this.layers,this.add(l);let c=new $n(Ra,Ca,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Wi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===La)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},oh=class extends $n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ef="\\[\\]\\.:\\/",$_=new RegExp("["+ef+"]","g"),tf="[^"+ef+"]",Z_="[^"+ef.replace("\\.","")+"]",J_=/((?:WC+[\/:])*)/.source.replace("WC",tf),K_=/(WCOD+)?/.source.replace("WCOD",Z_),j_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tf),Q_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tf),ex=new RegExp("^"+J_+K_+j_+Q_+"$"),tx=["material","materials","bones","map"],Ec=["__proto__","constructor","prototype"],Sd=class{constructor(e,t,n){let i=n||on.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},on=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($_,"")}static parseTrackName(e){let t=ex.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);tx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){mt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ec.includes(n)||Ec.includes(t.objectIndex)||Ec.includes(i)||Ec.includes(r)){gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;gt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=Sd;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h3=new Float32Array(1);var lf=class lf{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};lf.prototype.isMatrix2=!0;var bd=lf,gm=new we,lh=class{constructor(e=new we(1/0,1/0),t=new we(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gm.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gm).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var ll=class{constructor(){this.type="ShapePath",this.color=new bt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new Or,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,a){return this.currentPath.bezierCurveTo(e,t,n,i,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,d=c.length;for(let u=0,f=d-1;u<d;f=u++){let g=c[u],m=c[f];g.y>l.y!=m.y>l.y&&l.x<(m.x-g.x)*(l.y-g.y)/(m.y-g.y)+g.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new we);if(e(h,l))return h;let d=h.y,u=[],f=l.length;for(let g=0;g<f;g++){let m=l[g],p=l[(g+1)%f];if(m.y>d!=p.y>d){let x=m.x+(d-m.y)*(p.x-m.x)/(p.y-m.y);u.push(x)}}return u.length>1&&(u.sort((g,m)=>g-m),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(mt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=os.area(c);if(h===0)continue;let d=new lh;for(let u=0;u<c.length;u++)d.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:t(c,d),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let d=l-1;d>=0;d--){let u=r[d];if(u.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Ts;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new Or;h.curves=l.subPath.curves,c.holes.push(h)}return a}};function nf(s,e,t,n){let i=nx(n);switch(t){case Gd:return s*e;case ph:return s*e/i.components*i.byteLength;case mh:return s*e/i.components*i.byteLength;case vr:return s*e*2/i.components*i.byteLength;case gh:return s*e*2/i.components*i.byteLength;case Vd:return s*e*3/i.components*i.byteLength;case us:return s*e*4/i.components*i.byteLength;case _h:return s*e*4/i.components*i.byteLength;case dl:case fl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case pl:case ml:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case vh:case Mh:return Math.max(s,16)*Math.max(e,8)/4;case xh:case yh:return Math.max(s,8)*Math.max(e,8)/2;case Sh:case bh:case Th:case wh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Eh:case gl:case Ah:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Rh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ch:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Dh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Fh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Uh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Oh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Bh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case zh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case kh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Hh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Gh:case Vh:case Wh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Xh:case qh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case _l:case Yh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nx(s){switch(s){case vi:case Bd:return{byteLength:1,components:1};case Ka:case zd:case hs:return{byteLength:2,components:1};case dh:case fh:return{byteLength:2,components:4};case cs:case uh:case di:return{byteLength:4,components:1};case kd:case Hd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function C0(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function ox(s){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=s.HALF_FLOAT;else if(h instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=s.SHORT;else if(h instanceof Uint32Array)g=s.UNSIGNED_INT;else if(h instanceof Int32Array)g=s.INT;else if(h instanceof Int8Array)g=s.BYTE;else if(h instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,d);else{u.sort(i);let f=0;for(let g=1;g<u.length;g++){let m=u[f],p=u[g];p.start<=m.start+m.count+1?m.count=Math.max(m.count,p.start+p.count-m.start):(++f,u[f]=p)}u.length=f+1;for(let g=0,m=u.length;g<m;g++){let p=u[g];s.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var lx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cx=`#ifdef USE_ALPHAHASH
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
#endif`,hx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ux=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,px=`#ifdef USE_AOMAP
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
#endif`,mx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gx=`#ifdef USE_BATCHING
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
#endif`,_x=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mx=`#ifdef USE_IRIDESCENCE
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
#endif`,Sx=`#ifdef USE_BUMPMAP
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
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ix=`#define PI 3.141592653589793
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
} // validated`,Lx=`vec3 transformedNormal = objectNormal;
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
#endif`,Dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ux=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ox="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zx=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$x=`#ifdef USE_GRADIENTMAP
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
}`,Zx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qx=`#ifdef USE_ANISOTROPY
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
#endif`,ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sv=`PhysicalMaterial material;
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
#endif`,rv=`uniform sampler2D dfgLUT;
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
}`,av=`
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
#endif`,ov=`#if defined( RE_IndirectDiffuse )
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
#endif`,lv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_v=`#if defined( USE_POINTS_UV )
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
#endif`,xv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bv=`#ifdef USE_MORPHTARGETS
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
#endif`,Ev=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pv=`#ifdef USE_NORMALMAP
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
#endif`,Iv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fv=`#ifdef OPAQUE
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
}`,Ov=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qv=`float getShadowMask() {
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
}`,Yv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$v=`#ifdef USE_SKINNING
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
#endif`,Zv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jv=`#ifdef USE_SKINNING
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
#endif`,Kv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ey=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ty=`#ifdef USE_TRANSMISSION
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
#endif`,ny=`#ifdef USE_TRANSMISSION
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ay=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,oy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ly=`uniform sampler2D t2D;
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
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hy=`uniform float backgroundBlurriness;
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
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`#include <common>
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
}`,py=`#if DEPTH_PACKING == 3200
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
}`,my=`#define DISTANCE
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
}`,gy=`#define DISTANCE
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
}`,_y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vy=`uniform float scale;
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
}`,yy=`uniform vec3 diffuse;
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
}`,My=`#include <common>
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
}`,Sy=`uniform vec3 diffuse;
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
}`,by=`#define LAMBERT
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
}`,Ey=`#define LAMBERT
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
}`,Ty=`#define MATCAP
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
}`,wy=`#define MATCAP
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
}`,Ay=`#define NORMAL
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
}`,Ry=`#define NORMAL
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
}`,Cy=`#define PHONG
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
}`,Py=`#define PHONG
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
}`,Iy=`#define STANDARD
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
}`,Ly=`#define STANDARD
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
}`,Dy=`#define TOON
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
}`,Ny=`#define TOON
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
}`,Fy=`uniform float size;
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
}`,Oy=`#include <common>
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
}`,By=`uniform vec3 color;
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
}`,zy=`uniform float rotation;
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
}`,ky=`uniform vec3 diffuse;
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
}`,Pt={alphahash_fragment:lx,alphahash_pars_fragment:cx,alphamap_fragment:hx,alphamap_pars_fragment:ux,alphatest_fragment:dx,alphatest_pars_fragment:fx,aomap_fragment:px,aomap_pars_fragment:mx,batching_pars_vertex:gx,batching_vertex:_x,begin_vertex:xx,beginnormal_vertex:vx,bsdfs:yx,iridescence_fragment:Mx,bumpmap_pars_fragment:Sx,clipping_planes_fragment:bx,clipping_planes_pars_fragment:Ex,clipping_planes_pars_vertex:Tx,clipping_planes_vertex:wx,color_fragment:Ax,color_pars_fragment:Rx,color_pars_vertex:Cx,color_vertex:Px,common:Ix,defaultnormal_vertex:Lx,displacementmap_pars_vertex:Dx,displacementmap_vertex:Nx,emissivemap_fragment:Fx,emissivemap_pars_fragment:Ux,colorspace_fragment:Ox,colorspace_pars_fragment:Bx,envmap_fragment:zx,envmap_common_pars_fragment:kx,envmap_pars_fragment:Hx,envmap_pars_vertex:Gx,envmap_physical_pars_fragment:Qx,envmap_vertex:Vx,fog_vertex:Wx,fog_pars_vertex:Xx,fog_fragment:qx,fog_pars_fragment:Yx,gradientmap_pars_fragment:$x,lightmap_pars_fragment:Zx,lights_lambert_fragment:Jx,lights_lambert_pars_fragment:Kx,lights_pars_begin:jx,lights_toon_fragment:ev,lights_toon_pars_fragment:tv,lights_phong_fragment:nv,lights_phong_pars_fragment:iv,lights_physical_fragment:sv,lights_physical_pars_fragment:rv,lights_fragment_begin:av,lights_fragment_maps:ov,lights_fragment_end:lv,lightprobes_pars_fragment:cv,logdepthbuf_fragment:hv,logdepthbuf_pars_fragment:uv,logdepthbuf_pars_vertex:dv,logdepthbuf_vertex:fv,map_fragment:pv,map_pars_fragment:mv,map_particle_fragment:gv,map_particle_pars_fragment:_v,metalnessmap_fragment:xv,metalnessmap_pars_fragment:vv,morphinstance_vertex:yv,morphcolor_vertex:Mv,morphnormal_vertex:Sv,morphtarget_pars_vertex:bv,morphtarget_vertex:Ev,normal_fragment_begin:Tv,normal_fragment_maps:wv,normal_pars_fragment:Av,normal_pars_vertex:Rv,normal_vertex:Cv,normalmap_pars_fragment:Pv,clearcoat_normal_fragment_begin:Iv,clearcoat_normal_fragment_maps:Lv,clearcoat_pars_fragment:Dv,iridescence_pars_fragment:Nv,opaque_fragment:Fv,packing:Uv,premultiplied_alpha_fragment:Ov,project_vertex:Bv,dithering_fragment:zv,dithering_pars_fragment:kv,roughnessmap_fragment:Hv,roughnessmap_pars_fragment:Gv,shadowmap_pars_fragment:Vv,shadowmap_pars_vertex:Wv,shadowmap_vertex:Xv,shadowmask_pars_fragment:qv,skinbase_vertex:Yv,skinning_pars_vertex:$v,skinning_vertex:Zv,skinnormal_vertex:Jv,specularmap_fragment:Kv,specularmap_pars_fragment:jv,tonemapping_fragment:Qv,tonemapping_pars_fragment:ey,transmission_fragment:ty,transmission_pars_fragment:ny,uv_pars_fragment:iy,uv_pars_vertex:sy,uv_vertex:ry,worldpos_vertex:ay,background_vert:oy,background_frag:ly,backgroundCube_vert:cy,backgroundCube_frag:hy,cube_vert:uy,cube_frag:dy,depth_vert:fy,depth_frag:py,distance_vert:my,distance_frag:gy,equirect_vert:_y,equirect_frag:xy,linedashed_vert:vy,linedashed_frag:yy,meshbasic_vert:My,meshbasic_frag:Sy,meshlambert_vert:by,meshlambert_frag:Ey,meshmatcap_vert:Ty,meshmatcap_frag:wy,meshnormal_vert:Ay,meshnormal_frag:Ry,meshphong_vert:Cy,meshphong_frag:Py,meshphysical_vert:Iy,meshphysical_frag:Ly,meshtoon_vert:Dy,meshtoon_frag:Ny,points_vert:Fy,points_frag:Uy,shadow_vert:Oy,shadow_frag:By,sprite_vert:zy,sprite_frag:ky},Ml=class extends Ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Yo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Li(5,5,5),r=new Ni({name:"CubemapFromEquirect",uniforms:qr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ui,blending:Hr});r.uniforms.tEquirect.value=t;let a=new $e(i,r),o=t.minFilter;return t.minFilter===Wr&&(t.minFilter=ci),new $a(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},jh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new $a(1,10,null),this._boxMesh=new $e(new Li(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===$s||e.mapping===xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=c0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=l0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=c0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=l0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Qh(s,e,t){return new Ml(s,{minFilter:Wr,generateMipmaps:e,type:hs,colorSpace:Bo,depthBuffer:t})}function to(s,e,t){return new Ni({name:s,uniforms:e,vertexShader:Pt.cube_vert,fragmentShader:t,side:ui,blending:Hr,depthTest:!1,depthWrite:!1})}function l0(s){return to(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function c0(s){return to(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Hy=256,h0=256,Gy=512,uf=class{constructor(e){this._cubeMapGenerator=new jh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(xl(6/r),16),Hy),o=Math.min(2*a,h0),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Qh(a,!1,!1),n.texture.minFilter=ci);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Vy());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===$s||e.mapping===xr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(xl(i),h0),Gy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Qh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Vy(){return to("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var We={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Ps={basic:{uniforms:ei([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:ei([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:ei([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:ei([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:ei([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new bt(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:ei([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:ei([We.points,We.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:ei([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:ei([We.common,We.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:ei([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:ei([We.sprite,We.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distance:{uniforms:ei([We.common,We.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distance_vert,fragmentShader:Pt.distance_frag},shadow:{uniforms:ei([We.lights,We.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};Ps.physical={uniforms:ei([Ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};var Jh={r:0,b:0,g:0},Wy=new Vt,P0=new St;P0.set(-1,0,0,0,1,0,0,0,1);function Xy(s,e,t,n,i,r){let a=new bt(0),o=i===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,g=null;function m(w){let T=w.isScene===!0?w.background:null;if(T&&T.isTexture){let _=T.mapping;(_===$s||_===xr||_===hl||_===ul)&&w.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(w):T=e.get(T)}return T}function p(w){let T=w.background,_=f.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(w,_));let S=w.backgroundBlurriness;if(_.texture!==T||_.version!==T.pmremVersion||_.blurriness!==S){let I=T.image;if(!(I&&(T.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new uf(s)),_.renderTarget=g.fromTexture(T,S,_.renderTarget),_.texture!==T&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),T.addEventListener("dispose",_.onTextureDispose),_.texture=T),_.version=T.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function x(w){let T=!1,_=m(w);_===null?b(a,o):_&&_.isColor&&(b(_,1),T=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(w,T){let _=m(T);_&&_.isCubeTexture?(c===void 0&&(c=new $e(new Li(1,1,1),new Ni({name:"BackgroundCubeMaterial",uniforms:qr(Ps.backgroundCube.uniforms),vertexShader:Ps.backgroundCube.vertexShader,fragmentShader:Ps.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wy.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(P0),c.material.toneMapped=Ut.getTransfer(_.colorSpace)!==Jt,(h!==_||d!==_.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new $e(new rn(2,2),new Ni({name:"BackgroundMaterial",uniforms:qr(Ps.background.uniforms),vertexShader:Ps.background.vertexShader,fragmentShader:Ps.background.fragmentShader,side:_r,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Ut.getTransfer(_.colorSpace)!==Jt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function b(w,T){w.getRGB(Jh,Qd(s)),t.buffers.color.setClear(Jh.r,Jh.g,Jh.b,T,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(w,T=1){a.set(w),o=T,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,b(a,o)},render:x,addToRenderList:v,dispose:M}}function qy(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(P,O,D,R,H){let q=!1,G=d(P,R,D,O);r!==G&&(r=G,c(r.object)),q=f(P,R,D,H),q&&g(P,R,D,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,M(P,O,D,R),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function d(P,O,D,R){let H=R.wireframe===!0,q=n[O.id];q===void 0&&(q={},n[O.id]=q);let G=P.isInstancedMesh===!0?P.id:0,J=q[G];J===void 0&&(J={},q[G]=J);let $=J[D.id];$===void 0&&($={},J[D.id]=$);let j=$[H];return j===void 0&&(j=u(l()),$[H]=j),j}function u(P){let O=[],D=[],R=[];for(let H=0;H<t;H++)O[H]=0,D[H]=0,R[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:D,attributeDivisors:R,object:P,attributes:{},index:null}}function f(P,O,D,R){let H=r.attributes,q=O.attributes,G=0,J=D.getAttributes();for(let $ in J)if(J[$].location>=0){let le=H[$],se=q[$];if(se===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(se=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(se=P.instanceColor)),le===void 0||le.attribute!==se||se&&le.data!==se.data)return!0;G++}return r.attributesNum!==G||r.index!==R}function g(P,O,D,R){let H={},q=O.attributes,G=0,J=D.getAttributes();for(let $ in J)if(J[$].location>=0){let le=q[$];le===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(le=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(le=P.instanceColor));let se={};se.attribute=le,le&&le.data&&(se.data=le.data),H[$]=se,G++}r.attributes=H,r.attributesNum=G,r.index=R}function m(){let P=r.newAttributes;for(let O=0,D=P.length;O<D;O++)P[O]=0}function p(P){x(P,0)}function x(P,O){let D=r.newAttributes,R=r.enabledAttributes,H=r.attributeDivisors;D[P]=1,R[P]===0&&(s.enableVertexAttribArray(P),R[P]=1),H[P]!==O&&(s.vertexAttribDivisor(P,O),H[P]=O)}function v(){let P=r.newAttributes,O=r.enabledAttributes;for(let D=0,R=O.length;D<R;D++)O[D]!==P[D]&&(s.disableVertexAttribArray(D),O[D]=0)}function b(P,O,D,R,H,q,G){G===!0?s.vertexAttribIPointer(P,O,D,H,q):s.vertexAttribPointer(P,O,D,R,H,q)}function M(P,O,D,R){m();let H=R.attributes,q=D.getAttributes(),G=O.defaultAttributeValues;for(let J in q){let $=q[J];if($.location>=0){let j=H[J];if(j===void 0&&(J==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),J==="instanceColor"&&P.instanceColor&&(j=P.instanceColor)),j!==void 0){let le=j.normalized,se=j.itemSize,He=e.get(j);if(He===void 0)continue;let X=He.buffer,fe=He.type,xe=He.bytesPerElement,Oe=fe===s.INT||fe===s.UNSIGNED_INT||j.gpuType===uh;if(j.isInterleavedBufferAttribute){let pe=j.data,Be=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,_t=j.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Ke=0;Ke<$.locationSize;Ke++)x($.location+Ke,pe.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ke=0;Ke<$.locationSize;Ke++)p($.location+Ke);s.bindBuffer(s.ARRAY_BUFFER,X);for(let Ke=0;Ke<$.locationSize;Ke++)b($.location+Ke,se/$.locationSize,fe,le,Be*xe,(_t+se/$.locationSize*Ke)*xe,Oe)}else{if(j.isInstancedBufferAttribute){for(let pe=0;pe<$.locationSize;pe++)x($.location+pe,j.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let pe=0;pe<$.locationSize;pe++)p($.location+pe);s.bindBuffer(s.ARRAY_BUFFER,X);for(let pe=0;pe<$.locationSize;pe++)b($.location+pe,se/$.locationSize,fe,le,se*xe,se/$.locationSize*pe*xe,Oe)}}else if(G!==void 0){let le=G[J];if(le!==void 0)switch(le.length){case 2:s.vertexAttrib2fv($.location,le);break;case 3:s.vertexAttrib3fv($.location,le);break;case 4:s.vertexAttrib4fv($.location,le);break;default:s.vertexAttrib1fv($.location,le)}}}}v()}function w(){I();for(let P in n){let O=n[P];for(let D in O){let R=O[D];for(let H in R){let q=R[H];for(let G in q)h(q[G].object),delete q[G];delete R[H]}}delete n[P]}}function T(P){if(n[P.id]===void 0)return;let O=n[P.id];for(let D in O){let R=O[D];for(let H in R){let q=R[H];for(let G in q)h(q[G].object),delete q[G];delete R[H]}}delete n[P.id]}function _(P){for(let O in n){let D=n[O];for(let R in D){let H=D[R];if(H[P.id]===void 0)continue;let q=H[P.id];for(let G in q)h(q[G].object),delete q[G];delete H[P.id]}}}function S(P){for(let O in n){let D=n[O],R=P.isInstancedMesh===!0?P.id:0,H=D[R];if(H!==void 0){for(let q in H){let G=H[q];for(let J in G)h(G[J].object),delete G[J];delete H[q]}delete D[R],Object.keys(D).length===0&&delete n[O]}}}function I(){L(),a=!0,r!==i&&(r=i,c(r.object))}function L(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:L,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:m,enableAttribute:p,disableUnusedAttributes:v}}function Yy(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $y(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==us&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===hs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==vi&&_!==di&&!S&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(mt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&mt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:M,maxSamples:w,samples:T}}function Zy(s){let e=this,t=null,n=0,i=!1,r=!1,a=new gi,o=new St,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,m=d.clipIntersection,p=d.clipShadows,x=s.get(d);if(!i||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,b=v*4,M=x.clippingState||null;l.value=M,M=h(g,u,b,f);for(let w=0;w!==b;++w)M[w]=t[w];x.clippingState=M,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let m=d!==null?d.length:0,p=null;if(m!==0){if(p=l.value,g!==!0||p===null){let x=f+m*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<x)&&(p=new Float32Array(x));for(let b=0,M=f;b!==m;++b,M+=4)a.copy(d[b]).applyMatrix4(v,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,p}}var u0=256,Jy=3,Ky=20,I0=256,L0=16,jy=3,Qy=new k,eM=new bt,Qa=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=Qy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,m=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(e.background=l.getClearColor(eM));let p=new $a(n,i,h);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=m,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(u0,xl(e))}_fromTexture(e,t){e.mapping===$s||e.mapping===xr?this._setSize(e.image.length===0?u0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Qh(e,!1,!1),n=Math.log2(e)-Jy;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=tM(),this._integrationMaterial=nM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/L0);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-jy)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(I0*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=iM());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function tM(){return to("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${I0}u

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
	`)}function nM(){return to("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:L0}},`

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
	`)}function iM(){return to("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ky}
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
	`)}function sM(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===hl||f===ul)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let m=new Ml(g.height);return m.fromEquirectangularTexture(s,u),e.set(u,m),u.addEventListener("dispose",c),o(m.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===hl||f===ul,m=f===$s||f===xr;if(g||m){let p=t.get(u),x=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Qa(s)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return g&&v&&v.height>0||m&&v&&l(v)?(n===null&&(n=new Qa(s)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===hl?u.mapping=$s:f===ul&&(u.mapping=xr),u}function l(u){let f=0,g=6;for(let m=0;m<g;m++)u[m]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function rM(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&_s("WebGLRenderer: "+n+" extension not supported."),i}}}function aM(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);let m=r.get(g);m&&(e.remove(m),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,m){return i[m.id]!==void 0||(m.addEventListener("dispose",o),i[m.id]=new WeakRef(m),a.register(m,m.id,m),t.memory.geometries++),m}function h(g){let m=g.attributes;for(let p in m)e.update(m[p],s.ARRAY_BUFFER)}function d(g){let m=g.index,p=g.attributes.position,x=0;if(p===void 0)return;let v=m!==null?m.count:p.count-1,b=p.count>=65535?za:Ba,M=new b(Math.ceil(v/3)*6,1),w=M.array;if(m!==null){let _=m.array;x=m.version;for(let S=0,I=0;S<v;S+=3){let L=_[S+0],P=_[S+1],O=_[S+2];w[I++]=L,w[I++]=P,w[I++]=P,w[I++]=O,w[I++]=O,w[I++]=L}}else{x=p.version;for(let _=0,S=0;_<v;_+=3){let I=_+0,L=_+1,P=_+2;w[S++]=I,w[S++]=L,w[S++]=L,w[S++]=P,w[S++]=P,w[S++]=I}}M.version=x;let T=r.get(g);T&&e.remove(T),r.set(g,M)}function u(g){let m=r.get(g);if(m){let p=g.index;p!==null&&m.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in i){let m=i[g].deref();m!==void 0&&l(m)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function oM(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let m=0;for(let p=0;p<f;p++)m+=u[p];t.update(m,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function lM(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:gt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function cM(s,e,t){let n=new WeakMap,i=new en;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let I=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),m===!0&&(b=3);let M=o.attributes.position.count*b,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*w*4*d),_=new Go(T,M,w,d);_.type=di,_.needsUpdate=!0;let S=b*4;for(let L=0;L<d;L++){let P=p[L],O=x[L],D=v[L],R=M*w*4*L;for(let H=0;H<P.count;H++){let q=H*S;f===!0&&(i.fromBufferAttribute(P,H),T[R+q+0]=i.x,T[R+q+1]=i.y,T[R+q+2]=i.z,T[R+q+3]=0),g===!0&&(i.fromBufferAttribute(O,H),T[R+q+4]=i.x,T[R+q+5]=i.y,T[R+q+6]=i.z,T[R+q+7]=0),m===!0&&(i.fromBufferAttribute(D,H),T[R+q+8]=i.x,T[R+q+9]=i.y,T[R+q+10]=i.z,T[R+q+11]=D.itemSize===4?i.w:1)}}u={count:d,texture:_,size:new we(M,w)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let m=0;m<c.length;m++)f+=c[m];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function hM(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var uM={[Pd]:"LINEAR_TONE_MAPPING",[Id]:"REINHARD_TONE_MAPPING",[Ld]:"CINEON_TONE_MAPPING",[Vr]:"ACES_FILMIC_TONE_MAPPING",[Nd]:"AGX_TONE_MAPPING",[Fd]:"NEUTRAL_TONE_MAPPING",[Dd]:"CUSTOM_TONE_MAPPING"};function dM(s,e,t,n,i,r){let a=new Ii(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new tn;h.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ct([0,2,0,0,2,0],2));let d=new qc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new $e(h,d),f=new ol(-1,1,1,-1,0,1),g=null,m=null,p=!1,x,v=null,b=[],M=!1,w=performance.now();this.setSize=function(T,_){a.setSize(T,_),o!==null&&o.setSize(T,_),l!==null&&l.setSize(T,_);for(let S=0;S<b.length;S++){let I=b[S];I.setSize&&I.setSize(T,_)}},this.setEffects=function(T){b=T,M=b.length>0&&b[0].isRenderPass===!0;let _=a.width,S=a.height;b.length>0&&o===null&&(o=new Ii(_,S,{type:hs,depthBuffer:!1,stencilBuffer:!1}),l=new Ii(_,S,{type:hs,depthBuffer:!1,stencilBuffer:!1}));let I=i===!0&&b.some(L=>L.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new qs(_,S),r===!0&&(c.format=Rs,c.type=Xr)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let L=0;L<b.length;L++){let P=b[L];P.setSize&&P.setSize(_,S),I&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(T,_){if(p||T.toneMapping===As&&b.length===0)return!1;if(v=_,_!==null){let S=_.width,I=_.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return M===!1&&T.setRenderTarget(a),x=T.toneMapping,T.toneMapping=As,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=x,p=!0;let _=performance.now(),S=(_-w)/1e3;w=_;let I=a,L=o;for(let P=0;P<b.length;P++){let O=b[P];O.enabled!==!1&&(O.render(T,L,I,S),O.needsSwap!==!1&&(I=L,L=L===o?l:o))}if(g!==T.outputColorSpace||m!==T.toneMapping){g=T.outputColorSpace,m=T.toneMapping,d.defines={},Ut.getTransfer(g)===Jt&&(d.defines.SRGB_TRANSFER="");let P=uM[m];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,T.setRenderTarget(v),T.render(u,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var D0=new Bn,N0=new qs(1,1),F0=new $o(1),U0=new Go,O0=new zc,B0=new Yo,d0=[],f0=[],p0=new Float32Array(16),m0=new Float32Array(9),g0=new Float32Array(4);function no(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=d0[i];if(r===void 0&&(r=new Float32Array(i),d0[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function zn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function kn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function eu(s,e){let t=f0[e];t===void 0&&(t=new Int32Array(e),f0[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function fM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function pM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;s.uniform2fv(this.addr,e),kn(t,e)}}function mM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zn(t,e))return;s.uniform3fv(this.addr,e),kn(t,e)}}function gM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;s.uniform4fv(this.addr,e),kn(t,e)}}function _M(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),kn(t,e)}else{if(zn(t,n))return;g0.set(n),s.uniformMatrix2fv(this.addr,!1,g0),kn(t,n)}}function xM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),kn(t,e)}else{if(zn(t,n))return;m0.set(n),s.uniformMatrix3fv(this.addr,!1,m0),kn(t,n)}}function vM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),kn(t,e)}else{if(zn(t,n))return;p0.set(n),s.uniformMatrix4fv(this.addr,!1,p0),kn(t,n)}}function yM(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function MM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;s.uniform2iv(this.addr,e),kn(t,e)}}function SM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zn(t,e))return;s.uniform3iv(this.addr,e),kn(t,e)}}function bM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;s.uniform4iv(this.addr,e),kn(t,e)}}function EM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function TM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;s.uniform2uiv(this.addr,e),kn(t,e)}}function wM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zn(t,e))return;s.uniform3uiv(this.addr,e),kn(t,e)}}function AM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;s.uniform4uiv(this.addr,e),kn(t,e)}}function tu(s){return s.version===0&&(s.compareFunction=qd,s.needsUpdate=!0),s}function RM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=tu(N0):r=D0,t.setTexture2D(e||r,i)}function CM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||O0,i)}function PM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=tu(F0):r=B0,t.setTextureCube(e||r,i)}function IM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||U0,i)}function LM(s){switch(s){case 5126:return fM;case 35664:return pM;case 35665:return mM;case 35666:return gM;case 35674:return _M;case 35675:return xM;case 35676:return vM;case 5124:case 35670:return yM;case 35667:case 35671:return MM;case 35668:case 35672:return SM;case 35669:case 35673:return bM;case 5125:return EM;case 36294:return TM;case 36295:return wM;case 36296:return AM;case 35678:case 36198:case 36298:case 36306:case 35682:return RM;case 35679:case 36299:case 36307:return CM;case 35680:case 36300:case 36308:case 36293:return PM;case 36289:case 36303:case 36311:case 36292:return IM}}function DM(s,e){s.uniform1fv(this.addr,e)}function NM(s,e){let t=no(e,this.size,2);s.uniform2fv(this.addr,t)}function FM(s,e){let t=no(e,this.size,3);s.uniform3fv(this.addr,t)}function UM(s,e){let t=no(e,this.size,4);s.uniform4fv(this.addr,t)}function OM(s,e){let t=no(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function BM(s,e){let t=no(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function zM(s,e){let t=no(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function kM(s,e){s.uniform1iv(this.addr,e)}function HM(s,e){s.uniform2iv(this.addr,e)}function GM(s,e){s.uniform3iv(this.addr,e)}function VM(s,e){s.uniform4iv(this.addr,e)}function WM(s,e){s.uniform1uiv(this.addr,e)}function XM(s,e){s.uniform2uiv(this.addr,e)}function qM(s,e){s.uniform3uiv(this.addr,e)}function YM(s,e){s.uniform4uiv(this.addr,e)}function $M(s,e,t){let n=this.cache,i=e.length,r=eu(t,i);zn(n,r)||(s.uniform1iv(this.addr,r),kn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=tu(N0):a=D0;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function ZM(s,e,t){let n=this.cache,i=e.length,r=eu(t,i);zn(n,r)||(s.uniform1iv(this.addr,r),kn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||O0,r[a])}function JM(s,e,t){let n=this.cache,i=e.length,r=eu(t,i);zn(n,r)||(s.uniform1iv(this.addr,r),kn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=tu(F0):a=B0;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function KM(s,e,t){let n=this.cache,i=e.length,r=eu(t,i);zn(n,r)||(s.uniform1iv(this.addr,r),kn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||U0,r[a])}function jM(s){switch(s){case 5126:return DM;case 35664:return NM;case 35665:return FM;case 35666:return UM;case 35674:return OM;case 35675:return BM;case 35676:return zM;case 5124:case 35670:return kM;case 35667:case 35671:return HM;case 35668:case 35672:return GM;case 35669:case 35673:return VM;case 5125:return WM;case 36294:return XM;case 36295:return qM;case 36296:return YM;case 35678:case 36198:case 36298:case 36306:case 35682:return $M;case 35679:case 36299:case 36307:return ZM;case 35680:case 36300:case 36308:case 36293:return JM;case 36289:case 36303:case 36311:case 36292:return KM}}var df=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=LM(t.type)}},ff=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jM(t.type)}},pf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},cf=/(\w+)(\])?(\[|\.)?/g;function _0(s,e){s.seq.push(e),s.map[e.id]=e}function QM(s,e,t){let n=s.name,i=n.length;for(cf.lastIndex=0;;){let r=cf.exec(n),a=cf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){_0(t,c===void 0?new df(o,s,e):new ff(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new pf(o),_0(t,d)),t=d}}}var ja=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);QM(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function x0(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var e2=37297,t2=0;function n2(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var v0=new St;function i2(s){Ut._getMatrix(v0,Ut.workingColorSpace,s);let e=`mat3( ${v0.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(s)){case zo:return[e,"LinearTransferOETF"];case Jt:return[e,"sRGBTransferOETF"];default:return mt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function y0(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+n2(s.getShaderSource(e),o)}else return r}function s2(s,e){let t=i2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var r2={[Pd]:"Linear",[Id]:"Reinhard",[Ld]:"Cineon",[Vr]:"ACESFilmic",[Nd]:"AgX",[Fd]:"Neutral",[Dd]:"Custom"};function a2(s,e){let t=r2[e];return t===void 0?(mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Kh=new k;function o2(){Ut.getLuminanceCoefficients(Kh);let s=Kh.x.toFixed(4),e=Kh.y.toFixed(4),t=Kh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yl).join(`
`)}function c2(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function h2(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function yl(s){return s!==""}function M0(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function S0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var u2=/^[ \t]*#include +<([\w\d./]+)>/gm;function mf(s){return s.replace(u2,d2)}function d2(s,e){let t=Pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return mf(t)}var f2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function b0(s){return s.replace(f2,p2)}function p2(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function E0(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var m2={[cl]:"SHADOWMAP_TYPE_PCF",[Za]:"SHADOWMAP_TYPE_VSM"};function g2(s){return m2[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _2={[xr]:"ENVMAP_MODE_REFRACTION"};function x2(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":_2[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var v2={[Cd]:"ENVMAP_BLENDING_MULTIPLY",[Bm]:"ENVMAP_BLENDING_MIX",[zm]:"ENVMAP_BLENDING_ADD"};function y2(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":v2[s.combine]||"ENVMAP_BLENDING_NONE"}function M2(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=g2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=x2(t),d=y2(t),u=l2(t),f=c2(r),g=i.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(yl).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(yl).join(`
`),p.length>0&&(p+=`
`)):(m=[E0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yl).join(`
`),p=[E0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==As?"#define TONE_MAPPING":"",t.toneMapping!==As?Pt.tonemapping_pars_fragment:"",t.toneMapping!==As?a2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,s2("linearToOutputTexel",t.outputColorSpace),o2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yl).join(`
`)),a=mf(a),a=M0(a,t),a=S0(a,t),o=mf(o),o=M0(o,t),o=S0(o,t),a=b0(a),o=b0(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===$d?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$d?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=x+m+a,b=x+p+o,M=x0(i,i.VERTEX_SHADER,v),w=x0(i,i.FRAGMENT_SHADER,b);i.attachShader(g,M),i.attachShader(g,w),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(L){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(g)||"",O=i.getShaderInfoLog(M)||"",D=i.getShaderInfoLog(w)||"",R=P.trim(),H=O.trim(),q=D.trim(),G=!0,J=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,M,w);else{let $=y0(i,M,"vertex"),j=y0(i,w,"fragment");gt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+R+`
`+$+`
`+j)}else R!==""?mt("WebGLProgram: Program Info Log:",R):(H===""||q==="")&&(J=!1);J&&(L.diagnostics={runnable:G,programLog:R,vertexShader:{log:H,prefix:m},fragmentShader:{log:q,prefix:p}})}i.deleteShader(M),i.deleteShader(w),_=new ja(i,g),S=h2(i,g)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(g,e2)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=t2++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=w,this}var S2=0,gf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _f(e),t.set(e,n)),n}},_f=class{constructor(e){this.id=S2++,this.code=e,this.usedTimes=0}};function b2(s){return s===vr||s===gl||s===_l}function E2(s,e,t,n,i,r){let a=new Vo,o=new gf,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,S,I,L,P,O){let D=L.fog,R=P.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=e.get(_.envMap||H,q),J=u[_.type],$=n.precision;_.precision!==null&&($=n.getMaxPrecision(_.precision),$!==_.precision&&mt("WebGLProgram.getParameters:",_.precision,"not supported, using",$,"instead."));let j=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,le=j!==void 0?j.length:0,se=0;R.morphAttributes.position!==void 0&&(se=1),R.morphAttributes.normal!==void 0&&(se=2),R.morphAttributes.color!==void 0&&(se=3);let He,X,fe,xe;if(J){let ze=Ps[J];He=ze.vertexShader,X=ze.fragmentShader}else{He=_.vertexShader,X=_.fragmentShader;let ze=o.getVertexShaderStage(_),tt=o.getFragmentShaderStage(_);o.update(_,ze,tt),fe=ze.id,xe=tt.id}let Oe=s.getRenderTarget(),pe=s.state.buffers.depth.getReversed(),Be=P.isInstancedMesh===!0,_t=P.isBatchedMesh===!0,Ke=!!_.map,me=!!_.matcap,K=!!G,W=K&&G.isPMREMTexture===!0,re=!!_.aoMap,ne=!!_.lightMap,Pe=!!_.bumpMap&&_.wireframe===!1,ye=!!_.normalMap,ke=!!_.displacementMap,Ve=!!_.emissiveMap,Ze=!!_.metalnessMap,ht=!!_.roughnessMap,pt=_.anisotropy>0,V=_.clearcoat>0,Dt=_.diffuseRoughness>0,vt=_.dispersion>0,xt=_.retroreflectivity>0,be=_.iridescence>0,qt=_.sheen>0,nt=_.transmission>0,Xe=pt&&!!_.anisotropyMap,N=V&&!!_.clearcoatMap,E=V&&!!_.clearcoatNormalMap,Z=V&&!!_.clearcoatRoughnessMap,Me=Dt&&!!_.diffuseRoughnessMap,ue=be&&!!_.iridescenceMap,Ne=be&&!!_.iridescenceThicknessMap,De=qt&&!!_.sheenColorMap,ae=qt&&!!_.sheenRoughnessMap,te=!!_.specularMap,Ie=!!_.specularColorMap,qe=!!_.specularIntensityMap,z=nt&&!!_.transmissionMap,Q=nt&&!!_.thicknessMap,he=!!_.gradientMap,Ee=!!_.alphaMap,Fe=_.alphaTest>0,Ae=!!_.alphaHash,et=!!_.extensions,oe=As;_.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(oe=s.toneMapping);let rt=W?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ge={shaderID:J,shaderType:_.type,shaderName:_.name,vertexShader:He,fragmentShader:X,defines:_.defines,customVertexShaderID:fe,customFragmentShaderID:xe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:$,batching:_t,batchingColor:_t&&P._colorsTexture!==null,instancing:Be,instancingColor:Be&&P.instanceColor!==null,instancingMorph:Be&&P.morphTexture!==null,outputColorSpace:Oe===null?s.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:Ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ke,matcap:me,envMap:K,envMapMode:K&&G.mapping,envMapPMREM:W,envMapMaxLod:W?rt.length-1:null,envMapSize:W?rt[0].width:null,aoMap:re,lightMap:ne,bumpMap:Pe,normalMap:ye,displacementMap:ke,emissiveMap:Ve,normalMapObjectSpace:ye&&_.normalMapType===Gm,normalMapTangentSpace:ye&&_.normalMapType===$h,packedNormalMap:ye&&_.normalMapType===$h&&b2(_.normalMap.format),metalnessMap:Ze,roughnessMap:ht,anisotropy:pt,anisotropyMap:Xe,clearcoat:V,clearcoatMap:N,clearcoatNormalMap:E,clearcoatRoughnessMap:Z,diffuseRoughness:Dt,diffuseRoughnessMap:Me,dispersion:vt,retroreflection:xt,iridescence:be,iridescenceMap:ue,iridescenceThicknessMap:Ne,sheen:qt,sheenColorMap:De,sheenRoughnessMap:ae,specularMap:te,specularColorMap:Ie,specularIntensityMap:qe,transmission:nt,transmissionMap:z,thicknessMap:Q,gradientMap:he,opaque:_.transparent===!1&&_.blending===Ja&&_.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Fe,alphaHash:Ae,combine:_.combine,mapUv:Ke&&f(_.map.channel),aoMapUv:re&&f(_.aoMap.channel),lightMapUv:ne&&f(_.lightMap.channel),bumpMapUv:Pe&&f(_.bumpMap.channel),normalMapUv:ye&&f(_.normalMap.channel),displacementMapUv:ke&&f(_.displacementMap.channel),emissiveMapUv:Ve&&f(_.emissiveMap.channel),metalnessMapUv:Ze&&f(_.metalnessMap.channel),roughnessMapUv:ht&&f(_.roughnessMap.channel),anisotropyMapUv:Xe&&f(_.anisotropyMap.channel),clearcoatMapUv:N&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:De&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ae&&f(_.sheenRoughnessMap.channel),specularMapUv:te&&f(_.specularMap.channel),specularColorMapUv:Ie&&f(_.specularColorMap.channel),specularIntensityMapUv:qe&&f(_.specularIntensityMap.channel),transmissionMapUv:z&&f(_.transmissionMap.channel),thicknessMapUv:Q&&f(_.thicknessMap.channel),alphaMapUv:Ee&&f(_.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(ye||pt),vertexNormals:!!R.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!R.attributes.uv&&(Ke||Ee),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||R.attributes.normal===void 0&&ye===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:se,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(ze=>ze.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:oe,decodeVideoTexture:Ke&&_.map.isVideoTexture===!0&&Ut.getTransfer(_.map.colorSpace)===Jt,decodeVideoTextureEmissive:Ve&&_.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(_.emissiveMap.colorSpace)===Jt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===xi,flipSided:_.side===ui,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:et&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&_.extensions.multiDraw===!0||_t)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function m(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)S.push(I),S.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(p(S,_),x(S,_)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function x(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let S=u[_.type],I;if(S){let L=Ps[S];I=r0.clone(L.uniforms)}else I=_.uniforms;return I}function b(_,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new M2(s,S,_,i),c.push(I),h.set(S,I)),I}function M(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:b,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:T}}function T2(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function w2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function T0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function w0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,m,p,x){let v=s[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:m,renderOrder:u.renderOrder,z:p,group:x},s[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=g,v.materialVariant=a(u),v.groupOrder=m,v.renderOrder=u.renderOrder,v.z=p,v.group=x),e++,v}function l(u,f,g,m,p,x,v){v.reversedDepth===!0&&(p=-p);let b=o(u,f,g,m,p,x);g.transmission>0?n.push(b):g.transparent===!0?i.push(b):t.push(b)}function c(u,f,g,m,p,x){let v=o(u,f,g,m,p,x);g.transmission>0?n.unshift(v):g.transparent===!0?i.unshift(v):t.unshift(v)}function h(u,f){t.length>1&&t.sort(u||w2),n.length>1&&n.sort(f||T0),i.length>1&&i.sort(f||T0)}function d(){for(let u=e,f=s.length;u<f;u++){let g=s[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function A2(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new w0,s.set(n,[a])):i>=r.length?(a=new w0,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function R2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new bt};break;case"SpotLight":t={position:new k,direction:new k,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":t={color:new bt,position:new k,halfWidth:new k,halfHeight:new k};break}return s[e.id]=t,t}}}function C2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var P2=0;function I2(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function L2(s){let e=new R2,t=C2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new k,r=new Vt,a=new Vt;function o(c){let h=0,d=0,u=0,f=0,g=0,m=0,p=0,x=0,v=0,b=0,M=0,w=0,T=0,_=0,S=0,I=0;c.sort(I2);for(let P=0,O=c.length;P<O;P++){let D=c[P],R=D.color,H=D.intensity,q=D.distance,G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===vr?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=R.r*H,d+=R.g*H,u+=R.b*H;else if(D.isSunLight){let J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,j=t.get(D);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[g]=j,n.sunShadowMap[g]=G;let le=$.getViewportCount();for(let se=0;se<le;se++)n.sunShadowMatrix[m+se]=$.getMatrix(se),n.sunShadowCascade[m+se]=$._cascadeData[se];m+=le,g++}n.sun[f]=J,f++}else if(D.isDirectionalLight){let J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,j=t.get(D);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=D.shadow.matrix,w++}n.directional[p]=J,p++}else if(D.isSpotLight){let J=e.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(R).multiplyScalar(H),J.distance=q,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,n.spot[v]=J;let $=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,$.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[v]=$.matrix,D.castShadow){let j=t.get(D);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=G,_++}v++}else if(D.isRectAreaLight){let J=e.get(D);J.color.copy(R).multiplyScalar(H),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),n.rectArea[b]=J,b++}else if(D.isPointLight){let J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){let $=D.shadow,j=t.get(D);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,j.shadowCameraNear=$.camera.near,j.shadowCameraFar=$.camera.far,n.pointShadow[x]=j,n.pointShadowMap[x]=G,n.pointShadowMatrix[x]=D.shadow.matrix,T++}n.point[x]=J,x++}else if(D.isHemisphereLight){let J=e.get(D);J.skyColor.copy(D.color).multiplyScalar(H),J.groundColor.copy(D.groundColor).multiplyScalar(H),n.hemi[M]=J,M++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let L=n.hash;(L.sunLength!==f||L.directionalLength!==p||L.pointLength!==x||L.spotLength!==v||L.rectAreaLength!==b||L.hemiLength!==M||L.numSunShadows!==g||L.numDirectionalShadows!==w||L.numPointShadows!==T||L.numSpotShadows!==_||L.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=b,n.point.length=x,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,L.sunLength=f,L.directionalLength=p,L.pointLength=x,L.spotLength=v,L.rectAreaLength=b,L.hemiLength=M,L.numSunShadows=g,L.numDirectionalShadows=w,L.numPointShadows=T,L.numSpotShadows=_,L.numSpotMaps=S,n.version=P2++)}function l(c,h){let d=0,u=0,f=0,g=0,m=0,p=0,x=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let M=c[v];if(M.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(x),d++}else if(M.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(x),u++}else if(M.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(x),g++}else if(M.isRectAreaLight){let w=n.rectArea[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),a.identity(),r.copy(M.matrixWorld),r.premultiply(x),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),f++}else if(M.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(x),p++}}}return{setup:o,setupView:l,state:n}}function A0(s){let e=new L2(s),t=[],n=[],i=[];function r(d){h.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function D2(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new A0(s),e.set(i,[o])):r>=a.length?(o=new A0(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var N2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F2=`uniform sampler2D shadow_pass;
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
}`,U2=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],O2=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],R0=new Vt,vl=new k,hf=new k;function B2(s,e,t){let n=new ur,i=new we,r=new we,a=new en,o=new Yc,l=new $c,c={},h=t.maxTextureSize,d={[_r]:ui,[ui]:_r,[xi]:xi},u=new Ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:N2,fragmentShader:F2}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new tn;g.setAttribute("position",new Vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new $e(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cl;let x=this.type;this.render=function(T,_,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===vm&&(mt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cl);let I=s.getRenderTarget(),L=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Hr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let D=x!==this.type;D&&_.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(H=>H.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,H=T.length;R<H;R++){let q=T[R],G=q.shadow;if(G===void 0){mt("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let J=G.getFrameExtents();i.multiply(J),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/J.x),i.x=r.x*J.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/J.y),i.y=r.y*J.y,G.mapSize.y=r.y));let $=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=$,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Za){if(q.isPointLight){mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ii(i.x,i.y,{format:vr,type:hs,minFilter:ci,magFilter:ci,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new qs(i.x,i.y,di),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=xs,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=gn,G.map.depthTexture.magFilter=gn}else q.isPointLight?(G.map=new Ml(i.x),G.map.depthTexture=new $o(i.x,cs)):(G.map=new Ii(i.x,i.y),G.map.depthTexture=new qs(i.x,i.y,cs)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=xs,this.type===cl?(G.map.depthTexture.compareFunction=$?Xd:Wd,G.map.depthTexture.minFilter=ci,G.map.depthTexture.magFilter=ci):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=gn,G.map.depthTexture.magFilter=gn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);let j=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,S);let le=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let se=0;se<j;se++){let He=G.getCamera(se);if(q.isPointLight){let X=G.camera,fe=G.matrix,xe=q.distance||X.far;xe!==X.far&&(X.far=xe,X.updateProjectionMatrix()),vl.setFromMatrixPosition(q.matrixWorld),X.position.copy(vl),hf.copy(X.position),hf.add(U2[se]),X.up.copy(O2[se]),X.lookAt(hf),X.updateMatrixWorld(),fe.makeTranslation(-vl.x,-vl.y,-vl.z),R0.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),G._frustum.setFromProjectionMatrix(R0,X.coordinateSystem,X.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,se),s.clear();else{se===0&&(s.setRenderTarget(G.map),s.clear());let X=G.getViewport(se);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),O.viewport(a)}n=G.getFrustum(se),M(_,S,He,q,le,this.type)}G.isPointLightShadow!==!0&&this.type===Za&&v(G,S),G.needsUpdate=!1}x=this.type,p.needsUpdate=!1,s.setRenderTarget(I,L,P)};function v(T,_){let S=e.update(m);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ii(i.x,i.y,{format:vr,type:hs}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(_,null,S,u,m,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(_,null,S,f,m,null)}function b(T,_,S,I){let L=null,P=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)L=P;else if(L=S.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=L.uuid,D=_.uuid,R=c[O];R===void 0&&(R={},c[O]=R);let H=R[D];H===void 0&&(H=L.clone(),R[D]=H,_.addEventListener("dispose",w)),L=H}if(L.visible=_.visible,L.wireframe=_.wireframe,I===Za?L.side=_.shadowSide!==null?_.shadowSide:_.side:L.side=_.shadowSide!==null?_.shadowSide:d[_.side],L.alphaMap=_.alphaMap,L.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,L.map=_.map,L.clipShadows=_.clipShadows,L.clippingPlanes=_.clippingPlanes,L.clipIntersection=_.clipIntersection,L.displacementMap=_.displacementMap,L.displacementScale=_.displacementScale,L.displacementBias=_.displacementBias,L.wireframeLinewidth=_.wireframeLinewidth,L.linewidth=_.linewidth,S.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let O=s.properties.get(L);O.light=S}return L}function M(T,_,S,I,L,P){if(T.visible===!1)return;if(T.layers.test(L)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===Za)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let R=e.update(T),H=T.material;if(Array.isArray(H)){let q=R.groups;for(let G=0,J=q.length;G<J;G++){let $=q[G],j=H[$.materialIndex];if(j&&j.visible){let le=b(T,j,I,P);T.onBeforeShadow(s,T,_,S,R,le,$),s.renderBufferDirect(S,null,R,le,T,$),T.onAfterShadow(s,T,_,S,R,le,$)}}}else if(H.visible){let q=b(T,H,I,P);T.onBeforeShadow(s,T,_,S,R,q,null),s.renderBufferDirect(S,null,R,q,T,null),T.onAfterShadow(s,T,_,S,R,q,null)}}let D=T.children;for(let R=0,H=D.length;R<H;R++)M(D[R],_,S,I,L,P)}function w(T){T.target.removeEventListener("dispose",w);for(let S in c){let I=c[S],L=T.target.uuid;L in I&&(I[L].dispose(),delete I[L])}}}function z2(s,e){function t(){let z=!1,Q=new en,he=null,Ee=new en(0,0,0,0);return{setMask:function(Fe){he!==Fe&&!z&&(s.colorMask(Fe,Fe,Fe,Fe),he=Fe)},setLocked:function(Fe){z=Fe},setClear:function(Fe,Ae,et,oe,rt){rt===!0&&(Fe*=oe,Ae*=oe,et*=oe),Q.set(Fe,Ae,et,oe),Ee.equals(Q)===!1&&(s.clearColor(Fe,Ae,et,oe),Ee.copy(Q))},reset:function(){z=!1,he=null,Ee.set(-1,0,0,0)}}}function n(){let z=!1,Q=!1,he=null,Ee=null,Fe=null;return{setReversed:function(Ae){if(Q!==Ae){let et=e.get("EXT_clip_control");Ae?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),Q=Ae;let oe=Fe;Fe=null,this.setClear(oe)}},getReversed:function(){return Q},setTest:function(Ae){Ae?pe(s.DEPTH_TEST):Be(s.DEPTH_TEST)},setMask:function(Ae){he!==Ae&&!z&&(s.depthMask(Ae),he=Ae)},setFunc:function(Ae){if(Q&&(Ae=jm[Ae]),Ee!==Ae){switch(Ae){case Ac:s.depthFunc(s.NEVER);break;case Rc:s.depthFunc(s.ALWAYS);break;case Cc:s.depthFunc(s.LESS);break;case Ia:s.depthFunc(s.LEQUAL);break;case Pc:s.depthFunc(s.EQUAL);break;case Ic:s.depthFunc(s.GEQUAL);break;case Lc:s.depthFunc(s.GREATER);break;case Dc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ee=Ae}},setLocked:function(Ae){z=Ae},setClear:function(Ae){Fe!==Ae&&(Fe=Ae,Q&&(Ae=1-Ae),s.clearDepth(Ae))},reset:function(){z=!1,he=null,Ee=null,Fe=null,Q=!1}}}function i(){let z=!1,Q=null,he=null,Ee=null,Fe=null,Ae=null,et=null,oe=null,rt=null;return{setTest:function(Ge){z||(Ge?pe(s.STENCIL_TEST):Be(s.STENCIL_TEST))},setMask:function(Ge){Q!==Ge&&!z&&(s.stencilMask(Ge),Q=Ge)},setFunc:function(Ge,ze,tt){(he!==Ge||Ee!==ze||Fe!==tt)&&(s.stencilFunc(Ge,ze,tt),he=Ge,Ee=ze,Fe=tt)},setOp:function(Ge,ze,tt){(Ae!==Ge||et!==ze||oe!==tt)&&(s.stencilOp(Ge,ze,tt),Ae=Ge,et=ze,oe=tt)},setLocked:function(Ge){z=Ge},setClear:function(Ge){rt!==Ge&&(s.clearStencil(Ge),rt=Ge)},reset:function(){z=!1,Q=null,he=null,Ee=null,Fe=null,Ae=null,et=null,oe=null,rt=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],m=null,p=!1,x=null,v=null,b=null,M=null,w=null,T=null,_=null,S=new bt(0,0,0),I=0,L=!1,P=null,O=null,D=null,R=null,H=null,q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,J=0,$=s.getParameter(s.VERSION);$.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec($)[1]),G=J>=1):$.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),G=J>=2);let j=null,le={},se=s.getParameter(s.SCISSOR_BOX),He=s.getParameter(s.VIEWPORT),X=new en().fromArray(se),fe=new en().fromArray(He);function xe(z,Q,he,Ee){let Fe=new Uint8Array(4),Ae=s.createTexture();s.bindTexture(z,Ae),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let et=0;et<he;et++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,Ee,0,s.RGBA,s.UNSIGNED_BYTE,Fe):s.texImage2D(Q+et,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Fe);return Ae}let Oe={};Oe[s.TEXTURE_2D]=xe(s.TEXTURE_2D,s.TEXTURE_2D,1),Oe[s.TEXTURE_CUBE_MAP]=xe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[s.TEXTURE_2D_ARRAY]=xe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Oe[s.TEXTURE_3D]=xe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(s.DEPTH_TEST),a.setFunc(Ia),ye(!1),ke(Ed),pe(s.CULL_FACE),ne(Hr);function pe(z){h[z]!==!0&&(s.enable(z),h[z]=!0)}function Be(z){h[z]!==!1&&(s.disable(z),h[z]=!1)}function _t(z,Q){return z===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===Q&&u[s.READ_FRAMEBUFFER]===Q?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Q),u[s.DRAW_FRAMEBUFFER]=Q,u[s.READ_FRAMEBUFFER]=Q,!0):u[z]===Q?!1:(s.bindFramebuffer(z,Q),u[z]=Q,!0)}function Ke(z){return z===s.FRAMEBUFFER&&(z=s.DRAW_FRAMEBUFFER),u[z]||null}function me(z,Q){let he=g,Ee=!1;if(z){he=f.get(Q),he===void 0&&(he=[],f.set(Q,he));let Fe=z.textures;if(he.length!==Fe.length||he[0]!==s.COLOR_ATTACHMENT0){for(let Ae=0,et=Fe.length;Ae<et;Ae++)he[Ae]=s.COLOR_ATTACHMENT0+Ae;he.length=Fe.length,Ee=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,Ee=!0);Ee&&s.drawBuffers(he)}function K(z){return m!==z?(s.useProgram(z),m=z,!0):!1}let W={[Gr]:s.FUNC_ADD,[Mm]:s.FUNC_SUBTRACT,[Sm]:s.FUNC_REVERSE_SUBTRACT};W[bm]=s.MIN,W[Em]=s.MAX;let re={[Tm]:s.ZERO,[wm]:s.ONE,[Am]:s.SRC_COLOR,[Ad]:s.SRC_ALPHA,[Dm]:s.SRC_ALPHA_SATURATE,[Im]:s.DST_COLOR,[Cm]:s.DST_ALPHA,[Rm]:s.ONE_MINUS_SRC_COLOR,[Rd]:s.ONE_MINUS_SRC_ALPHA,[Lm]:s.ONE_MINUS_DST_COLOR,[Pm]:s.ONE_MINUS_DST_ALPHA,[Nm]:s.CONSTANT_COLOR,[Fm]:s.ONE_MINUS_CONSTANT_COLOR,[Um]:s.CONSTANT_ALPHA,[Om]:s.ONE_MINUS_CONSTANT_ALPHA};function ne(z,Q,he,Ee,Fe,Ae,et,oe,rt,Ge){if(z===Hr){p===!0&&(Be(s.BLEND),p=!1);return}if(p===!1&&(pe(s.BLEND),p=!0),z!==ym){if(z!==x||Ge!==L){if((v!==Gr||w!==Gr)&&(s.blendEquation(s.FUNC_ADD),v=Gr,w=Gr),Ge)switch(z){case Ja:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zi:s.blendFunc(s.ONE,s.ONE);break;case Td:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wd:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:gt("WebGLState: Invalid blending: ",z);break}else switch(z){case Ja:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Td:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wd:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",z);break}b=null,M=null,T=null,_=null,S.set(0,0,0),I=0,x=z,L=Ge}return}Fe=Fe||Q,Ae=Ae||he,et=et||Ee,(Q!==v||Fe!==w)&&(s.blendEquationSeparate(W[Q],W[Fe]),v=Q,w=Fe),(he!==b||Ee!==M||Ae!==T||et!==_)&&(s.blendFuncSeparate(re[he],re[Ee],re[Ae],re[et]),b=he,M=Ee,T=Ae,_=et),(oe.equals(S)===!1||rt!==I)&&(s.blendColor(oe.r,oe.g,oe.b,rt),S.copy(oe),I=rt),x=z,L=!1}function Pe(z,Q){z.side===xi?Be(s.CULL_FACE):pe(s.CULL_FACE);let he=z.side===ui;Q&&(he=!he),ye(he),z.blending===Ja&&z.transparent===!1?ne(Hr):ne(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let Ee=z.stencilWrite;o.setTest(Ee),Ee&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ze(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?pe(s.SAMPLE_ALPHA_TO_COVERAGE):Be(s.SAMPLE_ALPHA_TO_COVERAGE)}function ye(z){P!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),P=z)}function ke(z){z!==_m?(pe(s.CULL_FACE),z!==O&&(z===Ed?s.cullFace(s.BACK):z===xm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Be(s.CULL_FACE),O=z}function Ve(z){z!==D&&(G&&s.lineWidth(z),D=z)}function Ze(z,Q,he){z?(pe(s.POLYGON_OFFSET_FILL),(R!==Q||H!==he)&&(R=Q,H=he,a.getReversed()&&(Q=-Q,he=-he),s.polygonOffset(Q,he))):Be(s.POLYGON_OFFSET_FILL)}function ht(z){z?pe(s.SCISSOR_TEST):Be(s.SCISSOR_TEST)}function pt(z){z===void 0&&(z=s.TEXTURE0+q-1),j!==z&&(s.activeTexture(z),j=z)}function V(z,Q,he){he===void 0&&(j===null?he=s.TEXTURE0+q-1:he=j);let Ee=le[he];Ee===void 0&&(Ee={type:void 0,texture:void 0},le[he]=Ee),(Ee.type!==z||Ee.texture!==Q)&&(j!==he&&(s.activeTexture(he),j=he),s.bindTexture(z,Q||Oe[z]),Ee.type=z,Ee.texture=Q)}function Dt(){let z=le[j];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function vt(){try{s.compressedTexImage2D(...arguments)}catch(z){gt("WebGLState:",z)}}function xt(){try{s.compressedTexImage3D(...arguments)}catch(z){gt("WebGLState:",z)}}function be(){try{s.texSubImage2D(...arguments)}catch(z){gt("WebGLState:",z)}}function qt(){try{s.texSubImage3D(...arguments)}catch(z){gt("WebGLState:",z)}}function nt(){try{s.compressedTexSubImage2D(...arguments)}catch(z){gt("WebGLState:",z)}}function Xe(){try{s.compressedTexSubImage3D(...arguments)}catch(z){gt("WebGLState:",z)}}function N(){try{s.texStorage2D(...arguments)}catch(z){gt("WebGLState:",z)}}function E(){try{s.texStorage3D(...arguments)}catch(z){gt("WebGLState:",z)}}function Z(){try{s.texImage2D(...arguments)}catch(z){gt("WebGLState:",z)}}function Me(){try{s.texImage3D(...arguments)}catch(z){gt("WebGLState:",z)}}function ue(z){return d[z]!==void 0?d[z]:s.getParameter(z)}function Ne(z,Q){d[z]!==Q&&(s.pixelStorei(z,Q),d[z]=Q)}function De(z){X.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),X.copy(z))}function ae(z){fe.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),fe.copy(z))}function te(z,Q){let he=c.get(Q);he===void 0&&(he=new WeakMap,c.set(Q,he));let Ee=he.get(z);Ee===void 0&&(Ee=s.getUniformBlockIndex(Q,z.name),s.uniformBlockBinding(Q,Ee,Ee),he.set(z,Ee))}function Ie(z,Q,he){let Fe=c.get(Q).get(z);l[Fe]!==he&&(s.bindBufferBase(s.UNIFORM_BUFFER,Fe,he),l[Fe]=he)}function qe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,le={},u={},l={},f=new WeakMap,g=[],m=null,p=!1,x=null,v=null,b=null,M=null,w=null,T=null,_=null,S=new bt(0,0,0),I=0,L=!1,P=null,O=null,D=null,R=null,H=null,X.set(0,0,s.canvas.width,s.canvas.height),fe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:Be,bindFramebuffer:_t,getBoundFramebuffer:Ke,drawBuffers:me,useProgram:K,setBlending:ne,setMaterial:Pe,setFlipSided:ye,setCullFace:ke,setLineWidth:Ve,setPolygonOffset:Ze,setScissorTest:ht,activeTexture:pt,bindTexture:V,unbindTexture:Dt,compressedTexImage2D:vt,compressedTexImage3D:xt,texImage2D:Z,texImage3D:Me,pixelStorei:Ne,getParameter:ue,updateUBOMapping:te,uniformBlockBinding:Ie,texStorage2D:N,texStorage3D:E,texSubImage2D:be,texSubImage3D:qt,compressedTexSubImage2D:nt,compressedTexSubImage3D:Xe,scissor:De,viewport:ae,reset:qe}}function k2(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,m=new FinalizationRegistry(N=>g.delete(N)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,E){return p?new OffscreenCanvas(N,E):ko("canvas")}function v(N,E,Z){let Me=1,ue=Xe(N);if((ue.width>Z||ue.height>Z)&&(Me=Z/Math.max(ue.width,ue.height)),Me<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Ne=Math.floor(Me*ue.width),De=Math.floor(Me*ue.height);u===void 0&&(u=x(Ne,De));let ae=E?x(Ne,De):u;return ae.width=Ne,ae.height=De,ae.getContext("2d").drawImage(N,0,0,Ne,De),mt("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Ne+"x"+De+")."),ae}else return"data"in N&&mt("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),N;return N}function b(N){return N.type===di&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function M(N){s.generateMipmap(N)}function w(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(N,E,Z,Me,ue,Ne=!1){if(N!==null){if(s[N]!==void 0)return s[N];mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let De;Me&&(De=e.get("EXT_texture_norm16"),De||mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=E;if(E===s.RED&&(Z===s.FLOAT&&(ae=s.R32F),Z===s.HALF_FLOAT&&(ae=s.R16F),Z===s.UNSIGNED_BYTE&&(ae=s.R8),Z===s.UNSIGNED_SHORT&&De&&(ae=De.R16_EXT),Z===s.SHORT&&De&&(ae=De.R16_SNORM_EXT)),E===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ae=s.R8UI),Z===s.UNSIGNED_SHORT&&(ae=s.R16UI),Z===s.UNSIGNED_INT&&(ae=s.R32UI),Z===s.BYTE&&(ae=s.R8I),Z===s.SHORT&&(ae=s.R16I),Z===s.INT&&(ae=s.R32I)),E===s.RG&&(Z===s.FLOAT&&(ae=s.RG32F),Z===s.HALF_FLOAT&&(ae=s.RG16F),Z===s.UNSIGNED_BYTE&&(ae=s.RG8),Z===s.UNSIGNED_SHORT&&De&&(ae=De.RG16_EXT),Z===s.SHORT&&De&&(ae=De.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ae=s.RG8UI),Z===s.UNSIGNED_SHORT&&(ae=s.RG16UI),Z===s.UNSIGNED_INT&&(ae=s.RG32UI),Z===s.BYTE&&(ae=s.RG8I),Z===s.SHORT&&(ae=s.RG16I),Z===s.INT&&(ae=s.RG32I)),E===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ae=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(ae=s.RGB16UI),Z===s.UNSIGNED_INT&&(ae=s.RGB32UI),Z===s.BYTE&&(ae=s.RGB8I),Z===s.SHORT&&(ae=s.RGB16I),Z===s.INT&&(ae=s.RGB32I)),E===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ae=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(ae=s.RGBA16UI),Z===s.UNSIGNED_INT&&(ae=s.RGBA32UI),Z===s.BYTE&&(ae=s.RGBA8I),Z===s.SHORT&&(ae=s.RGBA16I),Z===s.INT&&(ae=s.RGBA32I)),E===s.RGB&&(Z===s.UNSIGNED_SHORT&&De&&(ae=De.RGB16_EXT),Z===s.SHORT&&De&&(ae=De.RGB16_SNORM_EXT),Z===s.UNSIGNED_INT_5_9_9_9_REV&&(ae=s.RGB9_E5),Z===s.UNSIGNED_INT_10F_11F_11F_REV&&(ae=s.R11F_G11F_B10F)),E===s.RGBA){let te=Ne?zo:Ut.getTransfer(ue);Z===s.FLOAT&&(ae=s.RGBA32F),Z===s.HALF_FLOAT&&(ae=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(ae=te===Jt?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT&&De&&(ae=De.RGBA16_EXT),Z===s.SHORT&&De&&(ae=De.RGBA16_SNORM_EXT),Z===s.UNSIGNED_SHORT_4_4_4_4&&(ae=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(ae=s.RGB5_A1)}return(ae===s.R16F||ae===s.R32F||ae===s.RG16F||ae===s.RG32F||ae===s.RGBA16F||ae===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function _(N,E){let Z;return N?E===null||E===cs||E===Xr?Z=s.DEPTH24_STENCIL8:E===di?Z=s.DEPTH32F_STENCIL8:E===Ka&&(Z=s.DEPTH24_STENCIL8,mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===cs||E===Xr?Z=s.DEPTH_COMPONENT24:E===di?Z=s.DEPTH_COMPONENT32F:E===Ka&&(Z=s.DEPTH_COMPONENT16),Z}function S(N,E){return b(N)===!0||N.isFramebufferTexture&&N.minFilter!==gn&&N.minFilter!==ci?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function I(N){let E=new WeakRef(N);n.get(N).__ref=E,g.add(E),m.register(N,E,E)}function L(N){let E=n.get(N).__ref;E!==void 0&&(g.delete(E),m.unregister(E))}function P(N){D(N.target)}function O(N){R(N.target)}function D(N){N.removeEventListener("dispose",P),L(N),q(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&d.delete(N)}function R(N){N.removeEventListener("dispose",O),L(N),J(N)}function H(){for(let N of g){let E=N.deref();E!==void 0&&(E.isRenderTarget===!0?R(E):D(E))}g.clear(),d.clear()}function q(N){let E=n.get(N);if(E.__webglInit===void 0)return;let Z=N.source,Me=f.get(Z);if(Me){let ue=Me[E.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&G(N),Object.keys(Me).length===0&&f.delete(Z)}n.remove(N)}function G(N){let E=n.get(N);s.deleteTexture(E.__webglTexture);let Z=N.source,Me=f.get(Z);delete Me[E.__cacheKey],a.memory.textures--}function J(N){let E=n.get(N);E.__depthDisposeCallback&&E.__depthDisposeCallback();let Z=N.depthTexture;if(Z&&Z.renderTarget===N&&D(Z),N.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(E.__webglFramebuffer[ue]))for(let Ne=0;Ne<E.__webglFramebuffer[ue].length;Ne++)s.deleteFramebuffer(E.__webglFramebuffer[ue][Ne]);else s.deleteFramebuffer(E.__webglFramebuffer[ue]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[ue])}else{if(Array.isArray(E.__webglFramebuffer))for(let ue=0;ue<E.__webglFramebuffer.length;ue++)s.deleteFramebuffer(E.__webglFramebuffer[ue]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ue=0;ue<E.__webglColorRenderbuffer.length;ue++)E.__webglColorRenderbuffer[ue]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[ue]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Me=N.textures;for(let ue=0,Ne=Me.length;ue<Ne;ue++){let De=n.get(Me[ue]);De.__webglTexture&&(s.deleteTexture(De.__webglTexture),a.memory.textures--),n.remove(Me[ue])}n.remove(N)}let $=0;function j(){$=0}function le(){return $}function se(N){$=N}function He(){let N=$;return N>=i.maxTextures&&mt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),$+=1,N}function X(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.mipmapsAutoUpdate),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function fe(N,E){let Z=n.get(N);if(N.isVideoTexture&&qt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Z.__version!==N.version){let Me=N.image;if(Me===null)mt("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)mt("WebGLRenderer: Texture marked for update but image is incomplete");else{ne(Z,N,E);return}}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+E)}function xe(N,E){let Z=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){ne(Z,N,E);return}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+E)}function Oe(N,E){let Z=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){ne(Z,N,E);return}t.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+E)}function pe(N,E){let Z=n.get(N);if(N.version>0&&Z.__version!==N.version){Pe(Z,N,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+E)}let Be={[Nc]:s.REPEAT,[gs]:s.CLAMP_TO_EDGE,[Fc]:s.MIRRORED_REPEAT},_t={[gn]:s.NEAREST,[hh]:s.NEAREST_MIPMAP_NEAREST,[Od]:s.NEAREST_MIPMAP_LINEAR,[ci]:s.LINEAR,[km]:s.LINEAR_MIPMAP_NEAREST,[Wr]:s.LINEAR_MIPMAP_LINEAR},Ke={[Wm]:s.NEVER,[qd]:s.ALWAYS,[Xm]:s.LESS,[Wd]:s.LEQUAL,[qm]:s.EQUAL,[Xd]:s.GEQUAL,[Ym]:s.GREATER,[$m]:s.NOTEQUAL};function me(N,E){let Z=E.magFilter,Me=E.minFilter;if(E.type===di&&E.format!==xs&&E.format!==Rs&&e.has("OES_texture_float_linear")===!1&&((Z!==gn||Me!==gn&&Me!==hh)&&_s("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=gn,Me=Me!==gn&&Me!==ci&&E.mipmaps.length>0?hh:gn),s.texParameteri(N,s.TEXTURE_WRAP_S,Be[E.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,Be[E.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,Be[E.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,_t[Z]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,_t[Me]),E.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,Ke[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===gn||E.minFilter!==Od&&E.minFilter!==Wr||E.type===di&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ue=e.get("EXT_texture_filter_anisotropic");s.texParameterf(N,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function K(N,E){let Z=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",P),I(E));let Me=E.source,ue=f.get(Me);ue===void 0&&(ue={},f.set(Me,ue));let Ne=X(E);if(Ne!==N.__cacheKey){ue[Ne]===void 0&&(ue[Ne]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ue[Ne].usedTimes++;let De=ue[N.__cacheKey];De!==void 0&&(ue[N.__cacheKey].usedTimes--,De.usedTimes===0&&G(E)),N.__cacheKey=Ne,N.__webglTexture=ue[Ne].texture}return Z}function W(N,E,Z){return Math.floor(Math.floor(N/Z)/E)}function re(N,E,Z,Me){let Ne=N.updateRanges;if(Ne.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,Z,Me,E.data);else{Ne.sort((qe,z)=>qe.start-z.start);let De=0;for(let qe=1;qe<Ne.length;qe++){let z=Ne[De],Q=Ne[qe],he=z.start+z.count,Ee=W(Q.start,E.width,4),Fe=W(z.start,E.width,4);Q.start<=he+1&&Ee===Fe&&W(Q.start+Q.count-1,E.width,4)===Ee?z.count=Math.max(z.count,Q.start+Q.count-z.start):(++De,Ne[De]=Q)}Ne.length=De+1;let ae=t.getParameter(s.UNPACK_ROW_LENGTH),te=t.getParameter(s.UNPACK_SKIP_PIXELS),Ie=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let qe=0,z=Ne.length;qe<z;qe++){let Q=Ne[qe],he=Math.floor(Q.start/4),Ee=Math.ceil(Q.count/4),Fe=he%E.width,Ae=Math.floor(he/E.width),et=Ee,oe=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(s.TEXTURE_2D,0,Fe,Ae,et,oe,Z,Me,E.data)}N.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ae),t.pixelStorei(s.UNPACK_SKIP_PIXELS,te),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ie)}}function ne(N,E,Z){let Me=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Me=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Me=s.TEXTURE_3D);let ue=K(N,E),Ne=E.source;t.bindTexture(Me,N.__webglTexture,s.TEXTURE0+Z);let De=n.get(Ne);if(Ne.version!==De.__version||ue===!0){if(t.activeTexture(s.TEXTURE0+Z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let oe=Ut.getPrimaries(Ut.workingColorSpace),rt=E.colorSpace===Zs?null:Ut.getPrimaries(E.colorSpace),Ge=E.colorSpace===Zs||oe===rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let te=v(E.image,!1,i.maxTextureSize);te=nt(E,te);let Ie=r.convert(E.format,E.colorSpace),qe=r.convert(E.type),z=T(E.internalFormat,Ie,qe,E.normalized,E.colorSpace,E.isVideoTexture);me(Me,E);let Q,he=E.mipmaps,Ee=E.isVideoTexture!==!0,Fe=De.__version===void 0||ue===!0,Ae=Ne.dataReady,et=S(E,te);if(E.isDepthTexture)z=_(E.format===Rs,E.type),Fe&&(Ee?t.texStorage2D(s.TEXTURE_2D,1,z,te.width,te.height):t.texImage2D(s.TEXTURE_2D,0,z,te.width,te.height,0,Ie,qe,null));else if(E.isDataTexture)if(he.length>0){Ee&&Fe&&t.texStorage2D(s.TEXTURE_2D,et,z,he[0].width,he[0].height);for(let oe=0,rt=he.length;oe<rt;oe++)Q=he[oe],Ee?Ae&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,Q.width,Q.height,Ie,qe,Q.data):t.texImage2D(s.TEXTURE_2D,oe,z,Q.width,Q.height,0,Ie,qe,Q.data);E.generateMipmaps=!1}else Ee?(Fe&&t.texStorage2D(s.TEXTURE_2D,et,z,te.width,te.height),Ae&&re(E,te,Ie,qe)):t.texImage2D(s.TEXTURE_2D,0,z,te.width,te.height,0,Ie,qe,te.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ee&&Fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,et,z,he[0].width,he[0].height,te.depth);for(let oe=0,rt=he.length;oe<rt;oe++)if(Q=he[oe],E.format!==us)if(Ie!==null)if(Ee){if(Ae)if(E.layerUpdates.size>0){let Ge=nf(Q.width,Q.height,E.format,E.type);for(let ze of E.layerUpdates){let tt=Q.data.subarray(ze*Ge/Q.data.BYTES_PER_ELEMENT,(ze+1)*Ge/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,ze,Q.width,Q.height,1,Ie,tt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,0,Q.width,Q.height,te.depth,Ie,Q.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,oe,z,Q.width,Q.height,te.depth,0,Q.data,0,0);else mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Ae&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,0,Q.width,Q.height,te.depth,Ie,qe,Q.data):t.texImage3D(s.TEXTURE_2D_ARRAY,oe,z,Q.width,Q.height,te.depth,0,Ie,qe,Q.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Ee&&Fe&&t.texStorage2D(s.TEXTURE_2D,et,z,he[0].width,he[0].height);for(let oe=0,rt=he.length;oe<rt;oe++)Q=he[oe],E.format!==us?Ie!==null?Ee?Ae&&t.compressedTexSubImage2D(s.TEXTURE_2D,oe,0,0,Q.width,Q.height,Ie,Q.data):t.compressedTexImage2D(s.TEXTURE_2D,oe,z,Q.width,Q.height,0,Q.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Ae&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,Q.width,Q.height,Ie,qe,Q.data):t.texImage2D(s.TEXTURE_2D,oe,z,Q.width,Q.height,0,Ie,qe,Q.data)}else if(E.isDataArrayTexture)if(Ee){if(Fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,et,z,te.width,te.height,te.depth),Ae)if(E.layerUpdates.size>0){let oe=nf(te.width,te.height,E.format,E.type);for(let rt of E.layerUpdates){let Ge=te.data.subarray(rt*oe/te.data.BYTES_PER_ELEMENT,(rt+1)*oe/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,rt,te.width,te.height,1,Ie,qe,Ge)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,Ie,qe,te.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,z,te.width,te.height,te.depth,0,Ie,qe,te.data);else if(E.isData3DTexture)Ee?(Fe&&t.texStorage3D(s.TEXTURE_3D,et,z,te.width,te.height,te.depth),Ae&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,Ie,qe,te.data)):t.texImage3D(s.TEXTURE_3D,0,z,te.width,te.height,te.depth,0,Ie,qe,te.data);else if(E.isFramebufferTexture){if(Fe)if(Ee)t.texStorage2D(s.TEXTURE_2D,et,z,te.width,te.height);else{let oe=te.width,rt=te.height;for(let Ge=0;Ge<et;Ge++)t.texImage2D(s.TEXTURE_2D,Ge,z,oe,rt,0,Ie,qe,null),oe>>=1,rt>>=1}}else if(E.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let oe=s.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==oe){oe.appendChild(te),d.add(E),oe.onpaint=tt=>{let Nt=tt.changedElements;for(let cn of d)Nt.includes(cn.image)&&(cn.needsUpdate=!0)},oe.requestPaint();return}let rt;try{rt=oe.getElementImageDefaultSize(te)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;oe.requestPaint();return}let Ge=Math.ceil(rt.width),ze=Math.ceil(rt.height);if(Ge===0||ze===0)return;(Fe||N.__width!==Ge||N.__height!==ze)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ge,ze,0,s.RGBA,s.UNSIGNED_BYTE,null),N.__width=Ge,N.__height=ze),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,te,{width:Ge,height:ze}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(he.length>0){if(Ee&&Fe){let oe=Xe(he[0]);t.texStorage2D(s.TEXTURE_2D,et,z,oe.width,oe.height)}for(let oe=0,rt=he.length;oe<rt;oe++)Q=he[oe],Ee?Ae&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,Ie,qe,Q):t.texImage2D(s.TEXTURE_2D,oe,z,Ie,qe,Q);E.generateMipmaps=!1}else if(Ee){if(Fe){let oe=Xe(te);t.texStorage2D(s.TEXTURE_2D,et,z,oe.width,oe.height)}Ae&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ie,qe,te)}else t.texImage2D(s.TEXTURE_2D,0,z,Ie,qe,te);b(E)&&E.mipmapsAutoUpdate===!0&&M(Me),De.__version=Ne.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Pe(N,E,Z){if(E.image.length!==6)return;let Me=K(N,E),ue=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+Z);let Ne=n.get(ue);if(ue.version!==Ne.__version||Me===!0){t.activeTexture(s.TEXTURE0+Z);let De=Ut.getPrimaries(Ut.workingColorSpace),ae=E.colorSpace===Zs?null:Ut.getPrimaries(E.colorSpace),te=E.colorSpace===Zs||De===ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let Ie=E.isCompressedTexture||E.image[0].isCompressedTexture,qe=E.image[0]&&E.image[0].isDataTexture,z=[];for(let ze=0;ze<6;ze++)!Ie&&!qe?z[ze]=v(E.image[ze],!0,i.maxCubemapSize):z[ze]=qe?E.image[ze].image:E.image[ze],z[ze]=nt(E,z[ze]);let Q=z[0],he=r.convert(E.format,E.colorSpace),Ee=r.convert(E.type),Fe=T(E.internalFormat,he,Ee,E.normalized,E.colorSpace),Ae=E.isVideoTexture!==!0,et=Ne.__version===void 0||Me===!0,oe=ue.dataReady,rt=S(E,Q);me(s.TEXTURE_CUBE_MAP,E);let Ge;if(E.isDepthTexture){if(Fe=_(E.format===Rs,E.type),et)if(Ae)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Fe,Q.width,Q.height);else for(let ze=0;ze<6;ze++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Fe,Q.width,Q.height,0,he,Ee,null)}else if(Ie){Ae&&et&&t.texStorage2D(s.TEXTURE_CUBE_MAP,rt,Fe,Q.width,Q.height);for(let ze=0;ze<6;ze++){Ge=z[ze].mipmaps;for(let tt=0;tt<Ge.length;tt++){let Nt=Ge[tt];E.format!==us?he!==null?Ae?oe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,tt,0,0,Nt.width,Nt.height,he,Nt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,tt,Fe,Nt.width,Nt.height,0,Nt.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,tt,0,0,Nt.width,Nt.height,he,Ee,Nt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,tt,Fe,Nt.width,Nt.height,0,he,Ee,Nt.data)}}}else{if(Ge=E.mipmaps,Ae&&et){Ge.length>0&&rt++;let ze=Xe(z[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,rt,Fe,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(qe){Ae?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,z[ze].width,z[ze].height,he,Ee,z[ze].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Fe,z[ze].width,z[ze].height,0,he,Ee,z[ze].data);for(let tt=0;tt<Ge.length;tt++){let cn=Ge[tt].image[ze].image;Ae?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,tt+1,0,0,cn.width,cn.height,he,Ee,cn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,tt+1,Fe,cn.width,cn.height,0,he,Ee,cn.data)}}else{Ae?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,he,Ee,z[ze]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Fe,he,Ee,z[ze]);for(let tt=0;tt<Ge.length;tt++){let Nt=Ge[tt];Ae?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,tt+1,0,0,he,Ee,Nt.image[ze]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,tt+1,Fe,he,Ee,Nt.image[ze])}}}b(E)&&E.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),Ne.__version=ue.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function ye(N,E,Z,Me,ue,Ne){let De=r.convert(Z.format,Z.colorSpace),ae=r.convert(Z.type),te=T(Z.internalFormat,De,ae,Z.normalized,Z.colorSpace),Ie=n.get(E),qe=n.get(Z);if(qe.__renderTarget=E,!Ie.__hasExternalTextures){let z=Math.max(1,E.width>>Ne),Q=Math.max(1,E.height>>Ne);ue===s.TEXTURE_3D||ue===s.TEXTURE_2D_ARRAY?t.texImage3D(ue,Ne,te,z,Q,E.depth,0,De,ae,null):t.texImage2D(ue,Ne,te,z,Q,0,De,ae,null)}t.bindFramebuffer(s.FRAMEBUFFER,N),be(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Me,ue,qe.__webglTexture,0,xt(E)):(ue===s.TEXTURE_2D||ue>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Me,ue,qe.__webglTexture,Ne),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ke(N,E,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,N),E.depthBuffer){let Me=E.depthTexture,ue=Me&&Me.isDepthTexture?Me.type:null,Ne=_(E.stencilBuffer,ue),De=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;be(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt(E),Ne,E.width,E.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt(E),Ne,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Ne,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,De,s.RENDERBUFFER,N)}else{let Me=E.textures;for(let ue=0;ue<Me.length;ue++){let Ne=Me[ue],De=r.convert(Ne.format,Ne.colorSpace),ae=r.convert(Ne.type),te=T(Ne.internalFormat,De,ae,Ne.normalized,Ne.colorSpace);be(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt(E),te,E.width,E.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt(E),te,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,te,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ve(N,E,Z){let Me=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=n.get(E.depthTexture);ue.__renderTarget=E;let Ne=Me?E.depthTexture.image[0]:E.depthTexture.image;(!ue.__webglTexture||Ne.width!==E.width||Ne.height!==E.height)&&(Ne.width=E.width,Ne.height=E.height,E.depthTexture.needsUpdate=!0),Me?pe(E.depthTexture,0):fe(E.depthTexture,0);let De=ue.__webglTexture,ae=xt(E),te=Me?s.TEXTURE_CUBE_MAP_POSITIVE_X+Z:s.TEXTURE_2D,Ie=E.depthTexture.format===Rs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===xs)be(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ie,te,De,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,Ie,te,De,0);else if(E.depthTexture.format===Rs)be(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ie,te,De,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,Ie,te,De,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(N){let E=n.get(N),Z=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let Me=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Me){let ue=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Me.removeEventListener("dispose",ue)};Me.addEventListener("dispose",ue),E.__depthDisposeCallback=ue}E.__boundDepthTexture=Me}if(N.depthTexture&&!E.__autoAllocateDepthBuffer)if(Z)for(let Me=0;Me<6;Me++)Ve(E.__webglFramebuffer[Me],N,Me);else N.texture.mipmaps.length>0?Ve(E.__webglFramebuffer[0],N,0):Ve(E.__webglFramebuffer,N,0);else if(Z){E.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[Me]),E.__webglDepthbuffer[Me]===void 0)E.__webglDepthbuffer[Me]=s.createRenderbuffer(),ke(E.__webglDepthbuffer[Me],N,!1);else{let ue=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ne=E.__webglDepthbuffer[Me];s.bindRenderbuffer(s.RENDERBUFFER,Ne),s.framebufferRenderbuffer(s.FRAMEBUFFER,ue,s.RENDERBUFFER,Ne)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),ke(E.__webglDepthbuffer,N,!1);else{let ue=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ne=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ne),s.framebufferRenderbuffer(s.FRAMEBUFFER,ue,s.RENDERBUFFER,Ne)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ht(N,E,Z){let Me=n.get(N);E!==void 0&&ye(Me.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&Ze(N)}function pt(N){let E=N.texture,Z=n.get(N),Me=n.get(E);N.addEventListener("dispose",O),I(N);let ue=N.textures,Ne=N.isWebGLCubeRenderTarget===!0,De=ue.length>1;if(De||(Me.__webglTexture===void 0&&(Me.__webglTexture=s.createTexture()),Me.__version=E.version,a.memory.textures++),Ne){Z.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(E.mipmaps.length>0){Z.__webglFramebuffer[ae]=[];for(let te=0;te<E.mipmaps.length;te++)Z.__webglFramebuffer[ae][te]=s.createFramebuffer()}else Z.__webglFramebuffer[ae]=s.createFramebuffer()}else{if(E.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ae=0;ae<E.mipmaps.length;ae++)Z.__webglFramebuffer[ae]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(De)for(let ae=0,te=ue.length;ae<te;ae++){let Ie=n.get(ue[ae]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=s.createTexture(),a.memory.textures++)}if(N.samples>0&&be(N)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ae=0;ae<ue.length;ae++){let te=ue[ae];Z.__webglColorRenderbuffer[ae]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[ae]);let Ie=r.convert(te.format,te.colorSpace),qe=r.convert(te.type),z=T(te.internalFormat,Ie,qe,te.normalized,te.colorSpace,N.isXRRenderTarget===!0),Q=xt(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,z,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.RENDERBUFFER,Z.__webglColorRenderbuffer[ae])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),ke(Z.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ne){t.bindTexture(s.TEXTURE_CUBE_MAP,Me.__webglTexture),me(s.TEXTURE_CUBE_MAP,E);for(let ae=0;ae<6;ae++)if(E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)ye(Z.__webglFramebuffer[ae][te],N,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,te);else ye(Z.__webglFramebuffer[ae],N,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);b(E)?M(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(De){for(let ae=0,te=ue.length;ae<te;ae++){let Ie=ue[ae],qe=n.get(Ie),z=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(z=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(z,qe.__webglTexture),me(z,Ie),ye(Z.__webglFramebuffer,N,Ie,s.COLOR_ATTACHMENT0+ae,z,0),b(Ie)&&M(z)}t.unbindTexture()}else{let ae=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ae=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ae,Me.__webglTexture),me(ae,E),E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)ye(Z.__webglFramebuffer[te],N,E,s.COLOR_ATTACHMENT0,ae,te);else ye(Z.__webglFramebuffer,N,E,s.COLOR_ATTACHMENT0,ae,0);b(E)?M(ae):E.mipmaps.length>0&&s.texParameteri(ae,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Ze(N)}function V(N){let E=N.textures;for(let Z=0,Me=E.length;Z<Me;Z++){let ue=E[Z];if(b(ue)&&ue.mipmapsAutoUpdate===!0){let Ne=w(N),De=n.get(ue).__webglTexture;t.bindTexture(Ne,De),M(Ne),t.unbindTexture()}}}let Dt=[];function vt(N){if(N.samples>0){if(be(N)===!1){let E=N.textures,Z=N.width,Me=N.height,ue=s.COLOR_BUFFER_BIT,Ne=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,De=n.get(N),ae=E.length>1;if(ae)for(let Ie=0;Ie<E.length;Ie++)t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ie=0;Ie<E.length;Ie++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ue|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ue|=s.STENCIL_BUFFER_BIT)),ae){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,De.__webglColorRenderbuffer[Ie]);let qe=n.get(E[Ie]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qe,0)}s.blitFramebuffer(0,0,Z,Me,0,0,Z,Me,ue,s.NEAREST),l===!0&&(Dt.length=0,Dt.push(s.COLOR_ATTACHMENT0+Ie),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Dt.push(Ne),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Dt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ae)for(let Ie=0;Ie<E.length;Ie++){t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,De.__webglColorRenderbuffer[Ie]);let qe=n.get(E[Ie]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,qe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let E=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function xt(N){return Math.min(i.maxSamples,N.samples)}function be(N){let E=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function qt(N){let E=a.render.frame;h.get(N)!==E&&(h.set(N,E),N.update())}function nt(N,E){let Z=N.colorSpace,Me=N.format,ue=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Z!==Bo&&Z!==Zs&&(Ut.getTransfer(Z)===Jt?(Me!==us||ue!==vi)&&mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",Z)),E}function Xe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=He,this.resetTextureUnits=j,this.getTextureUnits=le,this.setTextureUnits=se,this.setTexture2D=fe,this.setTexture2DArray=xe,this.setTexture3D=Oe,this.setTextureCube=pe,this.rebindTextures=ht,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=be,this.dispose=H}function H2(s,e){function t(n,i=Zs){let r,a=Ut.getTransfer(i);if(n===vi)return s.UNSIGNED_BYTE;if(n===dh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===fh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===kd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Hd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bd)return s.BYTE;if(n===zd)return s.SHORT;if(n===Ka)return s.UNSIGNED_SHORT;if(n===uh)return s.INT;if(n===cs)return s.UNSIGNED_INT;if(n===di)return s.FLOAT;if(n===hs)return s.HALF_FLOAT;if(n===Gd)return s.ALPHA;if(n===Vd)return s.RGB;if(n===us)return s.RGBA;if(n===xs)return s.DEPTH_COMPONENT;if(n===Rs)return s.DEPTH_STENCIL;if(n===ph)return s.RED;if(n===mh)return s.RED_INTEGER;if(n===vr)return s.RG;if(n===gh)return s.RG_INTEGER;if(n===_h)return s.RGBA_INTEGER;if(n===dl||n===fl||n===pl||n===ml)if(a===Jt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===dl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===dl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ml)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xh||n===vh||n===yh||n===Mh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sh||n===bh||n===Eh||n===Th||n===wh||n===gl||n===Ah)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sh||n===bh)return a===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Eh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Th)return r.COMPRESSED_R11_EAC;if(n===wh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===gl)return r.COMPRESSED_RG11_EAC;if(n===Ah)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rh||n===Ch||n===Ph||n===Ih||n===Lh||n===Dh||n===Nh||n===Fh||n===Uh||n===Oh||n===Bh||n===zh||n===kh||n===Hh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ch)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ph)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ih)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gh||n===Vh||n===Wh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Gh)return a===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xh||n===qh||n===_l||n===Yh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var G2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V2=`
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

}`,xf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Zo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ni({vertexShader:G2,fragmentShader:V2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vf=class extends vs{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,m=typeof XRWebGLBinding<"u",p=new xf,x={},v=t.getContextAttributes(),b=null,M=null,w=[],T=[],_=new we,S=null,I=null,L=new $n;L.viewport=new en;let P=new $n;P.viewport=new en;let O=[L,P],D=new oh,R=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let fe=w[X];return fe===void 0&&(fe=new Ua,w[X]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(X){let fe=w[X];return fe===void 0&&(fe=new Ua,w[X]=fe),fe.getGripSpace()},this.getHand=function(X){let fe=w[X];return fe===void 0&&(fe=new Ua,w[X]=fe),fe.getHandSpace()};function q(X){let fe=T.indexOf(X.inputSource);if(fe===-1)return;let xe=w[fe];xe!==void 0&&(xe.update(X.inputSource,X.frame,c||a),xe.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",J);for(let X=0;X<w.length;X++){let fe=T[X];fe!==null&&(T[X]=null,w[X].disconnect(fe))}R=null,H=null,p.reset();for(let X in x)delete x[X];if(e.setRenderTarget(b),f=null,u=null,d=null,i=null,M=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),I!==null){let X=I.camera;X.fov=I.fov,X.zoom=I.zoom,X.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&m&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",G),i.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Oe=null,pe=null;v.depth&&(pe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=v.stencil?Rs:xs,Oe=v.stencil?Xr:cs);let Be={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Be),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Ii(u.textureWidth,u.textureHeight,{format:us,type:vi,depthTexture:new qs(u.textureWidth,u.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let xe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,xe),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ii(f.framebufferWidth,f.framebufferHeight,{format:us,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),He.setContext(i),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(X){for(let fe=0;fe<X.removed.length;fe++){let xe=X.removed[fe],Oe=T.indexOf(xe);Oe>=0&&(T[Oe]=null,w[Oe].disconnect(xe))}for(let fe=0;fe<X.added.length;fe++){let xe=X.added[fe],Oe=T.indexOf(xe);if(Oe===-1){for(let Be=0;Be<w.length;Be++)if(Be>=T.length){T.push(xe),Oe=Be;break}else if(T[Be]===null){T[Be]=xe,Oe=Be;break}if(Oe===-1)break}let pe=w[Oe];pe&&pe.connect(xe)}}function $(X,fe){fe===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(fe.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let fe=X.near,xe=X.far;p.texture!==null&&(p.depthNear>0&&(fe=p.depthNear),p.depthFar>0&&(xe=p.depthFar)),D.near=P.near=L.near=fe,D.far=P.far=L.far=xe,(R!==D.near||H!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),R=D.near,H=D.far),D.layers.mask=X.layers.mask|6,L.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;let Oe=X.parent,pe=D.cameras;$(D,Oe);for(let Be=0;Be<pe.length;Be++)$(pe[Be],Oe);D.projectionMatrix.copy(L.projectionMatrix),D.projectionMatrixInverse.copy(L.projectionMatrixInverse),I===null&&X.isPerspectiveCamera&&(I={camera:X,fov:X.fov,zoom:X.zoom}),j(X,D,Oe)};function j(X,fe,xe){xe===null?X.matrix.copy(fe.matrixWorld):(X.matrix.copy(xe.matrixWorld),X.matrix.invert(),X.matrix.multiply(fe.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(fe.projectionMatrix),X.projectionMatrixInverse.copy(fe.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Na*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(X){return x[X]};let le=null;function se(X,fe){if(h=fe.getViewerPose(c||a),g=fe,h!==null){let xe=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Oe=!1;xe.length!==D.cameras.length&&(D.cameras.length=0,Oe=!0);for(let Ke=0;Ke<xe.length;Ke++){let me=xe[Ke],K=null;if(f!==null)K=f.getViewport(me);else{let re=d.getViewSubImage(u,me);K=re.viewport,Ke===0&&(e.setRenderTargetTextures(M,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(M))}let W=O[Ke];W===void 0&&(W=new $n,W.layers.enable(Ke),W.viewport=new en,O[Ke]=W),W.matrix.fromArray(me.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(me.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(K.x,K.y,K.width,K.height),Ke===0&&(D.matrix.copy(W.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Oe===!0&&D.cameras.push(W)}let pe=i.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){d=n.getBinding();let Ke=d.getDepthInformation(xe[0]);Ke&&Ke.isValid&&Ke.texture&&p.init(Ke,i.renderState)}if(pe&&pe.includes("camera-access")&&m){e.state.unbindTexture(),d=n.getBinding();for(let Ke=0;Ke<xe.length;Ke++){let me=xe[Ke].camera;if(me){let K=x[me];K||(K=new Zo,x[me]=K);let W=d.getCameraImage(me);K.sourceTexture=W}}}}for(let xe=0;xe<w.length;xe++){let Oe=T[xe],pe=w[xe];Oe!==null&&pe!==void 0&&pe.update(Oe,fe,c||a)}le&&le(X,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),g=null}let He=new C0;He.setAnimationLoop(se),this.setAnimationLoop=function(X){le=X},this.dispose=function(){}}},W2=new Vt,z0=new St;z0.set(-1,0,0,0,1,0,0,0,1);function X2(s,e){function t(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function n(p,x){x.color.getRGB(p.fogColor.value,Qd(s)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function i(p,x,v,b,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),d(p,x)):x.isMeshPhongMaterial?(r(p,x),h(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),u(p,x),x.isMeshPhysicalMaterial&&f(p,x,M)):x.isMeshMatcapMaterial?(r(p,x),g(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),m(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(a(p,x),x.isLineDashedMaterial&&o(p,x)):x.isPointsMaterial?l(p,x,v,b):x.isSpriteMaterial?c(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,t(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===ui&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,t(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===ui&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,t(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,t(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let v=e.get(x),b=v.envMap,M=v.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(W2.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(z0),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,p.aoMapTransform))}function a(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform))}function o(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function l(p,x,v,b){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*v,p.scale.value=b*.5,x.map&&(p.map.value=x.map,t(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function c(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function h(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function d(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function u(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function f(p,x,v){p.ior.value=x.ior,x.diffuseRoughness>0&&(p.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ui&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,x){x.matcap&&(p.matcap.value=x.matcap)}function m(p,x){let v=e.get(x).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function q2(s,e,t,n){let i={},r={};function a(v,b){let M=b.program;n.uniformBlockBinding(v,M,i[v.id])}function o(v,b){let M=i[v.id];M===void 0&&(g(v),M=l(v),i[v.id]=M,v.addEventListener("dispose",p));let w=b.program;n.updateUBOMapping(v,w);let T=e.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let b=s.createBuffer(),M=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,M,w),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(v){let b=i[v.id],M=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let T=0,_=M.length;T<_;T++){let S=M[T];if(Array.isArray(S))for(let I=0,L=S.length;I<L;I++)h(S[I],T,I,w);else h(S,T,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,b,M,w){if(u(v,b,M,w)===!0){let T=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let I=0;I<_.length;I++){let L=_[I],P=m(L,!0);d(L,v.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,v.__data)}}function d(v,b,M){typeof v=="number"||typeof v=="boolean"?b[M]=v:v.isMatrix3?(b[M]=v.elements[0],b[M+1]=v.elements[1],b[M+2]=v.elements[2],b[M+3]=0,b[M+4]=v.elements[3],b[M+5]=v.elements[4],b[M+6]=v.elements[5],b[M+7]=0,b[M+8]=v.elements[6],b[M+9]=v.elements[7],b[M+10]=v.elements[8],b[M+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-M),M):v.toArray(b,M)}function u(v,b,M,w){let T=v.value,_=b+"_"+M;if(Array.isArray(T)){w[_]===void 0&&(w[_]=[]);let S=w[_],I=!1;for(let L=0;L<T.length;L++)f(T[L],S,L)===!0&&(I=!0);return I}return f(T,w,_)}function f(v,b,M){if(b[M]===void 0)return typeof v=="number"||typeof v=="boolean"?b[M]=v:ArrayBuffer.isView(v)?b[M]=v.slice():b[M]=v.clone(),!0;{let w=b[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return b[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function g(v){let b=v.uniforms,M=0,w=16;for(let _=0,S=b.length;_<S;_++){let I=Array.isArray(b[_])?b[_]:[b[_]];for(let L=0,P=I.length;L<P;L++){let O=I[L],D=Array.isArray(O.value)?O.value:[O.value],R=Array.isArray(b[_])||Array.isArray(O.value),H=M;for(let G=0,J=D.length;G<J;G++){let $=D[G],j=m($,R),le=M%w,se=le%j.boundary,He=le+se;M+=se,He!==0&&w-He<j.storage&&(M+=w-He),G===0&&(H=M),M+=j.storage}let q=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new q((M-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let T=M%w;return T>0&&(M+=w-T),v.__size=M,v.__cache={},this}function m(v,b){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):mt("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){let b=v.target;b.removeEventListener("dispose",p),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function x(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:x}}var Y2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cs=null;function $2(){return Cs===null&&(Cs=new Xo(Y2,16,16,vr,hs),Cs.name="DFG_LUT",Cs.minFilter=ci,Cs.magFilter=ci,Cs.wrapS=gs,Cs.wrapT=gs,Cs.generateMipmaps=!1,Cs.needsUpdate=!0),Cs}var eo=class{constructor(e={}){let{canvas:t=Zm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=vi}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let m=f,p=new Set([_h,gh,mh]),x=new Set([vi,cs,Ka,Xr,dh,fh]),v=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,T=null,_=[],S=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=As,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,P=!1,O=null,D=null,R=null,H=null;this._outputColorSpace=dn;let q=0,G=0,J=null,$=-1,j=null,le=new en,se=new en,He=null,X=new bt(0),fe=0,xe=t.width,Oe=t.height,pe=1,Be=null,_t=null,Ke=new en(0,0,xe,Oe),me=new en(0,0,xe,Oe),K=!1,W=new ur,re=new kc,ne=!1,Pe=!1,ye=new Vt,ke=new k,Ve=new en,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function pt(){return J===null?pe:1}let V=n;function Dt(y,A){return t.getContext(y,A)}let vt,xt,be,qt,nt,Xe,N,E,Z,Me,ue,Ne,De,ae,te,Ie,qe,z,Q,he,Ee,Fe,Ae;try{let y={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",ze,!1),V===null){let A="webgl2";if(V=Dt(A,y),V===null)throw Dt(A)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(y){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),gt("WebGLRenderer: "+y.message),y}function et(){vt=new rM(V),vt.init(),Ee=new H2(V,vt),xt=new $y(V,vt,e,Ee),be=new z2(V,vt),xt.reversedDepthBuffer&&u&&be.buffers.depth.setReversed(!0),D=V.createFramebuffer(),R=V.createFramebuffer(),H=V.createFramebuffer(),qt=new lM(V),nt=new T2,Xe=new k2(V,vt,be,nt,xt,Ee,qt),N=new sM(L),E=new ox(V),Fe=new qy(V,E),Z=new aM(V,E,qt,Fe),Me=new hM(V,Z,E,Fe,qt),z=new cM(V,xt,Xe),te=new Zy(nt),ue=new E2(L,N,vt,xt,Fe,te),Ne=new X2(L,nt),De=new A2,ae=new D2(vt),qe=new Xy(L,N,be,Me,g,l),Ie=new B2(L,Me,xt),Ae=new q2(V,qt,xt,be),Q=new Yy(V,vt,qt),he=new oM(V,vt,qt),qt.programs=ue.programs,L.capabilities=xt,L.extensions=vt,L.properties=nt,L.renderLists=De,L.shadowMap=Ie,L.state=be,L.info=qt}m!==vi&&(I=new dM(m,t.width,t.height,o,i,r));let oe=new vf(L,V);this.xr=oe,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let y=vt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=vt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(y){y===void 0||y===pe||(pe=y,this.setSize(xe,Oe,!1))},this.getSize=function(y){return y.set(xe,Oe)},this.setSize=function(y,A,F=!0){if(oe.isPresenting){mt("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=y,Oe=A,t.width=Math.floor(y*pe),t.height=Math.floor(A*pe),F===!0&&(t.style.width=y+"px",t.style.height=A+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,y,A)},this.getDrawingBufferSize=function(y){return y.set(xe*pe,Oe*pe).floor()},this.setDrawingBufferSize=function(y,A,F){xe=y,Oe=A,pe=F,t.width=Math.floor(y*F),t.height=Math.floor(A*F),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,y,A)},this.setEffects=function(y){if(m===vi){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let A=0;A<y.length;A++)if(y[A].isOutputPass===!0){mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(le)},this.getViewport=function(y){return y.copy(Ke)},this.setViewport=function(y,A,F,C){y.isVector4?Ke.set(y.x,y.y,y.z,y.w):Ke.set(y,A,F,C),be.viewport(le.copy(Ke).multiplyScalar(pt()).round())},this.getScissor=function(y){return y.copy(me)},this.setScissor=function(y,A,F,C){y.isVector4?me.set(y.x,y.y,y.z,y.w):me.set(y,A,F,C),be.scissor(se.copy(me).multiplyScalar(pt()).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(y){be.setScissorTest(K=y)},this.setOpaqueSort=function(y){Be=y},this.setTransparentSort=function(y){_t=y},this.getClearColor=function(y){return y.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(y=!0,A=!0,F=!0){let C=0;if(y){let U=!1;if(J!==null){let ie=J.texture.format;U=p.has(ie)}if(U){let ie=J.texture.type,ve=x.has(ie),_e=qe.getClearColor(),Re=qe.getClearAlpha(),Qe=_e.r,ce=_e.g,Te=_e.b;ve?(v[0]=Qe,v[1]=ce,v[2]=Te,v[3]=Re,V.clearBufferuiv(V.COLOR,0,v)):(b[0]=Qe,b[1]=ce,b[2]=Te,b[3]=Re,V.clearBufferiv(V.COLOR,0,b))}else C|=V.COLOR_BUFFER_BIT}A&&(C|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),F&&(C|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C!==0&&V.clear(C)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),O=y},this.dispose=function(){t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),I!==null&&I.dispose(),qe.dispose(),De.dispose(),ae.dispose(),Xe.dispose(),nt.dispose(),N.dispose(),Me.dispose(),Z.dispose(),Fe.dispose(),Ae.dispose(),ue.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Ft),oe.removeEventListener("sessionend",Yt),ft.stop()};function rt(y){y.preventDefault(),Ho("WebGLRenderer: Context Lost."),P=!0}function Ge(){Ho("WebGLRenderer: Context Restored."),P=!1;let y=qt.autoReset,A=Ie.enabled,F=Ie.autoUpdate,C=Ie.needsUpdate,U=Ie.type;et(),qt.autoReset=y,Ie.enabled=A,Ie.autoUpdate=F,Ie.needsUpdate=C,Ie.type=U}function ze(y){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function tt(y){let A=y.target;A.removeEventListener("dispose",tt),Nt(A)}function Nt(y){cn(y),nt.remove(y)}function cn(y){let A=nt.get(y).programs;A!==void 0&&(A.forEach(function(F){ue.releaseProgram(F)}),(y.isShaderMaterial||y.isNodeMaterial)&&ue.releaseShaderCache(y))}this.renderBufferDirect=function(y,A,F,C,U,ie){A===null&&(A=Ze);let ve=U.isMesh&&U.matrixWorld.determinantAffine()<0,_e=Ai(y,A,F,C,U);be.setMaterial(C,ve);let Re=F.index,Qe=1;if(C.wireframe===!0){if(Re=Z.getWireframeAttribute(F),Re===void 0)return;Qe=2}let ce=F.drawRange,Te=F.attributes.position,Se=ce.start*Qe,je=(ce.start+ce.count)*Qe;ie!==null&&(Se=Math.max(Se,ie.start*Qe),je=Math.min(je,(ie.start+ie.count)*Qe)),Re!==null?(Se=Math.max(Se,0),je=Math.min(je,Re.count)):Te!=null&&(Se=Math.max(Se,0),je=Math.min(je,Te.count));let yt=je-Se;if(yt<0||yt===1/0)return;Fe.setup(U,C,_e,F,Re);let ut,Mt=Q;if(Re!==null&&(ut=E.get(Re),Mt=he,Mt.setIndex(ut)),U.isMesh)C.wireframe===!0?(be.setLineWidth(C.wireframeLinewidth*pt()),Mt.setMode(V.LINES)):Mt.setMode(V.TRIANGLES);else if(U.isLine){let pn=C.linewidth;pn===void 0&&(pn=1),be.setLineWidth(pn*pt()),U.isLineSegments?Mt.setMode(V.LINES):U.isLineLoop?Mt.setMode(V.LINE_LOOP):Mt.setMode(V.LINE_STRIP)}else U.isPoints?Mt.setMode(V.POINTS):U.isSprite&&Mt.setMode(V.TRIANGLES);if(U.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))Mt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let pn=U._multiDrawStarts,Je=U._multiDrawCounts,Rn=U._multiDrawCount,Ot=Re?E.get(Re).bytesPerElement:1,Hi=nt.get(C).currentProgram.getUniforms();for(let Cn=0;Cn<Rn;Cn++)Hi.setValue(V,"_gl_DrawID",Cn),Mt.render(pn[Cn]/Ot,Je[Cn])}else if(U.isInstancedMesh)Mt.renderInstances(Se,yt,U.count);else if(F.isInstancedBufferGeometry){let pn=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,Je=Math.min(F.instanceCount,pn);Mt.renderInstances(Se,yt,Je)}else Mt.render(Se,yt)};function Le(y,A,F,C){O!==null&&y.isNodeMaterial&&O.setObject(C,y),ne===!0&&te.setState(y,F,!1),y.transparent===!0&&y.side===xi&&y.forceSinglePass===!1?(y.side=ui,y.needsUpdate=!0,hn(y,A,C),y.side=_r,y.needsUpdate=!0,hn(y,A,C),y.side=xi):hn(y,A,C)}this.compile=function(y,A,F=null){F===null&&(F=y),O!==null&&O.renderStart(y,A,F),T=ae.get(F),T.init(A),S.push(T),F.traverseVisible(function(U){U.isLight&&U.layers.test(A.layers)&&(T.pushLight(U),U.castShadow&&T.pushShadow(U))}),y!==F&&y.traverseVisible(function(U){U.isLight&&U.layers.test(A.layers)&&(T.pushLight(U),U.castShadow&&T.pushShadow(U))}),T.setupLights(),O!==null&&O.updateLights(T.state.lightsArray),Pe=this.localClippingEnabled,ne=te.init(this.clippingPlanes,Pe),ne===!0&&te.setGlobalState(this.clippingPlanes,A),O!==null&&Ie.render(T.state.shadowsArray,F,A);let C=new Set;return y.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let ie=U.material;if(ie)if(Array.isArray(ie))for(let ve=0;ve<ie.length;ve++){let _e=ie[ve];Le(_e,F,A,U),C.add(_e)}else Le(ie,F,A,U),C.add(ie)}),T=S.pop(),O!==null&&O.renderEnd(),C},this.compileAsync=function(y,A,F=null){let C=this.compile(y,A,F);return new Promise(U=>{function ie(){if(C.forEach(function(ve){let Re=nt.get(ve).currentProgram;(Re===void 0||Re.isReady())&&C.delete(ve)}),C.size===0){U(y);return}setTimeout(ie,10)}vt.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let ot=null;function lt(y){ot&&ot(y)}function Ft(){ft.stop()}function Yt(){ft.start()}let ft=new C0;ft.setAnimationLoop(lt),typeof self<"u"&&ft.setContext(self),this.setAnimationLoop=function(y){ot=y,oe.setAnimationLoop(y),y===null?ft.stop():ft.start()},oe.addEventListener("sessionstart",Ft),oe.addEventListener("sessionend",Yt),this.render=function(y,A){if(A!==void 0&&A.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;O!==null&&O.renderStart(y,A);let F=oe.enabled===!0&&oe.isPresenting===!0,C=I!==null&&(J===null||F)&&I.begin(L,J);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(A),A=oe.getCamera()),y.isScene===!0&&y.onBeforeRender(L,y,A,J),T=ae.get(y,S.length),T.init(A),T.state.textureUnits=Xe.getTextureUnits(),S.push(T),ye.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),A.isArrayCamera?re.setFromArrayCamera(A):W.setFromProjectionMatrix(ye,Wi,A.reversedDepth),Pe=this.localClippingEnabled,ne=te.init(this.clippingPlanes,Pe),w=De.get(y,_.length),w.init(),_.push(w),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let ve=L.xr.getDepthSensingMesh();ve!==null&&at(ve,A,-1/0,L.sortObjects)}at(y,A,0,L.sortObjects),w.finish(),O!==null&&O.updateLights(T.state.lightsArray),L.sortObjects===!0&&w.sort(Be,_t),ht=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,ht&&qe.addToRenderList(w,y),this.info.autoReset===!0&&this.info.reset(),ne===!0&&te.beginShadows();let U=T.state.shadowsArray;if(Ie.render(U,y,A),ne===!0&&te.endShadows(),(C&&I.hasRenderPass())===!1){let ve=w.opaque,_e=w.transmissive;if(T.setupLights(),A.isArrayCamera){let Re=A.cameras;if(_e.length>0)for(let Qe=0,ce=Re.length;Qe<ce;Qe++){let Te=Re[Qe];Kt(ve,_e,y,Te)}ht&&qe.render(y);for(let Qe=0,ce=Re.length;Qe<ce;Qe++){let Te=Re[Qe];Et(w,y,Te,Te.viewport)}}else _e.length>0&&Kt(ve,_e,y,A),ht&&qe.render(y),Et(w,y,A)}J!==null&&G===0&&(Xe.updateMultisampleRenderTarget(J),Xe.updateRenderTargetMipmap(J)),C&&I.end(L),y.isScene===!0&&y.onAfterRender(L,y,A),Fe.resetDefaultState(),$=-1,j=null,S.pop(),S.length>0?(T=S[S.length-1],Xe.setTextureUnits(T.state.textureUnits),ne===!0&&te.setGlobalState(L.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,O!==null&&O.renderEnd()};function at(y,A,F,C){if(y.visible===!1)return;if(y.layers.test(A.layers)){if(y.isGroup)F=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(A);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){let ve=A.isArrayCamera?re:W;if(!y.frustumCulled||y.intersectsFrustum(ve)){C&&Ve.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ye);let _e=Me.update(y),Re=y.material;Re.visible&&w.push(y,_e,Re,F,Ve.z,null,A)}}else if(y.isMesh||y.isLine||y.isPoints){let ve=A.isArrayCamera?re:W;if(!y.frustumCulled||y.intersectsFrustum(ve)){let _e=Me.update(y),Re=y.material;if(C&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ve.copy(y.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ve.copy(_e.boundingSphere.center)),Ve.applyMatrix4(y.matrixWorld).applyMatrix4(ye)),Array.isArray(Re)){let Qe=_e.groups;for(let ce=0,Te=Qe.length;ce<Te;ce++){let Se=Qe[ce],je=Re[Se.materialIndex];je&&je.visible&&w.push(y,_e,je,F,Ve.z,Se,A)}}else Re.visible&&w.push(y,_e,Re,F,Ve.z,null,A)}}}let ie=y.children;for(let ve=0,_e=ie.length;ve<_e;ve++)at(ie[ve],A,F,C)}function Et(y,A,F,C){let{opaque:U,transmissive:ie,transparent:ve}=y;T.setupLightsView(F),ne===!0&&te.setGlobalState(L.clippingPlanes,F),C&&be.viewport(le.copy(C)),U.length>0&&Ce(U,A,F),ie.length>0&&Ce(ie,A,F),ve.length>0&&Ce(ve,A,F),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Kt(y,A,F,C){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[C.id]===void 0){let Se=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[C.id]=new Ii(1,1,{generateMipmaps:!0,type:Se?hs:vi,minFilter:Wr,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ut.workingColorSpace})}let ie=T.state.transmissionRenderTarget[C.id],ve=C.viewport||le;ie.setSize(ve.z*L.transmissionResolutionScale,ve.w*L.transmissionResolutionScale);let _e=L.getRenderTarget(),Re=L.getActiveCubeFace(),Qe=L.getActiveMipmapLevel();L.setRenderTarget(ie),L.getClearColor(X),fe=L.getClearAlpha(),fe<1&&L.setClearColor(16777215,.5),L.clear(),ht&&qe.render(F);let ce=L.toneMapping;L.toneMapping=As;let Te=C.viewport;if(C.viewport!==void 0&&(C.viewport=void 0),T.setupLightsView(C),ne===!0&&te.setGlobalState(L.clippingPlanes,C),Ce(y,F,C),Xe.updateMultisampleRenderTarget(ie),Xe.updateRenderTargetMipmap(ie),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let je=0,yt=A.length;je<yt;je++){let ut=A[je],{object:Mt,geometry:pn,material:Je,group:Rn}=ut;if(Je.side===xi&&Mt.layers.test(C.layers)){let Ot=Je.side;Je.side=ui,Je.needsUpdate=!0,An(Mt,F,C,pn,Je,Rn),Je.side=Ot,Je.needsUpdate=!0,Se=!0}}Se===!0&&(Xe.updateMultisampleRenderTarget(ie),Xe.updateRenderTargetMipmap(ie))}L.setRenderTarget(_e,Re,Qe),L.setClearColor(X,fe),Te!==void 0&&(C.viewport=Te),L.toneMapping=ce}function Ce(y,A,F){let C=A.isScene===!0?A.overrideMaterial:null;for(let U=0,ie=y.length;U<ie;U++){let ve=y[U],{object:_e,geometry:Re,group:Qe}=ve,ce=ve.material;ce.allowOverride===!0&&C!==null&&(ce=C),_e.layers.test(F.layers)&&An(_e,A,F,Re,ce,Qe)}}function An(y,A,F,C,U,ie){O!==null&&U.isNodeMaterial&&O.setObject(y,U),y.onBeforeRender(L,A,F,C,U,ie),y.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),U.onBeforeRender(L,A,F,C,y,ie),U.transparent===!0&&U.side===xi&&U.forceSinglePass===!1?(U.side=ui,U.needsUpdate=!0,L.renderBufferDirect(F,A,C,U,y,ie),U.side=_r,U.needsUpdate=!0,L.renderBufferDirect(F,A,C,U,y,ie),U.side=xi):L.renderBufferDirect(F,A,C,U,y,ie),y.onAfterRender(L,A,F,C,U,ie)}function it(y){let A=0;for(let F of y)F.texture!==null&&A++;return A}function hn(y,A,F){A.isScene!==!0&&(A=Ze);let C=nt.get(y),U=T.state.lights,ie=T.state.shadowsArray,ve=U.state.version,_e=ue.getParameters(y,U.state,ie,A,F,T.state.lightProbeGridArray),Re=ue.getProgramCacheKey(_e),Qe=C.programs;C.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,C.fog=A.fog;let ce=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;C.envMap=N.get(y.envMap||C.environment,ce),C.envMapRotation=C.environment!==null&&y.envMap===null?A.environmentRotation:y.envMapRotation,Qe===void 0&&(y.addEventListener("dispose",tt),Qe=new Map,C.programs=Qe,C.programVariants=new Map);let Te=Qe.get(Re);if(Te!==void 0){if(C.currentProgram===Te&&C.lightsStateVersion===ve)return On(y,_e),Te}else _e.uniforms=ue.getUniforms(y),O!==null&&y.isNodeMaterial&&O.build(y,F,_e),y.onBeforeCompile(_e,L),Te=ue.acquireProgram(_e,Re),Qe.set(Re,Te),C.uniforms=_e.uniforms;let Se=C.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Se.clippingPlanes=te.uniform),On(y,_e),C.needsLights=B(y),C.lightsStateVersion=ve,C.needsLights&&(Se.ambientLightColor.value=U.state.ambient,Se.sunLights.value=U.state.sun,Se.sunLightShadows.value=U.state.sunShadow,Se.directionalLights.value=U.state.directional,Se.directionalLightShadows.value=U.state.directionalShadow,Se.spotLights.value=U.state.spot,Se.spotLightShadows.value=U.state.spotShadow,Se.rectAreaLights.value=U.state.rectArea,Se.ltc_1.value=U.state.rectAreaLTC1,Se.ltc_2.value=U.state.rectAreaLTC2,Se.pointLights.value=U.state.point,Se.pointLightShadows.value=U.state.pointShadow,Se.hemisphereLights.value=U.state.hemi,Se.sunShadowMatrix.value=U.state.sunShadowMatrix,Se.sunShadowCascade.value=U.state.sunShadowCascade,Se.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Se.spotLightMatrix.value=U.state.spotLightMatrix,Se.spotLightMap.value=U.state.spotLightMap,Se.pointShadowMatrix.value=U.state.pointShadowMatrix),C.numLightProbeGrids=it(T.state.lightProbeGridArray),C.currentProgram=Te,C.uniformsList=null,Te}function ri(y,A,F,C,U){let ie=nt.get(y),ve=ie.currentProgram.id+","+C+","+U,_e=ie.programVariants.get(ve);return _e===void 0?(_e=hn(y,A,F),ie.programVariants.set(ve,_e)):(ie.currentProgram=_e,ie.uniformsList=null,ie.outputColorSpace=C,ie.toneMapping=U),_e}function Un(y){if(y.uniformsList===null){let A=y.currentProgram.getUniforms();y.uniformsList=ja.seqWithValue(A.seq,y.uniforms)}return y.uniformsList}function On(y,A){let F=nt.get(y);F.outputColorSpace=A.outputColorSpace,F.batching=A.batching,F.batchingColor=A.batchingColor,F.instancing=A.instancing,F.instancingColor=A.instancingColor,F.instancingMorph=A.instancingMorph,F.skinning=A.skinning,F.morphTargets=A.morphTargets,F.morphNormals=A.morphNormals,F.morphColors=A.morphColors,F.morphTargetsCount=A.morphTargetsCount,F.numClippingPlanes=A.numClippingPlanes,F.numIntersection=A.numClipIntersection,F.vertexAlphas=A.vertexAlphas,F.vertexTangents=A.vertexTangents,F.toneMapping=A.toneMapping}function Ai(y,A,F,C,U){A.isScene!==!0&&(A=Ze),Xe.resetTextureUnits();let ie=A.fog,ve=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?A.environment:null,_e=J===null?L.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ut.workingColorSpace,Re=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap,Qe=N.get(C.envMap||ve,Re),ce=C.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Te=!!F.attributes.tangent&&(!!C.normalMap||C.anisotropy>0),Se=!!F.morphAttributes.position,je=!!F.morphAttributes.normal,yt=!!F.morphAttributes.color,ut=As;C.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ut=L.toneMapping);let Mt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,pn=Mt!==void 0?Mt.length:0,Je=nt.get(C),Rn=T.state.lights;if(ne===!0&&(Pe===!0||y!==j)){let Wt=y===j&&C.id===$;te.setState(C,y,Wt)}let Ot=!1,Hi=!1;C.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==Rn.state.version||U.isBatchedMesh&&Je.batching===!1||!U.isBatchedMesh&&Je.batching===!0||U.isBatchedMesh&&Je.batchingColor===!0&&U._colorsTexture===null||U.isBatchedMesh&&Je.batchingColor===!1&&U._colorsTexture!==null||U.isInstancedMesh&&Je.instancing===!1||!U.isInstancedMesh&&Je.instancing===!0||U.isSkinnedMesh&&Je.skinning===!1||!U.isSkinnedMesh&&Je.skinning===!0||U.isInstancedMesh&&Je.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Je.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Je.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Je.instancingMorph===!1&&U.morphTexture!==null||Je.envMap!==Qe||C.fog===!0&&Je.fog!==ie||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==te.numPlanes||Je.numIntersection!==te.numIntersection)||Je.vertexAlphas!==ce||Je.vertexTangents!==Te||Je.morphTargets!==Se||Je.morphNormals!==je||Je.morphColors!==yt||Je.morphTargetsCount!==pn||Je.numLightProbeGrids!==it(T.state.lightProbeGridArray)?Ot=!0:(Je.outputColorSpace!==_e||Je.toneMapping!==ut)&&(Hi=!0):(Ot=!0,Je.__version=C.version);let Cn=Je.currentProgram;(Ot===!0||Hi===!0)&&(Cn=Hi===!0?ri(C,A,U,_e,ut):hn(C,A,U),O&&C.isNodeMaterial&&O.onUpdateProgram(C,Cn,Je));let Bs=!1,ai=!1,Gi=!1,It=Cn.getUniforms(),Sn=Je.uniforms;if(be.useProgram(Cn.program)&&(Bs=!0,ai=!0,Gi=!0),C.id!==$&&($=C.id,ai=!0),Bs||j!==y){be.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),It.setValue(V,"projectionMatrix",y.projectionMatrix),It.setValue(V,"viewMatrix",y.matrixWorldInverse);let Gt=It.map.cameraPosition;Gt!==void 0&&Gt.setValue(V,ke.setFromMatrixPosition(y.matrixWorld)),xt.logarithmicDepthBuffer&&It.setValue(V,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(C.isMeshPhongMaterial||C.isMeshToonMaterial||C.isMeshLambertMaterial||C.isMeshBasicMaterial||C.isMeshStandardMaterial||C.isShaderMaterial)&&It.setValue(V,"isOrthographic",y.isOrthographicCamera===!0),j!==y&&(j=y,ai=!0,Gi=!0)}if(Je.needsLights&&(Rn.state.sunShadowMap.length>0&&It.setValue(V,"sunShadowMap",Rn.state.sunShadowMap,Xe),Rn.state.directionalShadowMap.length>0&&It.setValue(V,"directionalShadowMap",Rn.state.directionalShadowMap,Xe),Rn.state.spotShadowMap.length>0&&It.setValue(V,"spotShadowMap",Rn.state.spotShadowMap,Xe),Rn.state.pointShadowMap.length>0&&It.setValue(V,"pointShadowMap",Rn.state.pointShadowMap,Xe)),U.isSkinnedMesh){It.setOptional(V,U,"bindMatrix"),It.setOptional(V,U,"bindMatrixInverse");let Wt=U.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),It.setValue(V,"boneTexture",Wt.boneTexture,Xe))}U.isBatchedMesh&&(It.setOptional(V,U,"batchingTexture"),It.setValue(V,"batchingTexture",U._matricesTexture,Xe),It.setOptional(V,U,"batchingIdTexture"),It.setValue(V,"batchingIdTexture",U._indirectTexture,Xe),It.setOptional(V,U,"batchingColorTexture"),U._colorsTexture!==null&&It.setValue(V,"batchingColorTexture",U._colorsTexture,Xe));let oi=F.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&z.update(U,F,Cn),(ai||Je.receiveShadow!==U.receiveShadow)&&(Je.receiveShadow=U.receiveShadow,It.setValue(V,"receiveShadow",U.receiveShadow)),(C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial)&&C.envMap===null&&A.environment!==null&&(Sn.envMapIntensity.value=A.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=$2()),ai){if(It.setValue(V,"toneMappingExposure",L.toneMappingExposure),Je.needsLights&&Ri(Sn,Gi),ie&&C.fog===!0&&Ne.refreshFogUniforms(Sn,ie),Ne.refreshMaterialUniforms(Sn,C,pe,Oe,T.state.transmissionRenderTarget[y.id]),Je.needsLights&&Je.numLightProbeGrids>0){let Wt=M,Gt=0;for(let Kn of T.state.lightProbeGridArray)Kn.texture!==null&&(Wt.textures[Gt]=Kn.texture,Wt.min[Gt]=Kn.boundingBox.min,Wt.max[Gt]=Kn.boundingBox.max,Wt.resolution[Gt]=Kn.resolution,Wt.intensity[Gt]=Kn.intensity,Gt++);for(let Kn in Wt)Wt[Kn].length=Gt;Sn.probesSH.value=Wt.textures,Sn.probesMin.value=Wt.min,Sn.probesMax.value=Wt.max,Sn.probesResolution.value=Wt.resolution,Sn.probesIntensity.value=Wt.intensity}ja.upload(V,Un(Je),Sn,Xe)}if(C.isShaderMaterial&&C.uniformsNeedUpdate===!0&&(ja.upload(V,Un(Je),Sn,Xe),C.uniformsNeedUpdate=!1),C.isSpriteMaterial&&It.setValue(V,"center",U.center),It.setValue(V,"modelViewMatrix",U.modelViewMatrix),It.setValue(V,"normalMatrix",U.normalMatrix),It.setValue(V,"modelMatrix",U.matrixWorld),C.uniformsGroups!==void 0){let Wt=C.uniformsGroups;for(let Gt=0,Kn=Wt.length;Gt<Kn;Gt++){let ha=Wt[Gt];Ae.update(ha,Cn),Ae.bind(ha,Cn)}}return Cn}function Ri(y,A){y.ambientLightColor.needsUpdate=A,y.sunLights.needsUpdate=A,y.sunLightShadows.needsUpdate=A,y.directionalLights.needsUpdate=A,y.directionalLightShadows.needsUpdate=A,y.pointLights.needsUpdate=A,y.pointLightShadows.needsUpdate=A,y.spotLights.needsUpdate=A,y.spotLightShadows.needsUpdate=A,y.rectAreaLights.needsUpdate=A,y.hemisphereLights.needsUpdate=A}function B(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(y,A,F){let C=nt.get(y);C.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,C.__autoAllocateDepthBuffer===!1&&(C.__useRenderToTexture=!1),nt.get(y.texture).__webglTexture=A,nt.get(y.depthTexture).__webglTexture=C.__autoAllocateDepthBuffer?void 0:F,C.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,A){let F=nt.get(y);F.__webglFramebuffer=A,F.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(y,A=0,F=0){J=y,q=A,G=F;let C=null,U=!1,ie=!1;if(y){let _e=nt.get(y);if(_e.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(V.FRAMEBUFFER,_e.__webglFramebuffer),le.copy(y.viewport),se.copy(y.scissor),He=y.scissorTest,be.viewport(le),be.scissor(se),be.setScissorTest(He),$=-1;return}else if(_e.__webglFramebuffer===void 0)Xe.setupRenderTarget(y);else if(_e.__hasExternalTextures)Xe.rebindTextures(y,nt.get(y.texture).__webglTexture,nt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let ce=y.depthTexture;if(_e.__boundDepthTexture!==ce){if(ce!==null&&nt.has(ce)&&(y.width!==ce.image.width||y.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(y)}}let Re=y.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(ie=!0);let Qe=nt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Qe[A])?C=Qe[A][F]:C=Qe[A],U=!0):y.samples>0&&Xe.useMultisampledRTT(y)===!1?C=nt.get(y).__webglMultisampledFramebuffer:Array.isArray(Qe)?C=Qe[F]:C=Qe,le.copy(y.viewport),se.copy(y.scissor),He=y.scissorTest}else le.copy(Ke).multiplyScalar(pe).round(),se.copy(me).multiplyScalar(pe).round(),He=K;if(F!==0&&(C=D),be.bindFramebuffer(V.FRAMEBUFFER,C)&&be.drawBuffers(y,C),be.viewport(le),be.scissor(se),be.setScissorTest(He),U){let _e=nt.get(y.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+A,_e.__webglTexture,F)}else if(ie){let _e=A;for(let Re=0;Re<y.textures.length;Re++){let Qe=nt.get(y.textures[Re]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Re,Qe.__webglTexture,F,_e)}}else if(y!==null&&F!==0){let _e=nt.get(y.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,_e.__webglTexture,F)}$=-1};function ee(y){let A=nt.get(y);return(A.__readFormat!==y.format||A.__readType!==y.type)&&(A.__readFormat=y.format,A.__readType=y.type,A.__formatReadable=xt.textureFormatReadable(y.format),A.__typeReadable=xt.textureTypeReadable(y.type)),A}this.readRenderTargetPixels=function(y,A,F,C,U,ie,ve,_e=0){if(!(y&&y.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=nt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ve!==void 0&&(Re=Re[ve]),Array.isArray(Re)&&(Re=Re[0]),Re){let Qe=be.getBoundFramebuffer(V.READ_FRAMEBUFFER);be.bindFramebuffer(V.READ_FRAMEBUFFER,Re);try{let ce=y.textures[_e],Te=ce.format,Se=ce.type;y.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+_e);let je=ee(ce);if(je.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=y.width-C&&F>=0&&F<=y.height-U&&V.readPixels(A,F,C,U,Ee.convert(Te),Ee.convert(Se),ie)}finally{be.bindFramebuffer(V.READ_FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(y,A,F,C,U,ie,ve,_e=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=nt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ve!==void 0&&(Re=Re[ve]),Array.isArray(Re)&&(Re=Re[0]),Re)if(A>=0&&A<=y.width-C&&F>=0&&F<=y.height-U){let Qe=be.getBoundFramebuffer(V.READ_FRAMEBUFFER);be.bindFramebuffer(V.READ_FRAMEBUFFER,Re);let ce=y.textures[_e],Te=ce.format,Se=ce.type;y.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+_e);let je=ee(ce);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,yt),V.bufferData(V.PIXEL_PACK_BUFFER,ie.byteLength,V.STREAM_READ),V.readPixels(A,F,C,U,Ee.convert(Te),Ee.convert(Se),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(V.READ_FRAMEBUFFER,Qe);let ut=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Km(V,ut,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,yt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ie),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(yt),V.deleteSync(ut),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,A=null,F=0){let C=Math.pow(2,-F),U=Math.floor(y.image.width*C),ie=Math.floor(y.image.height*C),ve=A!==null?A.x:0,_e=A!==null?A.y:0;Xe.setTexture2D(y,0),be.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,F,0,0,ve,_e,U,ie),be.unbindTexture()},this.copyTextureToTexture=function(y,A,F=null,C=null,U=0,ie=0){let ve,_e,Re,Qe,ce,Te,Se,je,yt,ut=y.isCompressedTexture?y.mipmaps[ie]:y.image;if(F!==null)ve=F.max.x-F.min.x,_e=F.max.y-F.min.y,Re=F.isBox3?F.max.z-F.min.z:1,Qe=F.min.x,ce=F.min.y,Te=F.isBox3?F.min.z:0;else{let It=Math.pow(2,-U);ve=Math.floor(y.width*It),_e=Math.floor(y.height*It),y.isDataArrayTexture?Re=ut.depth:y.isData3DTexture?Re=Math.floor(ut.depth*It):Re=1,Qe=0,ce=0,Te=0}C!==null?(Se=C.x,je=C.y,yt=C.z):(Se=0,je=0,yt=0);let Mt=Ee.convert(A.format),pn=Ee.convert(A.type),Je;A.isData3DTexture?(Xe.setTexture3D(A,0),Je=V.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(Xe.setTexture2DArray(A,0),Je=V.TEXTURE_2D_ARRAY):(Xe.setTexture2D(A,0),Je=V.TEXTURE_2D),be.activeTexture(V.TEXTURE0),be.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,A.flipY),be.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),be.pixelStorei(V.UNPACK_ALIGNMENT,A.unpackAlignment);let Rn=be.getParameter(V.UNPACK_ROW_LENGTH),Ot=be.getParameter(V.UNPACK_IMAGE_HEIGHT),Hi=be.getParameter(V.UNPACK_SKIP_PIXELS),Cn=be.getParameter(V.UNPACK_SKIP_ROWS),Bs=be.getParameter(V.UNPACK_SKIP_IMAGES);be.pixelStorei(V.UNPACK_ROW_LENGTH,ut.width),be.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ut.height),be.pixelStorei(V.UNPACK_SKIP_PIXELS,Qe),be.pixelStorei(V.UNPACK_SKIP_ROWS,ce),be.pixelStorei(V.UNPACK_SKIP_IMAGES,Te);let ai=y.isDataArrayTexture||y.isData3DTexture,Gi=A.isDataArrayTexture||A.isData3DTexture;if(y.isDepthTexture){let It=nt.get(y),Sn=nt.get(A),oi=nt.get(It.__renderTarget),Wt=nt.get(Sn.__renderTarget);be.bindFramebuffer(V.READ_FRAMEBUFFER,oi.__webglFramebuffer),be.bindFramebuffer(V.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Gt=0;Gt<Re;Gt++)ai&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,nt.get(y).__webglTexture,U,Te+Gt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,nt.get(A).__webglTexture,ie,yt+Gt)),V.blitFramebuffer(Qe,ce,Qe+ve,ce+_e,Se,je,Se+ve,je+_e,V.DEPTH_BUFFER_BIT,V.NEAREST);be.bindFramebuffer(V.READ_FRAMEBUFFER,null),be.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(U!==0||y.isRenderTargetTexture||nt.has(y)){let It=nt.get(y),Sn=nt.get(A);be.bindFramebuffer(V.READ_FRAMEBUFFER,R),be.bindFramebuffer(V.DRAW_FRAMEBUFFER,H);for(let oi=0;oi<Re;oi++)ai?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,It.__webglTexture,U,Te+oi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,It.__webglTexture,U),Gi?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Sn.__webglTexture,ie,yt+oi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Sn.__webglTexture,ie),U!==0?V.blitFramebuffer(Qe,ce,Qe+ve,ce+_e,Se,je,Se+ve,je+_e,V.COLOR_BUFFER_BIT,V.NEAREST):Gi?V.copyTexSubImage3D(Je,ie,Se,je,yt+oi,Qe,ce,ve,_e):V.copyTexSubImage2D(Je,ie,Se,je,Qe,ce,ve,_e);be.bindFramebuffer(V.READ_FRAMEBUFFER,null),be.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Gi?y.isDataTexture||y.isData3DTexture?V.texSubImage3D(Je,ie,Se,je,yt,ve,_e,Re,Mt,pn,ut.data):A.isCompressedArrayTexture?V.compressedTexSubImage3D(Je,ie,Se,je,yt,ut.width,ut.height,Re,Mt,ut.data):V.texSubImage3D(Je,ie,Se,je,yt,ve,_e,Re,Mt,pn,ut):y.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,ie,Se,je,ve,_e,Mt,pn,ut.data):y.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,ie,Se,je,ut.width,ut.height,Mt,ut.data):V.texSubImage2D(V.TEXTURE_2D,ie,Se,je,ve,_e,Mt,pn,ut);be.pixelStorei(V.UNPACK_ROW_LENGTH,Rn),be.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ot),be.pixelStorei(V.UNPACK_SKIP_PIXELS,Hi),be.pixelStorei(V.UNPACK_SKIP_ROWS,Cn),be.pixelStorei(V.UNPACK_SKIP_IMAGES,Bs),ie===0&&A.generateMipmaps===!0&&A.mipmapsAutoUpdate===!0&&V.generateMipmap(Je),be.unbindTexture()},this.initRenderTarget=function(y){nt.get(y).__webglFramebuffer===void 0&&Xe.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Xe.setTextureCube(y,0):y.isData3DTexture?Xe.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Xe.setTexture2DArray(y,0):Xe.setTexture2D(y,0),be.unbindTexture()},this.resetState=function(){q=0,G=0,J=null,be.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}};var Sl=new k;function Ji(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;Sl.copy(e),Sl[n]=0,Sl.normalize();let c=.5*a/(a+o),h=1-Sl.angleTo(s)/l;return Math.sign(Sl[t])===1?h*c:o/(a+o)+c+c*(1-h)}var io=class s extends Li{constructor(e=1,t=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new k,c=new k,h=new k(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,m=new k,p=.5/a;for(let x=0,v=0;x<d.length;x+=3,v+=2)switch(l.fromArray(d,x),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),d[x+0]=h.x*Math.sign(l.x)+c.x*r,d[x+1]=h.y*Math.sign(l.y)+c.y*r,d[x+2]=h.z*Math.sign(l.z)+c.z*r,u[x+0]=c.x,u[x+1]=c.y,u[x+2]=c.z,Math.floor(x/g)){case 0:m.set(1,0,0),f[v+0]=Ji(m,c,"z","y",r,n),f[v+1]=1-Ji(m,c,"y","z",r,t);break;case 1:m.set(-1,0,0),f[v+0]=1-Ji(m,c,"z","y",r,n),f[v+1]=1-Ji(m,c,"y","z",r,t);break;case 2:m.set(0,1,0),f[v+0]=1-Ji(m,c,"x","z",r,e),f[v+1]=Ji(m,c,"z","x",r,n);break;case 3:m.set(0,-1,0),f[v+0]=1-Ji(m,c,"x","z",r,e),f[v+1]=1-Ji(m,c,"z","x",r,n);break;case 4:m.set(0,0,1),f[v+0]=1-Ji(m,c,"x","y",r,e),f[v+1]=1-Ji(m,c,"y","x",r,t);break;case 5:m.set(0,0,-1),f[v+0]=Ji(m,c,"x","y",r,e),f[v+1]=1-Ji(m,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function Ks(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function $0(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}var bi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Rl={duration:.5,overwrite:!1,delay:0},Ff,Zn,fn,ji=1e8,Qt=1/ji,Af=Math.PI*2,Z2=Af/4,J2=0,Z0=Math.sqrt,K2=Math.cos,j2=Math.sin,Hn=function(e){return typeof e=="string"},En=function(e){return typeof e=="function"},Qs=function(e){return typeof e=="number"},pu=function(e){return typeof e>"u"},Ds=function(e){return typeof e=="object"},Si=function(e){return e!==!1},Uf=function(){return typeof window<"u"},iu=function(e){return En(e)||Hn(e)},J0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},ni=Array.isArray,Q2=/random\([^)]+\)/g,eS=/,\s*/g,k0=/(?:-?\.?\d|\.)+/gi,Of=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Jr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,yf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Bf=/[+-]=-?[.\d]+/,tS=/[^,'"\[\]\s]+/gi,nS=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,xn,Is,Rf,zf,Oi={},ou={},K0,j0=function(e){return(ou=ro(e,Oi))&&ii},mu=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Cl=function(e,t){return!t&&console.warn(e)},Q0=function(e,t){return e&&(Oi[e]=t)&&ou&&(ou[e]=t)||Oi},Pl=function(){return 0},iS={suppressEvents:!0,isStart:!0,kill:!1},su={suppressEvents:!0,kill:!1},sS={suppressEvents:!0},kf={},Mr=[],Cf={},eg,yi={},Mf={},H0=30,ru=[],Hf="",Gf=function(e){var t=e[0],n,i;if(Ds(t)||En(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=ru.length;i--&&!ru[i].targetTest(t););n=ru[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new qf(e[i],n)))||e.splice(i,1);return e},Sr=function(e){return e._gsap||Gf(Qi(e))[0]._gsap},Vf=function(e,t,n){return(n=e[t])&&En(n)?e[t]():pu(n)&&e.getAttribute&&e.getAttribute(t)||n},fi=function(e,t){return(e=e.split(",")).forEach(t)||e},Tn=function(e){return Math.round(e*1e5)/1e5||0},_n=function(e){return Math.round(e*1e7)/1e7||0},Kr=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},rS=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},lu=function(){var e=Mr.length,t=Mr.slice(0),n,i;for(Cf={},Mr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Wf=function(e){return!!(e._initted||e._startAt||e.add)},tg=function(e,t,n,i){Mr.length&&!Zn&&lu(),e.render(t,n,i||!!(Zn&&t<0&&Wf(e))),Mr.length&&!Zn&&lu()},ng=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(tS).length<2?t:Hn(e)?e.trim():e},ig=function(e){return e},Bi=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},aS=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},ro=function(e,t){for(var n in t)e[n]=t[n];return e},G0=function s(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Ds(t[n])?s(e[n]||(e[n]={}),t[n]):t[n]);return e},cu=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},Tl=function(e){var t=e.parent||xn,n=e.keyframes?aS(ni(e.keyframes)):Bi;if(Si(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},oS=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},sg=function(e,t,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var a=e[i],o;if(r)for(o=t[r];a&&a[r]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=a,t.parent=t._dp=e,t},gu=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,a=t._next;r?r._next=a:e[n]===t&&(e[n]=a),a?a._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},br=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Yr=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},lS=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Pf=function(e,t,n,i){return e._startAt&&(Zn?e._startAt.revert(su):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},cS=function s(e){return!e||e._ts&&s(e.parent)},V0=function(e){return e._repeat?ao(e._tTime,e=e.duration()+e._rDelay)*e:0},ao=function(e,t){var n=Math.floor(e=_n(e/t));return e&&n===e?n-1:n},hu=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},_u=function(e){return e._end=_n(e._start+(e._tDur/Math.abs(e._ts||e._rts||Qt)||0))},xu=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=_n(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),_u(e),n._dirty||Yr(n,e)),e},rg=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=hu(e.rawTime(),t),(!t._dur||Nl(0,t.totalDuration(),n)-t._tTime>Qt)&&t.render(n,!0)),Yr(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Qt}},Ls=function(e,t,n,i){return t.parent&&br(t),t._start=_n((Qs(n)?n:!n&&uu(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==xn?Ki(e,n,t):e._time)+t._delay),t._end=_n(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),sg(e,t,"_first","_last",e._sort?"_start":0),uu(t)||(e._recent=t),i||rg(e,t),e._ts<0&&xu(e,e._tTime),e},ag=function(e,t){return(Oi.ScrollTrigger||mu("scrollTrigger",t))&&Oi.ScrollTrigger.create(t,e)},og=function(e,t,n,i,r){if(Zf(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!Zn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&eg!==Mi.frame)return Mr.push(e),e._lazy=[r,i],1},hS=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},uu=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},uS=function(e,t,n,i){var r=e.ratio,a=t<0||!t&&(!e._start&&hS(e)&&!(!e._initted&&uu(e))||(e._ts<0||e._dp._ts<0)&&!uu(e))?0:1,o=e._rDelay,l=0,c,h,d;if(o&&e._repeat&&(l=Nl(0,e._tDur,t),h=ao(l,o),e._yoyo&&h&1&&(a=1-a),h!==ao(e._tTime,o)&&(r=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==r||Zn||i||e._zTime===Qt||!t&&e._zTime){if(!e._initted&&og(e,t,i,n,l))return;for(d=e._zTime,e._zTime=t||(n?Qt:0),n||(n=t&&!d),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Pf(e,t,n,!0),e._onUpdate&&!n&&Ui(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&Ui(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&br(e,1),!n&&!Zn&&(Ui(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},dS=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},oo=function(e,t,n,i){var r=e._repeat,a=_n(t)||0,o=e._tTime/e._tDur;return o&&!i&&(e._time*=a/e._dur),e._dur=a,e._tDur=r?r<0?1e10:_n(a*(r+1)+e._rDelay*r):a,o>0&&!i&&xu(e,e._tTime=e._tDur*o),e.parent&&_u(e),n||Yr(e.parent,e),e},W0=function(e){return e instanceof ti?Yr(e):oo(e,e._dur)},fS={_start:0,endTime:Pl,totalDuration:Pl},Ki=function s(e,t,n){var i=e.labels,r=e._recent||fS,a=e.duration()>=ji?r.endTime(!1):e._dur,o,l,c;return Hn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?r:n).totalDuration()/100:1)):o<0?(t in i||(i[t]=a),i[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&n&&(l=l/100*(ni(n)?n[0]:n).totalDuration()),o>1?s(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},wl=function(e,t,n){var i=Qs(t[1]),r=(i?2:1)+(e<2?0:1),a=t[r],o,l;if(i&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Si(l.vars.inherit)&&l.parent;a.immediateRender=Si(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[r-1]}return new Pn(t[0],a,t[r+1])},Er=function(e,t){return e||e===0?t(e):t},Nl=function(e,t,n){return n<e?e:n>t?t:n},Jn=function(e,t){return!Hn(e)||!(t=nS.exec(e))?"":t[1]},pS=function(e,t,n){return Er(n,function(i){return Nl(e,t,i)})},If=[].slice,lg=function(e,t){return e&&Ds(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Ds(e[0]))&&!e.nodeType&&e!==Is},mS=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return Hn(i)&&!t||lg(i,1)?(r=n).push.apply(r,Qi(i)):n.push(i)})||n},Qi=function(e,t,n){return fn&&!t&&fn.selector?fn.selector(e):Hn(e)&&!n&&(Rf||!lo())?If.call((t||zf).querySelectorAll(e),0):ni(e)?mS(e,n):lg(e)?If.call(e,0):e?[e]:[]},Lf=function(e){return e=Qi(e)[0]||Cl("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Qi(t,n.querySelectorAll?n:n===e?Cl("Invalid scope")||zf.createElement("div"):e)}},cg=function(e){return e.sort(function(){return .5-Math.random()})},hg=function(e){if(En(e))return e;var t=Ds(e)?e:{each:e},n=$r(t.ease),i=t.from||0,r=parseFloat(t.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=t.axis,h=i,d=i;return Hn(i)?h=d={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(h=i[0],d=i[1]),function(u,f,g){var m=(g||t).length,p=a[m],x,v,b,M,w,T,_,S,I;if(!p){if(I=t.grid==="auto"?0:(t.grid||[1,ji])[1],!I){for(_=-ji;_<(_=g[I++].getBoundingClientRect().left)&&I<m;);I<m&&I--}for(p=a[m]=[],x=l?Math.min(I,m)*h-.5:i%I,v=I===ji?0:l?m*d/I-.5:i/I|0,_=0,S=ji,T=0;T<m;T++)b=T%I-x,M=v-(T/I|0),p[T]=w=c?Math.abs(c==="y"?M:b):Z0(b*b+M*M),w>_&&(_=w),w<S&&(S=w);i==="random"&&cg(p),p.max=_-S,p.min=S,p.v=m=(parseFloat(t.amount)||parseFloat(t.each)*(I>m?m-1:c?c==="y"?m/I:I:Math.max(I,m/I))||0)*(i==="edges"?-1:1),p.b=m<0?r-m:r,p.u=Jn(t.amount||t.each)||0,n=n&&m<0?RS(n):n}return m=(p[u]-p.min)/p.max||0,_n(p.b+(n?n(m):m)*p.v)+p.u}},Df=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=_n(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(Qs(n)?0:Jn(n))}},ug=function(e,t){var n=ni(e),i,r;return!n&&Ds(e)&&(i=n=e.radius||ji,e.values?(e=Qi(e.values),(r=!Qs(e[0]))&&(i*=i)):e=Df(e.increment)),Er(t,n?En(e)?function(a){return r=e(a),Math.abs(r-a)<=i?r:a}:function(a){for(var o=parseFloat(r?a.x:a),l=parseFloat(r?a.y:0),c=ji,h=0,d=e.length,u,f;d--;)r?(u=e[d].x-o,f=e[d].y-l,u=u*u+f*f):u=Math.abs(e[d]-o),u<c&&(c=u,h=d);return h=!i||c<=i?e[h]:a,r||h===a||Qs(a)?h:h+Jn(a)}:Df(e))},dg=function(e,t,n,i){return Er(ni(e)?!t:n===!0?!!(n=0):!i,function(){return ni(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},gS=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,a){return a(r)},i)}},_S=function(e,t){return function(n){return e(parseFloat(n))+(t||Jn(n))}},xS=function(e,t,n){return pg(e,t,0,1,n)},fg=function(e,t,n){return Er(n,function(i){return e[~~t(i)]})},vS=function s(e,t,n){var i=t-e;return ni(e)?fg(e,s(0,e.length),t):Er(n,function(r){return(i+(r-e)%i)%i+e})},yS=function s(e,t,n){var i=t-e,r=i*2;return ni(e)?fg(e,s(0,e.length-1),t):Er(n,function(a){return a=(r+(a-e)%r)%r||0,e+(a>i?r-a:a)})},co=function(e){return e.replace(Q2,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(eS);return dg(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},pg=function(e,t,n,i,r){var a=t-e,o=i-n;return Er(r,function(l){return n+((l-e)/a*o||0)})},MS=function s(e,t,n,i){var r=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!r){var a=Hn(e),o={},l,c,h,d,u;if(n===!0&&(i=1)&&(n=null),a)e={p:e},t={p:t};else if(ni(e)&&!ni(t)){for(h=[],d=e.length,u=d-2,c=1;c<d;c++)h.push(s(e[c-1],e[c]));d--,r=function(g){g*=d;var m=Math.min(u,~~g);return h[m](g-m)},n=t}else i||(e=ro(ni(e)?[]:{},e));if(!h){for(l in t)Yf.call(o,e,l,"get",t[l]);r=function(g){return jf(g,o)||(a?e.p:e)}}}return Er(n,r)},X0=function(e,t,n){var i=e.labels,r=ji,a,o,l;for(a in i)o=i[a]-t,o<0==!!n&&o&&r>(o=Math.abs(o))&&(l=a,r=o);return l},Ui=function(e,t,n){var i=e.vars,r=i[t],a=fn,o=e._ctx,l,c,h;if(r)return l=i[t+"Params"],c=i.callbackScope||e,n&&Mr.length&&lu(),o&&(fn=o),h=l?r.apply(c,l):r.call(c),fn=a,h},bl=function(e){return br(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Zn),e.progress()<1&&Ui(e,"onInterrupt"),e},so,mg=[],gg=function(e){if(e)if(e=!e.name&&e.default||e,Uf()||e.headless){var t=e.name,n=En(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:Pl,render:jf,add:Yf,kill:BS,modifier:OS,rawVars:0},a={targetTest:0,get:0,getSetter:vu,aliases:{},register:0};if(lo(),e!==i){if(yi[t])return;Bi(i,Bi(cu(e,r),a)),ro(i.prototype,ro(r,cu(e,a))),yi[i.prop=t]=i,e.targetTest&&(ru.push(i),kf[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Q0(t,i),e.register&&e.register(ii,i,pi)}else mg.push(e)},nn=255,El={aqua:[0,nn,nn],lime:[0,nn,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,nn],navy:[0,0,128],white:[nn,nn,nn],olive:[128,128,0],yellow:[nn,nn,0],orange:[nn,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[nn,0,0],pink:[nn,192,203],cyan:[0,nn,nn],transparent:[nn,nn,nn,0]},Sf=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*nn+.5|0},_g=function(e,t,n){var i=e?Qs(e)?[e>>16,e>>8&nn,e&nn]:0:El.black,r,a,o,l,c,h,d,u,f,g;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),El[e])i=El[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+r+r+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&nn,i&nn,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&nn,e&nn]}else if(e.substr(0,3)==="hsl"){if(i=g=e.match(k0),!t)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,a=h<=.5?h*(c+1):h+c-h*c,r=h*2-a,i.length>3&&(i[3]*=1),i[0]=Sf(l+1/3,r,a),i[1]=Sf(l,r,a),i[2]=Sf(l-1/3,r,a);else if(~e.indexOf("="))return i=e.match(Of),n&&i.length<4&&(i[3]=1),i}else i=e.match(k0)||El.transparent;i=i.map(Number)}return t&&!g&&(r=i[0]/nn,a=i[1]/nn,o=i[2]/nn,d=Math.max(r,a,o),u=Math.min(r,a,o),h=(d+u)/2,d===u?l=c=0:(f=d-u,c=h>.5?f/(2-d-u):f/(d+u),l=d===r?(a-o)/f+(a<o?6:0):d===a?(o-r)/f+2:(r-a)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},xg=function(e){var t=[],n=[],i=-1;return e.split(js).forEach(function(r){var a=r.match(Jr)||[];t.push.apply(t,a),n.push(i+=a.length+1)}),t.c=n,t},q0=function(e,t,n){var i="",r=(e+i).match(js),a=t?"hsla(":"rgba(",o=0,l,c,h,d;if(!r)return e;if(r=r.map(function(u){return(u=_g(u,t,1))&&a+(t?u[0]+","+u[1]+"%,"+u[2]+"%,"+u[3]:u.join(","))+")"}),n&&(h=xg(e),l=n.c,l.join(i)!==h.c.join(i)))for(c=e.replace(js,"1").split(Jr),d=c.length-1;o<d;o++)i+=c[o]+(~l.indexOf(o)?r.shift()||a+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!c)for(c=e.split(js),d=c.length-1;o<d;o++)i+=c[o]+r[o];return i+c[d]},js=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in El)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),SS=/hsl[a]?\(/,Xf=function(e){var t=e.join(" "),n;if(js.lastIndex=0,js.test(t))return n=SS.test(t),e[1]=q0(e[1],n),e[0]=q0(e[0],n,xg(e[1])),!0},Il,Mi=(function(){var s=Date.now,e=500,t=33,n=s(),i=n,r=1e3/240,a=r,o=[],l,c,h,d,u,f,g=function m(p){var x=s()-i,v=p===!0,b,M,w,T;if((x>e||x<0)&&(n+=x-t),i+=x,w=i-n,b=w-a,(b>0||v)&&(T=++d.frame,u=w-d.time*1e3,d.time=w=w/1e3,a+=b+(b>=r?0:r-b),M=1),v||(l=c(m)),M)for(f=0;f<o.length;f++)o[f](w,u,T,p)};return d={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return u/(1e3/(p||60))},wake:function(){K0&&(!Rf&&Uf()&&(Is=Rf=window,zf=Is.document||{},Oi.gsap=ii,(Is.gsapVersions||(Is.gsapVersions=[])).push(ii.version),j0(ou||Is.GreenSockGlobals||!Is.gsap&&Is||{}),mg.forEach(gg)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=h||function(p){return setTimeout(p,a-d.time*1e3+1|0)},Il=1,g(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),Il=0,c=Pl},lagSmoothing:function(p,x){e=p||1/0,t=Math.min(x||33,e)},fps:function(p){r=1e3/(p||240),a=d.time*1e3+r},add:function(p,x,v){var b=x?function(M,w,T,_){p(M,w,T,_),d.remove(b)}:p;return d.remove(p),o[v?"unshift":"push"](b),lo(),b},remove:function(p,x){~(x=o.indexOf(p))&&o.splice(x,1)&&f>=x&&f--},_listeners:o},d})(),lo=function(){return!Il&&Mi.wake()},Bt={},bS=/^[\d.\-M][\d.\-,\s]/,ES=/["']/g,TS=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,a=n.length,o,l,c;r<a;r++)l=n[r],o=r!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[i]=isNaN(c)?c.replace(ES,"").trim():+c,i=l.substr(o+1).trim();return t},wS=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},AS=function(e){var t=(e+"").split("("),n=Bt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[TS(t[1])]:wS(e).split(",").map(ng)):Bt._CE&&bS.test(e)?Bt._CE("",e):n},RS=function(e){return function(t){return 1-e(1-t)}},$r=function(e,t){return e&&(En(e)?e:Bt[e]||AS(e))||t},jr=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},a;return fi(e,function(o){Bt[o]=Oi[o]=r,Bt[a=o.toLowerCase()]=n;for(var l in r)Bt[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Bt[o+"."+l]=r[l]}),r},vg=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},bf=function s(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),a=r/Af*(Math.asin(1/i)||0),o=function(h){return h===1?1:i*Math.pow(2,-10*h)*j2((h-a)*r)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:vg(o);return r=Af/r,l.config=function(c,h){return s(e,c,h)},l},Ef=function s(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:vg(n);return i.config=function(r){return s(e,r)},i};fi("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;jr(s+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});Bt.Linear.easeNone=Bt.none=Bt.Linear.easeIn;jr("Elastic",bf("in"),bf("out"),bf());(function(s,e){var t=1/e,n=2*t,i=2.5*t,r=function(o){return o<t?s*o*o:o<n?s*Math.pow(o-1.5/e,2)+.75:o<i?s*(o-=2.25/e)*o+.9375:s*Math.pow(o-2.625/e,2)+.984375};jr("Bounce",function(a){return 1-r(1-a)},r)})(7.5625,2.75);jr("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});jr("Circ",function(s){return-(Z0(1-s*s)-1)});jr("Sine",function(s){return s===1?1:-K2(s*Z2)+1});jr("Back",Ef("in"),Ef("out"),Ef());Bt.SteppedEase=Bt.steps=Oi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,a=1-Qt;return function(o){return((i*Nl(0,a,o)|0)+r)*n}}};Rl.ease=Bt["quad.out"];fi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return Hf+=s+","+s+"Params,"});var qf=function(e,t){this.id=J2++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Vf,this.set=t?t.getSetter:vu},Ll=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,oo(this,+t.duration,1,1),this.data=t.data,fn&&(this._ctx=fn,fn.data.push(this)),Il||Mi.wake()}var e=s.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,oo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(lo(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(xu(this,n),!r._dp||r.parent||rg(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Ls(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Qt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),tg(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+V0(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+V0(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?ao(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Qt?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?hu(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Qt?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||r>0&&r<o)&&this.totalTime(Nl(-Math.abs(this._delay),o,r),i!==!1),_u(this),lS(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{lo(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Qt,a;if(r)for(this._tTime-=Qt,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+Qt){r=!1;break}a=a._next}this.totalTime(i,r)}return this},e.startTime=function(n){if(arguments.length){this._start=_n(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Ls(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Si(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?hu(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=sS);var i=Zn;return Zn=n,Wf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Zn=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,W0(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,W0(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Ki(this,n),Si(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Si(i)),this._dur||(this._zTime=-Qt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Qt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Qt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-Qt)},e.eventCallback=function(n,i,r){var a=this.vars;return arguments.length>1?(i?(a[n]=i,r&&(a[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},e.then=function(n){var i=this,r=i._prom;return new Promise(function(a){var o=En(n)?n:ig,l=function(){var h=i.then;i.then=null,r&&r(),En(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=h),a(o),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){bl(this)},s})();Bi(Ll.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Qt,_prom:0,_ps:!1,_rts:1});var ti=(function(s){$0(e,s);function e(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=Si(n.sortChildren),xn&&Ls(n.parent||xn,Ks(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&ag(Ks(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,a){return wl(0,arguments,this),this},t.from=function(i,r,a){return wl(1,arguments,this),this},t.fromTo=function(i,r,a,o){return wl(2,arguments,this),this},t.set=function(i,r,a){return r.duration=0,r.parent=this,Tl(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Pn(i,r,Ki(this,a),1),this},t.call=function(i,r,a){return Ls(this,Pn.delayedCall(0,i,r),a)},t.staggerTo=function(i,r,a,o,l,c,h){return a.duration=r,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=h,a.parent=this,new Pn(i,a,Ki(this,l)),this},t.staggerFrom=function(i,r,a,o,l,c,h){return a.runBackwards=1,Tl(a).immediateRender=Si(a.immediateRender),this.staggerTo(i,r,a,o,l,c,h)},t.staggerFromTo=function(i,r,a,o,l,c,h,d){return o.startAt=a,Tl(o).immediateRender=Si(o.immediateRender),this.staggerTo(i,r,o,l,c,h,d)},t.render=function(i,r,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:_n(i),d=this._zTime<0!=i<0&&(this._initted||!c),u,f,g,m,p,x,v,b,M,w,T,_;if(this!==xn&&h>l&&i>=0&&(h=l),h!==this._tTime||a||d){if(o!==this._time&&c&&(h+=this._time-o,i+=this._time-o),u=h,M=this._start,b=this._ts,x=!b,d&&(c||(o=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(T=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,r,a);if(u=_n(h%p),h===l?(m=this._repeat,u=c):(w=_n(h/p),m=~~w,m&&m===w&&(u=c,m--),u>c&&(u=c)),w=ao(this._tTime,p),!o&&this._tTime&&w!==m&&this._tTime-w*p-this._dur<=0&&(w=m),T&&m&1&&(u=c-u,_=1),m!==w&&!this._lock){var S=T&&w&1,I=S===(T&&m&1);if(m<w&&(S=!S),o=S?0:h%c?c:h,this._lock=1,this.render(o||(_?0:_n(m*p)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&Ui(this,"onRepeat"),this.vars.repeatRefresh&&!_&&(this.invalidate()._lock=1,w=m),o&&o!==this._time||x!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,I&&(this._lock=2,o=S?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!_&&this.invalidate()),this._lock=0,!this._ts&&!x)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=dS(this,_n(o),_n(u)),v&&(h-=u-(u=v._start))),this._tTime=h,this._time=u,this._act=!!b,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&h&&c&&!r&&!w&&(Ui(this,"onStart"),this._tTime!==h))return this;if(u>=o&&i>=0)for(f=this._first;f;){if(g=f._next,(f._act||u>=f._start)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,r,a);if(f.render(f._ts>0?(u-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(u-f._start)*f._ts,r,a),u!==this._time||!this._ts&&!x){v=0,g&&(h+=this._zTime=-Qt);break}}f=g}else{f=this._last;for(var L=i<0?i:u;f;){if(g=f._prev,(f._act||L<=f._end)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,r,a);if(f.render(f._ts>0?(L-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(L-f._start)*f._ts,r,a||Zn&&Wf(f)),u!==this._time||!this._ts&&!x){v=0,g&&(h+=this._zTime=L?-Qt:Qt);break}}f=g}}if(v&&!r&&(this.pause(),v.render(u>=o?0:-Qt)._zTime=u>=o?1:-1,this._ts))return this._start=M,_u(this),this.render(i,r,a);this._onUpdate&&!r&&Ui(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&o)&&(M===this._start||Math.abs(b)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&br(this,1),!r&&!(i<0&&!o)&&(h||o||!l)&&(Ui(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var a=this;if(Qs(r)||(r=Ki(this,r,i)),!(i instanceof Ll)){if(ni(i))return i.forEach(function(o){return a.add(o,r)}),this;if(Hn(i))return this.addLabel(i,r);if(En(i))i=Pn.delayedCall(0,i);else return this}return this!==i?Ls(this,i,r):this},t.getChildren=function(i,r,a,o){i===void 0&&(i=!0),r===void 0&&(r=!0),a===void 0&&(a=!0),o===void 0&&(o=-ji);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Pn?r&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,a)))),c=c._next;return l},t.getById=function(i){for(var r=this.getChildren(1,1,1),a=r.length;a--;)if(r[a].vars.id===i)return r[a]},t.remove=function(i){return Hn(i)?this.removeLabel(i):En(i)?this.killTweensOf(i):(i.parent===this&&gu(this,i),i===this._recent&&(this._recent=this._last),Yr(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=_n(Mi.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=Ki(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,a){var o=Pn.delayedCall(0,r||Pl,a);return o.data="isPause",this._hasPause=1,Ls(this,o,Ki(this,i))},t.removePause=function(i){var r=this._first;for(i=Ki(this,i);r;)r._start===i&&r.data==="isPause"&&br(r),r=r._next},t.killTweensOf=function(i,r,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)yr!==o[l]&&o[l].kill(i,r);return this},t.getTweensOf=function(i,r){for(var a=[],o=Qi(i),l=this._first,c=Qs(r),h;l;)l instanceof Pn?rS(l._targets,o)&&(c?(!yr||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&a.push(l):(h=l.getTweensOf(o,r)).length&&a.push.apply(a,h),l=l._next;return a},t.tweenTo=function(i,r){r=r||{};var a=this,o=Ki(a,i),l=r,c=l.startAt,h=l.onStart,d=l.onStartParams,u=l.immediateRender,f,g=Pn.to(a,Bi({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||Qt,onStart:function(){if(a.pause(),!f){var p=r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());g._dur!==p&&oo(g,p,0,1).render(g._time,!0,!0),f=1}h&&h.apply(g,d||[])}},r));return u?g.render(0):g},t.tweenFromTo=function(i,r,a){return this.tweenTo(r,Bi({startAt:{time:Ki(this,i)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),X0(this,Ki(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),X0(this,Ki(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Qt)},t.shiftChildren=function(i,r,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=_n(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(r)for(c in l)l[c]>=a&&(l[c]+=i);return Yr(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,a;r;)a=r._next,this.remove(r),r=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Yr(this)},t.totalDuration=function(i){var r=0,a=this,o=a._last,l=ji,c,h,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(d=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),h=o._start,h>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Ls(a,o,h-o._delay,1)._lock=0):l=h,h<0&&o._ts&&(r-=h,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=_n(h/a._ts),a._time-=h,a._tTime-=h),a.shiftChildren(-h,!1,-1/0),l=0),o._end>r&&o._ts&&(r=o._end),o=c;oo(a,a===xn&&a._time>r?a._time:r,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(i){if(xn._ts&&(tg(xn,hu(i,xn)),eg=Mi.frame),Mi.frame>=H0){H0+=bi.autoSleep||120;var r=xn._first;if((!r||!r._ts)&&bi.autoSleep&&Mi._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||Mi.sleep()}}},e})(Ll);Bi(ti.prototype,{_lock:0,_hasPause:0,_forcing:0});var CS=function(e,t,n,i,r,a,o){var l=new pi(this._pt,e,t,0,1,Kf,null,r),c=0,h=0,d,u,f,g,m,p,x,v;for(l.b=n,l.e=i,n+="",i+="",(x=~i.indexOf("random("))&&(i=co(i)),a&&(v=[n,i],a(v,e,t),n=v[0],i=v[1]),u=n.match(yf)||[];d=yf.exec(i);)g=d[0],m=i.substring(c,d.index),f?f=(f+1)%5:m.substr(-5)==="rgba("&&(f=1),g!==u[h++]&&(p=parseFloat(u[h-1])||0,l._pt={_next:l._pt,p:m||h===1?m:",",s:p,c:g.charAt(1)==="="?Kr(p,g)-p:parseFloat(g)-p,m:f&&f<4?Math.round:0},c=yf.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(Bf.test(i)||x)&&(l.e=0),this._pt=l,l},Yf=function(e,t,n,i,r,a,o,l,c,h){En(i)&&(i=i(r||0,e,a));var d=e[t],u=n!=="get"?n:En(d)?c?e[t.indexOf("set")||!En(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,f=En(d)?c?NS:Mg:Jf,g;if(Hn(i)&&(~i.indexOf("random(")&&(i=co(i)),i.charAt(1)==="="&&(g=Kr(u,i)+(Jn(u)||0),(g||g===0)&&(i=g))),!h||u!==i||Nf)return!isNaN(u*i)&&i!==""?(g=new pi(this._pt,e,t,+u||0,i-(u||0),typeof d=="boolean"?US:Sg,0,f),c&&(g.fp=c),o&&g.modifier(o,this,e),this._pt=g):(!d&&!(t in e)&&mu(t,i),CS.call(this,e,t,u,i,f,l||bi.stringFilter,c))},PS=function(e,t,n,i,r){if(En(e)&&(e=Al(e,r,t,n,i)),!Ds(e)||e.style&&e.nodeType||ni(e)||J0(e))return Hn(e)?Al(e,r,t,n,i):e;var a={},o;for(o in e)a[o]=Al(e[o],r,t,n,i);return a},$f=function(e,t,n,i,r,a){var o,l,c,h;if(yi[e]&&(o=new yi[e]).init(r,o.rawVars?t[e]:PS(t[e],i,r,a,n),n,i,a)!==!1&&(n._pt=l=new pi(n._pt,r,e,0,1,o.render,o,0,o.priority),n!==so))for(c=n._ptLookup[n._targets.indexOf(r)],h=o._props.length;h--;)c[o._props[h]]=l;return o},yr,Nf,Zf=function s(e,t,n){var i=e.vars,r=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,d=i.yoyoEase,u=i.keyframes,f=i.autoRevert,g=e._dur,m=e._startAt,p=e._targets,x=e.parent,v=x&&x.data==="nested"?x.vars.targets:p,b=e._overwrite==="auto"&&!Ff,M=e.timeline,w=i.easeReverse||d,T,_,S,I,L,P,O,D,R,H,q,G,J;if(M&&(!u||!r)&&(r="none"),e._ease=$r(r,Rl.ease),e._rEase=w&&($r(w)||e._ease),e._from=!M&&!!i.runBackwards,e._from&&(e.ratio=1),!M||u&&!i.stagger){if(D=p[0]?Sr(p[0]).harness:0,G=D&&i[D.prop],T=cu(i,kf),m&&(m._zTime<0&&m.progress(1),t<0&&h&&o&&!f?m.render(-1,!0):m.revert(h&&g?su:iS),m._lazy=0),a){if(br(e._startAt=Pn.set(p,Bi({data:"isStart",overwrite:!1,parent:x,immediateRender:!0,lazy:!m&&Si(l),startAt:null,delay:0,onUpdate:c&&function(){return Ui(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Zn||!o&&!f)&&e._startAt.revert(su),o&&g&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(h&&g&&!m){if(t&&(o=!1),S=Bi({overwrite:!1,data:"isFromStart",lazy:o&&!m&&Si(l),immediateRender:o,stagger:0,parent:x},T),G&&(S[D.prop]=G),br(e._startAt=Pn.set(p,S)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Zn?e._startAt.revert(su):e._startAt.render(-1,!0)),e._zTime=t,!o)s(e._startAt,Qt,Qt);else if(!t)return}for(e._pt=e._ptCache=0,l=g&&Si(l)||l&&!g,_=0;_<p.length;_++){if(L=p[_],O=L._gsap||Gf(p)[_]._gsap,e._ptLookup[_]=H={},Cf[O.id]&&Mr.length&&lu(),q=v===p?_:v.indexOf(L),D&&(R=new D).init(L,G||T,e,q,v)!==!1&&(e._pt=I=new pi(e._pt,L,R.name,0,1,R.render,R,0,R.priority),R._props.forEach(function($){H[$]=I}),R.priority&&(P=1)),!D||G)for(S in T)yi[S]&&(R=$f(S,T,e,q,L,v))?R.priority&&(P=1):H[S]=I=Yf.call(e,L,S,"get",T[S],q,v,0,i.stringFilter);e._op&&e._op[_]&&e.kill(L,e._op[_]),b&&e._pt&&(yr=e,xn.killTweensOf(L,H,e.globalTime(t)),J=!e.parent,yr=0),e._pt&&l&&(Cf[O.id]=1)}P&&Qf(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!J,u&&t<=0&&M.render(ji,!0,!0)},IS=function(e,t,n,i,r,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],h,d,u,f;if(!c)for(c=e._ptCache[t]=[],u=e._ptLookup,f=e._targets.length;f--;){if(h=u[f][t],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==t&&h.fp!==t;)h=h._next;if(!h)return Nf=1,e.vars[t]="+=0",Zf(e,o),Nf=0,l?Cl(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(f=c.length;f--;)d=c[f],h=d._pt||d,h.s=(i||i===0)&&!r?i:h.s+(i||0)+a*h.c,h.c=n-h.s,d.e&&(d.e=Tn(n)+Jn(d.e)),d.b&&(d.b=h.s+Jn(d.b))},LS=function(e,t){var n=e[0]?Sr(e[0]).harness:0,i=n&&n.aliases,r,a,o,l;if(!i)return t;r=ro({},t);for(a in i)if(a in r)for(l=i[a].split(","),o=l.length;o--;)r[l[o]]=r[a];return r},DS=function(e,t,n,i){var r=t.ease||i||"power1.inOut",a,o;if(ni(t))o=n[e]||(n[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:r})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:r})},Al=function(e,t,n,i,r){return En(e)?e.call(t,n,i,r):Hn(e)&&~e.indexOf("random(")?co(e):e},du=Hf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",yg={};fi(du+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return yg[s]=1});du=du.split(",");var Pn=(function(s){$0(e,s);function e(n,i,r,a){var o;typeof i=="number"&&(r.duration=i,i=r,r=null),o=s.call(this,a?i:Tl(i))||this;var l=o.vars,c=l.duration,h=l.delay,d=l.immediateRender,u=l.stagger,f=l.overwrite,g=l.keyframes,m=l.defaults,p=l.scrollTrigger,x=i.parent||xn,v=(ni(n)||J0(n)?Qs(n[0]):"length"in i)?[n]:Qi(n),b,M,w,T,_,S,I,L;if(o._targets=v.length?Gf(v):Cl("GSAP target "+n+" not found. https://gsap.com",!bi.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=f,g||u||iu(c)||iu(h)){i=o.vars;var P=i.easeReverse||i.yoyoEase;if(b=o.timeline=new ti({data:"nested",defaults:m||{},targets:x&&x.data==="nested"?x.vars.targets:v}),b.kill(),b.parent=b._dp=Ks(o),b._start=0,u||iu(c)||iu(h)){if(T=v.length,I=u&&hg(u),Ds(u))for(_ in u)~du.indexOf(_)&&(L||(L={}),L[_]=u[_]);for(M=0;M<T;M++)w=cu(i,yg),w.stagger=0,P&&(w.easeReverse=P),L&&ro(w,L),S=v[M],w.duration=+Al(c,Ks(o),M,S,v),w.delay=(+Al(h,Ks(o),M,S,v)||0)-o._delay,!u&&T===1&&w.delay&&(o._delay=h=w.delay,o._start+=h,w.delay=0),b.to(S,w,I?I(M,S,v):0),b._ease=Bt.none;b.duration()?c=h=0:o.timeline=0}else if(g){Tl(Bi(b.vars.defaults,{ease:"none"})),b._ease=$r(g.ease||i.ease||"none");var O=0,D,R,H;if(ni(g))g.forEach(function(q){return b.to(v,q,">")}),b.duration();else{w={};for(_ in g)_==="ease"||_==="easeEach"||DS(_,g[_],w,g.easeEach);for(_ in w)for(D=w[_].sort(function(q,G){return q.t-G.t}),O=0,M=0;M<D.length;M++)R=D[M],H={ease:R.e,duration:(R.t-(M?D[M-1].t:0))/100*c},H[_]=R.v,b.to(v,H,O),O+=H.duration;b.duration()<c&&b.to({},{duration:c-b.duration()})}}c||o.duration(c=b.duration())}else o.timeline=0;return f===!0&&!Ff&&(yr=Ks(o),xn.killTweensOf(v),yr=0),Ls(x,Ks(o),r),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(d||!c&&!g&&o._start===_n(x._time)&&Si(d)&&cS(Ks(o))&&x.data!=="nested")&&(o._tTime=-Qt,o.render(Math.max(0,-h)||0)),p&&ag(Ks(o),p),o}var t=e.prototype;return t.render=function(i,r,a){var o=this._time,l=this._tDur,c=this._dur,h=i<0,d=i>l-Qt&&!h?l:i<Qt?0:i,u,f,g,m,p,x,v,b;if(!c)uS(this,i,r,a);else if(d!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(u=d,b=this.timeline,this._repeat){if(m=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(m*100+i,r,a);if(u=_n(d%m),d===l?(g=this._repeat,u=c):(p=_n(d/m),g=~~p,g&&g===p?(u=c,g--):u>c&&(u=c)),x=this._yoyo&&g&1,x&&(u=c-u),p=ao(this._tTime,m),u===o&&!a&&this._initted&&g===p)return this._tTime=d,this;g!==p&&this.vars.repeatRefresh&&!x&&!this._lock&&u!==m&&this._initted&&(this._lock=a=1,this.render(_n(m*g),!0).invalidate()._lock=0)}if(!this._initted){if(og(this,h?i:u,a,r,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&g!==p))return this;if(c!==this._dur)return this.render(i,r,a)}if(this._rEase){var M=u<o;if(M!==this._inv){var w=M?o:c-o;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=w?(M?-1:1)/w:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((u-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(u/c);if(this._from&&(this.ratio=v=1-v),this._tTime=d,this._time=u,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!r&&!p&&(Ui(this,"onStart"),this._tTime!==d))return this;for(f=this._pt;f;)f.r(v,f.d),f=f._next;b&&b.render(i<0?i:b._dur*b._ease(u/this._dur),r,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(h&&Pf(this,i,r,a),Ui(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!r&&this.parent&&Ui(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(h&&!this._onUpdate&&Pf(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&br(this,1),!r&&!(h&&!o)&&(d||o||x)&&(Ui(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,a,o,l){Il||Mi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Zf(this,c),h=this._ease(c/this._dur),IS(this,i,r,a,o,h,c,l)?this.resetTo(i,r,a,o,1):(xu(this,0),this.parent||sg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?bl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Zn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,yr&&yr.vars.overwrite!==!0)._first||bl(this),this.parent&&a!==this.timeline.totalDuration()&&oo(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?Qi(i):o,c=this._ptLookup,h=this._pt,d,u,f,g,m,p,x;if((!r||r==="all")&&oS(o,l))return r==="all"&&(this._pt=0),bl(this);for(d=this._op=this._op||[],r!=="all"&&(Hn(r)&&(m={},fi(r,function(v){return m[v]=1}),r=m),r=LS(o,r)),x=o.length;x--;)if(~l.indexOf(o[x])){u=c[x],r==="all"?(d[x]=r,g=u,f={}):(f=d[x]=d[x]||{},g=r);for(m in g)p=u&&u[m],p&&((!("kill"in p.d)||p.d.kill(m)===!0)&&gu(this,p,"_pt"),delete u[m]),f!=="all"&&(f[m]=1)}return this._initted&&!this._pt&&h&&bl(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return wl(1,arguments)},e.delayedCall=function(i,r,a,o){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(i,r,a){return wl(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,a){return xn.killTweensOf(i,r,a)},e})(Ll);Bi(Pn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});fi("staggerTo,staggerFrom,staggerFromTo",function(s){Pn[s]=function(){var e=new ti,t=If.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});var Jf=function(e,t,n){return e[t]=n},Mg=function(e,t,n){return e[t](n)},NS=function(e,t,n,i){return e[t](i.fp,n)},FS=function(e,t,n){return e.setAttribute(t,n)},vu=function(e,t){return En(e[t])?Mg:pu(e[t])&&e.setAttribute?FS:Jf},Sg=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},US=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Kf=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},jf=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},OS=function(e,t,n,i){for(var r=this._pt,a;r;)a=r._next,r.p===i&&r.modifier(e,t,n),r=a},BS=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?gu(this,t,"_pt"):t.dep||(n=1),t=i;return!n},zS=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Qf=function(e){for(var t=e._pt,n,i,r,a;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:a)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:a=t,t=n}e._pt=r},pi=(function(){function s(t,n,i,r,a,o,l,c,h){this.t=n,this.s=r,this.c=a,this.p=i,this.r=o||Sg,this.d=l||this,this.set=c||Jf,this.pr=h||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=zS,this.m=n,this.mt=r,this.tween=i},s})();fi(Hf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return kf[s]=1});Oi.TweenMax=Oi.TweenLite=Pn;Oi.TimelineLite=Oi.TimelineMax=ti;xn=new ti({sortChildren:!1,defaults:Rl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});bi.stringFilter=Xf;var Zr=[],au={},kS=[],Y0=0,HS=0,Tf=function(e){return(au[e]||kS).map(function(t){return t()})},Dl=function(){var e=Date.now(),t=[];e-Y0>2&&(Tf("matchMediaInit"),Zr.forEach(function(n){var i=n.queries,r=n.conditions,a,o,l,c;for(o in i)a=Is.matchMedia(i[o]).matches,a&&(l=1),a!==r[o]&&(r[o]=a,c=1);c&&(n.revert(),l&&t.push(n))}),Tf("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Y0=e,Tf("matchMedia"))},bg=(function(){function s(t,n){this.selector=n&&Lf(n),this.data=[],this._r=[],this.isReverted=!1,this.id=HS++,t&&this.add(t)}var e=s.prototype;return e.add=function(n,i,r){En(n)&&(r=i,i=n,n=En);var a=this,o=function(){var c=fn,h=a.selector,d;return c&&c!==a&&c.data.push(a),r&&(a.selector=Lf(r)),fn=a,d=i.apply(a,arguments),En(d)&&a._r.push(d),fn=c,a.selector=h,a.isReverted=!1,d};return a.last=o,n===En?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var i=fn;fn=null,n(this),fn=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof Pn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var o=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return o.splice(o.indexOf(h),1)}));for(o.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,d){return d.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof ti?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Pn)&&c.revert&&c.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=Zr.length;a--;)Zr[a].id===this.id&&Zr.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(Dl):o.removeEventListener("change",Dl)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},s})(),GS=(function(){function s(t){this.contexts=[],this.scope=t,fn&&fn.data.push(this)}var e=s.prototype;return e.add=function(n,i,r){Ds(n)||(n={matches:n});var a=new bg(0,r||this.scope),o=a.conditions={},l,c,h;fn&&!a.selector&&(a.selector=fn.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?h=1:(l=Is.matchMedia(n[c]),l&&(Zr.indexOf(a)<0&&Zr.push(a),(o[c]=l.matches)&&(h=1),l.addListener?l.addListener(Dl):l.addEventListener("change",Dl),(a._mqs||(a._mqs=[])).push(l)));return h&&i(a,function(d){return a.add(null,d)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),fu={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return gg(i)})},timeline:function(e){return new ti(e)},getTweensOf:function(e,t){return xn.getTweensOf(e,t)},getProperty:function(e,t,n,i){Hn(e)&&(e=Qi(e)[0]);var r=Sr(e||{}).get,a=n?ig:ng;return n==="native"&&(n=""),e&&(t?a((yi[t]&&yi[t].get||r)(e,t,n,i)):function(o,l,c){return a((yi[o]&&yi[o].get||r)(e,o,l,c))})},quickSetter:function(e,t,n){if(e=Qi(e),e.length>1){var i=e.map(function(h){return ii.quickSetter(h,t,n)}),r=i.length;return function(h){for(var d=r;d--;)i[d](h)}}e=e[0]||{};var a=yi[t],o=Sr(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(h){var d=new a;so._pt=0,d.init(e,n?h+n:h,so,0,[e]),d.render(1,d),so._pt&&jf(1,so)}:o.set(e,l);return a?c:function(h){return c(e,l,n?h+n:h,o,1)}},quickTo:function(e,t,n){var i,r=ii.to(e,Bi((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,h){return r.resetTo(t,l,c,h)};return a.tween=r,a},isTweening:function(e){return xn.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=$r(e.ease,Rl.ease)),G0(Rl,e||{})},config:function(e){return G0(bi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,a=e.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!yi[o]&&!Oi[o]&&Cl(t+" effect requires "+o+" plugin.")}),Mf[t]=function(o,l,c){return n(Qi(o),Bi(l||{},r),c)},a&&(ti.prototype[t]=function(o,l,c){return this.add(Mf[t](o,Ds(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){Bt[e]=$r(t)},parseEase:function(e,t){return arguments.length?$r(e,t):Bt},getById:function(e){return xn.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new ti(e),i,r;for(n.smoothChildTiming=Si(e.smoothChildTiming),xn.remove(n),n._dp=0,n._time=n._tTime=xn._time,i=xn._first;i;)r=i._next,(t||!(!i._dur&&i instanceof Pn&&i.vars.onComplete===i._targets[0]))&&Ls(n,i,i._start-i._delay),i=r;return Ls(xn,n,0),n},context:function(e,t){return e?new bg(e,t):fn},matchMedia:function(e){return new GS(e)},matchMediaRefresh:function(){return Zr.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Dl()},addEventListener:function(e,t){var n=au[e]||(au[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=au[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:vS,wrapYoyo:yS,distribute:hg,random:dg,snap:ug,normalize:xS,getUnit:Jn,clamp:pS,splitColor:_g,toArray:Qi,selector:Lf,mapRange:pg,pipe:gS,unitize:_S,interpolate:MS,shuffle:cg},install:j0,effects:Mf,ticker:Mi,updateRoot:ti.updateRoot,plugins:yi,globalTimeline:xn,core:{PropTween:pi,globals:Q0,Tween:Pn,Timeline:ti,Animation:Ll,getCache:Sr,_removeLinkedListItem:gu,reverting:function(){return Zn},context:function(e){return e&&fn&&(fn.data.push(e),e._ctx=fn),fn},suppressOverwrites:function(e){return Ff=e}}};fi("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return fu[s]=Pn[s]});Mi.add(ti.updateRoot);so=fu.to({},{duration:0});var VS=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},WS=function(e,t){var n=e._targets,i,r,a;for(i in t)for(r=n.length;r--;)a=e._ptLookup[r][i],a&&(a=a.d)&&(a._pt&&(a=VS(a,i)),a&&a.modifier&&a.modifier(t[i],e,n[r],i))},wf=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,a){a._onInit=function(o){var l,c;if(Hn(r)&&(l={},fi(r,function(h){return l[h]=1}),r=l),t){l={};for(c in r)l[c]=t(r[c]);r=l}WS(o,r)}}}},ii=fu.registerPlugin({name:"attr",init:function(e,t,n,i,r){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],i,r,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)Zn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},wf("roundProps",Df),wf("modifiers"),wf("snap",ug))||fu;Pn.version=ti.version=ii.version="3.15.1";K0=1;Uf()&&lo();var XS=Bt.Power0,qS=Bt.Power1,YS=Bt.Power2,$S=Bt.Power3,ZS=Bt.Power4,JS=Bt.Linear,KS=Bt.Quad,jS=Bt.Cubic,QS=Bt.Quart,eb=Bt.Quint,tb=Bt.Strong,nb=Bt.Elastic,ib=Bt.Back,sb=Bt.SteppedEase,rb=Bt.Bounce,ab=Bt.Sine,ob=Bt.Expo,lb=Bt.Circ;var Eg,Tr,uo,rp,na,cb,Tg,ap,hb=function(){return typeof window<"u"},tr={},ta=180/Math.PI,fo=Math.PI/180,ho=Math.atan2,wg=1e8,op=/([A-Z])/g,ub=/(left|right|width|margin|padding|x)/i,db=/[\s,\(]\S/,Ns={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},tp=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},fb=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},pb=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},mb=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},gb=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Ng=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Fg=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},_b=function(e,t,n){return e.style[t]=n},xb=function(e,t,n){return e.style.setProperty(t,n)},vb=function(e,t,n){return e._gsap[t]=n},yb=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},Mb=function(e,t,n,i,r){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(r,a)},Sb=function(e,t,n,i,r){var a=e._gsap;a[t]=n,a.renderTransform(r,a)},vn="transform",Ei=vn+"Origin",bb=function s(e,t){var n=this,i=this.target,r=i.style,a=i._gsap;if(e in tr&&r){if(this.tfm=this.tfm||{},e!=="transform")e=Ns[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=er(i,o)}):this.tfm[e]=a.x?a[e]:er(i,e),e===Ei&&(this.tfm.zOrigin=a.zOrigin);else return Ns.transform.split(",").forEach(function(o){return s.call(n,o,t)});if(this.props.indexOf(vn)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Ei,t,"")),e=vn}(r||t)&&this.props.push(e,t,r[e])},Ug=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Eb=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,a;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(op,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=ap(),(!r||!r.isStart)&&!n[vn]&&(Ug(n),i.zOrigin&&n[Ei]&&(n[Ei]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Og=function(e,t){var n={target:e,props:[],revert:Eb,save:bb};return e._gsap||ii.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},Bg,np=function(e,t){var n=Tr.createElementNS?Tr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Tr.createElement(e);return n&&n.style?n:Tr.createElement(e)},zi=function s(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(op,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&s(e,po(t)||t,1)||""},Ag="O,Moz,ms,Ms,Webkit".split(","),po=function(e,t,n){var i=t||na,r=i.style,a=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(Ag[a]+e in r););return a<0?null:(a===3?"ms":a>=0?Ag[a]:"")+e},ip=function(){hb()&&window.document&&(Eg=window,Tr=Eg.document,uo=Tr.documentElement,na=np("div")||{style:{}},cb=np("div"),vn=po(vn),Ei=vn+"Origin",na.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Bg=!!po("perspective"),ap=ii.core.reverting,rp=1)},Rg=function(e){var t=e.ownerSVGElement,n=np("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),r;i.style.display="block",n.appendChild(i),uo.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),uo.removeChild(n),r},Cg=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},zg=function(e){var t,n;try{t=e.getBBox()}catch{t=Rg(e),n=1}return t&&(t.width||t.height)||n||(t=Rg(e)),t&&!t.width&&!t.x&&!t.y?{x:+Cg(e,["x","cx","x1"])||0,y:+Cg(e,["y","cy","y1"])||0,width:0,height:0}:t},kg=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&zg(e))},Ar=function(e,t){if(t){var n=e.style,i;t in tr&&t!==Ei&&(t=vn),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(op,"-$1").toLowerCase())):n.removeAttribute(t)}},wr=function(e,t,n,i,r,a){var o=new pi(e._pt,t,n,0,1,a?Fg:Ng);return e._pt=o,o.b=i,o.e=r,e._props.push(n),o},Pg={deg:1,rad:1,turn:1},Tb={grid:1,flex:1},Rr=function s(e,t,n,i){var r=parseFloat(n)||0,a=(n+"").trim().substr((r+"").length)||"px",o=na.style,l=ub.test(t),c=e.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),d=100,u=i==="px",f=i==="%",g,m,p,x;if(i===a||!r||Pg[i]||Pg[a])return r;if(a!=="px"&&!u&&(r=s(e,t,n,"px")),x=e.getCTM&&kg(e),(f||a==="%")&&(tr[t]||~t.indexOf("adius")))return g=x?e.getBBox()[l?"width":"height"]:e[h],Tn(f?r/g*d:r/100*g);if(o[l?"width":"height"]=d+(u?a:i),m=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,x&&(m=(e.ownerSVGElement||{}).parentNode),(!m||m===Tr||!m.appendChild)&&(m=Tr.body),p=m._gsap,p&&f&&p.width&&l&&p.time===Mi.time&&!p.uncache)return Tn(r/p.width*d);if(f&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=d+i,g=e[h],v?e.style[t]=v:Ar(e,t)}else(f||a==="%")&&!Tb[zi(m,"display")]&&(o.position=zi(e,"position")),m===e&&(o.position="static"),m.appendChild(na),g=na[h],m.removeChild(na),o.position="absolute";return l&&f&&(p=Sr(m),p.time=Mi.time,p.width=m[h]),Tn(u?g*r/d:g&&r?d/g*r:0)},er=function(e,t,n,i){var r;return rp||ip(),t in Ns&&t!=="transform"&&(t=Ns[t],~t.indexOf(",")&&(t=t.split(",")[0])),tr[t]&&t!=="transform"?(r=Ol(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:Mu(zi(e,Ei))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=yu[t]&&yu[t](e,t,n)||zi(e,t)||Vf(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Rr(e,t,r,n)+n:r},wb=function(e,t,n,i){if(!n||n==="none"){var r=po(t,e,1),a=r&&zi(e,r,1);a&&a!==n?(t=r,n=a):t==="borderColor"&&(n=zi(e,"borderTopColor"))}var o=new pi(this._pt,e.style,t,0,1,Kf),l=0,c=0,h,d,u,f,g,m,p,x,v,b,M,w;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=zi(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(m=e.style[t],e.style[t]=i,i=zi(e,t)||i,m?e.style[t]=m:Ar(e,t)),h=[n,i],Xf(h),n=h[0],i=h[1],u=n.match(Jr)||[],w=i.match(Jr)||[],w.length){for(;d=Jr.exec(i);)p=d[0],v=i.substring(l,d.index),g?g=(g+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(g=1),p!==(m=u[c++]||"")&&(f=parseFloat(m)||0,M=m.substr((f+"").length),p.charAt(1)==="="&&(p=Kr(f,p)+M),x=parseFloat(p),b=p.substr((x+"").length),l=Jr.lastIndex-b.length,b||(b=b||bi.units[t]||M,l===i.length&&(i+=b,o.e+=b)),M!==b&&(f=Rr(e,t,m,b)||0),o._pt={_next:o._pt,p:v||c===1?v:",",s:f,c:x-f,m:g&&g<4||t==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=t==="display"&&i==="none"?Fg:Ng;return Bf.test(i)&&(o.e=0),this._pt=o,o},Ig={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Ab=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Ig[n]||n,t[1]=Ig[i]||i,t.join(" ")},Rb=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,a=n._gsap,o,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)o=r[c],tr[o]&&(l=1,o=o==="transformOrigin"?Ei:vn),Ar(n,o);l&&(Ar(n,vn),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Ol(n,1),a.uncache=1,Ug(i)))}},yu={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var a=e._pt=new pi(e._pt,t,n,0,0,Rb);return a.u=i,a.pr=-10,a.tween=r,e._props.push(n),1}}},Ul=[1,0,0,1,0,0],Hg={},Gg=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Lg=function(e){var t=zi(e,vn);return Gg(t)?Ul:t.substr(7).match(Of).map(Tn)},lp=function(e,t){var n=e._gsap||Sr(e),i=e.style,r=Lg(e),a,o,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Ul:r):(r===Ul&&!e.offsetParent&&e!==uo&&!n.svg&&(l=i.display,i.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,uo.appendChild(e)),r=Lg(e),l?i.display=l:Ar(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):uo.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},sp=function(e,t,n,i,r,a){var o=e._gsap,l=r||lp(e,!0),c=o.xOrigin||0,h=o.yOrigin||0,d=o.xOffset||0,u=o.yOffset||0,f=l[0],g=l[1],m=l[2],p=l[3],x=l[4],v=l[5],b=t.split(" "),M=parseFloat(b[0])||0,w=parseFloat(b[1])||0,T,_,S,I;n?l!==Ul&&(_=f*p-g*m)&&(S=M*(p/_)+w*(-m/_)+(m*v-p*x)/_,I=M*(-g/_)+w*(f/_)-(f*v-g*x)/_,M=S,w=I):(T=zg(e),M=T.x+(~b[0].indexOf("%")?M/100*T.width:M),w=T.y+(~(b[1]||b[0]).indexOf("%")?w/100*T.height:w)),i||i!==!1&&o.smooth?(x=M-c,v=w-h,o.xOffset=d+(x*f+v*m)-x,o.yOffset=u+(x*g+v*p)-v):o.xOffset=o.yOffset=0,o.xOrigin=M,o.yOrigin=w,o.smooth=!!i,o.origin=t,o.originIsAbsolute=!!n,e.style[Ei]="0px 0px",a&&(wr(a,o,"xOrigin",c,M),wr(a,o,"yOrigin",h,w),wr(a,o,"xOffset",d,o.xOffset),wr(a,o,"yOffset",u,o.yOffset)),e.setAttribute("data-svg-origin",M+" "+w)},Ol=function(e,t){var n=e._gsap||new qf(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=zi(e,Ei)||"0",h,d,u,f,g,m,p,x,v,b,M,w,T,_,S,I,L,P,O,D,R,H,q,G,J,$,j,le,se,He,X,fe;return h=d=u=m=p=x=v=b=M=0,f=g=1,n.svg=!!(e.getCTM&&kg(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[vn]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[vn]!=="none"?l[vn]:"")),i.scale=i.rotate=i.translate="none"),_=lp(e,n.svg),n.svg&&(n.uncache?(J=e.getBBox(),c=n.xOrigin-J.x+"px "+(n.yOrigin-J.y)+"px",G=""):G=!t&&e.getAttribute("data-svg-origin"),sp(e,G||c,!!G||n.originIsAbsolute,n.smooth!==!1,_)),w=n.xOrigin||0,T=n.yOrigin||0,_!==Ul&&(P=_[0],O=_[1],D=_[2],R=_[3],h=H=_[4],d=q=_[5],_.length===6?(f=Math.sqrt(P*P+O*O),g=Math.sqrt(R*R+D*D),m=P||O?ho(O,P)*ta:0,v=D||R?ho(D,R)*ta+m:0,v&&(g*=Math.abs(Math.cos(v*fo))),n.svg&&(h-=w-(w*P+T*D),d-=T-(w*O+T*R))):(fe=_[6],He=_[7],j=_[8],le=_[9],se=_[10],X=_[11],h=_[12],d=_[13],u=_[14],S=ho(fe,se),p=S*ta,S&&(I=Math.cos(-S),L=Math.sin(-S),G=H*I+j*L,J=q*I+le*L,$=fe*I+se*L,j=H*-L+j*I,le=q*-L+le*I,se=fe*-L+se*I,X=He*-L+X*I,H=G,q=J,fe=$),S=ho(-D,se),x=S*ta,S&&(I=Math.cos(-S),L=Math.sin(-S),G=P*I-j*L,J=O*I-le*L,$=D*I-se*L,X=R*L+X*I,P=G,O=J,D=$),S=ho(O,P),m=S*ta,S&&(I=Math.cos(S),L=Math.sin(S),G=P*I+O*L,J=H*I+q*L,O=O*I-P*L,q=q*I-H*L,P=G,H=J),p&&Math.abs(p)+Math.abs(m)>359.9&&(p=m=0,x=180-x),f=Tn(Math.sqrt(P*P+O*O+D*D)),g=Tn(Math.sqrt(q*q+fe*fe)),S=ho(H,q),v=Math.abs(S)>2e-4?S*ta:0,M=X?1/(X<0?-X:X):0),n.svg&&(G=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!Gg(zi(e,vn)),G&&e.setAttribute("transform",G))),Math.abs(v)>90&&Math.abs(v)<270&&(r?(f*=-1,v+=m<=0?180:-180,m+=m<=0?180:-180):(g*=-1,v+=v<=0?180:-180)),t=t||n.uncache,n.x=h-((n.xPercent=h&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-h)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=u+a,n.scaleX=Tn(f),n.scaleY=Tn(g),n.rotation=Tn(m)+o,n.rotationX=Tn(p)+o,n.rotationY=Tn(x)+o,n.skewX=v+o,n.skewY=b+o,n.transformPerspective=M+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Ei]=Mu(c)),n.xOffset=n.yOffset=0,n.force3D=bi.force3D,n.renderTransform=n.svg?Pb:Bg?Vg:Cb,n.uncache=0,n},Mu=function(e){return(e=e.split(" "))[0]+" "+e[1]},ep=function(e,t,n){var i=Jn(t);return Tn(parseFloat(t)+parseFloat(Rr(e,"x",n+"px",i)))+i},Cb=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Vg(e,t)},Qr="0deg",Fl="0px",ea=") ",Vg=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,h=n.rotationY,d=n.rotationX,u=n.skewX,f=n.skewY,g=n.scaleX,m=n.scaleY,p=n.transformPerspective,x=n.force3D,v=n.target,b=n.zOrigin,M="",w=x==="auto"&&e&&e!==1||x===!0;if(b&&(d!==Qr||h!==Qr)){var T=parseFloat(h)*fo,_=Math.sin(T),S=Math.cos(T),I;T=parseFloat(d)*fo,I=Math.cos(T),a=ep(v,a,_*I*-b),o=ep(v,o,-Math.sin(T)*-b),l=ep(v,l,S*I*-b+b)}p!==Fl&&(M+="perspective("+p+ea),(i||r)&&(M+="translate("+i+"%, "+r+"%) "),(w||a!==Fl||o!==Fl||l!==Fl)&&(M+=l!==Fl||w?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+ea),c!==Qr&&(M+="rotate("+c+ea),h!==Qr&&(M+="rotateY("+h+ea),d!==Qr&&(M+="rotateX("+d+ea),(u!==Qr||f!==Qr)&&(M+="skew("+u+", "+f+ea),(g!==1||m!==1)&&(M+="scale("+g+", "+m+ea),v.style[vn]=M||"translate(0, 0)"},Pb=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,h=n.skewY,d=n.scaleX,u=n.scaleY,f=n.target,g=n.xOrigin,m=n.yOrigin,p=n.xOffset,x=n.yOffset,v=n.forceCSS,b=parseFloat(a),M=parseFloat(o),w,T,_,S,I;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=fo,c*=fo,w=Math.cos(l)*d,T=Math.sin(l)*d,_=Math.sin(l-c)*-u,S=Math.cos(l-c)*u,c&&(h*=fo,I=Math.tan(c-h),I=Math.sqrt(1+I*I),_*=I,S*=I,h&&(I=Math.tan(h),I=Math.sqrt(1+I*I),w*=I,T*=I)),w=Tn(w),T=Tn(T),_=Tn(_),S=Tn(S)):(w=d,S=u,T=_=0),(b&&!~(a+"").indexOf("px")||M&&!~(o+"").indexOf("px"))&&(b=Rr(f,"x",a,"px"),M=Rr(f,"y",o,"px")),(g||m||p||x)&&(b=Tn(b+g-(g*w+m*_)+p),M=Tn(M+m-(g*T+m*S)+x)),(i||r)&&(I=f.getBBox(),b=Tn(b+i/100*I.width),M=Tn(M+r/100*I.height)),I="matrix("+w+","+T+","+_+","+S+","+b+","+M+")",f.setAttribute("transform",I),v&&(f.style[vn]=I)},Ib=function(e,t,n,i,r){var a=360,o=Hn(r),l=parseFloat(r)*(o&&~r.indexOf("rad")?ta:1),c=l-i,h=i+c+"deg",d,u;return o&&(d=r.split("_")[1],d==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),d==="cw"&&c<0?c=(c+a*wg)%a-~~(c/a)*a:d==="ccw"&&c>0&&(c=(c-a*wg)%a-~~(c/a)*a)),e._pt=u=new pi(e._pt,t,n,i,c,fb),u.e=h,u.u="deg",e._props.push(n),u},Dg=function(e,t){for(var n in t)e[n]=t[n];return e},Lb=function(e,t,n){var i=Dg({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,h,d,u,f,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[vn]=t,o=Ol(n,1),Ar(n,vn),n.setAttribute("transform",c)):(c=getComputedStyle(n)[vn],a[vn]=t,o=Ol(n,1),a[vn]=c);for(l in tr)c=i[l],h=o[l],c!==h&&r.indexOf(l)<0&&(f=Jn(c),g=Jn(h),d=f!==g?Rr(n,l,c,g):parseFloat(c),u=parseFloat(h),e._pt=new pi(e._pt,o,l,d,u-d,tp),e._pt.u=g||0,e._props.push(l));Dg(o,i)};fi("padding,margin,Width,Radius",function(s,e){var t="Top",n="Right",i="Bottom",r="Left",a=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(o){return e<2?s+o:"border"+o+s});yu[e>1?"border"+s:s]=function(o,l,c,h,d){var u,f;if(arguments.length<4)return u=a.map(function(g){return er(o,g,c)}),f=u.join(" "),f.split(u[0]).length===5?u[0]:f;u=(h+"").split(" "),f={},a.forEach(function(g,m){return f[g]=u[m]=u[m]||u[(m-1)/2|0]}),o.init(l,f,d)}});var cp={name:"css",register:ip,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var a=this._props,o=e.style,l=n.vars.startAt,c,h,d,u,f,g,m,p,x,v,b,M,w,T,_,S,I;rp||ip(),this.styles=this.styles||Og(e),S=this.styles.props,this.tween=n;for(m in t)if(m!=="autoRound"&&(h=t[m],!(yi[m]&&$f(m,t,n,i,e,r)))){if(f=typeof h,g=yu[m],f==="function"&&(h=h.call(n,i,e,r),f=typeof h),f==="string"&&~h.indexOf("random(")&&(h=co(h)),g)g(this,e,m,h,n)&&(_=1);else if(m.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(m)+"").trim(),h+="",js.lastIndex=0,js.test(c)||(p=Jn(c),x=Jn(h),x?p!==x&&(c=Rr(e,m,c,x)+x):p&&(h+=p)),this.add(o,"setProperty",c,h,i,r,0,0,m),a.push(m),S.push(m,0,o[m]);else if(f!=="undefined"){if(l&&m in l?(c=typeof l[m]=="function"?l[m].call(n,i,e,r):l[m],Hn(c)&&~c.indexOf("random(")&&(c=co(c)),Jn(c+"")||c==="auto"||(c+=bi.units[m]||Jn(er(e,m))||""),(c+"").charAt(1)==="="&&(c=er(e,m))):c=er(e,m),u=parseFloat(c),v=f==="string"&&h.charAt(1)==="="&&h.substr(0,2),v&&(h=h.substr(2)),d=parseFloat(h),m in Ns&&(m==="autoAlpha"&&(u===1&&er(e,"visibility")==="hidden"&&d&&(u=0),S.push("visibility",0,o.visibility),wr(this,o,"visibility",u?"inherit":"hidden",d?"inherit":"hidden",!d)),m!=="scale"&&m!=="transform"&&(m=Ns[m],~m.indexOf(",")&&(m=m.split(",")[0]))),b=m in tr,b){if(this.styles.save(m),I=h,f==="string"&&h.substring(0,6)==="var(--"){if(h=zi(e,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var L=e.style.perspective;e.style.perspective=h,h=zi(e,"perspective"),L?e.style.perspective=L:Ar(e,"perspective")}d=parseFloat(h)}if(M||(w=e._gsap,w.renderTransform&&!t.parseTransform||Ol(e,t.parseTransform),T=t.smoothOrigin!==!1&&w.smooth,M=this._pt=new pi(this._pt,o,vn,0,1,w.renderTransform,w,0,-1),M.dep=1),m==="scale")this._pt=new pi(this._pt,w,"scaleY",w.scaleY,(v?Kr(w.scaleY,v+d):d)-w.scaleY||0,tp),this._pt.u=0,a.push("scaleY",m),m+="X";else if(m==="transformOrigin"){S.push(Ei,0,o[Ei]),h=Ab(h),w.svg?sp(e,h,0,T,0,this):(x=parseFloat(h.split(" ")[2])||0,x!==w.zOrigin&&wr(this,w,"zOrigin",w.zOrigin,x),wr(this,o,m,Mu(c),Mu(h)));continue}else if(m==="svgOrigin"){sp(e,h,1,T,0,this);continue}else if(m in Hg){Ib(this,w,m,u,v?Kr(u,v+h):h);continue}else if(m==="smoothOrigin"){wr(this,w,"smooth",w.smooth,h);continue}else if(m==="force3D"){w[m]=h;continue}else if(m==="transform"){Lb(this,h,e);continue}}else m in o||(m=po(m)||m);if(b||(d||d===0)&&(u||u===0)&&!db.test(h)&&m in o)p=(c+"").substr((u+"").length),d||(d=0),x=Jn(h)||(m in bi.units?bi.units[m]:p),p!==x&&(u=Rr(e,m,c,x)),this._pt=new pi(this._pt,b?w:o,m,u,(v?Kr(u,v+d):d)-u,!b&&(x==="px"||m==="zIndex")&&t.autoRound!==!1?gb:tp),this._pt.u=x||0,b&&I!==h?(this._pt.b=c,this._pt.e=I,this._pt.r=mb):p!==x&&x!=="%"&&(this._pt.b=c,this._pt.r=pb);else if(m in o)wb.call(this,e,m,c,v?v+h:h);else if(m in e)this.add(e,m,c||e[m],v?v+h:h,i,r);else if(m!=="parseTransform"){mu(m,h);continue}b||(m in o?S.push(m,0,o[m]):typeof e[m]=="function"?S.push(m,2,e[m]()):S.push(m,1,c||e[m])),a.push(m)}}_&&Qf(this)},render:function(e,t){if(t.tween._time||!ap())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:er,aliases:Ns,getSetter:function(e,t,n){var i=Ns[t];return i&&i.indexOf(",")<0&&(t=i),t in tr&&t!==Ei&&(e._gsap.x||er(e,"x"))?n&&Tg===n?t==="scale"?yb:vb:(Tg=n||{})&&(t==="scale"?Mb:Sb):e.style&&!pu(e.style[t])?_b:~t.indexOf("-")?xb:vu(e,t)},core:{_removeProperty:Ar,_getMatrix:lp}};ii.utils.checkPrefix=po;ii.core.getStyleSaver=Og;(function(s,e,t,n){var i=fi(s+","+e+","+t,function(r){tr[r]=1});fi(e,function(r){bi.units[r]="deg",Hg[r]=1}),Ns[i[13]]=s+","+e,fi(n,function(r){var a=r.split(":");Ns[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");fi("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){bi.units[s]="px"});ii.registerPlugin(cp);var Bl=ii.registerPlugin(cp)||ii,xw=Bl.core.Tween;var Wg={F:{a:.587,d:[["M",.066,0],["L",.066,.745],["L",.576,.745],["L",.576,.61],["L",.221,.61],["L",.221,.421],["L",.526,.421],["L",.526,.286],["L",.221,.286],["L",.221,0]]},Y:{a:.672,d:[["M",.259,0],["L",.259,.325],["L",.011,.745],["L",.188,.745],["L",.368,.429],["L",.305,.429],["L",.484,.745],["L",.661,.745],["L",.414,.326],["L",.414,0]]},P:{a:.649,d:[["M",.066,0],["L",.066,.745],["L",.352,.745],["Q",.429,.745,.4885,.718],["Q",.548,.691,.582,.638],["Q",.616,.585,.616,.507],["Q",.616,.431,.5815,.378],["Q",.547,.325,.4875,.2975],["Q",.428,.27,.352,.27],["L",.221,.27],["L",.221,0],["M",.221,.405],["L",.353,.405],["Q",.386,.405,.41,.418],["Q",.434,.431,.4475,.454],["Q",.461,.477,.461,.507],["Q",.461,.538,.4475,.561],["Q",.434,.584,.41,.597],["Q",.386,.61,.353,.61],["L",.221,.61]]},C:{a:.772,d:[["M",.42,-.012],["Q",.34,-.012,.2715,.017],["Q",.203,.046,.152,.098],["Q",.101,.15,.0725,.22],["Q",.044,.29,.044,.373],["Q",.044,.456,.072,.5265],["Q",.1,.597,.151,.6485],["Q",.202,.7,.2705,.7285],["Q",.339,.757,.42,.757],["Q",.501,.757,.5655,.73],["Q",.63,.703,.675,.658],["Q",.72,.613,.739,.558],["L",.602,.492],["Q",.583,.546,.5355,.5815],["Q",.488,.617,.42,.617],["Q",.354,.617,.304,.586],["Q",.254,.555,.2265,.5005],["Q",.199,.446,.199,.373],["Q",.199,.3,.2265,.245],["Q",.254,.19,.304,.159],["Q",.354,.128,.42,.128],["Q",.488,.128,.5355,.1635],["Q",.583,.199,.602,.253],["L",.739,.187],["Q",.72,.132,.675,.087],["Q",.63,.042,.5655,.015],["Q",.501,-.012,.42,-.012]]},O:{a:.878,d:[["M",.439,-.012],["Q",.355,-.012,.283,.017],["Q",.211,.046,.1575,.0985],["Q",.104,.151,.074,.221],["Q",.044,.291,.044,.373],["Q",.044,.455,.0735,.525],["Q",.103,.595,.1565,.647],["Q",.21,.699,.282,.728],["Q",.354,.757,.439,.757],["Q",.524,.757,.596,.728],["Q",.668,.699,.7215,.647],["Q",.775,.595,.8045,.525],["Q",.834,.455,.834,.373],["Q",.834,.291,.804,.221],["Q",.774,.151,.7205,.0985],["Q",.667,.046,.595,.017],["Q",.523,-.012,.439,-.012],["M",.439,.128],["Q",.49,.128,.5335,.146],["Q",.577,.164,.61,.1965],["Q",.643,.229,.661,.274],["Q",.679,.319,.679,.373],["Q",.679,.427,.661,.4715],["Q",.643,.516,.61,.549],["Q",.577,.582,.5335,.5995],["Q",.49,.617,.439,.617],["Q",.388,.617,.3445,.5995],["Q",.301,.582,.268,.549],["Q",.235,.516,.217,.4715],["Q",.199,.427,.199,.373],["Q",.199,.319,.217,.274],["Q",.235,.229,.268,.1965],["Q",.301,.164,.3445,.146],["Q",.388,.128,.439,.128]]},R:{a:.667,d:[["M",.066,0],["L",.066,.745],["L",.351,.745],["Q",.428,.745,.4875,.718],["Q",.547,.691,.581,.638],["Q",.615,.585,.615,.507],["Q",.615,.431,.58,.3775],["Q",.545,.324,.486,.297],["L",.656,0],["L",.482,0],["L",.298,.329],["L",.398,.27],["L",.221,.27],["L",.221,0],["M",.221,.405],["L",.352,.405],["Q",.385,.405,.409,.418],["Q",.433,.431,.4465,.454],["Q",.46,.477,.46,.507],["Q",.46,.538,.4465,.561],["Q",.433,.584,.409,.597],["Q",.385,.61,.352,.61],["L",.221,.61]]}};function nr(s,e){let t=s<e;if(t){let i=Math.round(Math.min(e*.46,s*.82)),r=Math.min(s*.9,e*.78),a=Math.min(24,Math.max(13,s*.039)),o={x:0,y:0,w:s,h:i};return{P:t,toma:o,objeto:o,hoja:{x:(s-r)/2,w:r,y:i+e*.018,fin:e*.94-a*5}}}let n=Math.round(s*.41);return{P:t,toma:{x:n,y:0,w:s-n,h:e},objeto:{x:n,y:0,w:s-n,h:e*.88},hoja:{x:s*.04,w:s*.345,y:e*.07,fin:e*.8}}}var ia={r:.27,hex:[[-75.053,-.51,.148],[-74.585,-.51,.18],[-74.819,-.915,.194],[-74.351,-.915,.181],[-75.053,-1.32,.164],[-74.585,-1.32,.194],[-74.118,-1.32,.199],[-73.65,-1.32,.13],[-75.287,-1.725,.156],[-74.819,-1.725,.196],[-74.351,-1.725,.192],[-73.884,-1.725,.122],[-75.988,-2.13,.12],[-75.521,-2.13,.126],[-75.053,-2.13,.128],[-74.585,-2.13,.152],[-74.118,-2.13,.156],[-73.65,-2.13,.193],[-73.182,-2.13,.138],[-76.222,-2.535,.151],[-75.754,-2.535,.139],[-75.287,-2.535,.124],[-74.819,-2.535,.152],[-74.351,-2.535,.175],[-73.884,-2.535,.178],[-73.416,-2.535,.184],[-72.948,-2.535,.136],[-72.481,-2.535,.148],[-72.013,-2.535,.191],[-71.545,-2.535,.129],[-71.078,-2.535,.144],[-70.61,-2.535,.157],[-77.391,-2.94,.164],[-76.923,-2.94,.139],[-76.456,-2.94,.141],[-75.988,-2.94,.148],[-75.521,-2.94,.175],[-75.053,-2.94,.176],[-74.585,-2.94,.167],[-74.118,-2.94,.15],[-73.65,-2.94,.15],[-73.182,-2.94,.139],[-72.715,-2.94,.192],[-72.247,-2.94,.169],[-71.779,-2.94,.187],[-71.312,-2.94,.165],[-70.844,-2.94,.133],[-70.376,-2.94,.192],[-78.093,-3.345,.217],[-77.625,-3.345,.154],[-77.157,-3.345,.164],[-76.69,-3.345,.128],[-76.222,-3.345,.155],[-75.754,-3.345,.149],[-75.287,-3.345,.162],[-74.819,-3.345,.16],[-74.351,-3.345,.134],[-73.884,-3.345,.18],[-73.416,-3.345,.161],[-72.948,-3.345,.169],[-72.481,-3.345,.159],[-72.013,-3.345,.163],[-71.545,-3.345,.188],[-71.078,-3.345,.166],[-70.61,-3.345,.145],[-80.665,-3.75,.176],[-78.326,-3.75,.283],[-77.859,-3.75,.219],[-77.391,-3.75,.169],[-76.923,-3.75,.14],[-76.456,-3.75,.163],[-75.988,-3.75,.176],[-75.521,-3.75,.177],[-75.053,-3.75,.172],[-74.585,-3.75,.172],[-74.118,-3.75,.16],[-73.65,-3.75,.135],[-73.182,-3.75,.198],[-72.715,-3.75,.169],[-72.247,-3.75,.129],[-71.779,-3.75,.127],[-71.312,-3.75,.123],[-70.844,-3.75,.156],[-80.899,-4.155,.244],[-78.56,-4.155,.347],[-78.093,-4.155,.245],[-77.625,-4.155,.158],[-77.157,-4.155,.173],[-76.69,-4.155,.18],[-76.222,-4.155,.197],[-75.754,-4.155,.139],[-75.287,-4.155,.124],[-74.819,-4.155,.19],[-74.351,-4.155,.167],[-73.884,-4.155,.128],[-73.416,-4.155,.192],[-72.948,-4.155,.198],[-72.481,-4.155,.187],[-72.013,-4.155,.145],[-71.545,-4.155,.177],[-71.078,-4.155,.125],[-70.61,-4.155,.137],[-70.142,-4.155,.143],[-81.132,-4.56,.224],[-80.665,-4.56,.236],[-80.197,-4.56,.484],[-79.729,-4.56,.744],[-78.326,-4.56,.498],[-77.859,-4.56,.237],[-77.391,-4.56,.208],[-76.923,-4.56,.178],[-76.456,-4.56,.182],[-75.988,-4.56,.149],[-75.521,-4.56,.193],[-75.053,-4.56,.137],[-74.585,-4.56,.179],[-74.118,-4.56,.177],[-73.65,-4.56,.166],[-73.182,-4.56,.156],[-72.715,-4.56,.192],[-72.247,-4.56,.138],[-80.899,-4.965,.299],[-80.431,-4.965,.392],[-79.963,-4.965,.841],[-79.496,-4.965,1.125],[-78.56,-4.965,.5],[-78.093,-4.965,.347],[-77.625,-4.965,.267],[-77.157,-4.965,.179],[-76.69,-4.965,.156],[-76.222,-4.965,.137],[-75.754,-4.965,.177],[-75.287,-4.965,.192],[-74.819,-4.965,.161],[-74.351,-4.965,.13],[-73.884,-4.965,.175],[-73.416,-4.965,.186],[-72.948,-4.965,.196],[-80.665,-5.37,.226],[-80.197,-5.37,.64],[-79.729,-5.37,.569],[-79.262,-5.37,1.012],[-78.794,-5.37,.821],[-78.326,-5.37,.578],[-77.859,-5.37,.283],[-77.391,-5.37,.209],[-76.923,-5.37,.187],[-76.456,-5.37,.198],[-75.988,-5.37,.177],[-75.521,-5.37,.127],[-75.053,-5.37,.191],[-74.585,-5.37,.16],[-74.118,-5.37,.146],[-73.65,-5.37,.132],[-73.182,-5.37,.132],[-80.431,-5.775,.246],[-79.963,-5.775,.431],[-79.496,-5.775,.904],[-79.028,-5.775,1.002],[-78.56,-5.775,.965],[-78.093,-5.775,.673],[-77.625,-5.775,.316],[-77.157,-5.775,.154],[-76.69,-5.775,.168],[-76.222,-5.775,.141],[-75.754,-5.775,.188],[-75.287,-5.775,.195],[-74.819,-5.775,.192],[-74.351,-5.775,.153],[-73.884,-5.775,.19],[-73.416,-5.775,.198],[-80.665,-6.18,.204],[-80.197,-6.18,.264],[-79.729,-6.18,.601],[-79.262,-6.18,.613],[-78.794,-6.18,1.131],[-78.326,-6.18,.637],[-77.859,-6.18,.449],[-77.391,-6.18,.328],[-76.923,-6.18,.239],[-76.456,-6.18,.188],[-75.988,-6.18,.136],[-75.521,-6.18,.138],[-75.053,-6.18,.166],[-74.585,-6.18,.125],[-74.118,-6.18,.177],[-73.65,-6.18,.177],[-79.963,-6.585,.488],[-79.496,-6.585,.727],[-79.028,-6.585,1.069],[-78.56,-6.585,.953],[-78.093,-6.585,.55],[-77.625,-6.585,.358],[-77.157,-6.585,.28],[-76.69,-6.585,.186],[-76.222,-6.585,.135],[-75.754,-6.585,.181],[-75.287,-6.585,.18],[-74.819,-6.585,.168],[-74.351,-6.585,.142],[-73.884,-6.585,.157],[-73.416,-6.585,.13],[-79.729,-6.99,.473],[-79.262,-6.99,.788],[-78.794,-6.99,.974],[-78.326,-6.99,.688],[-77.859,-6.99,.511],[-77.391,-6.99,.515],[-76.923,-6.99,.267],[-76.456,-6.99,.165],[-75.988,-6.99,.153],[-75.521,-6.99,.184],[-75.053,-6.99,.146],[-74.585,-6.99,.142],[-74.118,-6.99,.191],[-79.496,-7.395,.458],[-79.028,-7.395,.614],[-78.56,-7.395,.737],[-78.093,-7.395,.988],[-77.625,-7.395,.76],[-77.157,-7.395,.459],[-76.69,-7.395,.25],[-76.222,-7.395,.209],[-75.754,-7.395,.203],[-75.287,-7.395,.184],[-74.819,-7.395,.15],[-74.351,-7.395,.146],[-79.262,-7.8,.596],[-78.794,-7.8,.823],[-78.326,-7.8,1.156],[-77.859,-7.8,1.094],[-77.391,-7.8,.548],[-76.923,-7.8,.38],[-76.456,-7.8,.268],[-75.988,-7.8,.136],[-75.521,-7.8,.197],[-75.053,-7.8,.165],[-74.585,-7.8,.166],[-74.118,-7.8,.151],[-78.56,-8.205,.878],[-78.093,-8.205,1.112],[-77.625,-8.205,.633],[-77.157,-8.205,.627],[-76.69,-8.205,.343],[-76.222,-8.205,.203],[-75.754,-8.205,.166],[-75.287,-8.205,.204],[-74.819,-8.205,.197],[-74.351,-8.205,.154],[-73.884,-8.205,.141],[-78.326,-8.61,1.087],[-77.859,-8.61,1.064],[-77.391,-8.61,.955],[-76.923,-8.61,.669],[-76.456,-8.61,.327],[-75.988,-8.61,.272],[-75.521,-8.61,.175],[-75.053,-8.61,.131],[-74.585,-8.61,.184],[-74.118,-8.61,.15],[-73.65,-8.61,.148],[-78.56,-9.015,.694],[-78.093,-9.015,.741],[-77.625,-9.015,1.223],[-77.157,-9.015,.835],[-76.69,-9.015,.572],[-76.222,-9.015,.362],[-75.754,-9.015,.189],[-75.287,-9.015,.141],[-74.819,-9.015,.193],[-74.351,-9.015,.16],[-73.884,-9.015,.132],[-73.416,-9.015,.148],[-78.326,-9.42,.474],[-77.859,-9.42,.765],[-77.391,-9.42,1.01],[-76.923,-9.42,.674],[-76.456,-9.42,.431],[-75.988,-9.42,.288],[-75.521,-9.42,.18],[-75.053,-9.42,.187],[-74.585,-9.42,.195],[-74.118,-9.42,.165],[-73.65,-9.42,.157],[-73.182,-9.42,.147],[-78.093,-9.825,.603],[-77.625,-9.825,1.101],[-77.157,-9.825,1.021],[-76.69,-9.825,.73],[-76.222,-9.825,.445],[-75.754,-9.825,.385],[-75.287,-9.825,.187],[-74.819,-9.825,.153],[-74.351,-9.825,.203],[-73.884,-9.825,.192],[-73.416,-9.825,.128],[-72.948,-9.825,.173],[-72.481,-9.825,.142],[-77.859,-10.23,.488],[-77.391,-10.23,.728],[-76.923,-10.23,.787],[-76.456,-10.23,.967],[-75.988,-10.23,.523],[-75.521,-10.23,.299],[-75.053,-10.23,.239],[-74.585,-10.23,.17],[-74.118,-10.23,.125],[-73.65,-10.23,.161],[-73.182,-10.23,.138],[-72.715,-10.23,.14],[-72.247,-10.23,.181],[-71.779,-10.23,.143],[-71.312,-10.23,.184],[-70.844,-10.23,.178],[-77.625,-10.635,.491],[-77.157,-10.635,.87],[-76.69,-10.635,1.207],[-76.222,-10.635,.801],[-75.754,-10.635,.755],[-75.287,-10.635,.48],[-74.819,-10.635,.295],[-74.351,-10.635,.15],[-73.884,-10.635,.13],[-73.416,-10.635,.165],[-72.948,-10.635,.125],[-72.481,-10.635,.169],[-72.013,-10.635,.177],[-71.545,-10.635,.145],[-71.078,-10.635,.132],[-77.391,-11.04,.728],[-76.923,-11.04,.607],[-76.456,-11.04,1.197],[-75.988,-11.04,1.092],[-75.521,-11.04,.615],[-75.053,-11.04,.459],[-74.585,-11.04,.344],[-74.118,-11.04,.151],[-73.65,-11.04,.18],[-73.182,-11.04,.189],[-72.715,-11.04,.139],[-72.247,-11.04,.158],[-71.779,-11.04,.174],[-71.312,-11.04,.149],[-70.844,-11.04,.182],[-69.909,-11.04,.128],[-77.157,-11.445,.518],[-76.69,-11.445,.777],[-76.222,-11.445,1.192],[-75.754,-11.445,.943],[-75.287,-11.445,.655],[-74.819,-11.445,.617],[-74.351,-11.445,.263],[-73.884,-11.445,.182],[-73.416,-11.445,.216],[-72.948,-11.445,.128],[-72.481,-11.445,.126],[-72.013,-11.445,.142],[-71.545,-11.445,.123],[-71.078,-11.445,.173],[-70.61,-11.445,.133],[-70.142,-11.445,.134],[-69.675,-11.445,.18],[-76.923,-11.85,.535],[-76.456,-11.85,.845],[-75.988,-11.85,.787],[-75.521,-11.85,.714],[-75.053,-11.85,.641],[-74.585,-11.85,.516],[-74.118,-11.85,.415],[-73.65,-11.85,.215],[-73.182,-11.85,.239],[-72.715,-11.85,.171],[-72.247,-11.85,.203],[-71.779,-11.85,.15],[-71.312,-11.85,.14],[-70.844,-11.85,.148],[-70.376,-11.85,.195],[-69.909,-11.85,.178],[-69.441,-11.85,.195],[-76.69,-12.255,.518],[-76.222,-12.255,.701],[-75.754,-12.255,.819],[-75.287,-12.255,1.071],[-74.819,-12.255,.791],[-74.351,-12.255,.467],[-73.884,-12.255,.353],[-73.416,-12.255,.272],[-72.948,-12.255,.227],[-72.481,-12.255,.211],[-72.013,-12.255,.139],[-71.545,-12.255,.178],[-71.078,-12.255,.166],[-70.61,-12.255,.156],[-70.142,-12.255,.161],[-69.675,-12.255,.188],[-69.207,-12.255,.151],[-76.456,-12.66,.474],[-75.988,-12.66,.738],[-75.521,-12.66,1.02],[-75.053,-12.66,1.075],[-74.585,-12.66,1.032],[-74.118,-12.66,.787],[-73.65,-12.66,.638],[-73.182,-12.66,.391],[-72.715,-12.66,.332],[-72.247,-12.66,.204],[-71.779,-12.66,.191],[-71.312,-12.66,.139],[-70.844,-12.66,.138],[-70.376,-12.66,.19],[-69.909,-12.66,.192],[-69.441,-12.66,.173],[-68.973,-12.66,.199],[-76.222,-13.065,.338],[-75.754,-13.065,.727],[-75.287,-13.065,.796],[-74.819,-13.065,.765],[-74.351,-13.065,1.173],[-73.884,-13.065,.669],[-73.416,-13.065,.496],[-72.948,-13.065,.521],[-72.481,-13.065,.362],[-72.013,-13.065,.319],[-71.545,-13.065,.326],[-71.078,-13.065,.175],[-70.61,-13.065,.168],[-70.142,-13.065,.173],[-69.675,-13.065,.155],[-69.207,-13.065,.169],[-75.988,-13.47,.389],[-75.521,-13.47,.483],[-75.053,-13.47,1.009],[-74.585,-13.47,1.009],[-74.118,-13.47,1.194],[-73.65,-13.47,1.123],[-73.182,-13.47,.64],[-72.715,-13.47,.655],[-72.247,-13.47,.461],[-71.779,-13.47,.515],[-71.312,-13.47,.399],[-70.844,-13.47,.255],[-70.376,-13.47,.174],[-69.909,-13.47,.221],[-69.441,-13.47,.14],[-76.222,-13.875,.2],[-75.754,-13.875,.324],[-75.287,-13.875,.637],[-74.819,-13.875,.507],[-74.351,-13.875,.743],[-73.884,-13.875,.698],[-73.416,-13.875,1.005],[-72.948,-13.875,1.18],[-72.481,-13.875,.74],[-72.013,-13.875,.741],[-71.545,-13.875,.674],[-71.078,-13.875,.414],[-70.61,-13.875,.355],[-70.142,-13.875,.209],[-69.675,-13.875,.244],[-69.207,-13.875,.202],[-75.988,-14.28,.215],[-75.521,-14.28,.323],[-75.053,-14.28,.293],[-74.585,-14.28,.53],[-74.118,-14.28,.827],[-73.65,-14.28,.711],[-73.182,-14.28,1.077],[-72.715,-14.28,1.077],[-72.247,-14.28,1.076],[-71.779,-14.28,.727],[-71.312,-14.28,.791],[-70.844,-14.28,.581],[-70.376,-14.28,.386],[-69.909,-14.28,.232],[-69.441,-14.28,.233],[-75.754,-14.685,.164],[-75.287,-14.685,.281],[-74.819,-14.685,.277],[-74.351,-14.685,.349],[-73.884,-14.685,.539],[-73.416,-14.685,.517],[-72.948,-14.685,.642],[-72.481,-14.685,.797],[-72.013,-14.685,.715],[-71.545,-14.685,1.117],[-71.078,-14.685,.615],[-70.61,-14.685,.519],[-70.142,-14.685,.436],[-69.675,-14.685,.408],[-75.053,-15.09,.235],[-74.585,-15.09,.166],[-74.118,-15.09,.323],[-73.65,-15.09,.341],[-73.182,-15.09,.539],[-72.715,-15.09,.671],[-72.247,-15.09,.611],[-71.779,-15.09,.868],[-71.312,-15.09,.984],[-70.844,-15.09,.844],[-70.376,-15.09,.807],[-69.909,-15.09,.675],[-69.441,-15.09,.549],[-74.819,-15.495,.171],[-74.351,-15.495,.197],[-73.884,-15.495,.266],[-73.416,-15.495,.285],[-72.948,-15.495,.299],[-72.481,-15.495,.494],[-72.013,-15.495,.729],[-71.545,-15.495,.799],[-71.078,-15.495,1.088],[-70.61,-15.495,.807],[-70.142,-15.495,.963],[-69.675,-15.495,.64],[-74.118,-15.9,.159],[-73.65,-15.9,.158],[-73.182,-15.9,.154],[-72.715,-15.9,.277],[-72.247,-15.9,.417],[-71.779,-15.9,.358],[-71.312,-15.9,.656],[-70.844,-15.9,.586],[-70.376,-15.9,.767],[-69.909,-15.9,.808],[-69.441,-15.9,.503],[-72.948,-16.305,.202],[-72.481,-16.305,.263],[-72.013,-16.305,.29],[-71.545,-16.305,.273],[-71.078,-16.305,.444],[-70.61,-16.305,.897],[-70.142,-16.305,1.08],[-69.675,-16.305,.951],[-69.207,-16.305,.498],[-72.247,-16.71,.206],[-71.779,-16.71,.198],[-71.312,-16.71,.409],[-70.844,-16.71,.467],[-70.376,-16.71,.71],[-69.909,-16.71,1.159],[-69.441,-16.71,.583],[-71.545,-17.115,.267],[-71.078,-17.115,.406],[-70.61,-17.115,.565],[-70.142,-17.115,1.03],[-69.675,-17.115,1.113],[-71.312,-17.52,.187],[-70.844,-17.52,.297],[-70.376,-17.52,.761],[-69.909,-17.52,.667],[-70.61,-17.925,.344],[-70.142,-17.925,.407]]};var Su={n:7e3,tierra:[26,36,39,44,47,52,57,60,65,73,81,86,91,94,95,96,99,104,107,111,113,115,116,117,128,129,130,141,142,146,149,150,158,162,163,166,167,170,171,172,176,180,183,184,189,192,196,197,200,201,204,205,206,207,210,211,213,214,217,218,221,222,224,227,229,230,232,233,235,236,237,238,240,243,245,246,248,249,251,253,254,256,258,259,261,264,266,267,269,270,272,274,277,279,280,282,285,287,288,290,292,293,295,298,300,301,303,306,308,309,311,313,314,316,319,321,322,324,326,327,329,330,331,332,333,334,335,336,337,338,339,340,341,342,344,346,349,350,351,352,354,355,357,358,359,362,363,364,365,367,368,370,371,372,373,375,376,378,380,381,383,384,386,388,389,391,392,393,394,395,396,397,398,399,400,401,402,404,405,406,407,409,410,412,414,417,418,419,420,422,423,425,426,427,430,431,433,435,438,439,440,441,443,444,446,448,451,452,453,454,455,456,457,459,460,461,464,465,467,469,472,473,477,478,480,481,482,485,486,487,488,490,493,494,495,498,501,503,506,507,508,510,511,512,514,515,516,519,520,522,524,527,528,530,531,532,535,536,537,540,541,544,545,548,549,550,553,555,556,558,561,562,565,566,569,570,571,574,579,582,583,584,585,587,590,591,592,595,596,597,599,600,603,604,605,608,613,616,617,619,620,621,624,625,626,629,630,633,634,635,637,638,639,642,645,646,647,650,651,654,655,658,659,660,663,668,671,672,673,675,676,679,680,681,684,685,686,688,689,692,693,694,697,699,700,701,702,705,706,707,709,710,713,714,715,718,719,720,721,723,726,727,728,730,731,734,735,736,739,740,741,743,744,747,748,749,752,754,755,756,757,760,761,762,764,765,768,769,770,773,775,777,778,781,782,783,785,786,788,789,790,791,794,795,796,798,799,802,803,804,807,809,811,812,815,816,817,820,823,824,825,828,829,830,832,833,836,837,838,841,844,845,846,849,850,851,853,854,857,858,859,862,864,866,867,870,871,872,874,875,878,879,880,883,885,887,888,891,892,893,896,898,899,900,901,904,905,906,909,912,913,914,917,919,921,922,925,926,927,929,930,933,934,935,938,939,940,942,943,946,947,951,953,954,955,956,959,960,961,964,967,968,969,972,974,976,977,980,981,985,987,988,989,993,994,995,997,998,1001,1002,1003,1006,1008,1010,1011,1014,1015,1016,1019,1022,1023,1027,1028,1029,1031,1032,1035,1036,1040,1042,1044,1045,1048,1049,1050,1053,1056,1057,1058,1061,1063,1065,1066,1069,1070,1074,1078,1082,1083,1084,1087,1090,1091,1095,1097,1098,1099,1100,1103,1104,1105,1108,1110,1111,1112,1113,1116,1117,1118,1120,1121,1124,1125,1129,1131,1133,1134,1137,1138,1139,1142,1145,1146,1150,1152,1154,1155,1158,1159,1163,1165,1167,1171,1172,1176,1179,1180,1184,1188,1189,1192,1193,1194,1197,1199,1200,1201,1202,1205,1209,1210,1213,1214,1215,1218,1220,1222,1226,1227,1228,1231,1234,1235,1236,1239,1243,1244,1247,1248,1249,1252,1254,1256,1257,1260,1261,1265,1269,1270,1273,1277,1278,1281,1282,1283,1286,1290,1291,1294,1299,1302,1303,1304,1307,1309,1311,1315,1316,1320,1324,1325,1328,1332,1333,1336,1337,1341,1343,1345,1346,1349,1351,1354,1357,1358,1359,1362,1366,1370,1371,1375,1379,1380,1383,1387,1388,1391,1392,1393,1396,1398,1400,1401,1404,1405,1409,1412,1413,1417,1419,1421,1422,1425,1426,1430,1433,1434,1435,1438,1443,1446,1447,1451,1454,1455,1456,1459,1460,1464,1468,1469,1472,1474,1476,1477,1480,1481,1485,1487,1489,1490,1493,1498,1501,1502,1506,1508,1510,1511,1514,1515,1519,1523,1524,1527,1529,1532,1535,1536,1540,1542,1543,1544,1545,1548,1553,1557,1558,1561,1563,1565,1566,1569,1570,1574,1576,1577,1578,1579,1582,1587,1590,1591,1595,1597,1599,1600,1603,1608,1612,1613,1616,1618,1621,1624,1625,1629,1631,1633,1634,1637,1639,1642,1645,1646,1647,1650,1652,1654,1655,1658,1659,1660,1663,1665,1667,1668,1671,1673,1676,1679,1680,1681,1684,1686,1688,1689,1692,1697,1701,1702,1705,1707,1710,1713,1714,1715,1718,1720,1722,1723,1726,1728,1731,1734,1735,1736,1739,1741,1743,1744,1747,1749,1752,1756,1757,1760,1762,1765,1768,1769,1770,1773,1775,1781,1783,1786,1789,1790,1791,1794,1796,1798,1799,1802,1804,1807,1809,1812,1815,1817,1820,1823,1824,1825,1828,1830,1833,1836,1838,1841,1845,1846,1849,1851,1854,1857,1858,1859,1862,1864,1867,1870,1872,1875,1878,1879,1883,1885,1888,1891,1893,1896,1898,1901,1904,1906,1909,1912,1913,1914,1917,1919,1922,1925,1927,1930,1934,1935,1938,1940,1943,1946,1947,1948,1951,1953,1956,1959,1961,1964,1967,1968,1969,1972,1974,1980,1982,1985,1987,1990,1993,1995,1998,2001,2003,2006,2008,2011,2014,2016,2019,2023,2027,2029,2032,2035,2037,2040,2042,2045,2048,2050,2056,2057,2058,2061,2063,2066,2069,2071,2074,2076,2078,2079,2082,2084,2090,2092,2095,2097,2100,2103,2105,2112,2113,2116,2118,2121,2124,2126,2129,2131,2134,2137,2139,2145,2147,2150,2152,2155,2158,2160,2165,2167,2171,2173,2175,2176,2179,2181,2184,2186,2189,2192,2194,2201,2202,2205,2207,2210,2213,2215,2218,2220,2222,2223,2226,2228,2230,2236,2239,2241,2243,2244,2247,2249,2256,2257,2262,2265,2270,2273,2275,2278,2281,2283,2285,2291,2294,2296,2299,2302,2304,2309,2311,2317,2323,2325,2328,2330,2333,2336,2338,2340,2345,2346,2351,2354,2359,2362,2364,2366,2372,2380,2383,2385,2387,2388,2391,2393,2395,2399,2400,2401,2406,2409,2414,2417,2419,2421,2422,2425,2427,2435,2440,2443,2446,2448,2453,2455,2461,2469,2472,2474,2476,2477,2480,2482,2490,2495,2501,2503,2506,2508,2510,2514,2516,2524,2529,2532,2535,2537,2542,2545,2550,2558,2561,2563,2565,2566,2571,2579,2584,2586,2590,2592,2597,2600,2605,2613,2618,2620,2621,2624,2626,2631,2634,2639,2645,2647,2650,2652,2660,2668,2673,2675,2679,2681,2686,2687,2689,2694,2702,2705,2707,2713,2715,2723,2728,2730,2734,2736,2741,2744,2749,2757,2762,2770,2775,2778,2783,2789,2791,2794,2796,2804,2812,2817,2819,2823,2825,2830,2831,2833,2838,2846,2849,2851,2854,2859,2861,2867,2872,2880,2882,2885,2888,2893,2895,2901,2906,2909,2914,2916,2920,2922,2927,2929,2935,2938,2940,2943,2948,2950,2954,2956,2961,2969,2971,2974,2975,2977,2982,2984,2990,2993,2995,2998,3003,3005,3011,3016,3018,3024,3026,3029,3032,3037,3039,3045,3050,3058,3060,3066,3071,3079,3081,3084,3087,3092,3094,3100,3105,3113,3115,3118,3121,3126,3128,3134,3136,3139,3145,3147,3149,3155,3168,3170,3173,3176,3179,3181,3183,3187,3189,3191,3202,3204,3210,3215,3223,3225,3231,3236,3238,3244,3257,3259,3265,3270,3272,3276,3278,3280,3289,3291,3293,3299,3312,3314,3320,3323,3325,3327,3333,3335,3346,3348,3354,3361,3365,3367,3369,3378,3380,3382,3388,3401,3403,3409,3414,3416,3420,3422,3424,3435,3437,3441,3443,3450,3454,3456,3458,3467,3469,3471,3477,3490,3492,3498,3503,3505,3509,3511,3513,3522,3524,3526,3532,3539,3543,3545,3547,3558,3560,3566,3568,3579,3581,3587,3594,3598,3600,3602,3606,3613,3615,3619,3621,3623,3634,3636,3647,3649,3653,3655,3657,3666,3668,3670,3676,3678,3683,3689,3691,3702,3704,3710,3712,3716,3723,3725,3733,3738,3744,3746,3757,3759,3763,3765,3767,3771,3772,3778,3780,3788,3791,3793,3799,3801,3810,3812,3814,3822,3826,3827,3833,3835,3843,3846,3848,3854,3856,3860,3867,3869,3877,3881,3882,3888,3890,3901,3902,3903,3909,3911,3915,3916,3920,3922,3924,3932,3935,3937,3943,3945,3956,3958,3966,3970,3971,3975,3977,3979,3987,3990,3992,3998,4e3,4004,4011,4013,4021,4026,4032,4034,4045,4047,4053,4055,4060,4066,4068,4076,4079,4081,4085,4087,4089,4100,4102,4110,4115,4121,4123,4134,4136,4142,4144,4155,4156,4157,4165,4170,4176,4178,4189,4191,4197,4199,4204,4210,4212,4216,4223,4225,4231,4233,4244,4246,4254,4259,4265,4267,4271,4278,4280,4286,4288,4292,4299,4301,4305,4309,4312,4314,4320,4322,4333,4335,4343,4348,4354,4356,4360,4362,4367,4369,4375,4377,4388,4390,4398,4403,4409,4411,4422,4424,4430,4432,4436,4443,4445,4449,4451,4456,4458,4464,4466,4477,4479,4483,4487,4498,4500,4504,4511,4513,4519,4521,4525,4532,4534,4538,4540,4542,4545,4553,4555,4559,4566,4568,4572,4575,4576,4580,4587,4589,4593,4595,4600,4602,4608,4610,4614,4621,4623,4627,4631,4642,4644,4648,4655,4657,4661,4665,4669,4676,4678,4682,4684,4689,4697,4699,4703,4710,4712,4716,4720,4724,4731,4733,4737,4744,4746,4750,4754,4758,4765,4767,4771,4773,4784,4786,4788,4792,4799,4801,4805,4809,4813,4820,4822,4826,4828,4833,4835,4839,4841,4843,4847,4854,4856,4860,4864,4868,4873,4875,4877,4881,4888,4890,4894,4898,4902,4909,4911,4915,4917,4923,4928,4930,4932,4936,4943,4945,4949,4957,4964,4966,4970,4977,4979,4983,4987,4991,4998,5e3,5004,5012,5017,5019,5021,5025,5032,5034,5038,5046,5053,5055,5059,5067,5068,5072,5076,5080,5087,5089,5093,5101,5106,5108,5110,5114,5121,5123,5127,5135,5142,5144,5148,5156,5161,5165,5169,5176,5178,5182,5190,5197,5199,5203,5211,5212,5216,5224,5231,5233,5237,5245,5250,5252,5254,5258,5265,5267,5271,5279,5286,5288,5292,5300,5301,5305,5309,5313,5320,5322,5326,5334,5341,5343,5347,5356,5360,5368,5375,5377,5389,5394,5398,5402,5409,5411,5423,5432,5445,5449,5457,5466,5478,5487,5500,5512,5521,5534,5555,5567,5589,5601,5610,5622,5644,5651,5656,5665,5678,5699,5733,5767,5788,5800,5822,5829,5855,5877,5911,5918,5966,6e3,6007,6055,6110,6144,6199,6233,6288,6343]};var zt=[2,8.5,14,19.5,24,28.5,35,40,46,50.5,54.5,60.5,64.5,70],sa=zt[13],ge={distribuidora:3.63,marcas:4.88,sede:6.34,huancayo:7.23,mision:8.84,importar:9.68,distribuir:10.28,calidad:10.81,peru:12.73,directo:14.54,conMarcas:15.55,permiso:16.42,todo:17.29,original:18.39,exploramos:20,otrosPaises:20.85,tendencias:22.42,ferias:24.34,feria1:25.36,feria2:26.66,feria3:27.34,distribuimos:28.66,marcaHoy:29.39,te:30.47,perlas:30.83,jugo:31.22,anio:32.01,marcaNueva:33.39,registro:36,sanitario:36.44,venta:37.72,boleta:38.38,factura:38.92,abastecemos:40.35,bodegas:40.95,minimarkets:41.47,cafeterias:42.23,precios:43.35,volumen:43.84,material:44.3,desdeHuancayo:46.34,despachamos:46.95,provincias:47.48,cajas:49.1,selladas:49.41,universidades:51.52,enFerias:52.64,eventos:53.15,vision:54.95,lideres:56,internacionales:56.56,solidez:58.46,cobertura:59.09,integridad:60.6,valorCalidad:61.55,compromiso:62.39,cercania:63.29,cierre:64.55,cotiza:66.42,whatsapp:67.32},Wn=.5,Xn=.28,[Ew,Xg,qg,Jg,Yg,hp,up,$g,Kg,jg,bu,Zg]=zt,Qg={somos:[ge.distribuidora-.6,Xg+Xn,"fondo"],mision:[Xg-Wn,qg+Xn,"fondo"],directo:[qg-Wn,Jg+.05,"fondo"],paises:[ge.tendencias-Wn,Yg+Xn,"fondo"],ferias:[Yg-Wn,hp+.1,"fondo"],producto:[hp+.8,up-.1,"producto"],garantia:[up-.2,ge.venta+.4,"fondo"],boleta:[ge.venta-.15,$g+Xn,"fondo"],clientes:[$g-Wn,Kg+.1,"fondo"],eventoA:[jg-Wn,bu+Xn,"fondo"],eventoB:[ge.enFerias-.4,bu+Xn,"fondo"],eventoC:[ge.eventos-.4,bu+Xn,"fondo"],vision:[bu-Wn,Zg+Xn,"fondo"],valores:[Zg-Wn,zt[12]+.05,"fondo"]},Ub=[[0,ge.distribuidora+.5],[Jg-.3,ge.tendencias+.15],[hp,up-.1],[Kg-.2,jg-.05],[zt[12]-.1,sa+9]],e1=s=>Math.max(0,...Ub.map(([e,t])=>Math.min(1,(s-e)/.25+(e?0:1),(t-s)/.3)));var Ob=6,t1=s=>/\.(mp4|webm|mov|m4v)$/i.test(s),Bb={somos:[[3,.46,.45,1.02],[8.8,.5,.45,1.12]],mision:[[8,.47,.6,1.22],[14.3,.47,.6,1.1]],directo:[[13.6,.5,.5,1],[16.2,.5,.5,1],[19.6,.5,.55,1.06]],paises:[[21.9,.56,.45,1],[24.3,.58,.47,1.1]],ferias:[[23.5,.48,.5,1],[28.6,.52,.47,1.08]],garantia:[[34.8,.5,.55,1],[38,.5,.6,1.12]],boleta:[[37.5,.46,.5,1],[40,.46,.5,1.1]],clientes:[[39.5,.49,.5,1],[46,.49,.5,1.04]],eventoA:[[51.8,.5,.5,1],[53.4,.2,.5,1]],eventoB:[[52,.8,.5,1]],vision:[[54,.5,.55,1.12],[60.8,.48,.5,1]],valores:[[60,.47,.5,1],[64.6,.47,.5,1.06]]},Eu=s=>s*s*(3-2*s),zl=(s,e,t)=>Math.min(t,Math.max(e,s));function zb(s,e,t){let n=["eventoA","eventoB","eventoC"].indexOf(s);if(n<0)return t;let i=Eu(zl((e-ge.enFerias+.3)/.55,0,1)),r=Eu(zl((e-ge.eventos+.3)/.55,0,1)),a=r/3,o=i*(1-a)/2,l=[0,1-a-o,1-a][n],c=[1-a-o,o,a][n],h=n?2:0;return{x:t.x+l*t.w+h,y:t.y,w:Math.max(0,c*t.w-h),h:t.h}}var n1=["directo","clientes"],kb=(s,e,t,n)=>n1.includes(s)&&!t.P?{...t.toma,y:n*.12,h:Math.min(n*.69,t.toma.w*.72)}:zb(s,e,t.toma);function Hb(s,e){let t=Bb[s];if(!t)return[.5,.5,1];if(e<=t[0][0])return t[0].slice(1);let n=t.findIndex(o=>e<o[0]);if(n<0)return t[t.length-1].slice(1);let[i,r]=[t[n-1],t[n]],a=Eu((e-i[0])/(r[0]-i[0]));return[1,2,3].map(o=>i[o]+(r[o]-i[o])*a)}function i1(s){let e=s?.REAL_MEDIA||{},t=s?.disponibles,n=m=>{let p=document.createElement("div");return p.className=m,p.setAttribute("aria-hidden","true"),p},i=n("cine-media"),r=n("cine-media cine-media-frente"),a={},o=1,l=1,c=nr(1,1),h=Object.entries(Qg).map(([m,[p,x,v]])=>{let b=e[m]||{};a[m]=0;let M=[b.src,b.fallbackSrc].filter(w=>w&&(!t||t.includes(w)));return{nombre:m,ini:p,fin:x,modo:v,c:b,fuentes:M,caja:null,el:null,lista:!1,pedida:!1}}).filter(m=>m.fuentes.length);function d(m){m.pedida=!0;let p=m.fuentes.shift();if(!p)return;let x=t1(p),v=document.createElement(x?"video":"img"),b=m.modo==="producto"&&!x&&m.c.isCutoutPng;if(m.caja||(m.caja=n(""),(m.modo==="fondo"?i:r).append(m.caja),g(m)),m.caja.className=`cine-medio cine-medio-${m.modo} medio-${m.nombre}${b?" es-recorte":""}`,m.caja.replaceChildren(v),m.modo==="fondo"){let w=n("cine-velo");w.style.opacity=m.c.overlayOpacity??0,m.caja.append(w),n1.includes(m.nombre)&&m.caja.append(n("cine-sombra"))}let M=()=>{m.el===v&&(m.lista=!1,m.el=null,d(m))};m.el=v,v.addEventListener("error",M,{once:!0}),x?(v.muted=v.defaultMuted=!0,v.loop=!0,v.playsInline=!0,v.preload="auto",v.addEventListener("loadeddata",()=>{v.playbackRate=Math.min(1,Math.max(.75,v.duration/(m.fin-m.ini)||1)),m.lista=!0},{once:!0})):(v.alt="",v.decoding="async",v.addEventListener("load",()=>{m.lista=!0},{once:!0})),v.src=p,x&&v.load()}let u=(m,p,x)=>Eu(zl(Math.min((m-p)/.4,(x-m)/.3),0,1));function f(m,p,x){let v=m.el,b=v.videoWidth||v.naturalWidth||16,M=v.videoHeight||v.naturalHeight||9,w=c.toma,T=Math.max(w.w/b,w.h/M),_=Math.max(x.w/b,x.h/M)/T,[S,I,L]=Hb(m.nombre,p),P=_*L,O=b*T*P,D=M*T*P,R=o+"x"+l;m.medida!==R&&(m.medida=R,v.style.width=`${b*T}px`,v.style.height=`${M*T}px`),v.style.transform=`translate(${(x.x+zl(x.w/2-S*O,x.w-O,0)).toFixed(1)}px, ${(x.y+zl(x.h*.48-I*D,x.h-D,0)).toFixed(1)}px) scale(${P.toFixed(4)})`}let g=m=>{if(m.modo!=="producto"||!m.caja)return;let p=c.toma;Object.assign(m.caja.style,{left:`${p.x+p.w*.14}px`,top:`${p.y+p.h*.12}px`,width:`${p.w*.72}px`,height:`${p.h*.76}px`})};return{fondo:i,frente:r,medir(m,p){o=m,l=p,c=nr(m,p),h.forEach(g)},pintar(m,p,x=null){for(let v of h){let b=m>=v.ini&&m<v.fin,M=x?.film===v.nombre?x:null;!v.pedida&&p&&m>=v.ini-Ob&&m<v.fin&&d(v);let w=h.some(_=>_!==v&&_.modo==="fondo"&&Math.abs(_.ini-v.fin)<1.2&&_.ini<v.fin&&_.lista),T=a[v.nombre]=!v.lista||!b?0:M?Math.min(1,M.k*4):v.nombre==="eventoB"||v.nombre==="eventoC"?1:u(m,["somos","garantia","boleta"].includes(v.nombre)||v.modo==="producto"?v.ini:-9,w?999:v.fin);if(v.caja){if(v.caja.style.opacity=T,v.caja.style.visibility=T>0?"visible":"hidden",v.modo==="producto")v.caja.style.transform=`translateY(${(Math.sin(m*1.2)*.8).toFixed(2)}cqh) scale(${(.95+T*.05).toFixed(3)})`;else if(v.modo==="fondo"&&T>0){let _=kb(v.nombre,m,c,l),S=M&&M.k<1?M:null,I=[_.y,_.x+_.w,_.y+_.h,_.x];S&&(I[0]=Math.max(I[0],S.y-S.h/2),I[1]=Math.min(I[1],S.x+S.w/2),I[2]=Math.min(I[2],S.y+S.h/2),I[3]=Math.max(I[3],S.x-S.w/2));let L=I[1]<=I[3]||I[2]<=I[0]?"inset(50%)":`inset(${I[0].toFixed(1)}px ${(o-I[1]).toFixed(1)}px ${(l-I[2]).toFixed(1)}px ${I[3].toFixed(1)}px round ${(S?S.r:0).toFixed(1)}px)`;v.corte!==L&&(v.corte=L,v.caja.style.clipPath=v.caja.style.webkitClipPath=L),v.el&&f(v,m,_)}v.el?.tagName==="VIDEO"&&v.lista&&(b&&p?v.el.paused&&!v.negado&&(v.negado=!0,v.el.play().then(()=>{v.negado=!1},_=>{_.name==="NotAllowedError"&&v.fuentes[0]&&!t1(v.fuentes[0])&&(v.lista=!1,d(v))})):(!v.el.paused||!b&&v.el.currentTime>0)&&(v.el.pause(),v.negado=!1,b||(v.el.currentTime=0)))}}return a},pausar(){h.forEach(m=>{m.el?.tagName==="VIDEO"&&m.el.pause(),m.negado=!1})}}}var Gb=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),mo=(s,e,t)=>s+(e-s)*t,go=s=>1-(1-s)**4,_o=s=>s<.5?4*s**3:1-(2-2*s)**3/2,yn=(s,e,t)=>Gb((s-e)/t),ln=s=>`<svg class="cv-ico" viewBox="0 0 48 48" aria-hidden="true">${s}</svg>`,an=(s,e=0)=>`<path d="${s}" pathLength="1" stroke-dasharray="1.02" data-a="traza" data-r="${e}"/>`,ra={importar:ln('<path d="M4 33h40l-5 9H10z"/><g data-a="baja" data-r=".1"><path d="M24 4v7M15 11h18v11H15zM21 11v11M27 11v11"/></g><path d="M12 33v-7h24v7"/>'),distribuir:ln('<g data-a="corre"><path d="M4 13h24v20H4zM28 20h9l6 7v6H28z"/><circle cx="13" cy="36" r="4"/><circle cx="35" cy="36" r="4"/></g><path d="M2 42h44" stroke-dasharray="5 4"/>'),marca:ln(`${an("M24 5a19 19 0 1 1 0 38a19 19 0 1 1 0-38")}${an("M5 24h38M24 5c-7 6-9 12-9 19s2 13 9 19c7-6 9-12 9-19s-2-13-9-19",.2)}`),tienda:ln('<path d="M8 8h32l5 11c0 4-6 5-7 1-1 4-8 4-9 0-1 4-9 4-10 0-1 4-8 4-9 0-1 4-7 3-7-1z"/><path d="M8 23v18h32V23"/><path d="M27 41V29h8v12M13 29h9v7h-9z"/>'),permiso:ln(`${an("M12 4h18l8 8v32H12zM30 4v8h8")}${an("M18 27l6 6 10-12",.25)}`),tendencia:ln(`<path d="M5 5v38h38"/>${an("M10 36l9-10 7 6 14-20")}${an("M31 11l9 1 0 9",.45)}`),gafete:ln(`<path d="M16 3l8 10 8-10"/><rect x="9" y="13" width="30" height="31" rx="5"/><circle cx="24" cy="25" r="5"/>${an("M15 38c2-5 16-5 18 0",.1)}`),documento:ln(`<path d="M12 4h18l8 8v32H12z"/><path d="M30 4v8h8"/>${an("M18 20h14")}${an("M18 27h14",.15)}${an("M18 34h9",.3)}`),bodega:ln('<path d="M6 9h36l3 9H3z"/><path d="M7 22v20h34V22M20 42V29h9v13"/><g data-a="baja"><path d="M3 18c0 5 8 5 8 0 0 5 9 5 9 0 0 5 8 5 8 0 0 5 9 5 9 0 0 5 8 5 8 0"/></g>'),minimarket:ln('<g data-a="corre"><path d="M3 7h7l6 23h20l6-17H13"/><circle cx="19" cy="38" r="3.4"/><circle cx="33" cy="38" r="3.4"/></g>'),cafeteria:ln(`<path d="M8 20h27v12a10 10 0 0 1-10 10h-7A10 10 0 0 1 8 32zM35 23h3a5 5 0 0 1 0 11h-3"/>${an("M16 14c-3-4 3-5 0-10")}${an("M26 14c-3-4 3-5 0-10",.2)}`),precios:ln('<g data-a="crece"><path d="M4 32h10v11H4z"/></g><g data-a="crece" data-r=".18"><path d="M19 21h10v22H19zM19 32h10"/></g><g data-a="crece" data-r=".36"><path d="M34 7h10v36H34zM34 19h10M34 31h10"/></g>'),material:ln('<path d="M12 44h24M24 44V40"/><g data-a="crece" data-r=".05"><path d="M12 4h24v36H12z"/><path d="M18 12h12M18 19h12"/><circle cx="24" cy="30" r="5"/></g>'),pin:ln('<g data-a="baja"><path d="M24 44C14 31 9 25 9 18a15 15 0 0 1 30 0c0 7-5 13-15 26z"/><circle cx="24" cy="18" r="6"/></g>'),solidez:ln('<g data-a="crece"><path d="M4 34h19v9H4zM25 34h19v9H25z"/></g><g data-a="baja" data-r=".15"><path d="M14 23h20v9H14z"/></g><g data-a="baja" data-r=".32"><path d="M19 12h10v9H19z"/></g>'),cobertura:ln(`${an("M24 24L9 11M24 24l17-9M24 24L10 38M24 24l15 14M24 24V5")}<circle cx="24" cy="24" r="4.5"/><circle cx="8" cy="10" r="3"/><circle cx="42" cy="14" r="3"/><circle cx="9" cy="39" r="3"/><circle cx="40" cy="39" r="3"/><circle cx="24" cy="5" r="3"/>`),integridad:ln(`${an("M24 4l17 6v13c0 11-8 17-17 21C15 40 7 34 7 23V10z")}${an("M16 24l6 6 11-13",.3)}`),calidad:ln(an("M24 5l6 13 14 1-11 9 4 14-13-8-13 8 4-14L4 19l14-1z")),compromiso:ln(`${an("M4 14l9-4 11 6 11-6 9 4v18l-7 3")}${an("M11 35l10 7c2 1 4 0 4-2 2 2 5 1 5-1 3 1 5-1 4-3 2 0 4-2 3-4L24 22l-6 5c-3 1-5-2-4-4l6-7",.2)}`),cercania:ln(an("M24 42C9 32 4 25 4 17A10 10 0 0 1 24 13a10 10 0 0 1 20 4c0 8-5 15-20 25z")),recibo:ln(`<path d="M11 4h26v39l-4.3-3.5-4.3 3.5-4.4-3.5-4.4 3.5-4.3-3.5L11 43z"/>${an("M18 14h12")}${an("M18 22h12",.15)}${an("M18 30h7",.3)}`),caja:ln(`<path d="M5 15l19-9 19 9v19l-19 9-19-9z"/><path d="M5 15l19 9 19-9M24 24v19"/>${an("M14.5 10.5l19 9v7")}`),universidad:ln(`<path d="M3 18L24 8l21 10-21 10z"/><path d="M11 23v11c7 7 19 7 26 0V23"/>${an("M43 19v13")}`),calendario:ln(`<path d="M6 10h36v32H6zM6 19h36M15 5v9M33 5v9"/>${an("M16 30l6 6 11-12")}`),whatsapp:'<svg class="cv-ico cv-ico-wa" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.200-1.400A10 10 0 1 0 12 2zm5.800 14.100c-.2.700-1.400 1.300-2 1.400-.5.100-1.200.1-1.900-.1-.4-.1-1-.3-1.700-.6-3-1.300-5-4.3-5.100-4.500-.2-.2-1.200-1.600-1.200-3.100s.8-2.200 1.100-2.500c.3-.3.600-.4.800-.4h.6c.2 0 .4 0 .6.5l.9 2.100c.1.2.1.300 0 .5l-.3.5-.5.500c-.1.100-.3.300-.1.600.2.300.800 1.300 1.700 2.100 1.200 1 2.100 1.400 2.400 1.500.3.100.5.100.6-.1l.9-1.100c.2-.3.4-.2.6-.1l2 1c.3.100.5.200.6.300.1.200.1.700-.1 1.400z"/></svg>'},kt=(s,e,t="")=>`<span class="cv-t ${t}" data-t="${s}" data-v="${e}"></span>`,s1=(s,e,t,n="",i="")=>`<span class="cv-cifra ${n}" data-v="${e}" data-d="${t}">${[...s].map(r=>`<span class="cv-dig"><span class="cv-rueda" data-n="${r}">${"01234567890123456789".split("").map(a=>`<i>${a}</i>`).join("")}</span></span>`).join("")}${i&&`<b>${i}</b>`}</span>`,Fs=(s,e,t,n,i)=>({id:s,t:e,c:t,html:n,...i}),r1=(s,e,t,n)=>Fs(s,e,"cv-celda",ra[t]+`<span class="cv-pila">${n}</span>`),Fn=(s,e,t,n)=>r1(s,e,t,kt(n,e,"cv-fuerte")),Ti=(s,e,...t)=>Fs(s,e,"cv-titulo",t.join("")),dp=s=>`<span class="cv-visto" data-v="${s}">${ln(an("M9 25l10 10 20-22"))}</span>`,Vb=s=>[[[Fs("cabecera",ge.distribuidora-.3,"cv-cabecera",ra.tienda+`<b>FYP CORP</b><span class="cv-pais"><img src="${s}img/banderas/pe.svg" alt="">${kt("somos.0",ge.distribuidora)}</span>`)],[Ti("somos",ge.distribuidora,kt("somos.1",ge.distribuidora,"cv-h"),kt("somos.2",ge.marcas,"cv-h2 cv-oro"))],[r1("sede",ge.sede,"pin",kt("sede.0",ge.sede,"cv-ceja")+kt("sede.1",ge.huancayo,"cv-fuerte"))]],[[Ti("mision",ge.mision,kt("mision.0",ge.mision,"cv-ceja"))],[Fn("importar",ge.importar,"importar","accion.importar"),Fn("distribuir",ge.distribuir,"distribuir","accion.distribuir")],[Ti("calidad",ge.calidad,kt("mision.1",ge.calidad,"cv-h"),kt("mision.2",ge.peru,"cv-h2 cv-oro"))]],[[Ti("directo",ge.directo,kt("directo.0",ge.directo,"cv-ceja"),kt("directo.1",ge.directo,"cv-h"))],[Fn("marca",ge.conMarcas,"marca","accion.marca"),Fs("fyp",ge.conMarcas+.15,"cv-celda",ra.tienda+'<span class="cv-pila"><b class="cv-fuerte">FYP CORP</b></span>')],[Fn("permiso",ge.permiso,"permiso","accion.permiso"),Fs("original",ge.todo,"cv-celda cv-cien",s1("100",ge.todo,ge.original-ge.todo,"","%")+`<span class="cv-pila">${kt("original",ge.original)}</span>`)]],[[Ti("paises",ge.exploramos,kt("paises.0",ge.exploramos,"cv-ceja"),kt("paises.1",ge.exploramos,"cv-h"),kt("paises.2",ge.otrosPaises,"cv-h2 cv-oro"))],[Fn("tendencia",ge.tendencias,"tendencia","accion.tendencias")]],[[Ti("ferias",ge.ferias,kt("ferias.0",ge.ferias,"cv-ceja"),kt("ferias.1",ge.ferias,"cv-h"))],...[0,1,2].map(e=>[Fn("feria"+e,ge["feria"+(e+1)],"gafete","ferias_nombres."+e)])],[[Ti("hoy",ge.marcaHoy,kt("marca",ge.marcaHoy,"cv-h"),kt("producto.0",ge.te,"cv-h2 cv-oro"),kt("producto.1",ge.jugo,"cv-h2 cv-oro"))],[Fs("nueva",ge.anio,"cv-celda cv-anio",s1("2027",ge.anio,.95)+`<span class="cv-pila">${kt("accion.nueva",ge.marcaNueva,"cv-fuerte")}</span>`)]],[[Ti("confianza",zt[6]+Xn,kt("garantia.0",zt[6]+Xn,"cv-h"))],[Fs("registro",ge.registro,"cv-celda",ra.documento+`<span class="cv-pila">${kt("sellos.1",ge.registro,"cv-fuerte")}</span>`+dp(ge.sanitario+.2))],[Fs("recibo",ge.venta,"cv-celda",ra.recibo+`<span class="cv-pila">${kt("sellos.2",ge.boleta,"cv-fuerte")}</span>`+dp(ge.factura+.1))]],[[Ti("abastecemos",ge.abastecemos,kt("clientes.0",ge.abastecemos,"cv-h"))],[Fn("c0",ge.bodegas,"bodega","clientes.1.0"),Fn("c1",ge.minimarkets,"minimarket","clientes.1.1"),Fn("c2",ge.cafeterias,"cafeteria","clientes.1.2")],[Fn("precios",ge.precios,"precios","clientes.1.3"),Fn("material",ge.material,"material","clientes.1.4")]],[[Ti("envios",ge.desdeHuancayo,kt("sede.1",ge.desdeHuancayo,"cv-ceja"),kt("envios.0",ge.despachamos,"cv-h2"),kt("envios.1",ge.provincias,"cv-h cv-oro"))],[Fs("selladas",ge.cajas,"cv-celda",ra.caja+`<span class="cv-pila">${kt("accion.selladas",ge.cajas,"cv-fuerte")}</span>`+dp(ge.selladas+.25))]],[[Ti("encuentras",zt[9]+Xn,kt("eventos.0",zt[9]+Xn,"cv-h"))],[Fn("universidades",ge.universidades,"universidad","accion.universidades"),Fn("enFerias",ge.enFerias,"gafete","accion.ferias"),Fn("eventos",ge.eventos,"calendario","accion.eventos")]],[[Ti("vision",ge.vision,kt("vision.0",ge.vision,"cv-ceja"))],[Ti("lideres",ge.lideres,kt("vision.1",ge.lideres,"cv-h"),kt("vision.2",ge.internacionales,"cv-h2 cv-oro"))],[Fn("solidez",ge.solidez,"solidez","accion.solidez"),Fn("cobertura",ge.cobertura,"cobertura","accion.cobertura")]],[[Ti("valores",ge.integridad,kt("accion.valores",ge.integridad,"cv-ceja"))],[Fn("v0",ge.integridad,"integridad","valores.0"),Fn("v1",ge.valorCalidad,"calidad","valores.1")],[Fn("v2",ge.compromiso,"compromiso","valores.2"),Fn("v3",ge.cercania,"cercania","valores.3")]]],fp=[{t:zt[1],de:[0,"sede"],film:"mision"},{t:zt[2],de:[1,"calidad"],film:"directo"},{t:zt[3]+.1,de:[2,"original"],a:"globo"},{t:zt[4],de:[3,"tendencia"],film:"ferias"},{t:zt[6],de:[5,"nueva"],film:"garantia"},{t:zt[7],de:[6,"recibo"],film:"clientes"},{t:zt[8]+.1,de:[7,"material"],a:"pin"},{t:zt[9],de:[8,"selladas"],film:"eventoA"},{t:zt[10],de:[9,"eventos"],film:"vision"},{t:zt[11],de:[10,"cobertura"],film:"valores"}],Wb=.84,pp=ge.distribuidora-.55,Xb=zt[12];function a1(s){let e=(P,O)=>{let D=document.createElement("div");return D.className=P,O?.append(D),D},t=e("cv-capa"),n=e("cv-hoja",t),i=e("cv-viajero",t),r=1,a=1,o=nr(1,1),l="es",c=null;function h(P,O){P.el=e(`cv ${P.c}`,O),P.el.innerHTML=P.html;let D=R=>[...P.el.querySelectorAll(R)];P.textos=D("[data-t]"),P.textos.forEach((R,H)=>{let q=Math.min(+R.dataset.v,P.t+H*.12);R.dataset.e=q}),P.lineas=P.textos.filter(R=>+R.dataset.v>+R.dataset.e+.2).map(R=>({el:R,v:+R.dataset.v})),P.partes=D("[data-a]").filter(R=>!R.closest(".cv-visto")).map(R=>({el:R,a:R.dataset.a,r:+R.dataset.r||0})),P.cifras=D(".cv-cifra").map(R=>({t:+R.dataset.v,d:+R.dataset.d,ruedas:[...R.querySelectorAll(".cv-rueda")]})),P.vistos=D(".cv-visto").map(R=>({el:R,t:+R.dataset.v,traza:R.querySelector("path")})),P.onda=D(".cv-onda")[0]}let d=Vb(s).map((P,O)=>{let D={i:O,ini:O?zt[O]:pp,fin:zt[O+1],caja:e("cv-escena",n)};return D.filas=P.map((R,H)=>{H||(R[0].t=Math.min(R[0].t,D.ini-.08)),R.forEach((G,J)=>{G.voz=G.t,J&&!G.c.includes("cv-cien")&&(G.t=R[0].t+J*.1)});let q={piezas:R,t:R[0].t,linea:H?e("cv-linea",D.caja):null};return R.forEach((G,J)=>{G.corte=J?e("cv-corte",D.caja):null,h(G,D.caja)}),q.n=R.length,q.n>2&&R.forEach(G=>G.el.classList.add("es-tercio")),q}),D.piezas=P.flat(),D}),u=Fs("cotiza",ge.cotiza,"cv-wa",ra.whatsapp+kt("accion.whatsapp",ge.cotiza)+'<span class="cv-onda"></span>');h(u,t);let f=([P,O])=>d[P].piezas.find(D=>D.id===O);fp.forEach(P=>{P.desde=f(P.de)});let g=P=>P==="marca"?"Popping Jacky":P==="original"?c.sellos[0].replace(/100\s*%\s*/,""):P.split(".").reduce((O,D)=>O?.[D],c)??"",m=P=>/^(ja|zh)/.test(l)&&/[\u3040-\u9fff]/.test(P);function p(P){return m(P)?Intl.Segmenter?[...new Intl.Segmenter(l,{granularity:"word"}).segment(P)].reduce((O,{segment:D,isWordLike:R})=>(R===!1&&O.length?O[O.length-1]+=D:O.push(D),O),[]):[P]:P.split(" ")}function x(P,O,D){l=O,c={...P,ferias_nombres:D},[u,...d.flatMap(R=>R.piezas)].forEach(R=>{R.palabras=[],R.textos.forEach(H=>{let q=g(H.dataset.t),G=p(q),J=m(q);H.replaceChildren(),G.forEach(($,j)=>{let le=document.createElement("span"),se=document.createElement("b");le.className="cv-m",se.textContent=$,le.append(se),j&&!J&&H.append(" "),H.append(le),R.palabras.push({el:se,t:+H.dataset.e+j*.035})})})})}let v=16;function b(P,O){r=P,a=O,o=nr(P,O);let{P:D,hoja:R}=o;t.classList.toggle("es-vertical",D),v=D?Math.min(r*.0455,a*.0275):Math.max(6.5,Math.min(r*.0172,a*.0306)),n.style.width=`${R.w}px`,n.style.fontSize=`${v}px`,d.forEach(H=>{let q=v;for(let G=0;G<3;G++){H.caja.style.fontSize=`${q}px`,H.alto=0;let J=1,$=[];if(H.filas.forEach(le=>{le.piezas.forEach(se=>{se.w=R.w/le.n,se.el.style.width=`${se.w}px`,se.el.style.height="",se.textos.forEach(He=>{He.style.fontSize=""}),se.textos.forEach(He=>{let X=se.palabras.filter(xe=>He.contains(xe.el)).reduce((xe,Oe)=>Math.max(xe,Oe.el.offsetWidth),0),fe=Math.min(1,He.clientWidth/X*.97||1);le.n>1&&He.classList.contains("cv-fuerte")?($.push(He),J=Math.min(J,fe)):fe<1&&(He.style.fontSize=`${(parseFloat(getComputedStyle(He).fontSize)*fe).toFixed(2)}px`)})})}),J<1){let le=$.map(se=>parseFloat(getComputedStyle(se).fontSize));$.forEach((se,He)=>{se.style.fontSize=`${(le[He]*J).toFixed(2)}px`})}H.filas.forEach(le=>{le.h=Math.max(...le.piezas.map(se=>se.el.offsetHeight)),le.y=H.alto,H.alto+=le.h,le.piezas.forEach((se,He)=>{se.h=le.h,se.x=R.w/le.n*He,se.el.style.height=`${le.h}px`})});let j=(R.fin-R.y)/H.alto;if(j>=.995)break;q*=Math.max(.6,j)}H.y=D?R.y:(R.y+R.fin-H.alto)/2}),u.el.style.fontSize=`${v*1.1}px`,u.w=u.el.offsetWidth,u.h=u.el.offsetHeight}let M={ventana:null},w=(P,O)=>P.filas.reduce((D,R,H)=>D+R.h*(H?_o(yn(O,R.t-.22,.5)):1),0),T=(P,O,D,R)=>{P[O]!==D&&(P[O]=D,R(D))},_=(P,O)=>{let D=O.filas.find(R=>R.piezas.includes(P));return{x:o.hoja.x+P.x+P.w/2,y:O.y+D.y+D.h/2,w:P.w,h:D.h}};function S(P,O={}){if(M.ventana=null,!c)return M;let D=d.findIndex(X=>P<X.fin-.2);D<0&&(D=d.length-1);let R=d[D],H=d[D-1],q=_o(yn(P,pp,.6)),G=_o(yn(P,Xb-.35,.35)),J=H?_o(yn(P,R.ini-.2,.5)):1,$=mo(H?H.alto:0,w(R,P),H?J:q),j=mo(H?H.y:R.y,R.y,J),le=yn(P,pp,.3)*(1-G);T(n,"op",le.toFixed(3),X=>{n.style.opacity=X,n.style.visibility=le>0?"visible":"hidden"}),T(n,"alto",$.toFixed(1),X=>{n.style.height=`${X}px`}),T(n,"lugar",`translate(${o.hoja.x.toFixed(1)}px, ${(j+G*v).toFixed(1)}px)`,X=>{n.style.transform=X}),d.forEach(X=>{let fe=le>0&&P>=X.ini-.16&&P<X.fin;if(T(X,"ver",fe,()=>{X.caja.style.visibility=fe?"inherit":"hidden"}),!fe)return;let xe=X.i<d.length-1?yn(P,X.fin-.28,.24):0;T(X,"va",xe,()=>{X.caja.style.opacity=1-xe,X.caja.style.transform=`translateY(${(-xe*xe*.6).toFixed(3)}em)`}),X.filas.forEach(Oe=>{if(Oe.linea){let pe=_o(yn(P,Oe.t-.22,.6));T(Oe,"k",pe,()=>{Oe.linea.style.transform=`translateY(${Oe.y}px) scaleX(${pe.toFixed(4)})`}),Oe.linea.style.opacity=pe>0?1:0}Oe.piezas.forEach(pe=>{let Be=go(yn(P,pe.t-.08,.6));pe.corte&&T(pe.corte,"k",`translate(${pe.x.toFixed(1)}px, ${Oe.y}px) scaleY(${(Be*.56).toFixed(3)})`,_t=>{pe.corte.style.height=`${Oe.h}px`,pe.corte.style.transform=_t,pe.corte.style.opacity=Be}),T(pe,"k",`translate(${pe.x.toFixed(1)}px, ${(Oe.y+(1-Be)*v*.7).toFixed(1)}px)`,_t=>{pe.el.style.transform=_t}),T(pe,"luz",(Be*(.36+.64*yn(P,pe.voz-.12,.3))).toFixed(3),_t=>{pe.el.style.opacity=_t}),Be>0&&I(pe,P)})})});{let X=go(yn(P,ge.cotiza-.1,.6)),fe=yn(P,ge.whatsapp,.3),xe=yn(P,ge.whatsapp,.7);u.el.style.opacity=X,u.el.style.visibility=X>0?"visible":"hidden",X>0&&(u.el.style.transform=`translate(${((r-u.w)/2).toFixed(1)}px, ${(a*Wb-u.h+(1-X)*v).toFixed(1)}px) scale(${(1-.04*Math.sin(Math.PI*fe)).toFixed(4)})`,I(u,P),u.onda.style.opacity=xe>0&&xe<1?1-xe:0,u.onda.style.transform=`scale(${(1+xe*.1).toFixed(3)}, ${(1+xe*.4).toFixed(3)})`)}let se=fp.find(X=>P>=X.t-Wn&&P<X.t+Xn+.22),He=0;if(fp.forEach(X=>T(X,"brillo",X===se&&P<X.t+.05?yn(P,X.t-Wn,.2):0,fe=>{X.desde.el.style.backgroundColor=fe?`rgba(230,193,88,${(fe*.16).toFixed(3)})`:""})),se){let X=_o(yn(P,se.t-Wn,Wn+Xn)),fe=_(se.desde,d[se.de[0]]),xe=o.toma,Oe=O[se.a],pe=null;if(se.film){let Be=(W,re)=>mo(W,re,X),[_t,Ke,me,K]=o.P?[Be(fe.x-fe.w/2,xe.x),Be(fe.x+fe.w/2,xe.x+xe.w),Be(xe.y+xe.h,xe.y),xe.y+xe.h]:[xe.x,Be(xe.x,xe.x+xe.w),Be(fe.y-fe.h/2,xe.y),Be(fe.y+fe.h/2,xe.y+xe.h)];pe={x:(_t+Ke)/2,y:(me+K)/2,w:Ke-_t,h:K-me,r:0},M.ventana={film:se.film,...pe,k:X>=.999?1:Math.max(.002,X)},He=yn(P,se.t-Wn,.12)*(1-yn(P,se.t+.1,.18))}else if(Oe){let Be=v*mo(.5,.9,X);pe={x:mo(fe.x-fe.w/2+v*2.1,Oe.x,X),y:mo(fe.y,Oe.y,X),w:Be,h:Be,r:Be/2},He=yn(P,se.t-Wn,.12)*(1-yn(P,se.t+Xn-.05,.25))}if(pe){let Be=se.film?"borde":"luz";i.dataset.piel!==Be&&(i.dataset.piel=Be),i.style.width=`${pe.w.toFixed(1)}px`,i.style.height=`${pe.h.toFixed(1)}px`,i.style.borderRadius=`${pe.r.toFixed(1)}px`,i.style.transform=`translate(${(pe.x-pe.w/2).toFixed(1)}px, ${(pe.y-pe.h/2).toFixed(1)}px)`}}return i.style.opacity=He,i.style.visibility=He>0?"visible":"hidden",M}function I(P,O){P.palabras?.forEach(D=>{let R=go(yn(O,D.t,.6));D.k!==R&&(D.k=R,D.el.style.transform=`translateY(${((1-R)*118).toFixed(1)}%)`)}),P.lineas.forEach(D=>T(D,"o",(.5+.5*yn(O,D.v-.1,.35)).toFixed(3),R=>{D.el.style.opacity=R})),P.partes.forEach(D=>{let R=go(yn(O,P.t+D.r,.9));D.k!==R&&(D.k=R,D.a==="traza"?D.el.style.strokeDashoffset=(1.02*(1-R)).toFixed(3):D.el.style.transform=D.a==="baja"?`translateY(${((1-R)*-9).toFixed(1)}px)`:D.a==="corre"?`translateX(${((1-R)*-14).toFixed(1)}px)`:`scaleY(${Math.max(.001,R).toFixed(3)})`)}),P.cifras.forEach(D=>D.ruedas.forEach((R,H)=>{let q=+R.dataset.n,G=go(yn(O,D.t+H*.05,D.d));R.style.transform=`translateY(${(-(10+q)*G*5).toFixed(2)}%)`})),P.vistos.forEach(D=>{let R=go(yn(O,D.t,.45));D.el.style.opacity=R,D.traza.style.strokeDashoffset=(1.02*(1-R)).toFixed(3)})}let L=P=>{let O=d[P[0]];return O.alto?_(f(P),O):{x:r/2,y:a/2}};return{raiz:t,ponerTextos:x,medir:b,pintar:S,cabecera:()=>{let P=L([0,"cabecera"]);return{x:o.hoja.x+v*2,y:P.y}}}}var qb={"zh-TW":"zh-CN",yue:"zh-CN","pt-PT":"pt","fr-CA":"fr",qu:"es",ay:"es",gn:"es"};function l1(s,e){let t=qb[s]||s||"es";return e[t]?t:e.en&&t!=="es"?"en":"es"}var Yb={es:"es-PE",en:"en-US",pt:"pt-BR","zh-CN":"zh-CN",ja:"ja-JP",ko:"ko-KR",fr:"fr-FR",de:"de-DE"},$b={"zh-CN":4.6,ja:7,ko:6.2},o1=/paulina|sabina|dalia|camila|m[oó]nica|elena|samantha|jenny|aria|zira|luciana|francisca|tingting|ting-ting|xiaoxiao|kyoko|nanami|yuna|sunhi|amelie|amélie|audrey|denise|hortense|anna|katja|hedda|female|google/i;function c1(){let s=window.speechSynthesis,e=-1;if(!s)return{hablar(){},preparar(){},callar(){}};s.getVoices();let t=n=>{let i=n.slice(0,2),r=s.getVoices().filter(o=>o.lang.replace("_","-").toLowerCase().startsWith(i)),a=r.filter(o=>o.lang.replace("_","-")===n);return a.find(o=>o1.test(o.name))||r.find(o=>o1.test(o.name))||a[0]||r[0]||null};return{hablar(n,i,r){let a=i.findLastIndex(g=>n>=g.start);if(a<=e)return;e=a;let{start:o,end:l,text:c,tts:h}=i[a],d=Yb[r]||r,u=(h||c).replace(/FYP CORP/g,"F-Y-P Corp").replace(/Corp\.(?=\s)/g,"Corp,").replace(/^(\.{3}|…+)|(\.{3}|…+)$/g,""),f=new SpeechSynthesisUtterance(u);f.lang=d,f.voice=t(d),f.rate=Math.min(1.4,Math.max(1,u.length/($b[r]||14)/(l-o))),s.speak(f)},preparar(n,i,r){if(s.cancel(),e=i.findLastIndex(a=>n>a.start+.5),r){let a=new SpeechSynthesisUtterance(" ");a.volume=0,s.speak(a)}},callar(){s.cancel()}}}var Zb="#D4AF37",gp="#F1D27A",mp="#FAF6EC",Jb="#0A0A0A",Kb='"Plus Jakarta Sans", Arial, sans-serif',{lerp:Us,clamp:In,smoothstep:Vw}=ds,Tu=[{n:"Mango Maracuy\xE1",s:"Popping Jacky",img:"img/lata-mango.webp",c:"#F6B24A"},{n:"Lychee",s:"Popping Jacky",img:"img/lata-lychee.webp",c:"#6FC4EE"},{n:"Fresa Pitahaya",s:"Popping Jacky",img:"img/lata-fresa.webp",c:"#F08A92"},{n:"Durazno",s:"Popping Jacky",img:"img/lata-durazno.webp",c:"#B5DC63"},{n:"Caja x 24",s:"Popping Jacky",img:"img/caja-mango.png",c:"#F3C98A",caja:!0}],wu=2,jb=[[139.7,35.7],[100.5,13.7],[77.2,28.6],[28.9,41],[12.5,41.9],[-3.7,40.4],[18.4,-33.9],[-46.6,-23.5],[-74,40.7],[-99.1,19.4],[-118,34]],h1=[[100,34],[12,50],[20,5],[-98,42],[-75.5,-10]],u1=[["Huancayo",-75.2,-12.07],["Lima",-76.9,-12],["Trujillo",-78.9,-8.1],["Tarapoto",-76.4,-6.5],["Cusco",-72,-13.5],["Arequipa",-71.5,-16.3]];function mi(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e;let i=n.getContext("2d");t(i,s,e);let r=new Yi(n);return r.colorSpace=dn,r.anisotropy=8,r}var ki=(s,e,t)=>{let n=s.createLinearGradient(0,0,e,t);return[[0,"#9C7A23"],[.35,Zb],[.55,gp],[.78,"#C9A13B"],[1,"#9C7A23"]].forEach(([i,r])=>n.addColorStop(i,r)),n},qn=(s,e,t,n,i,r)=>{s.beginPath(),s.roundRect(e,t,n,i,r)},wt=(s,e,t,n,i="left")=>{s.font=`${e} ${t}px ${Kb}`,s.fillStyle=n,s.textAlign=i,s.textBaseline="middle"},ir=(s,e,t,n,i,r)=>{let a=Math.min(i/e.width,r/e.height);s.drawImage(e,t+(i-e.width*a)/2,n+(r-e.height*a)/2,e.width*a,e.height*a)},Qb=()=>{let s="M98 80L42 160Q36 186 58 187";for(let e=0;e<10;e++){let t=80+e*36.4;s+=`Q${t-2} 187 ${t} 172Q${t+3} 188 ${t+18.2} 188Q${t+33} 188 ${t+36.4} 172`}return s+"Q446 187 466 187Q488 186 482 160L426 80"},Au=[{p:[[87,58],[87,41],[437,41],[437,75],[87,75],[87,58]],r:16.9},{d:Qb()},{p:[[83,186],[83,409],[439,409],[439,186]],r:6},{p:[[182,230],[233,230],[233,323],[132,323],[132,230],[182,230]],r:6},{p:[[291,405],[291,230],[388,230],[388,405]],r:6},{p:[[340,251],[367,251],[367,319],[311,319],[311,251],[340,251]],r:6}];function _p({p:s,r:e,d:t}){let n=(o,l)=>new k((o-262)/100,(225-l)/100,0),i=new Ur;if(t){let o=null;for(let[,l,c]of t.matchAll(/([MLQ])([^MLQ]+)/g)){let h=c.trim().split(/\s+/).map(Number);if(l==="M")o=n(h[0],h[1]);else if(l==="L"){let d=n(h[0],h[1]);i.add(new fr(o,d)),o=d}else{let d=n(h[2],h[3]);i.add(new Ys(o,n(h[0],h[1]),d)),o=d}}return i}let r=s.map(([o,l])=>n(o,l)),a=r[0];for(let o=1;o<r.length;o++){if(o===r.length-1){i.add(new fr(a,r[o]));break}let l=r[o].clone().lerp(r[o-1],Math.min(.5,e/100/r[o].distanceTo(r[o-1]))),c=r[o].clone().lerp(r[o+1],Math.min(.5,e/100/r[o].distanceTo(r[o+1])));a.distanceTo(l)>1e-4&&i.add(new fr(a,l)),i.add(new Ys(l,r[o],c)),a=c}return i}function fs(s,e,t,n,i){s.save(),s.translate(e-262*n,t-225*n),s.scale(n,n),s.strokeStyle=i,s.lineWidth=14,s.lineJoin=s.lineCap="round",Au.forEach(r=>{if(r.d){s.stroke(new Path2D(r.d));return}s.beginPath(),s.moveTo(...r.p[0]);for(let a=1;a<r.p.length-1;a++)s.arcTo(...r.p[a],...r.p[a+1],r.r);s.lineTo(...r.p[r.p.length-1]),s.stroke()}),s.beginPath(),s.arc(365,346,9,0,7),s.fillStyle=i,s.fill(),s.restore()}function d1(s,e,t){let n=new Ts,i=s/2,r=e/2;return n.moveTo(-i+t,-r),n.lineTo(i-t,-r),n.absarc(i-t,-r+t,t,-Math.PI/2,0),n.lineTo(i,r-t),n.absarc(i-t,r-t,t,0,Math.PI/2),n.lineTo(-i+t,r),n.absarc(-i+t,r-t,t,Math.PI/2,Math.PI),n.lineTo(-i,-r+t),n.absarc(-i+t,-r+t,t,Math.PI,Math.PI*1.5),n}function sr(s,e,t){let n=new zr(d1(s,e,t),10),i=n.attributes.position,r=n.attributes.uv;for(let a=0;a<i.count;a++)r.setXY(a,i.getX(a)/s+.5,i.getY(a)/e+.5);return n}var Cr=(s,e,t,n,i=.03)=>new Xa(d1(s-2*i,e-2*i,t-i),{depth:n,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:4,curveSegments:12}).translate(0,0,-n);function xp(s){let e=[],t=0;for(let n of s){if(n===" "){t+=.24;continue}let i=Wg[n],r=new ll;for(let[a,...o]of i.d){let l=o.map((c,h)=>h%2?c:c+t);a==="M"?r.moveTo(...l):a==="L"?r.lineTo(...l):a==="Q"?r.quadraticCurveTo(...l):r.bezierCurveTo(...l)}e.push(...r.toShapes()),t+=i.a-.015}return new Xa(e,{depth:.12,bevelEnabled:!0,bevelSize:.012,bevelThickness:.02,bevelSegments:3,curveSegments:10}).translate(0,-.35,-.06)}function vp(s){let e=new cr,t=(r,a,o,l,c)=>{let h=new $e(new rn(r,a),new bn({color:new bt(l).multiplyScalar(c),side:xi}));h.position.set(...o),h.lookAt(0,0,0),e.add(h)};e.background=new bt("#1a140a"),t(9,3,[0,8,3],"#fff3d6",7),t(2.2,10,[-9,1,4],"#ffd98a",6),t(1.4,10,[9,0,5],"#fff6e2",7),t(8,1.2,[0,-7,5],"#c98f2a",2.4),t(6,6,[2,2,11],"#fff0cf",1.3),t(12,1,[0,3,-9],"#ffd37a",5);let n=new Qa(s),i=n.fromScene(e,.03).texture;return n.dispose(),i}var xo=s=>new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=s});async function f1(s,e={}){let t=e.base||"assets/",[n]=await Promise.all([Promise.all(Tu.map(Y=>Y.img?xo(t+Y.img):null)),Promise.all(["300","500","700","800"].map(Y=>document.fonts.load(`${Y} 40px "Plus Jakarta Sans"`))).catch(()=>{})]),i=new eo({antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.captura});i.setClearColor(Jb,0),i.toneMapping=Vr,i.toneMappingExposure=1.08,i.localClippingEnabled=!0;let r=i.domElement;r.className="cine-lienzo",r.setAttribute("aria-hidden","true");let a=document.createElement("div");a.className="cine-capa notranslate",a.setAttribute("aria-hidden","true");let o=a1(t);a.innerHTML='<p class="cine-sub"><span></span></p>',a.prepend(o.raiz);let l=i1(e.contenido),c=document.createElement("div");c.className="cine-marco",c.setAttribute("aria-hidden","true"),s.append(l.fondo,r,c,l.frente,a);let h=Y=>a.querySelector(Y),d=new cr;d.environment=vp(i);let u=new $n(30,16/9,.1,80),f=new kr("#ffe9b8",1.6);f.position.set(-4,6,8),d.add(f);let g={value:-9},m=new $i({color:"#E0B63C",metalness:1,roughness:.24}),p=m.clone();p.onBeforeCompile=Y=>{Y.uniforms.uBarrido=g,Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMundo;`).replace("#include <project_vertex>",`#include <project_vertex>
vMundo=(modelMatrix*vec4(transformed,1.)).xyz;`),Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vMundo; uniform float uBarrido;`).replace("#include <emissivemap_fragment>","float bz=(vMundo.x+vMundo.y*.45-uBarrido); totalEmissiveRadiance+=vec3(1.,.8,.42)*(exp(-bz*bz*5.)*.95+.05)+vec3(1.,.95,.8)*exp(-bz*bz*60.)*.9;")};let x=new $i({color:"#17130c",metalness:.85,roughness:.34}),v=(Y,de)=>new bn({map:Y,transparent:!0,toneMapped:!1,...de}),b=mi(128,128,Y=>{let de=Y.createRadialGradient(64,64,0,64,64,64);de.addColorStop(0,"rgba(255,240,200,1)"),de.addColorStop(.18,"rgba(255,205,105,.6)"),de.addColorStop(.5,"rgba(212,160,50,.14)"),de.addColorStop(1,"rgba(212,160,50,0)"),Y.fillStyle=de,Y.fillRect(0,0,128,128)}),M=mi(512,32,Y=>{let de=Y.createRadialGradient(256,256,0,256,256,256);de.addColorStop(0,"#fff"),de.addColorStop(.25,"rgba(255,220,130,.9)"),de.addColorStop(1,"rgba(212,160,50,0)"),Y.setTransform(1,0,0,1/16,0,0),Y.fillStyle=de,Y.fillRect(0,0,512,512)}),w=(Y,de,Ue)=>{let Ye=new $e(new rn(de,Ue),new bn({map:Y,transparent:!0,blending:Zi,depthWrite:!1,depthTest:!1,toneMapped:!1}));return Ye.renderOrder=20,Ye},T=new $e(new rn(40,26),new bn({map:mi(256,256,Y=>{let de=Y.createRadialGradient(128,128,0,128,128,128);de.addColorStop(0,"rgba(150,108,30,.55)"),de.addColorStop(.45,"rgba(90,64,18,.2)"),de.addColorStop(1,"rgba(10,10,10,0)"),Y.fillStyle=de,Y.fillRect(0,0,256,256)}),transparent:!0,depthWrite:!1,toneMapped:!1}));T.position.z=-11,T.renderOrder=-5,d.add(T);let _=240,S=new tn,I=new Float32Array(_*3).map((Y,de)=>Math.abs(Math.sin(de*91.7+3)*43758.5)%1);S.setAttribute("position",new Vn(new Float32Array(_*3),3));let L=new Fr(S,new dr({map:b,size:.13,transparent:!0,depthWrite:!1,blending:Zi,opacity:.5,toneMapped:!1}));L.frustumCulled=!1,d.add(L);let P=new Ht,O=new Ht;d.add(P),P.add(O);let D=Au.map(Y=>{let de=new ws(_p(Y),Y.d?340:180,.07,8,!1),Ue=new $e(de,p);return Ue.userData.n=de.index.count,O.add(Ue),Ue}),R=new $e(new _i(.09,16,12),p);R.position.set(1.03,-1.21,0),O.add(R);let H=xp("FYP CORP");H.computeBoundingBox();let q=H.boundingBox.max.x,G=new $e(H,p);P.add(G);let J=new gi(new k(0,-1,0),0),$=new gi(new k(0,1,0),0);p.clippingPlanes=[J,$],p.transparent=!0;let j=w(M,13,.16),le=w(M,13,.16),se=w(b,3,3);d.add(j,le,se);let He=1.5,X=2.06,fe=Cr(He+.05,X+.05,.17,.05,.02),xe=sr(He,X,.15),Oe=(Y,de)=>mi(720,990,(Ue,Ye,Tt)=>{Ue.fillStyle=mp,Ue.fillRect(0,0,Ye,Tt);let Xt=Ue.createRadialGradient(Ye/2,330,20,Ye/2,380,560);Xt.addColorStop(0,"#fff"),Xt.addColorStop(.25,Y.c),Xt.addColorStop(1,Y.c),Ue.fillStyle=Xt,qn(Ue,30,30,Ye-60,740,52),Ue.fill(),n[de]&&de!==wu&&(Ue.save(),Ue.shadowColor="rgba(60,30,0,.45)",Ue.shadowBlur=40,Ue.shadowOffsetY=24,ir(Ue,n[de],Y.caja?60:120,70,Y.caja?Ye-120:Ye-240,660),Ue.restore()),wt(Ue,800,62,"#1A1A1A"),Ue.fillText(Y.n,46,842,Ye-92),wt(Ue,500,44,"#6B5310"),Ue.fillText(Y.s,46,912,Ye-92)}),pe=Tu.map((Y,de)=>{let Ue=new Ht,Ye=Oe(Y,de),Tt=new $e(xe,v(Ye));if(Tt.position.z=.025,Ue.add(new $e(fe,m),Tt),de===wu&&n[de]){let Xt=new Bn(n[de]);Xt.colorSpace=dn,Xt.anisotropy=8,Xt.needsUpdate=!0;let st=1.36,ct=new $e(new rn(st*n[de].width/n[de].height,st),v(Xt));ct.position.set(0,.2,.04),ct.renderOrder=3,Ue.add(ct),Ue.userData.lata=ct}return d.add(Ue),Ue}),Be=new qa(.965,1,80),_t=new bn({color:gp,transparent:!0,depthTest:!1,toneMapped:!1,blending:Zi}),Ke=new _i(1,28,20),me=Array.from({length:13},(Y,de)=>{let Ue=new $e(Ke,new $i({color:["#F2707E","#F6A04A","#F08A92"][de%3],roughness:.12,metalness:.15,transparent:!0,emissive:"#5a1520",emissiveIntensity:.5})),Ye=new $e(Be,_t.clone());Ye.renderOrder=21,d.add(Ue,Ye);let Tt=de/13*Math.PI*2+.4;return{m:Ue,o:Ye,g:Tt,r:1.75+de*7%5*.17,tam:.13+de*5%4*.035,cuando:de*5%13/13}}),K=new Ht,W=new Ht,re=2.5;K.add(W),d.add(K);let ne=(Y,de,Ue=re)=>{let Ye=de*Math.PI/180,Tt=Y*Math.PI/180;return new k(Math.cos(Ye)*Math.sin(Tt)*Ue,Math.sin(Ye)*Ue,Math.cos(Ye)*Math.cos(Tt)*Ue)},Pe=new $e(new _i(re*.992,64,48),new Ni({vertexShader:"varying float vN; void main(){vec4 p=modelViewMatrix*vec4(position,1.); vN=dot(normalize(normalMatrix*normal),normalize(-p.xyz)); gl_Position=projectionMatrix*p;}",fragmentShader:"varying float vN; void main(){float b=pow(1.-clamp(vN,0.,1.),3.); gl_FragColor=vec4(vec3(.035,.028,.016)+vec3(.95,.68,.22)*b*.75,1.);}"}));W.add(Pe);let ye=new hr(new Jo(.03,7),new bn({color:"#E3BC4A",toneMapped:!1}),Su.tierra.length),ke=new Nn;Su.tierra.forEach((Y,de)=>{let Ue=Math.asin(1-2*(Y+.5)/Su.n)*180/Math.PI,Ye=ne(Y*180*(3-Math.sqrt(5)),Ue);ke.position.copy(Ye),ke.lookAt(Ye.multiplyScalar(2)),ke.updateMatrix(),ye.setMatrixAt(de,ke.matrix)}),ye.frustumCulled=!1,W.add(ye);let Ve=[-75.5,-10],Ze=jb.map(([Y,de],Ue)=>{let Ye=ne(Y,de,1),Tt=ne(...Ve,1),Xt=Ye.angleTo(Tt),st=Ye.clone().cross(Tt).normalize(),ct=.1+Xt*.13,jt=new Es(Array.from({length:41},(sn,Zt)=>Ye.clone().applyAxisAngle(st,Xt*Zt/40).multiplyScalar(re*(1.004+Math.sin(Math.PI*Zt/40)*ct)))),At={value:0},$t=w(b,.5,.5);return $t.material.depthTest=!0,W.add($t),{c:jt,u:At,punta:$t,i:Ue}}),ht=new qi(new Xi({map:b,blending:Zi,transparent:!0,toneMapped:!1,depthTest:!1}));ht.position.copy(ne(...Ve,re*1.01)),W.add(ht);let pt=Y=>mi(420,130,(de,Ue)=>{wt(de,800,78,mp,"center"),de.shadowColor="#000",de.shadowBlur=16,de.fillText(Y,Ue/2,66,Ue-20),de.fillText(Y,Ue/2,66,Ue-20)}),V=h1.map(([Y,de],Ue)=>{let Ye=new qi(new Xi({transparent:!0,depthTest:!1,toneMapped:!1}));return Ye.renderOrder=24,Ye.position.copy(ne(Y,de,re*1.03)),Ue===h1.length-1&&(Ye.position.y+=.32),Ye.scale.set(1.5,.464,1),W.add(Ye),Ye}),Dt=new Ht,vt=new Ht,xt=new Ht;d.add(Dt),Dt.add(vt),vt.add(xt);let be=.52,qt=(Y,de,Ue=0)=>new k((Y+75)*be,Ue,-(de+9.4)*be),nt=(Y,de)=>ia.hex.reduce((Ue,Ye)=>{let Tt=Math.hypot(Ye[0]-Y,Ye[1]-de);return Tt<Ue[0]?[Tt,Ye[2]]:Ue},[9,0])[1]*be,Xe=u1.map(([,Y,de])=>qt(Y,de,nt(Y,de)+.04)),N=new Ur;Xe.slice(1).forEach((Y,de)=>{let Ue=Xe[de],Ye=Ue.distanceTo(Y),Tt=Ue.clone().lerp(Y,.5);Tt.y+=.35+Ye*.5,N.add(new Ys(Ue,Tt,Y))});let E=N.getCurveLengths(),Z=E[E.length-1],Me=[0,...E.map(Y=>Y/Z)],ue=Array.from({length:221},(Y,de)=>N.getPointAt(de/220)),Ne={value:0},De={value:1},ae={value:0},te=ia.hex.length,Ie=new Float32Array(te),qe=new Float32Array(te),z=new Float32Array(te),Q=new Vt,he=new hi(ia.r*be*.95,ia.r*be*.95,1,6).translate(0,.5,0),Ee=new $i({color:"#2b2416",metalness:.75,roughness:.42});Ee.onBeforeCompile=Y=>{Y.uniforms.uCabeza=Ne,Y.uniforms.uVelo=De,Y.uniforms.uOla=ae,Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
attribute float aP; attribute float aD; attribute float aH; varying float vH; varying float vP; varying float vD; varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=aP; vD=aD; vH=aH; vL=position;`),Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`#include <common>
uniform float uCabeza; uniform float uVelo; uniform float uOla; varying float vH; varying float vP; varying float vD; varying vec3 vL;`).replace("#include <emissivemap_fragment>",`float an=atan(vL.x,vL.z), ap=${(ia.r*be*.95*Math.cos(Math.PI/6)).toFixed(4)};
        float bor=cos(mod(an,1.0471976)-.5235988)*length(vL.xz)/ap; float filo=smoothstep(.86,.97,bor)*step(.999,vL.y);
        float ya=smoothstep(vP-.012,vP+.012,uCabeza), chispa=ya*exp(-max(uCabeza-vP,0.)*14.), cerca=exp(-vD*vD*7.);
        totalEmissiveRadiance+=vec3(.83,.6,.17)*(filo*(.1+ya*cerca*.7+chispa*cerca*2.2)+step(.999,vL.y)*cerca*(ya*.09+chispa*.6));
        float ola=smoothstep(0.,.15,uOla)*smoothstep(6.4,5.,uOla), fr=vH-uOla;
        totalEmissiveRadiance+=vec3(.95,.7,.22)*step(.999,vL.y)*ola*(exp(-fr*fr*9.)*(.45+filo*1.4)+step(vH,uOla)*filo*.35);`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb*=uVelo;`)};let Fe=new hr(he,Ee,te);ia.hex.forEach(([Y,de,Ue],Ye)=>{let Tt=qt(Y,de);Fe.setMatrixAt(Ye,Q.makeScale(1,Ue*be,1).setPosition(Tt));let Xt=99;ue.forEach((st,ct)=>{let jt=Math.hypot(st.x-Tt.x,st.z-Tt.z);jt<Xt&&(Xt=jt,Ie[Ye]=ct/220)}),qe[Ye]=Xt,z[Ye]=Math.hypot(Tt.x-Xe[0].x,Tt.z-Xe[0].z)}),he.setAttribute("aP",new bs(Ie,1)),he.setAttribute("aH",new bs(z,1)),he.setAttribute("aD",new bs(qe,1)),Fe.frustumCulled=!1,xt.add(Fe);let Ae=(Y,de,Ue=N,Ye=xt,Tt=Ne,Xt=De)=>{let st=new $e(new ws(Ue,260,Y,8,!1),new Ni({uniforms:{uCabeza:Tt,f:{value:de},uVelo:Xt},transparent:!0,blending:Zi,depthWrite:!1,vertexShader:"varying vec2 vU; varying float vN; void main(){vU=uv; vec4 p=modelViewMatrix*vec4(position,1.); vN=abs(dot(normalize(normalMatrix*normal),normalize(-p.xyz))); gl_Position=projectionMatrix*p;}",fragmentShader:"uniform float uCabeza,f,uVelo; varying vec2 vU; varying float vN; void main(){float d=uCabeza-vU.x; if(d<0.)discard; float k=.3+exp(-d*9.)*1.6; gl_FragColor=vec4(mix(vec3(1.,.68,.2),vec3(1.,.95,.78),exp(-d*30.)),k*f*pow(vN,2.)*uVelo);}"}));st.renderOrder=10,Ye.add(st)};Ae(.028,1),Ae(.11,.3);let et={value:1};Ze.forEach(({c:Y,u:de})=>{Ae(.016,1.1,Y,W,de,et),Ae(.05,.3,Y,W,de,et)});let oe=new qi(new Xi({map:b,blending:Zi,depthTest:!1,transparent:!0,toneMapped:!1}));oe.renderOrder=12,xt.add(oe);let rt=u1.map(([Y],de)=>{let Ue=mi(420,110,(Xt,st)=>{wt(Xt,700,58,mp,"center"),Xt.shadowColor="#000",Xt.shadowBlur=14,Xt.fillText(Y,st/2,58),Xt.fillText(Y,st/2,58)}),Ye=new qi(new Xi({map:Ue,transparent:!0,depthTest:!1,toneMapped:!1})),Tt=new qi(oe.material.clone());return Ye.renderOrder=14,Tt.renderOrder=11,Ye.position.copy(Xe[de]).add(new k(0,.32,0)),Tt.position.copy(Xe[de]),xt.add(Ye,Tt),{s:Ye,p:Tt,u:Me[de]}}),Ge=new qi(new Xi({map:mi(256,320,Y=>{Y.beginPath(),Y.moveTo(128,312),Y.lineTo(84,220),Y.lineTo(172,220),Y.closePath(),Y.fillStyle="#C9A13B",Y.fill(),Y.beginPath(),Y.arc(128,122,114,0,7),Y.fillStyle=ki(Y,256,256),Y.fill(),Y.beginPath(),Y.arc(128,122,98,0,7),Y.fillStyle="#14100a",Y.fill(),fs(Y,128,122,.32,gp)}),transparent:!0,depthTest:!1,toneMapped:!1}));Ge.center.set(.5,.02),Ge.renderOrder=15,Ge.position.copy(Xe[0]),xt.add(Ge);let ze=new Ht,tt=.62;xt.add(ze),ze.position.copy(Xe[Xe.length-1]);let Nt=new Ht;Nt.position.y=tt/2,ze.add(Nt);let cn=new $i({color:"#14110a",metalness:.3,roughness:.45}),Le=new $i({color:"#D9AE36",metalness:.92,roughness:.36}),ot=v(mi(1024,1024,Y=>{fs(Y,512,400,1.12,"#171207"),wt(Y,800,136,"#171207","center"),Y.fillText("FYP CORP",512,790)}),{depthWrite:!1}),lt=[new $e(new Li(tt*1.154,.004,tt*.16).translate(0,tt/2+.001,0),cn)];Nt.add(new $e(new io(tt*1.15,tt,tt,4,.022),Le)),[-1,1].forEach(Y=>lt.push(new $e(new Li(.004,tt*.3,tt*.16).translate(Y*(tt*.575+.001),tt*.35,0),cn))),Nt.add(...lt);let Ft=new $e(new rn(tt*.86,tt*.86),ot);Ft.position.z=tt/2+.003,Nt.add(Ft);let Yt=new $e(new qa(.975,1,90).rotateX(-Math.PI/2),_t.clone());Yt.material.depthTest=!0,Yt.position.copy(ze.position).y+=.03,xt.add(Yt);let ft=w(M,9,.3),at=w(M,4,.22),Et=w(b,2.6,2.6);at.rotation.z=Math.PI/2;let Kt=new Ht;Kt.add(ft,at,Et),d.add(Kt);let Ce={sube:0,fondo:0,linea:0,lineaA:0,abre:0,trazo:0,letras:0,logoA:0,logoZ:0,barrido:-9,out:Tu.map(()=>0),sale:0,acerca:0,lata:0,globo:0,rutas:0,perlas:0,pop:0,mapa:0,sede:0,ola:0,ruta:0,sigue:0,caja:0,cinta:0,aro:0,zoom:0,fin:0,finZ:0,flare:0,flareX:0},An=Bl.timeline({paused:!0,defaults:{ease:"power3.out"}}),it=(Y,de,Ue,Ye,Tt)=>An.to(Ce,{...Y,duration:Ue,ease:Ye||"power3.out",...Tt},de);it({linea:1},.05,.8,"power4.inOut"),it({lineaA:1},.05,.3),it({fondo:.7},.3,1.2),it({logoA:1},.6,.05,"none"),it({abre:1},.62,.75,"expo.out"),it({trazo:1},.55,.9,"power2.inOut"),it({letras:1},.62,.8),it({lineaA:0},.95,.5,"power2.in"),it({barrido:6},.85,1.2,"power2.inOut"),it({logoZ:1},ge.distribuidora-.75,.8,"power3.inOut"),it({logoA:0},ge.distribuidora-.2,.25,"none"),it({globo:1},zt[3]+.05,.9,"power3.out"),it({rutas:1},ge.exploramos-.3,2.5,"sine.inOut"),it({globo:2},ge.tendencias-.6,.75,"power3.in"),it({fondo:1},zt[5],.5),Tu.forEach((Y,de)=>An.to(Ce.out,{[de]:1,duration:.8,ease:"power3.out"},zt[5]+.1+[0,.08,.16,.05,.2][de])),it({sale:1},ge.marcaHoy-.25,.6,"power3.in"),it({acerca:1},ge.marcaHoy-.25,.8,"power3.inOut"),it({lata:1},ge.marcaHoy+.35,.7,"power3.out"),it({perlas:1},ge.perlas-.1,.8,"power3.out"),it({pop:1},ge.jugo+.15,1.2,"none"),it({mapa:1},zt[8]-.15,.8,"expo.out"),it({sede:1},ge.desdeHuancayo,.6,"power3.out"),it({ruta:1},ge.despachamos,1.85,"sine.inOut"),it({sigue:1},ge.despachamos,.7,"sine.inOut"),it({ola:6.5},ge.provincias,1.5,"sine.inOut"),it({zoom:1},ge.cajas-.55,.7,"power3.inOut"),it({sede:0},ge.cajas-.55,.3,"power2.in"),it({caja:1},ge.cajas-.32,.6,"power3.out"),it({aro:1},ge.cajas-.12,.8,"power2.out"),it({cinta:1},ge.selladas,.4,"power3.inOut"),it({mapa:2},zt[9]+.1,.01,"none");let hn=zt[12];it({trazo:0,letras:0,barrido:-9,logoZ:0},hn-.5,.01,"none"),it({fin:1},hn-.1,.05,"none"),it({trazo:1},hn-.1,.75,"power2.inOut"),it({letras:1},hn-.05,.75,"expo.out"),it({finZ:1},hn-.1,1.4,"expo.out"),it({barrido:6},hn+.7,1.15,"power2.inOut"),it({barrido:-9},hn+2.5,.01,"none"),it({barrido:6},hn+2.6,1.6,"power2.inOut"),it({flareX:1},hn+2.7,1.3,"power2.inOut"),it({flare:1},hn+2.8,.7,"power2.out"),it({flare:0},hn+3.6,.9,"power2.inOut"),it({sube:1},ge.cotiza-.35,.8,"power3.inOut"),An.to({},{duration:.01},sa);let ri=!1,Un=!1,On=16/9,Ai=0,Ri=new k,B=new k,ee=new k,y=new k(0,1,0),A=(Y,de)=>Un?de:Y,F=3.75,C=nr(16,9),U={w:3.9,h:3.75,min:3.75},ie=[[-.6,.46,0],[.6,.46,0],[-.6,-.46,0],[.6,-.46,0]],ve=h(".cine-sub"),_e=h(".cine-sub span"),Re=null,Qe=e.contenido?.SUBTITLES_I18N||{},ce=e.contenido?.TITULOS_I18N||{},Te="",Se=[],je=(Y,de)=>{Y.map?.dispose(),Y.map=de,Y.needsUpdate=!0};function yt(Y){let de=l1(Y,Qe);if(de===Te)return;Te=de,Se=Qe[Te]||[],a.lang=ve.lang=Te;let Ue=ce[Te]||ce.es;Ue&&(o.ponerTextos(Ue,Te,e.contenido.FERIAS||[]),V.forEach((Ye,Tt)=>je(Ye.material,pt(Ue.continentes[Tt]))))}yt(e.idioma);function ut(Y){Ai=Y;let de=Y;An.time(Math.min(de,An.duration()),!0);let Ue=e1(de),Ye=de>zt[1]&&de<zt[12]-.5,Tt=Math.sin(Y*.55),Xt=s.clientWidth,st=s.clientHeight,ct=C.objeto;u.position.set(Tt*.2,Math.sin(Y*.4)*.1,14),u.lookAt(0,0,0),Ye?u.setViewOffset(Xt,st,Xt/2-ct.x-ct.w/2,st/2-ct.y-ct.h/2,Xt,st):u.clearViewOffset(),u.updateMatrixWorld(),Ue>0&&Bs(de,Tt);let jt=o.pintar(de,{pin:de>zt[8]-.6&&de<zt[8]+1?Hi():null,globo:{x:ct.x+ct.w/2,y:ct.y+ct.h/2,r:Mt*Math.min(ct.w,ct.h)/2}}),At=de-ge.tendencias,$t=At>=-Wn&&At<Xn?{film:"paises",...Cn(),k:In((At+Wn)/.55,.002,1)}:jt.ventana,sn=l.pintar(de,ri,$t);c.style.opacity=(In((de-ge.distribuidora+.7)/.5,0,1)*In((zt[12]+.1-de)/.4,0,1)).toFixed(3),c.style.zIndex=Ye?1:0,r.style.zIndex=Ye?0:1,r.style.opacity=(Ue*(1-In((At+.35)/.4,0,1)*(At<1?1:0))).toFixed(3),r.style.visibility=Ue>0?"visible":"hidden",pn=sn.producto||0,Je=Math.max(sn.somos||0,sn.paises||0);let Zt=Se.findIndex(Ln=>Y>=Ln.start&&Y<Ln.end),un=Zt<0?"":Te+Zt;un!==Re&&(Re=un,Zt>=0&&(_e.textContent=Se[Zt].text),ve.classList.toggle("is-on",Zt>=0)),ve.classList.toggle("is-limpio",Y<2)}let Mt=.8,pn=0,Je=0,Rn=Y=>(Y.project(u),{x:(Y.x+1)/2*s.clientWidth,y:(1-Y.y)/2*s.clientHeight}),Ot=({x:Y,y:de})=>[(Y/s.clientWidth*2-1)*F*On,(1-de/s.clientHeight*2)*F],Hi=()=>{Dt.updateMatrixWorld(!0);let Y=Rn(Ge.getWorldPosition(new k)),de=Math.min(s.clientWidth,s.clientHeight)*.035;return{...Y,y:Y.y-de*1.4,r:de}},Cn=()=>{let Y=Rn(K.position.clone()),de=Rn(K.position.clone().add(Ri.set(0,re*K.scale.x*.97,0))),Ue=Y.y-de.y,Ye=In((Ai-ge.tendencias+.1)/.35,0,1),Tt=s.clientWidth,Xt=s.clientHeight,st=1+Ye*Ye*3;return{...Y,w:Math.min(Tt*3,Ue*2*st),h:Math.min(Xt*3,Ue*2*st),r:Ue*st}};function Bs(Y,de){let Ue=Y;T.material.opacity=Ce.fondo*(Ce.mapa>0&&Ce.mapa<2?.55:1)*.85*(1-Je*.75),T.position.set(0,Ce.mapa===1?2:-1.5,-11);let Ye=S.attributes.position;for(let st=0;st<_;st++){let ct=I[st*3],jt=I[st*3+1],At=I[st*3+2];Ye.setXYZ(st,(ct-.5)*20+Math.sin(Ue*.3+st)*.3,((jt+Ue*(.012+At*.03))%1-.5)*11,-6+At*13)}Ye.needsUpdate=!0,L.material.opacity=.12+Ce.fondo*.4;let Tt=Ce.logoA>.01||Ce.fin>0;if(P.visible=Tt,Tt){let st=A(1,On<.7?.62:.78),ct=Ce.fin>0,jt=A(.62,.72),At=A(1.5,1.02),$t=4.5*jt,sn=.55,Zt=$t+sn+q*At;O.scale.setScalar(jt),G.scale.setScalar(At),Un?(O.position.set(0,1.05,0),G.position.set(-q*At/2,-1.35,0)):(O.position.set(-Zt/2+$t/2,0,0),G.position.set(-Zt/2+$t+sn,0,0)),G.position.y+=(1-Ce.letras)*-1.6,D.forEach((Ap,E1)=>{let T1=In(Ce.trazo*1.5-E1*.1,0,1);Ap.geometry.setDrawRange(0,Math.floor(Ap.userData.n*T1/48)*48)}),R.scale.setScalar(In(Ce.trazo*4-3,.001,1));let un=ct?1-Ce.finZ:0,Ln=Ce.logoZ,[Vl,b1]=Ot(o.cabecera()),Tp=Ce.sube;P.scale.setScalar(st*(ct?(1+un*.12)*(1-Tp*A(.1,.06)):Us(1,.12,Ln))),P.position.set(ct?0:Vl*Ln,ct?.15+Tp*F*.16:Us(.15,b1,Ln),0),P.rotation.set(0,ct?un*-.35+de*.04:Math.sin(Y*1.2)*.04*(1-Ln),0);let wp=ct?9:Ce.abre*3.2+Ce.logoZ*6;J.constant=.15+wp,$.constant=-.15+wp,p.opacity=ct?1:Ce.logoA,g.value=Ce.barrido*A(1,.55)}if([j,le].forEach((st,ct)=>{st.visible=Ce.lineaA>.01,st.scale.set(Math.max(.001,Ce.linea*A(1,.55)),1+Ce.linea*.3,1),st.position.set(0,.15+(ct?-1:1)*Ce.abre*2,.6),st.material.opacity=Ce.lineaA}),se.visible=Ce.lineaA>.01&&Y<1.4,se.position.set(0,.15,.5),se.scale.set(1+Ce.linea,.6,1),se.material.opacity=Ce.lineaA*(1-Ce.abre)*.9,pe.forEach((st,ct)=>{let jt=Ce.out[ct],At=ct===wu;if(st.visible=jt>.001&&Y<zt[7]&&(At||Ce.sale<.999),!st.visible)return;let $t=At?[0,0,.6]:ie[ct-(ct>wu?1:0)],sn=At?Ce.acerca:0,Zt=st.userData.lata;st.position.set($t[0]*U.w,$t[1]*U.h-(1-jt)*U.h*.12+Math.sin(Y*1.1+ct*1.7)*.05,$t[2]),st.rotation.set(Math.sin(Y*.9+ct)*.03,Math.sin(Y*.8+ct*2)*.06+(1-jt)*.5+sn*A(.18,.14),0),st.scale.setScalar(Math.max(1e-4,Us(.82,1,jt)*jt**.3*Us(U.min*A(.26,.27),Math.min(U.h*.6,U.w*.62),sn)*(At?1-pn:1-Ce.sale))),Zt&&(Zt.position.z=.04+Ce.lata*.32,Zt.scale.setScalar(1+Ce.lata*.2),Zt.position.y=.2+Ce.lata*.1,Zt.rotation.z=Ce.lata*-.05)}),me.forEach(({m:st,o:ct,g:jt,r:At,tam:$t,cuando:sn})=>{let Zt=Ce.perlas,un=In((Ce.pop-sn*.72)/.28,0,1);if(st.visible=Zt>.01&&un<.999,ct.visible=un>.01&&un<.99,!st.visible&&!ct.visible)return;let Ln=U.min/3.75,Vl=jt+Y*.35;st.position.set(Math.cos(Vl)*At*Zt*Ln*1.05,Math.sin(Vl)*At*Zt*Ln,2.4+Math.sin(jt*3)*.4),st.scale.setScalar(Math.max(.001,$t*Zt*Ln*(1.1+un*.9))),st.material.opacity=1-un*un,ct.position.copy(st.position),ct.scale.setScalar($t*(1+un*3.4)*Ln),ct.material.opacity=1-un}),K.visible=Ce.globo>.001&&Ce.globo<1.999,K.visible){let st=Math.min(1,Ce.globo),ct=Math.max(0,Ce.globo-1),jt=In(Ce.rutas,0,1);K.position.set(0,0,0),K.scale.setScalar(U.min*Mt/re*(.94+.06*st)*(1+ct*1.6)),W.rotation.y=-Us(118,-72,jt)*Math.PI/180,K.rotation.x=.12,Ze.forEach(({c:$t,u:sn,punta:Zt,i:un})=>{let Ln=In((jt-un*.035)/.62,0,1);sn.value=Ln,Zt.visible=Ln>.01&&Ln<.99,$t.getPointAt(Ln,Zt.position),Zt.quaternion.copy(W.quaternion).invert()});let At=In((jt-.72)*6,0,1);ht.scale.setScalar(.01+At*(.8+Math.sin(Y*7)*.12)),V.forEach(($t,sn)=>{let Zt=Ri.copy($t.position).normalize().applyAxisAngle(y,W.rotation.y).z,un=sn===V.length-1;$t.scale.set(A(1.5,1.8),A(.464,.557),1),$t.material.opacity=In((Zt-.55)*5,0,1)*(1-ct)*(un?At:In(st*2-1,0,1))})}if(Dt.visible=Ce.mapa>.001&&Ce.mapa<2,Dt.visible){let st=Ce.mapa,ct=Ce.zoom,jt=ze.position;Ne.value=Ce.ruta,ae.value=Ce.ola,De.value=Us(1,.5,ct)*In(st*1.4,0,1),N.getPointAt(In(Ce.ruta,0,1),oe.position),B.copy(ee).lerp(oe.position,Ce.sigue*.62).lerp(Ri.set(jt.x,jt.y+tt*.5,jt.z),ct),xt.position.copy(B).negate(),vt.rotation.y=Us(A(.62,.1),.5,ct)+(1-st)*-.25+(Y-48)*.02,Dt.rotation.x=Us(A(.98,.85),.36,ct),Dt.scale.setScalar(Us(U.min*.23*(1+Ce.sigue*.32),U.min*1.45,ct)),Dt.position.set(0,Us(-.02,-.06,ct)*U.h-(1-st)*U.h*.25,0),oe.visible=Ce.ruta>.001&&Ce.ruta<.999,oe.scale.setScalar(.95+Math.sin(Y*30)*.06),rt.forEach(({s:At,p:$t,u:sn},Zt)=>{let un=In((Ce.ruta-sn+.015)*16,0,1)*In(1-ct*3,0,1)*st;$t.visible=un>.01,At.visible=Zt>0&&un>.01;let Ln=A(1.5,1.9)*(.7+.3*un);At.scale.set(Ln,Ln*.262,1),At.material.opacity=un,At.position.y=Xe[Zt].y+A(.3,.36),$t.scale.setScalar(.42*un)}),Ce.ola>0&&ct<.3&&rt.forEach(({p:At},$t)=>{let sn=In((Ce.ola-Math.hypot(Xe[$t].x-Xe[0].x,Xe[$t].z-Xe[0].z))*3,0,1);At.visible||(At.visible=sn>.01),At.scale.setScalar(Math.max(At.scale.x,.5*sn))}),Ge.visible=Ce.sede>.001,Ge.scale.set(A(.95,1.25)*Ce.sede,A(1.19,1.56)*Ce.sede,1),ze.visible=Ce.caja>.001,lt.forEach((At,$t)=>{let sn=In(Ce.cinta*1.6-($t?.6:0),.001,1);$t?(At.scale.y=sn,At.position.y=tt/2*(1-sn)):(At.scale.x=sn,At.position.x=-tt*.575*(1-sn))}),Ft.material.opacity=In(Ce.cinta*3-2,0,1),Ft.scale.setScalar(1.35-.35*In(Ce.cinta*3-2,0,1)),Nt.position.y=tt/2+(1-Ce.caja)*.35,Nt.rotation.set(0,-.2+(1-Ce.caja)*.4,0),Nt.scale.setScalar(Math.max(.001,Ce.caja)),Yt.visible=Ce.aro>.001&&Ce.aro<.999,Yt.scale.setScalar(.2+Ce.aro*2.2),Yt.material.opacity=1-Ce.aro}Kt.visible=Ce.flare>.004;let Xt=(Ce.flareX-.5)*A(8.6,4);Kt.position.set(Xt,A(.75,-.7)+.1,1),Kt.scale.setScalar(.5+Ce.flare*.7),[ft,at,Et].forEach(st=>{st.material.opacity=Ce.flare}),i.render(d,u)}let ai=Math.min(window.devicePixelRatio||1,2);function Gi(){let Y=s.clientWidth,de=s.clientHeight;if(!Y||!de)return;On=Y/de,Un=On<1,a.classList.toggle("is-vertical",Un),[l.fondo,l.frente].forEach(Ye=>Ye.classList.toggle("is-vertical-medios",Un));let Ue=Math.max(3.75,(Un?4.6:12.4)/2/On);F=Ue,u.fov=2*Math.atan(Ue/14)*180/Math.PI,u.aspect=On,u.updateProjectionMatrix(),C=nr(Y,de),U.w=F*On*C.objeto.w/Y,U.h=F*C.objeto.h/de,U.min=Math.min(U.w,U.h),c.classList.toggle("is-vertical",Un),c.style.setProperty("--toma",`${Un?C.toma.h:C.toma.x}px`),l.medir(Y,de),o.medir(Y,de),i.setPixelRatio(e.dpr||ai),i.setSize(Y,de,!1),ut(Ai)}let It=0,Sn=0,oi=0,Wt=!1,Gt=0,Kn=0,ha=null,ns=new Audio;ns.preload="none";let ua=!1;ns.addEventListener("error",()=>{ua=!0});let Uu=c1(),Ou=!1;function Sp(){let Y=e.voces?.[Te];Ou=!!Y,ua=!1,ns.src=Y||e.musica||""}Sp();let Bu=sa+.6;function bp(Y){if(!ri)return;let de=Math.min(.1,(Y-Sn)/1e3);if(Sn=Y,Gt+=de,Wt&&!ua){let Ue=ns.currentTime-Gt;!ns.ended&&Math.abs(Ue)>.12?Gt=ns.currentTime:ns.ended||(Gt+=Ue*.1)}if(Wt&&(!Ou||ua)&&Uu.hablar(Gt,Se,Te),de>.03&&de<.1?++Kn>40&&ai>1?(ai=Math.max(1,ai*.75),Kn=0,Gi()):Kn>90&&a.classList.add("cv-simple"):Kn=Math.max(0,Kn-1),ut(Math.min(Gt,Bu)),Gt>=Bu){ri=!1,l.pausar(),ha&&ha(Wt);return}It=requestAnimationFrame(bp)}let Gl={get tiempo(){return Ai},duracion:sa,get activo(){return ri},get conVoz(){return Wt},get lengua(){return Te},set alTerminar(Y){ha=Y},medir:Gi,irA:Y=>{Gt=Y,ut(Y)},idioma(Y){let de=Te;if(yt(Y),Te===de)return;o.medir(s.clientWidth,s.clientHeight);let Ue=ri&&Wt;Ue&&Gl.pausar(),Sp(),Ue?Gl.reproducir({voz:!0}):ut(Ai)},async reproducir({voz:Y=!1,desde:de}={}){de!==void 0?Gt=de:Gt>=Bu&&(Gt=0);let Ue=++oi;if(Wt=Y,Y&&Uu.preparar(Gt,Se,!Ou),Y&&!ua){ns.currentTime=Gt;try{await ns.play()}catch(Ye){Ye.name!=="AbortError"&&(ua=!0)}}else ns.pause();Ue===oi&&(cancelAnimationFrame(It),ri=!0,Sn=performance.now(),It=requestAnimationFrame(bp))},pausar(){oi++,ri=!1,cancelAnimationFrame(It),ns.pause(),Uu.callar(),l.pausar()},destruir(){Gl.pausar(),Ep.disconnect(),i.dispose(),i.forceContextLoss(),r.remove(),a.remove(),l.fondo.remove(),l.frente.remove()}},Ep=new ResizeObserver(Gi);return Ep.observe(s),Gi(),await i.compileAsync(d,u).catch(()=>{}),Gl}function m1(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new tn;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let d=s[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==s[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,d=[];for(let u=0;u<s.length;++u){let f=s[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=s[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=p1(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let m=0;m<a[h].length;++m)f.push(a[h][m][u]);let g=p1(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function p1(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?di:h.gpuType;if(i===-1&&(i=d),i!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Vn(a,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<t;g++){let m=h.getComponent(u,g);o.setComponent(u+d,g,m)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}var e3=new Float64Array(1),qw=new Int32Array(e3.buffer);var aa="#D4AF37",Gn="#F1D27A",ts="#FAF6EC",yp="#0A0A0A",{clamp:Cu}=ds,Mn=[{n:"Fresa Pitahaya",id:"fresa",c:"#F08A92",p:["#F2707E","#F08A92","#FFB3B8"]},{n:"Mango Maracuy\xE1",id:"mango",c:"#F6B24A",p:["#F6A04A","#F6B24A","#FFD27A"]},{n:"Lychee",id:"lychee",c:"#6FC4EE",p:["#6FC4EE","#A6DDF7","#4FA9DB"]},{n:"Durazno",id:"durazno",c:"#B5DC63",p:["#B5DC63","#D3EB92","#F3B77A"]}],es=(s,e=0,t=0,n=0,i=0,r=0,a=0)=>(r&&s.rotateX(r),a&&s.rotateZ(a),i&&s.rotateY(i),s.translate(e,t,n)),dt=(s,e,t,n,i,r,a=.03)=>es(new io(s,e,t,2,Math.min(a,s/2.1,e/2.1,t/2.1)),n,i,r),Os=(s,e,t=!1)=>new ws(new Es(s.map(n=>new k(...n)),t,"catmullrom",.05),s.length*10,e,7,t),Ru=(s,e=24)=>new sl(s.map(t=>new we(...t)),e);function wi(s){let e=new Ht,t=new Map;return s.forEach(([n,i])=>{let r=i.index?i.toNonIndexed():i;Object.keys(r.attributes).forEach(a=>{a!=="position"&&a!=="normal"&&r.deleteAttribute(a)}),t.has(n)||t.set(n,[]),t.get(n).push(r)}),t.forEach((n,i)=>e.add(new $e(m1(n),i))),e}var kl={carrito:s=>[[s.oro,Os([[-.46,.68,0],[-.32,.68,0],[-.2,.22,0],[.3,.22,0]],.03)],...[-.15,.15].flatMap(e=>[[s.oro,Os([[-.29,.56,e],[.42,.56,e],[.3,.28,e],[-.21,.28,e],[-.29,.56,e]],.022)],[s.oro,Os([[-.25,.42,e],[.36,.42,e]],.016)]]),...[-.08,.08,.24].flatMap(e=>[-.15,.15].map(t=>[s.oro,Os([[e,.28,t],[e,.56,t]],.013)])),[s.crema,dt(.2,.24,.2,-.06,.47,0)],[s.oro,dt(.2,.32,.2,.18,.5,0)],...[-.14,.24].flatMap(e=>[-.13,.13].map(t=>[s.crema,es(new Ya(.055,.026,8,16),e,.08,t)]))],copa:s=>[[s.oro,Ru([[0,0],[.2,0],[.2,.03],[.035,.06],[.03,.34],[.06,.38],[.27,.74],[.25,.74],[.05,.41],[0,.4]])],[s.jugo,Ru([[0,.43],[.05,.43],[.2,.67],[0,.67]])],[s.crema,Os([[.02,.5,0],[.24,.95,0]],.016)],[s.jugo,es(new _i(.07,14,10),-.08,.72,.05)],[s.oro,es(new _i(.06,14,10),.06,.72,.08)]],bolsa:s=>[[s.crema,dt(.56,.5,.26,0,.25,0,.04)],[s.oro,dt(.58,.07,.28,0,.47,0,.02)],...[-.09,.09].map(e=>[s.oro,Os([[-.15,.46,e],[-.14,.64,e],[0,.73,e],[.14,.64,e],[.15,.46,e]],.022)]),[s.oro,es(new hi(.1,.1,.02,24),0,.22,.135,0,Math.PI/2)]],taza:s=>[[s.oro,Ru([[0,0],[.32,.02],[.36,.06],[0,.05]])],[s.crema,Ru([[0,.06],[.15,.06],[.24,.16],[.28,.42],[.25,.42],[.2,.2],[0,.16]])],[s.oro,es(new Ya(.1,.03,8,18),.32,.26,0)],[s.cafe,es(new hi(.25,.25,.01,24),0,.37,0)],...[-.08,.08].map(e=>[s.oro,Os([[e,.5,0],[e+.05,.59,0],[e-.05,.69,0],[e,.79,0]],.016)])],cajas:s=>[[s.oro,dt(.34,.3,.32,-.2,.15,0)],[s.oro,dt(.34,.3,.32,.19,.15,.02)],[s.oro,dt(.34,.3,.32,0,.455,0)],...[-.2,.19,0].map((e,t)=>[s.cinta,dt(.07,.305,.325,e,t<2?.15:.455,t===1?.02:0,.005)])],mas:s=>[[s.oro,dt(.62,.17,.17,0,.4,0,.05)],[s.oro,dt(.17,.62,.17,0,.4,0,.05)]]};function t3(s,e,t,n){let i=null,r=null,a=null,o,l,c,h=null,d=null,u=null,f=async m=>{let p=await fetch(`${s}cine/${m}.mp3?v=${e}`);if(!p.ok)throw new Error(m);let x=await p.arrayBuffer();return new Promise((v,b)=>i.decodeAudioData(x,v,b))},g=()=>{if(d){try{d.stop()}catch{}d=null}};return{get reloj(){return i&&i.state==="running"?i.currentTime:null},preparar(){i||(i=new(window.AudioContext||window.webkitAudioContext),navigator.audioSession&&(navigator.audioSession.type="playback"),o=i.createGain(),l=i.createGain(),c=i.createGain(),o.gain.value=.32,c.gain.value=.5,[o,l,c].forEach(p=>p.connect(i.destination)));let m=i.resume();return u||(u=Promise.all([f(t),f("red-musica")]).then(([p,x])=>{r=p,a=x}).catch(()=>{u=null})),Promise.all([m,u])},musica(m){!i||!a||(h&&(h.stop(i.currentTime+.3),h=null),m&&(h=i.createBufferSource(),h.buffer=a,h.loop=!0,h.loopStart=1,h.loopEnd=17,h.connect(o),h.start(0,1),o.gain.setTargetAtTime(.32,i.currentTime,.2)))},hablar(m,p=0){if(!r)return;g();let[x,v]=n[m];if(p>=v)return;d=i.createBufferSource(),d.buffer=r,d.connect(l),d.start(0,x+p,v-p+.12);let b=i.currentTime;o.gain.cancelScheduledValues(b),o.gain.setTargetAtTime(.16,b,.08),o.gain.setTargetAtTime(.32,b+v-p,.25)},callar:g,bajar(){i&&o.gain.setTargetAtTime(0,i.currentTime,.35)},nota(m,p=m,x=.14,v=.3){if(!i||i.state!=="running")return;let b=i.createOscillator(),M=i.createGain(),w=i.currentTime;b.frequency.setValueAtTime(m,w),b.frequency.exponentialRampToValueAtTime(p,w+x),M.gain.setValueAtTime(v,w),M.gain.exponentialRampToValueAtTime(.001,w+x),b.connect(M).connect(c),b.start(),b.stop(w+x+.02)},pausar(){i&&i.suspend()},seguir(){return i?i.resume():null}}}var Lt=(s,e,t="")=>`<span class="cine-m"><span class="cine-l ${t}" data-l="${s}">${e}</span></span>`,wn=(...s)=>`<div class="cine-rot red-rot">${s.join("")}</div>`,Pu=()=>Promise.all(["500","700","800"].map(s=>document.fonts.load(`${s} 40px "Plus Jakarta Sans"`))).catch(()=>{});function Iu(s,e,{textos:t,clase:n="",S:i}){let r=new eo({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.captura});r.setClearColor(yp),r.toneMapping=Vr,r.toneMappingExposure=1.1;let a=r.domElement;a.className="cine-lienzo",a.setAttribute("aria-hidden","true");let o=document.createElement("div");o.className=`cine-capa red-capa notranslate ${n}`,o.setAttribute("aria-hidden","true"),o.innerHTML=t+'<div class="cine-destello"></div><p class="cine-sub"><span></span></p>',s.append(a,o);let l=K=>o.querySelector(K),c=new cr;c.environment=vp(r);let h=new $n(30,1,.1,80),d=new kr("#ffe9b8",1.7);d.position.set(-4,6,8),c.add(d);let u=(K,W,re,ne)=>new $i({color:K,metalness:W,roughness:re,...ne}),f={oro:u("#E0B63C",1,.25),oscuro:u("#1c160d",.75,.38),crema:u("#F3EAD2",.05,.5),cinta:u("#14110a",.3,.45),vidrio:u("#0c0b09",.9,.08),jugo:u("#F2707E",.1,.15,{emissive:"#7a1f2c",emissiveIntensity:.7}),cafe:u("#4a2a12",.1,.3),goma:u("#2b2720",.3,.55)},g=(K,W)=>new bn({map:K,transparent:!0,toneMapped:!1,...W}),m=K=>({transparent:!0,blending:Zi,depthWrite:!1,toneMapped:!1,...K}),p=mi(128,128,K=>{let W=K.createRadialGradient(64,64,0,64,64,64);W.addColorStop(0,"rgba(255,240,200,1)"),W.addColorStop(.18,"rgba(255,205,105,.6)"),W.addColorStop(.5,"rgba(212,160,50,.14)"),W.addColorStop(1,"rgba(212,160,50,0)"),K.fillStyle=W,K.fillRect(0,0,128,128)}),x=(K="#fff")=>new qi(new Xi(m({map:p,color:K}))),v=K=>{let W=new Bn(K);return W.colorSpace=dn,W.anisotropy=8,W.needsUpdate=!0,W},b=()=>{let K=new Ht;return c.add(K),K.visible=!1,K},M=new $e(new rn(40,26),new bn({map:mi(256,256,K=>{let W=K.createRadialGradient(128,128,0,128,128,128);W.addColorStop(0,"rgba(150,108,30,.55)"),W.addColorStop(.45,"rgba(90,64,18,.2)"),W.addColorStop(1,"rgba(10,10,10,0)"),K.fillStyle=W,K.fillRect(0,0,256,256)}),transparent:!0,depthWrite:!1,toneMapped:!1}));M.position.set(0,-1,-11),M.renderOrder=-5,c.add(M);let w=200,T=new tn,_=Array.from({length:w*3},(K,W)=>Math.abs(Math.sin(W*91.7+3)*43758.5)%1);T.setAttribute("position",new Vn(new Float32Array(w*3),3));let S=new Fr(T,new dr(m({map:p,size:.13,opacity:.45})));S.frustumCulled=!1,c.add(S);let I=(K,W,re)=>{let ne=document.createElement("div");return ne.className="red-opciones",ne.hidden=!0,ne.setAttribute("role","group"),ne.setAttribute("aria-label",K),W.forEach((Pe,ye)=>{let ke=document.createElement("button");ke.type="button",ke.className="red-opcion",ke.setAttribute("aria-label",Pe),ke.addEventListener("click",()=>re(ye)),ne.append(ke)}),s.append(ne),ne},L={P:!0,asp:1,U:3.75,X:3,t:0,vivo:0,W:1,H:1,mx:0,my:0},P=new k,O=K=>L.U*(1-2*K),D=(K,W)=>L.P?W:K,R=K=>1-Math.pow(1-Cu(K,0,1),3),H=(K,W,re,ne)=>{P.copy(W).project(h);let Pe=(P.x*.5+.5)*L.W,ye=(.5-P.y*.5)*L.H,ke=L.H/2/L.U;K.style.transform=`translate(${(Pe-re*ke/2).toFixed(1)}px,${(ye-ne*ke/2).toFixed(1)}px)`,K.style.width=(re*ke).toFixed(1)+"px",K.style.height=(ne*ke).toFixed(1)+"px"},q=Bl.timeline({paused:!0}),G=(K,W,re,ne="power3.out")=>q.to(i,{...K,duration:re,ease:ne},W),j={renderer:r,canvas:a,capa:o,$:l,escena:c,camara:h,M:f,met:u,plano:g,suma:m,brillo:x,texDe:v,grupoEn:b,grupo:I,V:L,en:O,L:D,alza:R,poner:H,tl:q,a:G,texto:(K,W,re)=>{let ne=l(`[data-l="${K}"]`);q.fromTo(ne,{yPercent:125},{yPercent:0,duration:.6,ease:"expo.out",immediateRender:!0},W),re&&q.to(ne,{yPercent:-125,duration:.32,ease:"power3.in"},re)},flash:(K,W=.8)=>{G({destello:W},K-.16,.16,"power2.in"),G({destello:0},K,.5)},S:i,sonido:null},le=90,se=new hr(new _i(1,22,16),u("#fff",.15,.12),le),He=Array.from({length:le},()=>({v:9,d:1,p:new k,q:new k,r:0})),X=new Nn,fe=new bt,xe=0;se.frustumCulled=!1;for(let K=0;K<le;K++)se.setColorAt(K,fe.set("#fff"));c.add(se);function Oe(K,W,re,ne,Pe=16,ye=1){for(let ke=0;ke<Pe;ke++){let Ve=xe++%le,Ze=He[Ve],ht=ke/Pe*Math.PI*2+Math.random()*.5,pt=(1.6+Math.random()*2.2)*ye;Ze.v=0,Ze.d=.8+Math.random()*.6,Ze.p.set(K,W,re),Ze.q.set(Math.cos(ht)*pt,Math.sin(ht)*pt+1.6*ye,.4+Math.random()*1.4),Ze.r=(.09+Math.random()*.1)*Math.sqrt(ye),se.setColorAt(Ve,fe.set(ne[ke%ne.length]))}se.instanceColor.needsUpdate=!0;for(let ke=0;ke<4;ke++)setTimeout(()=>j.sonido.nota(480+Math.random()*380,1100+Math.random()*500,.1,.16),ke*45)}j.explotar=Oe,j.vivas=He;let pe="";j.encima=()=>pe;let Be=l(".cine-sub"),_t=l(".cine-sub span"),Ke=l(".cine-destello"),me="";return j.pintar=(K,W,re)=>{let{vivo:ne,mx:Pe,my:ye}=L;L.t=K,q.time(Math.min(K,q.duration()),!0),h.position.set(Pe*.9+Math.sin(ne*.5)*.14,ye*.5+Math.sin(ne*.4)*.1,14),h.lookAt(0,0,0),h.updateMatrixWorld(),M.material.opacity=i.fondo*.85;let ke=T.attributes.position;for(let Ze=0;Ze<w;Ze++)ke.setXYZ(Ze,(_[Ze*3]-.5)*20+Math.sin(ne*.3+Ze)*.3,((_[Ze*3+1]+ne*(.012+_[Ze*3+2]*.03))%1-.5)*11,-6+_[Ze*3+2]*13);ke.needsUpdate=!0,W(K),He.forEach((Ze,ht)=>{let pt=Cu(Ze.v/Ze.d,0,1);X.position.copy(Ze.p),X.scale.setScalar(pt>=1?0:Ze.r*Math.min(1,pt*9)*(pt>.86?1+(pt-.86)*6:1)),X.updateMatrix(),se.setMatrixAt(ht,X.matrix)}),se.instanceMatrix.needsUpdate=!0,Ke.style.opacity=i.destello.toFixed(3);let Ve=re(K)||"";Ve!==me&&(me=Ve,Ve&&(_t.textContent=Ve),Be.classList.toggle("is-on",!!Ve)),r.render(c,h)},j.sobre=(K,W)=>[...K.children].forEach((re,ne)=>{["pointerenter","focus"].forEach(Pe=>re.addEventListener(Pe,()=>{pe=W+ne})),["pointerleave","blur"].forEach(Pe=>re.addEventListener(Pe,()=>{pe=""}))}),j}function Lu({M:s,plano:e,brillo:t,grupoEn:n},i){let r=n(),a=new Ht;r.add(a),a.add(wi([[s.oro,dt(2.7,1.55,1.2,-.55,1.3,0,.07)],[s.oscuro,dt(3.95,.16,1.05,.05,.47,0,.03)],[s.oro,dt(1.02,1.12,1.14,1.42,1.06,0,.16)],[s.vidrio,dt(.5,.46,1.18,1.62,1.3,0,.06)],[s.vidrio,dt(.06,.46,.92,1.92,1.3,0,.02)],[s.oscuro,dt(.14,.22,1.16,1.95,.5,0,.04)],[s.crema,dt(.07,.13,.2,1.95,.78,.4,.03)]]));let o=[-1.35,1.35].flatMap(b=>[.5,-.5].map(M=>{let w=wi([[s.goma,es(new hi(.38,.38,.24,28),0,0,0,0,Math.PI/2)],[s.oro,es(new hi(.2,.2,.26,6),0,0,0,0,Math.PI/2)]]);return w.position.set(b,.38,M),a.add(w),w})),l=document.createElement("canvas");l.width=1024,l.height=560;let c=l.getContext("2d"),h=new Yi(l);h.colorSpace=dn,h.anisotropy=8;let d=new $e(sr(2.52,1.38,.06),e(h));d.position.set(-.55,1.3,.607),a.add(d);let u=-1;function f(b){if(b===u)return;u=b;let M=c.createLinearGradient(0,0,1024,560);M.addColorStop(0,"#1b150a"),M.addColorStop(1,"#0b0905"),c.fillStyle=M,c.fillRect(0,0,1024,560);let w=c.createRadialGradient(800,290,20,800,290,330);w.addColorStop(0,Mn[b].c),w.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=w,c.fillRect(420,0,604,560),fs(c,300,205,.52,Gn),wt(c,800,92,ki(c,600,500),"center"),c.fillText("FYP CORP",300,430),i[b]&&(c.save(),c.translate(800,285),c.rotate(.13),ir(c,i[b],-110,-262,220,524),c.restore()),h.needsUpdate=!0}let g=t();g.scale.set(2.6,1.5,1),g.position.set(2.2,.78,.4),a.add(g);let m=new $e(new rn(40,3.4).rotateX(-Math.PI/2),new bn({color:"#0d0b07",toneMapped:!1}));r.add(m);let p=Array.from({length:14},()=>{let b=new $e(new rn(1.1,.09).rotateX(-Math.PI/2),new bn({color:Gn,toneMapped:!1}));return b.position.set(0,.01,1.25),r.add(b),b});[-1.68,1.68].forEach(b=>r.add(new $e(new Li(40,.04,.05).translate(0,.01,b),s.oro)));let x=[[-4.5,2.6,"#1d170c",.5,5],[-7,4.2,"#120f08",.22,11]].map(([b,M,w,T,_])=>{let S=new Ht,I=Array.from({length:11},(L,P)=>[P*2,P===10?0:(P%2?M:M*.35)*(.7+.3*Math.abs(Math.sin(P*_)))]);return I[10][1]=I[0][1],[-20,0,20].forEach(L=>{let P=new Ts;P.moveTo(L,-1),I.forEach(([D,R])=>P.lineTo(L+D,R)),P.lineTo(L+20,-1),S.add(new $e(new zr(P),new bn({color:w,toneMapped:!1})));let O=new tn().setFromPoints(I.map(([D,R])=>new k(L+D,R,.01)));S.add(new qo(O,new Ga({color:aa,transparent:!0,opacity:.75,toneMapped:!1})))}),S.position.z=b,r.add(S),{g:S,vel:T}});return{viaje:r,camion:a,rotularCamion:f,avanzarViaje:(b,M,w,T,_,S)=>{a.position.set(ds.lerp(-11,_,w)+T*10,Math.abs(Math.sin(M*3))*.02*S,0),a.rotation.z=Math.sin(b*9)*.004+(1-w)*.03,o.forEach(I=>{I.rotation.z=-(M+w*11+T*10)/.38}),p.forEach((I,L)=>{I.position.x=((L*2.4-M)%33.6+33.6)%33.6-16.8}),x.forEach(({g:I,vel:L})=>{I.position.x=-10-M*L%20})}}}function Du(s,e,t,{duracion:n,voz:i,frases:r,guion:a,preguntas:o,eleccion:l,vestir:c,dibujar:h,subtitulo:d}){let{V:u,canvas:f,capa:g,camara:m,renderer:p,escena:x,vivas:v,explotar:b}=t,M=t.sonido=t3(e.base||"assets/",e.v||"",i,r),w={},T=Object.values(o).map(me=>me.g),_=0,S=0,I=Math.min(window.devicePixelRatio||1,2),L=0,P=0,O=!1,D=!1,R=0,H=0,q=-1,G=null,J=0,$=0,j=0,le=null,se=me=>{t.pintar(me,h,d),e.alAvanzar&&e.alAvanzar(me)},He=()=>T.forEach(me=>{me.hidden=!0});function X(me,K,W){let re=o[me];if(w[me]||u.t<re.abre-.01||u.t>re.t+.01)return;w[me]=!0,l[me]=K,S=0,re.g.hidden=!0,W&&(M.nota(660,990,.16,.35),D&&M.callar());let{x:ne,y:Pe,colores:ye}=re.brota(K);b(ne,Pe,1.6,ye,18),c(me,W),R=Math.max(R,re.t+.02),e.alElegir&&e.alElegir(me,K,W),O||se(R)}s.addEventListener("pointermove",me=>{let K=s.getBoundingClientRect();(me.pointerType==="mouse"||le)&&($=Cu((me.clientX-K.left)/K.width*2-1,-1,1),j=Cu(1-(me.clientY-K.top)/K.height*2,-1,1))}),s.addEventListener("pointerleave",()=>{$=j=0}),s.addEventListener("pointerdown",me=>{le=[me.clientX,me.clientY]}),s.addEventListener("pointercancel",()=>{le=null,$=j=0});let fe=0;s.addEventListener("pointerup",me=>{if(le&&Math.hypot(me.clientX-le[0],me.clientY-le[1])<9&&O&&!me.target.closest("button, a")){let K=s.getBoundingClientRect();b(((me.clientX-K.left)/K.width*2-1)*u.X*.86,(1-(me.clientY-K.top)/K.height*2)*u.U*.86,2,Mn[fe++%4].p,9,.6)}le=null,me.pointerType!=="mouse"&&($=j=0)});function xe(){if(u.W=s.clientWidth,u.H=s.clientHeight,!u.W||!u.H)return;let me=u.asp=u.W/u.H;u.P=me<1.05,g.classList.toggle("is-vertical",u.P),u.U=Math.max(3.75,(u.P?4.6:12.4)/2/me),u.X=u.U*me,m.fov=2*Math.atan(u.U/14)*180/Math.PI,m.aspect=me,m.updateProjectionMatrix(),p.setPixelRatio(e.dpr||I),p.setSize(u.W,u.H,!1),se(u.t)}let Oe=()=>{for(let me in o)w[me]=!1;S=0,v.forEach(me=>{me.v=9}),He()};function pe(me){u.vivo+=me,u.mx+=($-u.mx)*(1-Math.exp(-me*5)),u.my+=(j-u.my)*(1-Math.exp(-me*5));for(let W of v)W.v<W.d&&(W.v+=me,W.q.y-=5.5*me,W.p.addScaledVector(W.q,me));let K=R+me;for(let W in o){let re=o[W];w[W]||(re.g.hidden=K<re.abre||K>re.t+.5,R<=re.t&&K>=re.t&&(K=re.t,S+=me,S>(D?12:4.5)&&(R=re.t,X(W,re.auto(_++)),K=R)))}if(R=K,D){let W=a.findLastIndex(([re])=>R>=re);if(W>q){q=W;let[re,ne]=a[W],Pe=R-re;M.hablar(typeof ne=="function"?ne():ne,Pe>.4?Pe:0)}}}function Be(me){if(!O)return;let K=me-P,W=Math.min(D?.25:.1,K/1e3);if(P=me,K>30&&K<100?++H>40&&I>1&&(I=Math.max(1,I*.75),H=0,xe()):H=Math.max(0,H-1),pe(W),se(R),R>=n){O=!1,D&&M.bajar(),G&&G(D);return}L=requestAnimationFrame(Be)}let _t={get tiempo(){return u.t},duracion:n,get activo(){return O},get conVoz(){return D},set alTerminar(me){G=me},medir:xe,eleccion:l,responder:X,irA(me){M.callar(),R=me,S=0;for(let K in o)me<=o[K].t&&(w[K]=!1);He(),q=a.findLastIndex(([K])=>me>K+.5),se(me)},avanzar(me,K=Math.ceil(me*60)){for(let W=0;W<K;W++)pe(me/K);se(R)},async reproducir({voz:me=!1,desde:K}={}){let W=++J;(K!==void 0||R>=n)&&(R=K||0,Oe()),c();let re=me!==D;if(D=me,me){if(await Promise.race([M.preparar().catch(()=>{}),new Promise(ne=>setTimeout(ne,8e3))]),W!==J)return;(re||K!==void 0)&&(M.callar(),M.musica(!0),q=a.findLastIndex(([ne])=>R>ne+.5))}else M.callar(),M.musica(!1);cancelAnimationFrame(L),O=!0,P=performance.now(),L=requestAnimationFrame(Be)},pausar(){J++,O=!1,cancelAnimationFrame(L),D&&M.pausar()},destruir(){_t.pausar(),Ke.disconnect(),p.dispose(),p.forceContextLoss(),[f,g,...T].forEach(me=>me.remove())}},Ke=new ResizeObserver(xe);return Ke.observe(s),c(),xe(),p.compileAsync(x,m).catch(()=>{}).then(()=>_t)}var{lerp:Yn,clamp:vo,smoothstep:n3}=ds,g1=37,i3=[[.1,4.26],[4.66,4.35],[9.31,2.05],[11.66,3.76],[15.71,3.52],[19.54,3.22],[23.06,3.83],[27.18,3.07],[30.55,3.01],[33.86,1.68],[35.84,3.98],[40.12,3.31],[43.73,3.01],[47.03,2.65]],s3=3,r3=[[.8,0],[5.5,1],[10.2,2],[13.2,null],[17.8,9],[20.9,10],[25.4,11],[29.2,12],[33.1,13]],a3=[[.8,2.05,"\xBFTienes un negocio?"],[2.1,5.1,"S\xFAmate a la red de distribuci\xF3n de FYP CORP"],[5.5,8.1,"Traemos marcas internacionales en tendencia"],[8.15,9.9,"100% originales"],[10.2,12.9,"Cu\xE9ntanos, \xBFqu\xE9 negocio tienes?"],[13.2,17.1,null],[17.8,20.3,"Ahora elige tu sabor"],[20.9,22.75,"Tu pedido sale de Huancayo"],[22.8,24.95,"y llega a tu local, en todo el Per\xFA"],[25.4,27.15,"Accedes a precios de distribuidor"],[27.2,28.8,"y material publicitario"],[29.2,30.6,"D\xE9janos tus datos"],[30.65,32.3,"y un asesor te escribe por WhatsApp"],[33.1,35.9,"Registra tu negocio hoy, sin costo"]],Nu={negocio:{abre:11.3,t:12.6},sabor:{abre:18.7,t:20.1}};async function _1(s,e={}){let t=e.base||"assets/",n=e.negocios,[i,r]=await Promise.all([Promise.all(Mn.map(Le=>xo(`${t}img/lata-${Le.id}.webp`))),Promise.all(Mn.map(Le=>xo(`${t}img/caja-${Le.id}.png`))),Pu()]),a=wn(Lt("a1","\xBFTienes un negocio?"),Lt("a2","S\xFAmate a nuestra red","cine-oro"))+wn(Lt("b1","Marcas internacionales"),Lt("b2","en tendencia","cine-oro"))+wn(Lt("c1","\xBFQu\xE9 negocio tienes?","cine-oro"),Lt("c2","T\xF3calo para continuar","cine-fina"))+wn(Lt("d1","","cine-oro"),Lt("d2","","cine-fina"))+wn(Lt("e1","Elige tu sabor","cine-oro"),Lt("e2","T\xF3calo para continuar","cine-fina"))+wn(Lt("f1","Sale de Huancayo"),Lt("f2","y llega a todo el Per\xFA","cine-oro"))+wn(Lt("g1","Lo que recibes","cine-oro"))+wn(Lt("h1","D\xE9janos tus datos"),Lt("h2","y te escribimos","cine-oro"))+wn(Lt("i1","Registra tu negocio","cine-oro"),Lt("i2","Hoy y sin costo","cine-fina")),o={fondo:0,a:0,luz:0,abre:0,aZ:0,b:0,orig:0,bs:0,c:0,cs:0,d:0,cor:0,ds:0,e:0,es:0,f:0,avance:0,fs:0,g:0,rec:[0,0,0],gs:0,h:0,llena:0,toca:0,chat:0,hs:0,i:0,trazo:0,letras:0,destello:0},l=Iu(s,e,{textos:a,S:o}),{escena:c,$:h,M:d,met:u,plano:f,brillo:g,texDe:m,grupoEn:p,grupo:x,V:v,en:b,L:M,alza:w,poner:T,a:_,texto:S,flash:I,tl:L,explotar:P}=l,O=i.map(Le=>Le&&m(Le)),D=r.map(Le=>Le&&m(Le)),R=x("\xBFQu\xE9 negocio tienes?",n.map(Le=>Le.nombre),Le=>cn.responder("negocio",Le,!0)),H=x("Elige tu sabor",Mn.map(Le=>Le.n),Le=>cn.responder("sabor",Le,!0));l.sobre(R,"n"),l.sobre(H,"s");let q=p(),G=4.4,J=3.1,$=mi(1024,720,(Le,ot,lt)=>{let Ft=Le.createLinearGradient(0,0,0,lt);Ft.addColorStop(0,"#FFE7AE"),Ft.addColorStop(.5,"#E9B24E"),Ft.addColorStop(1,"#8A5A17"),Le.fillStyle=Ft,Le.fillRect(0,0,ot,lt),[.36,.72].forEach((ft,at)=>{for(let Et=0;Et<9;Et++){let Kt=i[(Et+at*2)%4];Kt&&ir(Le,Kt,18+Et*76,lt*ft-196,66,194)}Le.fillStyle="#5b3a10",Le.fillRect(0,lt*ft,712,13),Le.fillStyle="rgba(255,240,200,.75)",Le.fillRect(0,lt*ft,712,3)});let Yt=Le.createRadialGradient(350,0,20,350,0,620);Yt.addColorStop(0,"rgba(255,250,225,.75)"),Yt.addColorStop(1,"rgba(255,240,200,0)"),Le.fillStyle=Yt,Le.fillRect(0,0,ot,lt)}),j=new bn({map:$,toneMapped:!1});q.add(wi([[d.oscuro,dt(.3,J,.5,-G/2+.15,J/2,0,.04)],[d.oscuro,dt(.3,J,.5,G/2-.15,J/2,0,.04)],[d.oscuro,dt(.22,1.95,.5,.86,.97,0,.03)],[d.oscuro,dt(G,1.2,.5,0,J-.6,0,.05)],[d.oscuro,dt(2.85,.56,.56,-.62,.28,.02,.03)],[d.oro,dt(2.95,.07,.66,-.62,.58,.06,.02)],...[-1.45,-.62,.21].map(Le=>[d.oro,dt(.68,.3,.02,Le,.27,.305,.008)]),...[-1.45,-.62,.21].map(Le=>[d.oscuro,dt(.62,.24,.03,Le,.27,.306,.008)]),[d.oro,dt(G+.16,.09,.66,0,J+.03,0,.03)],[d.oro,dt(G+.3,.08,.95,0,-.04,.1,.02)],[d.oro,dt(.05,1.3,.05,-2,1.25,.24,.01)],[d.oro,dt(.05,1.3,.05,.74,1.25,.24,.01)],[d.oro,dt(.045,1.9,.05,.99,.95,.24,.01)],[d.oro,dt(.045,1.9,.05,1.86,.95,.24,.01)],[d.oro,dt(.05,.34,.07,1.12,.95,.27,.02)]]));let le=new $e(new rn(4.1,2.05),j);le.position.set(0,.98,-.2),q.add(le);let se=new Ht;se.add(wi(Array.from({length:15},(Le,ot)=>[ot%5===4?d.oro:d.oscuro,dt(3.95,.125,.07,0,-.07-ot*.131,0,.03)]))),se.position.set(0,1.97,.17),q.add(se);let He=[],X=11,fe=(G+.3)/X;for(let Le=0;Le<X;Le++){let ot=-(G+.3)/2+fe*(Le+.5),lt=Le%2?d.crema:d.oro;He.push([lt,es(dt(fe*.985,.045,.95,0,0,0,.015),ot,2.02,.66,0,.5)],[lt,es(new hi(fe*.49,fe*.49,.045,18,1,!1,-Math.PI/2,Math.PI),ot,1.79,1.08,0,Math.PI/2)])}q.add(wi(He));let xe=document.createElement("canvas");xe.width=1024,xe.height=190;let Oe=xe.getContext("2d"),pe=new Yi(xe);pe.colorSpace=dn,pe.anisotropy=8;let Be=new $e(sr(3.7,.686,.12),f(pe));Be.position.set(0,2.68,.53),q.add(new $e(Cr(3.8,.78,.15,.06,.02).translate(0,2.68,.285),d.oro),Be);let _t="";function Ke(Le){Le!==_t&&(_t=Le,Oe.fillStyle="#0d0a05",Oe.fillRect(0,0,1024,190),wt(Oe,800,104,ki(Oe,1024,190),"center"),Oe.shadowColor="rgba(255,200,90,.8)",Oe.shadowBlur=22,Oe.fillText(Le,512,100,940),Oe.shadowBlur=0,pe.needsUpdate=!0)}let me=new Ht;me.position.set(0,J+.07,0),q.add(me);let K=g();K.scale.set(8,6,1),K.position.set(0,1.2,-.7),q.add(K);let W=[0,1].map(()=>{let Le=p();return{g:Le,l:Mn.map((ot,lt)=>{let Ft=new Ht,Yt=i[lt],ft=2.6,at=Yt?ft*Yt.width/Yt.height:1,Et=new $e(new rn(at,ft),f(O[lt],{alphaTest:.02})),Kt=g(ot.c),Ce=new $e(new hi(.62,.66,.12,48),d.oro);return Et.position.y=ft/2+.08,Et.renderOrder=3,Kt.scale.set(3.2,4.2,1),Kt.position.set(0,1.3,-.3),Kt.material.opacity=.4,Ft.add(Kt,Ce,Et),Le.add(Ft),{o:Ft,lata:Et,luz:Kt,base:Ce}})}}),re=Le=>{let ot=document.createElement("canvas").getContext("2d");wt(ot,800,64,"#000");let lt=Math.ceil(ot.measureText(Le).width)+170,Ft=136,Yt=mi(lt,Ft,at=>{qn(at,3,3,lt-6,Ft-6,65),at.fillStyle=ki(at,lt,Ft),at.fill(),at.lineWidth=3,at.strokeStyle="#FCEBB4",at.stroke(),at.fillStyle="#1A1A1A",at.beginPath(),at.arc(72,Ft/2,27,0,7),at.fill(),at.strokeStyle=Gn,at.lineWidth=8,at.lineCap=at.lineJoin="round",at.beginPath(),at.moveTo(60,69),at.lineTo(69,78),at.lineTo(85,58),at.stroke(),wt(at,800,64,"#1A1A1A"),at.fillText(Le,118,Ft/2+3)}),ft=new $e(new rn(lt/Ft,1),f(Yt,{depthTest:!1}));return ft.userData.w=lt/Ft,ft.renderOrder=8,c.add(ft),ft.visible=!1,ft},ne=re("100% originales"),Pe=["Precios de distribuidor","Material publicitario","Boleta o factura"].map(re),ye=1.5,ke=1.9,Ve=Cr(ye+.06,ke+.06,.17,.06,.02),Ze=sr(ye,ke,.15),ht=["#F3C98A","#B5DC63","#F0B48A","#F08A92","#8FD0F2","#E9CF7D"],pt=n.map((Le,ot)=>{let lt=p(),Ft=mi(600,760,at=>{at.fillStyle=ts,at.fillRect(0,0,600,760);let Et=at.createRadialGradient(300,260,10,300,300,430);Et.addColorStop(0,"#fff"),Et.addColorStop(.35,ht[ot]),Et.addColorStop(1,ht[ot]),at.fillStyle=Et,qn(at,26,26,548,560,44),at.fill(),wt(at,800,82,"#1A1A1A","center"),at.fillText(Le.nombre,300,672,540)}),Yt=new $e(Ze,f(Ft));Yt.position.z=.09;let ft=wi(kl[Le.adorno](d));return ft.scale.setScalar(1.25),ft.position.set(0,-.28,.42),ft.rotation.x=.16,lt.add(new $e(Ve,d.oro),Yt,ft),lt.userData={ico:ft,enc:0},lt}),{viaje:V,rotularCamion:Dt,avanzarViaje:vt}=Lu(l,i),xt=p(),be=f(D[0],{alphaTest:.02}),qt=new $e(new rn(4.2,4.2*.404),be),nt=g();qt.renderOrder=3,nt.scale.set(6.5,4.5,1),nt.position.z=-.4,xt.add(nt,qt);let Xe=p();Xe.add(new $e(Cr(2.3,4.7,.36,.2,.05),d.oro),new $e(Cr(2.24,4.64,.33,.02,.03).translate(0,0,.065),d.oscuro));let N=document.createElement("canvas");N.width=640,N.height=1340;let E=N.getContext("2d"),Z=new Yi(N);Z.colorSpace=dn,Z.anisotropy=8;let Me=new $e(sr(2.14,4.5,.28),f(Z));Me.position.z=.1,Xe.add(Me);let ue="";function Ne(Le,ot,lt){let Ft=n[he.negocio],Yt=Ee()||Ft.titulo,ft=[Le.toFixed(2),ot.toFixed(2),lt.toFixed(2),Yt].join("|");if(ft===ue)return;ue=ft;let at=E.createLinearGradient(0,0,0,1340);if(at.addColorStop(0,"#2a2010"),at.addColorStop(.4,"#141009"),at.addColorStop(1,yp),E.fillStyle=at,E.fillRect(0,0,640,1340),E.fillStyle="#000",qn(E,230,26,180,46,23),E.fill(),fs(E,92,150,.16,Gn),wt(E,800,38,ts),E.fillText("FYP CORP",150,152),wt(E,800,50,Gn),E.fillText("Registro de negocios",40,270,560),[["Negocio",Yt],["Rubro",Ft.nombre],["WhatsApp","9\u2022\u2022 \u2022\u2022\u2022 \u2022\u2022\u2022"]].forEach(([Et,Kt],Ce)=>{let An=330+Ce*165,it=vo(Le*3-Ce,0,1);wt(E,700,28,"#CDBE93"),E.fillText(Et,44,An+14),qn(E,40,An+40,560,92,26),E.fillStyle="rgba(250,246,236,.08)",E.fill(),E.lineWidth=it>0&&it<1?5:3,E.strokeStyle=it>0?aa:"rgba(212,175,55,.4)",E.stroke(),wt(E,700,38,ts),E.fillText(Kt.slice(0,Math.round(Kt.length*it)),70,An+88,500)}),qn(E,40,860,560,112,56),E.fillStyle=ot>.5?"#FFF1C4":ki(E,640,970),E.fill(),wt(E,800,38,"#1A1A1A","center"),E.fillText("REGISTRAR",320,918),lt>0){E.globalAlpha=vo(lt*1.6,0,1);let Et=1030+(1-lt)*70;E.fillStyle=ts,qn(E,40,Et,560,210,36),E.fill(),E.fillStyle="#25A35A",E.beginPath(),E.arc(110,Et+72,36,0,7),E.fill(),E.strokeStyle="#fff",E.lineWidth=8,E.lineCap=E.lineJoin="round",E.beginPath(),E.moveTo(94,Et+73),E.lineTo(106,Et+85),E.lineTo(128,Et+59),E.stroke(),wt(E,800,36,"#1A1A1A"),E.fillText("Asesor de FYP CORP",166,Et+74,410),wt(E,500,34,"#3c3420"),E.fillText("\xA1Hola! Te ayudo a empezar",70,Et+152,500),E.globalAlpha=1}Z.needsUpdate=!0}let De=p(),ae=u("#E8BF48",1,.24,{emissive:"#6b4a0c",emissiveIntensity:.35}),te=new Ht,Ie=Au.map(Le=>{let ot=new ws(_p(Le),Le.d?300:160,.07,8,!1),lt=new $e(ot,ae);return lt.userData.n=ot.index.count,te.add(lt),lt}),qe=xp("FYP CORP");qe.computeBoundingBox();let z=qe.boundingBox.max.x,Q=new $e(qe,ae);De.add(te,Q);let he={negocio:0,sabor:0},Ee=()=>e.nombre?e.nombre():"";function Fe(){let Le=n[he.negocio];h('[data-l="d1"]').textContent=Ee()||Le.titulo,h('[data-l="d2"]').textContent=Le.corta,me.clear(),me.add(wi(kl[Le.adorno==="mas"?"cajas":Le.adorno](d))),me.scale.setScalar(1.35),Dt(he.sabor),D[he.sabor]&&(be.map=D[he.sabor])}_({fondo:1},.1,1.4),_({a:1},.1,1.5,"expo.out"),_({luz:1},1.7,.5,"none"),_({abre:1},2.1,1.4,"power3.inOut"),S("a1",.7,5),S("a2",2.4,5.05),_({aZ:1},4.7,.65,"power2.in"),I(5.32,.75),_({b:1},5.25,1.3,"expo.out"),S("b1",5.6,9.75),S("b2",6.9,9.8),_({orig:1},8.1,.6,"back.out(1.6)"),_({bs:1},9.6,.5,"power3.in"),_({c:1},10,1.3,"expo.out"),S("c1",10.15,12.7),S("c2",10.7,12.65),_({cs:1},12.65,.75,"power3.inOut"),I(13.32,.85),_({d:1},13.25,1.1,"expo.out"),_({cor:1},13.75,.75,"bounce.out"),S("d1",13.3,17.3),S("d2",14,17.35),_({ds:1},17.2,.5,"power3.in"),_({e:1},17.5,1.1,"expo.out"),S("e1",17.65,20.5),S("e2",18.2,20.45),_({es:1},20.15,.75,"power3.inOut"),I(20.86,.7),_({f:1},20.88,1.1,"expo.out"),_({avance:1},20.8,4.3,"power1.inOut"),S("f1",20.95,25),S("f2",22.7,25.05),_({fs:1},24.9,.45,"power3.in"),_({g:1},25.15,1,"expo.out"),S("g1",25.3,28.8),[25.7,27.2,28].forEach((Le,ot)=>L.to(o.rec,{[ot]:1,duration:.6,ease:"back.out(1.5)"},Le)),_({gs:1},28.75,.45,"power3.in"),_({h:1},29,1,"expo.out"),S("h1",29.15,32.5),S("h2",30.6,32.55),_({llena:1},29.5,1.3,"none"),_({toca:1},30.95,.1,"none"),_({toca:0},31.15,.2,"none"),_({chat:1},31.2,.5,"back.out(1.4)"),_({hs:1},32.45,.45,"power3.in"),_({i:1},32.8,1.2,"expo.out"),_({trazo:1},32.8,1,"power2.inOut"),_({letras:1},33,.8,"expo.out"),S("i1",33.2),S("i2",34.5),L.to({},{duration:.01},g1);let{P:Ae,U:et,X:oe}=v,rt=new k,Ge=()=>Ae?{x:0,y:b(.555),w:oe*2*.9,h:et*2*.55}:{x:oe*.47,y:b(.49),w:oe*.94,h:et*2*.7},ze=()=>Ae?{x:0,y:b(.58),w:oe*2*.94,h:et*2*.56}:{x:0,y:b(.58),w:oe*2*.9,h:et*2*.5};function tt(Le){({P:Ae,U:et,X:oe}=v);let{vivo:ot,mx:lt}=v,Ft=n[he.negocio],Yt=l.encima(),ft=Ge(),at=ze(),Et=Le<5.35,Kt=Le>13.2&&Le<17.75;if(q.visible=Et||Kt,q.visible){let y=Math.min(ft.w/4.75,ft.h/(Kt?4.35:3.5)),A=Et?o.a:o.d,F=Et?o.aZ:0;q.scale.setScalar(y*(Et?Yn(.8,1,A)+F*1.5:Yn(1.5,1,A)));let C=(Kt?4.1:3.2)*q.scale.x;q.position.set(Yn(ft.x,0,F)-(Kt?o.ds*(oe*2+2):0),ft.y-C/2-F*.6*y,0),q.rotation.set(.05,(Et?Yn(-.75,-.2,A):Yn(.6,.2,A))*(1-F)+lt*.16+Math.sin(ot*.6)*.03,0);let U=o.luz<.999&&o.luz>0?Math.sin(o.luz*40)>-.2?1:.25:1,ie=Et?o.luz*U:1;j.color.setScalar(.04+ie*.96),K.material.opacity=ie*.5,Be.material.color.setScalar(.18+ie*.82),se.scale.y=Et?Yn(1,.07,o.abre):.07,Ke(Et?"TU NEGOCIO":(Ee()||Ft.titulo).toUpperCase()),me.visible=Kt&&o.cor>.001,me.position.y=J+.07+(1-o.cor)*1.7,me.rotation.y=Math.sin(ot*1.1)*.35}let[Ce,An]=W;if(Ce.g.visible=o.b>.001&&o.bs<.999,An.g.visible=o.e>.001&&o.es<.999,Ce.g.visible){let y=Math.min(ft.w/M(5.4,4.9),ft.h/3.4);Ce.g.position.set(ft.x,ft.y-1.35*y,0),Ce.g.scale.setScalar(y),Ce.g.rotation.y=lt*.2,Ce.l.forEach((A,F)=>{let C=vo(o.b*1.45-F*.15,0,1),U=F-1.5;A.o.position.set(U*1.18+(1-C)*9-o.bs*12,[.1,.42,.42,.1][F]*C+Math.sin(ot*1.4+F)*.05,[0,.7,.7,0][F]),A.o.rotation.set(0,(1-C)*2.6-U*.1,(1-C)*-.5-U*.035),A.base.visible=!1,A.luz.material.opacity=.4*C})}if(ne.visible=o.orig>.01&&o.bs<.999,ne.visible){let y=Math.min(.62,ft.w/ne.userData.w*.72);ne.scale.setScalar(y*Yn(.5,1,o.orig)),ne.position.set(ft.x-o.bs*12,ft.y-ft.h*M(.4,.37),2),ne.material.opacity=vo(o.orig*1.5,0,1)}if(An.g.visible){let y=at.w/4,A=Math.min(y/1.42,at.h/3.5,1.35),F=Math.min(y,1.75*A);An.g.position.set(0,at.y-1.45*A,0),An.g.scale.setScalar(A),An.l.forEach((C,U)=>{let ie=w(o.e*1.5-U*.14),ve=he.sabor===U&&Le>Nu.sabor.t,_e=o.es,Re=(U-1.5)*F/A;C.enc=Yn(C.enc||0,Yt==="s"+U?1:0,.18),C.base.visible=!0,C.o.position.set(Yn(Re,ve?0:Re,_e),-(1-ie)*5-(ve?0:_e*7)+(ve?Math.sin(_e*Math.PI)*.7:0),ve?_e*5:C.enc*.5),C.lata.position.y=1.38+Math.sin(ot*2+U*1.2)*.06*ie+C.enc*.16,C.lata.rotation.set(0,ve?_e*Math.PI*2:(1-ie)*2,Math.sin(ot*1.5+U)*.025),C.luz.material.opacity=ie*(.34+C.enc*.35+Math.max(0,Math.sin(ot*2.4-U*.9))*.2),H.hidden||(C.o.updateWorldMatrix(!0,!1),T(H.children[U],rt.set(0,1.35,0).applyMatrix4(C.o.matrixWorld),F*.96,3.1*A))})}let it=Ae?3:6,hn=n.length/it,ri=at.w/it,Un=at.h/hn,On=Math.min(ri/(ye+.22),Un/(ke+.26),1.35),Ai=Ae?ri:Math.min(ri,(ye+.3)*On),Ri=Math.min(Un,(ke+.3)*On);if(pt.forEach((y,A)=>{let F=w(o.c*1.6-A*.1),C=o.cs,U=Le>Nu.negocio.t&&he.negocio===A,ie=y.userData;if(y.visible=o.c>.001&&C<.999,!y.visible)return;ie.enc=Yn(ie.enc,Yt==="n"+A?1:0,.18);let ve=(A%it-(it-1)/2)*Ai,_e=at.y+((hn-1)/2-Math.floor(A/it))*Ri,Re=Math.max(0,Math.sin(ot*2.2-A*.8))*.04;U?(y.position.set(Yn(ve,0,C),Yn(_e,b(.5),C),C*7),y.rotation.set(0,C*Math.PI*2,0),y.scale.setScalar(On*(1+C*.6))):(y.position.set(ve+(1-F)*1.5+C*Math.sign(ve||.5)*7,_e-(1-F)*8+Math.sin(ot*1.2+A*1.6)*.03,ie.enc*.7-C*2),y.rotation.set(Math.sin(ot*.9+A)*.04-ie.enc*.1,(1-F)*2.2-ve/oe*.16+Math.sin(ot*.8+A*2)*.06,C*Math.sign(ve||1)*-.6),y.scale.setScalar(On*(1+Re+ie.enc*.07))),ie.ico.rotation.y=Math.sin(ot*1.1+A)*.4+ie.enc*.5,ie.ico.position.z=.42+ie.enc*.2,R.hidden||T(R.children[A],rt.set(y.position.x,_e,0),ye*On,ke*On)}),V.visible=o.f>.001&&o.fs<.999,V.visible){let y=M(1.35,Math.min(1.15,oe*2/4.9)),A=o.avance*26,F=1-n3(o.avance,.8,1);V.scale.setScalar(y),V.position.set(0,b(M(.8,.72)),0),V.rotation.set(.13,M(-.24,-.3)+lt*.12,0),vt(ot,A,o.f,o.fs,M(2,0),F)}xt.visible=o.g>.001&&o.gs<.999;let B=M(-oe*.45,0),ee=b(Ae?.42:.5);if(xt.visible){let y=Math.min(M(oe*.95,oe*1.75)/4.2,1.25);xt.scale.setScalar(y*Yn(.6,1,o.g)),xt.position.set(B-(1-o.g)*6-o.gs*12,ee+Math.sin(ot*1.3)*.06,0),xt.rotation.set(0,(1-o.g)*-1.2+.12+lt*.25,-.03),nt.material.color.set(Mn[he.sabor].c),nt.material.opacity=.55}if(Pe.forEach((y,A)=>{let F=o.rec[A];if(y.visible=F>.001&&o.gs<.999,!y.visible)return;let C=Math.min(M(.78,.62),M(oe*.92,oe*1.62)/Pe[0].userData.w),U=M(b(.4+A*.155),b(.61+A*.105));y.scale.setScalar(C*Yn(.4,1,F)),y.position.set(M(oe*.46,0)+[-.12,.12,-.05][A]+o.gs*10,U+Math.sin(ot*1.5+A*1.4)*.04-(1-F)*1.2,1.2),y.rotation.y=M(-.14,0),y.material.opacity=vo(F*1.5,0,1)}),Xe.visible=o.h>.001&&o.hs<.999,Xe.visible&&(Xe.scale.setScalar(Math.min(ft.h/4.8,1.3)*M(1.08,1.2)),Xe.position.set(ft.x,Yn(-9,ft.y,o.h)+Math.sin(ot*1.3)*.05+o.hs*11,0),Xe.rotation.set(Yn(-.7,-.03,o.h),Yn(-1.1,M(-.24,.1),o.h)+lt*.25+Math.sin(ot*.7)*.04,0),Ne(o.llena,o.toca,o.chat)),De.visible=o.i>.001,De.visible){let y=M(.52,.62),A=M(1.25,.95),F=Math.min(1,oe*2*.86/(z*A));if(De.scale.setScalar(F*Yn(1.5,1,o.i)),De.position.set(0,b(M(.36,.4)),0),De.rotation.set((1-o.i)*-.25,(1-o.i)*-.9+lt*.3+Math.sin(ot*.7)*.06,0),te.scale.setScalar(y),Q.scale.setScalar(A),Ae)te.position.set(0,.95,0),Q.position.set(-z*A/2,-1.2-(1-o.letras)*1.6,0);else{let C=4.5*y+.5+z*A;te.position.set(-C/2+2.25*y,0,0),Q.position.set(-C/2+4.5*y+.5,-(1-o.letras)*1.6,0)}Ie.forEach((C,U)=>C.geometry.setDrawRange(0,Math.floor(C.userData.n*vo(o.trazo*1.5-U*.1,0,1)/48)*48))}}let Nt=Le=>Le.getWorldPosition(new k),cn=await Du(s,e,l,{duracion:g1,voz:"red-voz",frases:i3,guion:r3.map(([Le,ot])=>[Le,ot===null?()=>s3+he.negocio:ot]),eleccion:he,vestir:Fe,dibujar:tt,subtitulo:Le=>{let ot=a3.find(([lt,Ft])=>Le>=lt&&Le<Ft);return ot&&(ot[2]||n[he.negocio].frase)},preguntas:{negocio:{...Nu.negocio,g:R,auto:Le=>(Le>>1)%n.length,brota:Le=>({x:Nt(pt[Le]).x,y:Nt(pt[Le]).y,colores:[aa,Gn,ht[Le]]})},sabor:{...Nu.sabor,g:H,auto:Le=>(Le>>1)%4,brota:Le=>{let{x:ot,y:lt}=Nt(W[1].l[Le].o);return{x:ot,y:lt+1,colores:Mn[Le].p}}}}});return cn}var{lerp:si,clamp:yo,smoothstep:x1}=ds,v1=50,M1=[6.05,17.75,37.55],y1=[[.1,2.37],[2.77,2.88],[5.95,.85],[7.1,1.49],[8.89,.59],[9.79,4.03],[14.12,1.65],[16.06,3.18],[19.55,1.13],[20.97,2.18],[23.45,.9],[24.65,2.61],[27.56,.64],[28.5,1.46],[30.25,.76],[31.31,3.35],[34.96,1.28],[36.54,2.36],[39.2,1.22],[40.72,2.35],[43.37,.64],[44.32,2.36],[46.98,1.12],[48.4,2.79]],o3=[[[0,"Hola, quiero hacer un pedido"],[.68,"\xBFC\xF3mo hago?"]],[[0,"\xA1Es muy f\xE1cil! Son solo 3 pasos"]],[[0,"\xBFCu\xE1l es el primero?"]],[[0,"Elige tu sabor favorito"]],[[0,"\xA1Este!"]],[[0,"\xBFCu\xE1ntas quieres?"],[.3,"Por unidad, por caja o en pack distribuidor"]],[[0,"Listo, ya est\xE1 en mi carrito"]],[[0,"Ahora escr\xEDbenos por WhatsApp"],[.52,"y dinos a d\xF3nde lo enviamos"]],[[0,"\xBFY si estoy cerca?"]],[[0,"La entrega es local, hasta tu puerta"]],[[0,"\xBFY a provincias?"]],[[0,"Te lo enviamos por agencia"],[.55,"con tu clave de recojo"]],[[0,"\xBFC\xF3mo pago?"]],[[0,"Elige c\xF3mo quieres pagar"]],[[0,"\xA1Perfecto!"]],[[0,"Pagas, nos env\xEDas la captura"],[.56,"y confirmamos tu pedido"]],[[0,"\xBFPuedo pagar al recibir?"]],[[0,"Claro, pagas cuando lo recibes en tu puerta"]],[[0,"\xBFMe dan comprobante?"]],[[0,"S\xED, boleta o factura electr\xF3nica"]],[[0,"\xA1Genial!"]],[[0,"Preparamos tu pedido y sale en camino"]],[[0,"\xA1Ya lleg\xF3 mi pedido!"]],[[0,"Ahora te toca a ti"],[.4,"Haz tu pedido por WhatsApp"]]],oa={sabor:{abre:7.2,t:9},cantidad:{abre:11.3,t:14.4},destino:{abre:20.4,t:21.5},pago:{abre:27.2,t:28.6}},la=[{n:"Por unidad",d:"Las latas que quieras",chat:"unas latas"},{n:"Por caja",d:"24 latas",chat:"1 caja"},{n:"Pack distribuidor",d:"4 cajas para tu negocio",chat:"1 pack distribuidor"}],ca=[{n:"El Tambo",d:"Hasta tu puerta",chat:"Estoy en El Tambo",r:"Entrega local, hasta tu puerta"},{n:"Huancayo",d:"Hasta tu puerta",chat:"Estoy en Huancayo",r:"Entrega local, hasta tu puerta"},{n:"Provincia",d:"Por agencia",chat:"Estoy en provincia",r:"Va por Shalom o Marvisur, con tu clave de recojo"}],Hl=[{n:"Yape",d:"Al instante"},{n:"Plin",d:"Al instante"},{n:"Transferencia",d:"BCP o Interbank"},{n:"Contra entrega",d:"Solo en El Tambo"}],Mo=3,Mp=0,Fu=2;async function S1(s,e={}){let t=e.base||"assets/",n=B=>xo(`${t}img/${B}`),[i,r,a]=await Promise.all([Promise.all(Mn.map(B=>n(`lata-${B.id}.webp`))),Promise.all(Mn.map(B=>n(`caja-${B.id}.png`))),Promise.all([n("logo-yape.webp"),n("logo-plin.webp")]),Pu()]),o=wn(Lt("a1","Tu pedido"),Lt("a2","en 3 pasos","cine-oro"))+wn(Lt("b0","Paso 1","cine-fina"),Lt("b1","Elige tu sabor","cine-oro"))+wn(Lt("c0","Paso 1","cine-fina"),Lt("c1","\xBFCu\xE1ntas quieres?","cine-oro"))+wn(Lt("d1","En tu carrito","cine-oro"))+wn(Lt("e0","Paso 2","cine-fina"),Lt("e1","\xBFC\xF3mo pagas?","cine-oro"))+wn(Lt("f1","","cine-oro"))+wn(Lt("g1","Boleta o factura","cine-oro"),Lt("g2","Llega con tu pedido","cine-fina"))+wn(Lt("h0","Paso 3","cine-fina"),Lt("h1","Lo preparamos","cine-oro"))+wn(Lt("i1","Sale en camino"),Lt("i2","","cine-oro"))+wn(Lt("j1","","cine-oro"))+wn(Lt("k1","Haz tu pedido","cine-oro"),Lt("k2","Te respondemos por WhatsApp","cine-fina")),l={fondo:0,destello:0,a:0,as:0,nums:0,b:0,bs:0,c:0,cs:0,d:0,cae:0,ds:0,chat:0,m:[0,0,0,0],op:0,mapa:0,chs:0,e:0,es:0,pil:[0,0,0],fs:0,g:0,papel:0,gs:0,h:0,mete:0,tapa:0,hs:0,i:0,km:0,is:0,j:0,llega:0,abre:0,js:0,k:0},c=Iu(s,e,{textos:o,clase:"red-compra",S:l}),{escena:h,$:d,M:u,met:f,plano:g,brillo:m,texDe:p,grupoEn:x,grupo:v,V:b,en:M,alza:w,poner:T,a:_,texto:S,flash:I,tl:L,explotar:P}=c,O=i.map(B=>B&&p(B)),D=r.map(B=>B&&p(B)),R={sabor:0,cantidad:1,destino:0,pago:0},H=v("Elige tu sabor",Mn.map(B=>B.n),B=>Ri.responder("sabor",B,!0)),q=v("\xBFCu\xE1ntas quieres?",la.map(B=>`${B.n}: ${B.d}`),B=>Ri.responder("cantidad",B,!0)),G=v("\xBFA d\xF3nde lo enviamos?",ca.map(B=>`${B.n}: ${B.d}`),B=>Ri.responder("destino",B,!0)),J=v("\xBFC\xF3mo pagas?",Hl.map(B=>`${B.n}: ${B.d}`),B=>Ri.responder("pago",B,!0));c.sobre(H,"s"),c.sobre(q,"c"),c.sobre(G,"d"),c.sobre(J,"p");let $=(B,ee,y,A,F=.15)=>{let C=document.createElement("canvas");C.width=y,C.height=Math.round(y*ee/B);let U=C.getContext("2d"),ie=new Yi(C);ie.colorSpace=dn,ie.anisotropy=8;let ve=new $e(sr(B,ee,F),g(ie));return ve.pinta=(..._e)=>{U.clearRect(0,0,C.width,C.height),A(U,C.width,C.height,..._e),ie.needsUpdate=!0},ve.tex=ie,ve},j=(B,ee,y,A)=>{let F=x(),C=$(B,ee,y,A,.17);C.position.z=.09;let U=new $e(Cr(B+.07,ee+.07,.19,.06,.02),u.oro);return F.add(U,C),F.pinta=C.pinta,F.frente=C,F.enc=0,F},le=(B,ee,y,A,F,C,U,ie)=>{B.fillStyle=ts,B.fillRect(0,0,ee,y);let ve=(F+C)/2,_e=(U+ie)/2,Re=B.createRadialGradient(ve,_e,8,ve,_e,(C-F)*.75);Re.addColorStop(0,"#fff"),Re.addColorStop(.4,A),Re.addColorStop(1,A),B.fillStyle=Re,qn(B,F,U,C-F,ie-U,38),B.fill()},se=(B,ee,y)=>{let A=[""];return ee.split(" ").forEach(F=>{let C=A[A.length-1],U=C?C+" "+F:F;B.measureText(U).width>y&&C?A.push(F):A[A.length-1]=U}),A},He=(B,ee,y,A,F,C)=>{B.fillStyle=F,B.beginPath(),B.arc(ee,y,A,0,7),B.fill(),B.strokeStyle=C,B.lineWidth=A*.28,B.lineCap=B.lineJoin="round",B.beginPath(),B.moveTo(ee-A*.42,y+A*.04),B.lineTo(ee-A*.1,y+A*.36),B.lineTo(ee+A*.46,y-A*.32),B.stroke()},X=x(),fe=(B,ee)=>{let y=i[B]?ee*i[B].width/i[B].height:ee*.38,A=new $e(new rn(y,ee),g(O[B],{alphaTest:.02,side:xi}));return A.renderOrder=3,A},xe=[0,1,2,3].map(B=>{let ee=new Ht,y=m(Mn[B].c);return y.scale.set(2.6,3.6,1),y.position.z=-.3,y.material.opacity=.42,ee.add(y,fe(B,2.5)),X.add(ee),ee}),Oe=["Elige","Escr\xEDbenos","Recibe"].map((B,ee)=>{let y=$(1.32,1.5,420,(A,F,C)=>{A.fillStyle=ts,A.fillRect(0,0,F,C),A.fillStyle=ki(A,F,C),A.beginPath(),A.arc(F/2,C*.38,112,0,7),A.fill(),wt(A,800,140,"#1A1A1A","center"),A.fillText(ee+1,F/2,C*.39),wt(A,800,66,"#1A1A1A","center"),A.fillText(B,F/2,C*.82,F-34)});return y.pinta(),h.add(y),y.visible=!1,y}),pe=Mn.map((B,ee)=>{let y=x(),A=m(B.c),F=new $e(new hi(.62,.66,.12,48),u.oro),C=fe(ee,2),U=$(1.9,.36,620,(ie,ve,_e)=>{wt(ie,700,66,ts,"center"),ie.fillText(B.n,ve/2,_e/2,ve-10)},.05);return U.pinta(),U.position.set(0,-.3,.4),A.scale.set(2.6,3.2,1),A.position.set(0,1,-.3),y.add(A,F,C,U),{g:y,l:A,m:C,b:F,n:U,enc:0}}),Be=4,_t=1.5,Ke=la.map((B,ee)=>j(Be,_t,880,(y,A,F)=>{let C=Mn[R.sabor],U=r[R.sabor],ie=i[R.sabor];le(y,A,F,C.c,22,380,22,F-22),ee===0&&ie&&[-1,0,1].forEach(_e=>{y.save(),y.translate(201+_e*82,F/2+Math.abs(_e)*8),y.rotate(_e*.1),ir(y,ie,-60,-128,120,256),y.restore()}),ee===1&&U&&ir(y,U,34,30,334,F-60),ee===2&&U&&[[96,176],[212,176],[96,92],[212,92]].forEach(([_e,Re])=>ir(y,U,_e-60,Re-20,206,150)),wt(y,800,ee===2?54:64,"#1A1A1A");let ve=se(y,B.n,440);ve.forEach((_e,Re)=>y.fillText(_e,414,F*.42+(Re-(ve.length-1)/2)*58)),wt(y,600,37,"#5a4a22"),y.fillText(B.d,414,F*(ve.length>1?.78:.68),446)})),me=()=>{let B=new Ht,ee=[-1,0,1].map(A=>{let F=fe(0,1.35);return F.position.set(A*.5,.7,A===0?.1:0),F.rotation.z=-A*.07,B.add(F),F}),y=[[0,0,0],[-.42,0,.06],[.42,0,.12],[-.42,.5,.18],[.42,.5,.24]].map(([A,F,C],U)=>{let ie=U?1.05:1.9,ve=new $e(new rn(ie,ie*.404),g(D[0],{alphaTest:.02}));return ve.position.set(A,ie*.202+F,C),ve.renderOrder=3,B.add(ve),ve});return B.viste=()=>{let{sabor:A,cantidad:F}=R;ee.forEach(C=>{C.visible=F===0,C.material.map=O[A]}),y.forEach((C,U)=>{C.visible=F===1?U===0:F===2&&U>0,C.material.map=D[A]})},B},K=x(),W=me(),re=wi([...kl.carrito({...u,crema:u.goma}).filter((B,ee,y)=>ee!==y.length-6&&ee!==y.length-5),...[-.13,.13].flatMap(B=>[[u.oro,Os([[-.21,.28,B],[-.16,.17,B],[.3,.17,B]],.018)],...[-.14,.24].map(ee=>[u.oro,Os([[ee,.18,B],[ee,.09,B]],.014)])])]),ne=m();re.scale.setScalar(4.1),ne.scale.set(6,5,1),ne.position.set(0,1.5,-1),ne.material.opacity=.4,W.scale.setScalar(1.12),K.add(ne,W,re);let Pe=$(2.9,.66,760,(B,ee,y)=>{qn(B,3,3,ee-6,y-6,y/2-3),B.fillStyle=ki(B,ee,y),B.fill(),He(B,88,y/2,40,"#1A1A1A",Gn),wt(B,800,58,"#1A1A1A"),B.fillText(la[R.cantidad].n,156,y/2+3,ee-190)},.33);h.add(Pe),Pe.visible=!1;let ye=x(),ke=$(4.8,1.5,1e3,(B,ee,y)=>{B.fillStyle="#0F5C50",B.fillRect(0,0,ee,y),B.fillStyle="#0A0A0A",qn(B,70,150,118,118,28),B.fill(),B.strokeStyle=aa,B.lineWidth=4,B.stroke(),fs(B,129,209,.2,Gn),wt(B,800,56,"#fff"),B.fillText("FYP CORP",216,188),wt(B,500,38,"#BFE3DA"),B.fillText("en l\xEDnea",216,242)},.001);ke.pinta(),ke.position.z=.5;let Ve=new $e(new rn(6,12),new bn({color:"#17140d",toneMapped:!1,transparent:!0}));Ve.position.z=-.6,ye.add(Ve,ke);let Ze=B=>{let ee=$(3.7,1.7,860,(y,A,F,C)=>{wt(y,600,50,"#1A1A1A");let U=se(y,C,A-90),ie=Math.max(...U.map(Re=>y.measureText(Re).width))+76,ve=U.length*62+44,_e=B?A-ie-4:4;ee.alto=ve/A*3.7,qn(y,_e,4,ie,ve,34),y.fillStyle=B?"#DCF5C8":ts,y.fill(),y.fillStyle="#1A1A1A",U.forEach((Re,Qe)=>y.fillText(Re,_e+38,58+Qe*62))},.001);return ye.add(ee),ee},ht=[Ze(!0),Ze(!1),Ze(!0),Ze(!1)],pt=new Ht;[0,1,2].forEach(B=>{let ee=new $e(new _i(.085,16,12),u.oro);ee.position.x=B*.28,pt.add(ee)}),ye.add(pt);let V=4.1,Dt=2.5,vt=[[.14,.7],[.3,.3],[.52,.82],[.66,.24],[.86,.42]],xt=new Es(vt.map(([B,ee])=>new k((B-.5)*V,(.5-ee)*Dt,.16))),be=j(V,Dt,900,(B,ee,y)=>{B.fillStyle="#F3EAD2",B.fillRect(0,0,ee,y),B.strokeStyle="#fff",B.lineWidth=20,[[0,.2,1,.12],[0,.62,1,.5],[0,.95,1,.86],[.22,0,.16,1],[.46,0,.42,1],[.74,0,.78,1]].forEach(([ve,_e,Re,Qe])=>{B.beginPath(),B.moveTo(ve*ee,_e*y),B.lineTo(Re*ee,Qe*y),B.stroke()}),B.strokeStyle="#B48A28",B.lineWidth=13,B.lineCap="round",B.setLineDash([2,26]),B.beginPath(),xt.getPoints(80).forEach((ve,_e)=>B[_e?"lineTo":"moveTo"]((ve.x/V+.5)*ee,(.5-ve.y/Dt)*y)),B.stroke(),B.setLineDash([]);let[A,F]=[.14*ee,.7*y],[C,U]=[.86*ee,.42*y];B.fillStyle="#0A0A0A",qn(B,A-62,F-58,124,116,28),B.fill(),fs(B,A,F,.22,Gn),B.fillStyle="#1A1A1A",B.beginPath(),B.arc(C,U-72,58,0,7),B.fill(),B.beginPath(),B.moveTo(C-48,U-42),B.lineTo(C+48,U-42),B.lineTo(C,U+14),B.fill(),B.fillStyle=Gn,B.beginPath(),B.arc(C,U-72,24,0,7),B.fill();let ie=R.destino===Fu?"Tu agencia":"Tu casa";wt(B,800,44,"#1A1A1A","center"),B.fillText("FYP CORP",A+26,F+98),B.fillText(ie,C-14,U+62)}),qt=new $e(new _i(.13,24,16),u.oro);be.add(qt);let nt=ca.map((B,ee)=>{let y=j(3.7,.8,860,(A,F,C)=>{A.fillStyle=ki(A,F,C),A.fillRect(0,0,F,C),A.fillStyle="#1A1A1A",A.beginPath(),A.arc(92,C*.43,38,0,7),A.fill(),A.beginPath(),A.moveTo(60,C*.56),A.lineTo(124,C*.56),A.lineTo(92,C*.84),A.fill(),A.fillStyle=Gn,A.beginPath(),A.arc(92,C*.43,15,0,7),A.fill(),wt(A,800,60,"#1A1A1A"),A.fillText(B.n,166,C/2+3),wt(A,700,38,"#3b2d08","right"),A.fillText(B.d,F-40,C/2+4)});return y.pinta(),y}),Xe=1.94,N=2.05,E=(B,ee,y)=>{B.fillStyle="#1A1A1A",B.beginPath(),B.moveTo(ee-100,y-30),B.lineTo(ee,y-92),B.lineTo(ee+100,y-30),B.fill(),[-72,-24,24,72].forEach(A=>B.fillRect(ee+A-11,y-16,22,78)),B.fillRect(ee-100,y+72,200,20)},Z=(B,ee,y)=>{B.fillStyle="#1A1A1A",qn(B,ee-118,y-66,236,132,20),B.fill(),B.strokeStyle=Gn,B.lineWidth=7,qn(B,ee-100,y-48,200,96,10),B.stroke(),B.beginPath(),B.arc(ee,y,28,0,7),B.stroke()},Me=["#D9B8E6","#A9E3EC","#F0D58A","#BFE0A8"],ue=Hl.map((B,ee)=>j(Xe,N,560,(A,F,C,U)=>{le(A,F,C,U?"#cfc8b6":Me[ee],24,F-24,24,C*.66);let ie=a[ee];U?(wt(A,800,54,"#4a4231","center"),A.fillText("Solo en",F/2,C*.3),A.fillText("El Tambo",F/2,C*.41)):ie?(A.save(),qn(A,F/2-98,C*.35-98,196,196,44),A.clip(),A.drawImage(ie,F/2-98,C*.35-98,196,196),A.restore()):(ee===2?E:Z)(A,F/2,C*.35),wt(A,800,62,"#1A1A1A","center"),A.fillText(B.n,F/2,C*.765,F-40),wt(A,600,38,"#5a4a22","center"),A.fillText(U?"No disponible":B.d,F/2,C*.89,F-40),U&&(A.fillStyle="rgba(10,10,10,.42)",A.fillRect(0,0,F,C))})),Ne=[0,1,2].map(B=>{let ee=$(4,.74,960,(y,A,F,C)=>{qn(y,3,3,A-6,F-6,F/2-3),y.fillStyle=ki(y,A,F),y.fill(),B===2?He(y,92,F/2,48,"#1A1A1A",Gn):(y.fillStyle="#1A1A1A",y.beginPath(),y.arc(92,F/2,48,0,7),y.fill(),wt(y,800,58,Gn,"center"),y.fillText(B+1,92,F/2+3)),wt(y,800,58,"#1A1A1A"),y.fillText(C,170,F/2+3,A-215)},.37);return h.add(ee),ee.visible=!1,ee}),De=()=>[["Sabor",Mn[R.sabor].n],["Cantidad",la[R.cantidad].n],["Destino",ca[R.destino].n],["Pago",Hl[R.pago].n]],ae=B=>(ee,y,A)=>{ee.fillStyle=ts,ee.fillRect(0,0,y,A),fs(ee,130,128,.27,"#9C7A23"),wt(ee,800,66,"#1A1A1A"),ee.fillText("FYP CORP",214,106),wt(ee,600,40,"#6d5a26"),ee.fillText(B,214,166,y-260),De().forEach(([F,C],U)=>{let ie=292+U*128;ee.strokeStyle="rgba(156,122,35,.45)",ee.lineWidth=3,ee.setLineDash([12,10]),ee.beginPath(),ee.moveTo(56,ie-62),ee.lineTo(y-56,ie-62),ee.stroke(),ee.setLineDash([]),wt(ee,600,42,"#6d5a26"),ee.fillText(F,60,ie),wt(ee,800,50,"#1A1A1A","right"),ee.fillText(C,y-60,ie,y-330)})},te=x(),Ie=$(3.3,3.3,800,ae("Boleta o factura electr\xF3nica"),.02),qe=wi([[u.oro,dt(4,.5,.7,0,0,.1,.16)],[u.oscuro,dt(3.5,.08,.5,0,.24,.12,.03)]]),z=Ie.geometry.attributes.position.array.slice();te.add(Ie,qe);let Q=j(3.7,3.4,850,ae("As\xED queda tu pedido")),he=fe(0,2.1),Ee=m();h.add(he,Ee),he.renderOrder=6,he.material.depthTest=!1;let Fe=f("#C2925A",.05,.75),Ae=x(),et=me(),oe=2.5,rt=1.5,Ge=1.7;Ae.add(wi([[Fe,dt(oe,rt,.06,0,rt/2,Ge/2,.02)],[Fe,dt(oe,rt,.06,0,rt/2,-Ge/2,.02)],[Fe,dt(.06,rt,Ge,-oe/2,rt/2,0,.02)],[Fe,dt(.06,rt,Ge,oe/2,rt/2,0,.02)],[Fe,dt(oe,.06,Ge,0,.03,0,.02)]]),et);let ze=[1,-1].map(B=>{let ee=new Ht;return ee.position.set(0,rt,B*Ge/2),ee.add(new $e(dt(oe,.05,Ge/2,0,0,-B*Ge/4,.02),Fe)),Ae.add(ee),ee}),tt=new $e(dt(oe+.03,.03,.26,0,rt+.04,0,.01),u.oro);Ae.add(tt);let Nt=$(1.5,1,480,(B,ee,y)=>{B.fillStyle="#0d0a05",B.fillRect(0,0,ee,y),fs(B,ee/2,118,.36,Gn),wt(B,800,66,Gn,"center"),B.fillText("FYP CORP",ee/2,262)},.08);Nt.pinta(),Nt.position.set(0,rt/2,Ge/2+.045),Ae.add(Nt);let{viaje:cn,rotularCamion:Le,avanzarViaje:ot}=Lu(c,i),lt=x();lt.add(wi([[u.oscuro,dt(4.1,3.6,.4,0,1.8,-.3,.05)],[u.oro,dt(4.4,.14,.8,0,3.66,-.2,.04)],[u.oro,dt(1.62,2.52,.12,-.85,1.26,-.06,.04)],[u.oro,dt(1.5,1.34,.1,1,1.75,-.07,.04)],[u.oro,dt(4.8,.12,2.2,0,-.06,.5,.03)]]));let Ft=new $e(new rn(1.34,1.18),new bn({color:"#FFDf9a",toneMapped:!1}));Ft.position.set(1,1.75,0),lt.add(Ft,new $e(dt(.05,1.18,.04,1,1.75,.02,.01),u.oro),new $e(dt(1.34,.05,.04,1,1.75,.02,.01),u.oro));let Yt=new $e(new rn(1.42,2.34),Ft.material);Yt.position.set(-.85,1.2,.01);let ft=wi([[u.crema,dt(1.42,2.34,.08,.71,1.17,.04,.03)],[u.oro,dt(.09,.34,.12,1.24,1.17,.1,.03)]]);ft.position.set(-1.56,.03,.02),lt.add(Yt,ft);let at=$(2.7,.6,760,(B,ee,y,A)=>{B.fillStyle="#0d0a05",B.fillRect(0,0,ee,y),wt(B,800,84,ki(B,ee,y),"center"),B.fillText(A,ee/2,y/2+4,ee-50)},.08);at.position.set(0,3.1,.02),lt.add(at);let Et=m();Et.scale.set(7,6,1),Et.position.set(0,1.8,-.9),Et.material.opacity=.45,lt.add(Et);function Kt(B){let{sabor:ee,cantidad:y,destino:A}=R;A!==Mp&&R.pago===Mo&&(R.pago=0);let F=R.pago,C=F===Mo,U=A===Fu;B!=="destino"&&B!=="pago"&&Ke.forEach(ie=>ie.pinta()),ue.forEach((ie,ve)=>ie.pinta(ve===Mo&&A!==Mp)),J.children[Mo].disabled=A!==Mp,W.viste(),et.viste(),Pe.pinta(),Le(ee),Ie.pinta(),Q.pinta(),he.material.map=O[ee],Ee.material.color.set(Mn[ee].c),ht[0].pinta(`Hola FYP CORP, quiero ${la[y].chat} de ${Mn[ee].n}`),ht[1].pinta("\xA1Hola! \xBFA d\xF3nde lo enviamos?"),ht[2].pinta(ca[A].chat),ht[3].pinta(ca[A].r),(C?["Recibes tu pedido","Pagas en tu puerta","Efectivo, Yape o Plin"]:["Pagas","Env\xEDas la captura","Confirmamos tu pedido"]).forEach((ie,ve)=>Ne[ve].pinta(ie)),be.pinta(),at.pinta(U?"TU AGENCIA":"TU CASA"),d('[data-l="f1"]').textContent=C?"Pagas al recibir":"Pago seguro",d('[data-l="i2"]').textContent=U?"hacia tu agencia":"hasta tu puerta",d('[data-l="j1"]').textContent=U?"Listo para recoger":"\xA1Pedido entregado!"}let Ce=(B,ee,y,A=.6,F="back.out(1.5)")=>L.to(B,{[ee]:1,duration:A,ease:F},y);_({fondo:1},.1,1.2),_({a:1},.1,1.5,"expo.out"),S("a1",.4,5.75),S("a2",1,5.8),_({nums:1},3.1,1.5,"none"),_({as:1},5.6,.55,"power3.in"),I(6.1,.7),_({b:1},6.05,1.2,"expo.out"),S("b0",6.2,9.4),S("b1",6.35,9.45),_({bs:1},9.1,.8,"power3.inOut"),I(9.95,.6),_({c:1},9.9,1.2,"expo.out"),S("c0",10.05,14.7),S("c1",10.2,14.75),_({cs:1},14.5,.8,"power3.inOut"),_({d:1},15,.9,"expo.out"),_({cae:1},15.5,.75,"bounce.out"),S("d1",15.3,17.4),_({ds:1},17.2,.55,"power3.in"),I(17.78,.5),_({chat:1},17.75,.7,"expo.out"),Ce(l.m,0,18.3,.45),Ce(l.m,1,19.9,.45),_({op:1},20.15,.8,"expo.out"),_({op:2},21.55,.35,"power3.in"),Ce(l.m,2,21.8,.45),Ce(l.m,3,23.15,.45),_({mapa:1},23.5,.7,"back.out(1.3)"),_({chs:1},25.6,.45,"power3.in"),I(26,.5),_({e:1},25.95,1.1,"expo.out"),S("e0",26.05,28.85),S("e1",26.2,28.9),_({es:1},28.65,.8,"power3.inOut"),S("f1",29.3,33.1),[29.8,30.9,32].forEach((B,ee)=>Ce(l.pil,ee,B)),_({fs:1},33.05,.45,"power3.in"),_({g:1},33.4,.9,"expo.out"),S("g1",33.6,37.2),S("g2",35.1,37.15),_({papel:1},34.1,1.7,"steps(14)"),_({gs:1},37.05,.45,"power3.in"),I(37.52,.5),_({h:1},37.5,.8,"expo.out"),S("h0",37.6,39.7),S("h1",37.75,39.75),_({mete:1},37.95,.7,"power2.in"),_({tapa:1},38.7,.55,"power2.inOut"),_({hs:1},39.6,.45,"power3.in"),_({i:1},39.95,1,"expo.out"),_({km:1},39.95,2.5,"none"),S("i1",40,42),S("i2",40.6,42.05),_({is:1},41.95,.45,"power3.in"),I(42.35,.7),_({j:1},42.3,.9,"expo.out"),_({llega:1},42.55,.7,"bounce.out"),_({abre:1},43,.9,"power2.inOut"),S("j1",42.6,45),_({js:1},44.85,.5,"power3.in"),_({k:1},45.2,1.1,"expo.out"),S("k1",45.4),S("k2",46.9),L.to({},{duration:.01},v1);let An=new k,it=B=>B.getWorldPosition(new k),hn=!1;function ri(B){let{X:ee,vivo:y,mx:A}=b,F=c.encima(),C=ee/2.3;X.visible=l.a>.001&&l.as<.999,X.visible&&(X.position.set(0,M(.45),0),X.scale.setScalar(C*si(.6,1,l.a)*(1+l.as*1.2)),xe.forEach((ce,Te)=>{let Se=y*.55+(1-l.a)*5+Te*Math.PI/2,je=Math.cos(Se);ce.position.set(Math.sin(Se)*1.25,Math.sin(y*1.3+Te)*.06,je*1.3),ce.children[1].material.color.setScalar(.55+.45*x1(je,-1,.6)),ce.children[1].renderOrder=3+Math.round(je*2),ce.rotation.z=Math.sin(y+Te)*.04})),Oe.forEach((ce,Te)=>{let Se=w(l.nums*2.2-Te*.6);ce.visible=Se>.001&&l.as<.999,ce.visible&&(ce.scale.setScalar(C*si(.3,1,Se)),ce.position.set((Te-1)*1.42*C,M(.76)-(1-Se)*2+Math.sin(y*1.6+Te)*.03-l.as*5,0),ce.rotation.y=(1-Se)*2.4+Math.sin(y+Te)*.08,ce.material.opacity=yo(Se*2,0,1))}),pe.forEach((ce,Te)=>{let Se=w(l.b*1.5-Te*.14),je=l.bs,yt=B>oa.sabor.t&&R.sabor===Te,ut=(Te%2?.53:-.53)*ee,Mt=M(Te<2?.5:.82);ce.g.visible=l.b>.001&&je<.999,ce.g.visible&&(ce.enc=si(ce.enc,F==="s"+Te?1:0,.18),ce.g.scale.setScalar(C*(yt?1+je*.35:1)),ce.g.position.set(yt?si(ut,0,je):ut*(1+je*2),yt?si(Mt,M(.62),je):Mt-(1-Se)*7-je*2,yt?je*2.5:ce.enc*.4),ce.m.position.y=1.1+Math.sin(y*2+Te*1.2)*.05+ce.enc*.12,ce.m.rotation.set(0,yt?je*Math.PI*2:(1-Se)*2,Math.sin(y*1.5+Te)*.025),ce.l.material.opacity=Se*(.32+ce.enc*.35+Math.max(0,Math.sin(y*2.4-Te*.9))*.2),ce.n.material.opacity=yo(Se*2-1,0,1)*(1-je),H.hidden||T(H.children[Te],An.set(ut,Mt+.75*C,0),2*C,2.75*C))});let U=(ce,Te,Se,je,yt,ut,Mt,pn,Je,Rn,Ot,Hi,Cn=1)=>{let Bs=w(Mt*1.5-Te*.14);if(ce.visible=Mt>.001&&ut<.999,!ce.visible)return;ce.enc=si(ce.enc,F===Se+Te?1:0,.18);let ai=Math.max(0,Math.sin(y*2.2-Te*.9))*.025;pn?(ce.position.set(si(je,0,ut),si(yt,M(.5),ut),ut*2+Math.sin(ut*Math.PI)),ce.rotation.set(0,Je*ut*Math.PI*2,0),ce.scale.setScalar(C*Cn*(1+ut*.2))):(ce.position.set(je+(1-Bs)*(Te%2?6:-6)+ut*(Te%2?7:-7),yt+Math.sin(y*1.2+Te*1.6)*.025,ce.enc*.5-ut),ce.rotation.set(0,(1-Bs)*1.6+Math.sin(y*.8+Te*2)*.05+A*.1,0),ce.scale.setScalar(C*Cn*(1+ai+ce.enc*.04))),Hi.hidden||T(Hi.children[Te],An.set(je,yt,0),Rn*C,Ot*C)};if(Ke.forEach((ce,Te)=>U(ce,Te,"c",0,M(.36+Te*.205),l.cs,l.c,B>oa.cantidad.t&&R.cantidad===Te,1,Be,_t,q)),K.visible=l.d>.001&&l.ds<.999,K.visible){K.position.set((1-l.d)*-7+l.ds*8,M(.76),0),K.scale.setScalar(C),K.rotation.y=.28+Math.sin(y*.9)*.05+A*.2;let ce=R.cantidad;W.visible=l.cae>.001,W.position.set(.2,1.35+(1-l.cae)*4.5,0),W.scale.setScalar(ce===1?1.15:1.25)}if(Pe.visible=l.cae>.5&&l.ds<.999,Pe.visible){let ce=w((l.cae-.5)*2);Pe.scale.setScalar(C*si(.5,1,ce)),Pe.position.set(l.ds*8,M(.31),1),Pe.material.opacity=ce}ye.visible=l.chat>.001&&l.chs<.999;let ie=0;if(ye.visible){let ce=1-l.chat,Te=l.chs*9;ye.position.set(0,-Te,0),ke.scale.setScalar(C),ke.position.set(0,b.U-.75*C+ce*2,.5),Ve.material.opacity=l.chat*.85;let Se=b.U-1.75*C;ht.forEach((yt,ut)=>{let Mt=l.m[ut],pn=(yt.alto+.2)*C;yt.visible=Mt>.001,yt.scale.setScalar(C*si(.7,1,Mt)),yt.position.set((ut%2?-1:1)*(ee-1.98*C)+(ut%2?-1:1)*(1-Mt)*1.2,Se-.85*C,.2+ut*.01),yt.material.opacity=yo(Mt*1.6,0,1),Se-=pn}),ie=Se;let je=B>19&&B<19.9||B>22.6&&B<23.15;if(pt.visible=je,je){let yt=b.U-1.75*C-ht.slice(0,B<20?1:3).reduce((ut,Mt)=>ut+(Mt.alto+.2)*C,0);pt.position.set(-ee+.5*C,yt-.3,.3),pt.children.forEach((ut,Mt)=>{ut.position.y=Math.max(0,Math.sin(y*9-Mt*.9))*.14})}}if(be.visible=l.mapa>.001&&l.chs<.999,be.visible){let ce=l.mapa,Te=M(.875),Se=ie-.1-Te,je=Math.min(C,Se/Dt);be.scale.setScalar(je*si(.6,1,ce)),be.position.set(0,Math.max(M(.7),Te+Dt*je/2)-(1-ce)*4-l.chs*9,.4),be.rotation.set(0,(1-ce)*.9+A*.15,0),qt.position.copy(xt.getPoint(x1(B,23.9,25.5)))}let ve=yo(l.op,0,1),_e=yo(l.op-1,0,1);if(nt.forEach((ce,Te)=>{U(ce,Te,"d",0,M(.53+Te*.125),_e,ve,!1,0,3.7,.8,G)}),ue.forEach((ce,Te)=>{let Se=B>oa.pago.t&&R.pago===Te,je=(Te%2?.5:-.5)*2.16*C,yt=M(Te<2?.41:.71);U(ce,Te,"p",je,yt,l.es,l.e,Se,1,Xe,N,J),Se&&l.fs<.999&&(ce.visible=!0,ce.position.set(si(je,0,l.es)+l.fs*8,si(yt,M(.39),l.es),Math.sin(l.es*Math.PI)*3),ce.rotation.y=l.es*Math.PI*2+(l.es>.99?Math.sin(y*1.2)*.12:0),ce.scale.setScalar(C*si(1,1.12,l.es)))}),Ne.forEach((ce,Te)=>{let Se=l.pil[Te];ce.visible=Se>.001&&l.fs<.999,ce.visible&&(ce.scale.setScalar(C*si(.4,1,Se)),ce.position.set(-l.fs*8,M(.605+Te*.1)-(1-Se)*1.4,1),ce.material.opacity=yo(Se*1.5,0,1))}),te.visible=l.g>.001&&l.gs<.999,te.visible){let ce=Math.max(l.papel,.001),Te=Ie.geometry.attributes.position;for(let Se=0;Se<Te.count;Se++)Te.setXYZ(Se,z[Se*3],(z[Se*3+1]+1.65)*ce,0);Te.needsUpdate=!0,Ie.tex.repeat.y=ce,Ie.tex.offset.y=1-ce,Ie.position.set(0,.22,.12),Ie.visible=l.papel>.01,te.position.set(l.gs*-8,M(.8)-(1-l.g)*5+(l.papel>0&&l.papel<1?Math.sin(y*60)*.012:0),0),te.scale.setScalar(C*1.12),te.rotation.set(-.04,Math.sin(y*.8)*.06+A*.15,0)}let Re=l.h>.001&&l.hs<.999,Qe=l.j>.001&&l.js<.999;if(Ae.visible=Re||Qe&&l.llega>.001,Ae.visible){let ce=Re?l.tapa:1;ze.forEach((Te,Se)=>{Te.rotation.x=(Se?1:-1)*-(1-ce)*2.1}),tt.visible=ce>.98,et.visible=Re&&ce<.9,et.position.set(0,.15+(1-l.mete)*3.4,0),et.scale.setScalar(R.cantidad===1?.95:.85),Re?(Ae.scale.setScalar(C*1.25),Ae.position.set(l.hs*8,M(.78)-(1-l.h)*5,0),Ae.rotation.set(.32,-.35+Math.sin(y*.9)*.06+A*.2+ce*.2,0)):(Ae.scale.setScalar(C*.62),Ae.position.set((.95+l.js*-9)*C,M(.8)+(1-l.llega)*4,1.6),Ae.rotation.set(.12,-.3,0))}if(cn.visible=l.i>.001&&l.is<.999,cn.visible&&(cn.scale.setScalar(C*.94),cn.position.set(0,M(.72),0),cn.rotation.set(.13,-.3+A*.12,0),ot(y,l.km*17,l.i,l.is,0,1)),lt.visible=Qe,Qe&&(ft.rotation.y=-l.abre*1.25,lt.scale.setScalar(C*.98*si(1.4,1,l.j)),lt.position.set(-l.js*9,M(.8),0),lt.rotation.set(.05,.22+(1-l.j)*.5+Math.sin(y*.7)*.03+A*.15,0)),B>42.95&&B<44&&!hn?(hn=!0,P(.6,M(.68),2.2,Mn[R.sabor].p,26,1.1)):(B<42||B>45)&&(hn=!1),Q.visible=he.visible=Ee.visible=l.k>.001,Q.visible){let ce=l.k;Q.scale.setScalar(C*.98),Q.position.set(0,M(.5)-(1-ce)*8,0),Q.rotation.set(0,(1-ce)*-1.4+Math.sin(y*.8)*.05+A*.2,0),he.scale.setScalar(C*.62),he.position.set(1.42*C,M(.5)+1.4*C-(1-ce)*8+Math.sin(y*1.7)*.05,1),he.rotation.z=-.14+Math.sin(y*1.3)*.04,Ee.position.set(0,M(.485),-1),Ee.scale.set(7,7,1),Ee.material.opacity=ce*.5}}let Un=[[.5,0],[3,1],[6.3,2],[7.25,3],[9.1,4],[10.2,5],[15.6,6],[18.1,7],[21.75,()=>R.destino===Fu?10:8],[23.1,()=>R.destino===Fu?11:9],[26.1,12],[26.95,13],[28.85,()=>R.pago===Mo?16:14],[30.2,()=>R.pago===Mo?17:15],[33.75,18],[35.1,19],[37.65,20],[38.55,21],[42.6,22],[45.4,23]].sort((B,ee)=>B[0]-ee[0]),On=B=>{let ee=Un.findLastIndex(([U])=>B>=U);if(ee<0)return"";let y=Un[ee][1],A=typeof y=="function"?y():y,F=y1[A][1],C=B-Un[ee][0];return C>F+.25?"":o3[A].findLast(([U])=>C>=U*F)[1]},Ai=(B,ee)=>y=>{let{x:A,y:F}=it(B[y]);return{x:A,y:F,colores:ee||[aa,Gn,ts]}},Ri=await Du(s,e,c,{duracion:v1,voz:"comprar-voz",frases:y1,guion:Un,eleccion:R,vestir:Kt,dibujar:ri,subtitulo:On,preguntas:{sabor:{...oa.sabor,g:H,auto:B=>(B>>2)%4,brota:B=>{let{x:ee,y}=it(pe[B].g);return{x:ee,y:y+1,colores:Mn[B].p}}},cantidad:{...oa.cantidad,g:q,auto:B=>((B>>2)+1)%3,brota:Ai(Ke)},destino:{...oa.destino,g:G,auto:B=>(B>>2)%3,brota:Ai(nt)},pago:{...oa.pago,g:J,auto:B=>(B>>2)%3,brota:Ai(ue)}}});return Ri}return I1(l3);})();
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
