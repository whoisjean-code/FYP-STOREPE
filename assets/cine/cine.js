var FypCine=(()=>{var Hh=Object.defineProperty;var R1=Object.getOwnPropertyDescriptor;var C1=Object.getOwnPropertyNames;var P1=Object.prototype.hasOwnProperty;var I1=(s,e)=>{for(var t in e)Hh(s,t,{get:e[t],enumerable:!0})},L1=(s,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of C1(e))!P1.call(s,i)&&i!==t&&Hh(s,i,{get:()=>e[i],enumerable:!(n=R1(e,i))||n.enumerable});return s};var D1=s=>L1(Hh({},"__esModule",{value:!0}),s);var d3={};I1(d3,{CANTIDADES:()=>ca,DESTINOS:()=>ua,DURACION:()=>ra,PAGOS:()=>Vl,PASOS_COMPRA:()=>b1,SABORES:()=>yn,montar:()=>m1,montarCompra:()=>E1,montarRed:()=>v1});var vm=0,wd=1,ym=2;var hl=1,Mm=2,Ja=3,xr=0,ui=1,xi=2,Hr=0,Ka=1,$i=2,Ad=3,Rd=4,Sm=5;var Gr=100,bm=101,Em=102,Tm=103,wm=104,Am=200,Rm=201,Cm=202,Pm=203,Cd=204,Pd=205,Im=206,Lm=207,Dm=208,Nm=209,Fm=210,Um=211,Om=212,Bm=213,zm=214,Cc=0,Pc=1,Ic=2,La=3,Lc=4,Dc=5,Nc=6,Fc=7,Id=0,km=1,Hm=2,As=0,Ld=1,Dd=2,Nd=3,Vr=4,Fd=5,Ud=6,Od=7;var Bd=300,Js=301,vr=302,dl=303,fl=304,Uc=1e3,gs=1001,Oc=1002,mn=1003,du=1004;var zd=1005;var $n=1006,Gm=1007;var Wr=1008;var vi=1009,kd=1010,Hd=1011,ja=1012,fu=1013,ls=1014,hi=1015,cs=1016,pu=1017,mu=1018,Xr=1020,Gd=35902,Vd=35899,Wd=1021,Xd=1022,us=1023,xs=1026,Rs=1027,gu=1028,_u=1029,yr=1030,xu=1031;var vu=1033,pl=33776,ml=33777,gl=33778,_l=33779,yu=35840,Mu=35841,Su=35842,bu=35843,Eu=36196,Tu=37492,wu=37496,Au=37488,Ru=37489,xl=37490,Cu=37491,Pu=37808,Iu=37809,Lu=37810,Du=37811,Nu=37812,Fu=37813,Uu=37814,Ou=37815,Bu=37816,zu=37817,ku=37818,Hu=37819,Gu=37820,Vu=37821,Wu=36492,Xu=36494,qu=36495,Yu=36283,$u=36284,vl=36285,Zu=36286;var Bo=2300,Bc=2301,Ac=2302,md=2303,gd=2400,_d=2401,xd=2402;var Vm=3200;var Ju=0,Wm=1,Ks="",un="srgb",zo="srgb-linear",ko="linear",Zt="srgb";var Rc=7680;var Xm=519,qm=512,Ym=513,$m=514,qd=515,Zm=516,Jm=517,Yd=518,$d=519,Zd=35044;var Jd="300 es",Vi=2e3,Da=2001;function N1(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var F1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(F1.Float16Array=Float16Array);function U1(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ho(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Km(){let s=Ho("canvas");return s.style.display="block",s}var Pp={},Na=null;function Go(...s){let e="THREE."+s.shift();Na?Na("log",e,...s):console.log(e,...s)}function jm(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function xt(...s){s=jm(s);let e="THREE."+s.shift();if(Na)Na("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function vt(...s){s=jm(s);let e="THREE."+s.shift();if(Na)Na("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function _s(...s){let e=s.join(" ");e in Pp||(Pp[e]=!0,xt(...s))}function Qm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var e0={[Cc]:Cc,[Ic]:Nc,[Lc]:Lc,[La]:Dc,[Pc]:Pc,[Nc]:Ic,[Fc]:Fc,[Dc]:La},vs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ip=1234567,No=Math.PI/180,Fa=180/Math.PI;function js(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jn[s&255]+jn[s>>8&255]+jn[s>>16&255]+jn[s>>24&255]+"-"+jn[e&255]+jn[e>>8&255]+"-"+jn[e>>16&15|64]+jn[e>>24&255]+"-"+jn[t&63|128]+jn[t>>8&255]+"-"+jn[t>>16&255]+jn[t>>24&255]+jn[n&255]+jn[n>>8&255]+jn[n>>16&255]+jn[n>>24&255]).toLowerCase()}function Ct(s,e,t){return Math.max(e,Math.min(t,s))}function Kd(s,e){return(s%e+e)%e}function O1(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function B1(s,e,t){return s!==e?(t-s)/(e-s):0}function Fo(s,e,t){return(1-t)*s+t*e}function z1(s,e,t,n){return Fo(s,e,1-Math.exp(-t*n))}function k1(s,e=1){return e-Math.abs(Kd(s,e*2)-e)}function H1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function G1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function V1(s,e){return s+Math.floor(Math.random()*(e-s+1))}function W1(s,e){return s+Math.random()*(e-s)}function X1(s){return s*(.5-Math.random())}function q1(s){s!==void 0&&(Ip=s);let e=Ip+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Y1(s){return s*No}function $1(s){return s*Fa}function Z1(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function J1(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function yl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function K1(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*u,l*d,l*h,o*c);break;case"YZY":s.set(l*h,o*u,l*d,o*c);break;case"ZXZ":s.set(l*d,l*h,o*u,o*c);break;case"XZX":s.set(o*u,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*u,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*u,o*c);break;default:xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ku(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jd(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Ku(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Qd(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Ku(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var hs={DEG2RAD:No,RAD2DEG:Fa,generateUUID:js,clamp:Ct,euclideanModulo:Kd,mapLinear:O1,inverseLerp:B1,lerp:Fo,damp:z1,pingpong:k1,smoothstep:H1,smootherstep:G1,randInt:V1,randFloat:W1,randFloatSpread:X1,seededRandom:q1,degToRad:Y1,radToDeg:$1,isPowerOfTwo:Z1,ceilPowerOfTwo:J1,floorPowerOfTwo:yl,setQuaternionFromProperEuler:K1,normalize:Qd,denormalize:jd},af=class af{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};af.prototype.isVector2=!0;var Re=af,ys=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=r[a+0],f=r[a+1],g=r[a+2],m=r[a+3];if(d!==m||l!==h||c!==f||u!==g){let p=l*h+c*f+u*g+d*m;p<0&&(h=-h,f=-f,g=-g,m=-m,p=-p);let x=1-o;if(p<.9995){let v=Math.acos(p),b=Math.sin(v);x=Math.sin(x*v)/b,o=Math.sin(o*v)/b,l=l*x+h*o,c=c*x+f*o,u=u*x+g*o,d=d*x+m*o}else{l=l*x+h*o,c=c*x+f*o,u=u*x+g*o,d=d*x+m*o;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-o*f,e[t+2]=c*g+u*f+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),d=o(r/2),h=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},of=class of{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=i+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gh.copy(this).projectOnVector(e),this.sub(Gh)}reflect(e){return this.sub(Gh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};of.prototype.isVector3=!0;var k=of,Gh=new k,Lp=new ys,lf=class lf{constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],m=i[0],p=i[3],x=i[6],v=i[1],b=i[4],M=i[7],T=i[2],E=i[5],_=i[8];return r[0]=a*m+o*v+l*T,r[3]=a*p+o*b+l*E,r[6]=a*x+o*M+l*_,r[1]=c*m+u*v+d*T,r[4]=c*p+u*b+d*E,r[7]=c*x+u*M+d*_,r[2]=h*m+f*v+g*T,r[5]=h*p+f*b+g*E,r[8]=h*x+f*M+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,g=t*d+n*h+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/g;return e[0]=d*m,e[1]=(i*c-u*n)*m,e[2]=(o*n-i*a)*m,e[3]=h*m,e[4]=(u*t-i*l)*m,e[5]=(i*r-o*t)*m,e[6]=f*m,e[7]=(n*l-c*t)*m,e[8]=(a*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return _s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vh.makeScale(e,t)),this}rotate(e){return _s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vh.makeRotation(-e)),this}translate(e,t){return _s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};lf.prototype.isMatrix3=!0;var St=lf,Vh=new St,Dp=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Np=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function j1(){let s={enabled:!0,workingColorSpace:zo,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Zt&&(i.r=qs(i.r),i.g=qs(i.g),i.b=qs(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Zt&&(i.r=Ia(i.r),i.g=Ia(i.g),i.b=Ia(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ks?ko:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[zo]:{primaries:e,whitePoint:n,transfer:ko,toXYZ:Dp,fromXYZ:Np,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:n,transfer:Zt,toXYZ:Dp,fromXYZ:Np,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),s}var Ut=j1();function qs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ia(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var fa,zc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fa===void 0&&(fa=Ho("canvas")),fa.width=e.width,fa.height=e.height;let i=fa.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=fa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ho("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=qs(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qs(t[n]/255)*255):t[n]=qs(t[n]);return{data:t,width:e.width,height:e.height}}else return xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Q1=0,Ua=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=js(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Wh(i[a].image)):r.push(Wh(i[a]))}else r=Wh(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?zc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(xt("Texture: Unable to serialize Texture."),{})}var e_=0,Xh=new k,Dn=class s extends vs{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=gs,i=gs,r=$n,a=Wr,o=us,l=vi,c=s.DEFAULT_ANISOTROPY,u=Ks){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=js(),this.name="",this.source=new Ua(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xh).x}get height(){return this.source.getSize(Xh).y}get depth(){return this.source.getSize(Xh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){xt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){xt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Uc:e.x=e.x-Math.floor(e.x);break;case gs:e.x=e.x<0?0:1;break;case Oc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Uc:e.y=e.y-Math.floor(e.y);break;case gs:e.y=e.y<0?0:1;break;case Oc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Bd;Dn.DEFAULT_ANISOTROPY=1;var cf=class cf{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],m=l[2],p=l[6],x=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-m)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+m)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(f+1)/2,T=(x+1)/2,E=(u+h)/4,_=(d+m)/4,S=(g+p)/4;return b>M&&b>T?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=E/n,r=_/n):M>T?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=E/i,r=S/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=_/r,i=S/r),this.set(n,i,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(d-m)*(d-m)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-m)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};cf.prototype.isVector4=!0;var tn=cf,kc=class extends vs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tn(0,0,e,t),this.scissorTest=!1,this.viewport=new tn(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Dn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ua(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class extends kc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Vo=class extends Dn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=mn,this.minFilter=mn,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hc=class extends Dn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=mn,this.minFilter=mn,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var hu=class hu{constructor(e,t,n,i,r,a,o,l,c,u,d,h,f,g,m,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,u,d,h,f,g,m,p)}set(e,t,n,i,r,a,o,l,c,u,d,h,f,g,m,p){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=u,x[10]=d,x[14]=h,x[3]=f,x[7]=g,x[11]=m,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hu().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/pa.setFromMatrixColumn(e,0).length(),r=1/pa.setFromMatrixColumn(e,1).length(),a=1/pa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,g=o*u,m=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-m*c,t[9]=-o*l,t[2]=m-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,g=c*u,m=c*d;t[0]=h+m*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=m+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,g=c*u,m=c*d;t[0]=h-m*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=m-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,g=o*u,m=o*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+m,t[1]=l*d,t[5]=m*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,g=o*l,m=o*c;t[0]=l*u,t[4]=m-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-m*d}else if(e.order==="XZY"){let h=a*l,f=a*c,g=o*l,m=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+m,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=m*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(t_,e,n_)}lookAt(e,t,n){let i=this.elements;return Ri.subVectors(e,t),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),ar.crossVectors(n,Ri),ar.lengthSq()===0&&(Math.abs(n.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),ar.crossVectors(n,Ri)),ar.normalize(),ql.crossVectors(Ri,ar),i[0]=ar.x,i[4]=ql.x,i[8]=Ri.x,i[1]=ar.y,i[5]=ql.y,i[9]=Ri.y,i[2]=ar.z,i[6]=ql.z,i[10]=Ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],m=n[6],p=n[10],x=n[14],v=n[3],b=n[7],M=n[11],T=n[15],E=i[0],_=i[4],S=i[8],C=i[12],I=i[1],R=i[5],U=i[9],L=i[13],P=i[2],H=i[6],X=i[10],G=i[14],j=i[3],J=i[7],ee=i[11],ve=i[15];return r[0]=a*E+o*I+l*P+c*j,r[4]=a*_+o*R+l*H+c*J,r[8]=a*S+o*U+l*X+c*ee,r[12]=a*C+o*L+l*G+c*ve,r[1]=u*E+d*I+h*P+f*j,r[5]=u*_+d*R+h*H+f*J,r[9]=u*S+d*U+h*X+f*ee,r[13]=u*C+d*L+h*G+f*ve,r[2]=g*E+m*I+p*P+x*j,r[6]=g*_+m*R+p*H+x*J,r[10]=g*S+m*U+p*X+x*ee,r[14]=g*C+m*L+p*G+x*ve,r[3]=v*E+b*I+M*P+T*j,r[7]=v*_+b*R+M*H+T*J,r[11]=v*S+b*U+M*X+T*ee,r[15]=v*C+b*L+M*G+T*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],m=e[7],p=e[11],x=e[15],v=l*f-c*h,b=o*f-c*d,M=o*h-l*d,T=a*f-c*u,E=a*h-l*u,_=a*d-o*u;return t*(m*v-p*b+x*M)-n*(g*v-p*T+x*E)+i*(g*b-m*T+x*_)-r*(g*M-m*E+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],m=e[13],p=e[14],x=e[15],v=t*o-n*a,b=t*l-i*a,M=t*c-r*a,T=n*l-i*o,E=n*c-r*o,_=i*c-r*l,S=u*m-d*g,C=u*p-h*g,I=u*x-f*g,R=d*p-h*m,U=d*x-f*m,L=h*x-f*p,P=v*L-b*U+M*R+T*I-E*C+_*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/P;return e[0]=(o*L-l*U+c*R)*H,e[1]=(i*U-n*L-r*R)*H,e[2]=(m*_-p*E+x*T)*H,e[3]=(h*E-d*_-f*T)*H,e[4]=(l*I-a*L-c*C)*H,e[5]=(t*L-i*I+r*C)*H,e[6]=(p*M-g*_-x*b)*H,e[7]=(u*_-h*M+f*b)*H,e[8]=(a*U-o*I+c*S)*H,e[9]=(n*I-t*U-r*S)*H,e[10]=(g*E-m*M+x*v)*H,e[11]=(d*M-u*E-f*v)*H,e[12]=(o*C-a*R-l*S)*H,e[13]=(t*R-n*C+i*S)*H,e[14]=(m*b-g*T-p*v)*H,e[15]=(u*T-d*b+h*v)*H,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,g=r*d,m=a*u,p=a*d,x=o*d,v=l*c,b=l*u,M=l*d,T=n.x,E=n.y,_=n.z;return i[0]=(1-(m+x))*T,i[1]=(f+M)*T,i[2]=(g-b)*T,i[3]=0,i[4]=(f-M)*E,i[5]=(1-(h+x))*E,i[6]=(p+v)*E,i[7]=0,i[8]=(g+b)*_,i[9]=(p-v)*_,i[10]=(1-(h+m))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=pa.set(i[0],i[1],i[2]).length(),o=pa.set(i[4],i[5],i[6]).length(),l=pa.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ns.copy(this);let c=1/a,u=1/o,d=1/l;return ns.elements[0]*=c,ns.elements[1]*=c,ns.elements[2]*=c,ns.elements[4]*=u,ns.elements[5]*=u,ns.elements[6]*=u,ns.elements[8]*=d,ns.elements[9]*=d,ns.elements[10]*=d,t.setFromRotationMatrix(ns),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=Vi,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i),g,m;if(l)g=r/(a-r),m=a*r/(a-r);else if(o===Vi)g=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Da)g=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Vi,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-i),h=-(t+e)/(t-e),f=-(n+i)/(n-i),g,m;if(l)g=1/(a-r),m=a/(a-r);else if(o===Vi)g=-2/(a-r),m=-(a+r)/(a-r);else if(o===Da)g=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};hu.prototype.isMatrix4=!0;var Wt=hu,pa=new k,ns=new Wt,t_=new k(0,0,0),n_=new k(1,1,1),ar=new k,ql=new k,Ri=new k,Fp=new Wt,Up=new ys,Ys=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Up.setFromEuler(this),this.setFromQuaternion(Up,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ys.DEFAULT_ORDER="XYZ";var Wo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},i_=0,Op=new k,ma=new ys,Hs=new Wt,Yl=new k,bo=new k,s_=new k,r_=new ys,Bp=new k(1,0,0),zp=new k(0,1,0),kp=new k(0,0,1),Hp={type:"added"},a_={type:"removed"},ga={type:"childadded",child:null},qh={type:"childremoved",child:null},Yh=!0,$h=!0,Nn=class s extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new k,t=new Ys,n=new ys,i=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Wt},normalMatrix:{value:new St}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=Yh,this.matrixWorldAutoUpdate=$h,this.matrixWorldNeedsUpdate=!1,this.layers=new Wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ma.setFromAxisAngle(e,t),this.quaternion.multiply(ma),this}rotateOnWorldAxis(e,t){return ma.setFromAxisAngle(e,t),this.quaternion.premultiply(ma),this}rotateX(e){return this.rotateOnAxis(Bp,e)}rotateY(e){return this.rotateOnAxis(zp,e)}rotateZ(e){return this.rotateOnAxis(kp,e)}translateOnAxis(e,t){return Op.copy(e).applyQuaternion(this.quaternion),this.position.add(Op.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bp,e)}translateY(e){return this.translateOnAxis(zp,e)}translateZ(e){return this.translateOnAxis(kp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yl.copy(e):Yl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hs.lookAt(bo,Yl,this.up):Hs.lookAt(Yl,bo,this.up),this.quaternion.setFromRotationMatrix(Hs),i&&(Hs.extractRotation(i.matrixWorld),ma.setFromRotationMatrix(Hs),this.quaternion.premultiply(ma.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(vt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hp),ga.child=e,this.dispatchEvent(ga),ga.child=null):vt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(a_),qh.child=e,this.dispatchEvent(qh),qh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hp),ga.child=e,this.dispatchEvent(ga),ga.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,e,s_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,r_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _s('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_s('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _s('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$h}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_s('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$h=e}};Nn.DEFAULT_UP=new k(0,1,0);var Ht=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},o_={type:"move"},Oa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let m of e.hand.values()){let p=t.getJointPose(m,n),x=this._getHandJoint(c,m);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(o_)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},t0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function Zh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var bt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ut.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ut.workingColorSpace){if(e=Kd(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Zh(a,r,e+1/3),this.g=Zh(a,r,e),this.b=Zh(a,r,e-1/3)}return Ut.colorSpaceToWorking(this,i),this}setStyle(e,t=un){function n(r){r!==void 0&&parseFloat(r)<1&&xt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:xt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);xt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let n=t0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):xt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}copyLinearToSRGB(e){return this.r=Ia(e.r),this.g=Ia(e.g),this.b=Ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return Ut.workingToColorSpace(Qn.copy(this),e),Math.round(Ct(Qn.r*255,0,255))*65536+Math.round(Ct(Qn.g*255,0,255))*256+Math.round(Ct(Qn.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.workingToColorSpace(Qn.copy(this),t);let n=Qn.r,i=Qn.g,r=Qn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ut.workingColorSpace){return Ut.workingToColorSpace(Qn.copy(this),t),e.r=Qn.r,e.g=Qn.g,e.b=Qn.b,e}getStyle(e=un){Ut.workingToColorSpace(Qn.copy(this),e);let t=Qn.r,n=Qn.g,i=Qn.b;return e!==un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(is),this.setHSL(is.h+e,is.s+t,is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(is),e.getHSL(Pr),is.s===0&&(is.h=Pr.h),Pr.s===0&&(Pr.h=is.h);let n=Fo(is.h,Pr.h,t),i=Fo(is.s,Pr.s,t),r=Fo(is.l,Pr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qn=new bt;bt.NAMES=t0;var ur=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ys,this.environmentIntensity=1,this.environmentRotation=new Ys,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ss=new k,Gs=new k,Jh=new k,Vs=new k,_a=new k,xa=new k,Gp=new k,Kh=new k,jh=new k,Qh=new k,ed=new tn,td=new tn,nd=new tn,Ba=class s{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ss.subVectors(e,t),i.cross(ss);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ss.subVectors(i,t),Gs.subVectors(n,t),Jh.subVectors(e,t);let a=ss.dot(ss),o=ss.dot(Gs),l=ss.dot(Jh),c=Gs.dot(Gs),u=Gs.dot(Jh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Vs)===null?!1:Vs.x>=0&&Vs.y>=0&&Vs.x+Vs.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Vs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vs.x),l.addScaledVector(a,Vs.y),l.addScaledVector(o,Vs.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return ed.setScalar(0),td.setScalar(0),nd.setScalar(0),ed.fromBufferAttribute(e,t),td.fromBufferAttribute(e,n),nd.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(ed,r.x),a.addScaledVector(td,r.y),a.addScaledVector(nd,r.z),a}static isFrontFacing(e,t,n,i){return ss.subVectors(n,t),Gs.subVectors(e,t),ss.cross(Gs).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ss.subVectors(this.c,this.b),Gs.subVectors(this.a,this.b),ss.cross(Gs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;_a.subVectors(i,n),xa.subVectors(r,n),Kh.subVectors(e,n);let l=_a.dot(Kh),c=xa.dot(Kh);if(l<=0&&c<=0)return t.copy(n);jh.subVectors(e,i);let u=_a.dot(jh),d=xa.dot(jh);if(u>=0&&d<=u)return t.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(_a,a);Qh.subVectors(e,r);let f=_a.dot(Qh),g=xa.dot(Qh);if(g>=0&&f<=g)return t.copy(r);let m=f*c-l*g;if(m<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(xa,o);let p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return Gp.subVectors(r,i),o=(d-u)/(d-u+(f-g)),t.copy(i).addScaledVector(Gp,o);let x=1/(p+m+h);return a=m*x,o=h*x,t.copy(n).addScaledVector(_a,a).addScaledVector(xa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ms=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,rs):rs.fromBufferAttribute(r,a),rs.applyMatrix4(e.matrixWorld),this.expandByPoint(rs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$l.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$l.copy(n.boundingBox)),$l.applyMatrix4(e.matrixWorld),this.union($l)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,rs),rs.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Eo),Zl.subVectors(this.max,Eo),va.subVectors(e.a,Eo),ya.subVectors(e.b,Eo),Ma.subVectors(e.c,Eo),!id(l_,va,ya,Ma,Zl)))return!1;or.subVectors(ya,va),lr.subVectors(Ma,ya),Ir.subVectors(va,Ma);let t=[0,-or.z,or.y,0,-lr.z,lr.y,0,-Ir.z,Ir.y,or.z,0,-or.x,lr.z,0,-lr.x,Ir.z,0,-Ir.x,-or.y,or.x,0,-lr.y,lr.x,0,-Ir.y,Ir.x,0];return id(t,va,ya,Ma,Zl)?(Jl.crossVectors(or,lr),t=[Jl.x,Jl.y,Jl.z],id(t,va,ya,Ma,Zl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ws[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ws[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ws[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ws[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ws[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ws[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ws[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ws[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ws),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ws=[new k,new k,new k,new k,new k,new k,new k,new k],rs=new k,$l=new Ms,va=new k,ya=new k,Ma=new k,or=new k,lr=new k,Ir=new k,Eo=new k,Zl=new k,Jl=new k,Lr=new k,l_=[1,0,0,0,1,0,0,0,1];function id(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Lr.fromArray(s,r);let o=i.x*Math.abs(Lr.x)+i.y*Math.abs(Lr.y)+i.z*Math.abs(Lr.z),l=e.dot(Lr),c=t.dot(Lr),u=n.dot(Lr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ln=new k,Kl=new Re,c_=0,Gn=class extends vs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:c_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zd,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=e!==void 0?Ku(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Kl.fromBufferAttribute(this,t),Kl.applyMatrix3(e),this.setXY(t,Kl.x,Kl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix3(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qd(e,this.array)}};var za=class extends Gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ka=class extends Gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pt=class extends Gn{constructor(e,t,n){super(new Float32Array(e),t,n)}},u_=new Ms,To=new k,sd=new k,Ss=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):u_.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);let t=To.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(To,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(sd)),this.expandByPoint(To.copy(e.center).sub(sd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},h_=0,Gi=new Wt,rd=new Nn,Sa=new k,Ci=new Ms,wo=new Ms,ps=new k,jl=new k,Ql=new k,nn=class s extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(N1(e)?ka:za)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new St().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gi.makeRotationFromQuaternion(e),this.applyMatrix4(Gi),this}rotateX(e){return Gi.makeRotationX(e),this.applyMatrix4(Gi),this}rotateY(e){return Gi.makeRotationY(e),this.applyMatrix4(Gi),this}rotateZ(e){return Gi.makeRotationZ(e),this.applyMatrix4(Gi),this}translate(e,t,n){return Gi.makeTranslation(e,t,n),this.applyMatrix4(Gi),this}scale(e,t,n){return Gi.makeScale(e,t,n),this.applyMatrix4(Gi),this}lookAt(e){return rd.lookAt(e),rd.updateMatrix(),this.applyMatrix4(rd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sa).negate(),this.translate(Sa.x,Sa.y,Sa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Ci.setFromBufferAttribute(r),this.morphTargetsRelative?(jl.addVectors(this.boundingBox.min,Ci.min),Ql.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(jl),this.boundingBox.expandByPoint(Ql)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Ci.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];wo.setFromBufferAttribute(o),this.morphTargetsRelative?(jl.addVectors(Ci.min,wo.min),Ql.addVectors(Ci.max,wo.max),Ci.expandByPoint(jl),Ci.expandByPoint(Ql)):(Ci.expandByPoint(wo.min),Ci.expandByPoint(wo.max))}Ci.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)ps.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(ps));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ps.fromBufferAttribute(o,c),l&&(Sa.fromBufferAttribute(e,c),ps.add(Sa)),i=Math.max(i,n.distanceToSquared(ps))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new k,l[C]=new k;let u=new k,d=new k,h=new k,f=new Re,g=new Re,m=new Re,p=new k,x=new k;function v(C,I,R){c[C]=c[I]=c[R]=1,u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,I),h.fromBufferAttribute(n,R),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,I),m.fromBufferAttribute(r,R),d.sub(u),h.sub(u),g.sub(f),m.sub(f);let U=1/(g.x*m.y-m.x*g.y);isFinite(U)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(h,-g.y).multiplyScalar(U),x.copy(h).multiplyScalar(g.x).addScaledVector(d,-m.x).multiplyScalar(U),o[C].add(p),o[I].add(p),o[R].add(p),l[C].add(x),l[I].add(x),l[R].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,I=b.length;C<I;++C){let R=b[C],U=R.start,L=R.count;for(let P=U,H=Math.min(e.count,U+L);P<H;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new k,T=new k,E=new k,_=new k;function S(C){E.fromBufferAttribute(i,C),_.copy(E);let I=o[C];M.copy(I),M.sub(E.multiplyScalar(E.dot(I))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),T.crossVectors(_,I);let U=T.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,U)}for(let C=0,I=n.count;C<I;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new k,r=new k,a=new k,o=new k,l=new k,c=new k,u=new k,d=new k;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),m=e.getX(h+1),p=e.getX(h+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,p),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ps.fromBufferAttribute(e,t),ps.normalize(),e.setXYZ(t,ps.x,ps.y,ps.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let m=0,p=l.length;m<p;m++){o.isInterleavedBufferAttribute?f=l[m]*o.data.stride+o.offset:f=l[m]*u;for(let x=0;x<u;x++)h[g++]=c[f++]}return new Gn(h,u,d)}if(this.index===null)return xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zd,this.updateRanges=[],this.version=0,this.uuid=js()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Vp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Vp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Vp(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=js()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var li=new k,Ha=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Ku(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)li.fromBufferAttribute(this,t),li.applyMatrix4(e),this.setXYZ(t,li.x,li.y,li.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.applyNormalMatrix(e),this.setXYZ(t,li.x,li.y,li.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.transformDirection(e),this.setXYZ(t,li.x,li.y,li.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Go("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Gn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Go("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qd(e,this.data.array)}},ad=new k,d_=new k,f_=new St,gi=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ad.subVectors(n,t).cross(d_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(ad),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||f_.getNormalMatrix(e),i=this.coplanarPoint(ad).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},p_=0,os=class extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=js(),this.name="",this.type="Material",this.blending=Ka,this.side=xr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cd,this.blendDst=Pd,this.blendEquation=Gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=La,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rc,this.stencilZFail=Rc,this.stencilZPass=Rc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){xt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){xt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new gi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wi=class extends os{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ba,Ao=new k,Ea=new k,Ta=new k,wa=new Re,Ro=new Re,n0=new Wt,ec=new k,Co=new k,tc=new k,Wp=new Re,od=new Re,Xp=new Re,Xi=class extends Nn{constructor(e=new Wi){if(super(),this.isSprite=!0,this.type="Sprite",ba===void 0){ba=new nn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xo(t,5);ba.setIndex([0,1,2,0,2,3]),ba.setAttribute("position",new Ha(n,3,0,!1)),ba.setAttribute("uv",new Ha(n,2,3,!1))}this.geometry=ba,this.material=e,this.center=new Re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&vt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ea.setFromMatrixScale(this.matrixWorld),n0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ta.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ea.multiplyScalar(-Ta.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;nc(ec.set(-.5,-.5,0),Ta,a,Ea,i,r),nc(Co.set(.5,-.5,0),Ta,a,Ea,i,r),nc(tc.set(.5,.5,0),Ta,a,Ea,i,r),Wp.set(0,0),od.set(1,0),Xp.set(1,1);let o=e.ray.intersectTriangle(ec,Co,tc,!1,Ao);if(o===null&&(nc(Co.set(-.5,.5,0),Ta,a,Ea,i,r),od.set(0,1),o=e.ray.intersectTriangle(ec,tc,Co,!1,Ao),o===null))return;let l=e.ray.origin.distanceTo(Ao);l<e.near||l>e.far||t.push({distance:l,point:Ao.clone(),uv:Ba.getInterpolation(Ao,ec,Co,tc,Wp,od,Xp,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function nc(s,e,t,n,i,r){wa.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Ro.x=r*wa.x-i*wa.y,Ro.y=i*wa.x+r*wa.y):Ro.copy(wa),s.copy(e),s.x+=Ro.x,s.y+=Ro.y,s.applyMatrix4(n0)}var Xs=new k,ld=new k,ic=new k,sc=new k,Ga=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xs.copy(this.origin).addScaledVector(this.direction,t),Xs.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ld.copy(e).add(t).multiplyScalar(.5),ic.copy(t).sub(e).normalize(),sc.copy(this.origin).sub(ld);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ic),o=sc.dot(this.direction),l=-sc.dot(ic),c=sc.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let m=1/u;d*=m,h*=m,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ld).addScaledVector(ic,h),f}intersectSphere(e,t){if(e.radius<0)return null;Xs.subVectors(e.center,this.origin);let n=Xs.dot(this.direction),i=Xs.dot(Xs)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Xs)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,m=t.y-a.y,p=t.z-a.z,x=n.x-a.x,v=n.y-a.y,b=n.z-a.z,M=Math.abs(l),T=Math.abs(c),E=Math.abs(u),_,S,C,I,R,U,L,P,H,X,G,j;if(M>=T&&M>=E?(C=l,U=d,H=g,j=x,l>=0?(_=c,S=u,I=h,R=f,L=m,P=p,X=v,G=b):(_=u,S=c,I=f,R=h,L=p,P=m,X=b,G=v)):T>=E?(C=c,U=h,H=m,j=v,c>=0?(_=u,S=l,I=f,R=d,L=p,P=g,X=b,G=x):(_=l,S=u,I=d,R=f,L=g,P=p,X=x,G=b)):(C=u,U=f,H=p,j=b,u>=0?(_=l,S=c,I=d,R=h,L=g,P=m,X=x,G=v):(_=c,S=l,I=h,R=d,L=m,P=g,X=v,G=x)),C===0)return null;let J=_/C,ee=S/C,ve=1/C,le=I-J*U,Ge=R-ee*U,W=L-J*H,me=P-ee*H,Me=X-J*j,ze=G-ee*j,fe=Me*me-ze*W,Ve=le*ze-Ge*Me,yt=W*Ge-me*le;if(i){if(fe<0||Ve<0||yt<0)return null}else if((fe<0||Ve<0||yt<0)&&(fe>0||Ve>0||yt>0))return null;let st=fe+Ve+yt;if(st===0)return null;let ge=ve*(fe*U+Ve*H+yt*j);return(st>0?ge<0:ge>0)?null:this.at(ge/st,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sn=class extends os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ys,this.combine=Id,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qp=new Wt,Dr=new Ga,rc=new Ss,Yp=new k,ac=new k,oc=new k,lc=new k,$p=new k,Zp=new k,Jp=new k,cc=new Re,uc=new Re,hc=new Re,cd=new tn,dc=new tn,Kp=new k,fc=new k,et=class extends Nn{constructor(e=new nn,t=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){dc.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(cd.fromBufferAttribute(a[c],t),o?dc.addScaledVector(cd,d):dc.addScaledVector(cd.sub(n),d))}n.add(dc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rc.copy(n.boundingSphere),rc.applyMatrix4(r),Dr.copy(e.ray).recast(e.near),!(rc.containsPoint(Dr.origin)===!1&&(Dr.intersectSphere(rc,Yp)===null||Dr.origin.distanceToSquared(Yp)>(e.far-e.near)**2))&&(qp.copy(r).invert(),Dr.copy(e.ray).applyMatrix4(qp),!(n.boundingBox!==null&&Dr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Dr)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,m=h.length;g<m;g++){let p=h[g],x=a[p.materialIndex],v=Math.max(p.start,f.start),b=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,T=b;M<T;M+=3){let E=o.getX(M),_=o.getX(M+1),S=o.getX(M+2);i=pc(this,x,e,n,c,u,d,E,_,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),m=Math.min(o.count,f.start+f.count);for(let p=g,x=m;p<x;p+=3){let v=o.getX(p),b=o.getX(p+1),M=o.getX(p+2);i=pc(this,a,e,n,c,u,d,v,b,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,m=h.length;g<m;g++){let p=h[g],x=a[p.materialIndex],v=Math.max(p.start,f.start),b=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,T=b;M<T;M+=3){let E=M,_=M+1,S=M+2;i=pc(this,x,e,n,c,u,d,E,_,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let p=g,x=m;p<x;p+=3){let v=p,b=p+1,M=p+2;i=pc(this,a,e,n,c,u,d,v,b,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function m_(s,e,t,n,i,r,a,o){let l;if(e.side===ui?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===xr,o),l===null)return null;fc.copy(o),fc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(fc);return c<t.near||c>t.far?null:{distance:c,point:fc.clone(),object:s}}function pc(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,ac),s.getVertexAttribute("position",l,oc),s.getVertexAttribute("position",c,lc);let u=m_(s,e,t,n,ac,oc,lc,Kp);if(u){let d=new k;Ba.getBarycoord(Kp,ac,oc,lc,d),i&&(s.getVertexAttribute("uv",o,cc),s.getVertexAttribute("uv",l,uc),s.getVertexAttribute("uv",c,hc),u.uv=new Re().addScaledVector(cc,d.x).addScaledVector(uc,d.y).addScaledVector(hc,d.z)),r&&(s.getVertexAttribute("uv1",o,cc),s.getVertexAttribute("uv1",l,uc),s.getVertexAttribute("uv1",c,hc),u.uv1=new Re().addScaledVector(cc,d.x).addScaledVector(uc,d.y).addScaledVector(hc,d.z)),a&&(s.getVertexAttribute("normal",o,$p),s.getVertexAttribute("normal",l,Zp),s.getVertexAttribute("normal",c,Jp),u.normal=new k().addScaledVector($p,d.x).addScaledVector(Zp,d.y).addScaledVector(Jp,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new k,materialIndex:0};Ba.getNormal(ac,oc,lc,h.normal),u.face=h,u.barycoord=d}return u}var qo=class extends Dn{constructor(e=null,t=1,n=1,i,r,a,o,l,c=mn,u=mn,d,h){super(null,a,o,l,c,u,i,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bs=class extends Gn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Aa=new Wt,jp=new Wt,mc=[],Qp=new Ms,g_=new Wt,Po=new et,Io=new Ss,hr=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,g_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ms),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Aa),Qp.copy(e.boundingBox).applyMatrix4(Aa),this.boundingBox.union(Qp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ss),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Aa),Io.copy(e.boundingSphere).applyMatrix4(Aa),this.boundingSphere.union(Io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Po.geometry=this.geometry,Po.material=this.material,Po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Io.copy(this.boundingSphere),Io.applyMatrix4(n),e.ray.intersectsSphere(Io)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Aa),jp.multiplyMatrices(n,Aa),Po.matrixWorld=jp,Po.raycast(e,mc);for(let a=0,o=mc.length;a<o;a++){let l=mc[a];l.instanceId=r,l.object=this,t.push(l)}mc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new qo(new Float32Array(i*this.count),i,this.count,gu,hi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Nr=new Ss,__=new Re(.5,.5),gc=new k,dr=class{constructor(e=new gi,t=new gi,n=new gi,i=new gi,r=new gi,a=new gi){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vi,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],m=r[9],p=r[10],x=r[11],v=r[12],b=r[13],M=r[14],T=r[15];if(i[0].setComponents(c-a,f-u,x-g,T-v).normalize(),i[1].setComponents(c+a,f+u,x+g,T+v).normalize(),i[2].setComponents(c+o,f+d,x+m,T+b).normalize(),i[3].setComponents(c-o,f-d,x-m,T-b).normalize(),n)i[4].setComponents(l,h,p,M).normalize(),i[5].setComponents(c-l,f-h,x-p,T-M).normalize();else if(i[4].setComponents(c-l,f-h,x-p,T-M).normalize(),t===Vi)i[5].setComponents(c+l,f+h,x+p,T+M).normalize();else if(t===Da)i[5].setComponents(l,h,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(e){Nr.center.set(0,0,0);let t=__.distanceTo(e.center);return Nr.radius=.7071067811865476+t,Nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(gc.x=i.normal.x>0?e.max.x:e.min.x,gc.y=i.normal.y>0?e.max.y:e.min.y,gc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(gc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},em=new Wt,Gc=class s{constructor(){this.coordinateSystem=Vi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];em.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new dr),n[i].setFromProjectionMatrix(em,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new dr),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Va=class extends os{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vc=new k,Wc=new k,tm=new Wt,Lo=new Ga,_c=new Ss,ud=new k,nm=new k,Yo=class extends Nn{constructor(e=new nn,t=new Va){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Vc.fromBufferAttribute(t,i-1),Wc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Vc.distanceTo(Wc);e.setAttribute("lineDistance",new Pt(n,1))}else xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_c.copy(n.boundingSphere),_c.applyMatrix4(i),_c.radius+=r,e.ray.intersectsSphere(_c)===!1)return;tm.copy(i).invert(),Lo.copy(e.ray).applyMatrix4(tm);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let m=f,p=g-1;m<p;m+=c){let x=u.getX(m),v=u.getX(m+1),b=xc(this,e,Lo,l,x,v,m);b&&t.push(b)}if(this.isLineLoop){let m=u.getX(g-1),p=u.getX(f),x=xc(this,e,Lo,l,m,p,g-1);x&&t.push(x)}}else{let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let m=f,p=g-1;m<p;m+=c){let x=xc(this,e,Lo,l,m,m+1,m);x&&t.push(x)}if(this.isLineLoop){let m=xc(this,e,Lo,l,g-1,f,g-1);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xc(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Vc.fromBufferAttribute(o,i),Wc.fromBufferAttribute(o,r),t.distanceSqToSegment(Vc,Wc,ud,nm)>n)return;ud.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ud);if(!(c<e.near||c>e.far))return{distance:c,point:nm.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var fr=class extends os{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},im=new Wt,vd=new Ga,vc=new Ss,yc=new k,Fr=class extends Nn{constructor(e=new nn,t=new fr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vc.copy(n.boundingSphere),vc.applyMatrix4(i),vc.radius+=r,e.ray.intersectsSphere(vc)===!1)return;im.copy(i).invert(),vd.copy(e.ray).applyMatrix4(im);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,m=f;g<m;g++){let p=c.getX(g);yc.fromBufferAttribute(d,p),sm(yc,p,l,i,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,m=f;g<m;g++)yc.fromBufferAttribute(d,g),sm(yc,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function sm(s,e,t,n,i,r,a){let o=vd.distanceSqToPoint(s);if(o<t){let l=new k;vd.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var $o=class extends Dn{constructor(e,t,n,i,r=$n,a=$n,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function d(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var Zo=class extends Dn{constructor(e=[],t=Js,n,i,r,a,o,l,c,u){super(e,t,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qi=class extends Dn{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $s=class extends Dn{constructor(e,t,n=ls,i,r,a,o=mn,l=mn,c,u=xs,d=1){if(u!==xs&&u!==Rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ua(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Jo=class extends $s{constructor(e,t=ls,n=Js,i,r,a=mn,o=mn,l,c=xs){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ko=class extends Dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ii=class s extends nn{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(d,2));function g(m,p,x,v,b,M,T,E,_,S,C){let I=M/_,R=T/S,U=M/2,L=T/2,P=E/2,H=_+1,X=S+1,G=0,j=0,J=new k;for(let ee=0;ee<X;ee++){let ve=ee*R-L;for(let le=0;le<H;le++){let Ge=le*I-U;J[m]=Ge*v,J[p]=ve*b,J[x]=P,c.push(J.x,J.y,J.z),J[m]=0,J[p]=0,J[x]=E>0?1:-1,u.push(J.x,J.y,J.z),d.push(le/_),d.push(1-ee/S),G+=1}}for(let ee=0;ee<S;ee++)for(let ve=0;ve<_;ve++){let le=h+ve+H*ee,Ge=h+ve+H*(ee+1),W=h+(ve+1)+H*(ee+1),me=h+(ve+1)+H*ee;l.push(le,Ge,me),l.push(Ge,W,me),j+=6}o.addGroup(f,j,C),f+=j,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var jo=class s extends nn{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new k,u=new Re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Pt(a,3)),this.setAttribute("normal",new Pt(o,3)),this.setAttribute("uv",new Pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ci=class s extends nn{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,m=[],p=n/2,x=0;v(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Pt(d,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(f,2));function v(){let M=new k,T=new k,E=0,_=(t-e)/n;for(let S=0;S<=r;S++){let C=[],I=S/r,R=I*(t-e)+e;for(let U=0;U<=i;U++){let L=U/i,P=L*l+o,H=Math.sin(P),X=Math.cos(P);T.x=R*H,T.y=-I*n+p,T.z=R*X,d.push(T.x,T.y,T.z),M.set(H,_,X).normalize(),h.push(M.x,M.y,M.z),f.push(L,1-I),C.push(g++)}m.push(C)}for(let S=0;S<i;S++)for(let C=0;C<r;C++){let I=m[C][S],R=m[C+1][S],U=m[C+1][S+1],L=m[C][S+1];(e>0||C!==0)&&(u.push(I,R,L),E+=3),(t>0||C!==r-1)&&(u.push(R,U,L),E+=3)}c.addGroup(x,E,0),x+=E}function b(M){let T=g,E=new Re,_=new k,S=0,C=M===!0?e:t,I=M===!0?1:-1;for(let U=1;U<=i;U++)d.push(0,p*I,0),h.push(0,I,0),f.push(.5,.5),g++;let R=g;for(let U=0;U<=i;U++){let P=U/i*l+o,H=Math.cos(P),X=Math.sin(P);_.x=C*X,_.y=p*I,_.z=C*H,d.push(_.x,_.y,_.z),h.push(0,I,0),E.x=H*.5+.5,E.y=X*.5*I+.5,f.push(E.x,E.y),g++}for(let U=0;U<i;U++){let L=T+U,P=R+U;M===!0?u.push(P,P+1,L):u.push(P+1,P,L),S+=3}c.addGroup(x,S,M===!0?1:2),x+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){xt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let u=n[i],h=n[i+1]-u,f=(a-u)/h;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new Re:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,i=[],r=[],a=[],o=new k,l=new Wt;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ct(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Ct(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Wa=class extends Li{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Re){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xc=class extends Wa{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ef(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,i(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var rm=new k,am=new k,hd=new ef,dd=new ef,fd=new ef,Es=class extends Li{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new k){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%r]:(am.subVectors(i[0],i[1]).add(i[0]),c=am);let d=i[o%r],h=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(rm.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=rm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(u),f);m<1e-4&&(m=1),g<1e-4&&(g=m),p<1e-4&&(p=m),hd.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,m,p),dd.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,m,p),fd.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,m,p)}else this.curveType==="catmullrom"&&(hd.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),dd.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),fd.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(hd.calc(l),dd.calc(l),fd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new k().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function om(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function x_(s,e){let t=1-s;return t*t*e}function v_(s,e){return 2*(1-s)*s*e}function y_(s,e){return s*s*e}function Uo(s,e,t,n){return x_(s,e)+v_(s,t)+y_(s,n)}function M_(s,e){let t=1-s;return t*t*t*e}function S_(s,e){let t=1-s;return 3*t*t*s*e}function b_(s,e){return 3*(1-s)*s*s*e}function E_(s,e){return s*s*s*e}function Oo(s,e,t,n,i){return M_(s,e)+S_(s,t)+b_(s,n)+E_(s,i)}var Qo=class extends Li{constructor(e=new Re,t=new Re,n=new Re,i=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Re){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Oo(e,i.x,r.x,a.x,o.x),Oo(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qc=class extends Li{constructor(e=new k,t=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new k){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Oo(e,i.x,r.x,a.x,o.x),Oo(e,i.y,r.y,a.y,o.y),Oo(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},el=class extends Li{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pr=class extends Li{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tl=class extends Li{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Uo(e,i.x,r.x,a.x),Uo(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zs=class extends Li{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Uo(e,i.x,r.x,a.x),Uo(e,i.y,r.y,a.y),Uo(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nl=class extends Li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(om(o,l.x,c.x,u.x,d.x),om(o,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Re().fromArray(i))}return this}},Yc=Object.freeze({__proto__:null,ArcCurve:Xc,CatmullRomCurve3:Es,CubicBezierCurve:Qo,CubicBezierCurve3:qc,EllipseCurve:Wa,LineCurve:el,LineCurve3:pr,QuadraticBezierCurve:tl,QuadraticBezierCurve3:Zs,SplineCurve:nl}),Ur=class extends Li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Yc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Or=class extends Ur{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new el(this.currentPoint.clone(),new Re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new tl(this.currentPoint.clone(),new Re(e,t),new Re(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new Qo(this.currentPoint.clone(),new Re(e,t),new Re(n,i),new Re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new nl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new Wa(e,t,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ts=class extends Or{constructor(e){super(e),this.uuid=js(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Or().fromJSON(i))}return this}};function T_(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=i0(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=P_(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let u=o,d=l;for(let h=t;h<i;h+=t){let f=s[h],g=s[h+1];f<o&&(o=f),g<l&&(l=g),f>u&&(u=f),g>d&&(d=g)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return il(r,a,t,o,l,c,0),a}function i0(s,e,t,n,i){let r;if(i===H_(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=lm(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=lm(a/n|0,s[a],s[a+1],r);return r&&Xa(r,r.next)&&(rl(r),r=r.next),r}function Br(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Xa(t,t.next)||pn(t.prev,t,t.next)===0)){if(rl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function il(s,e,t,n,i,r,a){if(!s)return;!a&&r&&F_(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?A_(s,n,i,r):w_(s)){e.push(l.i,s.i,c.i),rl(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=R_(Br(s),e),il(s,e,t,n,i,r,2)):a===2&&C_(s,e,t,n,i,r):il(Br(s),e,t,n,i,r,1);break}}}function w_(s){let e=s.prev,t=s,n=s.next;if(pn(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(i,r,a),d=Math.min(o,l,c),h=Math.max(i,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&Do(i,o,r,l,a,c,g.x,g.y)&&pn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function A_(s,e,t,n){let i=s.prev,r=s,a=s.next;if(pn(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,u=i.y,d=r.y,h=a.y,f=Math.min(o,l,c),g=Math.min(u,d,h),m=Math.max(o,l,c),p=Math.max(u,d,h),x=yd(f,g,e,t,n),v=yd(m,p,e,t,n),b=s.prevZ,M=s.nextZ;for(;b&&b.z>=x&&M&&M.z<=v;){if(b.x>=f&&b.x<=m&&b.y>=g&&b.y<=p&&b!==i&&b!==a&&Do(o,u,l,d,c,h,b.x,b.y)&&pn(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=f&&M.x<=m&&M.y>=g&&M.y<=p&&M!==i&&M!==a&&Do(o,u,l,d,c,h,M.x,M.y)&&pn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=x;){if(b.x>=f&&b.x<=m&&b.y>=g&&b.y<=p&&b!==i&&b!==a&&Do(o,u,l,d,c,h,b.x,b.y)&&pn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=m&&M.y>=g&&M.y<=p&&M!==i&&M!==a&&Do(o,u,l,d,c,h,M.x,M.y)&&pn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function R_(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Xa(n,i)&&r0(n,t,t.next,i)&&sl(n,i)&&sl(i,n)&&(e.push(n.i,t.i,i.i),rl(t),rl(t.next),t=s=i),t=t.next}while(t!==s);return Br(t)}function C_(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&B_(a,o)){let l=a0(a,o);a=Br(a,a.next),l=Br(l,l.next),il(a,e,t,n,i,r,0),il(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function P_(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=i0(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(O_(c))}i.sort(I_);for(let r=0;r<i.length;r++)t=L_(i[r],t);return t}function I_(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function L_(s,e){let t=D_(s,e);if(!t)return e;let n=a0(t,s);return Br(n,n.next),Br(t,t.next)}function D_(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(Xa(s,t))return t;do{if(Xa(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&s0(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let d=Math.abs(i-t.y)/(n-t.x);sl(t,s)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&N_(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function N_(s,e){return pn(s.prev,s,e.prev)<0&&pn(e.next,s,s.next)<0}function F_(s,e,t,n){let i=s;do i.z===0&&(i.z=yd(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,U_(i)}function U_(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function yd(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function O_(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function s0(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Do(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&s0(s,e,t,n,i,r,a,o)}function B_(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!z_(s,e)&&(sl(s,e)&&sl(e,s)&&k_(s,e)&&(pn(s.prev,s,e.prev)||pn(s,e.prev,e))||Xa(s,e)&&pn(s.prev,s,s.next)>0&&pn(e.prev,e,e.next)>0)}function pn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Xa(s,e){return s.x===e.x&&s.y===e.y}function r0(s,e,t,n){let i=Sc(pn(s,e,t)),r=Sc(pn(s,e,n)),a=Sc(pn(t,n,s)),o=Sc(pn(t,n,e));return!!(i!==r&&a!==o||i===0&&Mc(s,t,e)||r===0&&Mc(s,n,e)||a===0&&Mc(t,s,n)||o===0&&Mc(t,e,n))}function Mc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Sc(s){return s>0?1:s<0?-1:0}function z_(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&r0(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function sl(s,e){return pn(s.prev,s,s.next)<0?pn(s,e,s.next)>=0&&pn(s,s.prev,e)>=0:pn(s,e,s.prev)<0||pn(s,s.next,e)<0}function k_(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function a0(s,e){let t=Md(s.i,s.x,s.y),n=Md(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function lm(s,e,t,n){let i=Md(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function rl(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Md(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function H_(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Sd=class{static triangulate(e,t,n=2){return T_(e,t,n)}},as=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];cm(e),um(n,e);let a=e.length;t.forEach(cm);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,um(n,t[l]);let o=Sd.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function cm(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function um(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var qa=class s extends nn{constructor(e=new Ts([new Re(.5,.5),new Re(-.5,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Pt(i,3)),this.setAttribute("uv",new Pt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:G_,b,M=!1,T,E,_,S;if(x){b=x.getSpacedPoints(u),M=!0,h=!1;let q=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(u,q),E=new k,_=new k,S=new k}h||(p=0,f=0,g=0,m=0);let C=o.extractPoints(c),I=C.shape,R=C.holes;!as.isClockWise(I)&&(I=I.reverse());for(let q=0,ae=R.length;q<ae;q++){let ie=R[q];as.isClockWise(ie)&&(R[q]=ie.reverse())}function L(q){let ie=10000000000000001e-36,Ie=q[0];for(let Se=1;Se<=q.length;Se++){let We=Se%q.length,Ye=q[We],tt=Ye.x-Ie.x,pt=Ye.y-Ie.y,_t=tt*tt+pt*pt,V=Math.max(Math.abs(Ye.x),Math.abs(Ye.y),Math.abs(Ie.x),Math.abs(Ie.y)),Lt=ie*V*V;if(_t<=Lt){q.splice(We,1),Se--;continue}Ie=Ye}}L(I),R.forEach(L);let P=R.length,H=I;for(let q=0;q<P;q++){let ae=R[q];I=I.concat(ae)}function X(q,ae,ie){return ae||vt("ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(ae,ie)}let G=I.length;function j(q,ae,ie){let Ie,Se,We,Ye=q.x-ae.x,tt=q.y-ae.y,pt=ie.x-q.x,_t=ie.y-q.y,V=Ye*Ye+tt*tt,Lt=Ye*_t-tt*pt;if(Math.abs(Lt)>Number.EPSILON){let Mt=Math.sqrt(V),Et=Math.sqrt(pt*pt+_t*_t),Te=ae.x-tt/Mt,Xt=ae.y+Ye/Mt,ct=ie.x-_t/Et,je=ie.y+pt/Et,N=((ct-Te)*_t-(je-Xt)*pt)/(Ye*_t-tt*pt);Ie=Te+Ye*N-q.x,Se=Xt+tt*N-q.y;let w=Ie*Ie+Se*Se;if(w<=2)return new Re(Ie,Se);We=Math.sqrt(w/2)}else{let Mt=!1;Ye>Number.EPSILON?pt>Number.EPSILON&&(Mt=!0):Ye<-Number.EPSILON?pt<-Number.EPSILON&&(Mt=!0):Math.sign(tt)===Math.sign(_t)&&(Mt=!0),Mt?(Ie=-tt,Se=Ye,We=Math.sqrt(V)):(Ie=Ye,Se=tt,We=Math.sqrt(V/2))}return new Re(Ie/We,Se/We)}let J=[];for(let q=0,ae=H.length,ie=ae-1,Ie=q+1;q<ae;q++,ie++,Ie++)ie===ae&&(ie=0),Ie===ae&&(Ie=0),J[q]=j(H[q],H[ie],H[Ie]);let ee=[],ve,le=J.concat();for(let q=0,ae=P;q<ae;q++){let ie=R[q];ve=[];for(let Ie=0,Se=ie.length,We=Se-1,Ye=Ie+1;Ie<Se;Ie++,We++,Ye++)We===Se&&(We=0),Ye===Se&&(Ye=0),ve[Ie]=j(ie[Ie],ie[We],ie[Ye]);ee.push(ve),le=le.concat(ve)}let Ge;if(p===0)Ge=as.triangulateShape(H,R);else{let q=[],ae=[];for(let ie=0;ie<p;ie++){let Ie=ie/p,Se=f*Math.cos(Ie*Math.PI/2),We=g*Math.sin(Ie*Math.PI/2)+m;for(let Ye=0,tt=H.length;Ye<tt;Ye++){let pt=X(H[Ye],J[Ye],We);Ve(pt.x,pt.y,-Se),Ie===0&&q.push(pt)}for(let Ye=0,tt=P;Ye<tt;Ye++){let pt=R[Ye];ve=ee[Ye];let _t=[];for(let V=0,Lt=pt.length;V<Lt;V++){let Mt=X(pt[V],ve[V],We);Ve(Mt.x,Mt.y,-Se),Ie===0&&_t.push(Mt)}Ie===0&&ae.push(_t)}}Ge=as.triangulateShape(q,ae)}let W=Ge.length,me=g+m;for(let q=0;q<G;q++){let ae=h?X(I[q],le[q],me):I[q];M?(_.copy(T.normals[0]).multiplyScalar(ae.x),E.copy(T.binormals[0]).multiplyScalar(ae.y),S.copy(b[0]).add(_).add(E),Ve(S.x,S.y,S.z)):Ve(ae.x,ae.y,0)}for(let q=1;q<=u;q++)for(let ae=0;ae<G;ae++){let ie=h?X(I[ae],le[ae],me):I[ae];M?(_.copy(T.normals[q]).multiplyScalar(ie.x),E.copy(T.binormals[q]).multiplyScalar(ie.y),S.copy(b[q]).add(_).add(E),Ve(S.x,S.y,S.z)):Ve(ie.x,ie.y,d/u*q)}for(let q=p-1;q>=0;q--){let ae=q/p,ie=f*Math.cos(ae*Math.PI/2),Ie=g*Math.sin(ae*Math.PI/2)+m;for(let Se=0,We=H.length;Se<We;Se++){let Ye=X(H[Se],J[Se],Ie);Ve(Ye.x,Ye.y,d+ie)}for(let Se=0,We=R.length;Se<We;Se++){let Ye=R[Se];ve=ee[Se];for(let tt=0,pt=Ye.length;tt<pt;tt++){let _t=X(Ye[tt],ve[tt],Ie);M?Ve(_t.x,_t.y+b[u-1].y,b[u-1].x+ie):Ve(_t.x,_t.y,d+ie)}}}Me(),ze();function Me(){let q=i.length/3;if(h){let ae=0,ie=G*ae;for(let Ie=0;Ie<W;Ie++){let Se=Ge[Ie];yt(Se[2]+ie,Se[1]+ie,Se[0]+ie)}ae=u+p*2,ie=G*ae;for(let Ie=0;Ie<W;Ie++){let Se=Ge[Ie];yt(Se[0]+ie,Se[1]+ie,Se[2]+ie)}}else{for(let ae=0;ae<W;ae++){let ie=Ge[ae];yt(ie[2],ie[1],ie[0])}for(let ae=0;ae<W;ae++){let ie=Ge[ae];yt(ie[0]+G*u,ie[1]+G*u,ie[2]+G*u)}}n.addGroup(q,i.length/3-q,0)}function ze(){let q=i.length/3,ae=0;fe(H,ae),ae+=H.length;for(let ie=0,Ie=R.length;ie<Ie;ie++){let Se=R[ie];fe(Se,ae),ae+=Se.length}n.addGroup(q,i.length/3-q,1)}function fe(q,ae){let ie=q.length;for(;--ie>=0;){let Ie=ie,Se=ie-1;Se<0&&(Se=q.length-1);for(let We=0,Ye=u+p*2;We<Ye;We++){let tt=G*We,pt=G*(We+1),_t=ae+Ie+tt,V=ae+Se+tt,Lt=ae+Se+pt,Mt=ae+Ie+pt;st(_t,V,Lt,Mt)}}}function Ve(q,ae,ie){l.push(q),l.push(ae),l.push(ie)}function yt(q,ae,ie){ge(q),ge(ae),ge(ie);let Ie=i.length/3,Se=v.generateTopUV(n,i,Ie-3,Ie-2,Ie-1);Q(Se[0]),Q(Se[1]),Q(Se[2])}function st(q,ae,ie,Ie){ge(q),ge(ae),ge(Ie),ge(ae),ge(ie),ge(Ie);let Se=i.length/3,We=v.generateSideWallUV(n,i,Se-6,Se-3,Se-2,Se-1);Q(We[0]),Q(We[1]),Q(We[3]),Q(We[1]),Q(We[2]),Q(We[3])}function ge(q){i.push(l[q*3+0]),i.push(l[q*3+1]),i.push(l[q*3+2])}function Q(q){r.push(q.x),r.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return V_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Yc[i.type]().fromJSON(i)),new s(n,e.options)}},G_={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new Re(r,a),new Re(o,l),new Re(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[i*3],f=e[i*3+1],g=e[i*3+2],m=e[r*3],p=e[r*3+1],x=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Re(a,1-l),new Re(c,1-d),new Re(h,1-g),new Re(m,1-x)]:[new Re(o,1-l),new Re(u,1-d),new Re(f,1-g),new Re(p,1-x)]}};function V_(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var al=class s extends nn{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ct(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,d=new k,h=new Re,f=new k,g=new k,m=new k,p=0,x=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,f.x=x*1,f.y=-p,f.z=x*0,m.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:p=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,f.x=x*1,f.y=-p,f.z=x*0,g.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),l.push(f.x,f.y,f.z),m.copy(g)}for(let v=0;v<=t;v++){let b=n+v*u*i,M=Math.sin(b),T=Math.cos(b);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*M,d.y=e[E].y,d.z=e[E].x*T,a.push(d.x,d.y,d.z),h.x=v/t,h.y=E/(e.length-1),o.push(h.x,h.y);let _=l[3*E+0]*M,S=l[3*E+1],C=l[3*E+0]*T;c.push(_,S,C)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let M=b+v*e.length,T=M,E=M+e.length,_=M+e.length+1,S=M+1;r.push(T,E,S),r.push(_,S,E)}this.setIndex(r),this.setAttribute("position",new Pt(a,3)),this.setAttribute("uv",new Pt(o,2)),this.setAttribute("normal",new Pt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var an=class s extends nn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,d=e/o,h=t/l,f=[],g=[],m=[],p=[];for(let x=0;x<u;x++){let v=x*h-a;for(let b=0;b<c;b++){let M=b*d-r;g.push(M,-v,0),m.push(0,0,1),p.push(b/o),p.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let b=v+c*x,M=v+c*(x+1),T=v+1+c*(x+1),E=v+1+c*x;f.push(b,M,E),f.push(M,T,E)}this.setIndex(f),this.setAttribute("position",new Pt(g,3)),this.setAttribute("normal",new Pt(m,3)),this.setAttribute("uv",new Pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Ya=class s extends nn{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],u=[],d=e,h=(t-e)/i,f=new k,g=new Re;for(let m=0;m<=i;m++){for(let p=0;p<=n;p++){let x=r+p/n*a;f.x=d*Math.cos(x),f.y=d*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let m=0;m<i;m++){let p=m*(n+1);for(let x=0;x<n;x++){let v=x+p,b=v,M=v+n+1,T=v+n+2,E=v+1;o.push(b,M,E),o.push(M,T,E)}}this.setIndex(o),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(c,3)),this.setAttribute("uv",new Pt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},zr=class s extends nn{constructor(e=new Ts([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Pt(i,3)),this.setAttribute("normal",new Pt(r,3)),this.setAttribute("uv",new Pt(a,2));function c(u){let d=i.length/3,h=u.extractPoints(t),f=h.shape,g=h.holes;as.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,x=g.length;p<x;p++){let v=g[p];as.isClockWise(v)===!0&&(g[p]=v.reverse())}let m=as.triangulateShape(f,g);for(let p=0,x=g.length;p<x;p++){let v=g[p];f=f.concat(v)}for(let p=0,x=f.length;p<x;p++){let v=f[p];i.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,x=m.length;p<x;p++){let v=m[p],b=v[0]+d,M=v[1]+d,T=v[2]+d;n.push(b,M,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return W_(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function W_(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var _i=class s extends nn{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new k,h=new k,f=[],g=[],m=[],p=[];for(let x=0;x<=n;x++){let v=[],b=x/n,M=a+b*o,T=e*Math.cos(M),E=Math.sqrt(e*e-T*T),_=0;x===0&&a===0?_=.5/t:x===n&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let C=S/t,I=i+C*r;d.x=-E*Math.cos(I),d.y=T,d.z=E*Math.sin(I),g.push(d.x,d.y,d.z),h.copy(d).normalize(),m.push(h.x,h.y,h.z),p.push(C+_,1-b),v.push(c++)}u.push(v)}for(let x=0;x<n;x++)for(let v=0;v<t;v++){let b=u[x][v+1],M=u[x][v],T=u[x+1][v],E=u[x+1][v+1];(x!==0||a>0)&&f.push(b,M,E),(x!==n-1||l<Math.PI)&&f.push(M,T,E)}this.setIndex(f),this.setAttribute("position",new Pt(g,3)),this.setAttribute("normal",new Pt(m,3)),this.setAttribute("uv",new Pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $a=class s extends nn{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],d=[],h=new k,f=new k,g=new k;for(let m=0;m<=n;m++){let p=a+m/n*o;for(let x=0;x<=i;x++){let v=x/i*r;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(x/i),d.push(m/n)}}for(let m=1;m<=n;m++)for(let p=1;p<=i;p++){let x=(i+1)*m+p-1,v=(i+1)*(m-1)+p-1,b=(i+1)*(m-1)+p,M=(i+1)*m+p;l.push(x,v,M),l.push(v,b,M)}this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ws=class s extends nn{constructor(e=new Zs(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,l=new k,c=new Re,u=new k,d=[],h=[],f=[],g=[];m(),this.setIndex(g),this.setAttribute("position",new Pt(d,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(f,2));function m(){for(let b=0;b<t;b++)p(b);p(r===!1?t:0),v(),x()}function p(b){u=e.getPointAt(b/t,u);let M=a.normals[b],T=a.binormals[b];for(let E=0;E<=i;E++){let _=E/i*Math.PI*2,S=Math.sin(_),C=-Math.cos(_);l.x=C*M.x+S*T.x,l.y=C*M.y+S*T.y,l.z=C*M.z+S*T.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,d.push(o.x,o.y,o.z)}}function x(){for(let b=1;b<=t;b++)for(let M=1;M<=i;M++){let T=(i+1)*(b-1)+(M-1),E=(i+1)*b+(M-1),_=(i+1)*b+M,S=(i+1)*(b-1)+M;g.push(T,E,S),g.push(E,_,S)}}function v(){for(let b=0;b<=t;b++)for(let M=0;M<=i;M++)c.x=b/t,c.y=M/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Yc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function qr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(hm(i))i.isRenderTargetTexture?(xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(hm(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function ei(s){let e={};for(let t=0;t<s.length;t++){let n=qr(s[t]);for(let i in n)e[i]=n[i]}return e}function hm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function X_(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function tf(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}var o0={clone:qr,merge:ei},q_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Di=class extends os{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q_,this.fragmentShader=Y_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qr(e.uniforms),this.uniformsGroups=X_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new bt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Re().fromArray(i.value);break;case"v3":this.uniforms[n].value=new k().fromArray(i.value);break;case"v4":this.uniforms[n].value=new tn().fromArray(i.value);break;case"m3":this.uniforms[n].value=new St().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Wt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},$c=class extends Di{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yi=class extends os{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ju,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ys,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Zc=class extends os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jc=class extends os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ra(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function bc(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var mr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kc=class extends mr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gd,endingEnd:gd}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case _d:r=e,o=2*t-n;break;case xd:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _d:a=e,l=2*n-t;break;case xd:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),m=g*g,p=m*g,x=-h*p+2*h*m-h*g,v=(1+h)*p+(-1.5-2*h)*m+(-.5+h)*g+1,b=(-1-f)*p+(1.5+f)*m+.5*g,M=f*p-f*m;for(let T=0;T!==o;++T)r[T]=x*a[u+T]+v*a[c+T]+b*a[l+T]+M*a[d+T];return r}},jc=class extends mr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(i-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Qc=class extends mr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},eu=class extends mr{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(n-t)/(i-t),m=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*m+a[l+p]*g;return r}let h=o*2,f=e-1;for(let g=0;g!==o;++g){let m=a[c+g],p=a[l+g],x=f*h+g*2,v=d[x],b=d[x+1],M=e*h+g*2,T=u[M],E=u[M+1],_=Z_(n,t,v,T,i);r[g]=l0(_,m,b,E,p)}return r}};function l0(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function $_(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Z_(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=l0(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=$_(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ni=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ra(t,this.TimeBufferType),this.values=Ra(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ra(e.times,Array),values:Ra(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),bc(e.settings)&&(n.settings={inTangents:Ra(e.settings.inTangents,Array),outTangents:Ra(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new eu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Bo:t=this.InterpolantFactoryMethodDiscrete;break;case Bc:t=this.InterpolantFactoryMethodLinear;break;case Ac:t=this.InterpolantFactoryMethodSmooth;break;case md:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return xt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bo;case this.InterpolantFactoryMethodLinear:return Bc;case this.InterpolantFactoryMethodSmooth:return Ac;case this.InterpolantFactoryMethodBezier:return md}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;bc(this.settings)&&(dm(this.settings.inTangents,e),dm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;bc(this.settings)&&(fm(this.settings.inTangents,e),fm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(vt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(vt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){vt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){vt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&U1(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){vt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ac,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(i)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let m=t[d+g];if(m!==t[h+g]||m!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,bc(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function dm(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function fm(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Ni.prototype.ValueTypeName="";Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=Bc;var gr=class extends Ni{constructor(e,t,n){super(e,t,n)}};gr.prototype.ValueTypeName="bool";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=Bo;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var tu=class extends Ni{constructor(e,t,n,i){super(e,t,n,i)}};tu.prototype.ValueTypeName="color";var nu=class extends Ni{constructor(e,t,n,i){super(e,t,n,i)}};nu.prototype.ValueTypeName="number";var iu=class extends mr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let u=c+o;c!==u;c+=4)ys.slerpFlat(r,0,a,c-o,a,c,l);return r}},ol=class extends Ni{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new iu(this.times,this.values,this.getValueSize(),e)}};ol.prototype.ValueTypeName="quaternion";ol.prototype.InterpolantFactoryMethodSmooth=void 0;var _r=class extends Ni{constructor(e,t,n){super(e,t,n)}};_r.prototype.ValueTypeName="string";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=Bo;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;var su=class extends Ni{constructor(e,t,n,i){super(e,t,n,i)}};su.prototype.ValueTypeName="vector";var ru=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},c0=new ru,au=class{constructor(e){this.manager=e!==void 0?e:c0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};au.DEFAULT_MATERIAL_NAME="__DEFAULT";var ou=class extends Nn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var pd=new Wt,pm=new k,mm=new k,lu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;pm.setFromMatrixPosition(e.matrixWorld),t.position.copy(pm),mm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){pd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(pd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Da||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(pd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ec=new k,Tc=new ys,ms=new k,ll=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ec,Tc,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,Tc,ms.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ec,Tc,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,Tc,ms.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},cr=new k,gm=new Re,_m=new Re,Yn=class extends ll{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(No*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fa*2*Math.atan(Math.tan(No*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cr.x,cr.y).multiplyScalar(-e/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cr.x,cr.y).multiplyScalar(-e/cr.z)}getViewSize(e,t){return this.getViewBounds(e,gm,_m),t.subVectors(_m,gm)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(No*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var cl=class extends ll{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bd=class extends lu{constructor(){super(new cl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kr=class extends ou{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new bd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ca=-90,Pa=1,Za=class extends Nn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Yn(Ca,Pa,e,t);i.layers=this.layers,this.add(i);let r=new Yn(Ca,Pa,e,t);r.layers=this.layers,this.add(r);let a=new Yn(Ca,Pa,e,t);a.layers=this.layers,this.add(a);let o=new Yn(Ca,Pa,e,t);o.layers=this.layers,this.add(o);let l=new Yn(Ca,Pa,e,t);l.layers=this.layers,this.add(l);let c=new Yn(Ca,Pa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Vi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Da)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},cu=class extends Yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var nf="\\[\\]\\.:\\/",J_=new RegExp("["+nf+"]","g"),sf="[^"+nf+"]",K_="[^"+nf.replace("\\.","")+"]",j_=/((?:WC+[\/:])*)/.source.replace("WC",sf),Q_=/(WCOD+)?/.source.replace("WCOD",K_),ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sf),tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sf),nx=new RegExp("^"+j_+Q_+ex+tx+"$"),ix=["material","materials","bones","map"],wc=["__proto__","constructor","prototype"],Ed=class{constructor(e,t,n){let i=n||cn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},cn=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(J_,"")}static parseTrackName(e){let t=nx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);ix.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(wc.includes(n)||wc.includes(t.objectIndex)||wc.includes(i)||wc.includes(r)){vt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;vt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){vt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cn.Composite=Ed;cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};cn.prototype.GetterByBindingType=[cn.prototype._getValue_direct,cn.prototype._getValue_array,cn.prototype._getValue_arrayElement,cn.prototype._getValue_toArray];cn.prototype.SetterByBindingTypeAndVersioning=[[cn.prototype._setValue_direct,cn.prototype._setValue_direct_setNeedsUpdate,cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_array,cn.prototype._setValue_array_setNeedsUpdate,cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_arrayElement,cn.prototype._setValue_arrayElement_setNeedsUpdate,cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_fromArray,cn.prototype._setValue_fromArray_setNeedsUpdate,cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p3=new Float32Array(1);var uf=class uf{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};uf.prototype.isMatrix2=!0;var Td=uf,xm=new Re,uu=class{constructor(e=new Re(1/0,1/0),t=new Re(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xm.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xm).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var ul=class{constructor(){this.type="ShapePath",this.color=new bt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new Or,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,a){return this.currentPath.bezierCurveTo(e,t,n,i,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let u=!1,d=c.length;for(let h=0,f=d-1;h<d;f=h++){let g=c[h],m=c[f];g.y>l.y!=m.y>l.y&&l.x<(m.x-g.x)*(l.y-g.y)/(m.y-g.y)+g.x&&(u=!u)}return u}function t(l,c){let u=c.getCenter(new Re);if(e(u,l))return u;let d=u.y,h=[],f=l.length;for(let g=0;g<f;g++){let m=l[g],p=l[(g+1)%f];if(m.y>d!=p.y>d){let x=m.x+(d-m.y)*(p.x-m.x)/(p.y-m.y);h.push(x)}}return h.length>1&&(h.sort((g,m)=>g-m),u.x=(h[0]+h[1])/2),u}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(xt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let u=as.area(c);if(u===0)continue;let d=new uu;for(let h=0;h<c.length;h++)d.expandByPoint(c[h]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:t(c,d),absArea:Math.abs(u),winding:u<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],u=0;for(let d=l-1;d>=0;d--){let h=r[d];if(h.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,h.points)){c.container=h.exclude?h.container:h,u=h.winding,c.winding+=u;break}}i(c.winding)===i(u)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Ts;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let u=new Or;u.curves=l.subPath.curves,c.holes.push(u)}return a}};function rf(s,e,t,n){let i=sx(n);switch(t){case Wd:return s*e;case gu:return s*e/i.components*i.byteLength;case _u:return s*e/i.components*i.byteLength;case yr:return s*e*2/i.components*i.byteLength;case xu:return s*e*2/i.components*i.byteLength;case Xd:return s*e*3/i.components*i.byteLength;case us:return s*e*4/i.components*i.byteLength;case vu:return s*e*4/i.components*i.byteLength;case pl:case ml:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case gl:case _l:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Mu:case bu:return Math.max(s,16)*Math.max(e,8)/4;case yu:case Su:return Math.max(s,8)*Math.max(e,8)/2;case Eu:case Tu:case Au:case Ru:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case wu:case xl:case Cu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Pu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Iu:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Lu:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Du:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Nu:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Fu:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Uu:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ou:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Bu:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case zu:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ku:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Hu:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Gu:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Vu:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Wu:case Xu:case qu:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Yu:case $u:return Math.ceil(s/4)*Math.ceil(e/4)*8;case vl:case Zu:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sx(s){switch(s){case vi:case kd:return{byteLength:1,components:1};case ja:case Hd:case cs:return{byteLength:2,components:1};case pu:case mu:return{byteLength:2,components:4};case ls:case fu:case hi:return{byteLength:4,components:1};case Gd:case Vd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function I0(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function cx(s){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=s.HALF_FLOAT;else if(u instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=s.SHORT;else if(u instanceof Uint32Array)g=s.UNSIGNED_INT;else if(u instanceof Int32Array)g=s.INT;else if(u instanceof Int8Array)g=s.BYTE;else if(u instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(s.bindBuffer(u,l),h.length===0)s.bufferSubData(u,0,d);else{h.sort(i);let f=0;for(let g=1;g<h.length;g++){let m=h[f],p=h[g];p.start<=m.start+m.count+1?m.count=Math.max(m.count,p.start+p.count-m.start):(++f,h[f]=p)}h.length=f+1;for(let g=0,m=h.length;g<m;g++){let p=h[g];s.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var ux=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hx=`#ifdef USE_ALPHAHASH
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
#endif`,dx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,px=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gx=`#ifdef USE_AOMAP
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
#endif`,_x=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xx=`#ifdef USE_BATCHING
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
#endif`,vx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bx=`#ifdef USE_IRIDESCENCE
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
#endif`,Ex=`#ifdef USE_BUMPMAP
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
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dx=`#define PI 3.141592653589793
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
} // validated`,Nx=`vec3 transformedNormal = objectNormal;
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
#endif`,Fx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ox=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",kx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$x=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jx=`#ifdef USE_GRADIENTMAP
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
}`,Kx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ev=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tv=`#ifdef USE_ANISOTROPY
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
#endif`,nv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,av=`PhysicalMaterial material;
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
#endif`,ov=`uniform sampler2D dfgLUT;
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
}`,lv=`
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
#endif`,cv=`#if defined( RE_IndirectDiffuse )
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
#endif`,uv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_v=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vv=`#if defined( USE_POINTS_UV )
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
#endif`,yv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ev=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tv=`#ifdef USE_MORPHTARGETS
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
#endif`,wv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Av=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lv=`#ifdef USE_NORMALMAP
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
#endif`,Dv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ov=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$v=`float getShadowMask() {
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
}`,Zv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jv=`#ifdef USE_SKINNING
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
#endif`,Kv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jv=`#ifdef USE_SKINNING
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
#endif`,Qv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ey=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ty=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ny=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,iy=`#ifdef USE_TRANSMISSION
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
#endif`,sy=`#ifdef USE_TRANSMISSION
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
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ly=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uy=`uniform sampler2D t2D;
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
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dy=`uniform float backgroundBlurriness;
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
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,my=`#include <common>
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
}`,gy=`#if DEPTH_PACKING == 3200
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
}`,_y=`#define DISTANCE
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
}`,xy=`#define DISTANCE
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
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`uniform float scale;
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
}`,Sy=`uniform vec3 diffuse;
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
}`,by=`#include <common>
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
}`,Ey=`uniform vec3 diffuse;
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
}`,Ty=`#define LAMBERT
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
}`,wy=`#define LAMBERT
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
}`,Ay=`#define MATCAP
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
}`,Ry=`#define MATCAP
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
}`,Cy=`#define NORMAL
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
}`,Py=`#define NORMAL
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
}`,Iy=`#define PHONG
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
}`,Ly=`#define PHONG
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
}`,Dy=`#define STANDARD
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
}`,Ny=`#define STANDARD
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
}`,Fy=`#define TOON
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
}`,Uy=`#define TOON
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
}`,Oy=`uniform float size;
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
}`,By=`uniform vec3 diffuse;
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
}`,zy=`#include <common>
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
}`,ky=`uniform vec3 color;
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
}`,Hy=`uniform float rotation;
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
}`,Gy=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:ux,alphahash_pars_fragment:hx,alphamap_fragment:dx,alphamap_pars_fragment:fx,alphatest_fragment:px,alphatest_pars_fragment:mx,aomap_fragment:gx,aomap_pars_fragment:_x,batching_pars_vertex:xx,batching_vertex:vx,begin_vertex:yx,beginnormal_vertex:Mx,bsdfs:Sx,iridescence_fragment:bx,bumpmap_pars_fragment:Ex,clipping_planes_fragment:Tx,clipping_planes_pars_fragment:wx,clipping_planes_pars_vertex:Ax,clipping_planes_vertex:Rx,color_fragment:Cx,color_pars_fragment:Px,color_pars_vertex:Ix,color_vertex:Lx,common:Dx,defaultnormal_vertex:Nx,displacementmap_pars_vertex:Fx,displacementmap_vertex:Ux,emissivemap_fragment:Ox,emissivemap_pars_fragment:Bx,colorspace_fragment:zx,colorspace_pars_fragment:kx,envmap_fragment:Hx,envmap_common_pars_fragment:Gx,envmap_pars_fragment:Vx,envmap_pars_vertex:Wx,envmap_physical_pars_fragment:tv,envmap_vertex:Xx,fog_vertex:qx,fog_pars_vertex:Yx,fog_fragment:$x,fog_pars_fragment:Zx,gradientmap_pars_fragment:Jx,lightmap_pars_fragment:Kx,lights_lambert_fragment:jx,lights_lambert_pars_fragment:Qx,lights_pars_begin:ev,lights_toon_fragment:nv,lights_toon_pars_fragment:iv,lights_phong_fragment:sv,lights_phong_pars_fragment:rv,lights_physical_fragment:av,lights_physical_pars_fragment:ov,lights_fragment_begin:lv,lights_fragment_maps:cv,lights_fragment_end:uv,lightprobes_pars_fragment:hv,logdepthbuf_fragment:dv,logdepthbuf_pars_fragment:fv,logdepthbuf_pars_vertex:pv,logdepthbuf_vertex:mv,map_fragment:gv,map_pars_fragment:_v,map_particle_fragment:xv,map_particle_pars_fragment:vv,metalnessmap_fragment:yv,metalnessmap_pars_fragment:Mv,morphinstance_vertex:Sv,morphcolor_vertex:bv,morphnormal_vertex:Ev,morphtarget_pars_vertex:Tv,morphtarget_vertex:wv,normal_fragment_begin:Av,normal_fragment_maps:Rv,normal_pars_fragment:Cv,normal_pars_vertex:Pv,normal_vertex:Iv,normalmap_pars_fragment:Lv,clearcoat_normal_fragment_begin:Dv,clearcoat_normal_fragment_maps:Nv,clearcoat_pars_fragment:Fv,iridescence_pars_fragment:Uv,opaque_fragment:Ov,packing:Bv,premultiplied_alpha_fragment:zv,project_vertex:kv,dithering_fragment:Hv,dithering_pars_fragment:Gv,roughnessmap_fragment:Vv,roughnessmap_pars_fragment:Wv,shadowmap_pars_fragment:Xv,shadowmap_pars_vertex:qv,shadowmap_vertex:Yv,shadowmask_pars_fragment:$v,skinbase_vertex:Zv,skinning_pars_vertex:Jv,skinning_vertex:Kv,skinnormal_vertex:jv,specularmap_fragment:Qv,specularmap_pars_fragment:ey,tonemapping_fragment:ty,tonemapping_pars_fragment:ny,transmission_fragment:iy,transmission_pars_fragment:sy,uv_pars_fragment:ry,uv_pars_vertex:ay,uv_vertex:oy,worldpos_vertex:ly,background_vert:cy,background_frag:uy,backgroundCube_vert:hy,backgroundCube_frag:dy,cube_vert:fy,cube_frag:py,depth_vert:my,depth_frag:gy,distance_vert:_y,distance_frag:xy,equirect_vert:vy,equirect_frag:yy,linedashed_vert:My,linedashed_frag:Sy,meshbasic_vert:by,meshbasic_frag:Ey,meshlambert_vert:Ty,meshlambert_frag:wy,meshmatcap_vert:Ay,meshmatcap_frag:Ry,meshnormal_vert:Cy,meshnormal_frag:Py,meshphong_vert:Iy,meshphong_frag:Ly,meshphysical_vert:Dy,meshphysical_frag:Ny,meshtoon_vert:Fy,meshtoon_frag:Uy,points_vert:Oy,points_frag:By,shadow_vert:zy,shadow_frag:ky,sprite_vert:Hy,sprite_frag:Gy},bl=class extends Pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Zo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ii(5,5,5),r=new Di({name:"CubemapFromEquirect",uniforms:qr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ui,blending:Hr});r.uniforms.tEquirect.value=t;let a=new et(i,r),o=t.minFilter;return t.minFilter===Wr&&(t.minFilter=$n),new Za(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},eh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Za(1,10,null),this._boxMesh=new et(new Ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Js||e.mapping===vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=h0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=u0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=h0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=u0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function th(s,e,t){return new bl(s,{minFilter:Wr,generateMipmaps:e,type:cs,colorSpace:zo,depthBuffer:t})}function no(s,e,t){return new Di({name:s,uniforms:e,vertexShader:It.cube_vert,fragmentShader:t,side:ui,blending:Hr,depthTest:!1,depthWrite:!1})}function u0(s){return no(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function h0(s){return no(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Vy=256,d0=256,Wy=512,ff=class{constructor(e){this._cubeMapGenerator=new eh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(yl(6/r),16),Vy),o=Math.min(2*a,d0),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=th(a,!1,!1),n.texture.minFilter=$n);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Xy());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Js||e.mapping===vr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(yl(i),d0),Wy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=th(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Xy(){return no("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var $e={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Ps={basic:{uniforms:ei([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:ei([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:ei([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:ei([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:ei([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new bt(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:ei([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:ei([$e.points,$e.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:ei([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:ei([$e.common,$e.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:ei([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:ei([$e.sprite,$e.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distance:{uniforms:ei([$e.common,$e.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distance_vert,fragmentShader:It.distance_frag},shadow:{uniforms:ei([$e.lights,$e.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};Ps.physical={uniforms:ei([Ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};var ju={r:0,b:0,g:0},qy=new Wt,L0=new St;L0.set(-1,0,0,0,1,0,0,0,1);function Yy(s,e,t,n,i,r){let a=new bt(0),o=i===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,g=null;function m(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){let _=E.mapping;(_===Js||_===vr||_===dl||_===fl)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(T):E=e.get(E)}return E}function p(T){let E=T.background,_=f.get(T);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(T,_));let S=T.backgroundBlurriness;if(_.texture!==E||_.version!==E.pmremVersion||_.blurriness!==S){let C=E.image;if(!(C&&(E.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new ff(s)),_.renderTarget=g.fromTexture(E,S,_.renderTarget),_.texture!==E&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),E.addEventListener("dispose",_.onTextureDispose),_.texture=E),_.version=E.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function x(T){let E=!1,_=m(T);_===null?b(a,o):_&&_.isColor&&(b(_,1),E=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(T,E){let _=m(E);_&&_.isCubeTexture?(c===void 0&&(c=new et(new Ii(1,1,1),new Di({name:"BackgroundCubeMaterial",uniforms:qr(Ps.backgroundCube.uniforms),vertexShader:Ps.backgroundCube.vertexShader,fragmentShader:Ps.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qy.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(L0),c.material.toneMapped=Ut.getTransfer(_.colorSpace)!==Zt,(u!==_||d!==_.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,h=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new et(new an(2,2),new Di({name:"BackgroundMaterial",uniforms:qr(Ps.background.uniforms),vertexShader:Ps.background.vertexShader,fragmentShader:Ps.background.fragmentShader,side:xr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ut.getTransfer(_.colorSpace)!==Zt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,h=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function b(T,E){T.getRGB(ju,tf(s)),t.buffers.color.setClear(ju.r,ju.g,ju.b,E,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(T,E=1){a.set(T),o=E,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,b(a,o)},render:x,addToRenderList:v,dispose:M}}function $y(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,a=!1;function o(R,U,L,P,H){let X=!1,G=d(R,P,L,U);r!==G&&(r=G,c(r.object)),X=f(R,P,L,H),X&&g(R,P,L,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,M(R,U,L,P),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return s.createVertexArray()}function c(R){return s.bindVertexArray(R)}function u(R){return s.deleteVertexArray(R)}function d(R,U,L,P){let H=P.wireframe===!0,X=n[U.id];X===void 0&&(X={},n[U.id]=X);let G=R.isInstancedMesh===!0?R.id:0,j=X[G];j===void 0&&(j={},X[G]=j);let J=j[L.id];J===void 0&&(J={},j[L.id]=J);let ee=J[H];return ee===void 0&&(ee=h(l()),J[H]=ee),ee}function h(R){let U=[],L=[],P=[];for(let H=0;H<t;H++)U[H]=0,L[H]=0,P[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:L,attributeDivisors:P,object:R,attributes:{},index:null}}function f(R,U,L,P){let H=r.attributes,X=U.attributes,G=0,j=L.getAttributes();for(let J in j)if(j[J].location>=0){let ve=H[J],le=X[J];if(le===void 0&&(J==="instanceMatrix"&&R.instanceMatrix&&(le=R.instanceMatrix),J==="instanceColor"&&R.instanceColor&&(le=R.instanceColor)),ve===void 0||ve.attribute!==le||le&&ve.data!==le.data)return!0;G++}return r.attributesNum!==G||r.index!==P}function g(R,U,L,P){let H={},X=U.attributes,G=0,j=L.getAttributes();for(let J in j)if(j[J].location>=0){let ve=X[J];ve===void 0&&(J==="instanceMatrix"&&R.instanceMatrix&&(ve=R.instanceMatrix),J==="instanceColor"&&R.instanceColor&&(ve=R.instanceColor));let le={};le.attribute=ve,ve&&ve.data&&(le.data=ve.data),H[J]=le,G++}r.attributes=H,r.attributesNum=G,r.index=P}function m(){let R=r.newAttributes;for(let U=0,L=R.length;U<L;U++)R[U]=0}function p(R){x(R,0)}function x(R,U){let L=r.newAttributes,P=r.enabledAttributes,H=r.attributeDivisors;L[R]=1,P[R]===0&&(s.enableVertexAttribArray(R),P[R]=1),H[R]!==U&&(s.vertexAttribDivisor(R,U),H[R]=U)}function v(){let R=r.newAttributes,U=r.enabledAttributes;for(let L=0,P=U.length;L<P;L++)U[L]!==R[L]&&(s.disableVertexAttribArray(L),U[L]=0)}function b(R,U,L,P,H,X,G){G===!0?s.vertexAttribIPointer(R,U,L,H,X):s.vertexAttribPointer(R,U,L,P,H,X)}function M(R,U,L,P){m();let H=P.attributes,X=L.getAttributes(),G=U.defaultAttributeValues;for(let j in X){let J=X[j];if(J.location>=0){let ee=H[j];if(ee===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(ee=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(ee=R.instanceColor)),ee!==void 0){let ve=ee.normalized,le=ee.itemSize,Ge=e.get(ee);if(Ge===void 0)continue;let W=Ge.buffer,me=Ge.type,Me=Ge.bytesPerElement,ze=me===s.INT||me===s.UNSIGNED_INT||ee.gpuType===fu;if(ee.isInterleavedBufferAttribute){let fe=ee.data,Ve=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,yt=ee.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let st=0;st<J.locationSize;st++)x(J.location+st,fe.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let st=0;st<J.locationSize;st++)p(J.location+st);s.bindBuffer(s.ARRAY_BUFFER,W);for(let st=0;st<J.locationSize;st++)b(J.location+st,le/J.locationSize,me,ve,Ve*Me,(yt+le/J.locationSize*st)*Me,ze)}else{if(ee.isInstancedBufferAttribute){for(let fe=0;fe<J.locationSize;fe++)x(J.location+fe,ee.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let fe=0;fe<J.locationSize;fe++)p(J.location+fe);s.bindBuffer(s.ARRAY_BUFFER,W);for(let fe=0;fe<J.locationSize;fe++)b(J.location+fe,le/J.locationSize,me,ve,le*Me,le/J.locationSize*fe*Me,ze)}}else if(G!==void 0){let ve=G[j];if(ve!==void 0)switch(ve.length){case 2:s.vertexAttrib2fv(J.location,ve);break;case 3:s.vertexAttrib3fv(J.location,ve);break;case 4:s.vertexAttrib4fv(J.location,ve);break;default:s.vertexAttrib1fv(J.location,ve)}}}}v()}function T(){C();for(let R in n){let U=n[R];for(let L in U){let P=U[L];for(let H in P){let X=P[H];for(let G in X)u(X[G].object),delete X[G];delete P[H]}}delete n[R]}}function E(R){if(n[R.id]===void 0)return;let U=n[R.id];for(let L in U){let P=U[L];for(let H in P){let X=P[H];for(let G in X)u(X[G].object),delete X[G];delete P[H]}}delete n[R.id]}function _(R){for(let U in n){let L=n[U];for(let P in L){let H=L[P];if(H[R.id]===void 0)continue;let X=H[R.id];for(let G in X)u(X[G].object),delete X[G];delete H[R.id]}}}function S(R){for(let U in n){let L=n[U],P=R.isInstancedMesh===!0?R.id:0,H=L[P];if(H!==void 0){for(let X in H){let G=H[X];for(let j in G)u(G[j].object),delete G[j];delete H[X]}delete L[P],Object.keys(L).length===0&&delete n[U]}}}function C(){I(),a=!0,r!==i&&(r=i,c(r.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:m,enableAttribute:p,disableUnusedAttributes:v}}function Zy(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Jy(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==us&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===cs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==vi&&_!==hi&&!S&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(xt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:M,maxSamples:T,samples:E}}function Ky(s){let e=this,t=null,n=0,i=!1,r=!1,a=new gi,o=new St,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,m=d.clipIntersection,p=d.clipShadows,x=s.get(d);if(!i||g===null||g.length===0||r&&!p)r?u(null):c();else{let v=r?0:n,b=v*4,M=x.clippingState||null;l.value=M,M=u(g,h,b,f);for(let T=0;T!==b;++T)M[T]=t[T];x.clippingState=M,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){let m=d!==null?d.length:0,p=null;if(m!==0){if(p=l.value,g!==!0||p===null){let x=f+m*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<x)&&(p=new Float32Array(x));for(let b=0,M=f;b!==m;++b,M+=4)a.copy(d[b]).applyMatrix4(v,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,p}}var f0=256,jy=3,Qy=20,D0=256,N0=16,eM=3,tM=new k,nM=new bt,eo=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new eh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=tM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,m=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(e.background=l.getClearColor(nM));let p=new Za(n,i,u);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,e.background=m,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(f0,yl(e))}_fromTexture(e,t){e.mapping===Js||e.mapping===vr?this._setSize(e.image.length===0?f0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=th(e,!1,!1),n=Math.log2(e)-jy;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=th(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=iM(),this._integrationMaterial=sM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/N0);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-eM)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(D0*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rM());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function iM(){return no("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${D0}u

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
	`)}function sM(){return no("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:N0}},`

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
	`)}function rM(){return no("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qy}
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
	`)}function aM(s){let e=new WeakMap,t=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===dl||f===fl)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let m=new bl(g.height);return m.fromEquirectangularTexture(s,h),e.set(h,m),h.addEventListener("dispose",c),o(m.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===dl||f===fl,m=f===Js||f===vr;if(g||m){let p=t.get(h),x=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return n===null&&(n=new eo(s)),p=g?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let v=h.image;return g&&v&&v.height>0||m&&v&&l(v)?(n===null&&(n=new eo(s)),p=g?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,f){return f===dl?h.mapping=Js:f===fl&&(h.mapping=vr),h}function l(h){let f=0,g=6;for(let m=0;m<g;m++)h[m]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function oM(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&_s("WebGLRenderer: "+n+" extension not supported."),i}}}function lM(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);let m=r.get(g);m&&(e.remove(m),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,m){return i[m.id]!==void 0||(m.addEventListener("dispose",o),i[m.id]=new WeakRef(m),a.register(m,m.id,m),t.memory.geometries++),m}function u(g){let m=g.attributes;for(let p in m)e.update(m[p],s.ARRAY_BUFFER)}function d(g){let m=g.index,p=g.attributes.position,x=0;if(p===void 0)return;let v=m!==null?m.count:p.count-1,b=p.count>=65535?ka:za,M=new b(Math.ceil(v/3)*6,1),T=M.array;if(m!==null){let _=m.array;x=m.version;for(let S=0,C=0;S<v;S+=3){let I=_[S+0],R=_[S+1],U=_[S+2];T[C++]=I,T[C++]=R,T[C++]=R,T[C++]=U,T[C++]=U,T[C++]=I}}else{x=p.version;for(let _=0,S=0;_<v;_+=3){let C=_+0,I=_+1,R=_+2;T[S++]=C,T[S++]=I,T[S++]=I,T[S++]=R,T[S++]=R,T[S++]=C}}M.version=x;let E=r.get(g);E&&e.remove(E),r.set(g,M)}function h(g){let m=r.get(g);if(m){let p=g.index;p!==null&&m.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in i){let m=i[g].deref();m!==void 0&&l(m)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function cM(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){s.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(s.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let m=0;for(let p=0;p<f;p++)m+=h[p];t.update(m,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function uM(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:vt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function hM(s,e,t){let n=new WeakMap,i=new tn;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let C=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),m===!0&&(b=3);let M=o.attributes.position.count*b,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*T*4*d),_=new Vo(E,M,T,d);_.type=hi,_.needsUpdate=!0;let S=b*4;for(let I=0;I<d;I++){let R=p[I],U=x[I],L=v[I],P=M*T*4*I;for(let H=0;H<R.count;H++){let X=H*S;f===!0&&(i.fromBufferAttribute(R,H),E[P+X+0]=i.x,E[P+X+1]=i.y,E[P+X+2]=i.z,E[P+X+3]=0),g===!0&&(i.fromBufferAttribute(U,H),E[P+X+4]=i.x,E[P+X+5]=i.y,E[P+X+6]=i.z,E[P+X+7]=0),m===!0&&(i.fromBufferAttribute(L,H),E[P+X+8]=i.x,E[P+X+9]=i.y,E[P+X+10]=i.z,E[P+X+11]=L.itemSize===4?i.w:1)}}h={count:d,texture:_,size:new Re(M,T)},n.set(o,h),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let m=0;m<c.length;m++)f+=c[m];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function dM(s,e,t,n,i){let r=new WeakMap;function a(c){let u=i.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var fM={[Ld]:"LINEAR_TONE_MAPPING",[Dd]:"REINHARD_TONE_MAPPING",[Nd]:"CINEON_TONE_MAPPING",[Vr]:"ACES_FILMIC_TONE_MAPPING",[Ud]:"AGX_TONE_MAPPING",[Od]:"NEUTRAL_TONE_MAPPING",[Fd]:"CUSTOM_TONE_MAPPING"};function pM(s,e,t,n,i,r){let a=new Pi(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new nn;u.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Pt([0,2,0,0,2,0],2));let d=new $c({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new et(u,d),f=new cl(-1,1,1,-1,0,1),g=null,m=null,p=!1,x,v=null,b=[],M=!1,T=performance.now();this.setSize=function(E,_){a.setSize(E,_),o!==null&&o.setSize(E,_),l!==null&&l.setSize(E,_);for(let S=0;S<b.length;S++){let C=b[S];C.setSize&&C.setSize(E,_)}},this.setEffects=function(E){b=E,M=b.length>0&&b[0].isRenderPass===!0;let _=a.width,S=a.height;b.length>0&&o===null&&(o=new Pi(_,S,{type:cs,depthBuffer:!1,stencilBuffer:!1}),l=new Pi(_,S,{type:cs,depthBuffer:!1,stencilBuffer:!1}));let C=i===!0&&b.some(I=>I.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new $s(_,S),r===!0&&(c.format=Rs,c.type=Xr)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let I=0;I<b.length;I++){let R=b[I];R.setSize&&R.setSize(_,S),C&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,_){if(p||E.toneMapping===As&&b.length===0)return!1;if(v=_,_!==null){let S=_.width,C=_.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return M===!1&&E.setRenderTarget(a),x=E.toneMapping,E.toneMapping=As,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=x,p=!0;let _=performance.now(),S=(_-T)/1e3;T=_;let C=a,I=o;for(let R=0;R<b.length;R++){let U=b[R];U.enabled!==!1&&(U.render(E,I,C,S),U.needsSwap!==!1&&(C=I,I=I===o?l:o))}if(g!==E.outputColorSpace||m!==E.toneMapping){g=E.outputColorSpace,m=E.toneMapping,d.defines={},Ut.getTransfer(g)===Zt&&(d.defines.SRGB_TRANSFER="");let R=fM[m];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,E.setRenderTarget(v),E.render(h,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var F0=new Dn,U0=new $s(1,1),O0=new Jo(1),B0=new Vo,z0=new Hc,k0=new Zo,p0=[],m0=[],g0=new Float32Array(16),_0=new Float32Array(9),x0=new Float32Array(4);function io(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=p0[i];if(r===void 0&&(r=new Float32Array(i),p0[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function On(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Bn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function nh(s,e){let t=m0[e];t===void 0&&(t=new Int32Array(e),m0[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function mM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function gM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;s.uniform2fv(this.addr,e),Bn(t,e)}}function _M(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(On(t,e))return;s.uniform3fv(this.addr,e),Bn(t,e)}}function xM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;s.uniform4fv(this.addr,e),Bn(t,e)}}function vM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Bn(t,e)}else{if(On(t,n))return;x0.set(n),s.uniformMatrix2fv(this.addr,!1,x0),Bn(t,n)}}function yM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Bn(t,e)}else{if(On(t,n))return;_0.set(n),s.uniformMatrix3fv(this.addr,!1,_0),Bn(t,n)}}function MM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Bn(t,e)}else{if(On(t,n))return;g0.set(n),s.uniformMatrix4fv(this.addr,!1,g0),Bn(t,n)}}function SM(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function bM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;s.uniform2iv(this.addr,e),Bn(t,e)}}function EM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;s.uniform3iv(this.addr,e),Bn(t,e)}}function TM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;s.uniform4iv(this.addr,e),Bn(t,e)}}function wM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function AM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;s.uniform2uiv(this.addr,e),Bn(t,e)}}function RM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;s.uniform3uiv(this.addr,e),Bn(t,e)}}function CM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;s.uniform4uiv(this.addr,e),Bn(t,e)}}function ih(s){return s.version===0&&(s.compareFunction=$d,s.needsUpdate=!0),s}function PM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=ih(U0):r=F0,t.setTexture2D(e||r,i)}function IM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||z0,i)}function LM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ih(O0):r=k0,t.setTextureCube(e||r,i)}function DM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||B0,i)}function NM(s){switch(s){case 5126:return mM;case 35664:return gM;case 35665:return _M;case 35666:return xM;case 35674:return vM;case 35675:return yM;case 35676:return MM;case 5124:case 35670:return SM;case 35667:case 35671:return bM;case 35668:case 35672:return EM;case 35669:case 35673:return TM;case 5125:return wM;case 36294:return AM;case 36295:return RM;case 36296:return CM;case 35678:case 36198:case 36298:case 36306:case 35682:return PM;case 35679:case 36299:case 36307:return IM;case 35680:case 36300:case 36308:case 36293:return LM;case 36289:case 36303:case 36311:case 36292:return DM}}function FM(s,e){s.uniform1fv(this.addr,e)}function UM(s,e){let t=io(e,this.size,2);s.uniform2fv(this.addr,t)}function OM(s,e){let t=io(e,this.size,3);s.uniform3fv(this.addr,t)}function BM(s,e){let t=io(e,this.size,4);s.uniform4fv(this.addr,t)}function zM(s,e){let t=io(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function kM(s,e){let t=io(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function HM(s,e){let t=io(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function GM(s,e){s.uniform1iv(this.addr,e)}function VM(s,e){s.uniform2iv(this.addr,e)}function WM(s,e){s.uniform3iv(this.addr,e)}function XM(s,e){s.uniform4iv(this.addr,e)}function qM(s,e){s.uniform1uiv(this.addr,e)}function YM(s,e){s.uniform2uiv(this.addr,e)}function $M(s,e){s.uniform3uiv(this.addr,e)}function ZM(s,e){s.uniform4uiv(this.addr,e)}function JM(s,e,t){let n=this.cache,i=e.length,r=nh(t,i);On(n,r)||(s.uniform1iv(this.addr,r),Bn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=ih(U0):a=F0;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function KM(s,e,t){let n=this.cache,i=e.length,r=nh(t,i);On(n,r)||(s.uniform1iv(this.addr,r),Bn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||z0,r[a])}function jM(s,e,t){let n=this.cache,i=e.length,r=nh(t,i);On(n,r)||(s.uniform1iv(this.addr,r),Bn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=ih(O0):a=k0;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function QM(s,e,t){let n=this.cache,i=e.length,r=nh(t,i);On(n,r)||(s.uniform1iv(this.addr,r),Bn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||B0,r[a])}function e2(s){switch(s){case 5126:return FM;case 35664:return UM;case 35665:return OM;case 35666:return BM;case 35674:return zM;case 35675:return kM;case 35676:return HM;case 5124:case 35670:return GM;case 35667:case 35671:return VM;case 35668:case 35672:return WM;case 35669:case 35673:return XM;case 5125:return qM;case 36294:return YM;case 36295:return $M;case 36296:return ZM;case 35678:case 36198:case 36298:case 36306:case 35682:return JM;case 35679:case 36299:case 36307:return KM;case 35680:case 36300:case 36308:case 36293:return jM;case 36289:case 36303:case 36311:case 36292:return QM}}var pf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=NM(t.type)}},mf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=e2(t.type)}},gf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},hf=/(\w+)(\])?(\[|\.)?/g;function v0(s,e){s.seq.push(e),s.map[e.id]=e}function t2(s,e,t){let n=s.name,i=n.length;for(hf.lastIndex=0;;){let r=hf.exec(n),a=hf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){v0(t,c===void 0?new pf(o,s,e):new mf(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new gf(o),v0(t,d)),t=d}}}var Qa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);t2(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function y0(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var n2=37297,i2=0;function s2(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var M0=new St;function r2(s){Ut._getMatrix(M0,Ut.workingColorSpace,s);let e=`mat3( ${M0.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(s)){case ko:return[e,"LinearTransferOETF"];case Zt:return[e,"sRGBTransferOETF"];default:return xt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function S0(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+s2(s.getShaderSource(e),o)}else return r}function a2(s,e){let t=r2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var o2={[Ld]:"Linear",[Dd]:"Reinhard",[Nd]:"Cineon",[Vr]:"ACESFilmic",[Ud]:"AgX",[Od]:"Neutral",[Fd]:"Custom"};function l2(s,e){let t=o2[e];return t===void 0?(xt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qu=new k;function c2(){Ut.getLuminanceCoefficients(Qu);let s=Qu.x.toFixed(4),e=Qu.y.toFixed(4),t=Qu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sl).join(`
`)}function h2(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function d2(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Sl(s){return s!==""}function b0(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function E0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var f2=/^[ \t]*#include +<([\w\d./]+)>/gm;function _f(s){return s.replace(f2,p2)}function p2(s,e){let t=It[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _f(t)}var m2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function T0(s){return s.replace(m2,g2)}function g2(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function w0(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var _2={[hl]:"SHADOWMAP_TYPE_PCF",[Ja]:"SHADOWMAP_TYPE_VSM"};function x2(s){return _2[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var v2={[vr]:"ENVMAP_MODE_REFRACTION"};function y2(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":v2[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var M2={[Id]:"ENVMAP_BLENDING_MULTIPLY",[km]:"ENVMAP_BLENDING_MIX",[Hm]:"ENVMAP_BLENDING_ADD"};function S2(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":M2[s.combine]||"ENVMAP_BLENDING_NONE"}function b2(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=x2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=y2(t),d=S2(t),h=u2(t),f=h2(r),g=i.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Sl).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Sl).join(`
`),p.length>0&&(p+=`
`)):(m=[w0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sl).join(`
`),p=[w0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==As?"#define TONE_MAPPING":"",t.toneMapping!==As?It.tonemapping_pars_fragment:"",t.toneMapping!==As?l2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,a2("linearToOutputTexel",t.outputColorSpace),c2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sl).join(`
`)),a=_f(a),a=b0(a,t),a=E0(a,t),o=_f(o),o=b0(o,t),o=E0(o,t),a=T0(a),o=T0(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Jd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=x+m+a,b=x+p+o,M=y0(i,i.VERTEX_SHADER,v),T=y0(i,i.FRAGMENT_SHADER,b);i.attachShader(g,M),i.attachShader(g,T),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function E(I){if(s.debug.checkShaderErrors){let R=i.getProgramInfoLog(g)||"",U=i.getShaderInfoLog(M)||"",L=i.getShaderInfoLog(T)||"",P=R.trim(),H=U.trim(),X=L.trim(),G=!0,j=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,M,T);else{let J=S0(i,M,"vertex"),ee=S0(i,T,"fragment");vt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+P+`
`+J+`
`+ee)}else P!==""?xt("WebGLProgram: Program Info Log:",P):(H===""||X==="")&&(j=!1);j&&(I.diagnostics={runnable:G,programLog:P,vertexShader:{log:H,prefix:m},fragmentShader:{log:X,prefix:p}})}i.deleteShader(M),i.deleteShader(T),_=new Qa(i,g),S=d2(i,g)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(g,n2)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=i2++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}var E2=0,xf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vf(e),t.set(e,n)),n}},vf=class{constructor(e){this.id=E2++,this.code=e,this.usedTimes=0}};function T2(s){return s===yr||s===xl||s===vl}function w2(s,e,t,n,i,r){let a=new Wo,o=new xf,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,S,C,I,R,U){let L=I.fog,P=R.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=e.get(_.envMap||H,X),j=h[_.type],J=n.precision;_.precision!==null&&(J=n.getMaxPrecision(_.precision),J!==_.precision&&xt("WebGLProgram.getParameters:",_.precision,"not supported, using",J,"instead."));let ee=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ve=ee!==void 0?ee.length:0,le=0;P.morphAttributes.position!==void 0&&(le=1),P.morphAttributes.normal!==void 0&&(le=2),P.morphAttributes.color!==void 0&&(le=3);let Ge,W,me,Me;if(j){let ke=Ps[j];Ge=ke.vertexShader,W=ke.fragmentShader}else{Ge=_.vertexShader,W=_.fragmentShader;let ke=o.getVertexShaderStage(_),at=o.getFragmentShaderStage(_);o.update(_,ke,at),me=ke.id,Me=at.id}let ze=s.getRenderTarget(),fe=s.state.buffers.depth.getReversed(),Ve=R.isInstancedMesh===!0,yt=R.isBatchedMesh===!0,st=!!_.map,ge=!!_.matcap,Q=!!G,q=Q&&G.isPMREMTexture===!0,ae=!!_.aoMap,ie=!!_.lightMap,Ie=!!_.bumpMap&&_.wireframe===!1,Se=!!_.normalMap,We=!!_.displacementMap,Ye=!!_.emissiveMap,tt=!!_.metalnessMap,pt=!!_.roughnessMap,_t=_.anisotropy>0,V=_.clearcoat>0,Lt=_.diffuseRoughness>0,Mt=_.dispersion>0,Et=_.retroreflectivity>0,Te=_.iridescence>0,Xt=_.sheen>0,ct=_.transmission>0,je=_t&&!!_.anisotropyMap,N=V&&!!_.clearcoatMap,w=V&&!!_.clearcoatNormalMap,K=V&&!!_.clearcoatRoughnessMap,be=Lt&&!!_.diffuseRoughnessMap,he=Te&&!!_.iridescenceMap,De=Te&&!!_.iridescenceThicknessMap,Ue=Xt&&!!_.sheenColorMap,ce=Xt&&!!_.sheenRoughnessMap,Y=!!_.specularMap,Pe=!!_.specularColorMap,Je=!!_.specularIntensityMap,B=ct&&!!_.transmissionMap,re=ct&&!!_.thicknessMap,_e=!!_.gradientMap,Ce=!!_.alphaMap,Ne=_.alphaTest>0,Fe=!!_.alphaHash,ot=!!_.extensions,xe=As;_.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(xe=s.toneMapping);let lt=q?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Be={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:Ge,fragmentShader:W,defines:_.defines,customVertexShaderID:me,customFragmentShaderID:Me,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:J,batching:yt,batchingColor:yt&&R._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&R.instanceColor!==null,instancingMorph:Ve&&R.morphTexture!==null,outputColorSpace:ze===null?s.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:Ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:st,matcap:ge,envMap:Q,envMapMode:Q&&G.mapping,envMapPMREM:q,envMapMaxLod:q?lt.length-1:null,envMapSize:q?lt[0].width:null,aoMap:ae,lightMap:ie,bumpMap:Ie,normalMap:Se,displacementMap:We,emissiveMap:Ye,normalMapObjectSpace:Se&&_.normalMapType===Wm,normalMapTangentSpace:Se&&_.normalMapType===Ju,packedNormalMap:Se&&_.normalMapType===Ju&&T2(_.normalMap.format),metalnessMap:tt,roughnessMap:pt,anisotropy:_t,anisotropyMap:je,clearcoat:V,clearcoatMap:N,clearcoatNormalMap:w,clearcoatRoughnessMap:K,diffuseRoughness:Lt,diffuseRoughnessMap:be,dispersion:Mt,retroreflection:Et,iridescence:Te,iridescenceMap:he,iridescenceThicknessMap:De,sheen:Xt,sheenColorMap:Ue,sheenRoughnessMap:ce,specularMap:Y,specularColorMap:Pe,specularIntensityMap:Je,transmission:ct,transmissionMap:B,thicknessMap:re,gradientMap:_e,opaque:_.transparent===!1&&_.blending===Ka&&_.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Ne,alphaHash:Fe,combine:_.combine,mapUv:st&&f(_.map.channel),aoMapUv:ae&&f(_.aoMap.channel),lightMapUv:ie&&f(_.lightMap.channel),bumpMapUv:Ie&&f(_.bumpMap.channel),normalMapUv:Se&&f(_.normalMap.channel),displacementMapUv:We&&f(_.displacementMap.channel),emissiveMapUv:Ye&&f(_.emissiveMap.channel),metalnessMapUv:tt&&f(_.metalnessMap.channel),roughnessMapUv:pt&&f(_.roughnessMap.channel),anisotropyMapUv:je&&f(_.anisotropyMap.channel),clearcoatMapUv:N&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:he&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:De&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ce&&f(_.sheenRoughnessMap.channel),specularMapUv:Y&&f(_.specularMap.channel),specularColorMapUv:Pe&&f(_.specularColorMap.channel),specularIntensityMapUv:Je&&f(_.specularIntensityMap.channel),transmissionMapUv:B&&f(_.transmissionMap.channel),thicknessMapUv:re&&f(_.thicknessMap.channel),alphaMapUv:Ce&&f(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Se||_t),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!P.attributes.uv&&(st||Ce),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&Se===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:fe,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:le,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(ke=>ke.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:xe,decodeVideoTexture:st&&_.map.isVideoTexture===!0&&Ut.getTransfer(_.map.colorSpace)===Zt,decodeVideoTextureEmissive:Ye&&_.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(_.emissiveMap.colorSpace)===Zt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===xi,flipSided:_.side===ui,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ot&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&_.extensions.multiDraw===!0||yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function m(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)S.push(C),S.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(p(S,_),x(S,_)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function x(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let S=h[_.type],C;if(S){let I=Ps[S];C=o0.clone(I.uniforms)}else C=_.uniforms;return C}function b(_,S){let C=u.get(S);return C!==void 0?++C.usedTimes:(C=new b2(s,S,_,i),c.push(C),u.set(S,C)),C}function M(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:E}}function A2(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function R2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function A0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function R0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,m,p,x){let v=s[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:m,renderOrder:h.renderOrder,z:p,group:x},s[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=g,v.materialVariant=a(h),v.groupOrder=m,v.renderOrder=h.renderOrder,v.z=p,v.group=x),e++,v}function l(h,f,g,m,p,x,v){v.reversedDepth===!0&&(p=-p);let b=o(h,f,g,m,p,x);g.transmission>0?n.push(b):g.transparent===!0?i.push(b):t.push(b)}function c(h,f,g,m,p,x){let v=o(h,f,g,m,p,x);g.transmission>0?n.unshift(v):g.transparent===!0?i.unshift(v):t.unshift(v)}function u(h,f){t.length>1&&t.sort(h||R2),n.length>1&&n.sort(f||A0),i.length>1&&i.sort(f||A0)}function d(){for(let h=e,f=s.length;h<f;h++){let g=s[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:u}}function C2(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new R0,s.set(n,[a])):i>=r.length?(a=new R0,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function P2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new bt};break;case"SpotLight":t={position:new k,direction:new k,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":t={color:new bt,position:new k,halfWidth:new k,halfHeight:new k};break}return s[e.id]=t,t}}}function I2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var L2=0;function D2(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function N2(s){let e=new P2,t=I2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new k,r=new Wt,a=new Wt;function o(c){let u=0,d=0,h=0,f=0,g=0,m=0,p=0,x=0,v=0,b=0,M=0,T=0,E=0,_=0,S=0,C=0;c.sort(D2);for(let R=0,U=c.length;R<U;R++){let L=c[R],P=L.color,H=L.intensity,X=L.distance,G=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===yr?G=L.shadow.map.texture:G=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=P.r*H,d+=P.g*H,h+=P.b*H;else if(L.isSunLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,ee=t.get(L);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[g]=ee,n.sunShadowMap[g]=G;let ve=J.getViewportCount();for(let le=0;le<ve;le++)n.sunShadowMatrix[m+le]=J.getMatrix(le),n.sunShadowCascade[m+le]=J._cascadeData[le];m+=ve,g++}n.sun[f]=j,f++}else if(L.isDirectionalLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,ee=t.get(L);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,n.directionalShadow[p]=ee,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=L.shadow.matrix,T++}n.directional[p]=j,p++}else if(L.isSpotLight){let j=e.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(P).multiplyScalar(H),j.distance=X,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,n.spot[v]=j;let J=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,J.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[v]=J.matrix,L.castShadow){let ee=t.get(L);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,n.spotShadow[v]=ee,n.spotShadowMap[v]=G,_++}v++}else if(L.isRectAreaLight){let j=e.get(L);j.color.copy(P).multiplyScalar(H),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=j,b++}else if(L.isPointLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){let J=L.shadow,ee=t.get(L);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,ee.shadowCameraNear=J.camera.near,ee.shadowCameraFar=J.camera.far,n.pointShadow[x]=ee,n.pointShadowMap[x]=G,n.pointShadowMatrix[x]=L.shadow.matrix,E++}n.point[x]=j,x++}else if(L.isHemisphereLight){let j=e.get(L);j.skyColor.copy(L.color).multiplyScalar(H),j.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[M]=j,M++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$e.LTC_FLOAT_1,n.rectAreaLTC2=$e.LTC_FLOAT_2):(n.rectAreaLTC1=$e.LTC_HALF_1,n.rectAreaLTC2=$e.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let I=n.hash;(I.sunLength!==f||I.directionalLength!==p||I.pointLength!==x||I.spotLength!==v||I.rectAreaLength!==b||I.hemiLength!==M||I.numSunShadows!==g||I.numDirectionalShadows!==T||I.numPointShadows!==E||I.numSpotShadows!==_||I.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=b,n.point.length=x,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,I.sunLength=f,I.directionalLength=p,I.pointLength=x,I.spotLength=v,I.rectAreaLength=b,I.hemiLength=M,I.numSunShadows=g,I.numDirectionalShadows=T,I.numPointShadows=E,I.numSpotShadows=_,I.numSpotMaps=S,n.version=L2++)}function l(c,u){let d=0,h=0,f=0,g=0,m=0,p=0,x=u.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let M=c[v];if(M.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(x),d++}else if(M.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(x),h++}else if(M.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(x),g++}else if(M.isRectAreaLight){let T=n.rectArea[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),a.identity(),r.copy(M.matrixWorld),r.premultiply(x),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),f++}else if(M.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(x),p++}}}return{setup:o,setupView:l,state:n}}function C0(s){let e=new N2(s),t=[],n=[],i=[];function r(d){u.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function F2(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new C0(s),e.set(i,[o])):r>=a.length?(o=new C0(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var U2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O2=`uniform sampler2D shadow_pass;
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
}`,B2=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],z2=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],P0=new Wt,Ml=new k,df=new k;function k2(s,e,t){let n=new dr,i=new Re,r=new Re,a=new tn,o=new Zc,l=new Jc,c={},u=t.maxTextureSize,d={[xr]:ui,[ui]:xr,[xi]:xi},h=new Di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:U2,fragmentShader:O2}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new nn;g.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new et(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hl;let x=this.type;this.render=function(E,_,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Mm&&(xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hl);let C=s.getRenderTarget(),I=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Hr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=x!==this.type;L&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(H=>H.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,H=E.length;P<H;P++){let X=E[P],G=X.shadow;if(G===void 0){xt("WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let j=G.getFrameExtents();i.multiply(j),r.copy(G.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/j.x),i.x=r.x*j.x,G.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/j.y),i.y=r.y*j.y,G.mapSize.y=r.y));let J=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=J,G.map===null||L===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ja){if(X.isPointLight){xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Pi(i.x,i.y,{format:yr,type:cs,minFilter:$n,magFilter:$n,generateMipmaps:!1}),G.map.texture.name=X.name+".shadowMap",G.map.depthTexture=new $s(i.x,i.y,hi),G.map.depthTexture.name=X.name+".shadowMapDepth",G.map.depthTexture.format=xs,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=mn,G.map.depthTexture.magFilter=mn}else X.isPointLight?(G.map=new bl(i.x),G.map.depthTexture=new Jo(i.x,ls)):(G.map=new Pi(i.x,i.y),G.map.depthTexture=new $s(i.x,i.y,ls)),G.map.depthTexture.name=X.name+".shadowMap",G.map.depthTexture.format=xs,this.type===hl?(G.map.depthTexture.compareFunction=J?Yd:qd,G.map.depthTexture.minFilter=$n,G.map.depthTexture.magFilter=$n):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=mn,G.map.depthTexture.magFilter=mn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);let ee=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();X.isPointLight!==!0&&G.updateMatrices(X,S);let ve=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let le=0;le<ee;le++){let Ge=G.getCamera(le);if(X.isPointLight){let W=G.camera,me=G.matrix,Me=X.distance||W.far;Me!==W.far&&(W.far=Me,W.updateProjectionMatrix()),Ml.setFromMatrixPosition(X.matrixWorld),W.position.copy(Ml),df.copy(W.position),df.add(B2[le]),W.up.copy(z2[le]),W.lookAt(df),W.updateMatrixWorld(),me.makeTranslation(-Ml.x,-Ml.y,-Ml.z),P0.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),G._frustum.setFromProjectionMatrix(P0,W.coordinateSystem,W.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,le),s.clear();else{le===0&&(s.setRenderTarget(G.map),s.clear());let W=G.getViewport(le);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),U.viewport(a)}n=G.getFrustum(le),M(_,S,Ge,X,ve,this.type)}G.isPointLightShadow!==!0&&this.type===Ja&&v(G,S),G.needsUpdate=!1}x=this.type,p.needsUpdate=!1,s.setRenderTarget(C,I,R)};function v(E,_){let S=e.update(m);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Pi(i.x,i.y,{format:yr,type:cs}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(_,null,S,h,m,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(_,null,S,f,m,null)}function b(E,_,S,C){let I=null,R=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)I=R;else if(I=S.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=I.uuid,L=_.uuid,P=c[U];P===void 0&&(P={},c[U]=P);let H=P[L];H===void 0&&(H=I.clone(),P[L]=H,_.addEventListener("dispose",T)),I=H}if(I.visible=_.visible,I.wireframe=_.wireframe,C===Ja?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:d[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,S.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let U=s.properties.get(I);U.light=S}return I}function M(E,_,S,C,I,R){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===Ja)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let P=e.update(E),H=E.material;if(Array.isArray(H)){let X=P.groups;for(let G=0,j=X.length;G<j;G++){let J=X[G],ee=H[J.materialIndex];if(ee&&ee.visible){let ve=b(E,ee,C,R);E.onBeforeShadow(s,E,_,S,P,ve,J),s.renderBufferDirect(S,null,P,ve,E,J),E.onAfterShadow(s,E,_,S,P,ve,J)}}}else if(H.visible){let X=b(E,H,C,R);E.onBeforeShadow(s,E,_,S,P,X,null),s.renderBufferDirect(S,null,P,X,E,null),E.onAfterShadow(s,E,_,S,P,X,null)}}let L=E.children;for(let P=0,H=L.length;P<H;P++)M(L[P],_,S,C,I,R)}function T(E){E.target.removeEventListener("dispose",T);for(let S in c){let C=c[S],I=E.target.uuid;I in C&&(C[I].dispose(),delete C[I])}}}function H2(s,e){function t(){let B=!1,re=new tn,_e=null,Ce=new tn(0,0,0,0);return{setMask:function(Ne){_e!==Ne&&!B&&(s.colorMask(Ne,Ne,Ne,Ne),_e=Ne)},setLocked:function(Ne){B=Ne},setClear:function(Ne,Fe,ot,xe,lt){lt===!0&&(Ne*=xe,Fe*=xe,ot*=xe),re.set(Ne,Fe,ot,xe),Ce.equals(re)===!1&&(s.clearColor(Ne,Fe,ot,xe),Ce.copy(re))},reset:function(){B=!1,_e=null,Ce.set(-1,0,0,0)}}}function n(){let B=!1,re=!1,_e=null,Ce=null,Ne=null;return{setReversed:function(Fe){if(re!==Fe){let ot=e.get("EXT_clip_control");Fe?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT),re=Fe;let xe=Ne;Ne=null,this.setClear(xe)}},getReversed:function(){return re},setTest:function(Fe){Fe?fe(s.DEPTH_TEST):Ve(s.DEPTH_TEST)},setMask:function(Fe){_e!==Fe&&!B&&(s.depthMask(Fe),_e=Fe)},setFunc:function(Fe){if(re&&(Fe=e0[Fe]),Ce!==Fe){switch(Fe){case Cc:s.depthFunc(s.NEVER);break;case Pc:s.depthFunc(s.ALWAYS);break;case Ic:s.depthFunc(s.LESS);break;case La:s.depthFunc(s.LEQUAL);break;case Lc:s.depthFunc(s.EQUAL);break;case Dc:s.depthFunc(s.GEQUAL);break;case Nc:s.depthFunc(s.GREATER);break;case Fc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ce=Fe}},setLocked:function(Fe){B=Fe},setClear:function(Fe){Ne!==Fe&&(Ne=Fe,re&&(Fe=1-Fe),s.clearDepth(Fe))},reset:function(){B=!1,_e=null,Ce=null,Ne=null,re=!1}}}function i(){let B=!1,re=null,_e=null,Ce=null,Ne=null,Fe=null,ot=null,xe=null,lt=null;return{setTest:function(Be){B||(Be?fe(s.STENCIL_TEST):Ve(s.STENCIL_TEST))},setMask:function(Be){re!==Be&&!B&&(s.stencilMask(Be),re=Be)},setFunc:function(Be,ke,at){(_e!==Be||Ce!==ke||Ne!==at)&&(s.stencilFunc(Be,ke,at),_e=Be,Ce=ke,Ne=at)},setOp:function(Be,ke,at){(Fe!==Be||ot!==ke||xe!==at)&&(s.stencilOp(Be,ke,at),Fe=Be,ot=ke,xe=at)},setLocked:function(Be){B=Be},setClear:function(Be){lt!==Be&&(s.clearStencil(Be),lt=Be)},reset:function(){B=!1,re=null,_e=null,Ce=null,Ne=null,Fe=null,ot=null,xe=null,lt=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],m=null,p=!1,x=null,v=null,b=null,M=null,T=null,E=null,_=null,S=new bt(0,0,0),C=0,I=!1,R=null,U=null,L=null,P=null,H=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,J=s.getParameter(s.VERSION);J.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(J)[1]),G=j>=1):J.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),G=j>=2);let ee=null,ve={},le=s.getParameter(s.SCISSOR_BOX),Ge=s.getParameter(s.VIEWPORT),W=new tn().fromArray(le),me=new tn().fromArray(Ge);function Me(B,re,_e,Ce){let Ne=new Uint8Array(4),Fe=s.createTexture();s.bindTexture(B,Fe),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ot=0;ot<_e;ot++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(re,0,s.RGBA,1,1,Ce,0,s.RGBA,s.UNSIGNED_BYTE,Ne):s.texImage2D(re+ot,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ne);return Fe}let ze={};ze[s.TEXTURE_2D]=Me(s.TEXTURE_2D,s.TEXTURE_2D,1),ze[s.TEXTURE_CUBE_MAP]=Me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[s.TEXTURE_2D_ARRAY]=Me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ze[s.TEXTURE_3D]=Me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(s.DEPTH_TEST),a.setFunc(La),Se(!1),We(wd),fe(s.CULL_FACE),ie(Hr);function fe(B){u[B]!==!0&&(s.enable(B),u[B]=!0)}function Ve(B){u[B]!==!1&&(s.disable(B),u[B]=!1)}function yt(B,re){return B===s.FRAMEBUFFER?h[s.DRAW_FRAMEBUFFER]===re&&h[s.READ_FRAMEBUFFER]===re?!1:(s.bindFramebuffer(s.FRAMEBUFFER,re),h[s.DRAW_FRAMEBUFFER]=re,h[s.READ_FRAMEBUFFER]=re,!0):h[B]===re?!1:(s.bindFramebuffer(B,re),h[B]=re,!0)}function st(B){return B===s.FRAMEBUFFER&&(B=s.DRAW_FRAMEBUFFER),h[B]||null}function ge(B,re){let _e=g,Ce=!1;if(B){_e=f.get(re),_e===void 0&&(_e=[],f.set(re,_e));let Ne=B.textures;if(_e.length!==Ne.length||_e[0]!==s.COLOR_ATTACHMENT0){for(let Fe=0,ot=Ne.length;Fe<ot;Fe++)_e[Fe]=s.COLOR_ATTACHMENT0+Fe;_e.length=Ne.length,Ce=!0}}else _e[0]!==s.BACK&&(_e[0]=s.BACK,Ce=!0);Ce&&s.drawBuffers(_e)}function Q(B){return m!==B?(s.useProgram(B),m=B,!0):!1}let q={[Gr]:s.FUNC_ADD,[bm]:s.FUNC_SUBTRACT,[Em]:s.FUNC_REVERSE_SUBTRACT};q[Tm]=s.MIN,q[wm]=s.MAX;let ae={[Am]:s.ZERO,[Rm]:s.ONE,[Cm]:s.SRC_COLOR,[Cd]:s.SRC_ALPHA,[Fm]:s.SRC_ALPHA_SATURATE,[Dm]:s.DST_COLOR,[Im]:s.DST_ALPHA,[Pm]:s.ONE_MINUS_SRC_COLOR,[Pd]:s.ONE_MINUS_SRC_ALPHA,[Nm]:s.ONE_MINUS_DST_COLOR,[Lm]:s.ONE_MINUS_DST_ALPHA,[Um]:s.CONSTANT_COLOR,[Om]:s.ONE_MINUS_CONSTANT_COLOR,[Bm]:s.CONSTANT_ALPHA,[zm]:s.ONE_MINUS_CONSTANT_ALPHA};function ie(B,re,_e,Ce,Ne,Fe,ot,xe,lt,Be){if(B===Hr){p===!0&&(Ve(s.BLEND),p=!1);return}if(p===!1&&(fe(s.BLEND),p=!0),B!==Sm){if(B!==x||Be!==I){if((v!==Gr||T!==Gr)&&(s.blendEquation(s.FUNC_ADD),v=Gr,T=Gr),Be)switch(B){case Ka:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $i:s.blendFunc(s.ONE,s.ONE);break;case Ad:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Rd:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:vt("WebGLState: Invalid blending: ",B);break}else switch(B){case Ka:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $i:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ad:vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rd:vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:vt("WebGLState: Invalid blending: ",B);break}b=null,M=null,E=null,_=null,S.set(0,0,0),C=0,x=B,I=Be}return}Ne=Ne||re,Fe=Fe||_e,ot=ot||Ce,(re!==v||Ne!==T)&&(s.blendEquationSeparate(q[re],q[Ne]),v=re,T=Ne),(_e!==b||Ce!==M||Fe!==E||ot!==_)&&(s.blendFuncSeparate(ae[_e],ae[Ce],ae[Fe],ae[ot]),b=_e,M=Ce,E=Fe,_=ot),(xe.equals(S)===!1||lt!==C)&&(s.blendColor(xe.r,xe.g,xe.b,lt),S.copy(xe),C=lt),x=B,I=!1}function Ie(B,re){B.side===xi?Ve(s.CULL_FACE):fe(s.CULL_FACE);let _e=B.side===ui;re&&(_e=!_e),Se(_e),B.blending===Ka&&B.transparent===!1?ie(Hr):ie(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ce=B.stencilWrite;o.setTest(Ce),Ce&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),tt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?fe(s.SAMPLE_ALPHA_TO_COVERAGE):Ve(s.SAMPLE_ALPHA_TO_COVERAGE)}function Se(B){R!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),R=B)}function We(B){B!==vm?(fe(s.CULL_FACE),B!==U&&(B===wd?s.cullFace(s.BACK):B===ym?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ve(s.CULL_FACE),U=B}function Ye(B){B!==L&&(G&&s.lineWidth(B),L=B)}function tt(B,re,_e){B?(fe(s.POLYGON_OFFSET_FILL),(P!==re||H!==_e)&&(P=re,H=_e,a.getReversed()&&(re=-re,_e=-_e),s.polygonOffset(re,_e))):Ve(s.POLYGON_OFFSET_FILL)}function pt(B){B?fe(s.SCISSOR_TEST):Ve(s.SCISSOR_TEST)}function _t(B){B===void 0&&(B=s.TEXTURE0+X-1),ee!==B&&(s.activeTexture(B),ee=B)}function V(B,re,_e){_e===void 0&&(ee===null?_e=s.TEXTURE0+X-1:_e=ee);let Ce=ve[_e];Ce===void 0&&(Ce={type:void 0,texture:void 0},ve[_e]=Ce),(Ce.type!==B||Ce.texture!==re)&&(ee!==_e&&(s.activeTexture(_e),ee=_e),s.bindTexture(B,re||ze[B]),Ce.type=B,Ce.texture=re)}function Lt(){let B=ve[ee];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Mt(){try{s.compressedTexImage2D(...arguments)}catch(B){vt("WebGLState:",B)}}function Et(){try{s.compressedTexImage3D(...arguments)}catch(B){vt("WebGLState:",B)}}function Te(){try{s.texSubImage2D(...arguments)}catch(B){vt("WebGLState:",B)}}function Xt(){try{s.texSubImage3D(...arguments)}catch(B){vt("WebGLState:",B)}}function ct(){try{s.compressedTexSubImage2D(...arguments)}catch(B){vt("WebGLState:",B)}}function je(){try{s.compressedTexSubImage3D(...arguments)}catch(B){vt("WebGLState:",B)}}function N(){try{s.texStorage2D(...arguments)}catch(B){vt("WebGLState:",B)}}function w(){try{s.texStorage3D(...arguments)}catch(B){vt("WebGLState:",B)}}function K(){try{s.texImage2D(...arguments)}catch(B){vt("WebGLState:",B)}}function be(){try{s.texImage3D(...arguments)}catch(B){vt("WebGLState:",B)}}function he(B){return d[B]!==void 0?d[B]:s.getParameter(B)}function De(B,re){d[B]!==re&&(s.pixelStorei(B,re),d[B]=re)}function Ue(B){W.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),W.copy(B))}function ce(B){me.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),me.copy(B))}function Y(B,re){let _e=c.get(re);_e===void 0&&(_e=new WeakMap,c.set(re,_e));let Ce=_e.get(B);Ce===void 0&&(Ce=s.getUniformBlockIndex(re,B.name),s.uniformBlockBinding(re,Ce,Ce),_e.set(B,Ce))}function Pe(B,re,_e){let Ne=c.get(re).get(B);l[Ne]!==_e&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ne,_e),l[Ne]=_e)}function Je(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},ee=null,ve={},h={},l={},f=new WeakMap,g=[],m=null,p=!1,x=null,v=null,b=null,M=null,T=null,E=null,_=null,S=new bt(0,0,0),C=0,I=!1,R=null,U=null,L=null,P=null,H=null,W.set(0,0,s.canvas.width,s.canvas.height),me.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Ve,bindFramebuffer:yt,getBoundFramebuffer:st,drawBuffers:ge,useProgram:Q,setBlending:ie,setMaterial:Ie,setFlipSided:Se,setCullFace:We,setLineWidth:Ye,setPolygonOffset:tt,setScissorTest:pt,activeTexture:_t,bindTexture:V,unbindTexture:Lt,compressedTexImage2D:Mt,compressedTexImage3D:Et,texImage2D:K,texImage3D:be,pixelStorei:De,getParameter:he,updateUBOMapping:Y,uniformBlockBinding:Pe,texStorage2D:N,texStorage3D:w,texSubImage2D:Te,texSubImage3D:Xt,compressedTexSubImage2D:ct,compressedTexSubImage3D:je,scissor:Ue,viewport:ce,reset:Je}}function G2(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,m=new FinalizationRegistry(N=>g.delete(N)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,w){return p?new OffscreenCanvas(N,w):Ho("canvas")}function v(N,w,K){let be=1,he=je(N);if((he.width>K||he.height>K)&&(be=K/Math.max(he.width,he.height)),be<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let De=Math.floor(be*he.width),Ue=Math.floor(be*he.height);h===void 0&&(h=x(De,Ue));let ce=w?x(De,Ue):h;return ce.width=De,ce.height=Ue,ce.getContext("2d").drawImage(N,0,0,De,Ue),xt("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+De+"x"+Ue+")."),ce}else return"data"in N&&xt("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),N;return N}function b(N){return N.type===hi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function M(N){s.generateMipmap(N)}function T(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(N,w,K,be,he,De=!1){if(N!==null){if(s[N]!==void 0)return s[N];xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Ue;be&&(Ue=e.get("EXT_texture_norm16"),Ue||xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=w;if(w===s.RED&&(K===s.FLOAT&&(ce=s.R32F),K===s.HALF_FLOAT&&(ce=s.R16F),K===s.UNSIGNED_BYTE&&(ce=s.R8),K===s.UNSIGNED_SHORT&&Ue&&(ce=Ue.R16_EXT),K===s.SHORT&&Ue&&(ce=Ue.R16_SNORM_EXT)),w===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(ce=s.R8UI),K===s.UNSIGNED_SHORT&&(ce=s.R16UI),K===s.UNSIGNED_INT&&(ce=s.R32UI),K===s.BYTE&&(ce=s.R8I),K===s.SHORT&&(ce=s.R16I),K===s.INT&&(ce=s.R32I)),w===s.RG&&(K===s.FLOAT&&(ce=s.RG32F),K===s.HALF_FLOAT&&(ce=s.RG16F),K===s.UNSIGNED_BYTE&&(ce=s.RG8),K===s.UNSIGNED_SHORT&&Ue&&(ce=Ue.RG16_EXT),K===s.SHORT&&Ue&&(ce=Ue.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(K===s.UNSIGNED_BYTE&&(ce=s.RG8UI),K===s.UNSIGNED_SHORT&&(ce=s.RG16UI),K===s.UNSIGNED_INT&&(ce=s.RG32UI),K===s.BYTE&&(ce=s.RG8I),K===s.SHORT&&(ce=s.RG16I),K===s.INT&&(ce=s.RG32I)),w===s.RGB_INTEGER&&(K===s.UNSIGNED_BYTE&&(ce=s.RGB8UI),K===s.UNSIGNED_SHORT&&(ce=s.RGB16UI),K===s.UNSIGNED_INT&&(ce=s.RGB32UI),K===s.BYTE&&(ce=s.RGB8I),K===s.SHORT&&(ce=s.RGB16I),K===s.INT&&(ce=s.RGB32I)),w===s.RGBA_INTEGER&&(K===s.UNSIGNED_BYTE&&(ce=s.RGBA8UI),K===s.UNSIGNED_SHORT&&(ce=s.RGBA16UI),K===s.UNSIGNED_INT&&(ce=s.RGBA32UI),K===s.BYTE&&(ce=s.RGBA8I),K===s.SHORT&&(ce=s.RGBA16I),K===s.INT&&(ce=s.RGBA32I)),w===s.RGB&&(K===s.UNSIGNED_SHORT&&Ue&&(ce=Ue.RGB16_EXT),K===s.SHORT&&Ue&&(ce=Ue.RGB16_SNORM_EXT),K===s.UNSIGNED_INT_5_9_9_9_REV&&(ce=s.RGB9_E5),K===s.UNSIGNED_INT_10F_11F_11F_REV&&(ce=s.R11F_G11F_B10F)),w===s.RGBA){let Y=De?ko:Ut.getTransfer(he);K===s.FLOAT&&(ce=s.RGBA32F),K===s.HALF_FLOAT&&(ce=s.RGBA16F),K===s.UNSIGNED_BYTE&&(ce=Y===Zt?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT&&Ue&&(ce=Ue.RGBA16_EXT),K===s.SHORT&&Ue&&(ce=Ue.RGBA16_SNORM_EXT),K===s.UNSIGNED_SHORT_4_4_4_4&&(ce=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(ce=s.RGB5_A1)}return(ce===s.R16F||ce===s.R32F||ce===s.RG16F||ce===s.RG32F||ce===s.RGBA16F||ce===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function _(N,w){let K;return N?w===null||w===ls||w===Xr?K=s.DEPTH24_STENCIL8:w===hi?K=s.DEPTH32F_STENCIL8:w===ja&&(K=s.DEPTH24_STENCIL8,xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ls||w===Xr?K=s.DEPTH_COMPONENT24:w===hi?K=s.DEPTH_COMPONENT32F:w===ja&&(K=s.DEPTH_COMPONENT16),K}function S(N,w){return b(N)===!0||N.isFramebufferTexture&&N.minFilter!==mn&&N.minFilter!==$n?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function C(N){let w=new WeakRef(N);n.get(N).__ref=w,g.add(w),m.register(N,w,w)}function I(N){let w=n.get(N).__ref;w!==void 0&&(g.delete(w),m.unregister(w))}function R(N){L(N.target)}function U(N){P(N.target)}function L(N){N.removeEventListener("dispose",R),I(N),X(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&d.delete(N)}function P(N){N.removeEventListener("dispose",U),I(N),j(N)}function H(){for(let N of g){let w=N.deref();w!==void 0&&(w.isRenderTarget===!0?P(w):L(w))}g.clear(),d.clear()}function X(N){let w=n.get(N);if(w.__webglInit===void 0)return;let K=N.source,be=f.get(K);if(be){let he=be[w.__cacheKey];he.usedTimes--,he.usedTimes===0&&G(N),Object.keys(be).length===0&&f.delete(K)}n.remove(N)}function G(N){let w=n.get(N);s.deleteTexture(w.__webglTexture);let K=N.source,be=f.get(K);delete be[w.__cacheKey],a.memory.textures--}function j(N){let w=n.get(N);w.__depthDisposeCallback&&w.__depthDisposeCallback();let K=N.depthTexture;if(K&&K.renderTarget===N&&L(K),N.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(w.__webglFramebuffer[he]))for(let De=0;De<w.__webglFramebuffer[he].length;De++)s.deleteFramebuffer(w.__webglFramebuffer[he][De]);else s.deleteFramebuffer(w.__webglFramebuffer[he]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[he])}else{if(Array.isArray(w.__webglFramebuffer))for(let he=0;he<w.__webglFramebuffer.length;he++)s.deleteFramebuffer(w.__webglFramebuffer[he]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let he=0;he<w.__webglColorRenderbuffer.length;he++)w.__webglColorRenderbuffer[he]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[he]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let be=N.textures;for(let he=0,De=be.length;he<De;he++){let Ue=n.get(be[he]);Ue.__webglTexture&&(s.deleteTexture(Ue.__webglTexture),a.memory.textures--),n.remove(be[he])}n.remove(N)}let J=0;function ee(){J=0}function ve(){return J}function le(N){J=N}function Ge(){let N=J;return N>=i.maxTextures&&xt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),J+=1,N}function W(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.mipmapsAutoUpdate),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function me(N,w){let K=n.get(N);if(N.isVideoTexture&&Xt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&K.__version!==N.version){let be=N.image;if(be===null)xt("WebGLRenderer: Texture marked for update but no image data found.");else if(be.complete===!1)xt("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(K,N,w);return}}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+w)}function Me(N,w){let K=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){ie(K,N,w);return}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+w)}function ze(N,w){let K=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){ie(K,N,w);return}t.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+w)}function fe(N,w){let K=n.get(N);if(N.version>0&&K.__version!==N.version){Ie(K,N,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+w)}let Ve={[Uc]:s.REPEAT,[gs]:s.CLAMP_TO_EDGE,[Oc]:s.MIRRORED_REPEAT},yt={[mn]:s.NEAREST,[du]:s.NEAREST_MIPMAP_NEAREST,[zd]:s.NEAREST_MIPMAP_LINEAR,[$n]:s.LINEAR,[Gm]:s.LINEAR_MIPMAP_NEAREST,[Wr]:s.LINEAR_MIPMAP_LINEAR},st={[qm]:s.NEVER,[$d]:s.ALWAYS,[Ym]:s.LESS,[qd]:s.LEQUAL,[$m]:s.EQUAL,[Yd]:s.GEQUAL,[Zm]:s.GREATER,[Jm]:s.NOTEQUAL};function ge(N,w){let K=w.magFilter,be=w.minFilter;if(w.type===hi&&w.format!==xs&&w.format!==Rs&&e.has("OES_texture_float_linear")===!1&&((K!==mn||be!==mn&&be!==du)&&_s("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=mn,be=be!==mn&&be!==$n&&w.mipmaps.length>0?du:mn),s.texParameteri(N,s.TEXTURE_WRAP_S,Ve[w.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,Ve[w.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,Ve[w.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,yt[K]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,yt[be]),w.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,st[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===mn||w.minFilter!==zd&&w.minFilter!==Wr||w.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");s.texParameterf(N,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Q(N,w){let K=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",R),C(w));let be=w.source,he=f.get(be);he===void 0&&(he={},f.set(be,he));let De=W(w);if(De!==N.__cacheKey){he[De]===void 0&&(he[De]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,K=!0),he[De].usedTimes++;let Ue=he[N.__cacheKey];Ue!==void 0&&(he[N.__cacheKey].usedTimes--,Ue.usedTimes===0&&G(w)),N.__cacheKey=De,N.__webglTexture=he[De].texture}return K}function q(N,w,K){return Math.floor(Math.floor(N/K)/w)}function ae(N,w,K,be){let De=N.updateRanges;if(De.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,K,be,w.data);else{De.sort((Je,B)=>Je.start-B.start);let Ue=0;for(let Je=1;Je<De.length;Je++){let B=De[Ue],re=De[Je],_e=B.start+B.count,Ce=q(re.start,w.width,4),Ne=q(B.start,w.width,4);re.start<=_e+1&&Ce===Ne&&q(re.start+re.count-1,w.width,4)===Ce?B.count=Math.max(B.count,re.start+re.count-B.start):(++Ue,De[Ue]=re)}De.length=Ue+1;let ce=t.getParameter(s.UNPACK_ROW_LENGTH),Y=t.getParameter(s.UNPACK_SKIP_PIXELS),Pe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let Je=0,B=De.length;Je<B;Je++){let re=De[Je],_e=Math.floor(re.start/4),Ce=Math.ceil(re.count/4),Ne=_e%w.width,Fe=Math.floor(_e/w.width),ot=Ce,xe=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(s.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(s.TEXTURE_2D,0,Ne,Fe,ot,xe,K,be,w.data)}N.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ce),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(s.UNPACK_SKIP_ROWS,Pe)}}function ie(N,w,K){let be=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(be=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(be=s.TEXTURE_3D);let he=Q(N,w),De=w.source;t.bindTexture(be,N.__webglTexture,s.TEXTURE0+K);let Ue=n.get(De);if(De.version!==Ue.__version||he===!0){if(t.activeTexture(s.TEXTURE0+K),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let xe=Ut.getPrimaries(Ut.workingColorSpace),lt=w.colorSpace===Ks?null:Ut.getPrimaries(w.colorSpace),Be=w.colorSpace===Ks||xe===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let Y=v(w.image,!1,i.maxTextureSize);Y=ct(w,Y);let Pe=r.convert(w.format,w.colorSpace),Je=r.convert(w.type),B=E(w.internalFormat,Pe,Je,w.normalized,w.colorSpace,w.isVideoTexture);ge(be,w);let re,_e=w.mipmaps,Ce=w.isVideoTexture!==!0,Ne=Ue.__version===void 0||he===!0,Fe=De.dataReady,ot=S(w,Y);if(w.isDepthTexture)B=_(w.format===Rs,w.type),Ne&&(Ce?t.texStorage2D(s.TEXTURE_2D,1,B,Y.width,Y.height):t.texImage2D(s.TEXTURE_2D,0,B,Y.width,Y.height,0,Pe,Je,null));else if(w.isDataTexture)if(_e.length>0){Ce&&Ne&&t.texStorage2D(s.TEXTURE_2D,ot,B,_e[0].width,_e[0].height);for(let xe=0,lt=_e.length;xe<lt;xe++)re=_e[xe],Ce?Fe&&t.texSubImage2D(s.TEXTURE_2D,xe,0,0,re.width,re.height,Pe,Je,re.data):t.texImage2D(s.TEXTURE_2D,xe,B,re.width,re.height,0,Pe,Je,re.data);w.generateMipmaps=!1}else Ce?(Ne&&t.texStorage2D(s.TEXTURE_2D,ot,B,Y.width,Y.height),Fe&&ae(w,Y,Pe,Je)):t.texImage2D(s.TEXTURE_2D,0,B,Y.width,Y.height,0,Pe,Je,Y.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ce&&Ne&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ot,B,_e[0].width,_e[0].height,Y.depth);for(let xe=0,lt=_e.length;xe<lt;xe++)if(re=_e[xe],w.format!==us)if(Pe!==null)if(Ce){if(Fe)if(w.layerUpdates.size>0){let Be=rf(re.width,re.height,w.format,w.type);for(let ke of w.layerUpdates){let at=re.data.subarray(ke*Be/re.data.BYTES_PER_ELEMENT,(ke+1)*Be/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,ke,re.width,re.height,1,Pe,at)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,0,re.width,re.height,Y.depth,Pe,re.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,xe,B,re.width,re.height,Y.depth,0,re.data,0,0);else xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?Fe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,0,re.width,re.height,Y.depth,Pe,Je,re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,xe,B,re.width,re.height,Y.depth,0,Pe,Je,re.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ce&&Ne&&t.texStorage2D(s.TEXTURE_2D,ot,B,_e[0].width,_e[0].height);for(let xe=0,lt=_e.length;xe<lt;xe++)re=_e[xe],w.format!==us?Pe!==null?Ce?Fe&&t.compressedTexSubImage2D(s.TEXTURE_2D,xe,0,0,re.width,re.height,Pe,re.data):t.compressedTexImage2D(s.TEXTURE_2D,xe,B,re.width,re.height,0,re.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?Fe&&t.texSubImage2D(s.TEXTURE_2D,xe,0,0,re.width,re.height,Pe,Je,re.data):t.texImage2D(s.TEXTURE_2D,xe,B,re.width,re.height,0,Pe,Je,re.data)}else if(w.isDataArrayTexture)if(Ce){if(Ne&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ot,B,Y.width,Y.height,Y.depth),Fe)if(w.layerUpdates.size>0){let xe=rf(Y.width,Y.height,w.format,w.type);for(let lt of w.layerUpdates){let Be=Y.data.subarray(lt*xe/Y.data.BYTES_PER_ELEMENT,(lt+1)*xe/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,lt,Y.width,Y.height,1,Pe,Je,Be)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,Pe,Je,Y.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,B,Y.width,Y.height,Y.depth,0,Pe,Je,Y.data);else if(w.isData3DTexture)Ce?(Ne&&t.texStorage3D(s.TEXTURE_3D,ot,B,Y.width,Y.height,Y.depth),Fe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,Pe,Je,Y.data)):t.texImage3D(s.TEXTURE_3D,0,B,Y.width,Y.height,Y.depth,0,Pe,Je,Y.data);else if(w.isFramebufferTexture){if(Ne)if(Ce)t.texStorage2D(s.TEXTURE_2D,ot,B,Y.width,Y.height);else{let xe=Y.width,lt=Y.height;for(let Be=0;Be<ot;Be++)t.texImage2D(s.TEXTURE_2D,Be,B,xe,lt,0,Pe,Je,null),xe>>=1,lt>>=1}}else if(w.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let xe=s.canvas;if(xe.getAttribute("content")!=="drawable"&&xe.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==xe){xe.appendChild(Y),d.add(w),xe.onpaint=at=>{let At=at.changedElements;for(let Jt of d)At.includes(Jt.image)&&(Jt.needsUpdate=!0)},xe.requestPaint();return}let lt;try{lt=xe.getElementImageDefaultSize(Y)}catch(at){if(at.name!=="InvalidStateError")throw at;xe.requestPaint();return}let Be=Math.ceil(lt.width),ke=Math.ceil(lt.height);if(Be===0||ke===0)return;(Ne||N.__width!==Be||N.__height!==ke)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Be,ke,0,s.RGBA,s.UNSIGNED_BYTE,null),N.__width=Be,N.__height=ke),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Y,{width:Be,height:ke}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(_e.length>0){if(Ce&&Ne){let xe=je(_e[0]);t.texStorage2D(s.TEXTURE_2D,ot,B,xe.width,xe.height)}for(let xe=0,lt=_e.length;xe<lt;xe++)re=_e[xe],Ce?Fe&&t.texSubImage2D(s.TEXTURE_2D,xe,0,0,Pe,Je,re):t.texImage2D(s.TEXTURE_2D,xe,B,Pe,Je,re);w.generateMipmaps=!1}else if(Ce){if(Ne){let xe=je(Y);t.texStorage2D(s.TEXTURE_2D,ot,B,xe.width,xe.height)}Fe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Pe,Je,Y)}else t.texImage2D(s.TEXTURE_2D,0,B,Pe,Je,Y);b(w)&&w.mipmapsAutoUpdate===!0&&M(be),Ue.__version=De.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Ie(N,w,K){if(w.image.length!==6)return;let be=Q(N,w),he=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+K);let De=n.get(he);if(he.version!==De.__version||be===!0){t.activeTexture(s.TEXTURE0+K);let Ue=Ut.getPrimaries(Ut.workingColorSpace),ce=w.colorSpace===Ks?null:Ut.getPrimaries(w.colorSpace),Y=w.colorSpace===Ks||Ue===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let Pe=w.isCompressedTexture||w.image[0].isCompressedTexture,Je=w.image[0]&&w.image[0].isDataTexture,B=[];for(let ke=0;ke<6;ke++)!Pe&&!Je?B[ke]=v(w.image[ke],!0,i.maxCubemapSize):B[ke]=Je?w.image[ke].image:w.image[ke],B[ke]=ct(w,B[ke]);let re=B[0],_e=r.convert(w.format,w.colorSpace),Ce=r.convert(w.type),Ne=E(w.internalFormat,_e,Ce,w.normalized,w.colorSpace),Fe=w.isVideoTexture!==!0,ot=De.__version===void 0||be===!0,xe=he.dataReady,lt=S(w,re);ge(s.TEXTURE_CUBE_MAP,w);let Be;if(w.isDepthTexture){if(Ne=_(w.format===Rs,w.type),ot)if(Fe)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ne,re.width,re.height);else for(let ke=0;ke<6;ke++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ne,re.width,re.height,0,_e,Ce,null)}else if(Pe){Fe&&ot&&t.texStorage2D(s.TEXTURE_CUBE_MAP,lt,Ne,re.width,re.height);for(let ke=0;ke<6;ke++){Be=B[ke].mipmaps;for(let at=0;at<Be.length;at++){let At=Be[at];w.format!==us?_e!==null?Fe?xe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,at,0,0,At.width,At.height,_e,At.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,at,Ne,At.width,At.height,0,At.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,at,0,0,At.width,At.height,_e,Ce,At.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,at,Ne,At.width,At.height,0,_e,Ce,At.data)}}}else{if(Be=w.mipmaps,Fe&&ot){Be.length>0&&lt++;let ke=je(B[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,lt,Ne,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(Je){Fe?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,B[ke].width,B[ke].height,_e,Ce,B[ke].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ne,B[ke].width,B[ke].height,0,_e,Ce,B[ke].data);for(let at=0;at<Be.length;at++){let Jt=Be[at].image[ke].image;Fe?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,at+1,0,0,Jt.width,Jt.height,_e,Ce,Jt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,at+1,Ne,Jt.width,Jt.height,0,_e,Ce,Jt.data)}}else{Fe?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,_e,Ce,B[ke]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ne,_e,Ce,B[ke]);for(let at=0;at<Be.length;at++){let At=Be[at];Fe?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,at+1,0,0,_e,Ce,At.image[ke]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,at+1,Ne,_e,Ce,At.image[ke])}}}b(w)&&w.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),De.__version=he.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Se(N,w,K,be,he,De){let Ue=r.convert(K.format,K.colorSpace),ce=r.convert(K.type),Y=E(K.internalFormat,Ue,ce,K.normalized,K.colorSpace),Pe=n.get(w),Je=n.get(K);if(Je.__renderTarget=w,!Pe.__hasExternalTextures){let B=Math.max(1,w.width>>De),re=Math.max(1,w.height>>De);he===s.TEXTURE_3D||he===s.TEXTURE_2D_ARRAY?t.texImage3D(he,De,Y,B,re,w.depth,0,Ue,ce,null):t.texImage2D(he,De,Y,B,re,0,Ue,ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,N),Te(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,be,he,Je.__webglTexture,0,Et(w)):(he===s.TEXTURE_2D||he>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,be,he,Je.__webglTexture,De),t.bindFramebuffer(s.FRAMEBUFFER,null)}function We(N,w,K){if(s.bindRenderbuffer(s.RENDERBUFFER,N),w.depthBuffer){let be=w.depthTexture,he=be&&be.isDepthTexture?be.type:null,De=_(w.stencilBuffer,he),Ue=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Te(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et(w),De,w.width,w.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et(w),De,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,De,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ue,s.RENDERBUFFER,N)}else{let be=w.textures;for(let he=0;he<be.length;he++){let De=be[he],Ue=r.convert(De.format,De.colorSpace),ce=r.convert(De.type),Y=E(De.internalFormat,Ue,ce,De.normalized,De.colorSpace);Te(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et(w),Y,w.width,w.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et(w),Y,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Y,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ye(N,w,K){let be=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=n.get(w.depthTexture);he.__renderTarget=w;let De=be?w.depthTexture.image[0]:w.depthTexture.image;(!he.__webglTexture||De.width!==w.width||De.height!==w.height)&&(De.width=w.width,De.height=w.height,w.depthTexture.needsUpdate=!0),be?fe(w.depthTexture,0):me(w.depthTexture,0);let Ue=he.__webglTexture,ce=Et(w),Y=be?s.TEXTURE_CUBE_MAP_POSITIVE_X+K:s.TEXTURE_2D,Pe=w.depthTexture.format===Rs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===xs)Te(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pe,Y,Ue,0,ce):s.framebufferTexture2D(s.FRAMEBUFFER,Pe,Y,Ue,0);else if(w.depthTexture.format===Rs)Te(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pe,Y,Ue,0,ce):s.framebufferTexture2D(s.FRAMEBUFFER,Pe,Y,Ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(N){let w=n.get(N),K=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let be=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),be){let he=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,be.removeEventListener("dispose",he)};be.addEventListener("dispose",he),w.__depthDisposeCallback=he}w.__boundDepthTexture=be}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(K)for(let be=0;be<6;be++)Ye(w.__webglFramebuffer[be],N,be);else N.texture.mipmaps.length>0?Ye(w.__webglFramebuffer[0],N,0):Ye(w.__webglFramebuffer,N,0);else if(K){w.__webglDepthbuffer=[];for(let be=0;be<6;be++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[be]),w.__webglDepthbuffer[be]===void 0)w.__webglDepthbuffer[be]=s.createRenderbuffer(),We(w.__webglDepthbuffer[be],N,!1);else{let he=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,De=w.__webglDepthbuffer[be];s.bindRenderbuffer(s.RENDERBUFFER,De),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,De)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),We(w.__webglDepthbuffer,N,!1);else{let he=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,De=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,De),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,De)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function pt(N,w,K){let be=n.get(N);w!==void 0&&Se(be.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&tt(N)}function _t(N){let w=N.texture,K=n.get(N),be=n.get(w);N.addEventListener("dispose",U),C(N);let he=N.textures,De=N.isWebGLCubeRenderTarget===!0,Ue=he.length>1;if(Ue||(be.__webglTexture===void 0&&(be.__webglTexture=s.createTexture()),be.__version=w.version,a.memory.textures++),De){K.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(w.mipmaps.length>0){K.__webglFramebuffer[ce]=[];for(let Y=0;Y<w.mipmaps.length;Y++)K.__webglFramebuffer[ce][Y]=s.createFramebuffer()}else K.__webglFramebuffer[ce]=s.createFramebuffer()}else{if(w.mipmaps.length>0){K.__webglFramebuffer=[];for(let ce=0;ce<w.mipmaps.length;ce++)K.__webglFramebuffer[ce]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(Ue)for(let ce=0,Y=he.length;ce<Y;ce++){let Pe=n.get(he[ce]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=s.createTexture(),a.memory.textures++)}if(N.samples>0&&Te(N)===!1){K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ce=0;ce<he.length;ce++){let Y=he[ce];K.__webglColorRenderbuffer[ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[ce]);let Pe=r.convert(Y.format,Y.colorSpace),Je=r.convert(Y.type),B=E(Y.internalFormat,Pe,Je,Y.normalized,Y.colorSpace,N.isXRRenderTarget===!0),re=Et(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,re,B,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,K.__webglColorRenderbuffer[ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),We(K.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(De){t.bindTexture(s.TEXTURE_CUBE_MAP,be.__webglTexture),ge(s.TEXTURE_CUBE_MAP,w);for(let ce=0;ce<6;ce++)if(w.mipmaps.length>0)for(let Y=0;Y<w.mipmaps.length;Y++)Se(K.__webglFramebuffer[ce][Y],N,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Y);else Se(K.__webglFramebuffer[ce],N,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);b(w)?M(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Ue){for(let ce=0,Y=he.length;ce<Y;ce++){let Pe=he[ce],Je=n.get(Pe),B=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(B=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(B,Je.__webglTexture),ge(B,Pe),Se(K.__webglFramebuffer,N,Pe,s.COLOR_ATTACHMENT0+ce,B,0),b(Pe)&&M(B)}t.unbindTexture()}else{let ce=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ce=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,be.__webglTexture),ge(ce,w),w.mipmaps.length>0)for(let Y=0;Y<w.mipmaps.length;Y++)Se(K.__webglFramebuffer[Y],N,w,s.COLOR_ATTACHMENT0,ce,Y);else Se(K.__webglFramebuffer,N,w,s.COLOR_ATTACHMENT0,ce,0);b(w)?M(ce):w.mipmaps.length>0&&s.texParameteri(ce,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&tt(N)}function V(N){let w=N.textures;for(let K=0,be=w.length;K<be;K++){let he=w[K];if(b(he)&&he.mipmapsAutoUpdate===!0){let De=T(N),Ue=n.get(he).__webglTexture;t.bindTexture(De,Ue),M(De),t.unbindTexture()}}}let Lt=[];function Mt(N){if(N.samples>0){if(Te(N)===!1){let w=N.textures,K=N.width,be=N.height,he=s.COLOR_BUFFER_BIT,De=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ue=n.get(N),ce=w.length>1;if(ce)for(let Pe=0;Pe<w.length;Pe++)t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Pe=0;Pe<w.length;Pe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(he|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(he|=s.STENCIL_BUFFER_BIT)),ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[Pe]);let Je=n.get(w[Pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Je,0)}s.blitFramebuffer(0,0,K,be,0,0,K,be,he,s.NEAREST),l===!0&&(Lt.length=0,Lt.push(s.COLOR_ATTACHMENT0+Pe),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Lt.push(De),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ce)for(let Pe=0;Pe<w.length;Pe++){t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[Pe]);let Je=n.get(w[Pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,Je,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let w=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Et(N){return Math.min(i.maxSamples,N.samples)}function Te(N){let w=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Xt(N){let w=a.render.frame;u.get(N)!==w&&(u.set(N,w),N.update())}function ct(N,w){let K=N.colorSpace,be=N.format,he=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||K!==zo&&K!==Ks&&(Ut.getTransfer(K)===Zt?(be!==us||he!==vi)&&xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):vt("WebGLTextures: Unsupported texture color space:",K)),w}function je(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Ge,this.resetTextureUnits=ee,this.getTextureUnits=ve,this.setTextureUnits=le,this.setTexture2D=me,this.setTexture2DArray=Me,this.setTexture3D=ze,this.setTextureCube=fe,this.rebindTextures=pt,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Te,this.dispose=H}function V2(s,e){function t(n,i=Ks){let r,a=Ut.getTransfer(i);if(n===vi)return s.UNSIGNED_BYTE;if(n===pu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===mu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Gd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Vd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===kd)return s.BYTE;if(n===Hd)return s.SHORT;if(n===ja)return s.UNSIGNED_SHORT;if(n===fu)return s.INT;if(n===ls)return s.UNSIGNED_INT;if(n===hi)return s.FLOAT;if(n===cs)return s.HALF_FLOAT;if(n===Wd)return s.ALPHA;if(n===Xd)return s.RGB;if(n===us)return s.RGBA;if(n===xs)return s.DEPTH_COMPONENT;if(n===Rs)return s.DEPTH_STENCIL;if(n===gu)return s.RED;if(n===_u)return s.RED_INTEGER;if(n===yr)return s.RG;if(n===xu)return s.RG_INTEGER;if(n===vu)return s.RGBA_INTEGER;if(n===pl||n===ml||n===gl||n===_l)if(a===Zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ml)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_l)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yu||n===Mu||n===Su||n===bu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Su)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Eu||n===Tu||n===wu||n===Au||n===Ru||n===xl||n===Cu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Eu||n===Tu)return a===Zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wu)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Au)return r.COMPRESSED_R11_EAC;if(n===Ru)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xl)return r.COMPRESSED_RG11_EAC;if(n===Cu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pu||n===Iu||n===Lu||n===Du||n===Nu||n===Fu||n===Uu||n===Ou||n===Bu||n===zu||n===ku||n===Hu||n===Gu||n===Vu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pu)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Iu)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lu)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Du)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nu)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fu)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uu)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ou)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bu)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zu)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ku)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hu)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gu)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vu)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wu||n===Xu||n===qu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wu)return a===Zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yu||n===$u||n===vl||n===Zu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$u)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var W2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X2=`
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

}`,yf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ko(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Di({vertexShader:W2,fragmentShader:X2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mf=class extends vs{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,m=typeof XRWebGLBinding<"u",p=new yf,x={},v=t.getContextAttributes(),b=null,M=null,T=[],E=[],_=new Re,S=null,C=null,I=new Yn;I.viewport=new tn;let R=new Yn;R.viewport=new tn;let U=[I,R],L=new cu,P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let me=T[W];return me===void 0&&(me=new Oa,T[W]=me),me.getTargetRaySpace()},this.getControllerGrip=function(W){let me=T[W];return me===void 0&&(me=new Oa,T[W]=me),me.getGripSpace()},this.getHand=function(W){let me=T[W];return me===void 0&&(me=new Oa,T[W]=me),me.getHandSpace()};function X(W){let me=E.indexOf(W.inputSource);if(me===-1)return;let Me=T[me];Me!==void 0&&(Me.update(W.inputSource,W.frame,c||a),Me.dispatchEvent({type:W.type,data:W.inputSource}))}function G(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",j);for(let W=0;W<T.length;W++){let me=E[W];me!==null&&(E[W]=null,T[W].disconnect(me))}P=null,H=null,p.reset();for(let W in x)delete x[W];if(e.setRenderTarget(b),f=null,h=null,d=null,i=null,M=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),C!==null){let W=C.camera;W.fov=C.fov,W.zoom=C.zoom,W.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&m&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",G),i.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,ze=null,fe=null;v.depth&&(fe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=v.stencil?Rs:xs,ze=v.stencil?Xr:ls);let Ve={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ve),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Pi(h.textureWidth,h.textureHeight,{format:us,type:vi,depthTexture:new $s(h.textureWidth,h.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Me={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Me),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Pi(f.framebufferWidth,f.framebufferHeight,{format:us,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ge.setContext(i),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(W){for(let me=0;me<W.removed.length;me++){let Me=W.removed[me],ze=E.indexOf(Me);ze>=0&&(E[ze]=null,T[ze].disconnect(Me))}for(let me=0;me<W.added.length;me++){let Me=W.added[me],ze=E.indexOf(Me);if(ze===-1){for(let Ve=0;Ve<T.length;Ve++)if(Ve>=E.length){E.push(Me),ze=Ve;break}else if(E[Ve]===null){E[Ve]=Me,ze=Ve;break}if(ze===-1)break}let fe=T[ze];fe&&fe.connect(Me)}}function J(W,me){me===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(me.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let me=W.near,Me=W.far;p.texture!==null&&(p.depthNear>0&&(me=p.depthNear),p.depthFar>0&&(Me=p.depthFar)),L.near=R.near=I.near=me,L.far=R.far=I.far=Me,(P!==L.near||H!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),P=L.near,H=L.far),L.layers.mask=W.layers.mask|6,I.layers.mask=L.layers.mask&-5,R.layers.mask=L.layers.mask&-3;let ze=W.parent,fe=L.cameras;J(L,ze);for(let Ve=0;Ve<fe.length;Ve++)J(fe[Ve],ze);L.projectionMatrix.copy(I.projectionMatrix),L.projectionMatrixInverse.copy(I.projectionMatrixInverse),C===null&&W.isPerspectiveCamera&&(C={camera:W,fov:W.fov,zoom:W.zoom}),ee(W,L,ze)};function ee(W,me,Me){Me===null?W.matrix.copy(me.matrixWorld):(W.matrix.copy(Me.matrixWorld),W.matrix.invert(),W.matrix.multiply(me.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(me.projectionMatrix),W.projectionMatrixInverse.copy(me.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Fa*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(W){l=W,h!==null&&(h.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(W){return x[W]};let ve=null;function le(W,me){if(u=me.getViewerPose(c||a),g=me,u!==null){let Me=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ze=!1;Me.length!==L.cameras.length&&(L.cameras.length=0,ze=!0);for(let st=0;st<Me.length;st++){let ge=Me[st],Q=null;if(f!==null)Q=f.getViewport(ge);else{let ae=d.getViewSubImage(h,ge);Q=ae.viewport,st===0&&(e.setRenderTargetTextures(M,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(M))}let q=U[st];q===void 0&&(q=new Yn,q.layers.enable(st),q.viewport=new tn,U[st]=q),q.matrix.fromArray(ge.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(ge.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(Q.x,Q.y,Q.width,Q.height),st===0&&(L.matrix.copy(q.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ze===!0&&L.cameras.push(q)}let fe=i.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){d=n.getBinding();let st=d.getDepthInformation(Me[0]);st&&st.isValid&&st.texture&&p.init(st,i.renderState)}if(fe&&fe.includes("camera-access")&&m){e.state.unbindTexture(),d=n.getBinding();for(let st=0;st<Me.length;st++){let ge=Me[st].camera;if(ge){let Q=x[ge];Q||(Q=new Ko,x[ge]=Q);let q=d.getCameraImage(ge);Q.sourceTexture=q}}}}for(let Me=0;Me<T.length;Me++){let ze=E[Me],fe=T[Me];ze!==null&&fe!==void 0&&fe.update(ze,me,c||a)}ve&&ve(W,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),g=null}let Ge=new I0;Ge.setAnimationLoop(le),this.setAnimationLoop=function(W){ve=W},this.dispose=function(){}}},q2=new Wt,H0=new St;H0.set(-1,0,0,0,1,0,0,0,1);function Y2(s,e){function t(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function n(p,x){x.color.getRGB(p.fogColor.value,tf(s)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function i(p,x,v,b,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),d(p,x)):x.isMeshPhongMaterial?(r(p,x),u(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),h(p,x),x.isMeshPhysicalMaterial&&f(p,x,M)):x.isMeshMatcapMaterial?(r(p,x),g(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),m(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(a(p,x),x.isLineDashedMaterial&&o(p,x)):x.isPointsMaterial?l(p,x,v,b):x.isSpriteMaterial?c(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,t(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===ui&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,t(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===ui&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,t(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,t(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let v=e.get(x),b=v.envMap,M=v.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(q2.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(H0),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,p.aoMapTransform))}function a(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform))}function o(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function l(p,x,v,b){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*v,p.scale.value=b*.5,x.map&&(p.map.value=x.map,t(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function c(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function u(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function d(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function h(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function f(p,x,v){p.ior.value=x.ior,x.diffuseRoughness>0&&(p.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ui&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,x){x.matcap&&(p.matcap.value=x.matcap)}function m(p,x){let v=e.get(x).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $2(s,e,t,n){let i={},r={};function a(v,b){let M=b.program;n.uniformBlockBinding(v,M,i[v.id])}function o(v,b){let M=i[v.id];M===void 0&&(g(v),M=l(v),i[v.id]=M,v.addEventListener("dispose",p));let T=b.program;n.updateUBOMapping(v,T);let E=e.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){let b=s.createBuffer(),M=v.__size,T=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,M,T),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(v){let b=i[v.id],M=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let E=0,_=M.length;E<_;E++){let S=M[E];if(Array.isArray(S))for(let C=0,I=S.length;C<I;C++)u(S[C],E,C,T);else u(S,E,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(v,b,M,T){if(h(v,b,M,T)===!0){let E=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let C=0;C<_.length;C++){let I=_[C],R=m(I,!0);d(I,v.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,v.__data)}}function d(v,b,M){typeof v=="number"||typeof v=="boolean"?b[M]=v:v.isMatrix3?(b[M]=v.elements[0],b[M+1]=v.elements[1],b[M+2]=v.elements[2],b[M+3]=0,b[M+4]=v.elements[3],b[M+5]=v.elements[4],b[M+6]=v.elements[5],b[M+7]=0,b[M+8]=v.elements[6],b[M+9]=v.elements[7],b[M+10]=v.elements[8],b[M+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-M),M):v.toArray(b,M)}function h(v,b,M,T){let E=v.value,_=b+"_"+M;if(Array.isArray(E)){T[_]===void 0&&(T[_]=[]);let S=T[_],C=!1;for(let I=0;I<E.length;I++)f(E[I],S,I)===!0&&(C=!0);return C}return f(E,T,_)}function f(v,b,M){if(b[M]===void 0)return typeof v=="number"||typeof v=="boolean"?b[M]=v:ArrayBuffer.isView(v)?b[M]=v.slice():b[M]=v.clone(),!0;{let T=b[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return b[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function g(v){let b=v.uniforms,M=0,T=16;for(let _=0,S=b.length;_<S;_++){let C=Array.isArray(b[_])?b[_]:[b[_]];for(let I=0,R=C.length;I<R;I++){let U=C[I],L=Array.isArray(U.value)?U.value:[U.value],P=Array.isArray(b[_])||Array.isArray(U.value),H=M;for(let G=0,j=L.length;G<j;G++){let J=L[G],ee=m(J,P),ve=M%T,le=ve%ee.boundary,Ge=ve+le;M+=le,Ge!==0&&T-Ge<ee.storage&&(M+=T-Ge),G===0&&(H=M),M+=ee.storage}let X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((M-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}let E=M%T;return E>0&&(M+=T-E),v.__size=M,v.__cache={},this}function m(v,b){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):xt("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){let b=v.target;b.removeEventListener("dispose",p),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function x(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:x}}var Z2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cs=null;function J2(){return Cs===null&&(Cs=new qo(Z2,16,16,yr,cs),Cs.name="DFG_LUT",Cs.minFilter=$n,Cs.magFilter=$n,Cs.wrapS=gs,Cs.wrapT=gs,Cs.generateMipmaps=!1,Cs.needsUpdate=!0),Cs}var to=class{constructor(e={}){let{canvas:t=Km(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=vi}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let m=f,p=new Set([vu,xu,_u]),x=new Set([vi,ls,ja,Xr,pu,mu]),v=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,E=null,_=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=As,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,R=!1,U=null,L=null,P=null,H=null;this._outputColorSpace=un;let X=0,G=0,j=null,J=-1,ee=null,ve=new tn,le=new tn,Ge=null,W=new bt(0),me=0,Me=t.width,ze=t.height,fe=1,Ve=null,yt=null,st=new tn(0,0,Me,ze),ge=new tn(0,0,Me,ze),Q=!1,q=new dr,ae=new Gc,ie=!1,Ie=!1,Se=new Wt,We=new k,Ye=new tn,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function _t(){return j===null?fe:1}let V=n;function Lt(y,A){return t.getContext(y,A)}let Mt,Et,Te,Xt,ct,je,N,w,K,be,he,De,Ue,ce,Y,Pe,Je,B,re,_e,Ce,Ne,Fe;try{let y={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",lt,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",ke,!1),V===null){let A="webgl2";if(V=Lt(A,y),V===null)throw Lt(A)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(y){throw t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),vt("WebGLRenderer: "+y.message),y}function ot(){Mt=new oM(V),Mt.init(),Ce=new V2(V,Mt),Et=new Jy(V,Mt,e,Ce),Te=new H2(V,Mt),Et.reversedDepthBuffer&&h&&Te.buffers.depth.setReversed(!0),L=V.createFramebuffer(),P=V.createFramebuffer(),H=V.createFramebuffer(),Xt=new uM(V),ct=new A2,je=new G2(V,Mt,Te,ct,Et,Ce,Xt),N=new aM(I),w=new cx(V),Ne=new $y(V,w),K=new lM(V,w,Xt,Ne),be=new dM(V,K,w,Ne,Xt),B=new hM(V,Et,je),Y=new Ky(ct),he=new w2(I,N,Mt,Et,Ne,Y),De=new Y2(I,ct),Ue=new C2,ce=new F2(Mt),Je=new Yy(I,N,Te,be,g,l),Pe=new k2(I,be,Et),Fe=new $2(V,Xt,Et,Te),re=new Zy(V,Mt,Xt),_e=new cM(V,Mt,Xt),Xt.programs=he.programs,I.capabilities=Et,I.extensions=Mt,I.properties=ct,I.renderLists=Ue,I.shadowMap=Pe,I.state=Te,I.info=Xt}m!==vi&&(C=new pM(m,t.width,t.height,o,i,r));let xe=new Mf(I,V);this.xr=xe,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let y=Mt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Mt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(y){y===void 0||y===fe||(fe=y,this.setSize(Me,ze,!1))},this.getSize=function(y){return y.set(Me,ze)},this.setSize=function(y,A,O=!0){if(xe.isPresenting){xt("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=y,ze=A,t.width=Math.floor(y*fe),t.height=Math.floor(A*fe),O===!0&&(t.style.width=y+"px",t.style.height=A+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,y,A)},this.getDrawingBufferSize=function(y){return y.set(Me*fe,ze*fe).floor()},this.setDrawingBufferSize=function(y,A,O){Me=y,ze=A,fe=O,t.width=Math.floor(y*O),t.height=Math.floor(A*O),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,y,A)},this.setEffects=function(y){if(m===vi){vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let A=0;A<y.length;A++)if(y[A].isOutputPass===!0){xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ve)},this.getViewport=function(y){return y.copy(st)},this.setViewport=function(y,A,O,D){y.isVector4?st.set(y.x,y.y,y.z,y.w):st.set(y,A,O,D),Te.viewport(ve.copy(st).multiplyScalar(_t()).round())},this.getScissor=function(y){return y.copy(ge)},this.setScissor=function(y,A,O,D){y.isVector4?ge.set(y.x,y.y,y.z,y.w):ge.set(y,A,O,D),Te.scissor(le.copy(ge).multiplyScalar(_t()).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(y){Te.setScissorTest(Q=y)},this.setOpaqueSort=function(y){Ve=y},this.setTransparentSort=function(y){yt=y},this.getClearColor=function(y){return y.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(y=!0,A=!0,O=!0){let D=0;if(y){let z=!1;if(j!==null){let pe=j.texture.format;z=p.has(pe)}if(z){let pe=j.texture.type,we=x.has(pe),Ee=Je.getClearColor(),Le=Je.getClearAlpha(),Ae=Ee.r,Z=Ee.g,ue=Ee.b;we?(v[0]=Ae,v[1]=Z,v[2]=ue,v[3]=Le,V.clearBufferuiv(V.COLOR,0,v)):(b[0]=Ae,b[1]=Z,b[2]=ue,b[3]=Le,V.clearBufferiv(V.COLOR,0,b))}else D|=V.COLOR_BUFFER_BIT}A&&(D|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),O&&(D|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D!==0&&V.clear(D)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),U=y},this.dispose=function(){t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),C!==null&&C.dispose(),Je.dispose(),Ue.dispose(),ce.dispose(),je.dispose(),ct.dispose(),N.dispose(),be.dispose(),K.dispose(),Ne.dispose(),Fe.dispose(),he.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Ai),xe.removeEventListener("sessionend",mi),Hn.stop()};function lt(y){y.preventDefault(),Go("WebGLRenderer: Context Lost."),R=!0}function Be(){Go("WebGLRenderer: Context Restored."),R=!1;let y=Xt.autoReset,A=Pe.enabled,O=Pe.autoUpdate,D=Pe.needsUpdate,z=Pe.type;ot(),Xt.autoReset=y,Pe.enabled=A,Pe.autoUpdate=O,Pe.needsUpdate=D,Pe.type=z}function ke(y){vt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function at(y){let A=y.target;A.removeEventListener("dispose",at),At(A)}function At(y){Jt(y),ct.remove(y)}function Jt(y){let A=ct.get(y).programs;A!==void 0&&(A.forEach(function(O){he.releaseProgram(O)}),(y.isShaderMaterial||y.isNodeMaterial)&&he.releaseShaderCache(y))}this.renderBufferDirect=function(y,A,O,D,z,pe){A===null&&(A=tt);let we=z.isMesh&&z.matrixWorld.determinantAffine()<0,Ee=Kt(y,A,O,D,z);Te.setMaterial(D,we);let Le=O.index,Ae=1;if(D.wireframe===!0){if(Le=K.getWireframeAttribute(O),Le===void 0)return;Ae=2}let Z=O.drawRange,ue=O.attributes.position,ne=Z.start*Ae,Oe=(Z.start+Z.count)*Ae;pe!==null&&(ne=Math.max(ne,pe.start*Ae),Oe=Math.min(Oe,(pe.start+pe.count)*Ae)),Le!==null?(ne=Math.max(ne,0),Oe=Math.min(Oe,Le.count)):ue!=null&&(ne=Math.max(ne,0),Oe=Math.min(Oe,ue.count));let Ke=Oe-ne;if(Ke<0||Ke===1/0)return;Ne.setup(z,D,Ee,O,Le);let rt,mt=re;if(Le!==null&&(rt=w.get(Le),mt=_e,mt.setIndex(rt)),z.isMesh)D.wireframe===!0?(Te.setLineWidth(D.wireframeLinewidth*_t()),mt.setMode(V.LINES)):mt.setMode(V.TRIANGLES);else if(z.isLine){let jt=D.linewidth;jt===void 0&&(jt=1),Te.setLineWidth(jt*_t()),z.isLineSegments?mt.setMode(V.LINES):z.isLineLoop?mt.setMode(V.LINE_LOOP):mt.setMode(V.LINE_STRIP)}else z.isPoints?mt.setMode(V.POINTS):z.isSprite&&mt.setMode(V.TRIANGLES);if(z.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))mt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let jt=z._multiDrawStarts,it=z._multiDrawCounts,wn=z._multiDrawCount,Ot=Le?w.get(Le).bytesPerElement:1,ki=ct.get(D).currentProgram.getUniforms();for(let An=0;An<wn;An++)ki.setValue(V,"_gl_DrawID",An),mt.render(jt[An]/Ot,it[An])}else if(z.isInstancedMesh)mt.renderInstances(ne,Ke,z.count);else if(O.isInstancedBufferGeometry){let jt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,it=Math.min(O.instanceCount,jt);mt.renderInstances(ne,Ke,it)}else mt.render(ne,Ke)};function ln(y,A,O,D){U!==null&&y.isNodeMaterial&&U.setObject(D,y),ie===!0&&Y.setState(y,O,!1),y.transparent===!0&&y.side===xi&&y.forceSinglePass===!1?(y.side=ui,y.needsUpdate=!0,Xe(y,A,D),y.side=xr,y.needsUpdate=!0,Xe(y,A,D),y.side=xi):Xe(y,A,D)}this.compile=function(y,A,O=null){O===null&&(O=y),U!==null&&U.renderStart(y,A,O),E=ce.get(O),E.init(A),S.push(E),O.traverseVisible(function(z){z.isLight&&z.layers.test(A.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),y!==O&&y.traverseVisible(function(z){z.isLight&&z.layers.test(A.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),Ie=this.localClippingEnabled,ie=Y.init(this.clippingPlanes,Ie),ie===!0&&Y.setGlobalState(this.clippingPlanes,A),U!==null&&Pe.render(E.state.shadowsArray,O,A);let D=new Set;return y.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let pe=z.material;if(pe)if(Array.isArray(pe))for(let we=0;we<pe.length;we++){let Ee=pe[we];ln(Ee,O,A,z),D.add(Ee)}else ln(pe,O,A,z),D.add(pe)}),E=S.pop(),U!==null&&U.renderEnd(),D},this.compileAsync=function(y,A,O=null){let D=this.compile(y,A,O);return new Promise(z=>{function pe(){if(D.forEach(function(we){let Le=ct.get(we).currentProgram;(Le===void 0||Le.isReady())&&D.delete(we)}),D.size===0){z(y);return}setTimeout(pe,10)}Mt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let fs=null;function qn(y){fs&&fs(y)}function Ai(){Hn.stop()}function mi(){Hn.start()}let Hn=new I0;Hn.setAnimationLoop(qn),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(y){fs=y,xe.setAnimationLoop(y),y===null?Hn.stop():Hn.start()},xe.addEventListener("sessionstart",Ai),xe.addEventListener("sessionend",mi),this.render=function(y,A){if(A!==void 0&&A.isCamera!==!0){vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;U!==null&&U.renderStart(y,A);let O=xe.enabled===!0&&xe.isPresenting===!0,D=C!==null&&(j===null||O)&&C.begin(I,j);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(A),A=xe.getCamera()),y.isScene===!0&&y.onBeforeRender(I,y,A,j),E=ce.get(y,S.length),E.init(A),E.state.textureUnits=je.getTextureUnits(),S.push(E),Se.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),A.isArrayCamera?ae.setFromArrayCamera(A):q.setFromProjectionMatrix(Se,Vi,A.reversedDepth),Ie=this.localClippingEnabled,ie=Y.init(this.clippingPlanes,Ie),T=Ue.get(y,_.length),T.init(),_.push(T),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let we=I.xr.getDepthSensingMesh();we!==null&&ri(we,A,-1/0,I.sortObjects)}ri(y,A,0,I.sortObjects),T.finish(),U!==null&&U.updateLights(E.state.lightsArray),I.sortObjects===!0&&T.sort(Ve,yt),pt=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,pt&&Je.addToRenderList(T,y),this.info.autoReset===!0&&this.info.reset(),ie===!0&&Y.beginShadows();let z=E.state.shadowsArray;if(Pe.render(z,y,A),ie===!0&&Y.endShadows(),(D&&C.hasRenderPass())===!1){let we=T.opaque,Ee=T.transmissive;if(E.setupLights(),A.isArrayCamera){let Le=A.cameras;if(Ee.length>0)for(let Ae=0,Z=Le.length;Ae<Z;Ae++){let ue=Le[Ae];Ze(we,Ee,y,ue)}pt&&Je.render(y);for(let Ae=0,Z=Le.length;Ae<Z;Ae++){let ue=Le[Ae];se(T,y,ue,ue.viewport)}}else Ee.length>0&&Ze(we,Ee,y,A),pt&&Je.render(y),se(T,y,A)}j!==null&&G===0&&(je.updateMultisampleRenderTarget(j),je.updateRenderTargetMipmap(j)),D&&C.end(I),y.isScene===!0&&y.onAfterRender(I,y,A),Ne.resetDefaultState(),J=-1,ee=null,S.pop(),S.length>0?(E=S[S.length-1],je.setTextureUnits(E.state.textureUnits),ie===!0&&Y.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,U!==null&&U.renderEnd()};function ri(y,A,O,D){if(y.visible===!1)return;if(y.layers.test(A.layers)){if(y.isGroup)O=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(A);else if(y.isLight)E.pushLight(y),y.castShadow&&E.pushShadow(y);else if(y.isSprite){let we=A.isArrayCamera?ae:q;if(!y.frustumCulled||y.intersectsFrustum(we)){D&&Ye.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Se);let Ee=be.update(y),Le=y.material;Le.visible&&T.push(y,Ee,Le,O,Ye.z,null,A)}}else if(y.isMesh||y.isLine||y.isPoints){let we=A.isArrayCamera?ae:q;if(!y.frustumCulled||y.intersectsFrustum(we)){let Ee=be.update(y),Le=y.material;if(D&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ye.copy(y.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Ye.copy(Ee.boundingSphere.center)),Ye.applyMatrix4(y.matrixWorld).applyMatrix4(Se)),Array.isArray(Le)){let Ae=Ee.groups;for(let Z=0,ue=Ae.length;Z<ue;Z++){let ne=Ae[Z],Oe=Le[ne.materialIndex];Oe&&Oe.visible&&T.push(y,Ee,Oe,O,Ye.z,ne,A)}}else Le.visible&&T.push(y,Ee,Le,O,Ye.z,null,A)}}}let pe=y.children;for(let we=0,Ee=pe.length;we<Ee;we++)ri(pe[we],A,O,D)}function se(y,A,O,D){let{opaque:z,transmissive:pe,transparent:we}=y;E.setupLightsView(O),ie===!0&&Y.setGlobalState(I.clippingPlanes,O),D&&Te.viewport(ve.copy(D)),z.length>0&&oe(z,A,O),pe.length>0&&oe(pe,A,O),we.length>0&&oe(we,A,O),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Ze(y,A,O,D){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[D.id]===void 0){let ne=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[D.id]=new Pi(1,1,{generateMipmaps:!0,type:ne?cs:vi,minFilter:Wr,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ut.workingColorSpace})}let pe=E.state.transmissionRenderTarget[D.id],we=D.viewport||ve;pe.setSize(we.z*I.transmissionResolutionScale,we.w*I.transmissionResolutionScale);let Ee=I.getRenderTarget(),Le=I.getActiveCubeFace(),Ae=I.getActiveMipmapLevel();I.setRenderTarget(pe),I.getClearColor(W),me=I.getClearAlpha(),me<1&&I.setClearColor(16777215,.5),I.clear(),pt&&Je.render(O);let Z=I.toneMapping;I.toneMapping=As;let ue=D.viewport;if(D.viewport!==void 0&&(D.viewport=void 0),E.setupLightsView(D),ie===!0&&Y.setGlobalState(I.clippingPlanes,D),oe(y,O,D),je.updateMultisampleRenderTarget(pe),je.updateRenderTargetMipmap(pe),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Oe=0,Ke=A.length;Oe<Ke;Oe++){let rt=A[Oe],{object:mt,geometry:jt,material:it,group:wn}=rt;if(it.side===xi&&mt.layers.test(D.layers)){let Ot=it.side;it.side=ui,it.needsUpdate=!0,ht(mt,O,D,jt,it,wn),it.side=Ot,it.needsUpdate=!0,ne=!0}}ne===!0&&(je.updateMultisampleRenderTarget(pe),je.updateRenderTargetMipmap(pe))}I.setRenderTarget(Ee,Le,Ae),I.setClearColor(W,me),ue!==void 0&&(D.viewport=ue),I.toneMapping=Z}function oe(y,A,O){let D=A.isScene===!0?A.overrideMaterial:null;for(let z=0,pe=y.length;z<pe;z++){let we=y[z],{object:Ee,geometry:Le,group:Ae}=we,Z=we.material;Z.allowOverride===!0&&D!==null&&(Z=D),Ee.layers.test(O.layers)&&ht(Ee,A,O,Le,Z,Ae)}}function ht(y,A,O,D,z,pe){U!==null&&z.isNodeMaterial&&U.setObject(y,z),y.onBeforeRender(I,A,O,D,z,pe),y.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),z.onBeforeRender(I,A,O,D,y,pe),z.transparent===!0&&z.side===xi&&z.forceSinglePass===!1?(z.side=ui,z.needsUpdate=!0,I.renderBufferDirect(O,A,D,z,y,pe),z.side=xr,z.needsUpdate=!0,I.renderBufferDirect(O,A,D,z,y,pe),z.side=xi):I.renderBufferDirect(O,A,D,z,y,pe),y.onAfterRender(I,A,O,D,z,pe)}function qe(y){let A=0;for(let O of y)O.texture!==null&&A++;return A}function Xe(y,A,O){A.isScene!==!0&&(A=tt);let D=ct.get(y),z=E.state.lights,pe=E.state.shadowsArray,we=z.state.version,Ee=he.getParameters(y,z.state,pe,A,O,E.state.lightProbeGridArray),Le=he.getProgramCacheKey(Ee),Ae=D.programs;D.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,D.fog=A.fog;let Z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;D.envMap=N.get(y.envMap||D.environment,Z),D.envMapRotation=D.environment!==null&&y.envMap===null?A.environmentRotation:y.envMapRotation,Ae===void 0&&(y.addEventListener("dispose",at),Ae=new Map,D.programs=Ae,D.programVariants=new Map);let ue=Ae.get(Le);if(ue!==void 0){if(D.currentProgram===ue&&D.lightsStateVersion===we)return Ft(y,Ee),ue}else Ee.uniforms=he.getUniforms(y),U!==null&&y.isNodeMaterial&&U.build(y,O,Ee),y.onBeforeCompile(Ee,I),ue=he.acquireProgram(Ee,Le),Ae.set(Le,ue),D.uniforms=Ee.uniforms;let ne=D.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(ne.clippingPlanes=Y.uniform),Ft(y,Ee),D.needsLights=F(y),D.lightsStateVersion=we,D.needsLights&&(ne.ambientLightColor.value=z.state.ambient,ne.sunLights.value=z.state.sun,ne.sunLightShadows.value=z.state.sunShadow,ne.directionalLights.value=z.state.directional,ne.directionalLightShadows.value=z.state.directionalShadow,ne.spotLights.value=z.state.spot,ne.spotLightShadows.value=z.state.spotShadow,ne.rectAreaLights.value=z.state.rectArea,ne.ltc_1.value=z.state.rectAreaLTC1,ne.ltc_2.value=z.state.rectAreaLTC2,ne.pointLights.value=z.state.point,ne.pointLightShadows.value=z.state.pointShadow,ne.hemisphereLights.value=z.state.hemi,ne.sunShadowMatrix.value=z.state.sunShadowMatrix,ne.sunShadowCascade.value=z.state.sunShadowCascade,ne.directionalShadowMatrix.value=z.state.directionalShadowMatrix,ne.spotLightMatrix.value=z.state.spotLightMatrix,ne.spotLightMap.value=z.state.spotLightMap,ne.pointShadowMatrix.value=z.state.pointShadowMatrix),D.numLightProbeGrids=qe(E.state.lightProbeGridArray),D.currentProgram=ue,D.uniformsList=null,ue}function nt(y,A,O,D,z){let pe=ct.get(y),we=pe.currentProgram.id+","+D+","+z,Ee=pe.programVariants.get(we);return Ee===void 0?(Ee=Xe(y,A,O),pe.programVariants.set(we,Ee)):(pe.currentProgram=Ee,pe.uniformsList=null,pe.outputColorSpace=D,pe.toneMapping=z),Ee}function dt(y){if(y.uniformsList===null){let A=y.currentProgram.getUniforms();y.uniformsList=Qa.seqWithValue(A.seq,y.uniforms)}return y.uniformsList}function Ft(y,A){let O=ct.get(y);O.outputColorSpace=A.outputColorSpace,O.batching=A.batching,O.batchingColor=A.batchingColor,O.instancing=A.instancing,O.instancingColor=A.instancingColor,O.instancingMorph=A.instancingMorph,O.skinning=A.skinning,O.morphTargets=A.morphTargets,O.morphNormals=A.morphNormals,O.morphColors=A.morphColors,O.morphTargetsCount=A.morphTargetsCount,O.numClippingPlanes=A.numClippingPlanes,O.numIntersection=A.numClipIntersection,O.vertexAlphas=A.vertexAlphas,O.vertexTangents=A.vertexTangents,O.toneMapping=A.toneMapping}function Kt(y,A,O,D,z){A.isScene!==!0&&(A=tt),je.resetTextureUnits();let pe=A.fog,we=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?A.environment:null,Ee=j===null?I.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ut.workingColorSpace,Le=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap,Ae=N.get(D.envMap||we,Le),Z=D.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,ue=!!O.attributes.tangent&&(!!D.normalMap||D.anisotropy>0),ne=!!O.morphAttributes.position,Oe=!!O.morphAttributes.normal,Ke=!!O.morphAttributes.color,rt=As;D.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(rt=I.toneMapping);let mt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,jt=mt!==void 0?mt.length:0,it=ct.get(D),wn=E.state.lights;if(ie===!0&&(Ie===!0||y!==ee)){let qt=y===ee&&D.id===J;Y.setState(D,y,qt)}let Ot=!1,ki=!1;D.version===it.__version?it.needsLights&&it.lightsStateVersion!==wn.state.version||z.isBatchedMesh&&it.batching===!1||!z.isBatchedMesh&&it.batching===!0||z.isBatchedMesh&&it.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&it.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&it.instancing===!1||!z.isInstancedMesh&&it.instancing===!0||z.isSkinnedMesh&&it.skinning===!1||!z.isSkinnedMesh&&it.skinning===!0||z.isInstancedMesh&&it.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&it.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&it.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&it.instancingMorph===!1&&z.morphTexture!==null||it.envMap!==Ae||D.fog===!0&&it.fog!==pe||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==Y.numPlanes||it.numIntersection!==Y.numIntersection)||it.vertexAlphas!==Z||it.vertexTangents!==ue||it.morphTargets!==ne||it.morphNormals!==Oe||it.morphColors!==Ke||it.morphTargetsCount!==jt||it.numLightProbeGrids!==qe(E.state.lightProbeGridArray)?Ot=!0:(it.outputColorSpace!==Ee||it.toneMapping!==rt)&&(ki=!0):(Ot=!0,it.__version=D.version);let An=it.currentProgram;(Ot===!0||ki===!0)&&(An=ki===!0?nt(D,A,z,Ee,rt):Xe(D,A,z),U&&D.isNodeMaterial&&U.onUpdateProgram(D,An,it));let ks=!1,ai=!1,Hi=!1,Dt=An.getUniforms(),Mn=it.uniforms;if(Te.useProgram(An.program)&&(ks=!0,ai=!0,Hi=!0),D.id!==J&&(J=D.id,ai=!0),ks||ee!==y){Te.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Dt.setValue(V,"projectionMatrix",y.projectionMatrix),Dt.setValue(V,"viewMatrix",y.matrixWorldInverse);let Gt=Dt.map.cameraPosition;Gt!==void 0&&Gt.setValue(V,We.setFromMatrixPosition(y.matrixWorld)),Et.logarithmicDepthBuffer&&Dt.setValue(V,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(D.isMeshPhongMaterial||D.isMeshToonMaterial||D.isMeshLambertMaterial||D.isMeshBasicMaterial||D.isMeshStandardMaterial||D.isShaderMaterial)&&Dt.setValue(V,"isOrthographic",y.isOrthographicCamera===!0),ee!==y&&(ee=y,ai=!0,Hi=!0)}if(it.needsLights&&(wn.state.sunShadowMap.length>0&&Dt.setValue(V,"sunShadowMap",wn.state.sunShadowMap,je),wn.state.directionalShadowMap.length>0&&Dt.setValue(V,"directionalShadowMap",wn.state.directionalShadowMap,je),wn.state.spotShadowMap.length>0&&Dt.setValue(V,"spotShadowMap",wn.state.spotShadowMap,je),wn.state.pointShadowMap.length>0&&Dt.setValue(V,"pointShadowMap",wn.state.pointShadowMap,je)),z.isSkinnedMesh){Dt.setOptional(V,z,"bindMatrix"),Dt.setOptional(V,z,"bindMatrixInverse");let qt=z.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),Dt.setValue(V,"boneTexture",qt.boneTexture,je))}z.isBatchedMesh&&(Dt.setOptional(V,z,"batchingTexture"),Dt.setValue(V,"batchingTexture",z._matricesTexture,je),Dt.setOptional(V,z,"batchingIdTexture"),Dt.setValue(V,"batchingIdTexture",z._indirectTexture,je),Dt.setOptional(V,z,"batchingColorTexture"),z._colorsTexture!==null&&Dt.setValue(V,"batchingColorTexture",z._colorsTexture,je));let oi=O.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&B.update(z,O,An),(ai||it.receiveShadow!==z.receiveShadow)&&(it.receiveShadow=z.receiveShadow,Dt.setValue(V,"receiveShadow",z.receiveShadow)),(D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial)&&D.envMap===null&&A.environment!==null&&(Mn.envMapIntensity.value=A.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=J2()),ai){if(Dt.setValue(V,"toneMappingExposure",I.toneMappingExposure),it.needsLights&&Pn(Mn,Hi),pe&&D.fog===!0&&De.refreshFogUniforms(Mn,pe),De.refreshMaterialUniforms(Mn,D,fe,ze,E.state.transmissionRenderTarget[y.id]),it.needsLights&&it.numLightProbeGrids>0){let qt=M,Gt=0;for(let Kn of E.state.lightProbeGridArray)Kn.texture!==null&&(qt.textures[Gt]=Kn.texture,qt.min[Gt]=Kn.boundingBox.min,qt.max[Gt]=Kn.boundingBox.max,qt.resolution[Gt]=Kn.resolution,qt.intensity[Gt]=Kn.intensity,Gt++);for(let Kn in qt)qt[Kn].length=Gt;Mn.probesSH.value=qt.textures,Mn.probesMin.value=qt.min,Mn.probesMax.value=qt.max,Mn.probesResolution.value=qt.resolution,Mn.probesIntensity.value=qt.intensity}Qa.upload(V,dt(it),Mn,je)}if(D.isShaderMaterial&&D.uniformsNeedUpdate===!0&&(Qa.upload(V,dt(it),Mn,je),D.uniformsNeedUpdate=!1),D.isSpriteMaterial&&Dt.setValue(V,"center",z.center),Dt.setValue(V,"modelViewMatrix",z.modelViewMatrix),Dt.setValue(V,"normalMatrix",z.normalMatrix),Dt.setValue(V,"modelMatrix",z.matrixWorld),D.uniformsGroups!==void 0){let qt=D.uniformsGroups;for(let Gt=0,Kn=qt.length;Gt<Kn;Gt++){let ha=qt[Gt];Fe.update(ha,An),Fe.bind(ha,An)}}return An}function Pn(y,A){y.ambientLightColor.needsUpdate=A,y.sunLights.needsUpdate=A,y.sunLightShadows.needsUpdate=A,y.directionalLights.needsUpdate=A,y.directionalLightShadows.needsUpdate=A,y.pointLights.needsUpdate=A,y.pointLightShadows.needsUpdate=A,y.spotLights.needsUpdate=A,y.spotLightShadows.needsUpdate=A,y.rectAreaLights.needsUpdate=A,y.hemisphereLights.needsUpdate=A}function F(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(y,A,O){let D=ct.get(y);D.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,D.__autoAllocateDepthBuffer===!1&&(D.__useRenderToTexture=!1),ct.get(y.texture).__webglTexture=A,ct.get(y.depthTexture).__webglTexture=D.__autoAllocateDepthBuffer?void 0:O,D.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,A){let O=ct.get(y);O.__webglFramebuffer=A,O.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(y,A=0,O=0){j=y,X=A,G=O;let D=null,z=!1,pe=!1;if(y){let Ee=ct.get(y);if(Ee.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(V.FRAMEBUFFER,Ee.__webglFramebuffer),ve.copy(y.viewport),le.copy(y.scissor),Ge=y.scissorTest,Te.viewport(ve),Te.scissor(le),Te.setScissorTest(Ge),J=-1;return}else if(Ee.__webglFramebuffer===void 0)je.setupRenderTarget(y);else if(Ee.__hasExternalTextures)je.rebindTextures(y,ct.get(y.texture).__webglTexture,ct.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Z=y.depthTexture;if(Ee.__boundDepthTexture!==Z){if(Z!==null&&ct.has(Z)&&(y.width!==Z.image.width||y.height!==Z.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(y)}}let Le=y.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(pe=!0);let Ae=ct.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ae[A])?D=Ae[A][O]:D=Ae[A],z=!0):y.samples>0&&je.useMultisampledRTT(y)===!1?D=ct.get(y).__webglMultisampledFramebuffer:Array.isArray(Ae)?D=Ae[O]:D=Ae,ve.copy(y.viewport),le.copy(y.scissor),Ge=y.scissorTest}else ve.copy(st).multiplyScalar(fe).round(),le.copy(ge).multiplyScalar(fe).round(),Ge=Q;if(O!==0&&(D=L),Te.bindFramebuffer(V.FRAMEBUFFER,D)&&Te.drawBuffers(y,D),Te.viewport(ve),Te.scissor(le),Te.setScissorTest(Ge),z){let Ee=ct.get(y.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+A,Ee.__webglTexture,O)}else if(pe){let Ee=A;for(let Le=0;Le<y.textures.length;Le++){let Ae=ct.get(y.textures[Le]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Le,Ae.__webglTexture,O,Ee)}}else if(y!==null&&O!==0){let Ee=ct.get(y.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ee.__webglTexture,O)}J=-1};function te(y){let A=ct.get(y);return(A.__readFormat!==y.format||A.__readType!==y.type)&&(A.__readFormat=y.format,A.__readType=y.type,A.__formatReadable=Et.textureFormatReadable(y.format),A.__typeReadable=Et.textureTypeReadable(y.type)),A}this.readRenderTargetPixels=function(y,A,O,D,z,pe,we,Ee=0){if(!(y&&y.isWebGLRenderTarget)){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=ct.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&we!==void 0&&(Le=Le[we]),Array.isArray(Le)&&(Le=Le[0]),Le){let Ae=Te.getBoundFramebuffer(V.READ_FRAMEBUFFER);Te.bindFramebuffer(V.READ_FRAMEBUFFER,Le);try{let Z=y.textures[Ee],ue=Z.format,ne=Z.type;y.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ee);let Oe=te(Z);if(Oe.__formatReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=y.width-D&&O>=0&&O<=y.height-z&&V.readPixels(A,O,D,z,Ce.convert(ue),Ce.convert(ne),pe)}finally{Te.bindFramebuffer(V.READ_FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(y,A,O,D,z,pe,we,Ee=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=ct.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&we!==void 0&&(Le=Le[we]),Array.isArray(Le)&&(Le=Le[0]),Le)if(A>=0&&A<=y.width-D&&O>=0&&O<=y.height-z){let Ae=Te.getBoundFramebuffer(V.READ_FRAMEBUFFER);Te.bindFramebuffer(V.READ_FRAMEBUFFER,Le);let Z=y.textures[Ee],ue=Z.format,ne=Z.type;y.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ee);let Oe=te(Z);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ke),V.bufferData(V.PIXEL_PACK_BUFFER,pe.byteLength,V.STREAM_READ),V.readPixels(A,O,D,z,Ce.convert(ue),Ce.convert(ne),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),Te.bindFramebuffer(V.READ_FRAMEBUFFER,Ae);let rt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Qm(V,rt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ke),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,pe),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Ke),V.deleteSync(rt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,A=null,O=0){let D=Math.pow(2,-O),z=Math.floor(y.image.width*D),pe=Math.floor(y.image.height*D),we=A!==null?A.x:0,Ee=A!==null?A.y:0;je.setTexture2D(y,0),Te.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,O,0,0,we,Ee,z,pe),Te.unbindTexture()},this.copyTextureToTexture=function(y,A,O=null,D=null,z=0,pe=0){let we,Ee,Le,Ae,Z,ue,ne,Oe,Ke,rt=y.isCompressedTexture?y.mipmaps[pe]:y.image;if(O!==null)we=O.max.x-O.min.x,Ee=O.max.y-O.min.y,Le=O.isBox3?O.max.z-O.min.z:1,Ae=O.min.x,Z=O.min.y,ue=O.isBox3?O.min.z:0;else{let Dt=Math.pow(2,-z);we=Math.floor(y.width*Dt),Ee=Math.floor(y.height*Dt),y.isDataArrayTexture?Le=rt.depth:y.isData3DTexture?Le=Math.floor(rt.depth*Dt):Le=1,Ae=0,Z=0,ue=0}D!==null?(ne=D.x,Oe=D.y,Ke=D.z):(ne=0,Oe=0,Ke=0);let mt=Ce.convert(A.format),jt=Ce.convert(A.type),it;A.isData3DTexture?(je.setTexture3D(A,0),it=V.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(je.setTexture2DArray(A,0),it=V.TEXTURE_2D_ARRAY):(je.setTexture2D(A,0),it=V.TEXTURE_2D),Te.activeTexture(V.TEXTURE0),Te.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,A.flipY),Te.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),Te.pixelStorei(V.UNPACK_ALIGNMENT,A.unpackAlignment);let wn=Te.getParameter(V.UNPACK_ROW_LENGTH),Ot=Te.getParameter(V.UNPACK_IMAGE_HEIGHT),ki=Te.getParameter(V.UNPACK_SKIP_PIXELS),An=Te.getParameter(V.UNPACK_SKIP_ROWS),ks=Te.getParameter(V.UNPACK_SKIP_IMAGES);Te.pixelStorei(V.UNPACK_ROW_LENGTH,rt.width),Te.pixelStorei(V.UNPACK_IMAGE_HEIGHT,rt.height),Te.pixelStorei(V.UNPACK_SKIP_PIXELS,Ae),Te.pixelStorei(V.UNPACK_SKIP_ROWS,Z),Te.pixelStorei(V.UNPACK_SKIP_IMAGES,ue);let ai=y.isDataArrayTexture||y.isData3DTexture,Hi=A.isDataArrayTexture||A.isData3DTexture;if(y.isDepthTexture){let Dt=ct.get(y),Mn=ct.get(A),oi=ct.get(Dt.__renderTarget),qt=ct.get(Mn.__renderTarget);Te.bindFramebuffer(V.READ_FRAMEBUFFER,oi.__webglFramebuffer),Te.bindFramebuffer(V.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let Gt=0;Gt<Le;Gt++)ai&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ct.get(y).__webglTexture,z,ue+Gt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ct.get(A).__webglTexture,pe,Ke+Gt)),V.blitFramebuffer(Ae,Z,Ae+we,Z+Ee,ne,Oe,ne+we,Oe+Ee,V.DEPTH_BUFFER_BIT,V.NEAREST);Te.bindFramebuffer(V.READ_FRAMEBUFFER,null),Te.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(z!==0||y.isRenderTargetTexture||ct.has(y)){let Dt=ct.get(y),Mn=ct.get(A);Te.bindFramebuffer(V.READ_FRAMEBUFFER,P),Te.bindFramebuffer(V.DRAW_FRAMEBUFFER,H);for(let oi=0;oi<Le;oi++)ai?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Dt.__webglTexture,z,ue+oi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Dt.__webglTexture,z),Hi?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Mn.__webglTexture,pe,Ke+oi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Mn.__webglTexture,pe),z!==0?V.blitFramebuffer(Ae,Z,Ae+we,Z+Ee,ne,Oe,ne+we,Oe+Ee,V.COLOR_BUFFER_BIT,V.NEAREST):Hi?V.copyTexSubImage3D(it,pe,ne,Oe,Ke+oi,Ae,Z,we,Ee):V.copyTexSubImage2D(it,pe,ne,Oe,Ae,Z,we,Ee);Te.bindFramebuffer(V.READ_FRAMEBUFFER,null),Te.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Hi?y.isDataTexture||y.isData3DTexture?V.texSubImage3D(it,pe,ne,Oe,Ke,we,Ee,Le,mt,jt,rt.data):A.isCompressedArrayTexture?V.compressedTexSubImage3D(it,pe,ne,Oe,Ke,rt.width,rt.height,Le,mt,rt.data):V.texSubImage3D(it,pe,ne,Oe,Ke,we,Ee,Le,mt,jt,rt):y.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,pe,ne,Oe,we,Ee,mt,jt,rt.data):y.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,pe,ne,Oe,rt.width,rt.height,mt,rt.data):V.texSubImage2D(V.TEXTURE_2D,pe,ne,Oe,we,Ee,mt,jt,rt);Te.pixelStorei(V.UNPACK_ROW_LENGTH,wn),Te.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ot),Te.pixelStorei(V.UNPACK_SKIP_PIXELS,ki),Te.pixelStorei(V.UNPACK_SKIP_ROWS,An),Te.pixelStorei(V.UNPACK_SKIP_IMAGES,ks),pe===0&&A.generateMipmaps===!0&&A.mipmapsAutoUpdate===!0&&V.generateMipmap(it),Te.unbindTexture()},this.initRenderTarget=function(y){ct.get(y).__webglFramebuffer===void 0&&je.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?je.setTextureCube(y,0):y.isData3DTexture?je.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?je.setTexture2DArray(y,0):je.setTexture2D(y,0),Te.unbindTexture()},this.resetState=function(){X=0,G=0,j=null,Te.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}};var El=new k;function Zi(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;El.copy(e),El[n]=0,El.normalize();let c=.5*a/(a+o),u=1-El.angleTo(s)/l;return Math.sign(El[t])===1?u*c:o/(a+o)+c+c*(1-u)}var so=class s extends Ii{constructor(e=1,t=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new k,c=new k,u=new k(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,m=new k,p=.5/a;for(let x=0,v=0;x<d.length;x+=3,v+=2)switch(l.fromArray(d,x),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),d[x+0]=u.x*Math.sign(l.x)+c.x*r,d[x+1]=u.y*Math.sign(l.y)+c.y*r,d[x+2]=u.z*Math.sign(l.z)+c.z*r,h[x+0]=c.x,h[x+1]=c.y,h[x+2]=c.z,Math.floor(x/g)){case 0:m.set(1,0,0),f[v+0]=Zi(m,c,"z","y",r,n),f[v+1]=1-Zi(m,c,"y","z",r,t);break;case 1:m.set(-1,0,0),f[v+0]=1-Zi(m,c,"z","y",r,n),f[v+1]=1-Zi(m,c,"y","z",r,t);break;case 2:m.set(0,1,0),f[v+0]=1-Zi(m,c,"x","z",r,e),f[v+1]=Zi(m,c,"z","x",r,n);break;case 3:m.set(0,-1,0),f[v+0]=1-Zi(m,c,"x","z",r,e),f[v+1]=1-Zi(m,c,"z","x",r,n);break;case 4:m.set(0,0,1),f[v+0]=1-Zi(m,c,"x","y",r,e),f[v+1]=1-Zi(m,c,"y","x",r,t);break;case 5:m.set(0,0,-1),f[v+0]=Zi(m,c,"x","y",r,e),f[v+1]=1-Zi(m,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function Qs(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function J0(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}var bi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Pl={duration:.5,overwrite:!1,delay:0},Of,Zn,fn,Ki=1e8,en=1/Ki,Cf=Math.PI*2,K2=Cf/4,j2=0,K0=Math.sqrt,Q2=Math.cos,eS=Math.sin,zn=function(e){return typeof e=="string"},bn=function(e){return typeof e=="function"},tr=function(e){return typeof e=="number"},gh=function(e){return typeof e>"u"},Ds=function(e){return typeof e=="object"},Si=function(e){return e!==!1},Bf=function(){return typeof window<"u"},rh=function(e){return bn(e)||zn(e)},j0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},ni=Array.isArray,tS=/random\([^)]+\)/g,nS=/,\s*/g,G0=/(?:-?\.?\d|\.)+/gi,zf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Jr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Sf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,kf=/[+-]=-?[.\d]+/,iS=/[^,'"\[\]\s]+/gi,sS=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,_n,Is,Pf,Hf,Ui={},ch={},Q0,eg=function(e){return(ch=ao(e,Ui))&&ii},_h=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Il=function(e,t){return!t&&console.warn(e)},tg=function(e,t){return e&&(Ui[e]=t)&&ch&&(ch[e]=t)||Ui},Ll=function(){return 0},rS={suppressEvents:!0,isStart:!0,kill:!1},ah={suppressEvents:!0,kill:!1},aS={suppressEvents:!0},Gf={},Sr=[],If={},ng,yi={},bf={},V0=30,oh=[],Vf="",Wf=function(e){var t=e[0],n,i;if(Ds(t)||bn(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=oh.length;i--&&!oh[i].targetTest(t););n=oh[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new $f(e[i],n)))||e.splice(i,1);return e},br=function(e){return e._gsap||Wf(ji(e))[0]._gsap},Xf=function(e,t,n){return(n=e[t])&&bn(n)?e[t]():gh(n)&&e.getAttribute&&e.getAttribute(t)||n},di=function(e,t){return(e=e.split(",")).forEach(t)||e},En=function(e){return Math.round(e*1e5)/1e5||0},gn=function(e){return Math.round(e*1e7)/1e7||0},Kr=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},oS=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},uh=function(){var e=Sr.length,t=Sr.slice(0),n,i;for(If={},Sr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},qf=function(e){return!!(e._initted||e._startAt||e.add)},ig=function(e,t,n,i){Sr.length&&!Zn&&uh(),e.render(t,n,i||!!(Zn&&t<0&&qf(e))),Sr.length&&!Zn&&uh()},sg=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(iS).length<2?t:zn(e)?e.trim():e},rg=function(e){return e},Oi=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},lS=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},ao=function(e,t){for(var n in t)e[n]=t[n];return e},W0=function s(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Ds(t[n])?s(e[n]||(e[n]={}),t[n]):t[n]);return e},hh=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},Al=function(e){var t=e.parent||_n,n=e.keyframes?lS(ni(e.keyframes)):Oi;if(Si(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},cS=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},ag=function(e,t,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var a=e[i],o;if(r)for(o=t[r];a&&a[r]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=a,t.parent=t._dp=e,t},xh=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,a=t._next;r?r._next=a:e[n]===t&&(e[n]=a),a?a._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},Er=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Yr=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},uS=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Lf=function(e,t,n,i){return e._startAt&&(Zn?e._startAt.revert(ah):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},hS=function s(e){return!e||e._ts&&s(e.parent)},X0=function(e){return e._repeat?oo(e._tTime,e=e.duration()+e._rDelay)*e:0},oo=function(e,t){var n=Math.floor(e=gn(e/t));return e&&n===e?n-1:n},dh=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},vh=function(e){return e._end=gn(e._start+(e._tDur/Math.abs(e._ts||e._rts||en)||0))},yh=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=gn(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),vh(e),n._dirty||Yr(n,e)),e},og=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=dh(e.rawTime(),t),(!t._dur||Ul(0,t.totalDuration(),n)-t._tTime>en)&&t.render(n,!0)),Yr(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-en}},Ls=function(e,t,n,i){return t.parent&&Er(t),t._start=gn((tr(n)?n:!n&&fh(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==_n?Ji(e,n,t):e._time)+t._delay),t._end=gn(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),ag(e,t,"_first","_last",e._sort?"_start":0),fh(t)||(e._recent=t),i||og(e,t),e._ts<0&&yh(e,e._tTime),e},lg=function(e,t){return(Ui.ScrollTrigger||_h("scrollTrigger",t))&&Ui.ScrollTrigger.create(t,e)},cg=function(e,t,n,i,r){if(Kf(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!Zn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&ng!==Mi.frame)return Sr.push(e),e._lazy=[r,i],1},dS=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},fh=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},fS=function(e,t,n,i){var r=e.ratio,a=t<0||!t&&(!e._start&&dS(e)&&!(!e._initted&&fh(e))||(e._ts<0||e._dp._ts<0)&&!fh(e))?0:1,o=e._rDelay,l=0,c,u,d;if(o&&e._repeat&&(l=Ul(0,e._tDur,t),u=oo(l,o),e._yoyo&&u&1&&(a=1-a),u!==oo(e._tTime,o)&&(r=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==r||Zn||i||e._zTime===en||!t&&e._zTime){if(!e._initted&&cg(e,t,i,n,l))return;for(d=e._zTime,e._zTime=t||(n?en:0),n||(n=t&&!d),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Lf(e,t,n,!0),e._onUpdate&&!n&&Fi(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&Fi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Er(e,1),!n&&!Zn&&(Fi(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},pS=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},lo=function(e,t,n,i){var r=e._repeat,a=gn(t)||0,o=e._tTime/e._tDur;return o&&!i&&(e._time*=a/e._dur),e._dur=a,e._tDur=r?r<0?1e10:gn(a*(r+1)+e._rDelay*r):a,o>0&&!i&&yh(e,e._tTime=e._tDur*o),e.parent&&vh(e),n||Yr(e.parent,e),e},q0=function(e){return e instanceof ti?Yr(e):lo(e,e._dur)},mS={_start:0,endTime:Ll,totalDuration:Ll},Ji=function s(e,t,n){var i=e.labels,r=e._recent||mS,a=e.duration()>=Ki?r.endTime(!1):e._dur,o,l,c;return zn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?r:n).totalDuration()/100:1)):o<0?(t in i||(i[t]=a),i[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&n&&(l=l/100*(ni(n)?n[0]:n).totalDuration()),o>1?s(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},Rl=function(e,t,n){var i=tr(t[1]),r=(i?2:1)+(e<2?0:1),a=t[r],o,l;if(i&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Si(l.vars.inherit)&&l.parent;a.immediateRender=Si(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[r-1]}return new Rn(t[0],a,t[r+1])},Tr=function(e,t){return e||e===0?t(e):t},Ul=function(e,t,n){return n<e?e:n>t?t:n},Jn=function(e,t){return!zn(e)||!(t=sS.exec(e))?"":t[1]},gS=function(e,t,n){return Tr(n,function(i){return Ul(e,t,i)})},Df=[].slice,ug=function(e,t){return e&&Ds(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Ds(e[0]))&&!e.nodeType&&e!==Is},_S=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return zn(i)&&!t||ug(i,1)?(r=n).push.apply(r,ji(i)):n.push(i)})||n},ji=function(e,t,n){return fn&&!t&&fn.selector?fn.selector(e):zn(e)&&!n&&(Pf||!co())?Df.call((t||Hf).querySelectorAll(e),0):ni(e)?_S(e,n):ug(e)?Df.call(e,0):e?[e]:[]},Nf=function(e){return e=ji(e)[0]||Il("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return ji(t,n.querySelectorAll?n:n===e?Il("Invalid scope")||Hf.createElement("div"):e)}},hg=function(e){return e.sort(function(){return .5-Math.random()})},dg=function(e){if(bn(e))return e;var t=Ds(e)?e:{each:e},n=$r(t.ease),i=t.from||0,r=parseFloat(t.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=t.axis,u=i,d=i;return zn(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(u=i[0],d=i[1]),function(h,f,g){var m=(g||t).length,p=a[m],x,v,b,M,T,E,_,S,C;if(!p){if(C=t.grid==="auto"?0:(t.grid||[1,Ki])[1],!C){for(_=-Ki;_<(_=g[C++].getBoundingClientRect().left)&&C<m;);C<m&&C--}for(p=a[m]=[],x=l?Math.min(C,m)*u-.5:i%C,v=C===Ki?0:l?m*d/C-.5:i/C|0,_=0,S=Ki,E=0;E<m;E++)b=E%C-x,M=v-(E/C|0),p[E]=T=c?Math.abs(c==="y"?M:b):K0(b*b+M*M),T>_&&(_=T),T<S&&(S=T);i==="random"&&hg(p),p.max=_-S,p.min=S,p.v=m=(parseFloat(t.amount)||parseFloat(t.each)*(C>m?m-1:c?c==="y"?m/C:C:Math.max(C,m/C))||0)*(i==="edges"?-1:1),p.b=m<0?r-m:r,p.u=Jn(t.amount||t.each)||0,n=n&&m<0?PS(n):n}return m=(p[h]-p.min)/p.max||0,gn(p.b+(n?n(m):m)*p.v)+p.u}},Ff=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=gn(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(tr(n)?0:Jn(n))}},fg=function(e,t){var n=ni(e),i,r;return!n&&Ds(e)&&(i=n=e.radius||Ki,e.values?(e=ji(e.values),(r=!tr(e[0]))&&(i*=i)):e=Ff(e.increment)),Tr(t,n?bn(e)?function(a){return r=e(a),Math.abs(r-a)<=i?r:a}:function(a){for(var o=parseFloat(r?a.x:a),l=parseFloat(r?a.y:0),c=Ki,u=0,d=e.length,h,f;d--;)r?(h=e[d].x-o,f=e[d].y-l,h=h*h+f*f):h=Math.abs(e[d]-o),h<c&&(c=h,u=d);return u=!i||c<=i?e[u]:a,r||u===a||tr(a)?u:u+Jn(a)}:Ff(e))},pg=function(e,t,n,i){return Tr(ni(e)?!t:n===!0?!!(n=0):!i,function(){return ni(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},xS=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,a){return a(r)},i)}},vS=function(e,t){return function(n){return e(parseFloat(n))+(t||Jn(n))}},yS=function(e,t,n){return gg(e,t,0,1,n)},mg=function(e,t,n){return Tr(n,function(i){return e[~~t(i)]})},MS=function s(e,t,n){var i=t-e;return ni(e)?mg(e,s(0,e.length),t):Tr(n,function(r){return(i+(r-e)%i)%i+e})},SS=function s(e,t,n){var i=t-e,r=i*2;return ni(e)?mg(e,s(0,e.length-1),t):Tr(n,function(a){return a=(r+(a-e)%r)%r||0,e+(a>i?r-a:a)})},uo=function(e){return e.replace(tS,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(nS);return pg(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},gg=function(e,t,n,i,r){var a=t-e,o=i-n;return Tr(r,function(l){return n+((l-e)/a*o||0)})},bS=function s(e,t,n,i){var r=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!r){var a=zn(e),o={},l,c,u,d,h;if(n===!0&&(i=1)&&(n=null),a)e={p:e},t={p:t};else if(ni(e)&&!ni(t)){for(u=[],d=e.length,h=d-2,c=1;c<d;c++)u.push(s(e[c-1],e[c]));d--,r=function(g){g*=d;var m=Math.min(h,~~g);return u[m](g-m)},n=t}else i||(e=ao(ni(e)?[]:{},e));if(!u){for(l in t)Zf.call(o,e,l,"get",t[l]);r=function(g){return ep(g,o)||(a?e.p:e)}}}return Tr(n,r)},Y0=function(e,t,n){var i=e.labels,r=Ki,a,o,l;for(a in i)o=i[a]-t,o<0==!!n&&o&&r>(o=Math.abs(o))&&(l=a,r=o);return l},Fi=function(e,t,n){var i=e.vars,r=i[t],a=fn,o=e._ctx,l,c,u;if(r)return l=i[t+"Params"],c=i.callbackScope||e,n&&Sr.length&&uh(),o&&(fn=o),u=l?r.apply(c,l):r.call(c),fn=a,u},Tl=function(e){return Er(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Zn),e.progress()<1&&Fi(e,"onInterrupt"),e},ro,_g=[],xg=function(e){if(e)if(e=!e.name&&e.default||e,Bf()||e.headless){var t=e.name,n=bn(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:Ll,render:ep,add:Zf,kill:kS,modifier:zS,rawVars:0},a={targetTest:0,get:0,getSetter:Mh,aliases:{},register:0};if(co(),e!==i){if(yi[t])return;Oi(i,Oi(hh(e,r),a)),ao(i.prototype,ao(r,hh(e,a))),yi[i.prop=t]=i,e.targetTest&&(oh.push(i),Gf[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}tg(t,i),e.register&&e.register(ii,i,fi)}else _g.push(e)},sn=255,wl={aqua:[0,sn,sn],lime:[0,sn,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,sn],navy:[0,0,128],white:[sn,sn,sn],olive:[128,128,0],yellow:[sn,sn,0],orange:[sn,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[sn,0,0],pink:[sn,192,203],cyan:[0,sn,sn],transparent:[sn,sn,sn,0]},Ef=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*sn+.5|0},vg=function(e,t,n){var i=e?tr(e)?[e>>16,e>>8&sn,e&sn]:0:wl.black,r,a,o,l,c,u,d,h,f,g;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),wl[e])i=wl[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+r+r+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&sn,i&sn,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&sn,e&sn]}else if(e.substr(0,3)==="hsl"){if(i=g=e.match(G0),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,a=u<=.5?u*(c+1):u+c-u*c,r=u*2-a,i.length>3&&(i[3]*=1),i[0]=Ef(l+1/3,r,a),i[1]=Ef(l,r,a),i[2]=Ef(l-1/3,r,a);else if(~e.indexOf("="))return i=e.match(zf),n&&i.length<4&&(i[3]=1),i}else i=e.match(G0)||wl.transparent;i=i.map(Number)}return t&&!g&&(r=i[0]/sn,a=i[1]/sn,o=i[2]/sn,d=Math.max(r,a,o),h=Math.min(r,a,o),u=(d+h)/2,d===h?l=c=0:(f=d-h,c=u>.5?f/(2-d-h):f/(d+h),l=d===r?(a-o)/f+(a<o?6:0):d===a?(o-r)/f+2:(r-a)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},yg=function(e){var t=[],n=[],i=-1;return e.split(er).forEach(function(r){var a=r.match(Jr)||[];t.push.apply(t,a),n.push(i+=a.length+1)}),t.c=n,t},$0=function(e,t,n){var i="",r=(e+i).match(er),a=t?"hsla(":"rgba(",o=0,l,c,u,d;if(!r)return e;if(r=r.map(function(h){return(h=vg(h,t,1))&&a+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=yg(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(er,"1").split(Jr),d=c.length-1;o<d;o++)i+=c[o]+(~l.indexOf(o)?r.shift()||a+"0,0,0,0)":(u.length?u:r.length?r:n).shift());if(!c)for(c=e.split(er),d=c.length-1;o<d;o++)i+=c[o]+r[o];return i+c[d]},er=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in wl)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),ES=/hsl[a]?\(/,Yf=function(e){var t=e.join(" "),n;if(er.lastIndex=0,er.test(t))return n=ES.test(t),e[1]=$0(e[1],n),e[0]=$0(e[0],n,yg(e[1])),!0},Dl,Mi=(function(){var s=Date.now,e=500,t=33,n=s(),i=n,r=1e3/240,a=r,o=[],l,c,u,d,h,f,g=function m(p){var x=s()-i,v=p===!0,b,M,T,E;if((x>e||x<0)&&(n+=x-t),i+=x,T=i-n,b=T-a,(b>0||v)&&(E=++d.frame,h=T-d.time*1e3,d.time=T=T/1e3,a+=b+(b>=r?0:r-b),M=1),v||(l=c(m)),M)for(f=0;f<o.length;f++)o[f](T,h,E,p)};return d={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return h/(1e3/(p||60))},wake:function(){Q0&&(!Pf&&Bf()&&(Is=Pf=window,Hf=Is.document||{},Ui.gsap=ii,(Is.gsapVersions||(Is.gsapVersions=[])).push(ii.version),eg(ch||Is.GreenSockGlobals||!Is.gsap&&Is||{}),_g.forEach(xg)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(p){return setTimeout(p,a-d.time*1e3+1|0)},Dl=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Dl=0,c=Ll},lagSmoothing:function(p,x){e=p||1/0,t=Math.min(x||33,e)},fps:function(p){r=1e3/(p||240),a=d.time*1e3+r},add:function(p,x,v){var b=x?function(M,T,E,_){p(M,T,E,_),d.remove(b)}:p;return d.remove(p),o[v?"unshift":"push"](b),co(),b},remove:function(p,x){~(x=o.indexOf(p))&&o.splice(x,1)&&f>=x&&f--},_listeners:o},d})(),co=function(){return!Dl&&Mi.wake()},Bt={},TS=/^[\d.\-M][\d.\-,\s]/,wS=/["']/g,AS=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,a=n.length,o,l,c;r<a;r++)l=n[r],o=r!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[i]=isNaN(c)?c.replace(wS,"").trim():+c,i=l.substr(o+1).trim();return t},RS=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},CS=function(e){var t=(e+"").split("("),n=Bt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[AS(t[1])]:RS(e).split(",").map(sg)):Bt._CE&&TS.test(e)?Bt._CE("",e):n},PS=function(e){return function(t){return 1-e(1-t)}},$r=function(e,t){return e&&(bn(e)?e:Bt[e]||CS(e))||t},jr=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},a;return di(e,function(o){Bt[o]=Ui[o]=r,Bt[a=o.toLowerCase()]=n;for(var l in r)Bt[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Bt[o+"."+l]=r[l]}),r},Mg=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Tf=function s(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),a=r/Cf*(Math.asin(1/i)||0),o=function(u){return u===1?1:i*Math.pow(2,-10*u)*eS((u-a)*r)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:Mg(o);return r=Cf/r,l.config=function(c,u){return s(e,c,u)},l},wf=function s(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:Mg(n);return i.config=function(r){return s(e,r)},i};di("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;jr(s+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});Bt.Linear.easeNone=Bt.none=Bt.Linear.easeIn;jr("Elastic",Tf("in"),Tf("out"),Tf());(function(s,e){var t=1/e,n=2*t,i=2.5*t,r=function(o){return o<t?s*o*o:o<n?s*Math.pow(o-1.5/e,2)+.75:o<i?s*(o-=2.25/e)*o+.9375:s*Math.pow(o-2.625/e,2)+.984375};jr("Bounce",function(a){return 1-r(1-a)},r)})(7.5625,2.75);jr("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});jr("Circ",function(s){return-(K0(1-s*s)-1)});jr("Sine",function(s){return s===1?1:-Q2(s*K2)+1});jr("Back",wf("in"),wf("out"),wf());Bt.SteppedEase=Bt.steps=Ui.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,a=1-en;return function(o){return((i*Ul(0,a,o)|0)+r)*n}}};Pl.ease=Bt["quad.out"];di("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return Vf+=s+","+s+"Params,"});var $f=function(e,t){this.id=j2++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Xf,this.set=t?t.getSetter:Mh},Nl=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,lo(this,+t.duration,1,1),this.data=t.data,fn&&(this._ctx=fn,fn.data.push(this)),Dl||Mi.wake()}var e=s.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,lo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(co(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(yh(this,n),!r._dp||r.parent||og(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Ls(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===en||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),ig(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+X0(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+X0(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?oo(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-en?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?dh(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-en?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||r>0&&r<o)&&this.totalTime(Ul(-Math.abs(this._delay),o,r),i!==!1),vh(this),uS(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{co(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==en,a;if(r)for(this._tTime-=en,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+en){r=!1;break}a=a._next}this.totalTime(i,r)}return this},e.startTime=function(n){if(arguments.length){this._start=gn(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Ls(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Si(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?dh(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=aS);var i=Zn;return Zn=n,qf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Zn=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,q0(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,q0(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Ji(this,n),Si(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Si(i)),this._dur||(this._zTime=-en),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-en:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-en,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-en)},e.eventCallback=function(n,i,r){var a=this.vars;return arguments.length>1?(i?(a[n]=i,r&&(a[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},e.then=function(n){var i=this,r=i._prom;return new Promise(function(a){var o=bn(n)?n:rg,l=function(){var u=i.then;i.then=null,r&&r(),bn(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=u),a(o),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){Tl(this)},s})();Oi(Nl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-en,_prom:0,_ps:!1,_rts:1});var ti=(function(s){J0(e,s);function e(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=Si(n.sortChildren),_n&&Ls(n.parent||_n,Qs(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&lg(Qs(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,a){return Rl(0,arguments,this),this},t.from=function(i,r,a){return Rl(1,arguments,this),this},t.fromTo=function(i,r,a,o){return Rl(2,arguments,this),this},t.set=function(i,r,a){return r.duration=0,r.parent=this,Al(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Rn(i,r,Ji(this,a),1),this},t.call=function(i,r,a){return Ls(this,Rn.delayedCall(0,i,r),a)},t.staggerTo=function(i,r,a,o,l,c,u){return a.duration=r,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new Rn(i,a,Ji(this,l)),this},t.staggerFrom=function(i,r,a,o,l,c,u){return a.runBackwards=1,Al(a).immediateRender=Si(a.immediateRender),this.staggerTo(i,r,a,o,l,c,u)},t.staggerFromTo=function(i,r,a,o,l,c,u,d){return o.startAt=a,Al(o).immediateRender=Si(o.immediateRender),this.staggerTo(i,r,o,l,c,u,d)},t.render=function(i,r,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:gn(i),d=this._zTime<0!=i<0&&(this._initted||!c),h,f,g,m,p,x,v,b,M,T,E,_;if(this!==_n&&u>l&&i>=0&&(u=l),u!==this._tTime||a||d){if(o!==this._time&&c&&(u+=this._time-o,i+=this._time-o),h=u,M=this._start,b=this._ts,x=!b,d&&(c||(o=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(E=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,r,a);if(h=gn(u%p),u===l?(m=this._repeat,h=c):(T=gn(u/p),m=~~T,m&&m===T&&(h=c,m--),h>c&&(h=c)),T=oo(this._tTime,p),!o&&this._tTime&&T!==m&&this._tTime-T*p-this._dur<=0&&(T=m),E&&m&1&&(h=c-h,_=1),m!==T&&!this._lock){var S=E&&T&1,C=S===(E&&m&1);if(m<T&&(S=!S),o=S?0:u%c?c:u,this._lock=1,this.render(o||(_?0:gn(m*p)),r,!c)._lock=0,this._tTime=u,!r&&this.parent&&Fi(this,"onRepeat"),this.vars.repeatRefresh&&!_&&(this.invalidate()._lock=1,T=m),o&&o!==this._time||x!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,C&&(this._lock=2,o=S?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!_&&this.invalidate()),this._lock=0,!this._ts&&!x)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=pS(this,gn(o),gn(h)),v&&(u-=h-(h=v._start))),this._tTime=u,this._time=h,this._act=!!b,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&u&&c&&!r&&!T&&(Fi(this,"onStart"),this._tTime!==u))return this;if(h>=o&&i>=0)for(f=this._first;f;){if(g=f._next,(f._act||h>=f._start)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,r,a);if(f.render(f._ts>0?(h-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(h-f._start)*f._ts,r,a),h!==this._time||!this._ts&&!x){v=0,g&&(u+=this._zTime=-en);break}}f=g}else{f=this._last;for(var I=i<0?i:h;f;){if(g=f._prev,(f._act||I<=f._end)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,r,a);if(f.render(f._ts>0?(I-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(I-f._start)*f._ts,r,a||Zn&&qf(f)),h!==this._time||!this._ts&&!x){v=0,g&&(u+=this._zTime=I?-en:en);break}}f=g}}if(v&&!r&&(this.pause(),v.render(h>=o?0:-en)._zTime=h>=o?1:-1,this._ts))return this._start=M,vh(this),this.render(i,r,a);this._onUpdate&&!r&&Fi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(M===this._start||Math.abs(b)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Er(this,1),!r&&!(i<0&&!o)&&(u||o||!l)&&(Fi(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var a=this;if(tr(r)||(r=Ji(this,r,i)),!(i instanceof Nl)){if(ni(i))return i.forEach(function(o){return a.add(o,r)}),this;if(zn(i))return this.addLabel(i,r);if(bn(i))i=Rn.delayedCall(0,i);else return this}return this!==i?Ls(this,i,r):this},t.getChildren=function(i,r,a,o){i===void 0&&(i=!0),r===void 0&&(r=!0),a===void 0&&(a=!0),o===void 0&&(o=-Ki);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Rn?r&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,a)))),c=c._next;return l},t.getById=function(i){for(var r=this.getChildren(1,1,1),a=r.length;a--;)if(r[a].vars.id===i)return r[a]},t.remove=function(i){return zn(i)?this.removeLabel(i):bn(i)?this.killTweensOf(i):(i.parent===this&&xh(this,i),i===this._recent&&(this._recent=this._last),Yr(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=gn(Mi.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=Ji(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,a){var o=Rn.delayedCall(0,r||Ll,a);return o.data="isPause",this._hasPause=1,Ls(this,o,Ji(this,i))},t.removePause=function(i){var r=this._first;for(i=Ji(this,i);r;)r._start===i&&r.data==="isPause"&&Er(r),r=r._next},t.killTweensOf=function(i,r,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)Mr!==o[l]&&o[l].kill(i,r);return this},t.getTweensOf=function(i,r){for(var a=[],o=ji(i),l=this._first,c=tr(r),u;l;)l instanceof Rn?oS(l._targets,o)&&(c?(!Mr||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&a.push(l):(u=l.getTweensOf(o,r)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(i,r){r=r||{};var a=this,o=Ji(a,i),l=r,c=l.startAt,u=l.onStart,d=l.onStartParams,h=l.immediateRender,f,g=Rn.to(a,Oi({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||en,onStart:function(){if(a.pause(),!f){var p=r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());g._dur!==p&&lo(g,p,0,1).render(g._time,!0,!0),f=1}u&&u.apply(g,d||[])}},r));return h?g.render(0):g},t.tweenFromTo=function(i,r,a){return this.tweenTo(r,Oi({startAt:{time:Ji(this,i)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),Y0(this,Ji(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),Y0(this,Ji(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+en)},t.shiftChildren=function(i,r,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=gn(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(r)for(c in l)l[c]>=a&&(l[c]+=i);return Yr(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,a;r;)a=r._next,this.remove(r),r=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Yr(this)},t.totalDuration=function(i){var r=0,a=this,o=a._last,l=Ki,c,u,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(d=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Ls(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(r-=u,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=gn(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>r&&o._ts&&(r=o._end),o=c;lo(a,a===_n&&a._time>r?a._time:r,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(i){if(_n._ts&&(ig(_n,dh(i,_n)),ng=Mi.frame),Mi.frame>=V0){V0+=bi.autoSleep||120;var r=_n._first;if((!r||!r._ts)&&bi.autoSleep&&Mi._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||Mi.sleep()}}},e})(Nl);Oi(ti.prototype,{_lock:0,_hasPause:0,_forcing:0});var IS=function(e,t,n,i,r,a,o){var l=new fi(this._pt,e,t,0,1,Qf,null,r),c=0,u=0,d,h,f,g,m,p,x,v;for(l.b=n,l.e=i,n+="",i+="",(x=~i.indexOf("random("))&&(i=uo(i)),a&&(v=[n,i],a(v,e,t),n=v[0],i=v[1]),h=n.match(Sf)||[];d=Sf.exec(i);)g=d[0],m=i.substring(c,d.index),f?f=(f+1)%5:m.substr(-5)==="rgba("&&(f=1),g!==h[u++]&&(p=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:m||u===1?m:",",s:p,c:g.charAt(1)==="="?Kr(p,g)-p:parseFloat(g)-p,m:f&&f<4?Math.round:0},c=Sf.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(kf.test(i)||x)&&(l.e=0),this._pt=l,l},Zf=function(e,t,n,i,r,a,o,l,c,u){bn(i)&&(i=i(r||0,e,a));var d=e[t],h=n!=="get"?n:bn(d)?c?e[t.indexOf("set")||!bn(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,f=bn(d)?c?US:bg:jf,g;if(zn(i)&&(~i.indexOf("random(")&&(i=uo(i)),i.charAt(1)==="="&&(g=Kr(h,i)+(Jn(h)||0),(g||g===0)&&(i=g))),!u||h!==i||Uf)return!isNaN(h*i)&&i!==""?(g=new fi(this._pt,e,t,+h||0,i-(h||0),typeof d=="boolean"?BS:Eg,0,f),c&&(g.fp=c),o&&g.modifier(o,this,e),this._pt=g):(!d&&!(t in e)&&_h(t,i),IS.call(this,e,t,h,i,f,l||bi.stringFilter,c))},LS=function(e,t,n,i,r){if(bn(e)&&(e=Cl(e,r,t,n,i)),!Ds(e)||e.style&&e.nodeType||ni(e)||j0(e))return zn(e)?Cl(e,r,t,n,i):e;var a={},o;for(o in e)a[o]=Cl(e[o],r,t,n,i);return a},Jf=function(e,t,n,i,r,a){var o,l,c,u;if(yi[e]&&(o=new yi[e]).init(r,o.rawVars?t[e]:LS(t[e],i,r,a,n),n,i,a)!==!1&&(n._pt=l=new fi(n._pt,r,e,0,1,o.render,o,0,o.priority),n!==ro))for(c=n._ptLookup[n._targets.indexOf(r)],u=o._props.length;u--;)c[o._props[u]]=l;return o},Mr,Uf,Kf=function s(e,t,n){var i=e.vars,r=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,h=i.keyframes,f=i.autoRevert,g=e._dur,m=e._startAt,p=e._targets,x=e.parent,v=x&&x.data==="nested"?x.vars.targets:p,b=e._overwrite==="auto"&&!Of,M=e.timeline,T=i.easeReverse||d,E,_,S,C,I,R,U,L,P,H,X,G,j;if(M&&(!h||!r)&&(r="none"),e._ease=$r(r,Pl.ease),e._rEase=T&&($r(T)||e._ease),e._from=!M&&!!i.runBackwards,e._from&&(e.ratio=1),!M||h&&!i.stagger){if(L=p[0]?br(p[0]).harness:0,G=L&&i[L.prop],E=hh(i,Gf),m&&(m._zTime<0&&m.progress(1),t<0&&u&&o&&!f?m.render(-1,!0):m.revert(u&&g?ah:rS),m._lazy=0),a){if(Er(e._startAt=Rn.set(p,Oi({data:"isStart",overwrite:!1,parent:x,immediateRender:!0,lazy:!m&&Si(l),startAt:null,delay:0,onUpdate:c&&function(){return Fi(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Zn||!o&&!f)&&e._startAt.revert(ah),o&&g&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&g&&!m){if(t&&(o=!1),S=Oi({overwrite:!1,data:"isFromStart",lazy:o&&!m&&Si(l),immediateRender:o,stagger:0,parent:x},E),G&&(S[L.prop]=G),Er(e._startAt=Rn.set(p,S)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Zn?e._startAt.revert(ah):e._startAt.render(-1,!0)),e._zTime=t,!o)s(e._startAt,en,en);else if(!t)return}for(e._pt=e._ptCache=0,l=g&&Si(l)||l&&!g,_=0;_<p.length;_++){if(I=p[_],U=I._gsap||Wf(p)[_]._gsap,e._ptLookup[_]=H={},If[U.id]&&Sr.length&&uh(),X=v===p?_:v.indexOf(I),L&&(P=new L).init(I,G||E,e,X,v)!==!1&&(e._pt=C=new fi(e._pt,I,P.name,0,1,P.render,P,0,P.priority),P._props.forEach(function(J){H[J]=C}),P.priority&&(R=1)),!L||G)for(S in E)yi[S]&&(P=Jf(S,E,e,X,I,v))?P.priority&&(R=1):H[S]=C=Zf.call(e,I,S,"get",E[S],X,v,0,i.stringFilter);e._op&&e._op[_]&&e.kill(I,e._op[_]),b&&e._pt&&(Mr=e,_n.killTweensOf(I,H,e.globalTime(t)),j=!e.parent,Mr=0),e._pt&&l&&(If[U.id]=1)}R&&tp(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!j,h&&t<=0&&M.render(Ki,!0,!0)},DS=function(e,t,n,i,r,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,d,h,f;if(!c)for(c=e._ptCache[t]=[],h=e._ptLookup,f=e._targets.length;f--;){if(u=h[f][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Uf=1,e.vars[t]="+=0",Kf(e,o),Uf=0,l?Il(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)d=c[f],u=d._pt||d,u.s=(i||i===0)&&!r?i:u.s+(i||0)+a*u.c,u.c=n-u.s,d.e&&(d.e=En(n)+Jn(d.e)),d.b&&(d.b=u.s+Jn(d.b))},NS=function(e,t){var n=e[0]?br(e[0]).harness:0,i=n&&n.aliases,r,a,o,l;if(!i)return t;r=ao({},t);for(a in i)if(a in r)for(l=i[a].split(","),o=l.length;o--;)r[l[o]]=r[a];return r},FS=function(e,t,n,i){var r=t.ease||i||"power1.inOut",a,o;if(ni(t))o=n[e]||(n[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:r})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:r})},Cl=function(e,t,n,i,r){return bn(e)?e.call(t,n,i,r):zn(e)&&~e.indexOf("random(")?uo(e):e},ph=Vf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Sg={};di(ph+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return Sg[s]=1});ph=ph.split(",");var Rn=(function(s){J0(e,s);function e(n,i,r,a){var o;typeof i=="number"&&(r.duration=i,i=r,r=null),o=s.call(this,a?i:Al(i))||this;var l=o.vars,c=l.duration,u=l.delay,d=l.immediateRender,h=l.stagger,f=l.overwrite,g=l.keyframes,m=l.defaults,p=l.scrollTrigger,x=i.parent||_n,v=(ni(n)||j0(n)?tr(n[0]):"length"in i)?[n]:ji(n),b,M,T,E,_,S,C,I;if(o._targets=v.length?Wf(v):Il("GSAP target "+n+" not found. https://gsap.com",!bi.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=f,g||h||rh(c)||rh(u)){i=o.vars;var R=i.easeReverse||i.yoyoEase;if(b=o.timeline=new ti({data:"nested",defaults:m||{},targets:x&&x.data==="nested"?x.vars.targets:v}),b.kill(),b.parent=b._dp=Qs(o),b._start=0,h||rh(c)||rh(u)){if(E=v.length,C=h&&dg(h),Ds(h))for(_ in h)~ph.indexOf(_)&&(I||(I={}),I[_]=h[_]);for(M=0;M<E;M++)T=hh(i,Sg),T.stagger=0,R&&(T.easeReverse=R),I&&ao(T,I),S=v[M],T.duration=+Cl(c,Qs(o),M,S,v),T.delay=(+Cl(u,Qs(o),M,S,v)||0)-o._delay,!h&&E===1&&T.delay&&(o._delay=u=T.delay,o._start+=u,T.delay=0),b.to(S,T,C?C(M,S,v):0),b._ease=Bt.none;b.duration()?c=u=0:o.timeline=0}else if(g){Al(Oi(b.vars.defaults,{ease:"none"})),b._ease=$r(g.ease||i.ease||"none");var U=0,L,P,H;if(ni(g))g.forEach(function(X){return b.to(v,X,">")}),b.duration();else{T={};for(_ in g)_==="ease"||_==="easeEach"||FS(_,g[_],T,g.easeEach);for(_ in T)for(L=T[_].sort(function(X,G){return X.t-G.t}),U=0,M=0;M<L.length;M++)P=L[M],H={ease:P.e,duration:(P.t-(M?L[M-1].t:0))/100*c},H[_]=P.v,b.to(v,H,U),U+=H.duration;b.duration()<c&&b.to({},{duration:c-b.duration()})}}c||o.duration(c=b.duration())}else o.timeline=0;return f===!0&&!Of&&(Mr=Qs(o),_n.killTweensOf(v),Mr=0),Ls(x,Qs(o),r),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(d||!c&&!g&&o._start===gn(x._time)&&Si(d)&&hS(Qs(o))&&x.data!=="nested")&&(o._tTime=-en,o.render(Math.max(0,-u)||0)),p&&lg(Qs(o),p),o}var t=e.prototype;return t.render=function(i,r,a){var o=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-en&&!u?l:i<en?0:i,h,f,g,m,p,x,v,b;if(!c)fS(this,i,r,a);else if(d!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=d,b=this.timeline,this._repeat){if(m=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(m*100+i,r,a);if(h=gn(d%m),d===l?(g=this._repeat,h=c):(p=gn(d/m),g=~~p,g&&g===p?(h=c,g--):h>c&&(h=c)),x=this._yoyo&&g&1,x&&(h=c-h),p=oo(this._tTime,m),h===o&&!a&&this._initted&&g===p)return this._tTime=d,this;g!==p&&this.vars.repeatRefresh&&!x&&!this._lock&&h!==m&&this._initted&&(this._lock=a=1,this.render(gn(m*g),!0).invalidate()._lock=0)}if(!this._initted){if(cg(this,u?i:h,a,r,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&g!==p))return this;if(c!==this._dur)return this.render(i,r,a)}if(this._rEase){var M=h<o;if(M!==this._inv){var T=M?o:c-o;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=T?(M?-1:1)/T:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(h/c);if(this._from&&(this.ratio=v=1-v),this._tTime=d,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!r&&!p&&(Fi(this,"onStart"),this._tTime!==d))return this;for(f=this._pt;f;)f.r(v,f.d),f=f._next;b&&b.render(i<0?i:b._dur*b._ease(h/this._dur),r,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(u&&Lf(this,i,r,a),Fi(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!r&&this.parent&&Fi(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&Lf(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Er(this,1),!r&&!(u&&!o)&&(d||o||x)&&(Fi(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,a,o,l){Dl||Mi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Kf(this,c),u=this._ease(c/this._dur),DS(this,i,r,a,o,u,c,l)?this.resetTo(i,r,a,o,1):(yh(this,0),this.parent||ag(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Tl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Zn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Mr&&Mr.vars.overwrite!==!0)._first||Tl(this),this.parent&&a!==this.timeline.totalDuration()&&lo(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?ji(i):o,c=this._ptLookup,u=this._pt,d,h,f,g,m,p,x;if((!r||r==="all")&&cS(o,l))return r==="all"&&(this._pt=0),Tl(this);for(d=this._op=this._op||[],r!=="all"&&(zn(r)&&(m={},di(r,function(v){return m[v]=1}),r=m),r=NS(o,r)),x=o.length;x--;)if(~l.indexOf(o[x])){h=c[x],r==="all"?(d[x]=r,g=h,f={}):(f=d[x]=d[x]||{},g=r);for(m in g)p=h&&h[m],p&&((!("kill"in p.d)||p.d.kill(m)===!0)&&xh(this,p,"_pt"),delete h[m]),f!=="all"&&(f[m]=1)}return this._initted&&!this._pt&&u&&Tl(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return Rl(1,arguments)},e.delayedCall=function(i,r,a,o){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(i,r,a){return Rl(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,a){return _n.killTweensOf(i,r,a)},e})(Nl);Oi(Rn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});di("staggerTo,staggerFrom,staggerFromTo",function(s){Rn[s]=function(){var e=new ti,t=Df.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});var jf=function(e,t,n){return e[t]=n},bg=function(e,t,n){return e[t](n)},US=function(e,t,n,i){return e[t](i.fp,n)},OS=function(e,t,n){return e.setAttribute(t,n)},Mh=function(e,t){return bn(e[t])?bg:gh(e[t])&&e.setAttribute?OS:jf},Eg=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},BS=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Qf=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},ep=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},zS=function(e,t,n,i){for(var r=this._pt,a;r;)a=r._next,r.p===i&&r.modifier(e,t,n),r=a},kS=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?xh(this,t,"_pt"):t.dep||(n=1),t=i;return!n},HS=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},tp=function(e){for(var t=e._pt,n,i,r,a;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:a)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:a=t,t=n}e._pt=r},fi=(function(){function s(t,n,i,r,a,o,l,c,u){this.t=n,this.s=r,this.c=a,this.p=i,this.r=o||Eg,this.d=l||this,this.set=c||jf,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=HS,this.m=n,this.mt=r,this.tween=i},s})();di(Vf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return Gf[s]=1});Ui.TweenMax=Ui.TweenLite=Rn;Ui.TimelineLite=Ui.TimelineMax=ti;_n=new ti({sortChildren:!1,defaults:Pl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});bi.stringFilter=Yf;var Zr=[],lh={},GS=[],Z0=0,VS=0,Af=function(e){return(lh[e]||GS).map(function(t){return t()})},Fl=function(){var e=Date.now(),t=[];e-Z0>2&&(Af("matchMediaInit"),Zr.forEach(function(n){var i=n.queries,r=n.conditions,a,o,l,c;for(o in i)a=Is.matchMedia(i[o]).matches,a&&(l=1),a!==r[o]&&(r[o]=a,c=1);c&&(n.revert(),l&&t.push(n))}),Af("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Z0=e,Af("matchMedia"))},Tg=(function(){function s(t,n){this.selector=n&&Nf(n),this.data=[],this._r=[],this.isReverted=!1,this.id=VS++,t&&this.add(t)}var e=s.prototype;return e.add=function(n,i,r){bn(n)&&(r=i,i=n,n=bn);var a=this,o=function(){var c=fn,u=a.selector,d;return c&&c!==a&&c.data.push(a),r&&(a.selector=Nf(r)),fn=a,d=i.apply(a,arguments),bn(d)&&a._r.push(d),fn=c,a.selector=u,a.isReverted=!1,d};return a.last=o,n===bn?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var i=fn;fn=null,n(this),fn=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof Rn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var o=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof ti?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Rn)&&c.revert&&c.revert(n);r._r.forEach(function(u){return u(n,r)}),r.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=Zr.length;a--;)Zr[a].id===this.id&&Zr.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(Fl):o.removeEventListener("change",Fl)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},s})(),WS=(function(){function s(t){this.contexts=[],this.scope=t,fn&&fn.data.push(this)}var e=s.prototype;return e.add=function(n,i,r){Ds(n)||(n={matches:n});var a=new Tg(0,r||this.scope),o=a.conditions={},l,c,u;fn&&!a.selector&&(a.selector=fn.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?u=1:(l=Is.matchMedia(n[c]),l&&(Zr.indexOf(a)<0&&Zr.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(Fl):l.addEventListener("change",Fl),(a._mqs||(a._mqs=[])).push(l)));return u&&i(a,function(d){return a.add(null,d)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),mh={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return xg(i)})},timeline:function(e){return new ti(e)},getTweensOf:function(e,t){return _n.getTweensOf(e,t)},getProperty:function(e,t,n,i){zn(e)&&(e=ji(e)[0]);var r=br(e||{}).get,a=n?rg:sg;return n==="native"&&(n=""),e&&(t?a((yi[t]&&yi[t].get||r)(e,t,n,i)):function(o,l,c){return a((yi[o]&&yi[o].get||r)(e,o,l,c))})},quickSetter:function(e,t,n){if(e=ji(e),e.length>1){var i=e.map(function(u){return ii.quickSetter(u,t,n)}),r=i.length;return function(u){for(var d=r;d--;)i[d](u)}}e=e[0]||{};var a=yi[t],o=br(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var d=new a;ro._pt=0,d.init(e,n?u+n:u,ro,0,[e]),d.render(1,d),ro._pt&&ep(1,ro)}:o.set(e,l);return a?c:function(u){return c(e,l,n?u+n:u,o,1)}},quickTo:function(e,t,n){var i,r=ii.to(e,Oi((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,u){return r.resetTo(t,l,c,u)};return a.tween=r,a},isTweening:function(e){return _n.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=$r(e.ease,Pl.ease)),W0(Pl,e||{})},config:function(e){return W0(bi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,a=e.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!yi[o]&&!Ui[o]&&Il(t+" effect requires "+o+" plugin.")}),bf[t]=function(o,l,c){return n(ji(o),Oi(l||{},r),c)},a&&(ti.prototype[t]=function(o,l,c){return this.add(bf[t](o,Ds(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){Bt[e]=$r(t)},parseEase:function(e,t){return arguments.length?$r(e,t):Bt},getById:function(e){return _n.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new ti(e),i,r;for(n.smoothChildTiming=Si(e.smoothChildTiming),_n.remove(n),n._dp=0,n._time=n._tTime=_n._time,i=_n._first;i;)r=i._next,(t||!(!i._dur&&i instanceof Rn&&i.vars.onComplete===i._targets[0]))&&Ls(n,i,i._start-i._delay),i=r;return Ls(_n,n,0),n},context:function(e,t){return e?new Tg(e,t):fn},matchMedia:function(e){return new WS(e)},matchMediaRefresh:function(){return Zr.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Fl()},addEventListener:function(e,t){var n=lh[e]||(lh[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=lh[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:MS,wrapYoyo:SS,distribute:dg,random:pg,snap:fg,normalize:yS,getUnit:Jn,clamp:gS,splitColor:vg,toArray:ji,selector:Nf,mapRange:gg,pipe:xS,unitize:vS,interpolate:bS,shuffle:hg},install:eg,effects:bf,ticker:Mi,updateRoot:ti.updateRoot,plugins:yi,globalTimeline:_n,core:{PropTween:fi,globals:tg,Tween:Rn,Timeline:ti,Animation:Nl,getCache:br,_removeLinkedListItem:xh,reverting:function(){return Zn},context:function(e){return e&&fn&&(fn.data.push(e),e._ctx=fn),fn},suppressOverwrites:function(e){return Of=e}}};di("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return mh[s]=Rn[s]});Mi.add(ti.updateRoot);ro=mh.to({},{duration:0});var XS=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},qS=function(e,t){var n=e._targets,i,r,a;for(i in t)for(r=n.length;r--;)a=e._ptLookup[r][i],a&&(a=a.d)&&(a._pt&&(a=XS(a,i)),a&&a.modifier&&a.modifier(t[i],e,n[r],i))},Rf=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,a){a._onInit=function(o){var l,c;if(zn(r)&&(l={},di(r,function(u){return l[u]=1}),r=l),t){l={};for(c in r)l[c]=t(r[c]);r=l}qS(o,r)}}}},ii=mh.registerPlugin({name:"attr",init:function(e,t,n,i,r){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],i,r,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)Zn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Rf("roundProps",Ff),Rf("modifiers"),Rf("snap",fg))||mh;Rn.version=ti.version=ii.version="3.15.1";Q0=1;Bf()&&co();var YS=Bt.Power0,$S=Bt.Power1,ZS=Bt.Power2,JS=Bt.Power3,KS=Bt.Power4,jS=Bt.Linear,QS=Bt.Quad,eb=Bt.Cubic,tb=Bt.Quart,nb=Bt.Quint,ib=Bt.Strong,sb=Bt.Elastic,rb=Bt.Back,ab=Bt.SteppedEase,ob=Bt.Bounce,lb=Bt.Sine,cb=Bt.Expo,ub=Bt.Circ;var wg,wr,fo,op,na,hb,Ag,lp,db=function(){return typeof window<"u"},ir={},ta=180/Math.PI,po=Math.PI/180,ho=Math.atan2,Rg=1e8,cp=/([A-Z])/g,fb=/(left|right|width|margin|padding|x)/i,pb=/[\s,\(]\S/,Ns={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},ip=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},mb=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},gb=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},_b=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},xb=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Ug=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Og=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},vb=function(e,t,n){return e.style[t]=n},yb=function(e,t,n){return e.style.setProperty(t,n)},Mb=function(e,t,n){return e._gsap[t]=n},Sb=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},bb=function(e,t,n,i,r){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(r,a)},Eb=function(e,t,n,i,r){var a=e._gsap;a[t]=n,a.renderTransform(r,a)},xn="transform",Ei=xn+"Origin",Tb=function s(e,t){var n=this,i=this.target,r=i.style,a=i._gsap;if(e in ir&&r){if(this.tfm=this.tfm||{},e!=="transform")e=Ns[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=nr(i,o)}):this.tfm[e]=a.x?a[e]:nr(i,e),e===Ei&&(this.tfm.zOrigin=a.zOrigin);else return Ns.transform.split(",").forEach(function(o){return s.call(n,o,t)});if(this.props.indexOf(xn)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Ei,t,"")),e=xn}(r||t)&&this.props.push(e,t,r[e])},Bg=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},wb=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,a;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(cp,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=lp(),(!r||!r.isStart)&&!n[xn]&&(Bg(n),i.zOrigin&&n[Ei]&&(n[Ei]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},zg=function(e,t){var n={target:e,props:[],revert:wb,save:Tb};return e._gsap||ii.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},kg,sp=function(e,t){var n=wr.createElementNS?wr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):wr.createElement(e);return n&&n.style?n:wr.createElement(e)},Bi=function s(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(cp,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&s(e,mo(t)||t,1)||""},Cg="O,Moz,ms,Ms,Webkit".split(","),mo=function(e,t,n){var i=t||na,r=i.style,a=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(Cg[a]+e in r););return a<0?null:(a===3?"ms":a>=0?Cg[a]:"")+e},rp=function(){db()&&window.document&&(wg=window,wr=wg.document,fo=wr.documentElement,na=sp("div")||{style:{}},hb=sp("div"),xn=mo(xn),Ei=xn+"Origin",na.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",kg=!!mo("perspective"),lp=ii.core.reverting,op=1)},Pg=function(e){var t=e.ownerSVGElement,n=sp("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),r;i.style.display="block",n.appendChild(i),fo.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),fo.removeChild(n),r},Ig=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Hg=function(e){var t,n;try{t=e.getBBox()}catch{t=Pg(e),n=1}return t&&(t.width||t.height)||n||(t=Pg(e)),t&&!t.width&&!t.x&&!t.y?{x:+Ig(e,["x","cx","x1"])||0,y:+Ig(e,["y","cy","y1"])||0,width:0,height:0}:t},Gg=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Hg(e))},Rr=function(e,t){if(t){var n=e.style,i;t in ir&&t!==Ei&&(t=xn),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(cp,"-$1").toLowerCase())):n.removeAttribute(t)}},Ar=function(e,t,n,i,r,a){var o=new fi(e._pt,t,n,0,1,a?Og:Ug);return e._pt=o,o.b=i,o.e=r,e._props.push(n),o},Lg={deg:1,rad:1,turn:1},Ab={grid:1,flex:1},Cr=function s(e,t,n,i){var r=parseFloat(n)||0,a=(n+"").trim().substr((r+"").length)||"px",o=na.style,l=fb.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,h=i==="px",f=i==="%",g,m,p,x;if(i===a||!r||Lg[i]||Lg[a])return r;if(a!=="px"&&!h&&(r=s(e,t,n,"px")),x=e.getCTM&&Gg(e),(f||a==="%")&&(ir[t]||~t.indexOf("adius")))return g=x?e.getBBox()[l?"width":"height"]:e[u],En(f?r/g*d:r/100*g);if(o[l?"width":"height"]=d+(h?a:i),m=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,x&&(m=(e.ownerSVGElement||{}).parentNode),(!m||m===wr||!m.appendChild)&&(m=wr.body),p=m._gsap,p&&f&&p.width&&l&&p.time===Mi.time&&!p.uncache)return En(r/p.width*d);if(f&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=d+i,g=e[u],v?e.style[t]=v:Rr(e,t)}else(f||a==="%")&&!Ab[Bi(m,"display")]&&(o.position=Bi(e,"position")),m===e&&(o.position="static"),m.appendChild(na),g=na[u],m.removeChild(na),o.position="absolute";return l&&f&&(p=br(m),p.time=Mi.time,p.width=m[u]),En(h?g*r/d:g&&r?d/g*r:0)},nr=function(e,t,n,i){var r;return op||rp(),t in Ns&&t!=="transform"&&(t=Ns[t],~t.indexOf(",")&&(t=t.split(",")[0])),ir[t]&&t!=="transform"?(r=zl(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:bh(Bi(e,Ei))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=Sh[t]&&Sh[t](e,t,n)||Bi(e,t)||Xf(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Cr(e,t,r,n)+n:r},Rb=function(e,t,n,i){if(!n||n==="none"){var r=mo(t,e,1),a=r&&Bi(e,r,1);a&&a!==n?(t=r,n=a):t==="borderColor"&&(n=Bi(e,"borderTopColor"))}var o=new fi(this._pt,e.style,t,0,1,Qf),l=0,c=0,u,d,h,f,g,m,p,x,v,b,M,T;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Bi(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(m=e.style[t],e.style[t]=i,i=Bi(e,t)||i,m?e.style[t]=m:Rr(e,t)),u=[n,i],Yf(u),n=u[0],i=u[1],h=n.match(Jr)||[],T=i.match(Jr)||[],T.length){for(;d=Jr.exec(i);)p=d[0],v=i.substring(l,d.index),g?g=(g+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(g=1),p!==(m=h[c++]||"")&&(f=parseFloat(m)||0,M=m.substr((f+"").length),p.charAt(1)==="="&&(p=Kr(f,p)+M),x=parseFloat(p),b=p.substr((x+"").length),l=Jr.lastIndex-b.length,b||(b=b||bi.units[t]||M,l===i.length&&(i+=b,o.e+=b)),M!==b&&(f=Cr(e,t,m,b)||0),o._pt={_next:o._pt,p:v||c===1?v:",",s:f,c:x-f,m:g&&g<4||t==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=t==="display"&&i==="none"?Og:Ug;return kf.test(i)&&(o.e=0),this._pt=o,o},Dg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Cb=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Dg[n]||n,t[1]=Dg[i]||i,t.join(" ")},Pb=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,a=n._gsap,o,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)o=r[c],ir[o]&&(l=1,o=o==="transformOrigin"?Ei:xn),Rr(n,o);l&&(Rr(n,xn),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",zl(n,1),a.uncache=1,Bg(i)))}},Sh={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var a=e._pt=new fi(e._pt,t,n,0,0,Pb);return a.u=i,a.pr=-10,a.tween=r,e._props.push(n),1}}},Bl=[1,0,0,1,0,0],Vg={},Wg=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Ng=function(e){var t=Bi(e,xn);return Wg(t)?Bl:t.substr(7).match(zf).map(En)},up=function(e,t){var n=e._gsap||br(e),i=e.style,r=Ng(e),a,o,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Bl:r):(r===Bl&&!e.offsetParent&&e!==fo&&!n.svg&&(l=i.display,i.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,fo.appendChild(e)),r=Ng(e),l?i.display=l:Rr(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):fo.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},ap=function(e,t,n,i,r,a){var o=e._gsap,l=r||up(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,d=o.xOffset||0,h=o.yOffset||0,f=l[0],g=l[1],m=l[2],p=l[3],x=l[4],v=l[5],b=t.split(" "),M=parseFloat(b[0])||0,T=parseFloat(b[1])||0,E,_,S,C;n?l!==Bl&&(_=f*p-g*m)&&(S=M*(p/_)+T*(-m/_)+(m*v-p*x)/_,C=M*(-g/_)+T*(f/_)-(f*v-g*x)/_,M=S,T=C):(E=Hg(e),M=E.x+(~b[0].indexOf("%")?M/100*E.width:M),T=E.y+(~(b[1]||b[0]).indexOf("%")?T/100*E.height:T)),i||i!==!1&&o.smooth?(x=M-c,v=T-u,o.xOffset=d+(x*f+v*m)-x,o.yOffset=h+(x*g+v*p)-v):o.xOffset=o.yOffset=0,o.xOrigin=M,o.yOrigin=T,o.smooth=!!i,o.origin=t,o.originIsAbsolute=!!n,e.style[Ei]="0px 0px",a&&(Ar(a,o,"xOrigin",c,M),Ar(a,o,"yOrigin",u,T),Ar(a,o,"xOffset",d,o.xOffset),Ar(a,o,"yOffset",h,o.yOffset)),e.setAttribute("data-svg-origin",M+" "+T)},zl=function(e,t){var n=e._gsap||new $f(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=Bi(e,Ei)||"0",u,d,h,f,g,m,p,x,v,b,M,T,E,_,S,C,I,R,U,L,P,H,X,G,j,J,ee,ve,le,Ge,W,me;return u=d=h=m=p=x=v=b=M=0,f=g=1,n.svg=!!(e.getCTM&&Gg(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[xn]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[xn]!=="none"?l[xn]:"")),i.scale=i.rotate=i.translate="none"),_=up(e,n.svg),n.svg&&(n.uncache?(j=e.getBBox(),c=n.xOrigin-j.x+"px "+(n.yOrigin-j.y)+"px",G=""):G=!t&&e.getAttribute("data-svg-origin"),ap(e,G||c,!!G||n.originIsAbsolute,n.smooth!==!1,_)),T=n.xOrigin||0,E=n.yOrigin||0,_!==Bl&&(R=_[0],U=_[1],L=_[2],P=_[3],u=H=_[4],d=X=_[5],_.length===6?(f=Math.sqrt(R*R+U*U),g=Math.sqrt(P*P+L*L),m=R||U?ho(U,R)*ta:0,v=L||P?ho(L,P)*ta+m:0,v&&(g*=Math.abs(Math.cos(v*po))),n.svg&&(u-=T-(T*R+E*L),d-=E-(T*U+E*P))):(me=_[6],Ge=_[7],ee=_[8],ve=_[9],le=_[10],W=_[11],u=_[12],d=_[13],h=_[14],S=ho(me,le),p=S*ta,S&&(C=Math.cos(-S),I=Math.sin(-S),G=H*C+ee*I,j=X*C+ve*I,J=me*C+le*I,ee=H*-I+ee*C,ve=X*-I+ve*C,le=me*-I+le*C,W=Ge*-I+W*C,H=G,X=j,me=J),S=ho(-L,le),x=S*ta,S&&(C=Math.cos(-S),I=Math.sin(-S),G=R*C-ee*I,j=U*C-ve*I,J=L*C-le*I,W=P*I+W*C,R=G,U=j,L=J),S=ho(U,R),m=S*ta,S&&(C=Math.cos(S),I=Math.sin(S),G=R*C+U*I,j=H*C+X*I,U=U*C-R*I,X=X*C-H*I,R=G,H=j),p&&Math.abs(p)+Math.abs(m)>359.9&&(p=m=0,x=180-x),f=En(Math.sqrt(R*R+U*U+L*L)),g=En(Math.sqrt(X*X+me*me)),S=ho(H,X),v=Math.abs(S)>2e-4?S*ta:0,M=W?1/(W<0?-W:W):0),n.svg&&(G=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!Wg(Bi(e,xn)),G&&e.setAttribute("transform",G))),Math.abs(v)>90&&Math.abs(v)<270&&(r?(f*=-1,v+=m<=0?180:-180,m+=m<=0?180:-180):(g*=-1,v+=v<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=h+a,n.scaleX=En(f),n.scaleY=En(g),n.rotation=En(m)+o,n.rotationX=En(p)+o,n.rotationY=En(x)+o,n.skewX=v+o,n.skewY=b+o,n.transformPerspective=M+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Ei]=bh(c)),n.xOffset=n.yOffset=0,n.force3D=bi.force3D,n.renderTransform=n.svg?Lb:kg?Xg:Ib,n.uncache=0,n},bh=function(e){return(e=e.split(" "))[0]+" "+e[1]},np=function(e,t,n){var i=Jn(t);return En(parseFloat(t)+parseFloat(Cr(e,"x",n+"px",i)))+i},Ib=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Xg(e,t)},Qr="0deg",Ol="0px",ea=") ",Xg=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,h=n.skewX,f=n.skewY,g=n.scaleX,m=n.scaleY,p=n.transformPerspective,x=n.force3D,v=n.target,b=n.zOrigin,M="",T=x==="auto"&&e&&e!==1||x===!0;if(b&&(d!==Qr||u!==Qr)){var E=parseFloat(u)*po,_=Math.sin(E),S=Math.cos(E),C;E=parseFloat(d)*po,C=Math.cos(E),a=np(v,a,_*C*-b),o=np(v,o,-Math.sin(E)*-b),l=np(v,l,S*C*-b+b)}p!==Ol&&(M+="perspective("+p+ea),(i||r)&&(M+="translate("+i+"%, "+r+"%) "),(T||a!==Ol||o!==Ol||l!==Ol)&&(M+=l!==Ol||T?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+ea),c!==Qr&&(M+="rotate("+c+ea),u!==Qr&&(M+="rotateY("+u+ea),d!==Qr&&(M+="rotateX("+d+ea),(h!==Qr||f!==Qr)&&(M+="skew("+h+", "+f+ea),(g!==1||m!==1)&&(M+="scale("+g+", "+m+ea),v.style[xn]=M||"translate(0, 0)"},Lb=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,h=n.scaleY,f=n.target,g=n.xOrigin,m=n.yOrigin,p=n.xOffset,x=n.yOffset,v=n.forceCSS,b=parseFloat(a),M=parseFloat(o),T,E,_,S,C;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=po,c*=po,T=Math.cos(l)*d,E=Math.sin(l)*d,_=Math.sin(l-c)*-h,S=Math.cos(l-c)*h,c&&(u*=po,C=Math.tan(c-u),C=Math.sqrt(1+C*C),_*=C,S*=C,u&&(C=Math.tan(u),C=Math.sqrt(1+C*C),T*=C,E*=C)),T=En(T),E=En(E),_=En(_),S=En(S)):(T=d,S=h,E=_=0),(b&&!~(a+"").indexOf("px")||M&&!~(o+"").indexOf("px"))&&(b=Cr(f,"x",a,"px"),M=Cr(f,"y",o,"px")),(g||m||p||x)&&(b=En(b+g-(g*T+m*_)+p),M=En(M+m-(g*E+m*S)+x)),(i||r)&&(C=f.getBBox(),b=En(b+i/100*C.width),M=En(M+r/100*C.height)),C="matrix("+T+","+E+","+_+","+S+","+b+","+M+")",f.setAttribute("transform",C),v&&(f.style[xn]=C)},Db=function(e,t,n,i,r){var a=360,o=zn(r),l=parseFloat(r)*(o&&~r.indexOf("rad")?ta:1),c=l-i,u=i+c+"deg",d,h;return o&&(d=r.split("_")[1],d==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),d==="cw"&&c<0?c=(c+a*Rg)%a-~~(c/a)*a:d==="ccw"&&c>0&&(c=(c-a*Rg)%a-~~(c/a)*a)),e._pt=h=new fi(e._pt,t,n,i,c,mb),h.e=u,h.u="deg",e._props.push(n),h},Fg=function(e,t){for(var n in t)e[n]=t[n];return e},Nb=function(e,t,n){var i=Fg({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,u,d,h,f,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[xn]=t,o=zl(n,1),Rr(n,xn),n.setAttribute("transform",c)):(c=getComputedStyle(n)[xn],a[xn]=t,o=zl(n,1),a[xn]=c);for(l in ir)c=i[l],u=o[l],c!==u&&r.indexOf(l)<0&&(f=Jn(c),g=Jn(u),d=f!==g?Cr(n,l,c,g):parseFloat(c),h=parseFloat(u),e._pt=new fi(e._pt,o,l,d,h-d,ip),e._pt.u=g||0,e._props.push(l));Fg(o,i)};di("padding,margin,Width,Radius",function(s,e){var t="Top",n="Right",i="Bottom",r="Left",a=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(o){return e<2?s+o:"border"+o+s});Sh[e>1?"border"+s:s]=function(o,l,c,u,d){var h,f;if(arguments.length<4)return h=a.map(function(g){return nr(o,g,c)}),f=h.join(" "),f.split(h[0]).length===5?h[0]:f;h=(u+"").split(" "),f={},a.forEach(function(g,m){return f[g]=h[m]=h[m]||h[(m-1)/2|0]}),o.init(l,f,d)}});var hp={name:"css",register:rp,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var a=this._props,o=e.style,l=n.vars.startAt,c,u,d,h,f,g,m,p,x,v,b,M,T,E,_,S,C;op||rp(),this.styles=this.styles||zg(e),S=this.styles.props,this.tween=n;for(m in t)if(m!=="autoRound"&&(u=t[m],!(yi[m]&&Jf(m,t,n,i,e,r)))){if(f=typeof u,g=Sh[m],f==="function"&&(u=u.call(n,i,e,r),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=uo(u)),g)g(this,e,m,u,n)&&(_=1);else if(m.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(m)+"").trim(),u+="",er.lastIndex=0,er.test(c)||(p=Jn(c),x=Jn(u),x?p!==x&&(c=Cr(e,m,c,x)+x):p&&(u+=p)),this.add(o,"setProperty",c,u,i,r,0,0,m),a.push(m),S.push(m,0,o[m]);else if(f!=="undefined"){if(l&&m in l?(c=typeof l[m]=="function"?l[m].call(n,i,e,r):l[m],zn(c)&&~c.indexOf("random(")&&(c=uo(c)),Jn(c+"")||c==="auto"||(c+=bi.units[m]||Jn(nr(e,m))||""),(c+"").charAt(1)==="="&&(c=nr(e,m))):c=nr(e,m),h=parseFloat(c),v=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),d=parseFloat(u),m in Ns&&(m==="autoAlpha"&&(h===1&&nr(e,"visibility")==="hidden"&&d&&(h=0),S.push("visibility",0,o.visibility),Ar(this,o,"visibility",h?"inherit":"hidden",d?"inherit":"hidden",!d)),m!=="scale"&&m!=="transform"&&(m=Ns[m],~m.indexOf(",")&&(m=m.split(",")[0]))),b=m in ir,b){if(this.styles.save(m),C=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=Bi(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var I=e.style.perspective;e.style.perspective=u,u=Bi(e,"perspective"),I?e.style.perspective=I:Rr(e,"perspective")}d=parseFloat(u)}if(M||(T=e._gsap,T.renderTransform&&!t.parseTransform||zl(e,t.parseTransform),E=t.smoothOrigin!==!1&&T.smooth,M=this._pt=new fi(this._pt,o,xn,0,1,T.renderTransform,T,0,-1),M.dep=1),m==="scale")this._pt=new fi(this._pt,T,"scaleY",T.scaleY,(v?Kr(T.scaleY,v+d):d)-T.scaleY||0,ip),this._pt.u=0,a.push("scaleY",m),m+="X";else if(m==="transformOrigin"){S.push(Ei,0,o[Ei]),u=Cb(u),T.svg?ap(e,u,0,E,0,this):(x=parseFloat(u.split(" ")[2])||0,x!==T.zOrigin&&Ar(this,T,"zOrigin",T.zOrigin,x),Ar(this,o,m,bh(c),bh(u)));continue}else if(m==="svgOrigin"){ap(e,u,1,E,0,this);continue}else if(m in Vg){Db(this,T,m,h,v?Kr(h,v+u):u);continue}else if(m==="smoothOrigin"){Ar(this,T,"smooth",T.smooth,u);continue}else if(m==="force3D"){T[m]=u;continue}else if(m==="transform"){Nb(this,u,e);continue}}else m in o||(m=mo(m)||m);if(b||(d||d===0)&&(h||h===0)&&!pb.test(u)&&m in o)p=(c+"").substr((h+"").length),d||(d=0),x=Jn(u)||(m in bi.units?bi.units[m]:p),p!==x&&(h=Cr(e,m,c,x)),this._pt=new fi(this._pt,b?T:o,m,h,(v?Kr(h,v+d):d)-h,!b&&(x==="px"||m==="zIndex")&&t.autoRound!==!1?xb:ip),this._pt.u=x||0,b&&C!==u?(this._pt.b=c,this._pt.e=C,this._pt.r=_b):p!==x&&x!=="%"&&(this._pt.b=c,this._pt.r=gb);else if(m in o)Rb.call(this,e,m,c,v?v+u:u);else if(m in e)this.add(e,m,c||e[m],v?v+u:u,i,r);else if(m!=="parseTransform"){_h(m,u);continue}b||(m in o?S.push(m,0,o[m]):typeof e[m]=="function"?S.push(m,2,e[m]()):S.push(m,1,c||e[m])),a.push(m)}}_&&tp(this)},render:function(e,t){if(t.tween._time||!lp())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:nr,aliases:Ns,getSetter:function(e,t,n){var i=Ns[t];return i&&i.indexOf(",")<0&&(t=i),t in ir&&t!==Ei&&(e._gsap.x||nr(e,"x"))?n&&Ag===n?t==="scale"?Sb:Mb:(Ag=n||{})&&(t==="scale"?bb:Eb):e.style&&!gh(e.style[t])?vb:~t.indexOf("-")?yb:Mh(e,t)},core:{_removeProperty:Rr,_getMatrix:up}};ii.utils.checkPrefix=mo;ii.core.getStyleSaver=zg;(function(s,e,t,n){var i=di(s+","+e+","+t,function(r){ir[r]=1});di(e,function(r){bi.units[r]="deg",Vg[r]=1}),Ns[i[13]]=s+","+e,di(n,function(r){var a=r.split(":");Ns[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");di("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){bi.units[s]="px"});ii.registerPlugin(hp);var kl=ii.registerPlugin(hp)||ii,Mw=kl.core.Tween;var qg={F:{a:.587,d:[["M",.066,0],["L",.066,.745],["L",.576,.745],["L",.576,.61],["L",.221,.61],["L",.221,.421],["L",.526,.421],["L",.526,.286],["L",.221,.286],["L",.221,0]]},Y:{a:.672,d:[["M",.259,0],["L",.259,.325],["L",.011,.745],["L",.188,.745],["L",.368,.429],["L",.305,.429],["L",.484,.745],["L",.661,.745],["L",.414,.326],["L",.414,0]]},P:{a:.649,d:[["M",.066,0],["L",.066,.745],["L",.352,.745],["Q",.429,.745,.4885,.718],["Q",.548,.691,.582,.638],["Q",.616,.585,.616,.507],["Q",.616,.431,.5815,.378],["Q",.547,.325,.4875,.2975],["Q",.428,.27,.352,.27],["L",.221,.27],["L",.221,0],["M",.221,.405],["L",.353,.405],["Q",.386,.405,.41,.418],["Q",.434,.431,.4475,.454],["Q",.461,.477,.461,.507],["Q",.461,.538,.4475,.561],["Q",.434,.584,.41,.597],["Q",.386,.61,.353,.61],["L",.221,.61]]},C:{a:.772,d:[["M",.42,-.012],["Q",.34,-.012,.2715,.017],["Q",.203,.046,.152,.098],["Q",.101,.15,.0725,.22],["Q",.044,.29,.044,.373],["Q",.044,.456,.072,.5265],["Q",.1,.597,.151,.6485],["Q",.202,.7,.2705,.7285],["Q",.339,.757,.42,.757],["Q",.501,.757,.5655,.73],["Q",.63,.703,.675,.658],["Q",.72,.613,.739,.558],["L",.602,.492],["Q",.583,.546,.5355,.5815],["Q",.488,.617,.42,.617],["Q",.354,.617,.304,.586],["Q",.254,.555,.2265,.5005],["Q",.199,.446,.199,.373],["Q",.199,.3,.2265,.245],["Q",.254,.19,.304,.159],["Q",.354,.128,.42,.128],["Q",.488,.128,.5355,.1635],["Q",.583,.199,.602,.253],["L",.739,.187],["Q",.72,.132,.675,.087],["Q",.63,.042,.5655,.015],["Q",.501,-.012,.42,-.012]]},O:{a:.878,d:[["M",.439,-.012],["Q",.355,-.012,.283,.017],["Q",.211,.046,.1575,.0985],["Q",.104,.151,.074,.221],["Q",.044,.291,.044,.373],["Q",.044,.455,.0735,.525],["Q",.103,.595,.1565,.647],["Q",.21,.699,.282,.728],["Q",.354,.757,.439,.757],["Q",.524,.757,.596,.728],["Q",.668,.699,.7215,.647],["Q",.775,.595,.8045,.525],["Q",.834,.455,.834,.373],["Q",.834,.291,.804,.221],["Q",.774,.151,.7205,.0985],["Q",.667,.046,.595,.017],["Q",.523,-.012,.439,-.012],["M",.439,.128],["Q",.49,.128,.5335,.146],["Q",.577,.164,.61,.1965],["Q",.643,.229,.661,.274],["Q",.679,.319,.679,.373],["Q",.679,.427,.661,.4715],["Q",.643,.516,.61,.549],["Q",.577,.582,.5335,.5995],["Q",.49,.617,.439,.617],["Q",.388,.617,.3445,.5995],["Q",.301,.582,.268,.549],["Q",.235,.516,.217,.4715],["Q",.199,.427,.199,.373],["Q",.199,.319,.217,.274],["Q",.235,.229,.268,.1965],["Q",.301,.164,.3445,.146],["Q",.388,.128,.439,.128]]},R:{a:.667,d:[["M",.066,0],["L",.066,.745],["L",.351,.745],["Q",.428,.745,.4875,.718],["Q",.547,.691,.581,.638],["Q",.615,.585,.615,.507],["Q",.615,.431,.58,.3775],["Q",.545,.324,.486,.297],["L",.656,0],["L",.482,0],["L",.298,.329],["L",.398,.27],["L",.221,.27],["L",.221,0],["M",.221,.405],["L",.352,.405],["Q",.385,.405,.409,.418],["Q",.433,.431,.4465,.454],["Q",.46,.477,.46,.507],["Q",.46,.538,.4465,.561],["Q",.433,.584,.409,.597],["Q",.385,.61,.352,.61],["L",.221,.61]]}};function ia(s,e,t=0){let n=s<e;if(n){let r=Math.round(Math.min(s*.9,e*.78)),a=Math.round((s-r)/2),o=Math.round(Math.min(r*.68,e*.42)),l=e*.016,c=Math.min(24,Math.max(13,s*.039)),u=Math.round(Math.min(Math.max((e-o)/2,t+r*.54+l),e*.95-c*4.1-o-l*2)),d={x:a,y:u,w:r,h:o};return{P:n,toma:d,objeto:d,radio:Math.round(r*.05),hoja:{x:a,w:r,y:t,fin:u-l},sub:u+o+l*1.8}}let i=Math.round(s*.41);return{P:n,toma:{x:i,y:0,w:s-i,h:e},objeto:{x:i,y:0,w:s-i,h:e*.88},radio:0,hoja:{x:s*.04,w:s*.345,y:e*.07,fin:e*.8}}}var sa={r:.27,hex:[[-75.053,-.51,.148],[-74.585,-.51,.18],[-74.819,-.915,.194],[-74.351,-.915,.181],[-75.053,-1.32,.164],[-74.585,-1.32,.194],[-74.118,-1.32,.199],[-73.65,-1.32,.13],[-75.287,-1.725,.156],[-74.819,-1.725,.196],[-74.351,-1.725,.192],[-73.884,-1.725,.122],[-75.988,-2.13,.12],[-75.521,-2.13,.126],[-75.053,-2.13,.128],[-74.585,-2.13,.152],[-74.118,-2.13,.156],[-73.65,-2.13,.193],[-73.182,-2.13,.138],[-76.222,-2.535,.151],[-75.754,-2.535,.139],[-75.287,-2.535,.124],[-74.819,-2.535,.152],[-74.351,-2.535,.175],[-73.884,-2.535,.178],[-73.416,-2.535,.184],[-72.948,-2.535,.136],[-72.481,-2.535,.148],[-72.013,-2.535,.191],[-71.545,-2.535,.129],[-71.078,-2.535,.144],[-70.61,-2.535,.157],[-77.391,-2.94,.164],[-76.923,-2.94,.139],[-76.456,-2.94,.141],[-75.988,-2.94,.148],[-75.521,-2.94,.175],[-75.053,-2.94,.176],[-74.585,-2.94,.167],[-74.118,-2.94,.15],[-73.65,-2.94,.15],[-73.182,-2.94,.139],[-72.715,-2.94,.192],[-72.247,-2.94,.169],[-71.779,-2.94,.187],[-71.312,-2.94,.165],[-70.844,-2.94,.133],[-70.376,-2.94,.192],[-78.093,-3.345,.217],[-77.625,-3.345,.154],[-77.157,-3.345,.164],[-76.69,-3.345,.128],[-76.222,-3.345,.155],[-75.754,-3.345,.149],[-75.287,-3.345,.162],[-74.819,-3.345,.16],[-74.351,-3.345,.134],[-73.884,-3.345,.18],[-73.416,-3.345,.161],[-72.948,-3.345,.169],[-72.481,-3.345,.159],[-72.013,-3.345,.163],[-71.545,-3.345,.188],[-71.078,-3.345,.166],[-70.61,-3.345,.145],[-80.665,-3.75,.176],[-78.326,-3.75,.283],[-77.859,-3.75,.219],[-77.391,-3.75,.169],[-76.923,-3.75,.14],[-76.456,-3.75,.163],[-75.988,-3.75,.176],[-75.521,-3.75,.177],[-75.053,-3.75,.172],[-74.585,-3.75,.172],[-74.118,-3.75,.16],[-73.65,-3.75,.135],[-73.182,-3.75,.198],[-72.715,-3.75,.169],[-72.247,-3.75,.129],[-71.779,-3.75,.127],[-71.312,-3.75,.123],[-70.844,-3.75,.156],[-80.899,-4.155,.244],[-78.56,-4.155,.347],[-78.093,-4.155,.245],[-77.625,-4.155,.158],[-77.157,-4.155,.173],[-76.69,-4.155,.18],[-76.222,-4.155,.197],[-75.754,-4.155,.139],[-75.287,-4.155,.124],[-74.819,-4.155,.19],[-74.351,-4.155,.167],[-73.884,-4.155,.128],[-73.416,-4.155,.192],[-72.948,-4.155,.198],[-72.481,-4.155,.187],[-72.013,-4.155,.145],[-71.545,-4.155,.177],[-71.078,-4.155,.125],[-70.61,-4.155,.137],[-70.142,-4.155,.143],[-81.132,-4.56,.224],[-80.665,-4.56,.236],[-80.197,-4.56,.484],[-79.729,-4.56,.744],[-78.326,-4.56,.498],[-77.859,-4.56,.237],[-77.391,-4.56,.208],[-76.923,-4.56,.178],[-76.456,-4.56,.182],[-75.988,-4.56,.149],[-75.521,-4.56,.193],[-75.053,-4.56,.137],[-74.585,-4.56,.179],[-74.118,-4.56,.177],[-73.65,-4.56,.166],[-73.182,-4.56,.156],[-72.715,-4.56,.192],[-72.247,-4.56,.138],[-80.899,-4.965,.299],[-80.431,-4.965,.392],[-79.963,-4.965,.841],[-79.496,-4.965,1.125],[-78.56,-4.965,.5],[-78.093,-4.965,.347],[-77.625,-4.965,.267],[-77.157,-4.965,.179],[-76.69,-4.965,.156],[-76.222,-4.965,.137],[-75.754,-4.965,.177],[-75.287,-4.965,.192],[-74.819,-4.965,.161],[-74.351,-4.965,.13],[-73.884,-4.965,.175],[-73.416,-4.965,.186],[-72.948,-4.965,.196],[-80.665,-5.37,.226],[-80.197,-5.37,.64],[-79.729,-5.37,.569],[-79.262,-5.37,1.012],[-78.794,-5.37,.821],[-78.326,-5.37,.578],[-77.859,-5.37,.283],[-77.391,-5.37,.209],[-76.923,-5.37,.187],[-76.456,-5.37,.198],[-75.988,-5.37,.177],[-75.521,-5.37,.127],[-75.053,-5.37,.191],[-74.585,-5.37,.16],[-74.118,-5.37,.146],[-73.65,-5.37,.132],[-73.182,-5.37,.132],[-80.431,-5.775,.246],[-79.963,-5.775,.431],[-79.496,-5.775,.904],[-79.028,-5.775,1.002],[-78.56,-5.775,.965],[-78.093,-5.775,.673],[-77.625,-5.775,.316],[-77.157,-5.775,.154],[-76.69,-5.775,.168],[-76.222,-5.775,.141],[-75.754,-5.775,.188],[-75.287,-5.775,.195],[-74.819,-5.775,.192],[-74.351,-5.775,.153],[-73.884,-5.775,.19],[-73.416,-5.775,.198],[-80.665,-6.18,.204],[-80.197,-6.18,.264],[-79.729,-6.18,.601],[-79.262,-6.18,.613],[-78.794,-6.18,1.131],[-78.326,-6.18,.637],[-77.859,-6.18,.449],[-77.391,-6.18,.328],[-76.923,-6.18,.239],[-76.456,-6.18,.188],[-75.988,-6.18,.136],[-75.521,-6.18,.138],[-75.053,-6.18,.166],[-74.585,-6.18,.125],[-74.118,-6.18,.177],[-73.65,-6.18,.177],[-79.963,-6.585,.488],[-79.496,-6.585,.727],[-79.028,-6.585,1.069],[-78.56,-6.585,.953],[-78.093,-6.585,.55],[-77.625,-6.585,.358],[-77.157,-6.585,.28],[-76.69,-6.585,.186],[-76.222,-6.585,.135],[-75.754,-6.585,.181],[-75.287,-6.585,.18],[-74.819,-6.585,.168],[-74.351,-6.585,.142],[-73.884,-6.585,.157],[-73.416,-6.585,.13],[-79.729,-6.99,.473],[-79.262,-6.99,.788],[-78.794,-6.99,.974],[-78.326,-6.99,.688],[-77.859,-6.99,.511],[-77.391,-6.99,.515],[-76.923,-6.99,.267],[-76.456,-6.99,.165],[-75.988,-6.99,.153],[-75.521,-6.99,.184],[-75.053,-6.99,.146],[-74.585,-6.99,.142],[-74.118,-6.99,.191],[-79.496,-7.395,.458],[-79.028,-7.395,.614],[-78.56,-7.395,.737],[-78.093,-7.395,.988],[-77.625,-7.395,.76],[-77.157,-7.395,.459],[-76.69,-7.395,.25],[-76.222,-7.395,.209],[-75.754,-7.395,.203],[-75.287,-7.395,.184],[-74.819,-7.395,.15],[-74.351,-7.395,.146],[-79.262,-7.8,.596],[-78.794,-7.8,.823],[-78.326,-7.8,1.156],[-77.859,-7.8,1.094],[-77.391,-7.8,.548],[-76.923,-7.8,.38],[-76.456,-7.8,.268],[-75.988,-7.8,.136],[-75.521,-7.8,.197],[-75.053,-7.8,.165],[-74.585,-7.8,.166],[-74.118,-7.8,.151],[-78.56,-8.205,.878],[-78.093,-8.205,1.112],[-77.625,-8.205,.633],[-77.157,-8.205,.627],[-76.69,-8.205,.343],[-76.222,-8.205,.203],[-75.754,-8.205,.166],[-75.287,-8.205,.204],[-74.819,-8.205,.197],[-74.351,-8.205,.154],[-73.884,-8.205,.141],[-78.326,-8.61,1.087],[-77.859,-8.61,1.064],[-77.391,-8.61,.955],[-76.923,-8.61,.669],[-76.456,-8.61,.327],[-75.988,-8.61,.272],[-75.521,-8.61,.175],[-75.053,-8.61,.131],[-74.585,-8.61,.184],[-74.118,-8.61,.15],[-73.65,-8.61,.148],[-78.56,-9.015,.694],[-78.093,-9.015,.741],[-77.625,-9.015,1.223],[-77.157,-9.015,.835],[-76.69,-9.015,.572],[-76.222,-9.015,.362],[-75.754,-9.015,.189],[-75.287,-9.015,.141],[-74.819,-9.015,.193],[-74.351,-9.015,.16],[-73.884,-9.015,.132],[-73.416,-9.015,.148],[-78.326,-9.42,.474],[-77.859,-9.42,.765],[-77.391,-9.42,1.01],[-76.923,-9.42,.674],[-76.456,-9.42,.431],[-75.988,-9.42,.288],[-75.521,-9.42,.18],[-75.053,-9.42,.187],[-74.585,-9.42,.195],[-74.118,-9.42,.165],[-73.65,-9.42,.157],[-73.182,-9.42,.147],[-78.093,-9.825,.603],[-77.625,-9.825,1.101],[-77.157,-9.825,1.021],[-76.69,-9.825,.73],[-76.222,-9.825,.445],[-75.754,-9.825,.385],[-75.287,-9.825,.187],[-74.819,-9.825,.153],[-74.351,-9.825,.203],[-73.884,-9.825,.192],[-73.416,-9.825,.128],[-72.948,-9.825,.173],[-72.481,-9.825,.142],[-77.859,-10.23,.488],[-77.391,-10.23,.728],[-76.923,-10.23,.787],[-76.456,-10.23,.967],[-75.988,-10.23,.523],[-75.521,-10.23,.299],[-75.053,-10.23,.239],[-74.585,-10.23,.17],[-74.118,-10.23,.125],[-73.65,-10.23,.161],[-73.182,-10.23,.138],[-72.715,-10.23,.14],[-72.247,-10.23,.181],[-71.779,-10.23,.143],[-71.312,-10.23,.184],[-70.844,-10.23,.178],[-77.625,-10.635,.491],[-77.157,-10.635,.87],[-76.69,-10.635,1.207],[-76.222,-10.635,.801],[-75.754,-10.635,.755],[-75.287,-10.635,.48],[-74.819,-10.635,.295],[-74.351,-10.635,.15],[-73.884,-10.635,.13],[-73.416,-10.635,.165],[-72.948,-10.635,.125],[-72.481,-10.635,.169],[-72.013,-10.635,.177],[-71.545,-10.635,.145],[-71.078,-10.635,.132],[-77.391,-11.04,.728],[-76.923,-11.04,.607],[-76.456,-11.04,1.197],[-75.988,-11.04,1.092],[-75.521,-11.04,.615],[-75.053,-11.04,.459],[-74.585,-11.04,.344],[-74.118,-11.04,.151],[-73.65,-11.04,.18],[-73.182,-11.04,.189],[-72.715,-11.04,.139],[-72.247,-11.04,.158],[-71.779,-11.04,.174],[-71.312,-11.04,.149],[-70.844,-11.04,.182],[-69.909,-11.04,.128],[-77.157,-11.445,.518],[-76.69,-11.445,.777],[-76.222,-11.445,1.192],[-75.754,-11.445,.943],[-75.287,-11.445,.655],[-74.819,-11.445,.617],[-74.351,-11.445,.263],[-73.884,-11.445,.182],[-73.416,-11.445,.216],[-72.948,-11.445,.128],[-72.481,-11.445,.126],[-72.013,-11.445,.142],[-71.545,-11.445,.123],[-71.078,-11.445,.173],[-70.61,-11.445,.133],[-70.142,-11.445,.134],[-69.675,-11.445,.18],[-76.923,-11.85,.535],[-76.456,-11.85,.845],[-75.988,-11.85,.787],[-75.521,-11.85,.714],[-75.053,-11.85,.641],[-74.585,-11.85,.516],[-74.118,-11.85,.415],[-73.65,-11.85,.215],[-73.182,-11.85,.239],[-72.715,-11.85,.171],[-72.247,-11.85,.203],[-71.779,-11.85,.15],[-71.312,-11.85,.14],[-70.844,-11.85,.148],[-70.376,-11.85,.195],[-69.909,-11.85,.178],[-69.441,-11.85,.195],[-76.69,-12.255,.518],[-76.222,-12.255,.701],[-75.754,-12.255,.819],[-75.287,-12.255,1.071],[-74.819,-12.255,.791],[-74.351,-12.255,.467],[-73.884,-12.255,.353],[-73.416,-12.255,.272],[-72.948,-12.255,.227],[-72.481,-12.255,.211],[-72.013,-12.255,.139],[-71.545,-12.255,.178],[-71.078,-12.255,.166],[-70.61,-12.255,.156],[-70.142,-12.255,.161],[-69.675,-12.255,.188],[-69.207,-12.255,.151],[-76.456,-12.66,.474],[-75.988,-12.66,.738],[-75.521,-12.66,1.02],[-75.053,-12.66,1.075],[-74.585,-12.66,1.032],[-74.118,-12.66,.787],[-73.65,-12.66,.638],[-73.182,-12.66,.391],[-72.715,-12.66,.332],[-72.247,-12.66,.204],[-71.779,-12.66,.191],[-71.312,-12.66,.139],[-70.844,-12.66,.138],[-70.376,-12.66,.19],[-69.909,-12.66,.192],[-69.441,-12.66,.173],[-68.973,-12.66,.199],[-76.222,-13.065,.338],[-75.754,-13.065,.727],[-75.287,-13.065,.796],[-74.819,-13.065,.765],[-74.351,-13.065,1.173],[-73.884,-13.065,.669],[-73.416,-13.065,.496],[-72.948,-13.065,.521],[-72.481,-13.065,.362],[-72.013,-13.065,.319],[-71.545,-13.065,.326],[-71.078,-13.065,.175],[-70.61,-13.065,.168],[-70.142,-13.065,.173],[-69.675,-13.065,.155],[-69.207,-13.065,.169],[-75.988,-13.47,.389],[-75.521,-13.47,.483],[-75.053,-13.47,1.009],[-74.585,-13.47,1.009],[-74.118,-13.47,1.194],[-73.65,-13.47,1.123],[-73.182,-13.47,.64],[-72.715,-13.47,.655],[-72.247,-13.47,.461],[-71.779,-13.47,.515],[-71.312,-13.47,.399],[-70.844,-13.47,.255],[-70.376,-13.47,.174],[-69.909,-13.47,.221],[-69.441,-13.47,.14],[-76.222,-13.875,.2],[-75.754,-13.875,.324],[-75.287,-13.875,.637],[-74.819,-13.875,.507],[-74.351,-13.875,.743],[-73.884,-13.875,.698],[-73.416,-13.875,1.005],[-72.948,-13.875,1.18],[-72.481,-13.875,.74],[-72.013,-13.875,.741],[-71.545,-13.875,.674],[-71.078,-13.875,.414],[-70.61,-13.875,.355],[-70.142,-13.875,.209],[-69.675,-13.875,.244],[-69.207,-13.875,.202],[-75.988,-14.28,.215],[-75.521,-14.28,.323],[-75.053,-14.28,.293],[-74.585,-14.28,.53],[-74.118,-14.28,.827],[-73.65,-14.28,.711],[-73.182,-14.28,1.077],[-72.715,-14.28,1.077],[-72.247,-14.28,1.076],[-71.779,-14.28,.727],[-71.312,-14.28,.791],[-70.844,-14.28,.581],[-70.376,-14.28,.386],[-69.909,-14.28,.232],[-69.441,-14.28,.233],[-75.754,-14.685,.164],[-75.287,-14.685,.281],[-74.819,-14.685,.277],[-74.351,-14.685,.349],[-73.884,-14.685,.539],[-73.416,-14.685,.517],[-72.948,-14.685,.642],[-72.481,-14.685,.797],[-72.013,-14.685,.715],[-71.545,-14.685,1.117],[-71.078,-14.685,.615],[-70.61,-14.685,.519],[-70.142,-14.685,.436],[-69.675,-14.685,.408],[-75.053,-15.09,.235],[-74.585,-15.09,.166],[-74.118,-15.09,.323],[-73.65,-15.09,.341],[-73.182,-15.09,.539],[-72.715,-15.09,.671],[-72.247,-15.09,.611],[-71.779,-15.09,.868],[-71.312,-15.09,.984],[-70.844,-15.09,.844],[-70.376,-15.09,.807],[-69.909,-15.09,.675],[-69.441,-15.09,.549],[-74.819,-15.495,.171],[-74.351,-15.495,.197],[-73.884,-15.495,.266],[-73.416,-15.495,.285],[-72.948,-15.495,.299],[-72.481,-15.495,.494],[-72.013,-15.495,.729],[-71.545,-15.495,.799],[-71.078,-15.495,1.088],[-70.61,-15.495,.807],[-70.142,-15.495,.963],[-69.675,-15.495,.64],[-74.118,-15.9,.159],[-73.65,-15.9,.158],[-73.182,-15.9,.154],[-72.715,-15.9,.277],[-72.247,-15.9,.417],[-71.779,-15.9,.358],[-71.312,-15.9,.656],[-70.844,-15.9,.586],[-70.376,-15.9,.767],[-69.909,-15.9,.808],[-69.441,-15.9,.503],[-72.948,-16.305,.202],[-72.481,-16.305,.263],[-72.013,-16.305,.29],[-71.545,-16.305,.273],[-71.078,-16.305,.444],[-70.61,-16.305,.897],[-70.142,-16.305,1.08],[-69.675,-16.305,.951],[-69.207,-16.305,.498],[-72.247,-16.71,.206],[-71.779,-16.71,.198],[-71.312,-16.71,.409],[-70.844,-16.71,.467],[-70.376,-16.71,.71],[-69.909,-16.71,1.159],[-69.441,-16.71,.583],[-71.545,-17.115,.267],[-71.078,-17.115,.406],[-70.61,-17.115,.565],[-70.142,-17.115,1.03],[-69.675,-17.115,1.113],[-71.312,-17.52,.187],[-70.844,-17.52,.297],[-70.376,-17.52,.761],[-69.909,-17.52,.667],[-70.61,-17.925,.344],[-70.142,-17.925,.407]]};var Eh={n:7e3,tierra:[26,36,39,44,47,52,57,60,65,73,81,86,91,94,95,96,99,104,107,111,113,115,116,117,128,129,130,141,142,146,149,150,158,162,163,166,167,170,171,172,176,180,183,184,189,192,196,197,200,201,204,205,206,207,210,211,213,214,217,218,221,222,224,227,229,230,232,233,235,236,237,238,240,243,245,246,248,249,251,253,254,256,258,259,261,264,266,267,269,270,272,274,277,279,280,282,285,287,288,290,292,293,295,298,300,301,303,306,308,309,311,313,314,316,319,321,322,324,326,327,329,330,331,332,333,334,335,336,337,338,339,340,341,342,344,346,349,350,351,352,354,355,357,358,359,362,363,364,365,367,368,370,371,372,373,375,376,378,380,381,383,384,386,388,389,391,392,393,394,395,396,397,398,399,400,401,402,404,405,406,407,409,410,412,414,417,418,419,420,422,423,425,426,427,430,431,433,435,438,439,440,441,443,444,446,448,451,452,453,454,455,456,457,459,460,461,464,465,467,469,472,473,477,478,480,481,482,485,486,487,488,490,493,494,495,498,501,503,506,507,508,510,511,512,514,515,516,519,520,522,524,527,528,530,531,532,535,536,537,540,541,544,545,548,549,550,553,555,556,558,561,562,565,566,569,570,571,574,579,582,583,584,585,587,590,591,592,595,596,597,599,600,603,604,605,608,613,616,617,619,620,621,624,625,626,629,630,633,634,635,637,638,639,642,645,646,647,650,651,654,655,658,659,660,663,668,671,672,673,675,676,679,680,681,684,685,686,688,689,692,693,694,697,699,700,701,702,705,706,707,709,710,713,714,715,718,719,720,721,723,726,727,728,730,731,734,735,736,739,740,741,743,744,747,748,749,752,754,755,756,757,760,761,762,764,765,768,769,770,773,775,777,778,781,782,783,785,786,788,789,790,791,794,795,796,798,799,802,803,804,807,809,811,812,815,816,817,820,823,824,825,828,829,830,832,833,836,837,838,841,844,845,846,849,850,851,853,854,857,858,859,862,864,866,867,870,871,872,874,875,878,879,880,883,885,887,888,891,892,893,896,898,899,900,901,904,905,906,909,912,913,914,917,919,921,922,925,926,927,929,930,933,934,935,938,939,940,942,943,946,947,951,953,954,955,956,959,960,961,964,967,968,969,972,974,976,977,980,981,985,987,988,989,993,994,995,997,998,1001,1002,1003,1006,1008,1010,1011,1014,1015,1016,1019,1022,1023,1027,1028,1029,1031,1032,1035,1036,1040,1042,1044,1045,1048,1049,1050,1053,1056,1057,1058,1061,1063,1065,1066,1069,1070,1074,1078,1082,1083,1084,1087,1090,1091,1095,1097,1098,1099,1100,1103,1104,1105,1108,1110,1111,1112,1113,1116,1117,1118,1120,1121,1124,1125,1129,1131,1133,1134,1137,1138,1139,1142,1145,1146,1150,1152,1154,1155,1158,1159,1163,1165,1167,1171,1172,1176,1179,1180,1184,1188,1189,1192,1193,1194,1197,1199,1200,1201,1202,1205,1209,1210,1213,1214,1215,1218,1220,1222,1226,1227,1228,1231,1234,1235,1236,1239,1243,1244,1247,1248,1249,1252,1254,1256,1257,1260,1261,1265,1269,1270,1273,1277,1278,1281,1282,1283,1286,1290,1291,1294,1299,1302,1303,1304,1307,1309,1311,1315,1316,1320,1324,1325,1328,1332,1333,1336,1337,1341,1343,1345,1346,1349,1351,1354,1357,1358,1359,1362,1366,1370,1371,1375,1379,1380,1383,1387,1388,1391,1392,1393,1396,1398,1400,1401,1404,1405,1409,1412,1413,1417,1419,1421,1422,1425,1426,1430,1433,1434,1435,1438,1443,1446,1447,1451,1454,1455,1456,1459,1460,1464,1468,1469,1472,1474,1476,1477,1480,1481,1485,1487,1489,1490,1493,1498,1501,1502,1506,1508,1510,1511,1514,1515,1519,1523,1524,1527,1529,1532,1535,1536,1540,1542,1543,1544,1545,1548,1553,1557,1558,1561,1563,1565,1566,1569,1570,1574,1576,1577,1578,1579,1582,1587,1590,1591,1595,1597,1599,1600,1603,1608,1612,1613,1616,1618,1621,1624,1625,1629,1631,1633,1634,1637,1639,1642,1645,1646,1647,1650,1652,1654,1655,1658,1659,1660,1663,1665,1667,1668,1671,1673,1676,1679,1680,1681,1684,1686,1688,1689,1692,1697,1701,1702,1705,1707,1710,1713,1714,1715,1718,1720,1722,1723,1726,1728,1731,1734,1735,1736,1739,1741,1743,1744,1747,1749,1752,1756,1757,1760,1762,1765,1768,1769,1770,1773,1775,1781,1783,1786,1789,1790,1791,1794,1796,1798,1799,1802,1804,1807,1809,1812,1815,1817,1820,1823,1824,1825,1828,1830,1833,1836,1838,1841,1845,1846,1849,1851,1854,1857,1858,1859,1862,1864,1867,1870,1872,1875,1878,1879,1883,1885,1888,1891,1893,1896,1898,1901,1904,1906,1909,1912,1913,1914,1917,1919,1922,1925,1927,1930,1934,1935,1938,1940,1943,1946,1947,1948,1951,1953,1956,1959,1961,1964,1967,1968,1969,1972,1974,1980,1982,1985,1987,1990,1993,1995,1998,2001,2003,2006,2008,2011,2014,2016,2019,2023,2027,2029,2032,2035,2037,2040,2042,2045,2048,2050,2056,2057,2058,2061,2063,2066,2069,2071,2074,2076,2078,2079,2082,2084,2090,2092,2095,2097,2100,2103,2105,2112,2113,2116,2118,2121,2124,2126,2129,2131,2134,2137,2139,2145,2147,2150,2152,2155,2158,2160,2165,2167,2171,2173,2175,2176,2179,2181,2184,2186,2189,2192,2194,2201,2202,2205,2207,2210,2213,2215,2218,2220,2222,2223,2226,2228,2230,2236,2239,2241,2243,2244,2247,2249,2256,2257,2262,2265,2270,2273,2275,2278,2281,2283,2285,2291,2294,2296,2299,2302,2304,2309,2311,2317,2323,2325,2328,2330,2333,2336,2338,2340,2345,2346,2351,2354,2359,2362,2364,2366,2372,2380,2383,2385,2387,2388,2391,2393,2395,2399,2400,2401,2406,2409,2414,2417,2419,2421,2422,2425,2427,2435,2440,2443,2446,2448,2453,2455,2461,2469,2472,2474,2476,2477,2480,2482,2490,2495,2501,2503,2506,2508,2510,2514,2516,2524,2529,2532,2535,2537,2542,2545,2550,2558,2561,2563,2565,2566,2571,2579,2584,2586,2590,2592,2597,2600,2605,2613,2618,2620,2621,2624,2626,2631,2634,2639,2645,2647,2650,2652,2660,2668,2673,2675,2679,2681,2686,2687,2689,2694,2702,2705,2707,2713,2715,2723,2728,2730,2734,2736,2741,2744,2749,2757,2762,2770,2775,2778,2783,2789,2791,2794,2796,2804,2812,2817,2819,2823,2825,2830,2831,2833,2838,2846,2849,2851,2854,2859,2861,2867,2872,2880,2882,2885,2888,2893,2895,2901,2906,2909,2914,2916,2920,2922,2927,2929,2935,2938,2940,2943,2948,2950,2954,2956,2961,2969,2971,2974,2975,2977,2982,2984,2990,2993,2995,2998,3003,3005,3011,3016,3018,3024,3026,3029,3032,3037,3039,3045,3050,3058,3060,3066,3071,3079,3081,3084,3087,3092,3094,3100,3105,3113,3115,3118,3121,3126,3128,3134,3136,3139,3145,3147,3149,3155,3168,3170,3173,3176,3179,3181,3183,3187,3189,3191,3202,3204,3210,3215,3223,3225,3231,3236,3238,3244,3257,3259,3265,3270,3272,3276,3278,3280,3289,3291,3293,3299,3312,3314,3320,3323,3325,3327,3333,3335,3346,3348,3354,3361,3365,3367,3369,3378,3380,3382,3388,3401,3403,3409,3414,3416,3420,3422,3424,3435,3437,3441,3443,3450,3454,3456,3458,3467,3469,3471,3477,3490,3492,3498,3503,3505,3509,3511,3513,3522,3524,3526,3532,3539,3543,3545,3547,3558,3560,3566,3568,3579,3581,3587,3594,3598,3600,3602,3606,3613,3615,3619,3621,3623,3634,3636,3647,3649,3653,3655,3657,3666,3668,3670,3676,3678,3683,3689,3691,3702,3704,3710,3712,3716,3723,3725,3733,3738,3744,3746,3757,3759,3763,3765,3767,3771,3772,3778,3780,3788,3791,3793,3799,3801,3810,3812,3814,3822,3826,3827,3833,3835,3843,3846,3848,3854,3856,3860,3867,3869,3877,3881,3882,3888,3890,3901,3902,3903,3909,3911,3915,3916,3920,3922,3924,3932,3935,3937,3943,3945,3956,3958,3966,3970,3971,3975,3977,3979,3987,3990,3992,3998,4e3,4004,4011,4013,4021,4026,4032,4034,4045,4047,4053,4055,4060,4066,4068,4076,4079,4081,4085,4087,4089,4100,4102,4110,4115,4121,4123,4134,4136,4142,4144,4155,4156,4157,4165,4170,4176,4178,4189,4191,4197,4199,4204,4210,4212,4216,4223,4225,4231,4233,4244,4246,4254,4259,4265,4267,4271,4278,4280,4286,4288,4292,4299,4301,4305,4309,4312,4314,4320,4322,4333,4335,4343,4348,4354,4356,4360,4362,4367,4369,4375,4377,4388,4390,4398,4403,4409,4411,4422,4424,4430,4432,4436,4443,4445,4449,4451,4456,4458,4464,4466,4477,4479,4483,4487,4498,4500,4504,4511,4513,4519,4521,4525,4532,4534,4538,4540,4542,4545,4553,4555,4559,4566,4568,4572,4575,4576,4580,4587,4589,4593,4595,4600,4602,4608,4610,4614,4621,4623,4627,4631,4642,4644,4648,4655,4657,4661,4665,4669,4676,4678,4682,4684,4689,4697,4699,4703,4710,4712,4716,4720,4724,4731,4733,4737,4744,4746,4750,4754,4758,4765,4767,4771,4773,4784,4786,4788,4792,4799,4801,4805,4809,4813,4820,4822,4826,4828,4833,4835,4839,4841,4843,4847,4854,4856,4860,4864,4868,4873,4875,4877,4881,4888,4890,4894,4898,4902,4909,4911,4915,4917,4923,4928,4930,4932,4936,4943,4945,4949,4957,4964,4966,4970,4977,4979,4983,4987,4991,4998,5e3,5004,5012,5017,5019,5021,5025,5032,5034,5038,5046,5053,5055,5059,5067,5068,5072,5076,5080,5087,5089,5093,5101,5106,5108,5110,5114,5121,5123,5127,5135,5142,5144,5148,5156,5161,5165,5169,5176,5178,5182,5190,5197,5199,5203,5211,5212,5216,5224,5231,5233,5237,5245,5250,5252,5254,5258,5265,5267,5271,5279,5286,5288,5292,5300,5301,5305,5309,5313,5320,5322,5326,5334,5341,5343,5347,5356,5360,5368,5375,5377,5389,5394,5398,5402,5409,5411,5423,5432,5445,5449,5457,5466,5478,5487,5500,5512,5521,5534,5555,5567,5589,5601,5610,5622,5644,5651,5656,5665,5678,5699,5733,5767,5788,5800,5822,5829,5855,5877,5911,5918,5966,6e3,6007,6055,6110,6144,6199,6233,6288,6343]};var zt=[2,8.5,14,19.5,24,28.5,35,40,46,50.5,54.5,60.5,64.5,70],ra=zt[13],ye={distribuidora:3.63,marcas:4.88,sede:6.34,huancayo:7.23,mision:8.84,importar:9.68,distribuir:10.28,calidad:10.81,peru:12.73,directo:14.54,conMarcas:15.55,permiso:16.42,todo:17.29,original:18.39,exploramos:20,otrosPaises:20.85,tendencias:22.42,ferias:24.34,feria1:25.36,feria2:26.66,feria3:27.34,distribuimos:28.66,marcaHoy:29.39,te:30.47,perlas:30.83,jugo:31.22,anio:32.01,marcaNueva:33.39,registro:36,sanitario:36.44,venta:37.72,boleta:38.38,factura:38.92,abastecemos:40.35,bodegas:40.95,minimarkets:41.47,cafeterias:42.23,precios:43.35,volumen:43.84,material:44.3,desdeHuancayo:46.34,despachamos:46.95,provincias:47.48,cajas:49.1,selladas:49.41,universidades:51.52,enFerias:52.64,eventos:53.15,vision:54.95,lideres:56,internacionales:56.56,solidez:58.46,cobertura:59.09,integridad:60.6,valorCalidad:61.55,compromiso:62.39,cercania:63.29,cierre:64.55,cotiza:66.42,whatsapp:67.32},Vn=.5,Wn=.28,[Aw,Yg,$g,jg,Zg,dp,fp,Jg,Qg,e1,Th,Kg]=zt,t1={somos:[ye.distribuidora-.6,Yg+Wn,"fondo"],mision:[Yg-Vn,$g+Wn,"fondo"],directo:[$g-Vn,jg+.05,"fondo"],paises:[ye.tendencias-Vn,Zg+Wn,"fondo"],ferias:[Zg-Vn,dp+.1,"fondo"],producto:[dp+.8,fp-.1,"producto"],garantia:[fp-.2,ye.venta+.4,"fondo"],boleta:[ye.venta-.15,Jg+Wn,"fondo"],clientes:[Jg-Vn,Qg+.1,"fondo"],eventoA:[e1-Vn,Th+Wn,"fondo"],eventoB:[ye.enFerias-.4,Th+Wn,"fondo"],eventoC:[ye.eventos-.4,Th+Wn,"fondo"],vision:[Th-Vn,Kg+Wn,"fondo"],valores:[Kg-Vn,zt[12]+.05,"fondo"]},Bb=[[0,ye.distribuidora+.5],[jg-.3,ye.tendencias+.15],[dp,fp-.1],[Qg-.2,e1-.05],[zt[12]-.1,ra+9]],n1=s=>Math.max(0,...Bb.map(([e,t])=>Math.min(1,(s-e)/.25+(e?0:1),(t-s)/.3)));var zb=6,i1=s=>/\.(mp4|webm|mov|m4v)$/i.test(s),kb={somos:[[3,.46,.45,1.02],[8.8,.5,.45,1.12]],mision:[[8,.47,.6,1.22],[14.3,.47,.6,1.1]],directo:[[13.6,.5,.5,1],[16.2,.5,.5,1],[19.6,.5,.55,1.06]],paises:[[21.9,.56,.45,1],[24.3,.58,.47,1.1]],ferias:[[23.5,.48,.5,1],[28.6,.52,.47,1.08]],garantia:[[34.8,.5,.55,1],[38,.5,.6,1.12]],boleta:[[37.5,.46,.5,1],[40,.46,.5,1.1]],clientes:[[39.5,.49,.5,1],[46,.49,.5,1.04]],eventoA:[[51.8,.5,.5,1],[53.4,.2,.5,1]],eventoB:[[52,.8,.5,1]],vision:[[54,.5,.55,1.12],[60.8,.48,.5,1]],valores:[[60,.47,.5,1],[64.6,.47,.5,1.06]]},wh=s=>s*s*(3-2*s),Hl=(s,e,t)=>Math.min(t,Math.max(e,s));function Hb(s,e,t){let n=["eventoA","eventoB","eventoC"].indexOf(s);if(n<0)return t;let i=wh(Hl((e-ye.enFerias+.3)/.55,0,1)),r=wh(Hl((e-ye.eventos+.3)/.55,0,1)),a=r/3,o=i*(1-a)/2,l=[0,1-a-o,1-a][n],c=[1-a-o,o,a][n],u=n?2:0;return{x:t.x+l*t.w+u,y:t.y,w:Math.max(0,c*t.w-u),h:t.h}}var s1=["directo","clientes"],Gb=(s,e,t,n)=>s1.includes(s)&&!t.P?{...t.toma,y:n*.12,h:Math.min(n*.69,t.toma.w*.72)}:Hb(s,e,t.toma);function Vb(s,e){let t=kb[s];if(!t)return[.5,.5,1];if(e<=t[0][0])return t[0].slice(1);let n=t.findIndex(o=>e<o[0]);if(n<0)return t[t.length-1].slice(1);let[i,r]=[t[n-1],t[n]],a=wh((e-i[0])/(r[0]-i[0]));return[1,2,3].map(o=>i[o]+(r[o]-i[o])*a)}function r1(s){let e=s?.REAL_MEDIA||{},t=s?.disponibles,n=m=>{let p=document.createElement("div");return p.className=m,p.setAttribute("aria-hidden","true"),p},i=n("cine-media"),r=n("cine-media cine-media-frente"),a={},o=1,l=1,c=ia(1,1),u=Object.entries(t1).map(([m,[p,x,v]])=>{let b=e[m]||{};a[m]=0;let M=[b.src,b.fallbackSrc].filter(T=>T&&(!t||t.includes(T)));return{nombre:m,ini:p,fin:x,modo:v,c:b,fuentes:M,caja:null,el:null,lista:!1,pedida:!1}}).filter(m=>m.fuentes.length);function d(m){m.pedida=!0;let p=m.fuentes.shift();if(!p)return;let x=i1(p),v=document.createElement(x?"video":"img"),b=m.modo==="producto"&&!x&&m.c.isCutoutPng;if(m.caja||(m.caja=n(""),(m.modo==="fondo"?i:r).append(m.caja),g(m)),m.caja.className=`cine-medio cine-medio-${m.modo} medio-${m.nombre}${b?" es-recorte":""}`,m.caja.replaceChildren(v),m.modo==="fondo"){let T=n("cine-velo");T.style.opacity=m.c.overlayOpacity??0,m.caja.append(T),s1.includes(m.nombre)&&m.caja.append(n("cine-sombra"))}let M=()=>{m.el===v&&(m.lista=!1,m.el=null,d(m))};m.el=v,v.addEventListener("error",M,{once:!0}),x?(v.muted=v.defaultMuted=!0,v.loop=!0,v.playsInline=!0,v.preload="auto",v.addEventListener("loadeddata",()=>{v.playbackRate=Math.min(1,Math.max(.75,v.duration/(m.fin-m.ini)||1)),m.lista=!0},{once:!0})):(v.alt="",v.decoding="async",v.addEventListener("load",()=>{m.lista=!0},{once:!0})),v.src=p,x&&v.load()}let h=(m,p,x)=>wh(Hl(Math.min((m-p)/.4,(x-m)/.3),0,1));function f(m,p,x){let v=m.el,b=v.videoWidth||v.naturalWidth||16,M=v.videoHeight||v.naturalHeight||9,T=c.toma,E=Math.max(T.w/b,T.h/M),_=Math.max(x.w/b,x.h/M)/E,[S,C,I]=Vb(m.nombre,p),R=_*I,U=b*E*R,L=M*E*R,P=o+"x"+l;m.medida!==P&&(m.medida=P,v.style.width=`${b*E}px`,v.style.height=`${M*E}px`),v.style.transform=`translate(${(x.x+Hl(x.w/2-S*U,x.w-U,0)).toFixed(1)}px, ${(x.y+Hl(x.h*.48-C*L,x.h-L,0)).toFixed(1)}px) scale(${R.toFixed(4)})`}let g=m=>{if(m.modo!=="producto"||!m.caja)return;let p=c.toma;Object.assign(m.caja.style,{left:`${p.x+p.w*.14}px`,top:`${p.y+p.h*.12}px`,width:`${p.w*.72}px`,height:`${p.h*.76}px`})};return{fondo:i,frente:r,medir(m,p,x){o=m,l=p,c=x,u.forEach(g)},pintar(m,p,x=null){for(let v of u){let b=m>=v.ini&&m<v.fin,M=x?.film===v.nombre?x:null;!v.pedida&&p&&m>=v.ini-zb&&m<v.fin&&d(v);let T=u.some(_=>_!==v&&_.modo==="fondo"&&Math.abs(_.ini-v.fin)<1.2&&_.ini<v.fin&&_.lista),E=a[v.nombre]=!v.lista||!b?0:M?Math.min(1,M.k*4):v.nombre==="eventoB"||v.nombre==="eventoC"?1:h(m,["somos","garantia","boleta"].includes(v.nombre)||v.modo==="producto"?v.ini:-9,T?999:v.fin);if(v.caja){if(v.caja.style.opacity=E,v.caja.style.visibility=E>0?"visible":"hidden",v.modo==="producto")v.caja.style.transform=`translateY(${(Math.sin(m*1.2)*.8).toFixed(2)}cqh) scale(${(.95+E*.05).toFixed(3)})`;else if(v.modo==="fondo"&&E>0){let _=Gb(v.nombre,m,c,l),S=M&&M.k<1?M:null,C=[_.y,_.x+_.w,_.y+_.h,_.x];S&&(C[0]=Math.max(C[0],S.y-S.h/2),C[1]=Math.min(C[1],S.x+S.w/2),C[2]=Math.min(C[2],S.y+S.h/2),C[3]=Math.max(C[3],S.x-S.w/2));let I=C[1]<=C[3]||C[2]<=C[0]?"inset(50%)":`inset(${C[0].toFixed(1)}px ${(o-C[1]).toFixed(1)}px ${(l-C[2]).toFixed(1)}px ${C[3].toFixed(1)}px round ${(S?S.r:0).toFixed(1)}px)`;v.corte!==I&&(v.corte=I,v.caja.style.clipPath=v.caja.style.webkitClipPath=I),v.el&&f(v,m,_)}v.el?.tagName==="VIDEO"&&v.lista&&(b&&p?v.el.paused&&!v.negado&&(v.negado=!0,v.el.play().then(()=>{v.negado=!1},_=>{_.name==="NotAllowedError"&&v.fuentes[0]&&!i1(v.fuentes[0])&&(v.lista=!1,d(v))})):(!v.el.paused||!b&&v.el.currentTime>0)&&(v.el.pause(),v.negado=!1,b||(v.el.currentTime=0)))}}return a},pausar(){u.forEach(m=>{m.el?.tagName==="VIDEO"&&m.el.pause(),m.negado=!1})}}}var Wb=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),go=(s,e,t)=>s+(e-s)*t,_o=s=>1-(1-s)**4,xo=s=>s<.5?4*s**3:1-(2-2*s)**3/2,vn=(s,e,t)=>Wb((s-e)/t),hn=s=>`<svg class="cv-ico" viewBox="0 0 48 48" aria-hidden="true">${s}</svg>`,on=(s,e=0)=>`<path d="${s}" pathLength="1" stroke-dasharray="1.02" data-a="traza" data-r="${e}"/>`,aa={importar:hn('<path d="M4 33h40l-5 9H10z"/><g data-a="baja" data-r=".1"><path d="M24 4v7M15 11h18v11H15zM21 11v11M27 11v11"/></g><path d="M12 33v-7h24v7"/>'),distribuir:hn('<g data-a="corre"><path d="M4 13h24v20H4zM28 20h9l6 7v6H28z"/><circle cx="13" cy="36" r="4"/><circle cx="35" cy="36" r="4"/></g><path d="M2 42h44" stroke-dasharray="5 4"/>'),marca:hn(`${on("M24 5a19 19 0 1 1 0 38a19 19 0 1 1 0-38")}${on("M5 24h38M24 5c-7 6-9 12-9 19s2 13 9 19c7-6 9-12 9-19s-2-13-9-19",.2)}`),tienda:hn('<path d="M8 8h32l5 11c0 4-6 5-7 1-1 4-8 4-9 0-1 4-9 4-10 0-1 4-8 4-9 0-1 4-7 3-7-1z"/><path d="M8 23v18h32V23"/><path d="M27 41V29h8v12M13 29h9v7h-9z"/>'),permiso:hn(`${on("M12 4h18l8 8v32H12zM30 4v8h8")}${on("M18 27l6 6 10-12",.25)}`),tendencia:hn(`<path d="M5 5v38h38"/>${on("M10 36l9-10 7 6 14-20")}${on("M31 11l9 1 0 9",.45)}`),gafete:hn(`<path d="M16 3l8 10 8-10"/><rect x="9" y="13" width="30" height="31" rx="5"/><circle cx="24" cy="25" r="5"/>${on("M15 38c2-5 16-5 18 0",.1)}`),documento:hn(`<path d="M12 4h18l8 8v32H12z"/><path d="M30 4v8h8"/>${on("M18 20h14")}${on("M18 27h14",.15)}${on("M18 34h9",.3)}`),bodega:hn('<path d="M6 9h36l3 9H3z"/><path d="M7 22v20h34V22M20 42V29h9v13"/><g data-a="baja"><path d="M3 18c0 5 8 5 8 0 0 5 9 5 9 0 0 5 8 5 8 0 0 5 9 5 9 0 0 5 8 5 8 0"/></g>'),minimarket:hn('<g data-a="corre"><path d="M3 7h7l6 23h20l6-17H13"/><circle cx="19" cy="38" r="3.4"/><circle cx="33" cy="38" r="3.4"/></g>'),cafeteria:hn(`<path d="M8 20h27v12a10 10 0 0 1-10 10h-7A10 10 0 0 1 8 32zM35 23h3a5 5 0 0 1 0 11h-3"/>${on("M16 14c-3-4 3-5 0-10")}${on("M26 14c-3-4 3-5 0-10",.2)}`),precios:hn('<g data-a="crece"><path d="M4 32h10v11H4z"/></g><g data-a="crece" data-r=".18"><path d="M19 21h10v22H19zM19 32h10"/></g><g data-a="crece" data-r=".36"><path d="M34 7h10v36H34zM34 19h10M34 31h10"/></g>'),material:hn('<path d="M12 44h24M24 44V40"/><g data-a="crece" data-r=".05"><path d="M12 4h24v36H12z"/><path d="M18 12h12M18 19h12"/><circle cx="24" cy="30" r="5"/></g>'),pin:hn('<g data-a="baja"><path d="M24 44C14 31 9 25 9 18a15 15 0 0 1 30 0c0 7-5 13-15 26z"/><circle cx="24" cy="18" r="6"/></g>'),solidez:hn('<g data-a="crece"><path d="M4 34h19v9H4zM25 34h19v9H25z"/></g><g data-a="baja" data-r=".15"><path d="M14 23h20v9H14z"/></g><g data-a="baja" data-r=".32"><path d="M19 12h10v9H19z"/></g>'),cobertura:hn(`${on("M24 24L9 11M24 24l17-9M24 24L10 38M24 24l15 14M24 24V5")}<circle cx="24" cy="24" r="4.5"/><circle cx="8" cy="10" r="3"/><circle cx="42" cy="14" r="3"/><circle cx="9" cy="39" r="3"/><circle cx="40" cy="39" r="3"/><circle cx="24" cy="5" r="3"/>`),integridad:hn(`${on("M24 4l17 6v13c0 11-8 17-17 21C15 40 7 34 7 23V10z")}${on("M16 24l6 6 11-13",.3)}`),calidad:hn(on("M24 5l6 13 14 1-11 9 4 14-13-8-13 8 4-14L4 19l14-1z")),compromiso:hn(`${on("M4 14l9-4 11 6 11-6 9 4v18l-7 3")}${on("M11 35l10 7c2 1 4 0 4-2 2 2 5 1 5-1 3 1 5-1 4-3 2 0 4-2 3-4L24 22l-6 5c-3 1-5-2-4-4l6-7",.2)}`),cercania:hn(on("M24 42C9 32 4 25 4 17A10 10 0 0 1 24 13a10 10 0 0 1 20 4c0 8-5 15-20 25z")),recibo:hn(`<path d="M11 4h26v39l-4.3-3.5-4.3 3.5-4.4-3.5-4.4 3.5-4.3-3.5L11 43z"/>${on("M18 14h12")}${on("M18 22h12",.15)}${on("M18 30h7",.3)}`),caja:hn(`<path d="M5 15l19-9 19 9v19l-19 9-19-9z"/><path d="M5 15l19 9 19-9M24 24v19"/>${on("M14.5 10.5l19 9v7")}`),universidad:hn(`<path d="M3 18L24 8l21 10-21 10z"/><path d="M11 23v11c7 7 19 7 26 0V23"/>${on("M43 19v13")}`),calendario:hn(`<path d="M6 10h36v32H6zM6 19h36M15 5v9M33 5v9"/>${on("M16 30l6 6 11-12")}`),whatsapp:'<svg class="cv-ico cv-ico-wa" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.200-1.400A10 10 0 1 0 12 2zm5.800 14.100c-.2.700-1.400 1.300-2 1.400-.5.100-1.200.1-1.900-.1-.4-.1-1-.3-1.700-.6-3-1.300-5-4.3-5.100-4.500-.2-.2-1.200-1.600-1.200-3.100s.8-2.200 1.100-2.500c.3-.3.600-.4.800-.4h.6c.2 0 .4 0 .6.5l.9 2.100c.1.2.1.300 0 .5l-.3.5-.5.500c-.1.100-.3.300-.1.600.2.300.800 1.300 1.700 2.100 1.200 1 2.100 1.400 2.400 1.500.3.100.5.100.6-.1l.9-1.100c.2-.3.4-.2.6-.1l2 1c.3.100.5.200.6.300.1.200.1.700-.1 1.400z"/></svg>'},kt=(s,e,t="")=>`<span class="cv-t ${t}" data-t="${s}" data-v="${e}"></span>`,a1=(s,e,t,n="",i="")=>`<span class="cv-cifra ${n}" data-v="${e}" data-d="${t}">${[...s].map(r=>`<span class="cv-dig"><span class="cv-rueda" data-n="${r}">${"01234567890123456789".split("").map(a=>`<i>${a}</i>`).join("")}</span></span>`).join("")}${i&&`<b>${i}</b>`}</span>`,Fs=(s,e,t,n,i)=>({id:s,t:e,c:t,html:n,...i}),o1=(s,e,t,n)=>Fs(s,e,"cv-celda",aa[t]+`<span class="cv-pila">${n}</span>`),Fn=(s,e,t,n)=>o1(s,e,t,kt(n,e,"cv-fuerte")),Ti=(s,e,...t)=>Fs(s,e,"cv-titulo",t.join("")),pp=s=>`<span class="cv-visto" data-v="${s}">${hn(on("M9 25l10 10 20-22"))}</span>`,Xb=s=>[[[Fs("cabecera",ye.distribuidora-.3,"cv-cabecera",aa.tienda+`<b>FYP CORP</b><span class="cv-pais"><img src="${s}img/banderas/pe.svg" alt="">${kt("somos.0",ye.distribuidora)}</span>`)],[Ti("somos",ye.distribuidora,kt("somos.1",ye.distribuidora,"cv-h"),kt("somos.2",ye.marcas,"cv-h2 cv-oro"))],[o1("sede",ye.sede,"pin",kt("sede.0",ye.sede,"cv-ceja")+kt("sede.1",ye.huancayo,"cv-fuerte"))]],[[Ti("mision",ye.mision,kt("mision.0",ye.mision,"cv-ceja"))],[Fn("importar",ye.importar,"importar","accion.importar"),Fn("distribuir",ye.distribuir,"distribuir","accion.distribuir")],[Ti("calidad",ye.calidad,kt("mision.1",ye.calidad,"cv-h"),kt("mision.2",ye.peru,"cv-h2 cv-oro"))]],[[Ti("directo",ye.directo,kt("directo.0",ye.directo,"cv-ceja"),kt("directo.1",ye.directo,"cv-h"))],[Fn("marca",ye.conMarcas,"marca","accion.marca"),Fs("fyp",ye.conMarcas+.15,"cv-celda",aa.tienda+'<span class="cv-pila"><b class="cv-fuerte">FYP CORP</b></span>')],[Fn("permiso",ye.permiso,"permiso","accion.permiso"),Fs("original",ye.todo,"cv-celda cv-cien",a1("100",ye.todo,ye.original-ye.todo,"","%")+`<span class="cv-pila">${kt("original",ye.original)}</span>`)]],[[Ti("paises",ye.exploramos,kt("paises.0",ye.exploramos,"cv-ceja"),kt("paises.1",ye.exploramos,"cv-h"),kt("paises.2",ye.otrosPaises,"cv-h2 cv-oro"))],[Fn("tendencia",ye.tendencias,"tendencia","accion.tendencias")]],[[Ti("ferias",ye.ferias,kt("ferias.0",ye.ferias,"cv-ceja"),kt("ferias.1",ye.ferias,"cv-h"))],...[0,1,2].map(e=>[Fn("feria"+e,ye["feria"+(e+1)],"gafete","ferias_nombres."+e)])],[[Ti("hoy",ye.marcaHoy,kt("marca",ye.marcaHoy,"cv-h"),kt("producto.0",ye.te,"cv-h2 cv-oro"),kt("producto.1",ye.jugo,"cv-h2 cv-oro"))],[Fs("nueva",ye.anio,"cv-celda cv-anio",a1("2027",ye.anio,.95)+`<span class="cv-pila">${kt("accion.nueva",ye.marcaNueva,"cv-fuerte")}</span>`)]],[[Ti("confianza",zt[6]+Wn,kt("garantia.0",zt[6]+Wn,"cv-h"))],[Fs("registro",ye.registro,"cv-celda",aa.documento+`<span class="cv-pila">${kt("sellos.1",ye.registro,"cv-fuerte")}</span>`+pp(ye.sanitario+.2))],[Fs("recibo",ye.venta,"cv-celda",aa.recibo+`<span class="cv-pila">${kt("sellos.2",ye.boleta,"cv-fuerte")}</span>`+pp(ye.factura+.1))]],[[Ti("abastecemos",ye.abastecemos,kt("clientes.0",ye.abastecemos,"cv-h"))],[Fn("c0",ye.bodegas,"bodega","clientes.1.0"),Fn("c1",ye.minimarkets,"minimarket","clientes.1.1"),Fn("c2",ye.cafeterias,"cafeteria","clientes.1.2")],[Fn("precios",ye.precios,"precios","clientes.1.3"),Fn("material",ye.material,"material","clientes.1.4")]],[[Ti("envios",ye.desdeHuancayo,kt("sede.1",ye.desdeHuancayo,"cv-ceja"),kt("envios.0",ye.despachamos,"cv-h2"),kt("envios.1",ye.provincias,"cv-h cv-oro"))],[Fs("selladas",ye.cajas,"cv-celda",aa.caja+`<span class="cv-pila">${kt("accion.selladas",ye.cajas,"cv-fuerte")}</span>`+pp(ye.selladas+.25))]],[[Ti("encuentras",zt[9]+Wn,kt("eventos.0",zt[9]+Wn,"cv-h"))],[Fn("universidades",ye.universidades,"universidad","accion.universidades"),Fn("enFerias",ye.enFerias,"gafete","accion.ferias"),Fn("eventos",ye.eventos,"calendario","accion.eventos")]],[[Ti("vision",ye.vision,kt("vision.0",ye.vision,"cv-ceja"))],[Ti("lideres",ye.lideres,kt("vision.1",ye.lideres,"cv-h"),kt("vision.2",ye.internacionales,"cv-h2 cv-oro"))],[Fn("solidez",ye.solidez,"solidez","accion.solidez"),Fn("cobertura",ye.cobertura,"cobertura","accion.cobertura")]],[[Ti("valores",ye.integridad,kt("accion.valores",ye.integridad,"cv-ceja"))],[Fn("v0",ye.integridad,"integridad","valores.0"),Fn("v1",ye.valorCalidad,"calidad","valores.1")],[Fn("v2",ye.compromiso,"compromiso","valores.2"),Fn("v3",ye.cercania,"cercania","valores.3")]]],mp=[{t:zt[1],de:[0,"sede"],film:"mision"},{t:zt[2],de:[1,"calidad"],film:"directo"},{t:zt[3]+.1,de:[2,"original"],a:"globo"},{t:zt[4],de:[3,"tendencia"],film:"ferias"},{t:zt[6],de:[5,"nueva"],film:"garantia"},{t:zt[7],de:[6,"recibo"],film:"clientes"},{t:zt[8]+.1,de:[7,"material"],a:"pin"},{t:zt[9],de:[8,"selladas"],film:"eventoA"},{t:zt[10],de:[9,"eventos"],film:"vision"},{t:zt[11],de:[10,"cobertura"],film:"valores"}],qb=.84,gp=ye.distribuidora-.55,Yb=zt[12];function l1(s){let e=(R,U)=>{let L=document.createElement("div");return L.className=R,U?.append(L),L},t=e("cv-capa"),n=e("cv-hoja",t),i=e("cv-viajero",t),r=1,a=1,o=ia(1,1),l="es",c=null;function u(R,U){R.el=e(`cv ${R.c}`,U),R.el.innerHTML=R.html;let L=P=>[...R.el.querySelectorAll(P)];R.textos=L("[data-t]"),R.textos.forEach((P,H)=>{let X=Math.min(+P.dataset.v,R.t+H*.12);P.dataset.e=X}),R.lineas=R.textos.filter(P=>+P.dataset.v>+P.dataset.e+.2).map(P=>({el:P,v:+P.dataset.v})),R.partes=L("[data-a]").filter(P=>!P.closest(".cv-visto")).map(P=>({el:P,a:P.dataset.a,r:+P.dataset.r||0})),R.cifras=L(".cv-cifra").map(P=>({t:+P.dataset.v,d:+P.dataset.d,ruedas:[...P.querySelectorAll(".cv-rueda")]})),R.vistos=L(".cv-visto").map(P=>({el:P,t:+P.dataset.v,traza:P.querySelector("path")})),R.onda=L(".cv-onda")[0]}let d=Xb(s).map((R,U)=>{let L={i:U,ini:U?zt[U]:gp,fin:zt[U+1],caja:e("cv-escena",n)};return L.filas=R.map((P,H)=>{H||(P[0].t=Math.min(P[0].t,L.ini-.08)),P.forEach((G,j)=>{G.voz=G.t,j&&!G.c.includes("cv-cien")&&(G.t=P[0].t+j*.1)});let X={piezas:P,t:P[0].t,linea:H?e("cv-linea",L.caja):null};return P.forEach((G,j)=>{G.corte=j?e("cv-corte",L.caja):null,u(G,L.caja)}),X.n=P.length,X.n>2&&P.forEach(G=>G.el.classList.add("es-tercio")),X}),L.piezas=R.flat(),L}),h=Fs("cotiza",ye.cotiza,"cv-wa",aa.whatsapp+kt("accion.whatsapp",ye.cotiza)+'<span class="cv-onda"></span>');u(h,t);let f=([R,U])=>d[R].piezas.find(L=>L.id===U);mp.forEach(R=>{R.desde=f(R.de)});let g=R=>R==="marca"?"Popping Jacky":R==="original"?c.sellos[0].replace(/100\s*%\s*/,""):R.split(".").reduce((U,L)=>U?.[L],c)??"",m=R=>/^(ja|zh)/.test(l)&&/[\u3040-\u9fff]/.test(R);function p(R){return m(R)?Intl.Segmenter?[...new Intl.Segmenter(l,{granularity:"word"}).segment(R)].reduce((U,{segment:L,isWordLike:P})=>(P===!1&&U.length?U[U.length-1]+=L:U.push(L),U),[]):[R]:R.split(" ")}function x(R,U,L){l=U,c={...R,ferias_nombres:L},[h,...d.flatMap(P=>P.piezas)].forEach(P=>{P.palabras=[],P.textos.forEach(H=>{let X=g(H.dataset.t),G=p(X),j=m(X);H.replaceChildren(),G.forEach((J,ee)=>{let ve=document.createElement("span"),le=document.createElement("b");ve.className="cv-m",le.textContent=J,ve.append(le),ee&&!j&&H.append(" "),H.append(ve),P.palabras.push({el:le,t:+H.dataset.e+ee*.035})})})})}let v=16;function b(R,U,L){r=R,a=U,o=L;let{P,hoja:H}=o;t.classList.toggle("es-vertical",P),v=P?Math.min(r*.0455,a*.0275):Math.max(6.5,Math.min(r*.0172,a*.0306)),n.style.width=`${H.w}px`,n.style.fontSize=`${v}px`,d.forEach(X=>{let G=v;for(let j=0;j<10;j++){X.caja.style.fontSize=`${G}px`,X.alto=0;let J=1,ee=[];if(X.filas.forEach(le=>{le.piezas.forEach(Ge=>{Ge.w=H.w/le.n,Ge.el.style.width=`${Ge.w}px`,Ge.el.style.height="",Ge.textos.forEach(W=>{W.style.fontSize=""}),Ge.textos.forEach(W=>{let me=Ge.palabras.filter(ze=>W.contains(ze.el)).reduce((ze,fe)=>Math.max(ze,fe.el.offsetWidth),0),Me=Math.min(1,W.clientWidth/me*.97||1);le.n>1&&W.classList.contains("cv-fuerte")?(ee.push(W),J=Math.min(J,Me)):Me<1&&(W.style.fontSize=`${(parseFloat(getComputedStyle(W).fontSize)*Me).toFixed(2)}px`)})})}),J<1){let le=ee.map(Ge=>parseFloat(getComputedStyle(Ge).fontSize));ee.forEach((Ge,W)=>{Ge.style.fontSize=`${(le[W]*J).toFixed(2)}px`})}X.filas.forEach(le=>{le.h=Math.max(...le.piezas.map(Ge=>Ge.el.offsetHeight)),le.y=X.alto,X.alto+=le.h,le.piezas.forEach((Ge,W)=>{Ge.h=le.h,Ge.x=H.w/le.n*W,Ge.el.style.height=`${le.h}px`})});let ve=(H.fin-H.y)/X.alto;if(ve>=.995)break;G*=Math.max(.95,ve)}X.y=P?H.fin-X.alto:(H.y+H.fin-X.alto)/2}),h.el.style.fontSize=`${v*1.1}px`,h.w=h.el.offsetWidth,h.h=h.el.offsetHeight}let M={ventana:null},T=(R,U)=>R.filas.reduce((L,P,H)=>L+P.h*(H?xo(vn(U,P.t-.22,.5)):1),0),E=(R,U,L,P)=>{R[U]!==L&&(R[U]=L,P(L))},_=(R,U)=>{let L=U.filas.find(P=>P.piezas.includes(R));return{x:o.hoja.x+R.x+R.w/2,y:U.y+L.y+L.h/2,w:R.w,h:L.h}};function S(R,U={}){if(M.ventana=null,!c)return M;let L=d.findIndex(W=>R<W.fin-.2);L<0&&(L=d.length-1);let P=d[L],H=d[L-1],X=xo(vn(R,gp,.6)),G=xo(vn(R,Yb-.35,.35)),j=H?xo(vn(R,P.ini-.2,.5)):1,J=go(H?H.alto:0,T(P,R),H?j:X),ee=go(H?H.y:P.y,P.y,j),ve=vn(R,gp,.3)*(1-G);E(n,"op",ve.toFixed(3),W=>{n.style.opacity=W,n.style.visibility=ve>0?"visible":"hidden"}),E(n,"alto",J.toFixed(1),W=>{n.style.height=`${W}px`}),E(n,"lugar",`translate(${o.hoja.x.toFixed(1)}px, ${(ee+G*v).toFixed(1)}px)`,W=>{n.style.transform=W}),d.forEach(W=>{let me=ve>0&&R>=W.ini-.16&&R<W.fin;if(E(W,"ver",me,()=>{W.caja.style.visibility=me?"inherit":"hidden"}),!me)return;let Me=W.i<d.length-1?vn(R,W.fin-.28,.24):0;E(W,"va",Me,()=>{W.caja.style.opacity=1-Me,W.caja.style.transform=`translateY(${(-Me*Me*.6).toFixed(3)}em)`}),W.filas.forEach(ze=>{if(ze.linea){let fe=xo(vn(R,ze.t-.22,.6));E(ze,"k",fe,()=>{ze.linea.style.transform=`translateY(${ze.y}px) scaleX(${fe.toFixed(4)})`}),ze.linea.style.opacity=fe>0?1:0}ze.piezas.forEach(fe=>{let Ve=_o(vn(R,fe.t-.08,.6));fe.corte&&E(fe.corte,"k",`translate(${fe.x.toFixed(1)}px, ${ze.y}px) scaleY(${(Ve*.56).toFixed(3)})`,yt=>{fe.corte.style.height=`${ze.h}px`,fe.corte.style.transform=yt,fe.corte.style.opacity=Ve}),E(fe,"k",`translate(${fe.x.toFixed(1)}px, ${(ze.y+(1-Ve)*v*.7).toFixed(1)}px)`,yt=>{fe.el.style.transform=yt}),E(fe,"luz",(Ve*(.36+.64*vn(R,fe.voz-.12,.3))).toFixed(3),yt=>{fe.el.style.opacity=yt}),Ve>0&&C(fe,R)})})});{let W=_o(vn(R,ye.cotiza-.1,.6)),me=vn(R,ye.whatsapp,.3),Me=vn(R,ye.whatsapp,.7);h.el.style.opacity=W,h.el.style.visibility=W>0?"visible":"hidden",W>0&&(h.el.style.transform=`translate(${((r-h.w)/2).toFixed(1)}px, ${(a*qb-h.h+(1-W)*v).toFixed(1)}px) scale(${(1-.04*Math.sin(Math.PI*me)).toFixed(4)})`,C(h,R),h.onda.style.opacity=Me>0&&Me<1?1-Me:0,h.onda.style.transform=`scale(${(1+Me*.1).toFixed(3)}, ${(1+Me*.4).toFixed(3)})`)}let le=mp.find(W=>R>=W.t-Vn&&R<W.t+Wn+.22),Ge=0;if(mp.forEach(W=>E(W,"brillo",W===le&&R<W.t+.05?vn(R,W.t-Vn,.2):0,me=>{W.desde.el.style.backgroundColor=me?`rgba(230,193,88,${(me*.16).toFixed(3)})`:""})),le){let W=xo(vn(R,le.t-Vn,Vn+Wn)),me=_(le.desde,d[le.de[0]]),Me=o.toma,ze=U[le.a],fe=null;if(le.film){let Ve=(q,ae)=>go(q,ae,W),[yt,st,ge,Q]=o.P?[Ve(me.x-me.w/2,Me.x),Ve(me.x+me.w/2,Me.x+Me.w),Me.y,Ve(Me.y,Me.y+Me.h)]:[Me.x,Ve(Me.x,Me.x+Me.w),Ve(me.y-me.h/2,Me.y),Ve(me.y+me.h/2,Me.y+Me.h)];fe={x:(yt+st)/2,y:(ge+Q)/2,w:st-yt,h:Q-ge,r:o.radio},M.ventana={film:le.film,...fe,k:W>=.999?1:Math.max(.002,W)},Ge=vn(R,le.t-Vn,.12)*(1-vn(R,le.t+.1,.18))}else if(ze){let Ve=v*go(.5,.9,W);fe={x:go(me.x-me.w/2+v*2.1,ze.x,W),y:go(me.y,ze.y,W),w:Ve,h:Ve,r:Ve/2},Ge=vn(R,le.t-Vn,.12)*(1-vn(R,le.t+Wn-.05,.25))}if(fe){let Ve=le.film?"borde":"luz";i.dataset.piel!==Ve&&(i.dataset.piel=Ve),i.style.width=`${fe.w.toFixed(1)}px`,i.style.height=`${fe.h.toFixed(1)}px`,i.style.borderRadius=`${fe.r.toFixed(1)}px`,i.style.transform=`translate(${(fe.x-fe.w/2).toFixed(1)}px, ${(fe.y-fe.h/2).toFixed(1)}px)`}}return i.style.opacity=Ge,i.style.visibility=Ge>0?"visible":"hidden",M}function C(R,U){R.palabras?.forEach(L=>{let P=_o(vn(U,L.t,.6));L.k!==P&&(L.k=P,L.el.style.transform=`translateY(${((1-P)*118).toFixed(1)}%)`)}),R.lineas.forEach(L=>E(L,"o",(.5+.5*vn(U,L.v-.1,.35)).toFixed(3),P=>{L.el.style.opacity=P})),R.partes.forEach(L=>{let P=_o(vn(U,R.t+L.r,.9));L.k!==P&&(L.k=P,L.a==="traza"?L.el.style.strokeDashoffset=(1.02*(1-P)).toFixed(3):L.el.style.transform=L.a==="baja"?`translateY(${((1-P)*-9).toFixed(1)}px)`:L.a==="corre"?`translateX(${((1-P)*-14).toFixed(1)}px)`:`scaleY(${Math.max(.001,P).toFixed(3)})`)}),R.cifras.forEach(L=>L.ruedas.forEach((P,H)=>{let X=+P.dataset.n,G=_o(vn(U,L.t+H*.05,L.d));P.style.transform=`translateY(${(-(10+X)*G*5).toFixed(2)}%)`})),R.vistos.forEach(L=>{let P=_o(vn(U,L.t,.45));L.el.style.opacity=P,L.traza.style.strokeDashoffset=(1.02*(1-P)).toFixed(3)})}let I=R=>{let U=d[R[0]];return U.alto?_(f(R),U):{x:r/2,y:a/2}};return{raiz:t,ponerTextos:x,medir:b,pintar:S,cabecera:()=>{let R=I([0,"cabecera"]);return{x:o.hoja.x+v*2,y:R.y}}}}var $b={"zh-TW":"zh-CN",yue:"zh-CN","pt-PT":"pt","fr-CA":"fr",qu:"es",ay:"es",gn:"es"};function u1(s,e){let t=$b[s]||s||"es";return e[t]?t:e.en&&t!=="es"?"en":"es"}var Zb={es:"es-PE",en:"en-US",pt:"pt-BR","zh-CN":"zh-CN",ja:"ja-JP",ko:"ko-KR",fr:"fr-FR",de:"de-DE"},Jb={"zh-CN":4.6,ja:7,ko:6.2},c1=/paulina|sabina|dalia|camila|m[oó]nica|elena|samantha|jenny|aria|zira|luciana|francisca|tingting|ting-ting|xiaoxiao|kyoko|nanami|yuna|sunhi|amelie|amélie|audrey|denise|hortense|anna|katja|hedda|female|google/i;function h1(){let s=window.speechSynthesis,e=-1;if(!s)return{hablar(){},preparar(){},callar(){}};s.getVoices();let t=n=>{let i=n.slice(0,2),r=s.getVoices().filter(o=>o.lang.replace("_","-").toLowerCase().startsWith(i)),a=r.filter(o=>o.lang.replace("_","-")===n);return a.find(o=>c1.test(o.name))||r.find(o=>c1.test(o.name))||a[0]||r[0]||null};return{hablar(n,i,r){let a=i.findLastIndex(g=>n>=g.start);if(a<=e)return;e=a;let{start:o,end:l,text:c,tts:u}=i[a],d=Zb[r]||r,h=(u||c).replace(/FYP CORP/g,"F-Y-P Corp").replace(/Corp\.(?=\s)/g,"Corp,").replace(/^(\.{3}|…+)|(\.{3}|…+)$/g,""),f=new SpeechSynthesisUtterance(h);f.lang=d,f.voice=t(d),f.rate=Math.min(1.4,Math.max(1,h.length/(Jb[r]||14)/(l-o))),s.speak(f)},preparar(n,i,r){if(s.cancel(),e=i.findLastIndex(a=>n>a.start+.5),r){let a=new SpeechSynthesisUtterance(" ");a.volume=0,s.speak(a)}},callar(){s.cancel()}}}var Kb="#D4AF37",xp="#F1D27A",_p="#FAF6EC",jb="#0A0A0A",Qb='"Plus Jakarta Sans", Arial, sans-serif',{lerp:Us,clamp:Cn,smoothstep:qw}=hs,Ah=[{n:"Mango Maracuy\xE1",s:"Popping Jacky",img:"img/lata-mango.webp",c:"#F6B24A"},{n:"Lychee",s:"Popping Jacky",img:"img/lata-lychee.webp",c:"#6FC4EE"},{n:"Fresa Pitahaya",s:"Popping Jacky",img:"img/lata-fresa.webp",c:"#F08A92"},{n:"Durazno",s:"Popping Jacky",img:"img/lata-durazno.webp",c:"#B5DC63"},{n:"Caja x 24",s:"Popping Jacky",img:"img/caja-mango.png",c:"#F3C98A",caja:!0}],Rh=2,e3=[[139.7,35.7],[100.5,13.7],[77.2,28.6],[28.9,41],[12.5,41.9],[-3.7,40.4],[18.4,-33.9],[-46.6,-23.5],[-74,40.7],[-99.1,19.4],[-118,34]],d1=[[100,34],[12,50],[20,5],[-98,42],[-75.5,-10]],f1=[["Huancayo",-75.2,-12.07],["Lima",-76.9,-12],["Trujillo",-78.9,-8.1],["Tarapoto",-76.4,-6.5],["Cusco",-72,-13.5],["Arequipa",-71.5,-16.3]];function pi(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e;let i=n.getContext("2d");t(i,s,e);let r=new qi(n);return r.colorSpace=un,r.anisotropy=8,r}var zi=(s,e,t)=>{let n=s.createLinearGradient(0,0,e,t);return[[0,"#9C7A23"],[.35,Kb],[.55,xp],[.78,"#C9A13B"],[1,"#9C7A23"]].forEach(([i,r])=>n.addColorStop(i,r)),n},Xn=(s,e,t,n,i,r)=>{s.beginPath(),s.roundRect(e,t,n,i,r)},wt=(s,e,t,n,i="left")=>{s.font=`${e} ${t}px ${Qb}`,s.fillStyle=n,s.textAlign=i,s.textBaseline="middle"},sr=(s,e,t,n,i,r)=>{let a=Math.min(i/e.width,r/e.height);s.drawImage(e,t+(i-e.width*a)/2,n+(r-e.height*a)/2,e.width*a,e.height*a)},t3=()=>{let s="M98 80L42 160Q36 186 58 187";for(let e=0;e<10;e++){let t=80+e*36.4;s+=`Q${t-2} 187 ${t} 172Q${t+3} 188 ${t+18.2} 188Q${t+33} 188 ${t+36.4} 172`}return s+"Q446 187 466 187Q488 186 482 160L426 80"},Ch=[{p:[[87,58],[87,41],[437,41],[437,75],[87,75],[87,58]],r:16.9},{d:t3()},{p:[[83,186],[83,409],[439,409],[439,186]],r:6},{p:[[182,230],[233,230],[233,323],[132,323],[132,230],[182,230]],r:6},{p:[[291,405],[291,230],[388,230],[388,405]],r:6},{p:[[340,251],[367,251],[367,319],[311,319],[311,251],[340,251]],r:6}];function vp({p:s,r:e,d:t}){let n=(o,l)=>new k((o-262)/100,(225-l)/100,0),i=new Ur;if(t){let o=null;for(let[,l,c]of t.matchAll(/([MLQ])([^MLQ]+)/g)){let u=c.trim().split(/\s+/).map(Number);if(l==="M")o=n(u[0],u[1]);else if(l==="L"){let d=n(u[0],u[1]);i.add(new pr(o,d)),o=d}else{let d=n(u[2],u[3]);i.add(new Zs(o,n(u[0],u[1]),d)),o=d}}return i}let r=s.map(([o,l])=>n(o,l)),a=r[0];for(let o=1;o<r.length;o++){if(o===r.length-1){i.add(new pr(a,r[o]));break}let l=r[o].clone().lerp(r[o-1],Math.min(.5,e/100/r[o].distanceTo(r[o-1]))),c=r[o].clone().lerp(r[o+1],Math.min(.5,e/100/r[o].distanceTo(r[o+1])));a.distanceTo(l)>1e-4&&i.add(new pr(a,l)),i.add(new Zs(l,r[o],c)),a=c}return i}function ds(s,e,t,n,i){s.save(),s.translate(e-262*n,t-225*n),s.scale(n,n),s.strokeStyle=i,s.lineWidth=14,s.lineJoin=s.lineCap="round",Ch.forEach(r=>{if(r.d){s.stroke(new Path2D(r.d));return}s.beginPath(),s.moveTo(...r.p[0]);for(let a=1;a<r.p.length-1;a++)s.arcTo(...r.p[a],...r.p[a+1],r.r);s.lineTo(...r.p[r.p.length-1]),s.stroke()}),s.beginPath(),s.arc(365,346,9,0,7),s.fillStyle=i,s.fill(),s.restore()}function p1(s,e,t){let n=new Ts,i=s/2,r=e/2;return n.moveTo(-i+t,-r),n.lineTo(i-t,-r),n.absarc(i-t,-r+t,t,-Math.PI/2,0),n.lineTo(i,r-t),n.absarc(i-t,r-t,t,0,Math.PI/2),n.lineTo(-i+t,r),n.absarc(-i+t,r-t,t,Math.PI/2,Math.PI),n.lineTo(-i,-r+t),n.absarc(-i+t,-r+t,t,Math.PI,Math.PI*1.5),n}function Os(s,e,t){let n=new zr(p1(s,e,t),10),i=n.attributes.position,r=n.attributes.uv;for(let a=0;a<i.count;a++)r.setXY(a,i.getX(a)/s+.5,i.getY(a)/e+.5);return n}var rr=(s,e,t,n,i=.03)=>new qa(p1(s-2*i,e-2*i,t-i),{depth:n,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:4,curveSegments:12}).translate(0,0,-n);function yp(s){let e=[],t=0;for(let n of s){if(n===" "){t+=.24;continue}let i=qg[n],r=new ul;for(let[a,...o]of i.d){let l=o.map((c,u)=>u%2?c:c+t);a==="M"?r.moveTo(...l):a==="L"?r.lineTo(...l):a==="Q"?r.quadraticCurveTo(...l):r.bezierCurveTo(...l)}e.push(...r.toShapes()),t+=i.a-.015}return new qa(e,{depth:.12,bevelEnabled:!0,bevelSize:.012,bevelThickness:.02,bevelSegments:3,curveSegments:10}).translate(0,-.35,-.06)}function Mp(s){let e=new ur,t=(r,a,o,l,c)=>{let u=new et(new an(r,a),new Sn({color:new bt(l).multiplyScalar(c),side:xi}));u.position.set(...o),u.lookAt(0,0,0),e.add(u)};e.background=new bt("#1a140a"),t(9,3,[0,8,3],"#fff3d6",7),t(2.2,10,[-9,1,4],"#ffd98a",6),t(1.4,10,[9,0,5],"#fff6e2",7),t(8,1.2,[0,-7,5],"#c98f2a",2.4),t(6,6,[2,2,11],"#fff0cf",1.3),t(12,1,[0,3,-9],"#ffd37a",5);let n=new eo(s),i=n.fromScene(e,.03).texture;return n.dispose(),i}var vo=s=>new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=s});async function m1(s,e={}){let t=e.base||"assets/",[n]=await Promise.all([Promise.all(Ah.map($=>$.img?vo(t+$.img):null)),Promise.all(["300","500","700","800"].map($=>document.fonts.load(`${$} 40px "Plus Jakarta Sans"`))).catch(()=>{})]),i=new to({antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.captura});i.setClearColor(jb,0),i.toneMapping=Vr,i.toneMappingExposure=1.08,i.localClippingEnabled=!0;let r=i.domElement;r.className="cine-lienzo",r.setAttribute("aria-hidden","true");let a=document.createElement("div");a.className="cine-capa notranslate",a.setAttribute("aria-hidden","true");let o=l1(t);a.innerHTML='<p class="cine-sub"><span></span></p>',a.prepend(o.raiz);let l=r1(e.contenido),c=document.createElement("div");c.className="cine-marco",c.setAttribute("aria-hidden","true"),s.append(l.fondo,r,c,l.frente,a);let u=$=>a.querySelector($),d=new ur;d.environment=Mp(i);let h=new Yn(30,16/9,.1,80),f=new kr("#ffe9b8",1.6);f.position.set(-4,6,8),d.add(f);let g={value:-9},m=new Yi({color:"#E0B63C",metalness:1,roughness:.24}),p=m.clone();p.onBeforeCompile=$=>{$.uniforms.uBarrido=g,$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMundo;`).replace("#include <project_vertex>",`#include <project_vertex>
vMundo=(modelMatrix*vec4(transformed,1.)).xyz;`),$.fragmentShader=$.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vMundo; uniform float uBarrido;`).replace("#include <emissivemap_fragment>","float bz=(vMundo.x+vMundo.y*.45-uBarrido); totalEmissiveRadiance+=vec3(1.,.8,.42)*(exp(-bz*bz*5.)*.95+.05)+vec3(1.,.95,.8)*exp(-bz*bz*60.)*.9;")};let x=new Yi({color:"#17130c",metalness:.85,roughness:.34}),v=($,de)=>new Sn({map:$,transparent:!0,toneMapped:!1,...de}),b=pi(128,128,$=>{let de=$.createRadialGradient(64,64,0,64,64,64);de.addColorStop(0,"rgba(255,240,200,1)"),de.addColorStop(.18,"rgba(255,205,105,.6)"),de.addColorStop(.5,"rgba(212,160,50,.14)"),de.addColorStop(1,"rgba(212,160,50,0)"),$.fillStyle=de,$.fillRect(0,0,128,128)}),M=pi(512,32,$=>{let de=$.createRadialGradient(256,256,0,256,256,256);de.addColorStop(0,"#fff"),de.addColorStop(.25,"rgba(255,220,130,.9)"),de.addColorStop(1,"rgba(212,160,50,0)"),$.setTransform(1,0,0,1/16,0,0),$.fillStyle=de,$.fillRect(0,0,512,512)}),T=($,de,He)=>{let Qe=new et(new an(de,He),new Sn({map:$,transparent:!0,blending:$i,depthWrite:!1,depthTest:!1,toneMapped:!1}));return Qe.renderOrder=20,Qe},E=new et(new an(40,26),new Sn({map:pi(256,256,$=>{let de=$.createRadialGradient(128,128,0,128,128,128);de.addColorStop(0,"rgba(150,108,30,.55)"),de.addColorStop(.45,"rgba(90,64,18,.2)"),de.addColorStop(1,"rgba(10,10,10,0)"),$.fillStyle=de,$.fillRect(0,0,256,256)}),transparent:!0,depthWrite:!1,toneMapped:!1}));E.position.z=-11,E.renderOrder=-5,d.add(E);let _=240,S=new nn,C=new Float32Array(_*3).map(($,de)=>Math.abs(Math.sin(de*91.7+3)*43758.5)%1);S.setAttribute("position",new Gn(new Float32Array(_*3),3));let I=new Fr(S,new fr({map:b,size:.13,transparent:!0,depthWrite:!1,blending:$i,opacity:.5,toneMapped:!1}));I.frustumCulled=!1,d.add(I);let R=new Ht,U=new Ht;d.add(R),R.add(U);let L=Ch.map($=>{let de=new ws(vp($),$.d?340:180,.07,8,!1),He=new et(de,p);return He.userData.n=de.index.count,U.add(He),He}),P=new et(new _i(.09,16,12),p);P.position.set(1.03,-1.21,0),U.add(P);let H=yp("FYP CORP");H.computeBoundingBox();let X=H.boundingBox.max.x,G=new et(H,p);R.add(G);let j=new gi(new k(0,-1,0),0),J=new gi(new k(0,1,0),0);p.clippingPlanes=[j,J],p.transparent=!0;let ee=T(M,13,.16),ve=T(M,13,.16),le=T(b,3,3);d.add(ee,ve,le);let Ge=1.5,W=2.06,me=rr(Ge+.05,W+.05,.17,.05,.02),Me=Os(Ge,W,.15),ze=($,de)=>pi(720,990,(He,Qe,Tt)=>{He.fillStyle=_p,He.fillRect(0,0,Qe,Tt);let Yt=He.createRadialGradient(Qe/2,330,20,Qe/2,380,560);Yt.addColorStop(0,"#fff"),Yt.addColorStop(.25,$.c),Yt.addColorStop(1,$.c),He.fillStyle=Yt,Xn(He,30,30,Qe-60,740,52),He.fill(),n[de]&&de!==Rh&&(He.save(),He.shadowColor="rgba(60,30,0,.45)",He.shadowBlur=40,He.shadowOffsetY=24,sr(He,n[de],$.caja?60:120,70,$.caja?Qe-120:Qe-240,660),He.restore()),wt(He,800,62,"#1A1A1A"),He.fillText($.n,46,842,Qe-92),wt(He,500,44,"#6B5310"),He.fillText($.s,46,912,Qe-92)}),fe=Ah.map(($,de)=>{let He=new Ht,Qe=ze($,de),Tt=new et(Me,v(Qe));if(Tt.position.z=.025,He.add(new et(me,m),Tt),de===Rh&&n[de]){let Yt=new Dn(n[de]);Yt.colorSpace=un,Yt.anisotropy=8,Yt.needsUpdate=!0;let ut=1.36,ft=new et(new an(ut*n[de].width/n[de].height,ut),v(Yt));ft.position.set(0,.2,.04),ft.renderOrder=3,He.add(ft),He.userData.lata=ft}return d.add(He),He}),Ve=new Ya(.965,1,80),yt=new Sn({color:xp,transparent:!0,depthTest:!1,toneMapped:!1,blending:$i}),st=new _i(1,28,20),ge=Array.from({length:13},($,de)=>{let He=new et(st,new Yi({color:["#F2707E","#F6A04A","#F08A92"][de%3],roughness:.12,metalness:.15,transparent:!0,emissive:"#5a1520",emissiveIntensity:.5})),Qe=new et(Ve,yt.clone());Qe.renderOrder=21,d.add(He,Qe);let Tt=de/13*Math.PI*2+.4;return{m:He,o:Qe,g:Tt,r:1.75+de*7%5*.17,tam:.13+de*5%4*.035,cuando:de*5%13/13}}),Q=new Ht,q=new Ht,ae=2.5;Q.add(q),d.add(Q);let ie=($,de,He=ae)=>{let Qe=de*Math.PI/180,Tt=$*Math.PI/180;return new k(Math.cos(Qe)*Math.sin(Tt)*He,Math.sin(Qe)*He,Math.cos(Qe)*Math.cos(Tt)*He)},Ie=new et(new _i(ae*.992,64,48),new Di({vertexShader:"varying float vN; void main(){vec4 p=modelViewMatrix*vec4(position,1.); vN=dot(normalize(normalMatrix*normal),normalize(-p.xyz)); gl_Position=projectionMatrix*p;}",fragmentShader:"varying float vN; void main(){float b=pow(1.-clamp(vN,0.,1.),3.); gl_FragColor=vec4(vec3(.035,.028,.016)+vec3(.95,.68,.22)*b*.75,1.);}"}));q.add(Ie);let Se=new hr(new jo(.03,7),new Sn({color:"#E3BC4A",toneMapped:!1}),Eh.tierra.length),We=new Nn;Eh.tierra.forEach(($,de)=>{let He=Math.asin(1-2*($+.5)/Eh.n)*180/Math.PI,Qe=ie($*180*(3-Math.sqrt(5)),He);We.position.copy(Qe),We.lookAt(Qe.multiplyScalar(2)),We.updateMatrix(),Se.setMatrixAt(de,We.matrix)}),Se.frustumCulled=!1,q.add(Se);let Ye=[-75.5,-10],tt=e3.map(([$,de],He)=>{let Qe=ie($,de,1),Tt=ie(...Ye,1),Yt=Qe.angleTo(Tt),ut=Qe.clone().cross(Tt).normalize(),ft=.1+Yt*.13,Qt=new Es(Array.from({length:41},(rn,Vt)=>Qe.clone().applyAxisAngle(ut,Yt*Vt/40).multiplyScalar(ae*(1.004+Math.sin(Math.PI*Vt/40)*ft)))),Rt={value:0},$t=T(b,.5,.5);return $t.material.depthTest=!0,q.add($t),{c:Qt,u:Rt,punta:$t,i:He}}),pt=new Xi(new Wi({map:b,blending:$i,transparent:!0,toneMapped:!1,depthTest:!1}));pt.position.copy(ie(...Ye,ae*1.01)),q.add(pt);let _t=$=>pi(420,130,(de,He)=>{wt(de,800,78,_p,"center"),de.shadowColor="#000",de.shadowBlur=16,de.fillText($,He/2,66,He-20),de.fillText($,He/2,66,He-20)}),V=d1.map(([$,de],He)=>{let Qe=new Xi(new Wi({transparent:!0,depthTest:!1,toneMapped:!1}));return Qe.renderOrder=24,Qe.position.copy(ie($,de,ae*1.03)),He===d1.length-1&&(Qe.position.y+=.32),Qe.scale.set(1.5,.464,1),q.add(Qe),Qe}),Lt=new Ht,Mt=new Ht,Et=new Ht;d.add(Lt),Lt.add(Mt),Mt.add(Et);let Te=.52,Xt=($,de,He=0)=>new k(($+75)*Te,He,-(de+9.4)*Te),ct=($,de)=>sa.hex.reduce((He,Qe)=>{let Tt=Math.hypot(Qe[0]-$,Qe[1]-de);return Tt<He[0]?[Tt,Qe[2]]:He},[9,0])[1]*Te,je=f1.map(([,$,de])=>Xt($,de,ct($,de)+.04)),N=new Ur;je.slice(1).forEach(($,de)=>{let He=je[de],Qe=He.distanceTo($),Tt=He.clone().lerp($,.5);Tt.y+=.35+Qe*.5,N.add(new Zs(He,Tt,$))});let w=N.getCurveLengths(),K=w[w.length-1],be=[0,...w.map($=>$/K)],he=Array.from({length:221},($,de)=>N.getPointAt(de/220)),De={value:0},Ue={value:1},ce={value:0},Y=sa.hex.length,Pe=new Float32Array(Y),Je=new Float32Array(Y),B=new Float32Array(Y),re=new Wt,_e=new ci(sa.r*Te*.95,sa.r*Te*.95,1,6).translate(0,.5,0),Ce=new Yi({color:"#2b2416",metalness:.75,roughness:.42});Ce.onBeforeCompile=$=>{$.uniforms.uCabeza=De,$.uniforms.uVelo=Ue,$.uniforms.uOla=ce,$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
attribute float aP; attribute float aD; attribute float aH; varying float vH; varying float vP; varying float vD; varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=aP; vD=aD; vH=aH; vL=position;`),$.fragmentShader=$.fragmentShader.replace("#include <common>",`#include <common>
uniform float uCabeza; uniform float uVelo; uniform float uOla; varying float vH; varying float vP; varying float vD; varying vec3 vL;`).replace("#include <emissivemap_fragment>",`float an=atan(vL.x,vL.z), ap=${(sa.r*Te*.95*Math.cos(Math.PI/6)).toFixed(4)};
        float bor=cos(mod(an,1.0471976)-.5235988)*length(vL.xz)/ap; float filo=smoothstep(.86,.97,bor)*step(.999,vL.y);
        float ya=smoothstep(vP-.012,vP+.012,uCabeza), chispa=ya*exp(-max(uCabeza-vP,0.)*14.), cerca=exp(-vD*vD*7.);
        totalEmissiveRadiance+=vec3(.83,.6,.17)*(filo*(.1+ya*cerca*.7+chispa*cerca*2.2)+step(.999,vL.y)*cerca*(ya*.09+chispa*.6));
        float ola=smoothstep(0.,.15,uOla)*smoothstep(6.4,5.,uOla), fr=vH-uOla;
        totalEmissiveRadiance+=vec3(.95,.7,.22)*step(.999,vL.y)*ola*(exp(-fr*fr*9.)*(.45+filo*1.4)+step(vH,uOla)*filo*.35);`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb*=uVelo;`)};let Ne=new hr(_e,Ce,Y);sa.hex.forEach(([$,de,He],Qe)=>{let Tt=Xt($,de);Ne.setMatrixAt(Qe,re.makeScale(1,He*Te,1).setPosition(Tt));let Yt=99;he.forEach((ut,ft)=>{let Qt=Math.hypot(ut.x-Tt.x,ut.z-Tt.z);Qt<Yt&&(Yt=Qt,Pe[Qe]=ft/220)}),Je[Qe]=Yt,B[Qe]=Math.hypot(Tt.x-je[0].x,Tt.z-je[0].z)}),_e.setAttribute("aP",new bs(Pe,1)),_e.setAttribute("aH",new bs(B,1)),_e.setAttribute("aD",new bs(Je,1)),Ne.frustumCulled=!1,Et.add(Ne);let Fe=($,de,He=N,Qe=Et,Tt=De,Yt=Ue)=>{let ut=new et(new ws(He,260,$,8,!1),new Di({uniforms:{uCabeza:Tt,f:{value:de},uVelo:Yt},transparent:!0,blending:$i,depthWrite:!1,vertexShader:"varying vec2 vU; varying float vN; void main(){vU=uv; vec4 p=modelViewMatrix*vec4(position,1.); vN=abs(dot(normalize(normalMatrix*normal),normalize(-p.xyz))); gl_Position=projectionMatrix*p;}",fragmentShader:"uniform float uCabeza,f,uVelo; varying vec2 vU; varying float vN; void main(){float d=uCabeza-vU.x; if(d<0.)discard; float k=.3+exp(-d*9.)*1.6; gl_FragColor=vec4(mix(vec3(1.,.68,.2),vec3(1.,.95,.78),exp(-d*30.)),k*f*pow(vN,2.)*uVelo);}"}));ut.renderOrder=10,Qe.add(ut)};Fe(.028,1),Fe(.11,.3);let ot={value:1};tt.forEach(({c:$,u:de})=>{Fe(.016,1.1,$,q,de,ot),Fe(.05,.3,$,q,de,ot)});let xe=new Xi(new Wi({map:b,blending:$i,depthTest:!1,transparent:!0,toneMapped:!1}));xe.renderOrder=12,Et.add(xe);let lt=f1.map(([$],de)=>{let He=pi(420,110,(Yt,ut)=>{wt(Yt,700,58,_p,"center"),Yt.shadowColor="#000",Yt.shadowBlur=14,Yt.fillText($,ut/2,58),Yt.fillText($,ut/2,58)}),Qe=new Xi(new Wi({map:He,transparent:!0,depthTest:!1,toneMapped:!1})),Tt=new Xi(xe.material.clone());return Qe.renderOrder=14,Tt.renderOrder=11,Qe.position.copy(je[de]).add(new k(0,.32,0)),Tt.position.copy(je[de]),Et.add(Qe,Tt),{s:Qe,p:Tt,u:be[de]}}),Be=new Xi(new Wi({map:pi(256,320,$=>{$.beginPath(),$.moveTo(128,312),$.lineTo(84,220),$.lineTo(172,220),$.closePath(),$.fillStyle="#C9A13B",$.fill(),$.beginPath(),$.arc(128,122,114,0,7),$.fillStyle=zi($,256,256),$.fill(),$.beginPath(),$.arc(128,122,98,0,7),$.fillStyle="#14100a",$.fill(),ds($,128,122,.32,xp)}),transparent:!0,depthTest:!1,toneMapped:!1}));Be.center.set(.5,.02),Be.renderOrder=15,Be.position.copy(je[0]),Et.add(Be);let ke=new Ht,at=.62;Et.add(ke),ke.position.copy(je[je.length-1]);let At=new Ht;At.position.y=at/2,ke.add(At);let Jt=new Yi({color:"#14110a",metalness:.3,roughness:.45}),ln=new Yi({color:"#D9AE36",metalness:.92,roughness:.36}),fs=v(pi(1024,1024,$=>{ds($,512,400,1.12,"#171207"),wt($,800,136,"#171207","center"),$.fillText("FYP CORP",512,790)}),{depthWrite:!1}),qn=[new et(new Ii(at*1.154,.004,at*.16).translate(0,at/2+.001,0),Jt)];At.add(new et(new so(at*1.15,at,at,4,.022),ln)),[-1,1].forEach($=>qn.push(new et(new Ii(.004,at*.3,at*.16).translate($*(at*.575+.001),at*.35,0),Jt))),At.add(...qn);let Ai=new et(new an(at*.86,at*.86),fs);Ai.position.z=at/2+.003,At.add(Ai);let mi=new et(new Ya(.975,1,90).rotateX(-Math.PI/2),yt.clone());mi.material.depthTest=!0,mi.position.copy(ke.position).y+=.03,Et.add(mi);let Hn=T(M,9,.3),ri=T(M,4,.22),se=T(b,2.6,2.6);ri.rotation.z=Math.PI/2;let Ze=new Ht;Ze.add(Hn,ri,se),d.add(Ze);let oe={sube:0,fondo:0,linea:0,lineaA:0,abre:0,trazo:0,letras:0,logoA:0,logoZ:0,barrido:-9,out:Ah.map(()=>0),sale:0,acerca:0,lata:0,globo:0,rutas:0,perlas:0,pop:0,mapa:0,sede:0,ola:0,ruta:0,sigue:0,caja:0,cinta:0,aro:0,zoom:0,fin:0,finZ:0,flare:0,flareX:0},ht=kl.timeline({paused:!0,defaults:{ease:"power3.out"}}),qe=($,de,He,Qe,Tt)=>ht.to(oe,{...$,duration:He,ease:Qe||"power3.out",...Tt},de);qe({linea:1},.05,.8,"power4.inOut"),qe({lineaA:1},.05,.3),qe({fondo:.7},.3,1.2),qe({logoA:1},.6,.05,"none"),qe({abre:1},.62,.75,"expo.out"),qe({trazo:1},.55,.9,"power2.inOut"),qe({letras:1},.62,.8),qe({lineaA:0},.95,.5,"power2.in"),qe({barrido:6},.85,1.2,"power2.inOut"),qe({logoZ:1},ye.distribuidora-.75,.8,"power3.inOut"),qe({logoA:0},ye.distribuidora-.2,.25,"none"),qe({globo:1},zt[3]+.05,.9,"power3.out"),qe({rutas:1},ye.exploramos-.3,2.5,"sine.inOut"),qe({globo:2},ye.tendencias-.6,.75,"power3.in"),qe({fondo:1},zt[5],.5),Ah.forEach(($,de)=>ht.to(oe.out,{[de]:1,duration:.8,ease:"power3.out"},zt[5]+.1+[0,.08,.16,.05,.2][de])),qe({sale:1},ye.marcaHoy-.25,.6,"power3.in"),qe({acerca:1},ye.marcaHoy-.25,.8,"power3.inOut"),qe({lata:1},ye.marcaHoy+.35,.7,"power3.out"),qe({perlas:1},ye.perlas-.1,.8,"power3.out"),qe({pop:1},ye.jugo+.15,1.2,"none"),qe({mapa:1},zt[8]-.15,.8,"expo.out"),qe({sede:1},ye.desdeHuancayo,.6,"power3.out"),qe({ruta:1},ye.despachamos,1.85,"sine.inOut"),qe({sigue:1},ye.despachamos,.7,"sine.inOut"),qe({ola:6.5},ye.provincias,1.5,"sine.inOut"),qe({zoom:1},ye.cajas-.55,.7,"power3.inOut"),qe({sede:0},ye.cajas-.55,.3,"power2.in"),qe({caja:1},ye.cajas-.32,.6,"power3.out"),qe({aro:1},ye.cajas-.12,.8,"power2.out"),qe({cinta:1},ye.selladas,.4,"power3.inOut"),qe({mapa:2},zt[9]+.1,.01,"none");let Xe=zt[12];qe({trazo:0,letras:0,barrido:-9,logoZ:0},Xe-.5,.01,"none"),qe({fin:1},Xe-.1,.05,"none"),qe({trazo:1},Xe-.1,.75,"power2.inOut"),qe({letras:1},Xe-.05,.75,"expo.out"),qe({finZ:1},Xe-.1,1.4,"expo.out"),qe({barrido:6},Xe+.7,1.15,"power2.inOut"),qe({barrido:-9},Xe+2.5,.01,"none"),qe({barrido:6},Xe+2.6,1.6,"power2.inOut"),qe({flareX:1},Xe+2.7,1.3,"power2.inOut"),qe({flare:1},Xe+2.8,.7,"power2.out"),qe({flare:0},Xe+3.6,.9,"power2.inOut"),qe({sube:1},ye.cotiza-.35,.8,"power3.inOut"),ht.to({},{duration:.01},ra);let nt=!1,dt=!1,Ft=16/9,Kt=0,Pn=new k,F=new k,te=new k,y=new k(0,1,0),A=($,de)=>dt?de:$,O=3.75,D=ia(16,9),z={w:3.9,h:3.75,min:3.75},pe=[[-.6,.46,0],[.6,.46,0],[-.6,-.46,0],[.6,-.46,0]],we=u(".cine-sub"),Ee=u(".cine-sub span"),Le=null,Ae=e.contenido?.SUBTITLES_I18N||{},Z=e.contenido?.TITULOS_I18N||{},ue="",ne=[],Oe=($,de)=>{$.map?.dispose(),$.map=de,$.needsUpdate=!0};function Ke($){let de=u1($,Ae);if(de===ue)return;ue=de,ne=Ae[ue]||[],a.lang=we.lang=ue;let He=Z[ue]||Z.es;He&&(o.ponerTextos(He,ue,e.contenido.FERIAS||[]),V.forEach((Qe,Tt)=>Oe(Qe.material,_t(He.continentes[Tt]))))}Ke(e.idioma);function rt($){Kt=$;let de=$;ht.time(Math.min(de,ht.duration()),!0);let He=n1(de),Qe=de>zt[1]&&de<zt[12]-.5,Tt=Math.sin($*.55),Yt=s.clientWidth,ut=s.clientHeight,ft=D.objeto;h.position.set(Tt*.2,Math.sin($*.4)*.1,14),h.lookAt(0,0,0),Qe?h.setViewOffset(Yt,ut,Yt/2-ft.x-ft.w/2,ut/2-ft.y-ft.h/2,Yt,ut):h.clearViewOffset(),h.updateMatrixWorld(),He>0&&ks(de,Tt);let Qt=o.pintar(de,{pin:de>zt[8]-.6&&de<zt[8]+1?ki():null,globo:{x:ft.x+ft.w/2,y:ft.y+ft.h/2,r:mt*Math.min(ft.w,ft.h)/2}}),Rt=de-ye.tendencias,$t=Rt>=-Vn&&Rt<Wn?{film:"paises",...An(),k:Cn((Rt+Vn)/.55,.002,1)}:Qt.ventana,rn=l.pintar(de,nt,$t);c.style.opacity=(Cn((de-ye.distribuidora+.7)/.5,0,1)*Cn((zt[12]+.1-de)/.4,0,1)).toFixed(3),c.style.zIndex=Qe?1:0,r.style.zIndex=Qe?0:1,r.style.opacity=(He*(1-Cn((Rt+.35)/.4,0,1)*(Rt<1?1:0))).toFixed(3),r.style.visibility=He>0?"visible":"hidden",jt=rn.producto||0,it=Math.max(rn.somos||0,rn.paises||0);let Vt=ne.findIndex(In=>$>=In.start&&$<In.end),dn=Vt<0?"":ue+Vt;dn!==Le&&(Le=dn,Vt>=0&&(Ee.textContent=ne[Vt].text),we.classList.toggle("is-on",Vt>=0),we.classList.toggle("bajo-toma",Vt>=0&&Vt<ne.length-1)),we.classList.toggle("is-limpio",$<2)}let mt=.8,jt=0,it=0,wn=$=>($.project(h),{x:($.x+1)/2*s.clientWidth,y:(1-$.y)/2*s.clientHeight}),Ot=({x:$,y:de})=>[($/s.clientWidth*2-1)*O*Ft,(1-de/s.clientHeight*2)*O],ki=()=>{Lt.updateMatrixWorld(!0);let $=wn(Be.getWorldPosition(new k)),de=Math.min(s.clientWidth,s.clientHeight)*.035;return{...$,y:$.y-de*1.4,r:de}},An=()=>{let $=wn(Q.position.clone()),de=wn(Q.position.clone().add(Pn.set(0,ae*Q.scale.x*.97,0))),He=$.y-de.y,Qe=Cn((Kt-ye.tendencias+.1)/.35,0,1),Tt=s.clientWidth,Yt=s.clientHeight,ut=1+Qe*Qe*3;return{...$,w:Math.min(Tt*3,He*2*ut),h:Math.min(Yt*3,He*2*ut),r:He*ut}};function ks($,de){let He=$;E.material.opacity=oe.fondo*(oe.mapa>0&&oe.mapa<2?.55:1)*.85*(1-it*.75),E.position.set(0,oe.mapa===1?2:-1.5,-11);let Qe=S.attributes.position;for(let ut=0;ut<_;ut++){let ft=C[ut*3],Qt=C[ut*3+1],Rt=C[ut*3+2];Qe.setXYZ(ut,(ft-.5)*20+Math.sin(He*.3+ut)*.3,((Qt+He*(.012+Rt*.03))%1-.5)*11,-6+Rt*13)}Qe.needsUpdate=!0,I.material.opacity=.12+oe.fondo*.4;let Tt=oe.logoA>.01||oe.fin>0;if(R.visible=Tt,Tt){let ut=A(1,Ft<.7?.62:.78),ft=oe.fin>0,Qt=A(.62,.72),Rt=A(1.5,1.02),$t=4.5*Qt,rn=.55,Vt=$t+rn+X*Rt;U.scale.setScalar(Qt),G.scale.setScalar(Rt),dt?(U.position.set(0,1.05,0),G.position.set(-X*Rt/2,-1.35,0)):(U.position.set(-Vt/2+$t/2,0,0),G.position.set(-Vt/2+$t+rn,0,0)),G.position.y+=(1-oe.letras)*-1.6,L.forEach((Cp,w1)=>{let A1=Cn(oe.trazo*1.5-w1*.1,0,1);Cp.geometry.setDrawRange(0,Math.floor(Cp.userData.n*A1/48)*48)}),P.scale.setScalar(Cn(oe.trazo*4-3,.001,1));let dn=ft?1-oe.finZ:0,In=oe.logoZ,[Xl,T1]=Ot(o.cabecera()),Ap=oe.sube;R.scale.setScalar(ut*(ft?(1+dn*.12)*(1-Ap*A(.1,.06)):Us(1,.12,In))),R.position.set(ft?0:Xl*In,ft?.15+Ap*O*.16:Us(.15,T1,In),0),R.rotation.set(0,ft?dn*-.35+de*.04:Math.sin($*1.2)*.04*(1-In),0);let Rp=ft?9:oe.abre*3.2+oe.logoZ*6;j.constant=.15+Rp,J.constant=-.15+Rp,p.opacity=ft?1:oe.logoA,g.value=oe.barrido*A(1,.55)}if([ee,ve].forEach((ut,ft)=>{ut.visible=oe.lineaA>.01,ut.scale.set(Math.max(.001,oe.linea*A(1,.55)),1+oe.linea*.3,1),ut.position.set(0,.15+(ft?-1:1)*oe.abre*2,.6),ut.material.opacity=oe.lineaA}),le.visible=oe.lineaA>.01&&$<1.4,le.position.set(0,.15,.5),le.scale.set(1+oe.linea,.6,1),le.material.opacity=oe.lineaA*(1-oe.abre)*.9,fe.forEach((ut,ft)=>{let Qt=oe.out[ft],Rt=ft===Rh;if(ut.visible=Qt>.001&&$<zt[7]&&(Rt||oe.sale<.999),!ut.visible)return;let $t=Rt?[0,0,.6]:pe[ft-(ft>Rh?1:0)],rn=Rt?oe.acerca:0,Vt=ut.userData.lata;ut.position.set($t[0]*z.w,$t[1]*z.h-(1-Qt)*z.h*.12+Math.sin($*1.1+ft*1.7)*.05,$t[2]),ut.rotation.set(Math.sin($*.9+ft)*.03,Math.sin($*.8+ft*2)*.06+(1-Qt)*.5+rn*A(.18,.14),0),ut.scale.setScalar(Math.max(1e-4,Us(.82,1,Qt)*Qt**.3*Us(z.min*A(.26,.27),Math.min(z.h*.6,z.w*.62),rn)*(Rt?1-jt:1-oe.sale))),Vt&&(Vt.position.z=.04+oe.lata*.32,Vt.scale.setScalar(1+oe.lata*.2),Vt.position.y=.2+oe.lata*.1,Vt.rotation.z=oe.lata*-.05)}),ge.forEach(({m:ut,o:ft,g:Qt,r:Rt,tam:$t,cuando:rn})=>{let Vt=oe.perlas,dn=Cn((oe.pop-rn*.72)/.28,0,1);if(ut.visible=Vt>.01&&dn<.999,ft.visible=dn>.01&&dn<.99,!ut.visible&&!ft.visible)return;let In=z.min/3.75,Xl=Qt+$*.35;ut.position.set(Math.cos(Xl)*Rt*Vt*In*1.05,Math.sin(Xl)*Rt*Vt*In,2.4+Math.sin(Qt*3)*.4),ut.scale.setScalar(Math.max(.001,$t*Vt*In*(1.1+dn*.9))),ut.material.opacity=1-dn*dn,ft.position.copy(ut.position),ft.scale.setScalar($t*(1+dn*3.4)*In),ft.material.opacity=1-dn}),Q.visible=oe.globo>.001&&oe.globo<1.999,Q.visible){let ut=Math.min(1,oe.globo),ft=Math.max(0,oe.globo-1),Qt=Cn(oe.rutas,0,1);Q.position.set(0,0,0),Q.scale.setScalar(z.min*mt/ae*(.94+.06*ut)*(1+ft*1.6)),q.rotation.y=-Us(118,-72,Qt)*Math.PI/180,Q.rotation.x=.12,tt.forEach(({c:$t,u:rn,punta:Vt,i:dn})=>{let In=Cn((Qt-dn*.035)/.62,0,1);rn.value=In,Vt.visible=In>.01&&In<.99,$t.getPointAt(In,Vt.position),Vt.quaternion.copy(q.quaternion).invert()});let Rt=Cn((Qt-.72)*6,0,1);pt.scale.setScalar(.01+Rt*(.8+Math.sin($*7)*.12)),V.forEach(($t,rn)=>{let Vt=Pn.copy($t.position).normalize().applyAxisAngle(y,q.rotation.y).z,dn=rn===V.length-1;$t.scale.set(A(1.5,1.8),A(.464,.557),1),$t.material.opacity=Cn((Vt-.55)*5,0,1)*(1-ft)*(dn?Rt:Cn(ut*2-1,0,1))})}if(Lt.visible=oe.mapa>.001&&oe.mapa<2,Lt.visible){let ut=oe.mapa,ft=oe.zoom,Qt=ke.position;De.value=oe.ruta,ce.value=oe.ola,Ue.value=Us(1,.5,ft)*Cn(ut*1.4,0,1),N.getPointAt(Cn(oe.ruta,0,1),xe.position),F.copy(te).lerp(xe.position,oe.sigue*.62).lerp(Pn.set(Qt.x,Qt.y+at*.5,Qt.z),ft),Et.position.copy(F).negate(),Mt.rotation.y=Us(A(.62,.1),.5,ft)+(1-ut)*-.25+($-48)*.02,Lt.rotation.x=Us(A(.98,.85),.36,ft),Lt.scale.setScalar(Us(z.min*.23*(1+oe.sigue*.32),z.min*1.45,ft)),Lt.position.set(0,Us(-.02,-.06,ft)*z.h-(1-ut)*z.h*.25,0),xe.visible=oe.ruta>.001&&oe.ruta<.999,xe.scale.setScalar(.95+Math.sin($*30)*.06),lt.forEach(({s:Rt,p:$t,u:rn},Vt)=>{let dn=Cn((oe.ruta-rn+.015)*16,0,1)*Cn(1-ft*3,0,1)*ut;$t.visible=dn>.01,Rt.visible=Vt>0&&dn>.01;let In=A(1.5,1.9)*(.7+.3*dn);Rt.scale.set(In,In*.262,1),Rt.material.opacity=dn,Rt.position.y=je[Vt].y+A(.3,.36),$t.scale.setScalar(.42*dn)}),oe.ola>0&&ft<.3&&lt.forEach(({p:Rt},$t)=>{let rn=Cn((oe.ola-Math.hypot(je[$t].x-je[0].x,je[$t].z-je[0].z))*3,0,1);Rt.visible||(Rt.visible=rn>.01),Rt.scale.setScalar(Math.max(Rt.scale.x,.5*rn))}),Be.visible=oe.sede>.001,Be.scale.set(A(.95,1.25)*oe.sede,A(1.19,1.56)*oe.sede,1),ke.visible=oe.caja>.001,qn.forEach((Rt,$t)=>{let rn=Cn(oe.cinta*1.6-($t?.6:0),.001,1);$t?(Rt.scale.y=rn,Rt.position.y=at/2*(1-rn)):(Rt.scale.x=rn,Rt.position.x=-at*.575*(1-rn))}),Ai.material.opacity=Cn(oe.cinta*3-2,0,1),Ai.scale.setScalar(1.35-.35*Cn(oe.cinta*3-2,0,1)),At.position.y=at/2+(1-oe.caja)*.35,At.rotation.set(0,-.2+(1-oe.caja)*.4,0),At.scale.setScalar(Math.max(.001,oe.caja)),mi.visible=oe.aro>.001&&oe.aro<.999,mi.scale.setScalar(.2+oe.aro*2.2),mi.material.opacity=1-oe.aro}Ze.visible=oe.flare>.004;let Yt=(oe.flareX-.5)*A(8.6,4);Ze.position.set(Yt,A(.75,-.7)+.1,1),Ze.scale.setScalar(.5+oe.flare*.7),[Hn,ri,se].forEach(ut=>{ut.material.opacity=oe.flare}),i.render(d,h)}let ai=Math.min(window.devicePixelRatio||1,2);function Hi(){let $=s.clientWidth,de=s.clientHeight;if(!$||!de)return;Ft=$/de,dt=Ft<1,a.classList.toggle("is-vertical",dt),[l.fondo,l.frente].forEach(Qe=>Qe.classList.toggle("is-vertical-medios",dt));let He=Math.max(3.75,(dt?4.6:12.4)/2/Ft);O=He,h.fov=2*Math.atan(He/14)*180/Math.PI,h.aspect=Ft,h.updateProjectionMatrix(),D=ia($,de,parseFloat(getComputedStyle(o.raiz).paddingTop)||0),z.w=O*Ft*D.objeto.w/$,z.h=O*D.objeto.h/de,z.min=Math.min(z.w,z.h),c.classList.toggle("is-vertical",dt),c.style.setProperty("--toma",`${D.toma.x}px`),Object.assign(c.style,dt?{left:`${D.toma.x}px`,top:`${D.toma.y}px`,width:`${D.toma.w}px`,height:`${D.toma.h}px`,borderRadius:`${D.radio}px`}:{left:"",top:"",width:"",height:"",borderRadius:""}),we.style.setProperty("--sub",`${D.sub||0}px`),l.medir($,de,D),o.medir($,de,D),i.setPixelRatio(e.dpr||ai),i.setSize($,de,!1),rt(Kt)}let Dt=0,Mn=0,oi=0,qt=!1,Gt=0,Kn=0,ha=null,ts=new Audio;ts.preload="none";let da=!1;ts.addEventListener("error",()=>{da=!0});let Bh=h1(),zh=!1;function Ep(){let $=e.voces?.[ue];zh=!!$,da=!1,ts.src=$||e.musica||""}Ep();let kh=ra+.6;function Tp($){if(!nt)return;let de=Math.min(.1,($-Mn)/1e3);if(Mn=$,Gt+=de,qt&&!da){let He=ts.currentTime-Gt;!ts.ended&&Math.abs(He)>.12?Gt=ts.currentTime:ts.ended||(Gt+=He*.1)}if(qt&&(!zh||da)&&Bh.hablar(Gt,ne,ue),de>.03&&de<.1?++Kn>40&&ai>1?(ai=Math.max(1,ai*.75),Kn=0,Hi()):Kn>90&&a.classList.add("cv-simple"):Kn=Math.max(0,Kn-1),rt(Math.min(Gt,kh)),Gt>=kh){nt=!1,l.pausar(),ha&&ha(qt);return}Dt=requestAnimationFrame(Tp)}let Wl={get tiempo(){return Kt},duracion:ra,get activo(){return nt},get conVoz(){return qt},get lengua(){return ue},set alTerminar($){ha=$},medir:Hi,irA:$=>{Gt=$,rt($)},idioma($){let de=ue;if(Ke($),ue===de)return;o.medir(s.clientWidth,s.clientHeight,D);let He=nt&&qt;He&&Wl.pausar(),Ep(),He?Wl.reproducir({voz:!0}):rt(Kt)},async reproducir({voz:$=!1,desde:de}={}){de!==void 0?Gt=de:Gt>=kh&&(Gt=0);let He=++oi;if(qt=$,$&&Bh.preparar(Gt,ne,!zh),$&&!da){ts.currentTime=Gt;try{await ts.play()}catch(Qe){Qe.name!=="AbortError"&&(da=!0)}}else ts.pause();He===oi&&(cancelAnimationFrame(Dt),nt=!0,Mn=performance.now(),Dt=requestAnimationFrame(Tp))},pausar(){oi++,nt=!1,cancelAnimationFrame(Dt),ts.pause(),Bh.callar(),l.pausar()},destruir(){Wl.pausar(),wp.disconnect(),i.dispose(),i.forceContextLoss(),r.remove(),a.remove(),l.fondo.remove(),l.frente.remove()}},wp=new ResizeObserver(Hi);return wp.observe(s),Hi(),await i.compileAsync(d,h).catch(()=>{}),Wl}function _1(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new nn;l.morphTargetsRelative=o;let c=0;for(let u=0;u<s.length;++u){let d=s[u],h=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==s[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0,d=[];for(let h=0;h<s.length;++h){let f=s[h].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+u);u+=s[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=g1(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let m=0;m<a[u].length;++m)f.push(a[u][m][h]);let g=g1(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function g1(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?hi:u.gpuType;if(i===-1&&(i=d),i!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Gn(a,t,n),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let h=0,f=u.count;h<f;h++)for(let g=0;g<t;g++){let m=u.getComponent(h,g);o.setComponent(h+d,g,m)}}else a.set(u.array,l);l+=u.count*t}return i!==void 0&&(o.gpuType=i),o}var n3=new Float64Array(1),Zw=new Int32Array(n3.buffer);var oa="#D4AF37",kn="#F1D27A",es="#FAF6EC",Sp="#0A0A0A",{clamp:Ih}=hs,yn=[{n:"Fresa Pitahaya",id:"fresa",c:"#F08A92",p:["#F2707E","#F08A92","#FFB3B8"]},{n:"Mango Maracuy\xE1",id:"mango",c:"#F6B24A",p:["#F6A04A","#F6B24A","#FFD27A"]},{n:"Lychee",id:"lychee",c:"#6FC4EE",p:["#6FC4EE","#A6DDF7","#4FA9DB"]},{n:"Durazno",id:"durazno",c:"#B5DC63",p:["#B5DC63","#D3EB92","#F3B77A"]}],Qi=(s,e=0,t=0,n=0,i=0,r=0,a=0)=>(r&&s.rotateX(r),a&&s.rotateZ(a),i&&s.rotateY(i),s.translate(e,t,n)),gt=(s,e,t,n,i,r,a=.03)=>Qi(new so(s,e,t,2,Math.min(a,s/2.1,e/2.1,t/2.1)),n,i,r),Bs=(s,e,t=!1)=>new ws(new Es(s.map(n=>new k(...n)),t,"catmullrom",.05),s.length*10,e,7,t),Ph=(s,e=24)=>new al(s.map(t=>new Re(...t)),e);function wi(s){let e=new Ht,t=new Map;return s.forEach(([n,i])=>{let r=i.index?i.toNonIndexed():i;Object.keys(r.attributes).forEach(a=>{a!=="position"&&a!=="normal"&&r.deleteAttribute(a)}),t.has(n)||t.set(n,[]),t.get(n).push(r)}),t.forEach((n,i)=>e.add(new et(_1(n),i))),e}var Gl={carrito:s=>[[s.oro,Bs([[-.46,.68,0],[-.32,.68,0],[-.2,.22,0],[.3,.22,0]],.03)],...[-.15,.15].flatMap(e=>[[s.oro,Bs([[-.29,.56,e],[.42,.56,e],[.3,.28,e],[-.21,.28,e],[-.29,.56,e]],.022)],[s.oro,Bs([[-.25,.42,e],[.36,.42,e]],.016)]]),...[-.08,.08,.24].flatMap(e=>[-.15,.15].map(t=>[s.oro,Bs([[e,.28,t],[e,.56,t]],.013)])),[s.crema,gt(.2,.24,.2,-.06,.47,0)],[s.oro,gt(.2,.32,.2,.18,.5,0)],...[-.14,.24].flatMap(e=>[-.13,.13].map(t=>[s.crema,Qi(new $a(.055,.026,8,16),e,.08,t)]))],copa:s=>[[s.oro,Ph([[0,0],[.2,0],[.2,.03],[.035,.06],[.03,.34],[.06,.38],[.27,.74],[.25,.74],[.05,.41],[0,.4]])],[s.jugo,Ph([[0,.43],[.05,.43],[.2,.67],[0,.67]])],[s.crema,Bs([[.02,.5,0],[.24,.95,0]],.016)],[s.jugo,Qi(new _i(.07,14,10),-.08,.72,.05)],[s.oro,Qi(new _i(.06,14,10),.06,.72,.08)]],bolsa:s=>[[s.crema,gt(.56,.5,.26,0,.25,0,.04)],[s.oro,gt(.58,.07,.28,0,.47,0,.02)],...[-.09,.09].map(e=>[s.oro,Bs([[-.15,.46,e],[-.14,.64,e],[0,.73,e],[.14,.64,e],[.15,.46,e]],.022)]),[s.oro,Qi(new ci(.1,.1,.02,24),0,.22,.135,0,Math.PI/2)]],taza:s=>[[s.oro,Ph([[0,0],[.32,.02],[.36,.06],[0,.05]])],[s.crema,Ph([[0,.06],[.15,.06],[.24,.16],[.28,.42],[.25,.42],[.2,.2],[0,.16]])],[s.oro,Qi(new $a(.1,.03,8,18),.32,.26,0)],[s.cafe,Qi(new ci(.25,.25,.01,24),0,.37,0)],...[-.08,.08].map(e=>[s.oro,Bs([[e,.5,0],[e+.05,.59,0],[e-.05,.69,0],[e,.79,0]],.016)])],cajas:s=>[[s.oro,gt(.34,.3,.32,-.2,.15,0)],[s.oro,gt(.34,.3,.32,.19,.15,.02)],[s.oro,gt(.34,.3,.32,0,.455,0)],...[-.2,.19,0].map((e,t)=>[s.cinta,gt(.07,.305,.325,e,t<2?.15:.455,t===1?.02:0,.005)])],mas:s=>[[s.oro,gt(.62,.17,.17,0,.4,0,.05)],[s.oro,gt(.17,.62,.17,0,.4,0,.05)]]};function i3(s,e,t,n){let i=null,r=null,a=null,o,l,c,u=null,d=null,h=null,f=async m=>{let p=await fetch(`${s}cine/${m}.mp3?v=${e}`);if(!p.ok)throw new Error(m);let x=await p.arrayBuffer();return new Promise((v,b)=>i.decodeAudioData(x,v,b))},g=()=>{if(d){try{d.stop()}catch{}d=null}};return{get reloj(){return i&&i.state==="running"?i.currentTime:null},preparar(){i||(i=new(window.AudioContext||window.webkitAudioContext),navigator.audioSession&&(navigator.audioSession.type="playback"),o=i.createGain(),l=i.createGain(),c=i.createGain(),o.gain.value=.32,c.gain.value=.5,[o,l,c].forEach(p=>p.connect(i.destination)));let m=i.resume();return h||(h=Promise.all([f(t),f("red-musica")]).then(([p,x])=>{r=p,a=x}).catch(()=>{h=null})),Promise.all([m,h])},musica(m){!i||!a||(u&&(u.stop(i.currentTime+.3),u=null),m&&(u=i.createBufferSource(),u.buffer=a,u.loop=!0,u.loopStart=1,u.loopEnd=17,u.connect(o),u.start(0,1),o.gain.setTargetAtTime(.32,i.currentTime,.2)))},hablar(m,p=0){if(!r)return;g();let[x,v]=n[m];if(p>=v)return;d=i.createBufferSource(),d.buffer=r,d.connect(l),d.start(0,x+p,v-p+.12);let b=i.currentTime;o.gain.cancelScheduledValues(b),o.gain.setTargetAtTime(.16,b,.08),o.gain.setTargetAtTime(.32,b+v-p,.25)},callar:g,bajar(){i&&o.gain.setTargetAtTime(0,i.currentTime,.35)},nota(m,p=m,x=.14,v=.3){if(!i||i.state!=="running")return;let b=i.createOscillator(),M=i.createGain(),T=i.currentTime;b.frequency.setValueAtTime(m,T),b.frequency.exponentialRampToValueAtTime(p,T+x),M.gain.setValueAtTime(v,T),M.gain.exponentialRampToValueAtTime(.001,T+x),b.connect(M).connect(c),b.start(),b.stop(T+x+.02)},pausar(){i&&i.suspend()},seguir(){return i?i.resume():null}}}var Nt=(s,e,t="")=>`<span class="cine-m"><span class="cine-l ${t}" data-l="${s}">${e}</span></span>`,Tn=(...s)=>`<div class="cine-rot red-rot">${s.join("")}</div>`,Lh=()=>Promise.all(["500","700","800"].map(s=>document.fonts.load(`${s} 40px "Plus Jakarta Sans"`))).catch(()=>{});function Dh(s,e,{textos:t,clase:n="",S:i}){let r=new to({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.captura});r.setClearColor(Sp),r.toneMapping=Vr,r.toneMappingExposure=1.1;let a=r.domElement;a.className="cine-lienzo",a.setAttribute("aria-hidden","true");let o=document.createElement("div");o.className=`cine-capa red-capa notranslate ${n}`,o.setAttribute("aria-hidden","true"),o.innerHTML=t+'<div class="cine-destello"></div><p class="cine-sub"><span></span></p>',s.append(a,o);let l=Q=>o.querySelector(Q),c=new ur;c.environment=Mp(r);let u=new Yn(30,1,.1,80),d=new kr("#ffe9b8",1.7);d.position.set(-4,6,8),c.add(d);let h=(Q,q,ae,ie)=>new Yi({color:Q,metalness:q,roughness:ae,...ie}),f={oro:h("#E0B63C",1,.25),oscuro:h("#1c160d",.75,.38),crema:h("#F3EAD2",.05,.5),cinta:h("#14110a",.3,.45),vidrio:h("#0c0b09",.9,.08),jugo:h("#F2707E",.1,.15,{emissive:"#7a1f2c",emissiveIntensity:.7}),cafe:h("#4a2a12",.1,.3),goma:h("#2b2720",.3,.55)},g=(Q,q)=>new Sn({map:Q,transparent:!0,toneMapped:!1,...q}),m=Q=>({transparent:!0,blending:$i,depthWrite:!1,toneMapped:!1,...Q}),p=pi(128,128,Q=>{let q=Q.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,"rgba(255,240,200,1)"),q.addColorStop(.18,"rgba(255,205,105,.6)"),q.addColorStop(.5,"rgba(212,160,50,.14)"),q.addColorStop(1,"rgba(212,160,50,0)"),Q.fillStyle=q,Q.fillRect(0,0,128,128)}),x=(Q="#fff")=>new Xi(new Wi(m({map:p,color:Q}))),v=Q=>{let q=new Dn(Q);return q.colorSpace=un,q.anisotropy=8,q.needsUpdate=!0,q},b=()=>{let Q=new Ht;return c.add(Q),Q.visible=!1,Q},M=new et(new an(40,26),new Sn({map:pi(256,256,Q=>{let q=Q.createRadialGradient(128,128,0,128,128,128);q.addColorStop(0,"rgba(150,108,30,.55)"),q.addColorStop(.45,"rgba(90,64,18,.2)"),q.addColorStop(1,"rgba(10,10,10,0)"),Q.fillStyle=q,Q.fillRect(0,0,256,256)}),transparent:!0,depthWrite:!1,toneMapped:!1}));M.position.set(0,-1,-11),M.renderOrder=-5,c.add(M);let T=200,E=new nn,_=Array.from({length:T*3},(Q,q)=>Math.abs(Math.sin(q*91.7+3)*43758.5)%1);E.setAttribute("position",new Gn(new Float32Array(T*3),3));let S=new Fr(E,new fr(m({map:p,size:.13,opacity:.45})));S.frustumCulled=!1,c.add(S);let C=(Q,q,ae)=>{let ie=document.createElement("div");return ie.className="red-opciones",ie.hidden=!0,ie.setAttribute("role","group"),ie.setAttribute("aria-label",Q),q.forEach((Ie,Se)=>{let We=document.createElement("button");We.type="button",We.className="red-opcion",We.setAttribute("aria-label",Ie),We.addEventListener("click",()=>ae(Se)),ie.append(We)}),s.append(ie),ie},I={P:!0,asp:1,U:3.75,X:3,t:0,vivo:0,W:1,H:1,mx:0,my:0},R=new k,U=Q=>I.U*(1-2*Q),L=(Q,q)=>I.P?q:Q,P=Q=>1-Math.pow(1-Ih(Q,0,1),3),H=(Q,q,ae,ie)=>{R.copy(q).project(u);let Ie=(R.x*.5+.5)*I.W,Se=(.5-R.y*.5)*I.H,We=I.H/2/I.U;Q.style.transform=`translate(${(Ie-ae*We/2).toFixed(1)}px,${(Se-ie*We/2).toFixed(1)}px)`,Q.style.width=(ae*We).toFixed(1)+"px",Q.style.height=(ie*We).toFixed(1)+"px"},X=kl.timeline({paused:!0}),G=(Q,q,ae,ie="power3.out")=>X.to(i,{...Q,duration:ae,ease:ie},q),ee={renderer:r,canvas:a,capa:o,$:l,escena:c,camara:u,M:f,met:h,plano:g,suma:m,brillo:x,texDe:v,grupoEn:b,grupo:C,V:I,en:U,L,alza:P,poner:H,tl:X,a:G,texto:(Q,q,ae)=>{let ie=l(`[data-l="${Q}"]`);X.fromTo(ie,{yPercent:125},{yPercent:0,duration:.6,ease:"expo.out",immediateRender:!0},q),ae&&X.to(ie,{yPercent:-125,duration:.32,ease:"power3.in"},ae)},flash:(Q,q=.8)=>{G({destello:q},Q-.16,.16,"power2.in"),G({destello:0},Q,.5)},S:i,sonido:null},ve=90,le=new hr(new _i(1,22,16),h("#fff",.15,.12),ve),Ge=Array.from({length:ve},()=>({v:9,d:1,p:new k,q:new k,r:0})),W=new Nn,me=new bt,Me=0;le.frustumCulled=!1;for(let Q=0;Q<ve;Q++)le.setColorAt(Q,me.set("#fff"));c.add(le);function ze(Q,q,ae,ie,Ie=16,Se=1){for(let We=0;We<Ie;We++){let Ye=Me++%ve,tt=Ge[Ye],pt=We/Ie*Math.PI*2+Math.random()*.5,_t=(1.6+Math.random()*2.2)*Se;tt.v=0,tt.d=.8+Math.random()*.6,tt.p.set(Q,q,ae),tt.q.set(Math.cos(pt)*_t,Math.sin(pt)*_t+1.6*Se,.4+Math.random()*1.4),tt.r=(.09+Math.random()*.1)*Math.sqrt(Se),le.setColorAt(Ye,me.set(ie[We%ie.length]))}le.instanceColor.needsUpdate=!0;for(let We=0;We<4;We++)setTimeout(()=>ee.sonido.nota(480+Math.random()*380,1100+Math.random()*500,.1,.16),We*45)}ee.explotar=ze,ee.vivas=Ge;let fe="";ee.encima=()=>fe;let Ve=l(".cine-sub"),yt=l(".cine-sub span"),st=l(".cine-destello"),ge="";return ee.pintar=(Q,q,ae)=>{let{vivo:ie,mx:Ie,my:Se}=I;I.t=Q,X.time(Math.min(Q,X.duration()),!0),u.position.set(Ie*.9+Math.sin(ie*.5)*.14,Se*.5+Math.sin(ie*.4)*.1,14),u.lookAt(0,0,0),u.updateMatrixWorld(),M.material.opacity=i.fondo*.85;let We=E.attributes.position;for(let tt=0;tt<T;tt++)We.setXYZ(tt,(_[tt*3]-.5)*20+Math.sin(ie*.3+tt)*.3,((_[tt*3+1]+ie*(.012+_[tt*3+2]*.03))%1-.5)*11,-6+_[tt*3+2]*13);We.needsUpdate=!0,q(Q),Ge.forEach((tt,pt)=>{let _t=Ih(tt.v/tt.d,0,1);W.position.copy(tt.p),W.scale.setScalar(_t>=1?0:tt.r*Math.min(1,_t*9)*(_t>.86?1+(_t-.86)*6:1)),W.updateMatrix(),le.setMatrixAt(pt,W.matrix)}),le.instanceMatrix.needsUpdate=!0,st.style.opacity=i.destello.toFixed(3);let Ye=ae(Q)||"";Ye!==ge&&(ge=Ye,Ye&&(yt.textContent=Ye),Ve.classList.toggle("is-on",!!Ye)),r.render(c,u)},ee.sobre=(Q,q)=>[...Q.children].forEach((ae,ie)=>{["pointerenter","focus"].forEach(Ie=>ae.addEventListener(Ie,()=>{fe=q+ie})),["pointerleave","blur"].forEach(Ie=>ae.addEventListener(Ie,()=>{fe=""}))}),ee}function Nh({M:s,plano:e,brillo:t,grupoEn:n},i){let r=n(),a=new Ht;r.add(a),a.add(wi([[s.oro,gt(2.7,1.55,1.2,-.55,1.3,0,.07)],[s.oscuro,gt(3.95,.16,1.05,.05,.47,0,.03)],[s.oro,gt(1.02,1.12,1.14,1.42,1.06,0,.16)],[s.vidrio,gt(.5,.46,1.18,1.62,1.3,0,.06)],[s.vidrio,gt(.06,.46,.92,1.92,1.3,0,.02)],[s.oscuro,gt(.14,.22,1.16,1.95,.5,0,.04)],[s.crema,gt(.07,.13,.2,1.95,.78,.4,.03)]]));let o=[-1.35,1.35].flatMap(b=>[.5,-.5].map(M=>{let T=wi([[s.goma,Qi(new ci(.38,.38,.24,28),0,0,0,0,Math.PI/2)],[s.oro,Qi(new ci(.2,.2,.26,6),0,0,0,0,Math.PI/2)]]);return T.position.set(b,.38,M),a.add(T),T})),l=document.createElement("canvas");l.width=1024,l.height=560;let c=l.getContext("2d"),u=new qi(l);u.colorSpace=un,u.anisotropy=8;let d=new et(Os(2.52,1.38,.06),e(u));d.position.set(-.55,1.3,.607),a.add(d);let h=-1;function f(b){if(b===h)return;h=b;let M=c.createLinearGradient(0,0,1024,560);M.addColorStop(0,"#1b150a"),M.addColorStop(1,"#0b0905"),c.fillStyle=M,c.fillRect(0,0,1024,560);let T=c.createRadialGradient(800,290,20,800,290,330);T.addColorStop(0,yn[b].c),T.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=T,c.fillRect(420,0,604,560),ds(c,300,205,.52,kn),wt(c,800,92,zi(c,600,500),"center"),c.fillText("FYP CORP",300,430),i[b]&&(c.save(),c.translate(800,285),c.rotate(.13),sr(c,i[b],-110,-262,220,524),c.restore()),u.needsUpdate=!0}let g=t();g.scale.set(2.6,1.5,1),g.position.set(2.2,.78,.4),a.add(g);let m=new et(new an(40,3.4).rotateX(-Math.PI/2),new Sn({color:"#0d0b07",toneMapped:!1}));r.add(m);let p=Array.from({length:14},()=>{let b=new et(new an(1.1,.09).rotateX(-Math.PI/2),new Sn({color:kn,toneMapped:!1}));return b.position.set(0,.01,1.25),r.add(b),b});[-1.68,1.68].forEach(b=>r.add(new et(new Ii(40,.04,.05).translate(0,.01,b),s.oro)));let x=[[-4.5,2.6,"#1d170c",.5,5],[-7,4.2,"#120f08",.22,11]].map(([b,M,T,E,_])=>{let S=new Ht,C=Array.from({length:11},(I,R)=>[R*2,R===10?0:(R%2?M:M*.35)*(.7+.3*Math.abs(Math.sin(R*_)))]);return C[10][1]=C[0][1],[-20,0,20].forEach(I=>{let R=new Ts;R.moveTo(I,-1),C.forEach(([L,P])=>R.lineTo(I+L,P)),R.lineTo(I+20,-1),S.add(new et(new zr(R),new Sn({color:T,toneMapped:!1})));let U=new nn().setFromPoints(C.map(([L,P])=>new k(I+L,P,.01)));S.add(new Yo(U,new Va({color:oa,transparent:!0,opacity:.75,toneMapped:!1})))}),S.position.z=b,r.add(S),{g:S,vel:E}});return{viaje:r,camion:a,rotularCamion:f,avanzarViaje:(b,M,T,E,_,S)=>{a.position.set(hs.lerp(-11,_,T)+E*10,Math.abs(Math.sin(M*3))*.02*S,0),a.rotation.z=Math.sin(b*9)*.004+(1-T)*.03,o.forEach(C=>{C.rotation.z=-(M+T*11+E*10)/.38}),p.forEach((C,I)=>{C.position.x=((I*2.4-M)%33.6+33.6)%33.6-16.8}),x.forEach(({g:C,vel:I})=>{C.position.x=-10-M*I%20})}}}function Fh(s,e,t,{duracion:n,voz:i,frases:r,guion:a,preguntas:o,eleccion:l,vestir:c,dibujar:u,subtitulo:d}){let{V:h,canvas:f,capa:g,camara:m,renderer:p,escena:x,vivas:v,explotar:b}=t,M=t.sonido=i3(e.base||"assets/",e.v||"",i,r),T={},E=Object.values(o).map(ge=>ge.g),_=0,S=0,C=Math.min(window.devicePixelRatio||1,2),I=0,R=0,U=!1,L=!1,P=0,H=0,X=-1,G=null,j=0,J=0,ee=0,ve=null;t.activo=()=>U;let le=ge=>{t.pintar(ge,u,d),e.alAvanzar&&e.alAvanzar(ge)},Ge=()=>E.forEach(ge=>{ge.hidden=!0});function W(ge,Q,q){let ae=o[ge];if(T[ge]||h.t<ae.abre-.01||h.t>ae.t+.01)return;T[ge]=!0,l[ge]=Q,S=0,ae.g.hidden=!0,q&&(M.nota(660,990,.16,.35),L&&M.callar());let{x:ie,y:Ie,colores:Se}=ae.brota(Q);b(ie,Ie,1.6,Se,18),c(ge,q),P=Math.max(P,ae.t+.02),e.alElegir&&e.alElegir(ge,Q,q),U||le(P)}s.addEventListener("pointermove",ge=>{let Q=s.getBoundingClientRect();(ge.pointerType==="mouse"||ve)&&(J=Ih((ge.clientX-Q.left)/Q.width*2-1,-1,1),ee=Ih(1-(ge.clientY-Q.top)/Q.height*2,-1,1))}),s.addEventListener("pointerleave",()=>{J=ee=0}),s.addEventListener("pointerdown",ge=>{ve=[ge.clientX,ge.clientY]}),s.addEventListener("pointercancel",()=>{ve=null,J=ee=0});let me=0;s.addEventListener("pointerup",ge=>{if(ve&&Math.hypot(ge.clientX-ve[0],ge.clientY-ve[1])<9&&U&&!ge.target.closest("button, a")){let Q=s.getBoundingClientRect();b(((ge.clientX-Q.left)/Q.width*2-1)*h.X*.86,(1-(ge.clientY-Q.top)/Q.height*2)*h.U*.86,2,yn[me++%4].p,9,.6)}ve=null,ge.pointerType!=="mouse"&&(J=ee=0)});function Me(){if(h.W=s.clientWidth,h.H=s.clientHeight,!h.W||!h.H)return;let ge=h.asp=h.W/h.H;h.P=ge<1.05,g.classList.toggle("is-vertical",h.P),h.U=Math.max(3.75,(h.P?4.6:12.4)/2/ge),h.X=h.U*ge,m.fov=2*Math.atan(h.U/14)*180/Math.PI,m.aspect=ge,m.updateProjectionMatrix(),p.setPixelRatio(e.dpr||C),p.setSize(h.W,h.H,!1),le(h.t)}let ze=()=>{for(let ge in o)T[ge]=!1;S=0,v.forEach(ge=>{ge.v=9}),Ge()};function fe(ge){h.vivo+=ge,h.mx+=(J-h.mx)*(1-Math.exp(-ge*5)),h.my+=(ee-h.my)*(1-Math.exp(-ge*5));for(let q of v)q.v<q.d&&(q.v+=ge,q.q.y-=5.5*ge,q.p.addScaledVector(q.q,ge));let Q=P+ge;for(let q in o){let ae=o[q];T[q]||(ae.g.hidden=Q<ae.abre||Q>ae.t+.5,P<=ae.t&&Q>=ae.t&&(Q=ae.t,S+=ge,S>(L?12:4.5)&&(P=ae.t,W(q,ae.auto(_++)),Q=P)))}if(P=Q,L){let q=a.findLastIndex(([ae])=>P>=ae);if(q>X){X=q;let[ae,ie]=a[q],Ie=P-ae;M.hablar(typeof ie=="function"?ie():ie,Ie>.4?Ie:0)}}}function Ve(ge){if(!U)return;let Q=ge-R,q=Math.min(L?.25:.1,Q/1e3);if(R=ge,Q>30&&Q<100?++H>40&&C>1&&(C=Math.max(1,C*.75),H=0,Me()):H=Math.max(0,H-1),fe(q),le(P),P>=n){U=!1,t.alPausar?.(),L&&M.bajar(),G&&G(L);return}I=requestAnimationFrame(Ve)}let yt={get tiempo(){return h.t},duracion:n,get activo(){return U},get conVoz(){return L},set alTerminar(ge){G=ge},medir:Me,eleccion:l,responder:W,irA(ge){M.callar(),P=ge,S=0;for(let Q in o)ge<=o[Q].t&&(T[Q]=!1);Ge(),X=a.findLastIndex(([Q])=>ge>Q+.5),le(ge)},avanzar(ge,Q=Math.ceil(ge*60)){for(let q=0;q<Q;q++)fe(ge/Q);le(P)},async reproducir({voz:ge=!1,desde:Q}={}){let q=++j;(Q!==void 0||P>=n)&&(P=Q||0,ze()),c();let ae=ge!==L;if(L=ge,ge){if(await Promise.race([M.preparar().catch(()=>{}),new Promise(ie=>setTimeout(ie,8e3))]),q!==j)return;(ae||Q!==void 0)&&(M.callar(),M.musica(!0),X=a.findLastIndex(([ie])=>P>ie+.5))}else M.callar(),M.musica(!1);cancelAnimationFrame(I),U=!0,R=performance.now(),I=requestAnimationFrame(Ve)},pausar(){j++,U=!1,t.alPausar?.(),cancelAnimationFrame(I),L&&M.pausar()},destruir(){yt.pausar(),st.disconnect(),p.dispose(),p.forceContextLoss(),[f,g,...E].forEach(ge=>ge.remove()),t.alDestruir?.()}},st=new ResizeObserver(Me);return st.observe(s),c(),Me(),p.compileAsync(x,m).catch(()=>{}).then(()=>yt)}var{lerp:Un,clamp:zs,smoothstep:s3}=hs,x1=37,r3=[[.1,4.26],[4.66,4.35],[9.31,2.05],[11.66,3.76],[15.71,3.52],[19.54,3.22],[23.06,3.83],[27.18,3.07],[30.55,3.01],[33.86,1.68],[35.84,3.98],[40.12,3.31],[43.73,3.01],[47.03,2.65]],a3=3,o3=[[.8,0],[5.5,1],[10.2,2],[13.2,null],[17.8,9],[20.9,10],[25.4,11],[29.2,12],[33.1,13]],l3=[[.8,2.05,"\xBFTienes un negocio?"],[2.1,5.1,"S\xFAmate a la red de distribuci\xF3n de FYP CORP"],[5.5,8.1,"Traemos marcas internacionales en tendencia"],[8.15,9.9,"100% originales"],[10.2,12.9,"Cu\xE9ntanos, \xBFqu\xE9 negocio tienes?"],[13.2,17.1,null],[17.8,20.3,"Ahora elige tu sabor"],[20.9,22.75,"Tu pedido sale de Huancayo"],[22.8,24.95,"y llega a tu local, en todo el Per\xFA"],[25.4,27.15,"Accedes a precios de distribuidor"],[27.2,28.8,"y material publicitario"],[29.2,30.6,"D\xE9janos tus datos"],[30.65,32.3,"y un asesor te escribe por WhatsApp"],[33.1,35.9,"Registra tu negocio hoy, sin costo"]],Uh={negocio:{abre:11.3,t:12.6},sabor:{abre:18.7,t:20.1}},c3={paises:[5.3,10,.56],mision:[20.8,25.3,.46],clientes:[25.2,29.1,.46]},u3=6,yo=1.5;async function v1(s,e={}){let t=e.base||"assets/",n=e.negocios,[i,r]=await Promise.all([Promise.all(yn.map(se=>vo(`${t}img/lata-${se.id}.webp`))),Promise.all(yn.map(se=>vo(`${t}img/caja-${se.id}.png`))),Lh()]),a=Tn(Nt("a1","\xBFTienes un negocio?"),Nt("a2","S\xFAmate a nuestra red","cine-oro"))+Tn(Nt("b1","Marcas internacionales"),Nt("b2","en tendencia","cine-oro"))+Tn(Nt("c1","\xBFQu\xE9 negocio tienes?","cine-oro"),Nt("c2","T\xF3calo para continuar","cine-fina"))+Tn(Nt("d1","","cine-oro"),Nt("d2","","cine-fina"))+Tn(Nt("e1","Elige tu sabor","cine-oro"),Nt("e2","T\xF3calo para continuar","cine-fina"))+Tn(Nt("f1","Sale de Huancayo"),Nt("f2","y llega a todo el Per\xFA","cine-oro"))+Tn(Nt("g1","Lo que recibes","cine-oro"))+Tn(Nt("h1","D\xE9janos tus datos"),Nt("h2","y te escribimos","cine-oro"))+Tn(Nt("i1","Registra tu negocio","cine-oro"),Nt("i2","Hoy y sin costo","cine-fina")),o={fondo:0,a:0,luz:0,abre:0,aZ:0,b:0,orig:0,bs:0,c:0,cs:0,d:0,cor:0,ds:0,e:0,es:0,f:0,avance:0,fs:0,g:0,rec:[0,0,0],gs:0,h:0,llena:0,toca:0,chat:0,hs:0,i:0,trazo:0,letras:0,destello:0},l=Dh(s,e,{textos:a,S:o}),{escena:c,$:u,M:d,met:h,plano:f,brillo:g,texDe:m,grupoEn:p,grupo:x,V:v,en:b,L:M,alza:T,poner:E,a:_,texto:S,flash:C,tl:I,explotar:R}=l,U=i.map(se=>se&&m(se)),L=r.map(se=>se&&m(se)),P=x("\xBFQu\xE9 negocio tienes?",n.map(se=>se.nombre),se=>ri.responder("negocio",se,!0)),H=x("Elige tu sabor",yn.map(se=>se.n),se=>ri.responder("sabor",se,!0));l.sobre(P,"n"),l.sobre(H,"s");let X=p(),G=4.4,j=3.1,J=pi(1024,720,(se,Ze,oe)=>{let ht=se.createLinearGradient(0,0,0,oe);ht.addColorStop(0,"#FFE7AE"),ht.addColorStop(.5,"#E9B24E"),ht.addColorStop(1,"#8A5A17"),se.fillStyle=ht,se.fillRect(0,0,Ze,oe),[.36,.72].forEach((Xe,nt)=>{for(let dt=0;dt<9;dt++){let Ft=i[(dt+nt*2)%4];Ft&&sr(se,Ft,18+dt*76,oe*Xe-196,66,194)}se.fillStyle="#5b3a10",se.fillRect(0,oe*Xe,712,13),se.fillStyle="rgba(255,240,200,.75)",se.fillRect(0,oe*Xe,712,3)});let qe=se.createRadialGradient(350,0,20,350,0,620);qe.addColorStop(0,"rgba(255,250,225,.75)"),qe.addColorStop(1,"rgba(255,240,200,0)"),se.fillStyle=qe,se.fillRect(0,0,Ze,oe)}),ee=new Sn({map:J,toneMapped:!1});X.add(wi([[d.oscuro,gt(.3,j,.5,-G/2+.15,j/2,0,.04)],[d.oscuro,gt(.3,j,.5,G/2-.15,j/2,0,.04)],[d.oscuro,gt(.22,1.95,.5,.86,.97,0,.03)],[d.oscuro,gt(G,1.2,.5,0,j-.6,0,.05)],[d.oscuro,gt(2.85,.56,.56,-.62,.28,.02,.03)],[d.oro,gt(2.95,.07,.66,-.62,.58,.06,.02)],...[-1.45,-.62,.21].map(se=>[d.oro,gt(.68,.3,.02,se,.27,.305,.008)]),...[-1.45,-.62,.21].map(se=>[d.oscuro,gt(.62,.24,.03,se,.27,.306,.008)]),[d.oro,gt(G+.16,.09,.66,0,j+.03,0,.03)],[d.oro,gt(G+.3,.08,.95,0,-.04,.1,.02)],[d.oro,gt(.05,1.3,.05,-2,1.25,.24,.01)],[d.oro,gt(.05,1.3,.05,.74,1.25,.24,.01)],[d.oro,gt(.045,1.9,.05,.99,.95,.24,.01)],[d.oro,gt(.045,1.9,.05,1.86,.95,.24,.01)],[d.oro,gt(.05,.34,.07,1.12,.95,.27,.02)]]));let ve=new et(new an(4.1,2.05),ee);ve.position.set(0,.98,-.2),X.add(ve);let le=new Ht;le.add(wi(Array.from({length:15},(se,Ze)=>[Ze%5===4?d.oro:d.oscuro,gt(3.95,.125,.07,0,-.07-Ze*.131,0,.03)]))),le.position.set(0,1.97,.17),X.add(le);let Ge=[],W=11,me=(G+.3)/W;for(let se=0;se<W;se++){let Ze=-(G+.3)/2+me*(se+.5),oe=se%2?d.crema:d.oro;Ge.push([oe,Qi(gt(me*.985,.045,.95,0,0,0,.015),Ze,2.02,.66,0,.5)],[oe,Qi(new ci(me*.49,me*.49,.045,18,1,!1,-Math.PI/2,Math.PI),Ze,1.79,1.08,0,Math.PI/2)])}X.add(wi(Ge));let Me=document.createElement("canvas");Me.width=1024,Me.height=190;let ze=Me.getContext("2d"),fe=new qi(Me);fe.colorSpace=un,fe.anisotropy=8;let Ve=new et(Os(3.7,.686,.12),f(fe));Ve.position.set(0,2.68,.53),X.add(new et(rr(3.8,.78,.15,.06,.02).translate(0,2.68,.285),d.oro),Ve);let yt="";function st(se){se!==yt&&(yt=se,ze.fillStyle="#0d0a05",ze.fillRect(0,0,1024,190),wt(ze,800,104,zi(ze,1024,190),"center"),ze.shadowColor="rgba(255,200,90,.8)",ze.shadowBlur=22,ze.fillText(se,512,100,940),ze.shadowBlur=0,fe.needsUpdate=!0)}let ge=new Ht;ge.position.set(0,j+.07,0),X.add(ge);let Q=g();Q.scale.set(8,6,1),Q.position.set(0,1.2,-.7),X.add(Q);let q=[0,1].map(()=>{let se=p();return{g:se,l:yn.map((Ze,oe)=>{let ht=new Ht,qe=i[oe],Xe=2.6,nt=qe?Xe*qe.width/qe.height:1,dt=new et(new an(nt,Xe),f(U[oe],{alphaTest:.02})),Ft=g(Ze.c),Kt=new et(new ci(.62,.66,.12,48),d.oro);return dt.position.y=Xe/2+.08,dt.renderOrder=3,Ft.scale.set(3.2,4.2,1),Ft.position.set(0,1.3,-.3),Ft.material.opacity=.4,ht.add(Ft,Kt,dt),se.add(ht),{o:ht,lata:dt,luz:Ft,base:Kt}})}}),ae=se=>{let Ze=document.createElement("canvas").getContext("2d");wt(Ze,800,64,"#000");let oe=Math.ceil(Ze.measureText(se).width)+170,ht=136,qe=pi(oe,ht,nt=>{Xn(nt,3,3,oe-6,ht-6,65),nt.fillStyle=zi(nt,oe,ht),nt.fill(),nt.lineWidth=3,nt.strokeStyle="#FCEBB4",nt.stroke(),nt.fillStyle="#1A1A1A",nt.beginPath(),nt.arc(72,ht/2,27,0,7),nt.fill(),nt.strokeStyle=kn,nt.lineWidth=8,nt.lineCap=nt.lineJoin="round",nt.beginPath(),nt.moveTo(60,69),nt.lineTo(69,78),nt.lineTo(85,58),nt.stroke(),wt(nt,800,64,"#1A1A1A"),nt.fillText(se,118,ht/2+3)}),Xe=new et(new an(oe/ht,1),f(qe,{depthTest:!1}));return Xe.userData.w=oe/ht,Xe.renderOrder=8,c.add(Xe),Xe.visible=!1,Xe},ie=ae("100% originales"),Ie=["Precios de distribuidor","Material publicitario","Boleta o factura"].map(ae),Se=1.5,We=1.9,Ye=rr(Se+.06,We+.06,.17,.06,.02),tt=Os(Se,We,.15),pt=["#F3C98A","#B5DC63","#F0B48A","#F08A92","#8FD0F2","#E9CF7D"],_t=n.map((se,Ze)=>{let oe=p(),ht=pi(600,760,nt=>{nt.fillStyle=es,nt.fillRect(0,0,600,760);let dt=nt.createRadialGradient(300,260,10,300,300,430);dt.addColorStop(0,"#fff"),dt.addColorStop(.35,pt[Ze]),dt.addColorStop(1,pt[Ze]),nt.fillStyle=dt,Xn(nt,26,26,548,560,44),nt.fill(),wt(nt,800,82,"#1A1A1A","center"),nt.fillText(se.nombre,300,672,540)}),qe=new et(tt,f(ht));qe.position.z=.09;let Xe=wi(Gl[se.adorno](d));return Xe.scale.setScalar(1.25),Xe.position.set(0,-.28,.42),Xe.rotation.x=.16,oe.add(new et(Ye,d.oro),qe,Xe),oe.userData={ico:Xe,enc:0},oe}),V=e.contenido?.disponibles,Lt=Object.entries(c3).map(([se,[Ze,oe,ht]])=>{let qe=e.contenido?.REAL_MEDIA?.[se]||{},Xe=[qe.src,qe.fallbackSrc].filter(Kt=>Kt&&(!V||V.includes(Kt))),nt=p(),dt=f(null,{color:"#fff"}),Ft=new et(Os(yo,1,.06),dt);return Ft.position.z=.012,nt.add(new et(rr(yo+.03,1.03,.072,.04,.008),d.oro),Ft),{nombre:se,ini:Ze,fin:oe,foco:ht,fuentes:Xe,g:nt,mat:dt,el:null,lista:!1,pedida:!1}}),[Mt,Et,Te]=Lt;function Xt(se){se.pedida=!0;let Ze=se.fuentes.shift();if(!Ze)return;let oe=/\.mp4$/i.test(Ze),ht=document.createElement(oe?"video":"img"),qe=()=>{let Xe=se.mat.map;se.mat.map=oe?new $o(ht):m(ht),se.mat.map.colorSpace=un,se.mat.needsUpdate=!0,Xe&&Xe.dispose(),se.lista=!0};se.el&&se.el.remove(),se.el=ht,ht.className="red-toma",ht.setAttribute("aria-hidden","true"),ht.addEventListener("error",()=>{se.lista=!1,Xt(se)},{once:!0}),oe?(ht.muted=ht.loop=ht.playsInline=!0,ht.setAttribute("muted",""),ht.setAttribute("playsinline",""),ht.preload="auto",ht.addEventListener("loadeddata",qe,{once:!0}),s.insertBefore(ht,l.canvas)):ht.addEventListener("load",qe,{once:!0}),ht.src=Ze,oe&&ht.load()}function ct(se,Ze,oe,ht,qe){let{el:Xe,ini:nt,fin:dt}=se,Ft=l.activo(),Kt=Ze>=nt&&Ze<dt;if(!se.pedida&&Ft&&Ze>=nt-u3&&Ze<dt&&Xt(se),Xe?.tagName==="VIDEO"&&(Kt&&Ft&&Xe.paused&&!se.pide?(se.pide=!0,Xe.play().then(()=>{se.pide=!1},O=>{se.pide=!1,O.name==="NotAllowedError"&&(se.lista=!1,Xt(se))})):!Kt&&(!Xe.paused||Xe.currentTime>0)&&(Xe.pause(),Xe.currentTime=0)),se.g.visible=Kt&&se.lista,!se.g.visible)return!1;let Pn=T((Ze-nt)/.9),F=zs((Ze-dt+.45)/.45,0,1),te=(Xe.videoWidth||Xe.naturalWidth||16)/(Xe.videoHeight||Xe.naturalHeight||9),y=Un(.98,.9,zs((Ze-nt)/(dt-nt),0,1)),A=y*yo/te;return se.g.scale.setScalar(qe/yo*Un(.94,1,Pn)),se.g.position.set(oe-F*F*v.X*2.4,ht-(1-Pn)*.7,-.9),se.g.rotation.set(0,v.mx*.1+Math.sin(v.vivo*.5)*.02,0),se.mat.map.repeat.set(A,y),se.mat.map.offset.set(zs(se.foco-A/2,0,1-A),(1-y)/2),!0}l.alPausar=()=>Lt.forEach(se=>{se.el?.tagName==="VIDEO"&&se.el.pause()}),l.alDestruir=()=>Lt.forEach(se=>se.el?.remove());let{viaje:je,rotularCamion:N,avanzarViaje:w}=Nh(l,i),K=p(),be=f(L[0],{alphaTest:.02}),he=new et(new an(4.2,4.2*.404),be),De=g();he.renderOrder=3,De.scale.set(6.5,4.5,1),De.position.z=-.4,K.add(De,he);let Ue=p();Ue.add(new et(rr(2.3,4.7,.36,.2,.05),d.oro),new et(rr(2.24,4.64,.33,.02,.03).translate(0,0,.065),d.oscuro));let ce=document.createElement("canvas");ce.width=640,ce.height=1340;let Y=ce.getContext("2d"),Pe=new qi(ce);Pe.colorSpace=un,Pe.anisotropy=8;let Je=new et(Os(2.14,4.5,.28),f(Pe));Je.position.z=.1,Ue.add(Je);let B="";function re(se,Ze,oe){let ht=n[Be.negocio],qe=ke()||ht.titulo,Xe=[se.toFixed(2),Ze.toFixed(2),oe.toFixed(2),qe].join("|");if(Xe===B)return;B=Xe;let nt=Y.createLinearGradient(0,0,0,1340);if(nt.addColorStop(0,"#2a2010"),nt.addColorStop(.4,"#141009"),nt.addColorStop(1,Sp),Y.fillStyle=nt,Y.fillRect(0,0,640,1340),Y.fillStyle="#000",Xn(Y,230,26,180,46,23),Y.fill(),ds(Y,92,150,.16,kn),wt(Y,800,38,es),Y.fillText("FYP CORP",150,152),wt(Y,800,50,kn),Y.fillText("Registro de negocios",40,270,560),[["Negocio",qe],["Rubro",ht.nombre],["WhatsApp","9\u2022\u2022 \u2022\u2022\u2022 \u2022\u2022\u2022"]].forEach(([dt,Ft],Kt)=>{let Pn=330+Kt*165,F=zs(se*3-Kt,0,1);wt(Y,700,28,"#CDBE93"),Y.fillText(dt,44,Pn+14),Xn(Y,40,Pn+40,560,92,26),Y.fillStyle="rgba(250,246,236,.08)",Y.fill(),Y.lineWidth=F>0&&F<1?5:3,Y.strokeStyle=F>0?oa:"rgba(212,175,55,.4)",Y.stroke(),wt(Y,700,38,es),Y.fillText(Ft.slice(0,Math.round(Ft.length*F)),70,Pn+88,500)}),Xn(Y,40,860,560,112,56),Y.fillStyle=Ze>.5?"#FFF1C4":zi(Y,640,970),Y.fill(),wt(Y,800,38,"#1A1A1A","center"),Y.fillText("REGISTRAR",320,918),oe>0){Y.globalAlpha=zs(oe*1.6,0,1);let dt=1030+(1-oe)*70;Y.fillStyle=es,Xn(Y,40,dt,560,210,36),Y.fill(),Y.fillStyle="#25A35A",Y.beginPath(),Y.arc(110,dt+72,36,0,7),Y.fill(),Y.strokeStyle="#fff",Y.lineWidth=8,Y.lineCap=Y.lineJoin="round",Y.beginPath(),Y.moveTo(94,dt+73),Y.lineTo(106,dt+85),Y.lineTo(128,dt+59),Y.stroke(),wt(Y,800,36,"#1A1A1A"),Y.fillText("Asesor de FYP CORP",166,dt+74,410),wt(Y,500,34,"#3c3420"),Y.fillText("\xA1Hola! Te ayudo a empezar",70,dt+152,500),Y.globalAlpha=1}Pe.needsUpdate=!0}let _e=p(),Ce=h("#E8BF48",1,.24,{emissive:"#6b4a0c",emissiveIntensity:.35}),Ne=new Ht,Fe=Ch.map(se=>{let Ze=new ws(vp(se),se.d?300:160,.07,8,!1),oe=new et(Ze,Ce);return oe.userData.n=Ze.index.count,Ne.add(oe),oe}),ot=yp("FYP CORP");ot.computeBoundingBox();let xe=ot.boundingBox.max.x,lt=new et(ot,Ce);_e.add(Ne,lt);let Be={negocio:0,sabor:0},ke=()=>e.nombre?e.nombre():"";function at(){let se=n[Be.negocio];u('[data-l="d1"]').textContent=ke()||se.titulo,u('[data-l="d2"]').textContent=se.corta,ge.clear(),ge.add(wi(Gl[se.adorno==="mas"?"cajas":se.adorno](d))),ge.scale.setScalar(1.35),N(Be.sabor),L[Be.sabor]&&(be.map=L[Be.sabor])}_({fondo:1},.1,1.4),_({a:1},.1,1.5,"expo.out"),_({luz:1},1.7,.5,"none"),_({abre:1},2.1,1.4,"power3.inOut"),S("a1",.7,5),S("a2",2.4,5.05),_({aZ:1},4.7,.65,"power2.in"),C(5.32,1),_({b:1},5.25,1.3,"expo.out"),S("b1",5.6,9.75),S("b2",6.9,9.8),_({orig:1},8.1,.6,"power3.out"),_({bs:1},9.6,.5,"power3.in"),_({c:1},10,1.3,"expo.out"),S("c1",10.15,12.7),S("c2",10.7,12.65),_({cs:1},12.65,.75,"power3.inOut"),C(13.32,1),_({d:1},13.25,1.1,"expo.out"),_({cor:1},13.75,.75,"power3.out"),S("d1",13.3,17.3),S("d2",14,17.35),_({ds:1},17.2,.5,"power3.in"),_({e:1},17.5,1.1,"expo.out"),S("e1",17.65,20.5),S("e2",18.2,20.45),_({es:1},20.15,.75,"power3.inOut"),C(20.86,1),_({f:1},20.88,1.1,"expo.out"),_({avance:1},20.8,4.3,"power1.inOut"),S("f1",20.95,25),S("f2",22.7,25.05),_({fs:1},24.9,.45,"power3.in"),_({g:1},25.15,1,"expo.out"),S("g1",25.3,28.8),[25.7,27.2,28].forEach((se,Ze)=>I.to(o.rec,{[Ze]:1,duration:.6,ease:"power3.out"},se)),_({gs:1},28.75,.45,"power3.in"),_({h:1},29,1,"expo.out"),S("h1",29.15,32.5),S("h2",30.6,32.55),_({llena:1},29.5,1.3,"none"),_({toca:1},30.95,.1,"none"),_({toca:0},31.15,.2,"none"),_({chat:1},31.2,.5,"power3.out"),_({hs:1},32.45,.45,"power3.in"),_({i:1},32.8,1.2,"expo.out"),_({trazo:1},32.8,1,"power2.inOut"),_({letras:1},33,.8,"expo.out"),S("i1",33.2),S("i2",34.5),I.to({},{duration:.01},x1);let{P:At,U:Jt,X:ln}=v,fs=new k,qn=()=>At?{x:0,y:b(.555),w:ln*2*.9,h:Jt*2*.55}:{x:ln*.47,y:b(.49),w:ln*.94,h:Jt*2*.7},Ai=()=>At?{x:0,y:b(.58),w:ln*2*.94,h:Jt*2*.56}:{x:0,y:b(.58),w:ln*2*.9,h:Jt*2*.5};function mi(se){({P:At,U:Jt,X:ln}=v);let{vivo:Ze,mx:oe}=v,ht=n[Be.negocio],qe=l.encima(),Xe=qn(),nt=Ai(),dt=se<5.35,Ft=se>13.2&&se<17.75;if(X.visible=dt||Ft,X.visible){let Ae=Math.min(Xe.w/4.75,Xe.h/(Ft?4.35:3.5)),Z=dt?o.a:o.d,ue=dt?o.aZ:0;X.scale.setScalar(Ae*(dt?Un(.8,1,Z)+ue*.5:Un(1.12,1,Z)));let ne=(Ft?4.1:3.2)*X.scale.x;X.position.set(Un(Xe.x,0,ue)-(Ft?o.ds*(ln*2+2):0),Xe.y-ne/2-ue*.6*Ae,0),X.rotation.set(.05,(dt?Un(-.45,-.2,Z):Un(.35,.2,Z))*(1-ue)+oe*.16+Math.sin(Ze*.6)*.03,0);let Oe=o.luz<.999&&o.luz>0?Math.sin(o.luz*40)>-.2?1:.25:1,Ke=dt?o.luz*Oe:1;ee.color.setScalar(.04+Ke*.96),Q.material.opacity=Ke*.5,Ve.material.color.setScalar(.18+Ke*.82),le.scale.y=dt?Un(1,.07,o.abre):.07,st(dt?"TU NEGOCIO":(ke()||ht.titulo).toUpperCase()),ge.visible=Ft&&o.cor>.001,ge.position.y=j+.07+(1-o.cor)*.5,ge.rotation.y=Math.sin(Ze*1.1)*.35}let Kt=Math.min(Xe.w,Jt*2*M(.48,.36)*yo),Pn=zs(Jt*2*.36*yo,0,Xe.w);ct(Mt,se,Xe.x,b(M(.42,.44)),Kt),ct(Et,se,M(ln*.47,0),b(M(.36,.41)),M(Kt*.82,Pn)),ct(Te,se,M(-ln*.45,0),b(M(.45,.37)),Kt);let[F,te]=q;if(F.g.visible=o.b>.001&&o.bs<.999,te.g.visible=o.e>.001&&o.es<.999,F.g.visible){let Ae=Mt.g.visible,Z=Math.min(Xe.w/M(5.4,4.9),Xe.h/3.4)*(Ae?.74:1);F.g.position.set(Xe.x,(Ae?b(M(.7,.665)):Xe.y)-1.35*Z,Ae?.4:0),F.g.scale.setScalar(Z),F.g.rotation.y=oe*.2,F.l.forEach((ue,ne)=>{let Oe=zs(o.b*1.45-ne*.15,0,1),Ke=ne-1.5;ue.o.position.set(Ke*1.18+(1-Oe)*1.2-o.bs*12,[.1,.42,.42,.1][ne]*Oe-(1-Oe)*1.2+Math.sin(Ze*1.4+ne)*.03,[0,.7,.7,0][ne]),ue.lata.material.opacity=Oe,ue.o.rotation.set(0,(1-Oe)*.6-Ke*.1,-Ke*.035),ue.base.visible=!1,ue.luz.material.opacity=.4*Oe})}if(ie.visible=o.orig>.01&&o.bs<.999,ie.visible){let Ae=Math.min(.62,Xe.w/ie.userData.w*.72);ie.scale.setScalar(Ae*Un(.5,1,o.orig)),ie.position.set(Xe.x-o.bs*12,Mt.g.visible?b(M(.86,.785)):Xe.y-Xe.h*M(.4,.37),2),ie.material.opacity=zs(o.orig*1.5,0,1)}if(te.g.visible){let Ae=nt.w/4,Z=Math.min(Ae/1.42,nt.h/3.5,1.35),ue=Math.min(Ae,1.75*Z);te.g.position.set(0,nt.y-1.45*Z,0),te.g.scale.setScalar(Z),te.l.forEach((ne,Oe)=>{let Ke=T(o.e*1.5-Oe*.14),rt=Be.sabor===Oe&&se>Uh.sabor.t,mt=o.es,jt=(Oe-1.5)*ue/Z;ne.enc=Un(ne.enc||0,qe==="s"+Oe?1:0,.18),ne.base.visible=!0,ne.lata.material.opacity=Ke,ne.o.position.set(Un(jt,rt?0:jt,mt),-(1-Ke)*1.5-(rt?0:mt*7)+(rt?Math.sin(mt*Math.PI)*.7:0),rt?mt*5:ne.enc*.5),ne.lata.position.y=1.38+Math.sin(Ze*2+Oe*1.2)*.06*Ke+ne.enc*.16,ne.lata.rotation.set(0,rt?0:(1-Ke)*.6,Math.sin(Ze*1.5+Oe)*.025),ne.luz.material.opacity=Ke*(.34+ne.enc*.35+Math.max(0,Math.sin(Ze*2.4-Oe*.9))*.2),H.hidden||(ne.o.updateWorldMatrix(!0,!1),E(H.children[Oe],fs.set(0,1.35,0).applyMatrix4(ne.o.matrixWorld),ue*.96,3.1*Z))})}let y=At?3:6,A=n.length/y,O=nt.w/y,D=nt.h/A,z=Math.min(O/(Se+.22),D/(We+.26),1.35),pe=At?O:Math.min(O,(Se+.3)*z),we=Math.min(D,(We+.3)*z);if(_t.forEach((Ae,Z)=>{let ue=T(o.c*1.6-Z*.1),ne=o.cs,Oe=se>Uh.negocio.t&&Be.negocio===Z,Ke=Ae.userData;if(Ae.visible=o.c>.001&&ne<.999,!Ae.visible)return;Ke.enc=Un(Ke.enc,qe==="n"+Z?1:0,.18);let rt=(Z%y-(y-1)/2)*pe,mt=nt.y+((A-1)/2-Math.floor(Z/y))*we,jt=Math.max(0,Math.sin(Ze*2.2-Z*.8))*.04;Oe?(Ae.position.set(Un(rt,0,ne),Un(mt,b(.5),ne),ne*4),Ae.rotation.set(0,0,0),Ae.scale.setScalar(z*(1+ne*.35))):(Ae.position.set(rt+ne*Math.sign(rt||.5)*7,mt-(1-ue)*(Jt*2+2)*(1-ue)+Math.sin(Ze*1.2+Z*1.6)*.03,Ke.enc*.7-ne*2),Ae.rotation.set(Math.sin(Ze*.9+Z)*.04-Ke.enc*.1,(1-ue)*.5-rt/ln*.16+Math.sin(Ze*.8+Z*2)*.06,0),Ae.scale.setScalar(z*(1+jt+Ke.enc*.07))),Ke.ico.rotation.y=Math.sin(Ze*1.1+Z)*.4+Ke.enc*.5,Ke.ico.position.z=.42+Ke.enc*.2,P.hidden||E(P.children[Z],fs.set(Ae.position.x,mt,0),Se*z,We*z)}),je.visible=o.f>.001&&o.fs<.999,je.visible){let Ae=M(1.35,Math.min(1.15,ln*2/4.9)),Z=o.avance*26,ue=1-s3(o.avance,.8,1);je.scale.setScalar(Ae),je.position.set(0,b(Et.g.visible?M(.84,.8):M(.8,.72)),0),je.rotation.set(.13,M(-.24,-.3)+oe*.12,0),w(Ze,Z,o.f,o.fs,M(2,0),ue)}K.visible=o.g>.001&&o.gs<.999;let Ee=M(-ln*.45,0),Le=b(At?.42:.5);if(K.visible){let Ae=Math.min(M(ln*.95,ln*1.75)/4.2,1.25),Z=Te.g.visible,ue=Ae*(Z?M(.62,.5):1);K.scale.setScalar(ue*Un(.9,1,o.g)),K.position.set(Ee+(Z?Kt*.26:0)-o.gs*12,Z?b(M(.72,.545))-(1-o.g)*.6:Le,Z?.5:0),K.rotation.set(0,(1-o.g)*-.4+.12+oe*.25,-.03),De.material.color.set(yn[Be.sabor].c),De.material.opacity=.55}if(Ie.forEach((Ae,Z)=>{let ue=o.rec[Z];if(Ae.visible=ue>.001&&o.gs<.999,!Ae.visible)return;let ne=Te.g.visible,Oe=Math.min(M(.78,ne?.58:.62),M(ln*.92,ln*1.62)/Ie[0].userData.w),Ke=M(b(.4+Z*.155),b(ne?.64+Z*.08:.61+Z*.105));Ae.scale.setScalar(Oe*Un(.94,1,ue)),Ae.position.set(M(ln*.46,0)+[-.12,.12,-.05][Z]+o.gs*10,Ke+Math.sin(Ze*1.5+Z*1.4)*.04-(1-ue)*.5,1.2),Ae.rotation.y=M(-.14,0),Ae.material.opacity=zs(ue*1.5,0,1)}),Ue.visible=o.h>.001&&o.hs<.999,Ue.visible&&(Ue.scale.setScalar(Math.min(Xe.h/4.8,1.3)*M(1.08,1.2)),Ue.position.set(Xe.x,Un(Xe.y-3,Xe.y,o.h)+Math.sin(Ze*1.3)*.05+o.hs*11,0),Ue.rotation.set(Un(-.2,-.03,o.h),Un(-.5,M(-.24,.1),o.h)+oe*.25+Math.sin(Ze*.7)*.04,0),re(o.llena,o.toca,o.chat)),_e.visible=o.i>.001,_e.visible){let Ae=M(.52,.62),Z=M(1.25,.95),ue=Math.min(1,ln*2*.86/(xe*Z));if(_e.scale.setScalar(ue*Un(1.12,1,o.i)),_e.position.set(0,b(M(.36,.4)),0),_e.rotation.set(0,(1-o.i)*-.4+oe*.3+Math.sin(Ze*.7)*.06,0),Ne.scale.setScalar(Ae),lt.scale.setScalar(Z),At)Ne.position.set(0,.95,0),lt.position.set(-xe*Z/2,-1.2-(1-o.letras)*1.6,0);else{let ne=4.5*Ae+.5+xe*Z;Ne.position.set(-ne/2+2.25*Ae,0,0),lt.position.set(-ne/2+4.5*Ae+.5,-(1-o.letras)*1.6,0)}Fe.forEach((ne,Oe)=>ne.geometry.setDrawRange(0,Math.floor(ne.userData.n*zs(o.trazo*1.5-Oe*.1,0,1)/48)*48))}}let Hn=se=>se.getWorldPosition(new k),ri=await Fh(s,e,l,{duracion:x1,voz:"red-voz",frases:r3,guion:o3.map(([se,Ze])=>[se,Ze===null?()=>a3+Be.negocio:Ze]),eleccion:Be,vestir:at,dibujar:mi,subtitulo:se=>{let Ze=l3.find(([oe,ht])=>se>=oe&&se<ht);return Ze&&(Ze[2]||n[Be.negocio].frase)},preguntas:{negocio:{...Uh.negocio,g:P,auto:se=>(se>>1)%n.length,brota:se=>({x:Hn(_t[se]).x,y:Hn(_t[se]).y,colores:[oa,kn,pt[se]]})},sabor:{...Uh.sabor,g:H,auto:se=>(se>>1)%4,brota:se=>{let{x:Ze,y:oe}=Hn(q[1].l[se].o);return{x:Ze,y:oe+1,colores:yn[se].p}}}}});return ri}var{lerp:si,clamp:Mo,smoothstep:y1}=hs,M1=50,b1=[6.05,17.75,37.55],S1=[[.1,2.37],[2.77,2.88],[5.95,.85],[7.1,1.49],[8.89,.59],[9.79,4.03],[14.12,1.65],[16.06,3.18],[19.55,1.13],[20.97,2.18],[23.45,.9],[24.65,2.61],[27.56,.64],[28.5,1.46],[30.25,.76],[31.31,3.35],[34.96,1.28],[36.54,2.36],[39.2,1.22],[40.72,2.35],[43.37,.64],[44.32,2.36],[46.98,1.12],[48.4,2.79]],h3=[[[0,"Hola, quiero hacer un pedido"],[.68,"\xBFC\xF3mo hago?"]],[[0,"\xA1Es muy f\xE1cil! Son solo 3 pasos"]],[[0,"\xBFCu\xE1l es el primero?"]],[[0,"Elige tu sabor favorito"]],[[0,"\xA1Este!"]],[[0,"\xBFCu\xE1ntas quieres?"],[.3,"Por unidad, por caja o en pack distribuidor"]],[[0,"Listo, ya est\xE1 en mi carrito"]],[[0,"Ahora escr\xEDbenos por WhatsApp"],[.52,"y dinos a d\xF3nde lo enviamos"]],[[0,"\xBFY si estoy cerca?"]],[[0,"La entrega es local, hasta tu puerta"]],[[0,"\xBFY a provincias?"]],[[0,"Te lo enviamos por agencia"],[.55,"con tu clave de recojo"]],[[0,"\xBFC\xF3mo pago?"]],[[0,"Elige c\xF3mo quieres pagar"]],[[0,"\xA1Perfecto!"]],[[0,"Pagas, nos env\xEDas la captura"],[.56,"y confirmamos tu pedido"]],[[0,"\xBFPuedo pagar al recibir?"]],[[0,"Claro, pagas cuando lo recibes en tu puerta"]],[[0,"\xBFMe dan comprobante?"]],[[0,"S\xED, boleta o factura electr\xF3nica"]],[[0,"\xA1Genial!"]],[[0,"Preparamos tu pedido y sale en camino"]],[[0,"\xA1Ya lleg\xF3 mi pedido!"]],[[0,"Ahora te toca a ti"],[.4,"Haz tu pedido por WhatsApp"]]],la={sabor:{abre:7.2,t:9},cantidad:{abre:11.3,t:14.4},destino:{abre:20.4,t:21.5},pago:{abre:27.2,t:28.6}},ca=[{n:"Por unidad",d:"Las latas que quieras",chat:"unas latas"},{n:"Por caja",d:"24 latas",chat:"1 caja"},{n:"Pack distribuidor",d:"4 cajas para tu negocio",chat:"1 pack distribuidor"}],ua=[{n:"El Tambo",d:"Hasta tu puerta",chat:"Estoy en El Tambo",r:"Entrega local, hasta tu puerta"},{n:"Huancayo",d:"Hasta tu puerta",chat:"Estoy en Huancayo",r:"Entrega local, hasta tu puerta"},{n:"Provincia",d:"Por agencia",chat:"Estoy en provincia",r:"Va por Shalom o Marvisur, con tu clave de recojo"}],Vl=[{n:"Yape",d:"Al instante"},{n:"Plin",d:"Al instante"},{n:"Transferencia",d:"BCP o Interbank"},{n:"Contra entrega",d:"Solo en El Tambo"}],So=3,bp=0,Oh=2;async function E1(s,e={}){let t=e.base||"assets/",n=F=>vo(`${t}img/${F}`),[i,r,a]=await Promise.all([Promise.all(yn.map(F=>n(`lata-${F.id}.webp`))),Promise.all(yn.map(F=>n(`caja-${F.id}.png`))),Promise.all([n("logo-yape.webp"),n("logo-plin.webp")]),Lh()]),o=Tn(Nt("a1","Tu pedido"),Nt("a2","en 3 pasos","cine-oro"))+Tn(Nt("b0","Paso 1","cine-fina"),Nt("b1","Elige tu sabor","cine-oro"))+Tn(Nt("c0","Paso 1","cine-fina"),Nt("c1","\xBFCu\xE1ntas quieres?","cine-oro"))+Tn(Nt("d1","En tu carrito","cine-oro"))+Tn(Nt("e0","Paso 2","cine-fina"),Nt("e1","\xBFC\xF3mo pagas?","cine-oro"))+Tn(Nt("f1","","cine-oro"))+Tn(Nt("g1","Boleta o factura","cine-oro"),Nt("g2","Llega con tu pedido","cine-fina"))+Tn(Nt("h0","Paso 3","cine-fina"),Nt("h1","Lo preparamos","cine-oro"))+Tn(Nt("i1","Sale en camino"),Nt("i2","","cine-oro"))+Tn(Nt("j1","","cine-oro"))+Tn(Nt("k1","Haz tu pedido","cine-oro"),Nt("k2","Te respondemos por WhatsApp","cine-fina")),l={fondo:0,destello:0,a:0,as:0,nums:0,b:0,bs:0,c:0,cs:0,d:0,cae:0,ds:0,chat:0,m:[0,0,0,0],op:0,mapa:0,chs:0,e:0,es:0,pil:[0,0,0],fs:0,g:0,papel:0,gs:0,h:0,mete:0,tapa:0,hs:0,i:0,km:0,is:0,j:0,llega:0,abre:0,js:0,k:0},c=Dh(s,e,{textos:o,clase:"red-compra",S:l}),{escena:u,$:d,M:h,met:f,plano:g,brillo:m,texDe:p,grupoEn:x,grupo:v,V:b,en:M,alza:T,poner:E,a:_,texto:S,flash:C,tl:I,explotar:R}=c,U=i.map(F=>F&&p(F)),L=r.map(F=>F&&p(F)),P={sabor:0,cantidad:1,destino:0,pago:0},H=v("Elige tu sabor",yn.map(F=>F.n),F=>Pn.responder("sabor",F,!0)),X=v("\xBFCu\xE1ntas quieres?",ca.map(F=>`${F.n}: ${F.d}`),F=>Pn.responder("cantidad",F,!0)),G=v("\xBFA d\xF3nde lo enviamos?",ua.map(F=>`${F.n}: ${F.d}`),F=>Pn.responder("destino",F,!0)),j=v("\xBFC\xF3mo pagas?",Vl.map(F=>`${F.n}: ${F.d}`),F=>Pn.responder("pago",F,!0));c.sobre(H,"s"),c.sobre(X,"c"),c.sobre(G,"d"),c.sobre(j,"p");let J=(F,te,y,A,O=.15)=>{let D=document.createElement("canvas");D.width=y,D.height=Math.round(y*te/F);let z=D.getContext("2d"),pe=new qi(D);pe.colorSpace=un,pe.anisotropy=8;let we=new et(Os(F,te,O),g(pe));return we.pinta=(...Ee)=>{z.clearRect(0,0,D.width,D.height),A(z,D.width,D.height,...Ee),pe.needsUpdate=!0},we.tex=pe,we},ee=(F,te,y,A)=>{let O=x(),D=J(F,te,y,A,.17);D.position.z=.09;let z=new et(rr(F+.07,te+.07,.19,.06,.02),h.oro);return O.add(z,D),O.pinta=D.pinta,O.frente=D,O.enc=0,O},ve=(F,te,y,A,O,D,z,pe)=>{F.fillStyle=es,F.fillRect(0,0,te,y);let we=(O+D)/2,Ee=(z+pe)/2,Le=F.createRadialGradient(we,Ee,8,we,Ee,(D-O)*.75);Le.addColorStop(0,"#fff"),Le.addColorStop(.4,A),Le.addColorStop(1,A),F.fillStyle=Le,Xn(F,O,z,D-O,pe-z,38),F.fill()},le=(F,te,y)=>{let A=[""];return te.split(" ").forEach(O=>{let D=A[A.length-1],z=D?D+" "+O:O;F.measureText(z).width>y&&D?A.push(O):A[A.length-1]=z}),A},Ge=(F,te,y,A,O,D)=>{F.fillStyle=O,F.beginPath(),F.arc(te,y,A,0,7),F.fill(),F.strokeStyle=D,F.lineWidth=A*.28,F.lineCap=F.lineJoin="round",F.beginPath(),F.moveTo(te-A*.42,y+A*.04),F.lineTo(te-A*.1,y+A*.36),F.lineTo(te+A*.46,y-A*.32),F.stroke()},W=x(),me=(F,te)=>{let y=i[F]?te*i[F].width/i[F].height:te*.38,A=new et(new an(y,te),g(U[F],{alphaTest:.02,side:xi}));return A.renderOrder=3,A},Me=[0,1,2,3].map(F=>{let te=new Ht,y=m(yn[F].c);return y.scale.set(2.6,3.6,1),y.position.z=-.3,y.material.opacity=.42,te.add(y,me(F,2.5)),W.add(te),te}),ze=["Elige","Escr\xEDbenos","Recibe"].map((F,te)=>{let y=J(1.32,1.5,420,(A,O,D)=>{A.fillStyle=es,A.fillRect(0,0,O,D),A.fillStyle=zi(A,O,D),A.beginPath(),A.arc(O/2,D*.38,112,0,7),A.fill(),wt(A,800,140,"#1A1A1A","center"),A.fillText(te+1,O/2,D*.39),wt(A,800,66,"#1A1A1A","center"),A.fillText(F,O/2,D*.82,O-34)});return y.pinta(),u.add(y),y.visible=!1,y}),fe=yn.map((F,te)=>{let y=x(),A=m(F.c),O=new et(new ci(.62,.66,.12,48),h.oro),D=me(te,2),z=J(1.9,.36,620,(pe,we,Ee)=>{wt(pe,700,66,es,"center"),pe.fillText(F.n,we/2,Ee/2,we-10)},.05);return z.pinta(),z.position.set(0,-.3,.4),A.scale.set(2.6,3.2,1),A.position.set(0,1,-.3),y.add(A,O,D,z),{g:y,l:A,m:D,b:O,n:z,enc:0}}),Ve=4,yt=1.5,st=ca.map((F,te)=>ee(Ve,yt,880,(y,A,O)=>{let D=yn[P.sabor],z=r[P.sabor],pe=i[P.sabor];ve(y,A,O,D.c,22,380,22,O-22),te===0&&pe&&[-1,0,1].forEach(Ee=>{y.save(),y.translate(201+Ee*82,O/2+Math.abs(Ee)*8),y.rotate(Ee*.1),sr(y,pe,-60,-128,120,256),y.restore()}),te===1&&z&&sr(y,z,34,30,334,O-60),te===2&&z&&[[96,176],[212,176],[96,92],[212,92]].forEach(([Ee,Le])=>sr(y,z,Ee-60,Le-20,206,150)),wt(y,800,te===2?54:64,"#1A1A1A");let we=le(y,F.n,440);we.forEach((Ee,Le)=>y.fillText(Ee,414,O*.42+(Le-(we.length-1)/2)*58)),wt(y,600,37,"#5a4a22"),y.fillText(F.d,414,O*(we.length>1?.78:.68),446)})),ge=()=>{let F=new Ht,te=[-1,0,1].map(A=>{let O=me(0,1.35);return O.position.set(A*.5,.7,A===0?.1:0),O.rotation.z=-A*.07,F.add(O),O}),y=[[0,0,0],[-.42,0,.06],[.42,0,.12],[-.42,.5,.18],[.42,.5,.24]].map(([A,O,D],z)=>{let pe=z?1.05:1.9,we=new et(new an(pe,pe*.404),g(L[0],{alphaTest:.02}));return we.position.set(A,pe*.202+O,D),we.renderOrder=3,F.add(we),we});return F.viste=()=>{let{sabor:A,cantidad:O}=P;te.forEach(D=>{D.visible=O===0,D.material.map=U[A]}),y.forEach((D,z)=>{D.visible=O===1?z===0:O===2&&z>0,D.material.map=L[A]})},F},Q=x(),q=ge(),ae=wi([...Gl.carrito({...h,crema:h.goma}).filter((F,te,y)=>te!==y.length-6&&te!==y.length-5),...[-.13,.13].flatMap(F=>[[h.oro,Bs([[-.21,.28,F],[-.16,.17,F],[.3,.17,F]],.018)],...[-.14,.24].map(te=>[h.oro,Bs([[te,.18,F],[te,.09,F]],.014)])])]),ie=m();ae.scale.setScalar(4.1),ie.scale.set(6,5,1),ie.position.set(0,1.5,-1),ie.material.opacity=.4,q.scale.setScalar(1.12),Q.add(ie,q,ae);let Ie=J(2.9,.66,760,(F,te,y)=>{Xn(F,3,3,te-6,y-6,y/2-3),F.fillStyle=zi(F,te,y),F.fill(),Ge(F,88,y/2,40,"#1A1A1A",kn),wt(F,800,58,"#1A1A1A"),F.fillText(ca[P.cantidad].n,156,y/2+3,te-190)},.33);u.add(Ie),Ie.visible=!1;let Se=x(),We=J(4.8,1.5,1e3,(F,te,y)=>{F.fillStyle="#0F5C50",F.fillRect(0,0,te,y),F.fillStyle="#0A0A0A",Xn(F,70,150,118,118,28),F.fill(),F.strokeStyle=oa,F.lineWidth=4,F.stroke(),ds(F,129,209,.2,kn),wt(F,800,56,"#fff"),F.fillText("FYP CORP",216,188),wt(F,500,38,"#BFE3DA"),F.fillText("en l\xEDnea",216,242)},.001);We.pinta(),We.position.z=.5;let Ye=new et(new an(6,12),new Sn({color:"#17140d",toneMapped:!1,transparent:!0}));Ye.position.z=-.6,Se.add(Ye,We);let tt=F=>{let te=J(3.7,1.7,860,(y,A,O,D)=>{wt(y,600,50,"#1A1A1A");let z=le(y,D,A-90),pe=Math.max(...z.map(Le=>y.measureText(Le).width))+76,we=z.length*62+44,Ee=F?A-pe-4:4;te.alto=we/A*3.7,Xn(y,Ee,4,pe,we,34),y.fillStyle=F?"#DCF5C8":es,y.fill(),y.fillStyle="#1A1A1A",z.forEach((Le,Ae)=>y.fillText(Le,Ee+38,58+Ae*62))},.001);return Se.add(te),te},pt=[tt(!0),tt(!1),tt(!0),tt(!1)],_t=new Ht;[0,1,2].forEach(F=>{let te=new et(new _i(.085,16,12),h.oro);te.position.x=F*.28,_t.add(te)}),Se.add(_t);let V=4.1,Lt=2.5,Mt=[[.14,.7],[.3,.3],[.52,.82],[.66,.24],[.86,.42]],Et=new Es(Mt.map(([F,te])=>new k((F-.5)*V,(.5-te)*Lt,.16))),Te=ee(V,Lt,900,(F,te,y)=>{F.fillStyle="#F3EAD2",F.fillRect(0,0,te,y),F.strokeStyle="#fff",F.lineWidth=20,[[0,.2,1,.12],[0,.62,1,.5],[0,.95,1,.86],[.22,0,.16,1],[.46,0,.42,1],[.74,0,.78,1]].forEach(([we,Ee,Le,Ae])=>{F.beginPath(),F.moveTo(we*te,Ee*y),F.lineTo(Le*te,Ae*y),F.stroke()}),F.strokeStyle="#B48A28",F.lineWidth=13,F.lineCap="round",F.setLineDash([2,26]),F.beginPath(),Et.getPoints(80).forEach((we,Ee)=>F[Ee?"lineTo":"moveTo"]((we.x/V+.5)*te,(.5-we.y/Lt)*y)),F.stroke(),F.setLineDash([]);let[A,O]=[.14*te,.7*y],[D,z]=[.86*te,.42*y];F.fillStyle="#0A0A0A",Xn(F,A-62,O-58,124,116,28),F.fill(),ds(F,A,O,.22,kn),F.fillStyle="#1A1A1A",F.beginPath(),F.arc(D,z-72,58,0,7),F.fill(),F.beginPath(),F.moveTo(D-48,z-42),F.lineTo(D+48,z-42),F.lineTo(D,z+14),F.fill(),F.fillStyle=kn,F.beginPath(),F.arc(D,z-72,24,0,7),F.fill();let pe=P.destino===Oh?"Tu agencia":"Tu casa";wt(F,800,44,"#1A1A1A","center"),F.fillText("FYP CORP",A+26,O+98),F.fillText(pe,D-14,z+62)}),Xt=new et(new _i(.13,24,16),h.oro);Te.add(Xt);let ct=ua.map((F,te)=>{let y=ee(3.7,.8,860,(A,O,D)=>{A.fillStyle=zi(A,O,D),A.fillRect(0,0,O,D),A.fillStyle="#1A1A1A",A.beginPath(),A.arc(92,D*.43,38,0,7),A.fill(),A.beginPath(),A.moveTo(60,D*.56),A.lineTo(124,D*.56),A.lineTo(92,D*.84),A.fill(),A.fillStyle=kn,A.beginPath(),A.arc(92,D*.43,15,0,7),A.fill(),wt(A,800,60,"#1A1A1A"),A.fillText(F.n,166,D/2+3),wt(A,700,38,"#3b2d08","right"),A.fillText(F.d,O-40,D/2+4)});return y.pinta(),y}),je=1.94,N=2.05,w=(F,te,y)=>{F.fillStyle="#1A1A1A",F.beginPath(),F.moveTo(te-100,y-30),F.lineTo(te,y-92),F.lineTo(te+100,y-30),F.fill(),[-72,-24,24,72].forEach(A=>F.fillRect(te+A-11,y-16,22,78)),F.fillRect(te-100,y+72,200,20)},K=(F,te,y)=>{F.fillStyle="#1A1A1A",Xn(F,te-118,y-66,236,132,20),F.fill(),F.strokeStyle=kn,F.lineWidth=7,Xn(F,te-100,y-48,200,96,10),F.stroke(),F.beginPath(),F.arc(te,y,28,0,7),F.stroke()},be=["#D9B8E6","#A9E3EC","#F0D58A","#BFE0A8"],he=Vl.map((F,te)=>ee(je,N,560,(A,O,D,z)=>{ve(A,O,D,z?"#cfc8b6":be[te],24,O-24,24,D*.66);let pe=a[te];z?(wt(A,800,54,"#4a4231","center"),A.fillText("Solo en",O/2,D*.3),A.fillText("El Tambo",O/2,D*.41)):pe?(A.save(),Xn(A,O/2-98,D*.35-98,196,196,44),A.clip(),A.drawImage(pe,O/2-98,D*.35-98,196,196),A.restore()):(te===2?w:K)(A,O/2,D*.35),wt(A,800,62,"#1A1A1A","center"),A.fillText(F.n,O/2,D*.765,O-40),wt(A,600,38,"#5a4a22","center"),A.fillText(z?"No disponible":F.d,O/2,D*.89,O-40),z&&(A.fillStyle="rgba(10,10,10,.42)",A.fillRect(0,0,O,D))})),De=[0,1,2].map(F=>{let te=J(4,.74,960,(y,A,O,D)=>{Xn(y,3,3,A-6,O-6,O/2-3),y.fillStyle=zi(y,A,O),y.fill(),F===2?Ge(y,92,O/2,48,"#1A1A1A",kn):(y.fillStyle="#1A1A1A",y.beginPath(),y.arc(92,O/2,48,0,7),y.fill(),wt(y,800,58,kn,"center"),y.fillText(F+1,92,O/2+3)),wt(y,800,58,"#1A1A1A"),y.fillText(D,170,O/2+3,A-215)},.37);return u.add(te),te.visible=!1,te}),Ue=()=>[["Sabor",yn[P.sabor].n],["Cantidad",ca[P.cantidad].n],["Destino",ua[P.destino].n],["Pago",Vl[P.pago].n]],ce=F=>(te,y,A)=>{te.fillStyle=es,te.fillRect(0,0,y,A),ds(te,130,128,.27,"#9C7A23"),wt(te,800,66,"#1A1A1A"),te.fillText("FYP CORP",214,106),wt(te,600,40,"#6d5a26"),te.fillText(F,214,166,y-260),Ue().forEach(([O,D],z)=>{let pe=292+z*128;te.strokeStyle="rgba(156,122,35,.45)",te.lineWidth=3,te.setLineDash([12,10]),te.beginPath(),te.moveTo(56,pe-62),te.lineTo(y-56,pe-62),te.stroke(),te.setLineDash([]),wt(te,600,42,"#6d5a26"),te.fillText(O,60,pe),wt(te,800,50,"#1A1A1A","right"),te.fillText(D,y-60,pe,y-330)})},Y=x(),Pe=J(3.3,3.3,800,ce("Boleta o factura electr\xF3nica"),.02),Je=wi([[h.oro,gt(4,.5,.7,0,0,.1,.16)],[h.oscuro,gt(3.5,.08,.5,0,.24,.12,.03)]]),B=Pe.geometry.attributes.position.array.slice();Y.add(Pe,Je);let re=ee(3.7,3.4,850,ce("As\xED queda tu pedido")),_e=me(0,2.1),Ce=m();u.add(_e,Ce),_e.renderOrder=6,_e.material.depthTest=!1;let Ne=f("#C2925A",.05,.75),Fe=x(),ot=ge(),xe=2.5,lt=1.5,Be=1.7;Fe.add(wi([[Ne,gt(xe,lt,.06,0,lt/2,Be/2,.02)],[Ne,gt(xe,lt,.06,0,lt/2,-Be/2,.02)],[Ne,gt(.06,lt,Be,-xe/2,lt/2,0,.02)],[Ne,gt(.06,lt,Be,xe/2,lt/2,0,.02)],[Ne,gt(xe,.06,Be,0,.03,0,.02)]]),ot);let ke=[1,-1].map(F=>{let te=new Ht;return te.position.set(0,lt,F*Be/2),te.add(new et(gt(xe,.05,Be/2,0,0,-F*Be/4,.02),Ne)),Fe.add(te),te}),at=new et(gt(xe+.03,.03,.26,0,lt+.04,0,.01),h.oro);Fe.add(at);let At=J(1.5,1,480,(F,te,y)=>{F.fillStyle="#0d0a05",F.fillRect(0,0,te,y),ds(F,te/2,118,.36,kn),wt(F,800,66,kn,"center"),F.fillText("FYP CORP",te/2,262)},.08);At.pinta(),At.position.set(0,lt/2,Be/2+.045),Fe.add(At);let{viaje:Jt,rotularCamion:ln,avanzarViaje:fs}=Nh(c,i),qn=x();qn.add(wi([[h.oscuro,gt(4.1,3.6,.4,0,1.8,-.3,.05)],[h.oro,gt(4.4,.14,.8,0,3.66,-.2,.04)],[h.oro,gt(1.62,2.52,.12,-.85,1.26,-.06,.04)],[h.oro,gt(1.5,1.34,.1,1,1.75,-.07,.04)],[h.oro,gt(4.8,.12,2.2,0,-.06,.5,.03)]]));let Ai=new et(new an(1.34,1.18),new Sn({color:"#FFDf9a",toneMapped:!1}));Ai.position.set(1,1.75,0),qn.add(Ai,new et(gt(.05,1.18,.04,1,1.75,.02,.01),h.oro),new et(gt(1.34,.05,.04,1,1.75,.02,.01),h.oro));let mi=new et(new an(1.42,2.34),Ai.material);mi.position.set(-.85,1.2,.01);let Hn=wi([[h.crema,gt(1.42,2.34,.08,.71,1.17,.04,.03)],[h.oro,gt(.09,.34,.12,1.24,1.17,.1,.03)]]);Hn.position.set(-1.56,.03,.02),qn.add(mi,Hn);let ri=J(2.7,.6,760,(F,te,y,A)=>{F.fillStyle="#0d0a05",F.fillRect(0,0,te,y),wt(F,800,84,zi(F,te,y),"center"),F.fillText(A,te/2,y/2+4,te-50)},.08);ri.position.set(0,3.1,.02),qn.add(ri);let se=m();se.scale.set(7,6,1),se.position.set(0,1.8,-.9),se.material.opacity=.45,qn.add(se);function Ze(F){let{sabor:te,cantidad:y,destino:A}=P;A!==bp&&P.pago===So&&(P.pago=0);let O=P.pago,D=O===So,z=A===Oh;F!=="destino"&&F!=="pago"&&st.forEach(pe=>pe.pinta()),he.forEach((pe,we)=>pe.pinta(we===So&&A!==bp)),j.children[So].disabled=A!==bp,q.viste(),ot.viste(),Ie.pinta(),ln(te),Pe.pinta(),re.pinta(),_e.material.map=U[te],Ce.material.color.set(yn[te].c),pt[0].pinta(`Hola FYP CORP, quiero ${ca[y].chat} de ${yn[te].n}`),pt[1].pinta("\xA1Hola! \xBFA d\xF3nde lo enviamos?"),pt[2].pinta(ua[A].chat),pt[3].pinta(ua[A].r),(D?["Recibes tu pedido","Pagas en tu puerta","Efectivo, Yape o Plin"]:["Pagas","Env\xEDas la captura","Confirmamos tu pedido"]).forEach((pe,we)=>De[we].pinta(pe)),Te.pinta(),ri.pinta(z?"TU AGENCIA":"TU CASA"),d('[data-l="f1"]').textContent=D?"Pagas al recibir":"Pago seguro",d('[data-l="i2"]').textContent=z?"hacia tu agencia":"hasta tu puerta",d('[data-l="j1"]').textContent=z?"Listo para recoger":"\xA1Pedido entregado!"}let oe=(F,te,y,A=.6,O="back.out(1.5)")=>I.to(F,{[te]:1,duration:A,ease:O},y);_({fondo:1},.1,1.2),_({a:1},.1,1.5,"expo.out"),S("a1",.4,5.75),S("a2",1,5.8),_({nums:1},3.1,1.5,"none"),_({as:1},5.6,.55,"power3.in"),C(6.1,.7),_({b:1},6.05,1.2,"expo.out"),S("b0",6.2,9.4),S("b1",6.35,9.45),_({bs:1},9.1,.8,"power3.inOut"),C(9.95,.6),_({c:1},9.9,1.2,"expo.out"),S("c0",10.05,14.7),S("c1",10.2,14.75),_({cs:1},14.5,.8,"power3.inOut"),_({d:1},15,.9,"expo.out"),_({cae:1},15.5,.75,"bounce.out"),S("d1",15.3,17.4),_({ds:1},17.2,.55,"power3.in"),C(17.78,.5),_({chat:1},17.75,.7,"expo.out"),oe(l.m,0,18.3,.45),oe(l.m,1,19.9,.45),_({op:1},20.15,.8,"expo.out"),_({op:2},21.55,.35,"power3.in"),oe(l.m,2,21.8,.45),oe(l.m,3,23.15,.45),_({mapa:1},23.5,.7,"back.out(1.3)"),_({chs:1},25.6,.45,"power3.in"),C(26,.5),_({e:1},25.95,1.1,"expo.out"),S("e0",26.05,28.85),S("e1",26.2,28.9),_({es:1},28.65,.8,"power3.inOut"),S("f1",29.3,33.1),[29.8,30.9,32].forEach((F,te)=>oe(l.pil,te,F)),_({fs:1},33.05,.45,"power3.in"),_({g:1},33.4,.9,"expo.out"),S("g1",33.6,37.2),S("g2",35.1,37.15),_({papel:1},34.1,1.7,"steps(14)"),_({gs:1},37.05,.45,"power3.in"),C(37.52,.5),_({h:1},37.5,.8,"expo.out"),S("h0",37.6,39.7),S("h1",37.75,39.75),_({mete:1},37.95,.7,"power2.in"),_({tapa:1},38.7,.55,"power2.inOut"),_({hs:1},39.6,.45,"power3.in"),_({i:1},39.95,1,"expo.out"),_({km:1},39.95,2.5,"none"),S("i1",40,42),S("i2",40.6,42.05),_({is:1},41.95,.45,"power3.in"),C(42.35,.7),_({j:1},42.3,.9,"expo.out"),_({llega:1},42.55,.7,"bounce.out"),_({abre:1},43,.9,"power2.inOut"),S("j1",42.6,45),_({js:1},44.85,.5,"power3.in"),_({k:1},45.2,1.1,"expo.out"),S("k1",45.4),S("k2",46.9),I.to({},{duration:.01},M1);let ht=new k,qe=F=>F.getWorldPosition(new k),Xe=!1;function nt(F){let{X:te,vivo:y,mx:A}=b,O=c.encima(),D=te/2.3;W.visible=l.a>.001&&l.as<.999,W.visible&&(W.position.set(0,M(.45),0),W.scale.setScalar(D*si(.6,1,l.a)*(1+l.as*1.2)),Me.forEach((Z,ue)=>{let ne=y*.55+(1-l.a)*5+ue*Math.PI/2,Oe=Math.cos(ne);Z.position.set(Math.sin(ne)*1.25,Math.sin(y*1.3+ue)*.06,Oe*1.3),Z.children[1].material.color.setScalar(.55+.45*y1(Oe,-1,.6)),Z.children[1].renderOrder=3+Math.round(Oe*2),Z.rotation.z=Math.sin(y+ue)*.04})),ze.forEach((Z,ue)=>{let ne=T(l.nums*2.2-ue*.6);Z.visible=ne>.001&&l.as<.999,Z.visible&&(Z.scale.setScalar(D*si(.3,1,ne)),Z.position.set((ue-1)*1.42*D,M(.76)-(1-ne)*2+Math.sin(y*1.6+ue)*.03-l.as*5,0),Z.rotation.y=(1-ne)*2.4+Math.sin(y+ue)*.08,Z.material.opacity=Mo(ne*2,0,1))}),fe.forEach((Z,ue)=>{let ne=T(l.b*1.5-ue*.14),Oe=l.bs,Ke=F>la.sabor.t&&P.sabor===ue,rt=(ue%2?.53:-.53)*te,mt=M(ue<2?.5:.82);Z.g.visible=l.b>.001&&Oe<.999,Z.g.visible&&(Z.enc=si(Z.enc,O==="s"+ue?1:0,.18),Z.g.scale.setScalar(D*(Ke?1+Oe*.35:1)),Z.g.position.set(Ke?si(rt,0,Oe):rt*(1+Oe*2),Ke?si(mt,M(.62),Oe):mt-(1-ne)*7-Oe*2,Ke?Oe*2.5:Z.enc*.4),Z.m.position.y=1.1+Math.sin(y*2+ue*1.2)*.05+Z.enc*.12,Z.m.rotation.set(0,Ke?Oe*Math.PI*2:(1-ne)*2,Math.sin(y*1.5+ue)*.025),Z.l.material.opacity=ne*(.32+Z.enc*.35+Math.max(0,Math.sin(y*2.4-ue*.9))*.2),Z.n.material.opacity=Mo(ne*2-1,0,1)*(1-Oe),H.hidden||E(H.children[ue],ht.set(rt,mt+.75*D,0),2*D,2.75*D))});let z=(Z,ue,ne,Oe,Ke,rt,mt,jt,it,wn,Ot,ki,An=1)=>{let ks=T(mt*1.5-ue*.14);if(Z.visible=mt>.001&&rt<.999,!Z.visible)return;Z.enc=si(Z.enc,O===ne+ue?1:0,.18);let ai=Math.max(0,Math.sin(y*2.2-ue*.9))*.025;jt?(Z.position.set(si(Oe,0,rt),si(Ke,M(.5),rt),rt*2+Math.sin(rt*Math.PI)),Z.rotation.set(0,it*rt*Math.PI*2,0),Z.scale.setScalar(D*An*(1+rt*.2))):(Z.position.set(Oe+(1-ks)*(ue%2?6:-6)+rt*(ue%2?7:-7),Ke+Math.sin(y*1.2+ue*1.6)*.025,Z.enc*.5-rt),Z.rotation.set(0,(1-ks)*1.6+Math.sin(y*.8+ue*2)*.05+A*.1,0),Z.scale.setScalar(D*An*(1+ai+Z.enc*.04))),ki.hidden||E(ki.children[ue],ht.set(Oe,Ke,0),wn*D,Ot*D)};if(st.forEach((Z,ue)=>z(Z,ue,"c",0,M(.36+ue*.205),l.cs,l.c,F>la.cantidad.t&&P.cantidad===ue,1,Ve,yt,X)),Q.visible=l.d>.001&&l.ds<.999,Q.visible){Q.position.set((1-l.d)*-7+l.ds*8,M(.76),0),Q.scale.setScalar(D),Q.rotation.y=.28+Math.sin(y*.9)*.05+A*.2;let Z=P.cantidad;q.visible=l.cae>.001,q.position.set(.2,1.35+(1-l.cae)*4.5,0),q.scale.setScalar(Z===1?1.15:1.25)}if(Ie.visible=l.cae>.5&&l.ds<.999,Ie.visible){let Z=T((l.cae-.5)*2);Ie.scale.setScalar(D*si(.5,1,Z)),Ie.position.set(l.ds*8,M(.31),1),Ie.material.opacity=Z}Se.visible=l.chat>.001&&l.chs<.999;let pe=0;if(Se.visible){let Z=1-l.chat,ue=l.chs*9;Se.position.set(0,-ue,0),We.scale.setScalar(D),We.position.set(0,b.U-.75*D+Z*2,.5),Ye.material.opacity=l.chat*.85;let ne=b.U-1.75*D;pt.forEach((Ke,rt)=>{let mt=l.m[rt],jt=(Ke.alto+.2)*D;Ke.visible=mt>.001,Ke.scale.setScalar(D*si(.7,1,mt)),Ke.position.set((rt%2?-1:1)*(te-1.98*D)+(rt%2?-1:1)*(1-mt)*1.2,ne-.85*D,.2+rt*.01),Ke.material.opacity=Mo(mt*1.6,0,1),ne-=jt}),pe=ne;let Oe=F>19&&F<19.9||F>22.6&&F<23.15;if(_t.visible=Oe,Oe){let Ke=b.U-1.75*D-pt.slice(0,F<20?1:3).reduce((rt,mt)=>rt+(mt.alto+.2)*D,0);_t.position.set(-te+.5*D,Ke-.3,.3),_t.children.forEach((rt,mt)=>{rt.position.y=Math.max(0,Math.sin(y*9-mt*.9))*.14})}}if(Te.visible=l.mapa>.001&&l.chs<.999,Te.visible){let Z=l.mapa,ue=M(.875),ne=pe-.1-ue,Oe=Math.min(D,ne/Lt);Te.scale.setScalar(Oe*si(.6,1,Z)),Te.position.set(0,Math.max(M(.7),ue+Lt*Oe/2)-(1-Z)*4-l.chs*9,.4),Te.rotation.set(0,(1-Z)*.9+A*.15,0),Xt.position.copy(Et.getPoint(y1(F,23.9,25.5)))}let we=Mo(l.op,0,1),Ee=Mo(l.op-1,0,1);if(ct.forEach((Z,ue)=>{z(Z,ue,"d",0,M(.53+ue*.125),Ee,we,!1,0,3.7,.8,G)}),he.forEach((Z,ue)=>{let ne=F>la.pago.t&&P.pago===ue,Oe=(ue%2?.5:-.5)*2.16*D,Ke=M(ue<2?.41:.71);z(Z,ue,"p",Oe,Ke,l.es,l.e,ne,1,je,N,j),ne&&l.fs<.999&&(Z.visible=!0,Z.position.set(si(Oe,0,l.es)+l.fs*8,si(Ke,M(.39),l.es),Math.sin(l.es*Math.PI)*3),Z.rotation.y=l.es*Math.PI*2+(l.es>.99?Math.sin(y*1.2)*.12:0),Z.scale.setScalar(D*si(1,1.12,l.es)))}),De.forEach((Z,ue)=>{let ne=l.pil[ue];Z.visible=ne>.001&&l.fs<.999,Z.visible&&(Z.scale.setScalar(D*si(.4,1,ne)),Z.position.set(-l.fs*8,M(.605+ue*.1)-(1-ne)*1.4,1),Z.material.opacity=Mo(ne*1.5,0,1))}),Y.visible=l.g>.001&&l.gs<.999,Y.visible){let Z=Math.max(l.papel,.001),ue=Pe.geometry.attributes.position;for(let ne=0;ne<ue.count;ne++)ue.setXYZ(ne,B[ne*3],(B[ne*3+1]+1.65)*Z,0);ue.needsUpdate=!0,Pe.tex.repeat.y=Z,Pe.tex.offset.y=1-Z,Pe.position.set(0,.22,.12),Pe.visible=l.papel>.01,Y.position.set(l.gs*-8,M(.8)-(1-l.g)*5+(l.papel>0&&l.papel<1?Math.sin(y*60)*.012:0),0),Y.scale.setScalar(D*1.12),Y.rotation.set(-.04,Math.sin(y*.8)*.06+A*.15,0)}let Le=l.h>.001&&l.hs<.999,Ae=l.j>.001&&l.js<.999;if(Fe.visible=Le||Ae&&l.llega>.001,Fe.visible){let Z=Le?l.tapa:1;ke.forEach((ue,ne)=>{ue.rotation.x=(ne?1:-1)*-(1-Z)*2.1}),at.visible=Z>.98,ot.visible=Le&&Z<.9,ot.position.set(0,.15+(1-l.mete)*3.4,0),ot.scale.setScalar(P.cantidad===1?.95:.85),Le?(Fe.scale.setScalar(D*1.25),Fe.position.set(l.hs*8,M(.78)-(1-l.h)*5,0),Fe.rotation.set(.32,-.35+Math.sin(y*.9)*.06+A*.2+Z*.2,0)):(Fe.scale.setScalar(D*.62),Fe.position.set((.95+l.js*-9)*D,M(.8)+(1-l.llega)*4,1.6),Fe.rotation.set(.12,-.3,0))}if(Jt.visible=l.i>.001&&l.is<.999,Jt.visible&&(Jt.scale.setScalar(D*.94),Jt.position.set(0,M(.72),0),Jt.rotation.set(.13,-.3+A*.12,0),fs(y,l.km*17,l.i,l.is,0,1)),qn.visible=Ae,Ae&&(Hn.rotation.y=-l.abre*1.25,qn.scale.setScalar(D*.98*si(1.4,1,l.j)),qn.position.set(-l.js*9,M(.8),0),qn.rotation.set(.05,.22+(1-l.j)*.5+Math.sin(y*.7)*.03+A*.15,0)),F>42.95&&F<44&&!Xe?(Xe=!0,R(.6,M(.68),2.2,yn[P.sabor].p,26,1.1)):(F<42||F>45)&&(Xe=!1),re.visible=_e.visible=Ce.visible=l.k>.001,re.visible){let Z=l.k;re.scale.setScalar(D*.98),re.position.set(0,M(.5)-(1-Z)*8,0),re.rotation.set(0,(1-Z)*-1.4+Math.sin(y*.8)*.05+A*.2,0),_e.scale.setScalar(D*.62),_e.position.set(1.42*D,M(.5)+1.4*D-(1-Z)*8+Math.sin(y*1.7)*.05,1),_e.rotation.z=-.14+Math.sin(y*1.3)*.04,Ce.position.set(0,M(.485),-1),Ce.scale.set(7,7,1),Ce.material.opacity=Z*.5}}let dt=[[.5,0],[3,1],[6.3,2],[7.25,3],[9.1,4],[10.2,5],[15.6,6],[18.1,7],[21.75,()=>P.destino===Oh?10:8],[23.1,()=>P.destino===Oh?11:9],[26.1,12],[26.95,13],[28.85,()=>P.pago===So?16:14],[30.2,()=>P.pago===So?17:15],[33.75,18],[35.1,19],[37.65,20],[38.55,21],[42.6,22],[45.4,23]].sort((F,te)=>F[0]-te[0]),Ft=F=>{let te=dt.findLastIndex(([z])=>F>=z);if(te<0)return"";let y=dt[te][1],A=typeof y=="function"?y():y,O=S1[A][1],D=F-dt[te][0];return D>O+.25?"":h3[A].findLast(([z])=>D>=z*O)[1]},Kt=(F,te)=>y=>{let{x:A,y:O}=qe(F[y]);return{x:A,y:O,colores:te||[oa,kn,es]}},Pn=await Fh(s,e,c,{duracion:M1,voz:"comprar-voz",frases:S1,guion:dt,eleccion:P,vestir:Ze,dibujar:nt,subtitulo:Ft,preguntas:{sabor:{...la.sabor,g:H,auto:F=>(F>>2)%4,brota:F=>{let{x:te,y}=qe(fe[F].g);return{x:te,y:y+1,colores:yn[F].p}}},cantidad:{...la.cantidad,g:X,auto:F=>((F>>2)+1)%3,brota:Kt(st)},destino:{...la.destino,g:G,auto:F=>(F>>2)%3,brota:Kt(ct)},pago:{...la.pago,g:j,auto:F=>(F>>2)%3,brota:Kt(he)}}});return Pn}return D1(d3);})();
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
