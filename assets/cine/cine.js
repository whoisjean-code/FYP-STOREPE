var FypCine=(()=>{var Wh=Object.defineProperty;var O1=Object.getOwnPropertyDescriptor;var B1=Object.getOwnPropertyNames;var z1=Object.prototype.hasOwnProperty;var k1=(s,e)=>{for(var t in e)Wh(s,t,{get:e[t],enumerable:!0})},H1=(s,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of B1(e))!z1.call(s,i)&&i!==t&&Wh(s,i,{get:()=>e[i],enumerable:!(n=O1(e,i))||n.enumerable});return s};var G1=s=>H1(Wh({},"__esModule",{value:!0}),s);var M3={};k1(M3,{CANTIDADES:()=>da,DESTINOS:()=>fa,DURACION:()=>la,PAGOS:()=>$l,PASOS_COMPRA:()=>I1,SABORES:()=>Sn,montar:()=>b1,montarCompra:()=>L1,montarRed:()=>A1});var wm=0,Cd=1,Am=2;var gl=1,Rm=2,ja=3,Mr=0,di=1,yi=2,Wr=0,Qa=1,Ji=2,Pd=3,Id=4,Cm=5;var Xr=100,Pm=101,Im=102,Lm=103,Dm=104,Nm=200,Fm=201,Um=202,Om=203,Ld=204,Dd=205,Bm=206,zm=207,km=208,Hm=209,Gm=210,Vm=211,Wm=212,Xm=213,qm=214,Dc=0,Nc=1,Fc=2,Na=3,Uc=4,Oc=5,Bc=6,zc=7,Nd=0,Ym=1,$m=2,Cs=0,Fd=1,Ud=2,Od=3,qr=4,Bd=5,zd=6,kd=7;var Hd=300,js=301,Sr=302,_l=303,xl=304,kc=1e3,xs=1001,Hc=1002,_n=1003,gu=1004;var Gd=1005;var Kn=1006,Zm=1007;var Yr=1008;var Mi=1009,Vd=1010,Wd=1011,eo=1012,_u=1013,cs=1014,fi=1015,us=1016,xu=1017,vu=1018,$r=1020,Xd=35902,qd=35899,Yd=1021,$d=1022,hs=1023,ys=1026,Ps=1027,yu=1028,Mu=1029,br=1030,Su=1031;var bu=1033,vl=33776,yl=33777,Ml=33778,Sl=33779,Eu=35840,Tu=35841,wu=35842,Au=35843,Ru=36196,Cu=37492,Pu=37496,Iu=37488,Lu=37489,bl=37490,Du=37491,Nu=37808,Fu=37809,Uu=37810,Ou=37811,Bu=37812,zu=37813,ku=37814,Hu=37815,Gu=37816,Vu=37817,Wu=37818,Xu=37819,qu=37820,Yu=37821,$u=36492,Zu=36494,Ju=36495,Ku=36283,ju=36284,El=36285,Qu=36286;var Vo=2300,Gc=2301,Ic=2302,xd=2303,vd=2400,yd=2401,Md=2402;var Jm=3200;var eh=0,Km=1,Qs="",un="srgb",Wo="srgb-linear",Xo="linear",$t="srgb";var Lc=7680;var jm=519,Qm=512,e0=513,t0=514,Zd=515,n0=516,i0=517,Jd=518,Kd=519,jd=35044;var Qd="300 es",Xi=2e3,Fa=2001;function V1(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var W1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(W1.Float16Array=Float16Array);function X1(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function qo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function s0(){let s=qo("canvas");return s.style.display="block",s}var Op={},Ua=null;function Yo(...s){let e="THREE."+s.shift();Ua?Ua("log",e,...s):console.log(e,...s)}function r0(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function vt(...s){s=r0(s);let e="THREE."+s.shift();if(Ua)Ua("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function yt(...s){s=r0(s);let e="THREE."+s.shift();if(Ua)Ua("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function vs(...s){let e=s.join(" ");e in Op||(Op[e]=!0,vt(...s))}function a0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var o0={[Dc]:Dc,[Fc]:Bc,[Uc]:Uc,[Na]:Oc,[Nc]:Nc,[Bc]:Fc,[zc]:zc,[Oc]:Na},Ms=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bp=1234567,zo=Math.PI/180,Oa=180/Math.PI;function er(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ei[s&255]+ei[s>>8&255]+ei[s>>16&255]+ei[s>>24&255]+"-"+ei[e&255]+ei[e>>8&255]+"-"+ei[e>>16&15|64]+ei[e>>24&255]+"-"+ei[t&63|128]+ei[t>>8&255]+"-"+ei[t>>16&255]+ei[t>>24&255]+ei[n&255]+ei[n>>8&255]+ei[n>>16&255]+ei[n>>24&255]).toLowerCase()}function Ct(s,e,t){return Math.max(e,Math.min(t,s))}function ef(s,e){return(s%e+e)%e}function q1(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Y1(s,e,t){return s!==e?(t-s)/(e-s):0}function ko(s,e,t){return(1-t)*s+t*e}function $1(s,e,t,n){return ko(s,e,1-Math.exp(-t*n))}function Z1(s,e=1){return e-Math.abs(ef(s,e*2)-e)}function J1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function K1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function j1(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Q1(s,e){return s+Math.random()*(e-s)}function e_(s){return s*(.5-Math.random())}function t_(s){s!==void 0&&(Bp=s);let e=Bp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function n_(s){return s*zo}function i_(s){return s*Oa}function s_(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function r_(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Tl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function a_(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),p=r((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":s.set(o*u,l*d,l*h,o*c);break;case"YZY":s.set(l*h,o*u,l*d,o*c);break;case"ZXZ":s.set(l*d,l*h,o*u,o*c);break;case"XZX":s.set(o*u,l*m,l*p,o*c);break;case"YXY":s.set(l*p,o*u,l*m,o*c);break;case"ZYZ":s.set(l*m,l*p,o*u,o*c);break;default:vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function th(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tf(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=th(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function nf(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=th(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var ds={DEG2RAD:zo,RAD2DEG:Oa,generateUUID:er,clamp:Ct,euclideanModulo:ef,mapLinear:q1,inverseLerp:Y1,lerp:ko,damp:$1,pingpong:Z1,smoothstep:J1,smootherstep:K1,randInt:j1,randFloat:Q1,randFloatSpread:e_,seededRandom:t_,degToRad:n_,radToDeg:i_,isPowerOfTwo:s_,ceilPowerOfTwo:r_,floorPowerOfTwo:Tl,setQuaternionFromProperEuler:a_,normalize:nf,denormalize:tf},cf=class cf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cf.prototype.isVector2=!0;var Re=cf,Ss=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=r[a+0],p=r[a+1],m=r[a+2],x=r[a+3];if(d!==x||l!==h||c!==p||u!==m){let f=l*h+c*p+u*m+d*x;f<0&&(h=-h,p=-p,m=-m,x=-x,f=-f);let g=1-o;if(f<.9995){let S=Math.acos(f),y=Math.sin(S);g=Math.sin(g*S)/y,o=Math.sin(o*S)/y,l=l*g+h*o,c=c*g+p*o,u=u*g+m*o,d=d*g+x*o}else{l=l*g+h*o,c=c*g+p*o,u=u*g+m*o,d=d*g+x*o;let S=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=S,c*=S,u*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[a],h=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+u*d+l*p-c*h,e[t+1]=l*m+u*h+c*d-o*p,e[t+2]=c*m+u*p+o*h-l*d,e[t+3]=u*m-o*d-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),d=o(r/2),h=l(n/2),p=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*p*m,this._y=c*p*d-h*u*m,this._z=c*u*m+h*p*d,this._w=c*u*d-h*p*m;break;case"YXZ":this._x=h*u*d+c*p*m,this._y=c*p*d-h*u*m,this._z=c*u*m-h*p*d,this._w=c*u*d+h*p*m;break;case"ZXY":this._x=h*u*d-c*p*m,this._y=c*p*d+h*u*m,this._z=c*u*m+h*p*d,this._w=c*u*d-h*p*m;break;case"ZYX":this._x=h*u*d-c*p*m,this._y=c*p*d+h*u*m,this._z=c*u*m-h*p*d,this._w=c*u*d+h*p*m;break;case"YZX":this._x=h*u*d+c*p*m,this._y=c*p*d+h*u*m,this._z=c*u*m-h*p*d,this._w=c*u*d-h*p*m;break;case"XZY":this._x=h*u*d-c*p*m,this._y=c*p*d-h*u*m,this._z=c*u*m+h*p*d,this._w=c*u*d+h*p*m;break;default:vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},uf=class uf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=i+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xh.copy(this).projectOnVector(e),this.sub(Xh)}reflect(e){return this.sub(Xh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};uf.prototype.isVector3=!0;var H=uf,Xh=new H,zp=new Ss,hf=class hf{constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],p=n[5],m=n[8],x=i[0],f=i[3],g=i[6],S=i[1],y=i[4],M=i[7],E=i[2],T=i[5],_=i[8];return r[0]=a*x+o*S+l*E,r[3]=a*f+o*y+l*T,r[6]=a*g+o*M+l*_,r[1]=c*x+u*S+d*E,r[4]=c*f+u*y+d*T,r[7]=c*g+u*M+d*_,r[2]=h*x+p*S+m*E,r[5]=h*f+p*y+m*T,r[8]=h*g+p*M+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,p=c*r-a*l,m=t*d+n*h+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(i*c-u*n)*x,e[2]=(o*n-i*a)*x,e[3]=h*x,e[4]=(u*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qh.makeScale(e,t)),this}rotate(e){return vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qh.makeRotation(-e)),this}translate(e,t){return vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};hf.prototype.isMatrix3=!0;var bt=hf,qh=new bt,kp=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hp=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function o_(){let s={enabled:!0,workingColorSpace:Wo,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===$t&&(i.r=$s(i.r),i.g=$s(i.g),i.b=$s(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$t&&(i.r=Da(i.r),i.g=Da(i.g),i.b=Da(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qs?Xo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Wo]:{primaries:e,whitePoint:n,transfer:Xo,toXYZ:kp,fromXYZ:Hp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:n,transfer:$t,toXYZ:kp,fromXYZ:Hp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),s}var Ot=o_();function $s(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Da(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ma,Vc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ma===void 0&&(ma=qo("canvas")),ma.width=e.width,ma.height=e.height;let i=ma.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ma}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=$s(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($s(t[n]/255)*255):t[n]=$s(t[n]);return{data:t,width:e.width,height:e.height}}else return vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},l_=0,Ba=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:l_++}),this.uuid=er(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Yh(i[a].image)):r.push(Yh(i[a]))}else r=Yh(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Yh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Vc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(vt("Texture: Unable to serialize Texture."),{})}var c_=0,$h=new H,Fn=class s extends Ms{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=xs,i=xs,r=Kn,a=Yr,o=hs,l=Mi,c=s.DEFAULT_ANISOTROPY,u=Qs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:c_++}),this.uuid=er(),this.name="",this.source=new Ba(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($h).x}get height(){return this.source.getSize($h).y}get depth(){return this.source.getSize($h).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){vt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){vt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kc:e.x=e.x-Math.floor(e.x);break;case xs:e.x=e.x<0?0:1;break;case Hc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kc:e.y=e.y-Math.floor(e.y);break;case xs:e.y=e.y<0?0:1;break;case Hc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Hd;Fn.DEFAULT_ANISOTROPY=1;var df=class df{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],m=l[9],x=l[2],f=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(m-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,M=(p+1)/2,E=(g+1)/2,T=(u+h)/4,_=(d+x)/4,b=(m+f)/4;return y>M&&y>E?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=T/n,r=_/n):M>E?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=T/i,r=b/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=_/r,i=b/r),this.set(n,i,r,t),this}let S=Math.sqrt((f-m)*(f-m)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(f-m)/S,this.y=(d-x)/S,this.z=(h-u)/S,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};df.prototype.isVector4=!0;var en=df,Wc=class extends Ms{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Fn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ba(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Li=class extends Wc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$o=class extends Fn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xc=class extends Fn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var mu=class mu{constructor(e,t,n,i,r,a,o,l,c,u,d,h,p,m,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,u,d,h,p,m,x,f)}set(e,t,n,i,r,a,o,l,c,u,d,h,p,m,x,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=p,g[7]=m,g[11]=x,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mu().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ga.setFromMatrixColumn(e,0).length(),r=1/ga.setFromMatrixColumn(e,1).length(),a=1/ga.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,p=a*d,m=o*u,x=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+m*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,p=l*d,m=c*u,x=c*d;t[0]=h+x*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-m,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,p=l*d,m=c*u,x=c*d;t[0]=h-x*o,t[4]=-a*d,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,p=a*d,m=o*u,x=o*d;t[0]=l*u,t[4]=m*c-p,t[8]=h*c+x,t[1]=l*d,t[5]=x*c+h,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,p=a*c,m=o*l,x=o*c;t[0]=l*u,t[4]=x-h*d,t[8]=m*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*d+m,t[10]=h-x*d}else if(e.order==="XZY"){let h=a*l,p=a*c,m=o*l,x=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+x,t[5]=a*u,t[9]=p*d-m,t[2]=m*d-p,t[6]=o*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(u_,e,h_)}lookAt(e,t,n){let i=this.elements;return Pi.subVectors(e,t),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),cr.crossVectors(n,Pi),cr.lengthSq()===0&&(Math.abs(n.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),cr.crossVectors(n,Pi)),cr.normalize(),Jl.crossVectors(Pi,cr),i[0]=cr.x,i[4]=Jl.x,i[8]=Pi.x,i[1]=cr.y,i[5]=Jl.y,i[9]=Pi.y,i[2]=cr.z,i[6]=Jl.z,i[10]=Pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],p=n[13],m=n[2],x=n[6],f=n[10],g=n[14],S=n[3],y=n[7],M=n[11],E=n[15],T=i[0],_=i[4],b=i[8],P=i[12],R=i[1],C=i[5],U=i[9],I=i[13],L=i[2],G=i[6],X=i[10],k=i[14],ee=i[3],K=i[7],te=i[11],Me=i[15];return r[0]=a*T+o*R+l*L+c*ee,r[4]=a*_+o*C+l*G+c*K,r[8]=a*b+o*U+l*X+c*te,r[12]=a*P+o*I+l*k+c*Me,r[1]=u*T+d*R+h*L+p*ee,r[5]=u*_+d*C+h*G+p*K,r[9]=u*b+d*U+h*X+p*te,r[13]=u*P+d*I+h*k+p*Me,r[2]=m*T+x*R+f*L+g*ee,r[6]=m*_+x*C+f*G+g*K,r[10]=m*b+x*U+f*X+g*te,r[14]=m*P+x*I+f*k+g*Me,r[3]=S*T+y*R+M*L+E*ee,r[7]=S*_+y*C+M*G+E*K,r[11]=S*b+y*U+M*X+E*te,r[15]=S*P+y*I+M*k+E*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],p=e[14],m=e[3],x=e[7],f=e[11],g=e[15],S=l*p-c*h,y=o*p-c*d,M=o*h-l*d,E=a*p-c*u,T=a*h-l*u,_=a*d-o*u;return t*(x*S-f*y+g*M)-n*(m*S-f*E+g*T)+i*(m*y-x*E+g*_)-r*(m*M-x*T+f*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],p=e[11],m=e[12],x=e[13],f=e[14],g=e[15],S=t*o-n*a,y=t*l-i*a,M=t*c-r*a,E=n*l-i*o,T=n*c-r*o,_=i*c-r*l,b=u*x-d*m,P=u*f-h*m,R=u*g-p*m,C=d*f-h*x,U=d*g-p*x,I=h*g-p*f,L=S*I-y*U+M*C+E*R-T*P+_*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/L;return e[0]=(o*I-l*U+c*C)*G,e[1]=(i*U-n*I-r*C)*G,e[2]=(x*_-f*T+g*E)*G,e[3]=(h*T-d*_-p*E)*G,e[4]=(l*R-a*I-c*P)*G,e[5]=(t*I-i*R+r*P)*G,e[6]=(f*M-m*_-g*y)*G,e[7]=(u*_-h*M+p*y)*G,e[8]=(a*U-o*R+c*b)*G,e[9]=(n*R-t*U-r*b)*G,e[10]=(m*T-x*M+g*S)*G,e[11]=(d*M-u*T-p*S)*G,e[12]=(o*P-a*C-l*b)*G,e[13]=(t*C-n*P+i*b)*G,e[14]=(x*y-m*E-f*S)*G,e[15]=(u*E-d*y+h*S)*G,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,p=r*u,m=r*d,x=a*u,f=a*d,g=o*d,S=l*c,y=l*u,M=l*d,E=n.x,T=n.y,_=n.z;return i[0]=(1-(x+g))*E,i[1]=(p+M)*E,i[2]=(m-y)*E,i[3]=0,i[4]=(p-M)*T,i[5]=(1-(h+g))*T,i[6]=(f+S)*T,i[7]=0,i[8]=(m+y)*_,i[9]=(f-S)*_,i[10]=(1-(h+x))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ga.set(i[0],i[1],i[2]).length(),o=ga.set(i[4],i[5],i[6]).length(),l=ga.set(i[8],i[9],i[10]).length();r<0&&(a=-a),is.copy(this);let c=1/a,u=1/o,d=1/l;return is.elements[0]*=c,is.elements[1]*=c,is.elements[2]*=c,is.elements[4]*=u,is.elements[5]*=u,is.elements[6]*=u,is.elements[8]*=d,is.elements[9]*=d,is.elements[10]*=d,t.setFromRotationMatrix(is),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=Xi,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-i),h=(t+e)/(t-e),p=(n+i)/(n-i),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Xi)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Fa)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Xi,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-i),h=-(t+e)/(t-e),p=-(n+i)/(n-i),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Xi)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Fa)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};mu.prototype.isMatrix4=!0;var Vt=mu,ga=new H,is=new Vt,u_=new H(0,0,0),h_=new H(1,1,1),cr=new H,Jl=new H,Pi=new H,Gp=new Vt,Vp=new Ss,Zs=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vp.setFromEuler(this),this.setFromQuaternion(Vp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zs.DEFAULT_ORDER="XYZ";var Zo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},d_=0,Wp=new H,_a=new Ss,Vs=new Vt,Kl=new H,Ro=new H,f_=new H,p_=new Ss,Xp=new H(1,0,0),qp=new H(0,1,0),Yp=new H(0,0,1),$p={type:"added"},m_={type:"removed"},xa={type:"childadded",child:null},Zh={type:"childremoved",child:null},Jh=!0,Kh=!0,Un=class s extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:d_++}),this.uuid=er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new H,t=new Zs,n=new Ss,i=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Vt},normalMatrix:{value:new bt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=Jh,this.matrixWorldAutoUpdate=Kh,this.matrixWorldNeedsUpdate=!1,this.layers=new Zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _a.setFromAxisAngle(e,t),this.quaternion.multiply(_a),this}rotateOnWorldAxis(e,t){return _a.setFromAxisAngle(e,t),this.quaternion.premultiply(_a),this}rotateX(e){return this.rotateOnAxis(Xp,e)}rotateY(e){return this.rotateOnAxis(qp,e)}rotateZ(e){return this.rotateOnAxis(Yp,e)}translateOnAxis(e,t){return Wp.copy(e).applyQuaternion(this.quaternion),this.position.add(Wp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xp,e)}translateY(e){return this.translateOnAxis(qp,e)}translateZ(e){return this.translateOnAxis(Yp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Kl.copy(e):Kl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vs.lookAt(Ro,Kl,this.up):Vs.lookAt(Kl,Ro,this.up),this.quaternion.setFromRotationMatrix(Vs),i&&(Vs.extractRotation(i.matrixWorld),_a.setFromRotationMatrix(Vs),this.quaternion.premultiply(_a.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($p),xa.child=e,this.dispatchEvent(xa),xa.child=null):yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(m_),Zh.child=e,this.dispatchEvent(Zh),Zh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($p),xa.child=e,this.dispatchEvent(xa),xa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,e,f_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,p_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kh=e}};Un.DEFAULT_UP=new H(0,1,0);var Ht=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},g_={type:"move"},za=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let f=t.getJointPose(x,n),g=this._getHandJoint(c,x);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&h>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(g_)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},l0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function jh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ot.workingColorSpace){if(e=ef(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=jh(a,r,e+1/3),this.g=jh(a,r,e),this.b=jh(a,r,e-1/3)}return Ot.colorSpaceToWorking(this,i),this}setStyle(e,t=un){function n(r){r!==void 0&&parseFloat(r)<1&&vt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:vt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);vt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let n=l0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):vt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}copyLinearToSRGB(e){return this.r=Da(e.r),this.g=Da(e.g),this.b=Da(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return Ot.workingToColorSpace(ti.copy(this),e),Math.round(Ct(ti.r*255,0,255))*65536+Math.round(Ct(ti.g*255,0,255))*256+Math.round(Ct(ti.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.workingToColorSpace(ti.copy(this),t);let n=ti.r,i=ti.g,r=ti.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ot.workingColorSpace){return Ot.workingToColorSpace(ti.copy(this),t),e.r=ti.r,e.g=ti.g,e.b=ti.b,e}getStyle(e=un){Ot.workingToColorSpace(ti.copy(this),e);let t=ti.r,n=ti.g,i=ti.b;return e!==un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(Dr),ss.s===0&&(ss.h=Dr.h),Dr.s===0&&(Dr.h=ss.h);let n=ko(ss.h,Dr.h,t),i=ko(ss.s,Dr.s,t),r=ko(ss.l,Dr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ti=new Et;Et.NAMES=l0;var fr=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zs,this.environmentIntensity=1,this.environmentRotation=new Zs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},rs=new H,Ws=new H,Qh=new H,Xs=new H,va=new H,ya=new H,Zp=new H,ed=new H,td=new H,nd=new H,id=new en,sd=new en,rd=new en,ka=class s{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),rs.subVectors(e,t),i.cross(rs);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){rs.subVectors(i,t),Ws.subVectors(n,t),Qh.subVectors(e,t);let a=rs.dot(rs),o=rs.dot(Ws),l=rs.dot(Qh),c=Ws.dot(Ws),u=Ws.dot(Qh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Xs)===null?!1:Xs.x>=0&&Xs.y>=0&&Xs.x+Xs.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Xs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xs.x),l.addScaledVector(a,Xs.y),l.addScaledVector(o,Xs.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return id.setScalar(0),sd.setScalar(0),rd.setScalar(0),id.fromBufferAttribute(e,t),sd.fromBufferAttribute(e,n),rd.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(id,r.x),a.addScaledVector(sd,r.y),a.addScaledVector(rd,r.z),a}static isFrontFacing(e,t,n,i){return rs.subVectors(n,t),Ws.subVectors(e,t),rs.cross(Ws).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rs.subVectors(this.c,this.b),Ws.subVectors(this.a,this.b),rs.cross(Ws).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;va.subVectors(i,n),ya.subVectors(r,n),ed.subVectors(e,n);let l=va.dot(ed),c=ya.dot(ed);if(l<=0&&c<=0)return t.copy(n);td.subVectors(e,i);let u=va.dot(td),d=ya.dot(td);if(u>=0&&d<=u)return t.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(va,a);nd.subVectors(e,r);let p=va.dot(nd),m=ya.dot(nd);if(m>=0&&p<=m)return t.copy(r);let x=p*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(ya,o);let f=u*m-p*d;if(f<=0&&d-u>=0&&p-m>=0)return Zp.subVectors(r,i),o=(d-u)/(d-u+(p-m)),t.copy(i).addScaledVector(Zp,o);let g=1/(f+x+h);return a=x*g,o=h*g,t.copy(n).addScaledVector(va,a).addScaledVector(ya,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bs=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(as.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(as.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=as.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,as):as.fromBufferAttribute(r,a),as.applyMatrix4(e.matrixWorld),this.expandByPoint(as);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jl.copy(n.boundingBox)),jl.applyMatrix4(e.matrixWorld),this.union(jl)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,as),as.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Co),Ql.subVectors(this.max,Co),Ma.subVectors(e.a,Co),Sa.subVectors(e.b,Co),ba.subVectors(e.c,Co),!ad(__,Ma,Sa,ba,Ql)))return!1;ur.subVectors(Sa,Ma),hr.subVectors(ba,Sa),Nr.subVectors(Ma,ba);let t=[0,-ur.z,ur.y,0,-hr.z,hr.y,0,-Nr.z,Nr.y,ur.z,0,-ur.x,hr.z,0,-hr.x,Nr.z,0,-Nr.x,-ur.y,ur.x,0,-hr.y,hr.x,0,-Nr.y,Nr.x,0];return ad(t,Ma,Sa,ba,Ql)?(ec.crossVectors(ur,hr),t=[ec.x,ec.y,ec.z],ad(t,Ma,Sa,ba,Ql)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,as).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(as).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qs=[new H,new H,new H,new H,new H,new H,new H,new H],as=new H,jl=new bs,Ma=new H,Sa=new H,ba=new H,ur=new H,hr=new H,Nr=new H,Co=new H,Ql=new H,ec=new H,Fr=new H,__=[1,0,0,0,1,0,0,0,1];function ad(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Fr.fromArray(s,r);let o=i.x*Math.abs(Fr.x)+i.y*Math.abs(Fr.y)+i.z*Math.abs(Fr.z),l=e.dot(Fr),c=t.dot(Fr),u=n.dot(Fr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Nn=new H,tc=new Re,x_=0,Xn=class extends Ms{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jd,this.updateRanges=[],this.gpuType=fi,this.version=0,this._normalizationScale=e!==void 0?th(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)tc.fromBufferAttribute(this,t),tc.applyMatrix3(e),this.setXY(t,tc.x,tc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix3(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):nf(e,this.array)}};var Ha=class extends Xn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ga=class extends Xn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pt=class extends Xn{constructor(e,t,n){super(new Float32Array(e),t,n)}},v_=new bs,Po=new H,od=new H,Es=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):v_.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Po.subVectors(e,this.center);let t=Po.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Po,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(od.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Po.copy(e.center).add(od)),this.expandByPoint(Po.copy(e.center).sub(od))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},y_=0,Wi=new Vt,ld=new Un,Ea=new H,Ii=new bs,Io=new bs,gs=new H,nc=new H,ic=new H,tn=class s extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(V1(e)?Ga:Ha)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new bt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wi.makeRotationFromQuaternion(e),this.applyMatrix4(Wi),this}rotateX(e){return Wi.makeRotationX(e),this.applyMatrix4(Wi),this}rotateY(e){return Wi.makeRotationY(e),this.applyMatrix4(Wi),this}rotateZ(e){return Wi.makeRotationZ(e),this.applyMatrix4(Wi),this}translate(e,t,n){return Wi.makeTranslation(e,t,n),this.applyMatrix4(Wi),this}scale(e,t,n){return Wi.makeScale(e,t,n),this.applyMatrix4(Wi),this}lookAt(e){return ld.lookAt(e),ld.updateMatrix(),this.applyMatrix4(ld.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ea).negate(),this.translate(Ea.x,Ea.y,Ea.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Ii.setFromBufferAttribute(r),this.morphTargetsRelative?(nc.addVectors(this.boundingBox.min,Ii.min),ic.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(nc),this.boundingBox.expandByPoint(ic)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Ii.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Io.setFromBufferAttribute(o),this.morphTargetsRelative?(nc.addVectors(Ii.min,Io.min),ic.addVectors(Ii.max,Io.max),Ii.expandByPoint(nc),Ii.expandByPoint(ic)):(Ii.expandByPoint(Io.min),Ii.expandByPoint(Io.max))}Ii.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)gs.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(gs));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)gs.fromBufferAttribute(o,c),l&&(Ea.fromBufferAttribute(e,c),gs.add(Ea)),i=Math.max(i,n.distanceToSquared(gs))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new H,l[P]=new H;let u=new H,d=new H,h=new H,p=new Re,m=new Re,x=new Re,f=new H,g=new H;function S(P,R,C){c[P]=c[R]=c[C]=1,u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,C),p.fromBufferAttribute(r,P),m.fromBufferAttribute(r,R),x.fromBufferAttribute(r,C),d.sub(u),h.sub(u),m.sub(p),x.sub(p);let U=1/(m.x*x.y-x.x*m.y);isFinite(U)&&(f.copy(d).multiplyScalar(x.y).addScaledVector(h,-m.y).multiplyScalar(U),g.copy(h).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(U),o[P].add(f),o[R].add(f),o[C].add(f),l[P].add(g),l[R].add(g),l[C].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,R=y.length;P<R;++P){let C=y[P],U=C.start,I=C.count;for(let L=U,G=Math.min(e.count,U+I);L<G;L+=3)S(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let M=new H,E=new H,T=new H,_=new H;function b(P){T.fromBufferAttribute(i,P),_.copy(T);let R=o[P];M.copy(R),M.sub(T.multiplyScalar(T.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),E.crossVectors(_,R);let U=E.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,U)}for(let P=0,R=n.count;P<R;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Xn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let i=new H,r=new H,a=new H,o=new H,l=new H,c=new H,u=new H,d=new H;if(e)for(let h=0,p=e.count;h<p;h+=3){let m=e.getX(h+0),x=e.getX(h+1),f=e.getX(h+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,f),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,f),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gs.fromBufferAttribute(e,t),gs.normalize(),e.setXYZ(t,gs.x,gs.y,gs.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),p=0,m=0;for(let x=0,f=l.length;x<f;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let g=0;g<u;g++)h[m++]=c[p++]}return new Xn(h,u,d)}if(this.index===null)return vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],p=e(h,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jd,this.updateRanges=[],this.version=0,this.uuid=er()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Jp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Jp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Jp(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=er()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var ui=new H,Va=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?th(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ui.fromBufferAttribute(this,t),ui.applyMatrix4(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ui.fromBufferAttribute(this,t),ui.applyNormalMatrix(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ui.fromBufferAttribute(this,t),ui.transformDirection(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Yo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Xn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Yo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):nf(e,this.data.array)}},cd=new H,M_=new H,S_=new bt,xi=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=cd.subVectors(n,t).cross(M_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(cd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||S_.getNormalMatrix(e),i=this.coplanarPoint(cd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},b_=0,ls=class extends Ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b_++}),this.uuid=er(),this.name="",this.type="Material",this.blending=Qa,this.side=Mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ld,this.blendDst=Dd,this.blendEquation=Xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lc,this.stencilZFail=Lc,this.stencilZPass=Lc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){vt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){vt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new xi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qi=class extends ls{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ta,Lo=new H,wa=new H,Aa=new H,Ra=new Re,Do=new Re,c0=new Vt,sc=new H,No=new H,rc=new H,Kp=new Re,ud=new Re,jp=new Re,Yi=class extends Un{constructor(e=new qi){if(super(),this.isSprite=!0,this.type="Sprite",Ta===void 0){Ta=new tn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Jo(t,5);Ta.setIndex([0,1,2,0,2,3]),Ta.setAttribute("position",new Va(n,3,0,!1)),Ta.setAttribute("uv",new Va(n,2,3,!1))}this.geometry=Ta,this.material=e,this.center=new Re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&yt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wa.setFromMatrixScale(this.matrixWorld),c0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Aa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wa.multiplyScalar(-Aa.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;ac(sc.set(-.5,-.5,0),Aa,a,wa,i,r),ac(No.set(.5,-.5,0),Aa,a,wa,i,r),ac(rc.set(.5,.5,0),Aa,a,wa,i,r),Kp.set(0,0),ud.set(1,0),jp.set(1,1);let o=e.ray.intersectTriangle(sc,No,rc,!1,Lo);if(o===null&&(ac(No.set(-.5,.5,0),Aa,a,wa,i,r),ud.set(0,1),o=e.ray.intersectTriangle(sc,rc,No,!1,Lo),o===null))return;let l=e.ray.origin.distanceTo(Lo);l<e.near||l>e.far||t.push({distance:l,point:Lo.clone(),uv:ka.getInterpolation(Lo,sc,No,rc,Kp,ud,jp,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ac(s,e,t,n,i,r){Ra.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Do.x=r*Ra.x-i*Ra.y,Do.y=i*Ra.x+r*Ra.y):Do.copy(Ra),s.copy(e),s.x+=Do.x,s.y+=Do.y,s.applyMatrix4(c0)}var Ys=new H,hd=new H,oc=new H,lc=new H,Wa=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ys)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ys.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ys.copy(this.origin).addScaledVector(this.direction,t),Ys.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){hd.copy(e).add(t).multiplyScalar(.5),oc.copy(t).sub(e).normalize(),lc.copy(this.origin).sub(hd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(oc),o=lc.dot(this.direction),l=-lc.dot(oc),c=lc.lengthSq(),u=Math.abs(1-a*a),d,h,p,m;if(u>0)if(d=a*l-o,h=a*o-l,m=r*u,d>=0)if(h>=-m)if(h<=m){let x=1/u;d*=x,h*=x,p=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(hd).addScaledVector(oc,h),p}intersectSphere(e,t){if(e.radius<0)return null;Ys.subVectors(e.center,this.origin);let n=Ys.dot(this.direction),i=Ys.dot(Ys)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ys)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,p=e.z-a.z,m=t.x-a.x,x=t.y-a.y,f=t.z-a.z,g=n.x-a.x,S=n.y-a.y,y=n.z-a.z,M=Math.abs(l),E=Math.abs(c),T=Math.abs(u),_,b,P,R,C,U,I,L,G,X,k,ee;if(M>=E&&M>=T?(P=l,U=d,G=m,ee=g,l>=0?(_=c,b=u,R=h,C=p,I=x,L=f,X=S,k=y):(_=u,b=c,R=p,C=h,I=f,L=x,X=y,k=S)):E>=T?(P=c,U=h,G=x,ee=S,c>=0?(_=u,b=l,R=p,C=d,I=f,L=m,X=y,k=g):(_=l,b=u,R=d,C=p,I=m,L=f,X=g,k=y)):(P=u,U=p,G=f,ee=y,u>=0?(_=l,b=c,R=d,C=h,I=m,L=x,X=g,k=S):(_=c,b=l,R=h,C=d,I=x,L=m,X=S,k=g)),P===0)return null;let K=_/P,te=b/P,Me=1/P,ae=R-K*U,ke=C-te*U,V=I-K*G,he=L-te*G,Se=X-K*ee,He=k-te*ee,pe=Se*he-He*V,Oe=ae*He-ke*Se,St=V*ke-he*ae;if(i){if(pe<0||Oe<0||St<0)return null}else if((pe<0||Oe<0||St<0)&&(pe>0||Oe>0||St>0))return null;let it=pe+Oe+St;if(it===0)return null;let at=Me*(pe*U+Oe*G+St*ee);return(it>0?at<0:at>0)?null:this.at(at/it,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},En=class extends ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zs,this.combine=Nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qp=new Vt,Ur=new Wa,cc=new Es,em=new H,uc=new H,hc=new H,dc=new H,tm=new H,nm=new H,im=new H,fc=new Re,pc=new Re,mc=new Re,dd=new en,gc=new en,sm=new H,_c=new H,et=class extends Un{constructor(e=new tn,t=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){gc.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(dd.fromBufferAttribute(a[c],t),o?gc.addScaledVector(dd,d):gc.addScaledVector(dd.sub(n),d))}n.add(gc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cc.copy(n.boundingSphere),cc.applyMatrix4(r),Ur.copy(e.ray).recast(e.near),!(cc.containsPoint(Ur.origin)===!1&&(Ur.intersectSphere(cc,em)===null||Ur.origin.distanceToSquared(em)>(e.far-e.near)**2))&&(Qp.copy(r).invert(),Ur.copy(e.ray).applyMatrix4(Qp),!(n.boundingBox!==null&&Ur.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ur)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let f=h[m],g=a[f.materialIndex],S=Math.max(f.start,p.start),y=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let M=S,E=y;M<E;M+=3){let T=o.getX(M),_=o.getX(M+1),b=o.getX(M+2);i=xc(this,g,e,n,c,u,d,T,_,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=f.materialIndex,t.push(i))}}else{let m=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let f=m,g=x;f<g;f+=3){let S=o.getX(f),y=o.getX(f+1),M=o.getX(f+2);i=xc(this,a,e,n,c,u,d,S,y,M),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let f=h[m],g=a[f.materialIndex],S=Math.max(f.start,p.start),y=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let M=S,E=y;M<E;M+=3){let T=M,_=M+1,b=M+2;i=xc(this,g,e,n,c,u,d,T,_,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=f.materialIndex,t.push(i))}}else{let m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let f=m,g=x;f<g;f+=3){let S=f,y=f+1,M=f+2;i=xc(this,a,e,n,c,u,d,S,y,M),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}}};function E_(s,e,t,n,i,r,a,o){let l;if(e.side===di?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Mr,o),l===null)return null;_c.copy(o),_c.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(_c);return c<t.near||c>t.far?null:{distance:c,point:_c.clone(),object:s}}function xc(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,uc),s.getVertexAttribute("position",l,hc),s.getVertexAttribute("position",c,dc);let u=E_(s,e,t,n,uc,hc,dc,sm);if(u){let d=new H;ka.getBarycoord(sm,uc,hc,dc,d),i&&(s.getVertexAttribute("uv",o,fc),s.getVertexAttribute("uv",l,pc),s.getVertexAttribute("uv",c,mc),u.uv=new Re().addScaledVector(fc,d.x).addScaledVector(pc,d.y).addScaledVector(mc,d.z)),r&&(s.getVertexAttribute("uv1",o,fc),s.getVertexAttribute("uv1",l,pc),s.getVertexAttribute("uv1",c,mc),u.uv1=new Re().addScaledVector(fc,d.x).addScaledVector(pc,d.y).addScaledVector(mc,d.z)),a&&(s.getVertexAttribute("normal",o,tm),s.getVertexAttribute("normal",l,nm),s.getVertexAttribute("normal",c,im),u.normal=new H().addScaledVector(tm,d.x).addScaledVector(nm,d.y).addScaledVector(im,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new H,materialIndex:0};ka.getNormal(uc,hc,dc,h.normal),u.face=h,u.barycoord=d}return u}var Ko=class extends Fn{constructor(e=null,t=1,n=1,i,r,a,o,l,c=_n,u=_n,d,h){super(null,a,o,l,c,u,i,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ts=class extends Xn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ca=new Vt,rm=new Vt,vc=[],am=new bs,T_=new Vt,Fo=new et,Uo=new Es,pr=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ts(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,T_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ca),am.copy(e.boundingBox).applyMatrix4(Ca),this.boundingBox.union(am)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Es),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ca),Uo.copy(e.boundingSphere).applyMatrix4(Ca),this.boundingSphere.union(Uo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Fo.geometry=this.geometry,Fo.material=this.material,Fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(n),e.ray.intersectsSphere(Uo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ca),rm.multiplyMatrices(n,Ca),Fo.matrixWorld=rm,Fo.raycast(e,vc);for(let a=0,o=vc.length;a<o;a++){let l=vc[a];l.instanceId=r,l.object=this,t.push(l)}vc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ko(new Float32Array(i*this.count),i,this.count,yu,fi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Or=new Es,w_=new Re(.5,.5),yc=new H,mr=class{constructor(e=new xi,t=new xi,n=new xi,i=new xi,r=new xi,a=new xi){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xi,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],p=r[7],m=r[8],x=r[9],f=r[10],g=r[11],S=r[12],y=r[13],M=r[14],E=r[15];if(i[0].setComponents(c-a,p-u,g-m,E-S).normalize(),i[1].setComponents(c+a,p+u,g+m,E+S).normalize(),i[2].setComponents(c+o,p+d,g+x,E+y).normalize(),i[3].setComponents(c-o,p-d,g-x,E-y).normalize(),n)i[4].setComponents(l,h,f,M).normalize(),i[5].setComponents(c-l,p-h,g-f,E-M).normalize();else if(i[4].setComponents(c-l,p-h,g-f,E-M).normalize(),t===Xi)i[5].setComponents(c+l,p+h,g+f,E+M).normalize();else if(t===Fa)i[5].setComponents(l,h,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Or)}intersectsSprite(e){Or.center.set(0,0,0);let t=w_.distanceTo(e.center);return Or.radius=.7071067811865476+t,Or.applyMatrix4(e.matrixWorld),this.intersectsSphere(Or)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(yc.x=i.normal.x>0?e.max.x:e.min.x,yc.y=i.normal.y>0?e.max.y:e.min.y,yc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(yc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},om=new Vt,qc=class s{constructor(){this.coordinateSystem=Xi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];om.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new mr),n[i].setFromProjectionMatrix(om,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new mr),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Xa=class extends ls{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Yc=new H,$c=new H,lm=new Vt,Oo=new Wa,Mc=new Es,fd=new H,cm=new H,jo=class extends Un{constructor(e=new tn,t=new Xa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Yc.fromBufferAttribute(t,i-1),$c.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Yc.distanceTo($c);e.setAttribute("lineDistance",new Pt(n,1))}else vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mc.copy(n.boundingSphere),Mc.applyMatrix4(i),Mc.radius+=r,e.ray.intersectsSphere(Mc)===!1)return;lm.copy(i).invert(),Oo.copy(e.ray).applyMatrix4(lm);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=p,f=m-1;x<f;x+=c){let g=u.getX(x),S=u.getX(x+1),y=Sc(this,e,Oo,l,g,S,x);y&&t.push(y)}if(this.isLineLoop){let x=u.getX(m-1),f=u.getX(p),g=Sc(this,e,Oo,l,x,f,m-1);g&&t.push(g)}}else{let p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=p,f=m-1;x<f;x+=c){let g=Sc(this,e,Oo,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Sc(this,e,Oo,l,m-1,p,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Sc(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Yc.fromBufferAttribute(o,i),$c.fromBufferAttribute(o,r),t.distanceSqToSegment(Yc,$c,fd,cm)>n)return;fd.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(fd);if(!(c<e.near||c>e.far))return{distance:c,point:cm.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var gr=class extends ls{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},um=new Vt,Sd=new Wa,bc=new Es,Ec=new H,Br=class extends Un{constructor(e=new tn,t=new gr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bc.copy(n.boundingSphere),bc.applyMatrix4(i),bc.radius+=r,e.ray.intersectsSphere(bc)===!1)return;um.copy(i).invert(),Sd.copy(e.ray).applyMatrix4(um);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=h,x=p;m<x;m++){let f=c.getX(m);Ec.fromBufferAttribute(d,f),hm(Ec,f,l,i,e,t,this)}}else{let h=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let m=h,x=p;m<x;m++)Ec.fromBufferAttribute(d,m),hm(Ec,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function hm(s,e,t,n,i,r,a){let o=Sd.distanceSqToPoint(s);if(o<t){let l=new H;Sd.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Qo=class extends Fn{constructor(e,t,n,i,r=Kn,a=Kn,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function d(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var el=class extends Fn{constructor(e=[],t=js,n,i,r,a,o,l,c,u){super(e,t,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$i=class extends Fn{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Js=class extends Fn{constructor(e,t,n=cs,i,r,a,o=_n,l=_n,c,u=ys,d=1){if(u!==ys&&u!==Ps)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ba(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tl=class extends Js{constructor(e,t=cs,n=js,i,r,a=_n,o=_n,l,c=ys){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nl=class extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Di=class s extends tn{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,p=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(d,2));function m(x,f,g,S,y,M,E,T,_,b,P){let R=M/_,C=E/b,U=M/2,I=E/2,L=T/2,G=_+1,X=b+1,k=0,ee=0,K=new H;for(let te=0;te<X;te++){let Me=te*C-I;for(let ae=0;ae<G;ae++){let ke=ae*R-U;K[x]=ke*S,K[f]=Me*y,K[g]=L,c.push(K.x,K.y,K.z),K[x]=0,K[f]=0,K[g]=T>0?1:-1,u.push(K.x,K.y,K.z),d.push(ae/_),d.push(1-te/b),k+=1}}for(let te=0;te<b;te++)for(let Me=0;Me<_;Me++){let ae=h+Me+G*te,ke=h+Me+G*(te+1),V=h+(Me+1)+G*(te+1),he=h+(Me+1)+G*te;l.push(ae,ke,he),l.push(ke,V,he),ee+=6}o.addGroup(p,ee,P),p+=ee,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var il=class s extends tn{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new H,u=new Re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let p=n+d/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Pt(a,3)),this.setAttribute("normal",new Pt(o,3)),this.setAttribute("uv",new Pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},hi=class s extends tn{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],h=[],p=[],m=0,x=[],f=n/2,g=0;S(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Pt(d,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(p,2));function S(){let M=new H,E=new H,T=0,_=(t-e)/n;for(let b=0;b<=r;b++){let P=[],R=b/r,C=R*(t-e)+e;for(let U=0;U<=i;U++){let I=U/i,L=I*l+o,G=Math.sin(L),X=Math.cos(L);E.x=C*G,E.y=-R*n+f,E.z=C*X,d.push(E.x,E.y,E.z),M.set(G,_,X).normalize(),h.push(M.x,M.y,M.z),p.push(I,1-R),P.push(m++)}x.push(P)}for(let b=0;b<i;b++)for(let P=0;P<r;P++){let R=x[P][b],C=x[P+1][b],U=x[P+1][b+1],I=x[P][b+1];(e>0||P!==0)&&(u.push(R,C,I),T+=3),(t>0||P!==r-1)&&(u.push(C,U,I),T+=3)}c.addGroup(g,T,0),g+=T}function y(M){let E=m,T=new Re,_=new H,b=0,P=M===!0?e:t,R=M===!0?1:-1;for(let U=1;U<=i;U++)d.push(0,f*R,0),h.push(0,R,0),p.push(.5,.5),m++;let C=m;for(let U=0;U<=i;U++){let L=U/i*l+o,G=Math.cos(L),X=Math.sin(L);_.x=P*X,_.y=f*R,_.z=P*G,d.push(_.x,_.y,_.z),h.push(0,R,0),T.x=G*.5+.5,T.y=X*.5*R+.5,p.push(T.x,T.y),m++}for(let U=0;U<i;U++){let I=E+U,L=C+U;M===!0?u.push(L,L+1,I):u.push(L+1,L,I),b+=3}c.addGroup(g,b,M===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){vt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let u=n[i],h=n[i+1]-u,p=(a-u)/h;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new Re:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,i=[],r=[],a=[],o=new H,l=new Vt;for(let p=0;p<=e;p++){let m=p/e;i[p]=this.getTangentAt(m,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ct(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(Ct(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],p*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},qa=class extends Ni{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Re){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*d+this.aX,c=h*d+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zc=class extends qa{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function sf(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,p*=u,i(a,o,h,p)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var dm=new H,fm=new H,pd=new sf,md=new sf,gd=new sf,ws=class extends Ni{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new H){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%r]:(fm.subVectors(i[0],i[1]).add(i[0]),c=fm);let d=i[o%r],h=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(dm.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=dm),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(h),p),f=Math.pow(h.distanceToSquared(u),p);x<1e-4&&(x=1),m<1e-4&&(m=x),f<1e-4&&(f=x),pd.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,m,x,f),md.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,m,x,f),gd.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,m,x,f)}else this.curveType==="catmullrom"&&(pd.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),md.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),gd.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(pd.calc(l),md.calc(l),gd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new H().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pm(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function A_(s,e){let t=1-s;return t*t*e}function R_(s,e){return 2*(1-s)*s*e}function C_(s,e){return s*s*e}function Ho(s,e,t,n){return A_(s,e)+R_(s,t)+C_(s,n)}function P_(s,e){let t=1-s;return t*t*t*e}function I_(s,e){let t=1-s;return 3*t*t*s*e}function L_(s,e){return 3*(1-s)*s*s*e}function D_(s,e){return s*s*s*e}function Go(s,e,t,n,i){return P_(s,e)+I_(s,t)+L_(s,n)+D_(s,i)}var sl=class extends Ni{constructor(e=new Re,t=new Re,n=new Re,i=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Re){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Go(e,i.x,r.x,a.x,o.x),Go(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jc=class extends Ni{constructor(e=new H,t=new H,n=new H,i=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new H){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Go(e,i.x,r.x,a.x,o.x),Go(e,i.y,r.y,a.y,o.y),Go(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rl=class extends Ni{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_r=class extends Ni{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},al=class extends Ni{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Ho(e,i.x,r.x,a.x),Ho(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ks=class extends Ni{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Ho(e,i.x,r.x,a.x),Ho(e,i.y,r.y,a.y),Ho(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ol=class extends Ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(pm(o,l.x,c.x,u.x,d.x),pm(o,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Re().fromArray(i))}return this}},Kc=Object.freeze({__proto__:null,ArcCurve:Zc,CatmullRomCurve3:ws,CubicBezierCurve:sl,CubicBezierCurve3:Jc,EllipseCurve:qa,LineCurve:rl,LineCurve3:_r,QuadraticBezierCurve:al,QuadraticBezierCurve3:Ks,SplineCurve:ol}),zr=class extends Ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Kc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},kr=class extends zr{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new rl(this.currentPoint.clone(),new Re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new al(this.currentPoint.clone(),new Re(e,t),new Re(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new sl(this.currentPoint.clone(),new Re(e,t),new Re(n,i),new Re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ol(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new qa(e,t,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},As=class extends kr{constructor(e){super(e),this.uuid=er(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new kr().fromJSON(i))}return this}};function N_(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=u0(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=z_(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let u=o,d=l;for(let h=t;h<i;h+=t){let p=s[h],m=s[h+1];p<o&&(o=p),m<l&&(l=m),p>u&&(u=p),m>d&&(d=m)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return ll(r,a,t,o,l,c,0),a}function u0(s,e,t,n,i){let r;if(i===J_(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=mm(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=mm(a/n|0,s[a],s[a+1],r);return r&&Ya(r,r.next)&&(ul(r),r=r.next),r}function Hr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ya(t,t.next)||gn(t.prev,t,t.next)===0)){if(ul(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ll(s,e,t,n,i,r,a){if(!s)return;!a&&r&&W_(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?U_(s,n,i,r):F_(s)){e.push(l.i,s.i,c.i),ul(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=O_(Hr(s),e),ll(s,e,t,n,i,r,2)):a===2&&B_(s,e,t,n,i,r):ll(Hr(s),e,t,n,i,r,1);break}}}function F_(s){let e=s.prev,t=s,n=s.next;if(gn(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(i,r,a),d=Math.min(o,l,c),h=Math.max(i,r,a),p=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=d&&m.y<=p&&Bo(i,o,r,l,a,c,m.x,m.y)&&gn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function U_(s,e,t,n){let i=s.prev,r=s,a=s.next;if(gn(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,u=i.y,d=r.y,h=a.y,p=Math.min(o,l,c),m=Math.min(u,d,h),x=Math.max(o,l,c),f=Math.max(u,d,h),g=bd(p,m,e,t,n),S=bd(x,f,e,t,n),y=s.prevZ,M=s.nextZ;for(;y&&y.z>=g&&M&&M.z<=S;){if(y.x>=p&&y.x<=x&&y.y>=m&&y.y<=f&&y!==i&&y!==a&&Bo(o,u,l,d,c,h,y.x,y.y)&&gn(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=p&&M.x<=x&&M.y>=m&&M.y<=f&&M!==i&&M!==a&&Bo(o,u,l,d,c,h,M.x,M.y)&&gn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=g;){if(y.x>=p&&y.x<=x&&y.y>=m&&y.y<=f&&y!==i&&y!==a&&Bo(o,u,l,d,c,h,y.x,y.y)&&gn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=S;){if(M.x>=p&&M.x<=x&&M.y>=m&&M.y<=f&&M!==i&&M!==a&&Bo(o,u,l,d,c,h,M.x,M.y)&&gn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function O_(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Ya(n,i)&&d0(n,t,t.next,i)&&cl(n,i)&&cl(i,n)&&(e.push(n.i,t.i,i.i),ul(t),ul(t.next),t=s=i),t=t.next}while(t!==s);return Hr(t)}function B_(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Y_(a,o)){let l=f0(a,o);a=Hr(a,a.next),l=Hr(l,l.next),ll(a,e,t,n,i,r,0),ll(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function z_(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=u0(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(q_(c))}i.sort(k_);for(let r=0;r<i.length;r++)t=H_(i[r],t);return t}function k_(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function H_(s,e){let t=G_(s,e);if(!t)return e;let n=f0(t,s);return Hr(n,n.next),Hr(t,t.next)}function G_(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(Ya(s,t))return t;do{if(Ya(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&h0(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let d=Math.abs(i-t.y)/(n-t.x);cl(t,s)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&V_(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function V_(s,e){return gn(s.prev,s,e.prev)<0&&gn(e.next,s,s.next)<0}function W_(s,e,t,n){let i=s;do i.z===0&&(i.z=bd(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,X_(i)}function X_(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function bd(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function q_(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function h0(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Bo(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&h0(s,e,t,n,i,r,a,o)}function Y_(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!$_(s,e)&&(cl(s,e)&&cl(e,s)&&Z_(s,e)&&(gn(s.prev,s,e.prev)||gn(s,e.prev,e))||Ya(s,e)&&gn(s.prev,s,s.next)>0&&gn(e.prev,e,e.next)>0)}function gn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ya(s,e){return s.x===e.x&&s.y===e.y}function d0(s,e,t,n){let i=wc(gn(s,e,t)),r=wc(gn(s,e,n)),a=wc(gn(t,n,s)),o=wc(gn(t,n,e));return!!(i!==r&&a!==o||i===0&&Tc(s,t,e)||r===0&&Tc(s,n,e)||a===0&&Tc(t,s,n)||o===0&&Tc(t,e,n))}function Tc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function wc(s){return s>0?1:s<0?-1:0}function $_(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&d0(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function cl(s,e){return gn(s.prev,s,s.next)<0?gn(s,e,s.next)>=0&&gn(s,s.prev,e)>=0:gn(s,e,s.prev)<0||gn(s,s.next,e)<0}function Z_(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function f0(s,e){let t=Ed(s.i,s.x,s.y),n=Ed(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function mm(s,e,t,n){let i=Ed(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ul(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ed(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function J_(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Td=class{static triangulate(e,t,n=2){return N_(e,t,n)}},os=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];gm(e),_m(n,e);let a=e.length;t.forEach(gm);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,_m(n,t[l]);let o=Td.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function gm(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function _m(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var $a=class s extends tn{constructor(e=new As([new Re(.5,.5),new Re(-.5,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Pt(i,3)),this.setAttribute("uv",new Pt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:K_,y,M=!1,E,T,_,b;if(g){y=g.getSpacedPoints(u),M=!0,h=!1;let Z=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,Z),T=new H,_=new H,b=new H}h||(f=0,p=0,m=0,x=0);let P=o.extractPoints(c),R=P.shape,C=P.holes;!os.isClockWise(R)&&(R=R.reverse());for(let Z=0,Y=C.length;Z<Y;Z++){let Q=C[Z];os.isClockWise(Q)&&(C[Z]=Q.reverse())}function I(Z){let Q=10000000000000001e-36,ve=Z[0];for(let de=1;de<=Z.length;de++){let Ue=de%Z.length,We=Z[Ue],Je=We.x-ve.x,ct=We.y-ve.y,xt=Je*Je+ct*ct,W=Math.max(Math.abs(We.x),Math.abs(We.y),Math.abs(ve.x),Math.abs(ve.y)),Lt=Q*W*W;if(xt<=Lt){Z.splice(Ue,1),de--;continue}ve=We}}I(R),C.forEach(I);let L=C.length,G=R;for(let Z=0;Z<L;Z++){let Y=C[Z];R=R.concat(Y)}function X(Z,Y,Q){return Y||yt("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(Y,Q)}let k=R.length;function ee(Z,Y,Q){let ve,de,Ue,We=Z.x-Y.x,Je=Z.y-Y.y,ct=Q.x-Z.x,xt=Q.y-Z.y,W=We*We+Je*Je,Lt=We*xt-Je*ct;if(Math.abs(Lt)>Number.EPSILON){let Mt=Math.sqrt(W),Tt=Math.sqrt(ct*ct+xt*xt),we=Y.x-Je/Mt,Wt=Y.y+We/Mt,ut=Q.x-xt/Tt,Qe=Q.y+ct/Tt,N=((ut-we)*xt-(Qe-Wt)*ct)/(We*xt-Je*ct);ve=we+We*N-Z.x,de=Wt+Je*N-Z.y;let w=ve*ve+de*de;if(w<=2)return new Re(ve,de);Ue=Math.sqrt(w/2)}else{let Mt=!1;We>Number.EPSILON?ct>Number.EPSILON&&(Mt=!0):We<-Number.EPSILON?ct<-Number.EPSILON&&(Mt=!0):Math.sign(Je)===Math.sign(xt)&&(Mt=!0),Mt?(ve=-Je,de=We,Ue=Math.sqrt(W)):(ve=We,de=Je,Ue=Math.sqrt(W/2))}return new Re(ve/Ue,de/Ue)}let K=[];for(let Z=0,Y=G.length,Q=Y-1,ve=Z+1;Z<Y;Z++,Q++,ve++)Q===Y&&(Q=0),ve===Y&&(ve=0),K[Z]=ee(G[Z],G[Q],G[ve]);let te=[],Me,ae=K.concat();for(let Z=0,Y=L;Z<Y;Z++){let Q=C[Z];Me=[];for(let ve=0,de=Q.length,Ue=de-1,We=ve+1;ve<de;ve++,Ue++,We++)Ue===de&&(Ue=0),We===de&&(We=0),Me[ve]=ee(Q[ve],Q[Ue],Q[We]);te.push(Me),ae=ae.concat(Me)}let ke;if(f===0)ke=os.triangulateShape(G,C);else{let Z=[],Y=[];for(let Q=0;Q<f;Q++){let ve=Q/f,de=p*Math.cos(ve*Math.PI/2),Ue=m*Math.sin(ve*Math.PI/2)+x;for(let We=0,Je=G.length;We<Je;We++){let ct=X(G[We],K[We],Ue);Oe(ct.x,ct.y,-de),ve===0&&Z.push(ct)}for(let We=0,Je=L;We<Je;We++){let ct=C[We];Me=te[We];let xt=[];for(let W=0,Lt=ct.length;W<Lt;W++){let Mt=X(ct[W],Me[W],Ue);Oe(Mt.x,Mt.y,-de),ve===0&&xt.push(Mt)}ve===0&&Y.push(xt)}}ke=os.triangulateShape(Z,Y)}let V=ke.length,he=m+x;for(let Z=0;Z<k;Z++){let Y=h?X(R[Z],ae[Z],he):R[Z];M?(_.copy(E.normals[0]).multiplyScalar(Y.x),T.copy(E.binormals[0]).multiplyScalar(Y.y),b.copy(y[0]).add(_).add(T),Oe(b.x,b.y,b.z)):Oe(Y.x,Y.y,0)}for(let Z=1;Z<=u;Z++)for(let Y=0;Y<k;Y++){let Q=h?X(R[Y],ae[Y],he):R[Y];M?(_.copy(E.normals[Z]).multiplyScalar(Q.x),T.copy(E.binormals[Z]).multiplyScalar(Q.y),b.copy(y[Z]).add(_).add(T),Oe(b.x,b.y,b.z)):Oe(Q.x,Q.y,d/u*Z)}for(let Z=f-1;Z>=0;Z--){let Y=Z/f,Q=p*Math.cos(Y*Math.PI/2),ve=m*Math.sin(Y*Math.PI/2)+x;for(let de=0,Ue=G.length;de<Ue;de++){let We=X(G[de],K[de],ve);Oe(We.x,We.y,d+Q)}for(let de=0,Ue=C.length;de<Ue;de++){let We=C[de];Me=te[de];for(let Je=0,ct=We.length;Je<ct;Je++){let xt=X(We[Je],Me[Je],ve);M?Oe(xt.x,xt.y+y[u-1].y,y[u-1].x+Q):Oe(xt.x,xt.y,d+Q)}}}Se(),He();function Se(){let Z=i.length/3;if(h){let Y=0,Q=k*Y;for(let ve=0;ve<V;ve++){let de=ke[ve];St(de[2]+Q,de[1]+Q,de[0]+Q)}Y=u+f*2,Q=k*Y;for(let ve=0;ve<V;ve++){let de=ke[ve];St(de[0]+Q,de[1]+Q,de[2]+Q)}}else{for(let Y=0;Y<V;Y++){let Q=ke[Y];St(Q[2],Q[1],Q[0])}for(let Y=0;Y<V;Y++){let Q=ke[Y];St(Q[0]+k*u,Q[1]+k*u,Q[2]+k*u)}}n.addGroup(Z,i.length/3-Z,0)}function He(){let Z=i.length/3,Y=0;pe(G,Y),Y+=G.length;for(let Q=0,ve=C.length;Q<ve;Q++){let de=C[Q];pe(de,Y),Y+=de.length}n.addGroup(Z,i.length/3-Z,1)}function pe(Z,Y){let Q=Z.length;for(;--Q>=0;){let ve=Q,de=Q-1;de<0&&(de=Z.length-1);for(let Ue=0,We=u+f*2;Ue<We;Ue++){let Je=k*Ue,ct=k*(Ue+1),xt=Y+ve+Je,W=Y+de+Je,Lt=Y+de+ct,Mt=Y+ve+ct;it(xt,W,Lt,Mt)}}}function Oe(Z,Y,Q){l.push(Z),l.push(Y),l.push(Q)}function St(Z,Y,Q){at(Z),at(Y),at(Q);let ve=i.length/3,de=S.generateTopUV(n,i,ve-3,ve-2,ve-1);xe(de[0]),xe(de[1]),xe(de[2])}function it(Z,Y,Q,ve){at(Z),at(Y),at(ve),at(Y),at(Q),at(ve);let de=i.length/3,Ue=S.generateSideWallUV(n,i,de-6,de-3,de-2,de-1);xe(Ue[0]),xe(Ue[1]),xe(Ue[3]),xe(Ue[1]),xe(Ue[2]),xe(Ue[3])}function at(Z){i.push(l[Z*3+0]),i.push(l[Z*3+1]),i.push(l[Z*3+2])}function xe(Z){r.push(Z.x),r.push(Z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return j_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Kc[i.type]().fromJSON(i)),new s(n,e.options)}},K_={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new Re(r,a),new Re(o,l),new Re(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[i*3],p=e[i*3+1],m=e[i*3+2],x=e[r*3],f=e[r*3+1],g=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Re(a,1-l),new Re(c,1-d),new Re(h,1-m),new Re(x,1-g)]:[new Re(o,1-l),new Re(u,1-d),new Re(p,1-m),new Re(f,1-g)]}};function j_(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var hl=class s extends tn{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ct(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,d=new H,h=new Re,p=new H,m=new H,x=new H,f=0,g=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:f=e[S+1].x-e[S].x,g=e[S+1].y-e[S].y,p.x=g*1,p.y=-f,p.z=g*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:f=e[S+1].x-e[S].x,g=e[S+1].y-e[S].y,p.x=g*1,p.y=-f,p.z=g*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(m)}for(let S=0;S<=t;S++){let y=n+S*u*i,M=Math.sin(y),E=Math.cos(y);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*M,d.y=e[T].y,d.z=e[T].x*E,a.push(d.x,d.y,d.z),h.x=S/t,h.y=T/(e.length-1),o.push(h.x,h.y);let _=l[3*T+0]*M,b=l[3*T+1],P=l[3*T+0]*E;c.push(_,b,P)}}for(let S=0;S<t;S++)for(let y=0;y<e.length-1;y++){let M=y+S*e.length,E=M,T=M+e.length,_=M+e.length+1,b=M+1;r.push(E,T,b),r.push(_,b,T)}this.setIndex(r),this.setAttribute("position",new Pt(a,3)),this.setAttribute("uv",new Pt(o,2)),this.setAttribute("normal",new Pt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var rn=class s extends tn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,d=e/o,h=t/l,p=[],m=[],x=[],f=[];for(let g=0;g<u;g++){let S=g*h-a;for(let y=0;y<c;y++){let M=y*d-r;m.push(M,-S,0),x.push(0,0,1),f.push(y/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let y=S+c*g,M=S+c*(g+1),E=S+1+c*(g+1),T=S+1+c*g;p.push(y,M,T),p.push(M,E,T)}this.setIndex(p),this.setAttribute("position",new Pt(m,3)),this.setAttribute("normal",new Pt(x,3)),this.setAttribute("uv",new Pt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Za=class s extends tn{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],u=[],d=e,h=(t-e)/i,p=new H,m=new Re;for(let x=0;x<=i;x++){for(let f=0;f<=n;f++){let g=r+f/n*a;p.x=d*Math.cos(g),p.y=d*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,u.push(m.x,m.y)}d+=h}for(let x=0;x<i;x++){let f=x*(n+1);for(let g=0;g<n;g++){let S=g+f,y=S,M=S+n+1,E=S+n+2,T=S+1;o.push(y,M,T),o.push(M,E,T)}}this.setIndex(o),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(c,3)),this.setAttribute("uv",new Pt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Gr=class s extends tn{constructor(e=new As([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Pt(i,3)),this.setAttribute("normal",new Pt(r,3)),this.setAttribute("uv",new Pt(a,2));function c(u){let d=i.length/3,h=u.extractPoints(t),p=h.shape,m=h.holes;os.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,g=m.length;f<g;f++){let S=m[f];os.isClockWise(S)===!0&&(m[f]=S.reverse())}let x=os.triangulateShape(p,m);for(let f=0,g=m.length;f<g;f++){let S=m[f];p=p.concat(S)}for(let f=0,g=p.length;f<g;f++){let S=p[f];i.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let f=0,g=x.length;f<g;f++){let S=x[f],y=S[0]+d,M=S[1]+d,E=S[2]+d;n.push(y,M,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Q_(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function Q_(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var vi=class s extends tn{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new H,h=new H,p=[],m=[],x=[],f=[];for(let g=0;g<=n;g++){let S=[],y=g/n,M=a+y*o,E=e*Math.cos(M),T=Math.sqrt(e*e-E*E),_=0;g===0&&a===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let P=b/t,R=i+P*r;d.x=-T*Math.cos(R),d.y=E,d.z=T*Math.sin(R),m.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),f.push(P+_,1-y),S.push(c++)}u.push(S)}for(let g=0;g<n;g++)for(let S=0;S<t;S++){let y=u[g][S+1],M=u[g][S],E=u[g+1][S],T=u[g+1][S+1];(g!==0||a>0)&&p.push(y,M,T),(g!==n-1||l<Math.PI)&&p.push(M,E,T)}this.setIndex(p),this.setAttribute("position",new Pt(m,3)),this.setAttribute("normal",new Pt(x,3)),this.setAttribute("uv",new Pt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ja=class s extends tn{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],d=[],h=new H,p=new H,m=new H;for(let x=0;x<=n;x++){let f=a+x/n*o;for(let g=0;g<=i;g++){let S=g/i*r;p.x=(e+t*Math.cos(f))*Math.cos(S),p.y=(e+t*Math.cos(f))*Math.sin(S),p.z=t*Math.sin(f),c.push(p.x,p.y,p.z),h.x=e*Math.cos(S),h.y=e*Math.sin(S),m.subVectors(p,h).normalize(),u.push(m.x,m.y,m.z),d.push(g/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let f=1;f<=i;f++){let g=(i+1)*x+f-1,S=(i+1)*(x-1)+f-1,y=(i+1)*(x-1)+f,M=(i+1)*x+f;l.push(g,S,M),l.push(S,y,M)}this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Rs=class s extends tn{constructor(e=new Ks(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,l=new H,c=new Re,u=new H,d=[],h=[],p=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Pt(d,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(p,2));function x(){for(let y=0;y<t;y++)f(y);f(r===!1?t:0),S(),g()}function f(y){u=e.getPointAt(y/t,u);let M=a.normals[y],E=a.binormals[y];for(let T=0;T<=i;T++){let _=T/i*Math.PI*2,b=Math.sin(_),P=-Math.cos(_);l.x=P*M.x+b*E.x,l.y=P*M.y+b*E.y,l.z=P*M.z+b*E.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let y=1;y<=t;y++)for(let M=1;M<=i;M++){let E=(i+1)*(y-1)+(M-1),T=(i+1)*y+(M-1),_=(i+1)*y+M,b=(i+1)*(y-1)+M;m.push(E,T,b),m.push(T,_,b)}}function S(){for(let y=0;y<=t;y++)for(let M=0;M<=i;M++)c.x=y/t,c.y=M/i,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Kc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Zr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(xm(i))i.isRenderTargetTexture?(vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(xm(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function ni(s){let e={};for(let t=0;t<s.length;t++){let n=Zr(s[t]);for(let i in n)e[i]=n[i]}return e}function xm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function ex(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function rf(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}var p0={clone:Zr,merge:ni},tx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fi=class extends ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tx,this.fragmentShader=nx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zr(e.uniforms),this.uniformsGroups=ex(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Et().setHex(i.value);break;case"v2":this.uniforms[n].value=new Re().fromArray(i.value);break;case"v3":this.uniforms[n].value=new H().fromArray(i.value);break;case"v4":this.uniforms[n].value=new en().fromArray(i.value);break;case"m3":this.uniforms[n].value=new bt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Vt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jc=class extends Fi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zi=class extends ls{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Qc=class extends ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eu=class extends ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Pa(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Ac(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var xr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tu=class extends xr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vd,endingEnd:vd}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case yd:r=e,o=2*t-n;break;case Md:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yd:a=e,l=2*n-t;break;case Md:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,m=(n-t)/(i-t),x=m*m,f=x*m,g=-h*f+2*h*x-h*m,S=(1+h)*f+(-1.5-2*h)*x+(-.5+h)*m+1,y=(-1-p)*f+(1.5+p)*x+.5*m,M=p*f-p*x;for(let E=0;E!==o;++E)r[E]=g*a[u+E]+S*a[c+E]+y*a[l+E]+M*a[d+E];return r}},nu=class extends xr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(i-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},iu=class extends xr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},su=class extends xr{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(n-t)/(i-t),x=1-m;for(let f=0;f!==o;++f)r[f]=a[c+f]*x+a[l+f]*m;return r}let h=o*2,p=e-1;for(let m=0;m!==o;++m){let x=a[c+m],f=a[l+m],g=p*h+m*2,S=d[g],y=d[g+1],M=e*h+m*2,E=u[M],T=u[M+1],_=sx(n,t,S,E,i);r[m]=m0(_,x,y,T,f)}return r}};function m0(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function ix(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function sx(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=m0(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=ix(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ui=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pa(t,this.TimeBufferType),this.values=Pa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Pa(e.times,Array),values:Pa(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Ac(e.settings)&&(n.settings={inTangents:Pa(e.settings.inTangents,Array),outTangents:Pa(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new iu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new su(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vo:t=this.InterpolantFactoryMethodDiscrete;break;case Gc:t=this.InterpolantFactoryMethodLinear;break;case Ic:t=this.InterpolantFactoryMethodSmooth;break;case xd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return vt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return Gc;case this.InterpolantFactoryMethodSmooth:return Ic;case this.InterpolantFactoryMethodBezier:return xd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Ac(this.settings)&&(vm(this.settings.inTangents,e),vm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Ac(this.settings)&&(ym(this.settings.inTangents,e),ym(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(yt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(yt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){yt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){yt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&X1(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){yt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ic,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(i)l=!0;else{let d=o*n,h=d-n,p=d+n;for(let m=0;m!==n;++m){let x=t[d+m];if(x!==t[h+m]||x!==t[p+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let p=0;p!==n;++p)t[h+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Ac(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function vm(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function ym(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=Gc;var vr=class extends Ui{constructor(e,t,n){super(e,t,n)}};vr.prototype.ValueTypeName="bool";vr.prototype.ValueBufferType=Array;vr.prototype.DefaultInterpolation=Vo;vr.prototype.InterpolantFactoryMethodLinear=void 0;vr.prototype.InterpolantFactoryMethodSmooth=void 0;var ru=class extends Ui{constructor(e,t,n,i){super(e,t,n,i)}};ru.prototype.ValueTypeName="color";var au=class extends Ui{constructor(e,t,n,i){super(e,t,n,i)}};au.prototype.ValueTypeName="number";var ou=class extends xr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let u=c+o;c!==u;c+=4)Ss.slerpFlat(r,0,a,c-o,a,c,l);return r}},dl=class extends Ui{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ou(this.times,this.values,this.getValueSize(),e)}};dl.prototype.ValueTypeName="quaternion";dl.prototype.InterpolantFactoryMethodSmooth=void 0;var yr=class extends Ui{constructor(e,t,n){super(e,t,n)}};yr.prototype.ValueTypeName="string";yr.prototype.ValueBufferType=Array;yr.prototype.DefaultInterpolation=Vo;yr.prototype.InterpolantFactoryMethodLinear=void 0;yr.prototype.InterpolantFactoryMethodSmooth=void 0;var lu=class extends Ui{constructor(e,t,n,i){super(e,t,n,i)}};lu.prototype.ValueTypeName="vector";var cu=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],m=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},g0=new cu,uu=class{constructor(e){this.manager=e!==void 0?e:g0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};uu.DEFAULT_MATERIAL_NAME="__DEFAULT";var hu=class extends Un{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var _d=new Vt,Mm=new H,Sm=new H,du=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mr,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Mm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mm),Sm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){_d.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_d,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Fa||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(_d)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Rc=new H,Cc=new Ss,_s=new H,fl=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Rc,Cc,_s),_s.x===1&&_s.y===1&&_s.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rc,Cc,_s.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Rc,Cc,_s),_s.x===1&&_s.y===1&&_s.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rc,Cc,_s.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},dr=new H,bm=new Re,Em=new Re,Jn=class extends fl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Oa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(dr.x,dr.y).multiplyScalar(-e/dr.z),dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(dr.x,dr.y).multiplyScalar(-e/dr.z)}getViewSize(e,t){return this.getViewBounds(e,bm,Em),t.subVectors(Em,bm)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var pl=class extends fl{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wd=class extends du{constructor(){super(new pl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vr=class extends hu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new wd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ia=-90,La=1,Ka=class extends Un{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Jn(Ia,La,e,t);i.layers=this.layers,this.add(i);let r=new Jn(Ia,La,e,t);r.layers=this.layers,this.add(r);let a=new Jn(Ia,La,e,t);a.layers=this.layers,this.add(a);let o=new Jn(Ia,La,e,t);o.layers=this.layers,this.add(o);let l=new Jn(Ia,La,e,t);l.layers=this.layers,this.add(l);let c=new Jn(Ia,La,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Xi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},fu=class extends Jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var af="\\[\\]\\.:\\/",rx=new RegExp("["+af+"]","g"),of="[^"+af+"]",ax="[^"+af.replace("\\.","")+"]",ox=/((?:WC+[\/:])*)/.source.replace("WC",of),lx=/(WCOD+)?/.source.replace("WCOD",ax),cx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",of),ux=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",of),hx=new RegExp("^"+ox+lx+cx+ux+"$"),dx=["material","materials","bones","map"],Pc=["__proto__","constructor","prototype"],Ad=class{constructor(e,t,n){let i=n||cn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},cn=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rx,"")}static parseTrackName(e){let t=hx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);dx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Pc.includes(n)||Pc.includes(t.objectIndex)||Pc.includes(i)||Pc.includes(r)){yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;yt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cn.Composite=Ad;cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};cn.prototype.GetterByBindingType=[cn.prototype._getValue_direct,cn.prototype._getValue_array,cn.prototype._getValue_arrayElement,cn.prototype._getValue_toArray];cn.prototype.SetterByBindingTypeAndVersioning=[[cn.prototype._setValue_direct,cn.prototype._setValue_direct_setNeedsUpdate,cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_array,cn.prototype._setValue_array_setNeedsUpdate,cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_arrayElement,cn.prototype._setValue_arrayElement_setNeedsUpdate,cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_fromArray,cn.prototype._setValue_fromArray_setNeedsUpdate,cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b3=new Float32Array(1);var ff=class ff{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};ff.prototype.isMatrix2=!0;var Rd=ff,Tm=new Re,pu=class{constructor(e=new Re(1/0,1/0),t=new Re(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Tm.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tm).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var ml=class{constructor(){this.type="ShapePath",this.color=new Et,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new kr,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,a){return this.currentPath.bezierCurveTo(e,t,n,i,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let u=!1,d=c.length;for(let h=0,p=d-1;h<d;p=h++){let m=c[h],x=c[p];m.y>l.y!=x.y>l.y&&l.x<(x.x-m.x)*(l.y-m.y)/(x.y-m.y)+m.x&&(u=!u)}return u}function t(l,c){let u=c.getCenter(new Re);if(e(u,l))return u;let d=u.y,h=[],p=l.length;for(let m=0;m<p;m++){let x=l[m],f=l[(m+1)%p];if(x.y>d!=f.y>d){let g=x.x+(d-x.y)*(f.x-x.x)/(f.y-x.y);h.push(g)}}return h.length>1&&(h.sort((m,x)=>m-x),u.x=(h[0]+h[1])/2),u}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(vt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let u=os.area(c);if(u===0)continue;let d=new pu;for(let h=0;h<c.length;h++)d.expandByPoint(c[h]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:t(c,d),absArea:Math.abs(u),winding:u<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],u=0;for(let d=l-1;d>=0;d--){let h=r[d];if(h.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,h.points)){c.container=h.exclude?h.container:h,u=h.winding,c.winding+=u;break}}i(c.winding)===i(u)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new As;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let u=new kr;u.curves=l.subPath.curves,c.holes.push(u)}return a}};function lf(s,e,t,n){let i=fx(n);switch(t){case Yd:return s*e;case yu:return s*e/i.components*i.byteLength;case Mu:return s*e/i.components*i.byteLength;case br:return s*e*2/i.components*i.byteLength;case Su:return s*e*2/i.components*i.byteLength;case $d:return s*e*3/i.components*i.byteLength;case hs:return s*e*4/i.components*i.byteLength;case bu:return s*e*4/i.components*i.byteLength;case vl:case yl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ml:case Sl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Tu:case Au:return Math.max(s,16)*Math.max(e,8)/4;case Eu:case wu:return Math.max(s,8)*Math.max(e,8)/2;case Ru:case Cu:case Iu:case Lu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Pu:case bl:case Du:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Nu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fu:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Uu:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ou:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Bu:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case zu:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ku:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Hu:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Gu:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Vu:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Wu:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Xu:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case qu:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Yu:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case $u:case Zu:case Ju:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ku:case ju:return Math.ceil(s/4)*Math.ceil(e/4)*8;case El:case Qu:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fx(s){switch(s){case Mi:case Vd:return{byteLength:1,components:1};case eo:case Wd:case us:return{byteLength:2,components:1};case xu:case vu:return{byteLength:2,components:4};case cs:case _u:case fi:return{byteLength:4,components:1};case Xd:case qd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function B0(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function xx(s){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,u,d),l.onUploadCallback();let m;if(u instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=s.HALF_FLOAT;else if(u instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=s.SHORT;else if(u instanceof Uint32Array)m=s.UNSIGNED_INT;else if(u instanceof Int32Array)m=s.INT;else if(u instanceof Int8Array)m=s.BYTE;else if(u instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(s.bindBuffer(u,l),h.length===0)s.bufferSubData(u,0,d);else{h.sort(i);let p=0;for(let m=1;m<h.length;m++){let x=h[p],f=h[m];f.start<=x.start+x.count+1?x.count=Math.max(x.count,f.start+f.count-x.start):(++p,h[p]=f)}h.length=p+1;for(let m=0,x=h.length;m<x;m++){let f=h[m];s.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var vx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yx=`#ifdef USE_ALPHAHASH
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
#endif`,Mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ex=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tx=`#ifdef USE_AOMAP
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
#endif`,wx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ax=`#ifdef USE_BATCHING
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
#endif`,Rx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Px=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ix=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lx=`#ifdef USE_IRIDESCENCE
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
#endif`,Dx=`#ifdef USE_BUMPMAP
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
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gx=`#define PI 3.141592653589793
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
} // validated`,Vx=`vec3 transformedNormal = objectNormal;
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
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$x="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ev=`#ifdef USE_ENVMAP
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
#endif`,tv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,iv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rv=`#ifdef USE_GRADIENTMAP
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
}`,av=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ov=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,uv=`#ifdef USE_ANISOTROPY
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
#endif`,hv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mv=`PhysicalMaterial material;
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
#endif`,gv=`uniform sampler2D dfgLUT;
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
}`,_v=`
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
#endif`,xv=`#if defined( RE_IndirectDiffuse )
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
#endif`,vv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Mv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ev=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Av=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rv=`#if defined( USE_POINTS_UV )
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
#endif`,Cv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Iv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nv=`#ifdef USE_MORPHTARGETS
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
#endif`,Fv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ov=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hv=`#ifdef USE_NORMALMAP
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
#endif`,Gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$v=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ty=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ny=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iy=`float getShadowMask() {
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
}`,sy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ry=`#ifdef USE_SKINNING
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
#endif`,ay=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,oy=`#ifdef USE_SKINNING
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
#endif`,ly=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dy=`#ifdef USE_TRANSMISSION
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
#endif`,fy=`#ifdef USE_TRANSMISSION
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
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_y=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vy=`uniform sampler2D t2D;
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
}`,yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,My=`uniform float backgroundBlurriness;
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
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,by=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ey=`#include <common>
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
}`,Ty=`#if DEPTH_PACKING == 3200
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
}`,wy=`#define DISTANCE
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
}`,Ay=`#define DISTANCE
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Py=`uniform float scale;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Ly=`#include <common>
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Ny=`#define LAMBERT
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
}`,Fy=`#define LAMBERT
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
}`,Uy=`#define MATCAP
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
}`,Oy=`#define MATCAP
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
}`,By=`#define NORMAL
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
}`,zy=`#define NORMAL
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
}`,ky=`#define PHONG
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
}`,Hy=`#define PHONG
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
}`,Gy=`#define STANDARD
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
}`,Vy=`#define STANDARD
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
}`,Wy=`#define TOON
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
}`,Xy=`#define TOON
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
}`,qy=`uniform float size;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,$y=`#include <common>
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
}`,Zy=`uniform vec3 color;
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
}`,Jy=`uniform float rotation;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:vx,alphahash_pars_fragment:yx,alphamap_fragment:Mx,alphamap_pars_fragment:Sx,alphatest_fragment:bx,alphatest_pars_fragment:Ex,aomap_fragment:Tx,aomap_pars_fragment:wx,batching_pars_vertex:Ax,batching_vertex:Rx,begin_vertex:Cx,beginnormal_vertex:Px,bsdfs:Ix,iridescence_fragment:Lx,bumpmap_pars_fragment:Dx,clipping_planes_fragment:Nx,clipping_planes_pars_fragment:Fx,clipping_planes_pars_vertex:Ux,clipping_planes_vertex:Ox,color_fragment:Bx,color_pars_fragment:zx,color_pars_vertex:kx,color_vertex:Hx,common:Gx,defaultnormal_vertex:Vx,displacementmap_pars_vertex:Wx,displacementmap_vertex:Xx,emissivemap_fragment:qx,emissivemap_pars_fragment:Yx,colorspace_fragment:$x,colorspace_pars_fragment:Zx,envmap_fragment:Jx,envmap_common_pars_fragment:Kx,envmap_pars_fragment:jx,envmap_pars_vertex:Qx,envmap_physical_pars_fragment:uv,envmap_vertex:ev,fog_vertex:tv,fog_pars_vertex:nv,fog_fragment:iv,fog_pars_fragment:sv,gradientmap_pars_fragment:rv,lightmap_pars_fragment:av,lights_lambert_fragment:ov,lights_lambert_pars_fragment:lv,lights_pars_begin:cv,lights_toon_fragment:hv,lights_toon_pars_fragment:dv,lights_phong_fragment:fv,lights_phong_pars_fragment:pv,lights_physical_fragment:mv,lights_physical_pars_fragment:gv,lights_fragment_begin:_v,lights_fragment_maps:xv,lights_fragment_end:vv,lightprobes_pars_fragment:yv,logdepthbuf_fragment:Mv,logdepthbuf_pars_fragment:Sv,logdepthbuf_pars_vertex:bv,logdepthbuf_vertex:Ev,map_fragment:Tv,map_pars_fragment:wv,map_particle_fragment:Av,map_particle_pars_fragment:Rv,metalnessmap_fragment:Cv,metalnessmap_pars_fragment:Pv,morphinstance_vertex:Iv,morphcolor_vertex:Lv,morphnormal_vertex:Dv,morphtarget_pars_vertex:Nv,morphtarget_vertex:Fv,normal_fragment_begin:Uv,normal_fragment_maps:Ov,normal_pars_fragment:Bv,normal_pars_vertex:zv,normal_vertex:kv,normalmap_pars_fragment:Hv,clearcoat_normal_fragment_begin:Gv,clearcoat_normal_fragment_maps:Vv,clearcoat_pars_fragment:Wv,iridescence_pars_fragment:Xv,opaque_fragment:qv,packing:Yv,premultiplied_alpha_fragment:$v,project_vertex:Zv,dithering_fragment:Jv,dithering_pars_fragment:Kv,roughnessmap_fragment:jv,roughnessmap_pars_fragment:Qv,shadowmap_pars_fragment:ey,shadowmap_pars_vertex:ty,shadowmap_vertex:ny,shadowmask_pars_fragment:iy,skinbase_vertex:sy,skinning_pars_vertex:ry,skinning_vertex:ay,skinnormal_vertex:oy,specularmap_fragment:ly,specularmap_pars_fragment:cy,tonemapping_fragment:uy,tonemapping_pars_fragment:hy,transmission_fragment:dy,transmission_pars_fragment:fy,uv_pars_fragment:py,uv_pars_vertex:my,uv_vertex:gy,worldpos_vertex:_y,background_vert:xy,background_frag:vy,backgroundCube_vert:yy,backgroundCube_frag:My,cube_vert:Sy,cube_frag:by,depth_vert:Ey,depth_frag:Ty,distance_vert:wy,distance_frag:Ay,equirect_vert:Ry,equirect_frag:Cy,linedashed_vert:Py,linedashed_frag:Iy,meshbasic_vert:Ly,meshbasic_frag:Dy,meshlambert_vert:Ny,meshlambert_frag:Fy,meshmatcap_vert:Uy,meshmatcap_frag:Oy,meshnormal_vert:By,meshnormal_frag:zy,meshphong_vert:ky,meshphong_frag:Hy,meshphysical_vert:Gy,meshphysical_frag:Vy,meshtoon_vert:Wy,meshtoon_frag:Xy,points_vert:qy,points_frag:Yy,shadow_vert:$y,shadow_frag:Zy,sprite_vert:Jy,sprite_frag:Ky},Rl=class extends Li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new el(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Di(5,5,5),r=new Fi({name:"CubemapFromEquirect",uniforms:Zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:di,blending:Wr});r.uniforms.tEquirect.value=t;let a=new et(i,r),o=t.minFilter;return t.minFilter===Yr&&(t.minFilter=Kn),new Ka(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},sh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ka(1,10,null),this._boxMesh=new et(new Di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===js||e.mapping===Sr?(this._cubemapMaterial===null&&(this._cubemapMaterial=x0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=x0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rh(s,e,t){return new Rl(s,{minFilter:Yr,generateMipmaps:e,type:us,colorSpace:Wo,depthBuffer:t})}function so(s,e,t){return new Fi({name:s,uniforms:e,vertexShader:It.cube_vert,fragmentShader:t,side:di,blending:Wr,depthTest:!1,depthWrite:!1})}function _0(s){return so(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function x0(s){return so(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var jy=256,v0=256,Qy=512,gf=class{constructor(e){this._cubeMapGenerator=new sh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Tl(6/r),16),jy),o=Math.min(2*a,v0),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=rh(a,!1,!1),n.texture.minFilter=Kn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=eM());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===js||e.mapping===Sr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Tl(i),v0),Qy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function eM(){return so("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var $e={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},Ls={basic:{uniforms:ni([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:ni([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:ni([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:ni([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:ni([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new Et(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:ni([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:ni([$e.points,$e.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:ni([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:ni([$e.common,$e.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:ni([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:ni([$e.sprite,$e.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distance:{uniforms:ni([$e.common,$e.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distance_vert,fragmentShader:It.distance_frag},shadow:{uniforms:ni([$e.lights,$e.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};Ls.physical={uniforms:ni([Ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};var nh={r:0,b:0,g:0},tM=new Vt,z0=new bt;z0.set(-1,0,0,0,1,0,0,0,1);function nM(s,e,t,n,i,r){let a=new Et(0),o=i===!0?0:1,l,c,u=null,d=0,h=null,p=new WeakMap,m=null;function x(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let _=T.mapping;(_===js||_===Sr||_===_l||_===xl)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=f(E):T=e.get(T)}return T}function f(E){let T=E.background,_=p.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(E,_));let b=E.backgroundBlurriness;if(_.texture!==T||_.version!==T.pmremVersion||_.blurriness!==b){let P=T.image;if(!(P&&(T.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new gf(s)),_.renderTarget=m.fromTexture(T,b,_.renderTarget),_.texture!==T&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),T.addEventListener("dispose",_.onTextureDispose),_.texture=T),_.version=T.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function g(E){let T=!1,_=x(E);_===null?y(a,o):_&&_.isColor&&(y(_,1),T=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(E,T){let _=x(T);_&&_.isCubeTexture?(c===void 0&&(c=new et(new Di(1,1,1),new Fi({name:"BackgroundCubeMaterial",uniforms:Zr(Ls.backgroundCube.uniforms),vertexShader:Ls.backgroundCube.vertexShader,fragmentShader:Ls.backgroundCube.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tM.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(z0),c.material.toneMapped=Ot.getTransfer(_.colorSpace)!==$t,(u!==_||d!==_.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,h=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new et(new rn(2,2),new Fi({name:"BackgroundMaterial",uniforms:Zr(Ls.background.uniforms),vertexShader:Ls.background.vertexShader,fragmentShader:Ls.background.fragmentShader,side:Mr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Ot.getTransfer(_.colorSpace)!==$t,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,h=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function y(E,T){E.getRGB(nh,rf(s)),t.buffers.color.setClear(nh.r,nh.g,nh.b,T,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,T=1){a.set(E),o=T,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,y(a,o)},render:g,addToRenderList:S,dispose:M}}function iM(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,a=!1;function o(C,U,I,L,G){let X=!1,k=d(C,L,I,U);r!==k&&(r=k,c(r.object)),X=p(C,L,I,G),X&&m(C,L,I,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,M(C,U,I,L),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return s.createVertexArray()}function c(C){return s.bindVertexArray(C)}function u(C){return s.deleteVertexArray(C)}function d(C,U,I,L){let G=L.wireframe===!0,X=n[U.id];X===void 0&&(X={},n[U.id]=X);let k=C.isInstancedMesh===!0?C.id:0,ee=X[k];ee===void 0&&(ee={},X[k]=ee);let K=ee[I.id];K===void 0&&(K={},ee[I.id]=K);let te=K[G];return te===void 0&&(te=h(l()),K[G]=te),te}function h(C){let U=[],I=[],L=[];for(let G=0;G<t;G++)U[G]=0,I[G]=0,L[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:L,object:C,attributes:{},index:null}}function p(C,U,I,L){let G=r.attributes,X=U.attributes,k=0,ee=I.getAttributes();for(let K in ee)if(ee[K].location>=0){let Me=G[K],ae=X[K];if(ae===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(ae=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(ae=C.instanceColor)),Me===void 0||Me.attribute!==ae||ae&&Me.data!==ae.data)return!0;k++}return r.attributesNum!==k||r.index!==L}function m(C,U,I,L){let G={},X=U.attributes,k=0,ee=I.getAttributes();for(let K in ee)if(ee[K].location>=0){let Me=X[K];Me===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(Me=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(Me=C.instanceColor));let ae={};ae.attribute=Me,Me&&Me.data&&(ae.data=Me.data),G[K]=ae,k++}r.attributes=G,r.attributesNum=k,r.index=L}function x(){let C=r.newAttributes;for(let U=0,I=C.length;U<I;U++)C[U]=0}function f(C){g(C,0)}function g(C,U){let I=r.newAttributes,L=r.enabledAttributes,G=r.attributeDivisors;I[C]=1,L[C]===0&&(s.enableVertexAttribArray(C),L[C]=1),G[C]!==U&&(s.vertexAttribDivisor(C,U),G[C]=U)}function S(){let C=r.newAttributes,U=r.enabledAttributes;for(let I=0,L=U.length;I<L;I++)U[I]!==C[I]&&(s.disableVertexAttribArray(I),U[I]=0)}function y(C,U,I,L,G,X,k){k===!0?s.vertexAttribIPointer(C,U,I,G,X):s.vertexAttribPointer(C,U,I,L,G,X)}function M(C,U,I,L){x();let G=L.attributes,X=I.getAttributes(),k=U.defaultAttributeValues;for(let ee in X){let K=X[ee];if(K.location>=0){let te=G[ee];if(te===void 0&&(ee==="instanceMatrix"&&C.instanceMatrix&&(te=C.instanceMatrix),ee==="instanceColor"&&C.instanceColor&&(te=C.instanceColor)),te!==void 0){let Me=te.normalized,ae=te.itemSize,ke=e.get(te);if(ke===void 0)continue;let V=ke.buffer,he=ke.type,Se=ke.bytesPerElement,He=he===s.INT||he===s.UNSIGNED_INT||te.gpuType===_u;if(te.isInterleavedBufferAttribute){let pe=te.data,Oe=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,St=te.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let it=0;it<K.locationSize;it++)g(K.location+it,pe.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let it=0;it<K.locationSize;it++)f(K.location+it);s.bindBuffer(s.ARRAY_BUFFER,V);for(let it=0;it<K.locationSize;it++)y(K.location+it,ae/K.locationSize,he,Me,Oe*Se,(St+ae/K.locationSize*it)*Se,He)}else{if(te.isInstancedBufferAttribute){for(let pe=0;pe<K.locationSize;pe++)g(K.location+pe,te.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let pe=0;pe<K.locationSize;pe++)f(K.location+pe);s.bindBuffer(s.ARRAY_BUFFER,V);for(let pe=0;pe<K.locationSize;pe++)y(K.location+pe,ae/K.locationSize,he,Me,ae*Se,ae/K.locationSize*pe*Se,He)}}else if(k!==void 0){let Me=k[ee];if(Me!==void 0)switch(Me.length){case 2:s.vertexAttrib2fv(K.location,Me);break;case 3:s.vertexAttrib3fv(K.location,Me);break;case 4:s.vertexAttrib4fv(K.location,Me);break;default:s.vertexAttrib1fv(K.location,Me)}}}}S()}function E(){P();for(let C in n){let U=n[C];for(let I in U){let L=U[I];for(let G in L){let X=L[G];for(let k in X)u(X[k].object),delete X[k];delete L[G]}}delete n[C]}}function T(C){if(n[C.id]===void 0)return;let U=n[C.id];for(let I in U){let L=U[I];for(let G in L){let X=L[G];for(let k in X)u(X[k].object),delete X[k];delete L[G]}}delete n[C.id]}function _(C){for(let U in n){let I=n[U];for(let L in I){let G=I[L];if(G[C.id]===void 0)continue;let X=G[C.id];for(let k in X)u(X[k].object),delete X[k];delete G[C.id]}}}function b(C){for(let U in n){let I=n[U],L=C.isInstancedMesh===!0?C.id:0,G=I[L];if(G!==void 0){for(let X in G){let k=G[X];for(let ee in k)u(k[ee].object),delete k[ee];delete G[X]}delete I[L],Object.keys(I).length===0&&delete n[U]}}}function P(){R(),a=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:f,disableUnusedAttributes:S}}function sM(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];t.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function rM(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==hs&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===us&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Mi&&_!==fi&&!b&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(vt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:M,maxSamples:E,samples:T}}function aM(s){let e=this,t=null,n=0,i=!1,r=!1,a=new xi,o=new bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||n!==0||i;return i=h,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){let m=d.clippingPlanes,x=d.clipIntersection,f=d.clipShadows,g=s.get(d);if(!i||m===null||m.length===0||r&&!f)r?u(null):c();else{let S=r?0:n,y=S*4,M=g.clippingState||null;l.value=M,M=u(m,h,y,p);for(let E=0;E!==y;++E)M[E]=t[E];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,p,m){let x=d!==null?d.length:0,f=null;if(x!==0){if(f=l.value,m!==!0||f===null){let g=p+x*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(f===null||f.length<g)&&(f=new Float32Array(g));for(let y=0,M=p;y!==x;++y,M+=4)a.copy(d[y]).applyMatrix4(S,o),a.normal.toArray(f,M),f[M+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}var y0=256,oM=3,lM=20,k0=256,H0=16,cM=3,uM=new H,hM=new Et,no=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=uM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(hM));let f=new Ka(n,i,u);return f.position.copy(o),f.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=m,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(y0,Tl(e))}_fromTexture(e,t){e.mapping===js||e.mapping===Sr?this._setSize(e.image.length===0?y0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rh(e,!1,!1),n=Math.log2(e)-oM;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dM(),this._integrationMaterial=fM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/H0);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-cM)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(k0*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pM());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function dM(){return so("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${k0}u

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
	`)}function fM(){return so("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:H0}},`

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
	`)}function pM(){return so("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lM}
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
	`)}function mM(s){let e=new WeakMap,t=new WeakMap,n=null;function i(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===_l||p===xl)if(e.has(h)){let m=e.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let x=new Rl(m.height);return x.fromEquirectangularTexture(s,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,m=p===_l||p===xl,x=p===js||p===Sr;if(m||x){let f=t.get(h),g=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new no(s)),f=m?n.fromEquirectangular(h,f):n.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),f.texture;if(f!==void 0)return f.texture;{let S=h.image;return m&&S&&S.height>0||x&&S&&l(S)?(n===null&&(n=new no(s)),f=m?n.fromEquirectangular(h):n.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function o(h,p){return p===_l?h.mapping=js:p===xl&&(h.mapping=Sr),h}function l(h){let p=0,m=6;for(let x=0;x<m;x++)h[x]!==void 0&&p++;return p===m}function c(h){let p=h.target;p.removeEventListener("dispose",c);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function gM(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&vs("WebGLRenderer: "+n+" extension not supported."),i}}}function _M(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let f in m.attributes)e.remove(m.attributes[f]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(m){let x=m.attributes;for(let f in x)e.update(x[f],s.ARRAY_BUFFER)}function d(m){let x=m.index,f=m.attributes.position,g=0;if(f===void 0)return;let S=x!==null?x.count:f.count-1,y=f.count>=65535?Ga:Ha,M=new y(Math.ceil(S/3)*6,1),E=M.array;if(x!==null){let _=x.array;g=x.version;for(let b=0,P=0;b<S;b+=3){let R=_[b+0],C=_[b+1],U=_[b+2];E[P++]=R,E[P++]=C,E[P++]=C,E[P++]=U,E[P++]=U,E[P++]=R}}else{g=f.version;for(let _=0,b=0;_<S;_+=3){let P=_+0,R=_+1,C=_+2;E[b++]=P,E[b++]=R,E[b++]=R,E[b++]=C,E[b++]=C,E[b++]=P}}M.version=g;let T=r.get(m);T&&e.remove(T),r.set(m,M)}function h(m){let x=r.get(m);if(x){let f=m.index;f!==null&&x.version<f.version&&d(m)}else d(m);return r.get(m)}function p(){for(let m in i){let x=i[m].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function xM(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){s.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,p){p!==0&&(s.drawElementsInstanced(n,h,r,d*a,p),t.update(h,n,p))}function u(d,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,p);let x=0;for(let f=0;f<p;f++)x+=h[f];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function vM(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:yt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function yM(s,e,t){let n=new WeakMap,i=new en;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],y=0;p===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let M=o.attributes.position.count*y,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*E*4*d),_=new $o(T,M,E,d);_.type=fi,_.needsUpdate=!0;let b=y*4;for(let R=0;R<d;R++){let C=f[R],U=g[R],I=S[R],L=M*E*4*R;for(let G=0;G<C.count;G++){let X=G*b;p===!0&&(i.fromBufferAttribute(C,G),T[L+X+0]=i.x,T[L+X+1]=i.y,T[L+X+2]=i.z,T[L+X+3]=0),m===!0&&(i.fromBufferAttribute(U,G),T[L+X+4]=i.x,T[L+X+5]=i.y,T[L+X+6]=i.z,T[L+X+7]=0),x===!0&&(i.fromBufferAttribute(I,G),T[L+X+8]=i.x,T[L+X+9]=i.y,T[L+X+10]=i.z,T[L+X+11]=I.itemSize===4?i.w:1)}}h={count:d,texture:_,size:new Re(M,E)},n.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function MM(s,e,t,n,i){let r=new WeakMap;function a(c){let u=i.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var SM={[Fd]:"LINEAR_TONE_MAPPING",[Ud]:"REINHARD_TONE_MAPPING",[Od]:"CINEON_TONE_MAPPING",[qr]:"ACES_FILMIC_TONE_MAPPING",[zd]:"AGX_TONE_MAPPING",[kd]:"NEUTRAL_TONE_MAPPING",[Bd]:"CUSTOM_TONE_MAPPING"};function bM(s,e,t,n,i,r){let a=new Li(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new tn;u.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Pt([0,2,0,0,2,0],2));let d=new jc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new et(u,d),p=new pl(-1,1,1,-1,0,1),m=null,x=null,f=!1,g,S=null,y=[],M=!1,E=performance.now();this.setSize=function(T,_){a.setSize(T,_),o!==null&&o.setSize(T,_),l!==null&&l.setSize(T,_);for(let b=0;b<y.length;b++){let P=y[b];P.setSize&&P.setSize(T,_)}},this.setEffects=function(T){y=T,M=y.length>0&&y[0].isRenderPass===!0;let _=a.width,b=a.height;y.length>0&&o===null&&(o=new Li(_,b,{type:us,depthBuffer:!1,stencilBuffer:!1}),l=new Li(_,b,{type:us,depthBuffer:!1,stencilBuffer:!1}));let P=i===!0&&y.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Js(_,b),r===!0&&(c.format=Ps,c.type=$r)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<y.length;R++){let C=y[R];C.setSize&&C.setSize(_,b),P&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,_){if(f||T.toneMapping===Cs&&y.length===0)return!1;if(S=_,_!==null){let b=_.width,P=_.height;(a.width!==b||a.height!==P)&&this.setSize(b,P)}return M===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Cs,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=g,f=!0;let _=performance.now(),b=(_-E)/1e3;E=_;let P=a,R=o;for(let C=0;C<y.length;C++){let U=y[C];U.enabled!==!1&&(U.render(T,R,P,b),U.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(m!==T.outputColorSpace||x!==T.toneMapping){m=T.outputColorSpace,x=T.toneMapping,d.defines={},Ot.getTransfer(m)===$t&&(d.defines.SRGB_TRANSFER="");let C=SM[x];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,T.setRenderTarget(S),T.render(h,p),S=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var G0=new Fn,V0=new Js(1,1),W0=new tl(1),X0=new $o,q0=new Xc,Y0=new el,M0=[],S0=[],b0=new Float32Array(16),E0=new Float32Array(9),T0=new Float32Array(4);function ro(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=M0[i];if(r===void 0&&(r=new Float32Array(i),M0[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function zn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function kn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ah(s,e){let t=S0[e];t===void 0&&(t=new Int32Array(e),S0[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function EM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function TM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;s.uniform2fv(this.addr,e),kn(t,e)}}function wM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zn(t,e))return;s.uniform3fv(this.addr,e),kn(t,e)}}function AM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;s.uniform4fv(this.addr,e),kn(t,e)}}function RM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),kn(t,e)}else{if(zn(t,n))return;T0.set(n),s.uniformMatrix2fv(this.addr,!1,T0),kn(t,n)}}function CM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),kn(t,e)}else{if(zn(t,n))return;E0.set(n),s.uniformMatrix3fv(this.addr,!1,E0),kn(t,n)}}function PM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),kn(t,e)}else{if(zn(t,n))return;b0.set(n),s.uniformMatrix4fv(this.addr,!1,b0),kn(t,n)}}function IM(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function LM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;s.uniform2iv(this.addr,e),kn(t,e)}}function DM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zn(t,e))return;s.uniform3iv(this.addr,e),kn(t,e)}}function NM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;s.uniform4iv(this.addr,e),kn(t,e)}}function FM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function UM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;s.uniform2uiv(this.addr,e),kn(t,e)}}function OM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zn(t,e))return;s.uniform3uiv(this.addr,e),kn(t,e)}}function BM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;s.uniform4uiv(this.addr,e),kn(t,e)}}function oh(s){return s.version===0&&(s.compareFunction=Kd,s.needsUpdate=!0),s}function zM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=oh(V0):r=G0,t.setTexture2D(e||r,i)}function kM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||q0,i)}function HM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=oh(W0):r=Y0,t.setTextureCube(e||r,i)}function GM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||X0,i)}function VM(s){switch(s){case 5126:return EM;case 35664:return TM;case 35665:return wM;case 35666:return AM;case 35674:return RM;case 35675:return CM;case 35676:return PM;case 5124:case 35670:return IM;case 35667:case 35671:return LM;case 35668:case 35672:return DM;case 35669:case 35673:return NM;case 5125:return FM;case 36294:return UM;case 36295:return OM;case 36296:return BM;case 35678:case 36198:case 36298:case 36306:case 35682:return zM;case 35679:case 36299:case 36307:return kM;case 35680:case 36300:case 36308:case 36293:return HM;case 36289:case 36303:case 36311:case 36292:return GM}}function WM(s,e){s.uniform1fv(this.addr,e)}function XM(s,e){let t=ro(e,this.size,2);s.uniform2fv(this.addr,t)}function qM(s,e){let t=ro(e,this.size,3);s.uniform3fv(this.addr,t)}function YM(s,e){let t=ro(e,this.size,4);s.uniform4fv(this.addr,t)}function $M(s,e){let t=ro(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ZM(s,e){let t=ro(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function JM(s,e){let t=ro(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function KM(s,e){s.uniform1iv(this.addr,e)}function jM(s,e){s.uniform2iv(this.addr,e)}function QM(s,e){s.uniform3iv(this.addr,e)}function e2(s,e){s.uniform4iv(this.addr,e)}function t2(s,e){s.uniform1uiv(this.addr,e)}function n2(s,e){s.uniform2uiv(this.addr,e)}function i2(s,e){s.uniform3uiv(this.addr,e)}function s2(s,e){s.uniform4uiv(this.addr,e)}function r2(s,e,t){let n=this.cache,i=e.length,r=ah(t,i);zn(n,r)||(s.uniform1iv(this.addr,r),kn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=oh(V0):a=G0;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function a2(s,e,t){let n=this.cache,i=e.length,r=ah(t,i);zn(n,r)||(s.uniform1iv(this.addr,r),kn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||q0,r[a])}function o2(s,e,t){let n=this.cache,i=e.length,r=ah(t,i);zn(n,r)||(s.uniform1iv(this.addr,r),kn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=oh(W0):a=Y0;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function l2(s,e,t){let n=this.cache,i=e.length,r=ah(t,i);zn(n,r)||(s.uniform1iv(this.addr,r),kn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||X0,r[a])}function c2(s){switch(s){case 5126:return WM;case 35664:return XM;case 35665:return qM;case 35666:return YM;case 35674:return $M;case 35675:return ZM;case 35676:return JM;case 5124:case 35670:return KM;case 35667:case 35671:return jM;case 35668:case 35672:return QM;case 35669:case 35673:return e2;case 5125:return t2;case 36294:return n2;case 36295:return i2;case 36296:return s2;case 35678:case 36198:case 36298:case 36306:case 35682:return r2;case 35679:case 36299:case 36307:return a2;case 35680:case 36300:case 36308:case 36293:return o2;case 36289:case 36303:case 36311:case 36292:return l2}}var _f=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=VM(t.type)}},xf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=c2(t.type)}},vf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},pf=/(\w+)(\])?(\[|\.)?/g;function w0(s,e){s.seq.push(e),s.map[e.id]=e}function u2(s,e,t){let n=s.name,i=n.length;for(pf.lastIndex=0;;){let r=pf.exec(n),a=pf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){w0(t,c===void 0?new _f(o,s,e):new xf(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new vf(o),w0(t,d)),t=d}}}var to=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);u2(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function A0(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var h2=37297,d2=0;function f2(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var R0=new bt;function p2(s){Ot._getMatrix(R0,Ot.workingColorSpace,s);let e=`mat3( ${R0.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(s)){case Xo:return[e,"LinearTransferOETF"];case $t:return[e,"sRGBTransferOETF"];default:return vt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function C0(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+f2(s.getShaderSource(e),o)}else return r}function m2(s,e){let t=p2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var g2={[Fd]:"Linear",[Ud]:"Reinhard",[Od]:"Cineon",[qr]:"ACESFilmic",[zd]:"AgX",[kd]:"Neutral",[Bd]:"Custom"};function _2(s,e){let t=g2[e];return t===void 0?(vt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ih=new H;function x2(){Ot.getLuminanceCoefficients(ih);let s=ih.x.toFixed(4),e=ih.y.toFixed(4),t=ih.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Al).join(`
`)}function y2(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function M2(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Al(s){return s!==""}function P0(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function I0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var S2=/^[ \t]*#include +<([\w\d./]+)>/gm;function yf(s){return s.replace(S2,b2)}function b2(s,e){let t=It[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yf(t)}var E2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function L0(s){return s.replace(E2,T2)}function T2(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function D0(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var w2={[gl]:"SHADOWMAP_TYPE_PCF",[ja]:"SHADOWMAP_TYPE_VSM"};function A2(s){return w2[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var R2={[Sr]:"ENVMAP_MODE_REFRACTION"};function C2(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":R2[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var P2={[Nd]:"ENVMAP_BLENDING_MULTIPLY",[Ym]:"ENVMAP_BLENDING_MIX",[$m]:"ENVMAP_BLENDING_ADD"};function I2(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":P2[s.combine]||"ENVMAP_BLENDING_NONE"}function L2(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=A2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=C2(t),d=I2(t),h=v2(t),p=y2(r),m=i.createProgram(),x,f,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Al).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Al).join(`
`),f.length>0&&(f+=`
`)):(x=[D0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Al).join(`
`),f=[D0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cs?"#define TONE_MAPPING":"",t.toneMapping!==Cs?It.tonemapping_pars_fragment:"",t.toneMapping!==Cs?_2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,m2("linearToOutputTexel",t.outputColorSpace),x2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Al).join(`
`)),a=yf(a),a=P0(a,t),a=I0(a,t),o=yf(o),o=P0(o,t),o=I0(o,t),a=L0(a),o=L0(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",t.glslVersion===Qd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=g+x+a,y=g+f+o,M=A0(i,i.VERTEX_SHADER,S),E=A0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,M),i.attachShader(m,E),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function T(R){if(s.debug.checkShaderErrors){let C=i.getProgramInfoLog(m)||"",U=i.getShaderInfoLog(M)||"",I=i.getShaderInfoLog(E)||"",L=C.trim(),G=U.trim(),X=I.trim(),k=!0,ee=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,M,E);else{let K=C0(i,M,"vertex"),te=C0(i,E,"fragment");yt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+K+`
`+te)}else L!==""?vt("WebGLProgram: Program Info Log:",L):(G===""||X==="")&&(ee=!1);ee&&(R.diagnostics={runnable:k,programLog:L,vertexShader:{log:G,prefix:x},fragmentShader:{log:X,prefix:f}})}i.deleteShader(M),i.deleteShader(E),_=new to(i,m),b=M2(i,m)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(m,h2)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=d2++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=E,this}var D2=0,Mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sf(e),t.set(e,n)),n}},Sf=class{constructor(e){this.id=D2++,this.code=e,this.usedTimes=0}};function N2(s){return s===br||s===bl||s===El}function F2(s,e,t,n,i,r){let a=new Zo,o=new Mf,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,b,P,R,C,U){let I=R.fog,L=C.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=e.get(_.envMap||G,X),ee=h[_.type],K=n.precision;_.precision!==null&&(K=n.getMaxPrecision(_.precision),K!==_.precision&&vt("WebGLProgram.getParameters:",_.precision,"not supported, using",K,"instead."));let te=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Me=te!==void 0?te.length:0,ae=0;L.morphAttributes.position!==void 0&&(ae=1),L.morphAttributes.normal!==void 0&&(ae=2),L.morphAttributes.color!==void 0&&(ae=3);let ke,V,he,Se;if(ee){let Ve=Ls[ee];ke=Ve.vertexShader,V=Ve.fragmentShader}else{ke=_.vertexShader,V=_.fragmentShader;let Ve=o.getVertexShaderStage(_),rt=o.getFragmentShaderStage(_);o.update(_,Ve,rt),he=Ve.id,Se=rt.id}let He=s.getRenderTarget(),pe=s.state.buffers.depth.getReversed(),Oe=C.isInstancedMesh===!0,St=C.isBatchedMesh===!0,it=!!_.map,at=!!_.matcap,xe=!!k,Z=xe&&k.isPMREMTexture===!0,Y=!!_.aoMap,Q=!!_.lightMap,ve=!!_.bumpMap&&_.wireframe===!1,de=!!_.normalMap,Ue=!!_.displacementMap,We=!!_.emissiveMap,Je=!!_.metalnessMap,ct=!!_.roughnessMap,xt=_.anisotropy>0,W=_.clearcoat>0,Lt=_.diffuseRoughness>0,Mt=_.dispersion>0,Tt=_.retroreflectivity>0,we=_.iridescence>0,Wt=_.sheen>0,ut=_.transmission>0,Qe=xt&&!!_.anisotropyMap,N=W&&!!_.clearcoatMap,w=W&&!!_.clearcoatNormalMap,j=W&&!!_.clearcoatRoughnessMap,be=Lt&&!!_.diffuseRoughnessMap,fe=we&&!!_.iridescenceMap,Le=we&&!!_.iridescenceThicknessMap,Fe=Wt&&!!_.sheenColorMap,le=Wt&&!!_.sheenRoughnessMap,q=!!_.specularMap,Pe=!!_.specularColorMap,Ke=!!_.specularIntensityMap,B=ut&&!!_.transmissionMap,re=ut&&!!_.thicknessMap,ge=!!_.gradientMap,Ce=!!_.alphaMap,De=_.alphaTest>0,Ne=!!_.alphaHash,ot=!!_.extensions,_e=Cs;_.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(_e=s.toneMapping);let lt=Z?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ge={shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:ke,fragmentShader:V,defines:_.defines,customVertexShaderID:he,customFragmentShaderID:Se,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:K,batching:St,batchingColor:St&&C._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&C.instanceColor!==null,instancingMorph:Oe&&C.morphTexture!==null,outputColorSpace:He===null?s.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:Ot.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:it,matcap:at,envMap:xe,envMapMode:xe&&k.mapping,envMapPMREM:Z,envMapMaxLod:Z?lt.length-1:null,envMapSize:Z?lt[0].width:null,aoMap:Y,lightMap:Q,bumpMap:ve,normalMap:de,displacementMap:Ue,emissiveMap:We,normalMapObjectSpace:de&&_.normalMapType===Km,normalMapTangentSpace:de&&_.normalMapType===eh,packedNormalMap:de&&_.normalMapType===eh&&N2(_.normalMap.format),metalnessMap:Je,roughnessMap:ct,anisotropy:xt,anisotropyMap:Qe,clearcoat:W,clearcoatMap:N,clearcoatNormalMap:w,clearcoatRoughnessMap:j,diffuseRoughness:Lt,diffuseRoughnessMap:be,dispersion:Mt,retroreflection:Tt,iridescence:we,iridescenceMap:fe,iridescenceThicknessMap:Le,sheen:Wt,sheenColorMap:Fe,sheenRoughnessMap:le,specularMap:q,specularColorMap:Pe,specularIntensityMap:Ke,transmission:ut,transmissionMap:B,thicknessMap:re,gradientMap:ge,opaque:_.transparent===!1&&_.blending===Qa&&_.alphaToCoverage===!1,alphaMap:Ce,alphaTest:De,alphaHash:Ne,combine:_.combine,mapUv:it&&p(_.map.channel),aoMapUv:Y&&p(_.aoMap.channel),lightMapUv:Q&&p(_.lightMap.channel),bumpMapUv:ve&&p(_.bumpMap.channel),normalMapUv:de&&p(_.normalMap.channel),displacementMapUv:Ue&&p(_.displacementMap.channel),emissiveMapUv:We&&p(_.emissiveMap.channel),metalnessMapUv:Je&&p(_.metalnessMap.channel),roughnessMapUv:ct&&p(_.roughnessMap.channel),anisotropyMapUv:Qe&&p(_.anisotropyMap.channel),clearcoatMapUv:N&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:le&&p(_.sheenRoughnessMap.channel),specularMapUv:q&&p(_.specularMap.channel),specularColorMapUv:Pe&&p(_.specularColorMap.channel),specularIntensityMapUv:Ke&&p(_.specularIntensityMap.channel),transmissionMapUv:B&&p(_.transmissionMap.channel),thicknessMapUv:re&&p(_.thicknessMap.channel),alphaMapUv:Ce&&p(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(de||xt),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(it||Ce),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&de===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:ae,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Ve=>Ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:_e,decodeVideoTexture:it&&_.map.isVideoTexture===!0&&Ot.getTransfer(_.map.colorSpace)===$t,decodeVideoTextureEmissive:We&&_.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(_.emissiveMap.colorSpace)===$t,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===yi,flipSided:_.side===di,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ot&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&_.extensions.multiDraw===!0||St)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)b.push(P),b.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(f(b,_),g(b,_)),b.push(_.customProgramCacheKey),b.join()}function f(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function S(_){let b=h[_.type],P;if(b){let R=Ls[b];P=p0.clone(R.uniforms)}else P=_.uniforms;return P}function y(_,b){let P=u.get(b);return P!==void 0?++P.usedTimes:(P=new L2(s,b,_,i),c.push(P),u.set(b,P)),P}function M(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:S,acquireProgram:y,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:T}}function U2(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function O2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function N0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function F0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,m,x,f,g){let S=s[e];return S===void 0?(S={id:h.id,object:h,geometry:p,material:m,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:f,group:g},s[e]=S):(S.id=h.id,S.object=h,S.geometry=p,S.material=m,S.materialVariant=a(h),S.groupOrder=x,S.renderOrder=h.renderOrder,S.z=f,S.group=g),e++,S}function l(h,p,m,x,f,g,S){S.reversedDepth===!0&&(f=-f);let y=o(h,p,m,x,f,g);m.transmission>0?n.push(y):m.transparent===!0?i.push(y):t.push(y)}function c(h,p,m,x,f,g){let S=o(h,p,m,x,f,g);m.transmission>0?n.unshift(S):m.transparent===!0?i.unshift(S):t.unshift(S)}function u(h,p){t.length>1&&t.sort(h||O2),n.length>1&&n.sort(p||N0),i.length>1&&i.sort(p||N0)}function d(){for(let h=e,p=s.length;h<p;h++){let m=s[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:u}}function B2(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new F0,s.set(n,[a])):i>=r.length?(a=new F0,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function z2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Et};break;case"SpotLight":t={position:new H,direction:new H,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":t={color:new Et,position:new H,halfWidth:new H,halfHeight:new H};break}return s[e.id]=t,t}}}function k2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var H2=0;function G2(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function V2(s){let e=new z2,t=k2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,r=new Vt,a=new Vt;function o(c){let u=0,d=0,h=0,p=0,m=0,x=0,f=0,g=0,S=0,y=0,M=0,E=0,T=0,_=0,b=0,P=0;c.sort(G2);for(let C=0,U=c.length;C<U;C++){let I=c[C],L=I.color,G=I.intensity,X=I.distance,k=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===br?k=I.shadow.map.texture:k=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=L.r*G,d+=L.g*G,h+=L.b*G;else if(I.isSunLight){let ee=e.get(I);if(ee.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,te=t.get(I);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[m]=te,n.sunShadowMap[m]=k;let Me=K.getViewportCount();for(let ae=0;ae<Me;ae++)n.sunShadowMatrix[x+ae]=K.getMatrix(ae),n.sunShadowCascade[x+ae]=K._cascadeData[ae];x+=Me,m++}n.sun[p]=ee,p++}else if(I.isDirectionalLight){let ee=e.get(I);if(ee.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,te=t.get(I);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,n.directionalShadow[f]=te,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=I.shadow.matrix,E++}n.directional[f]=ee,f++}else if(I.isSpotLight){let ee=e.get(I);ee.position.setFromMatrixPosition(I.matrixWorld),ee.color.copy(L).multiplyScalar(G),ee.distance=X,ee.coneCos=Math.cos(I.angle),ee.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),ee.decay=I.decay,n.spot[S]=ee;let K=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,K.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[S]=K.matrix,I.castShadow){let te=t.get(I);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,n.spotShadow[S]=te,n.spotShadowMap[S]=k,_++}S++}else if(I.isRectAreaLight){let ee=e.get(I);ee.color.copy(L).multiplyScalar(G),ee.halfWidth.set(I.width*.5,0,0),ee.halfHeight.set(0,I.height*.5,0),n.rectArea[y]=ee,y++}else if(I.isPointLight){let ee=e.get(I);if(ee.color.copy(I.color).multiplyScalar(I.intensity),ee.distance=I.distance,ee.decay=I.decay,I.castShadow){let K=I.shadow,te=t.get(I);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,te.shadowCameraNear=K.camera.near,te.shadowCameraFar=K.camera.far,n.pointShadow[g]=te,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=I.shadow.matrix,T++}n.point[g]=ee,g++}else if(I.isHemisphereLight){let ee=e.get(I);ee.skyColor.copy(I.color).multiplyScalar(G),ee.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[M]=ee,M++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$e.LTC_FLOAT_1,n.rectAreaLTC2=$e.LTC_FLOAT_2):(n.rectAreaLTC1=$e.LTC_HALF_1,n.rectAreaLTC2=$e.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let R=n.hash;(R.sunLength!==p||R.directionalLength!==f||R.pointLength!==g||R.spotLength!==S||R.rectAreaLength!==y||R.hemiLength!==M||R.numSunShadows!==m||R.numDirectionalShadows!==E||R.numPointShadows!==T||R.numSpotShadows!==_||R.numSpotMaps!==b)&&(n.sun.length=p,n.directional.length=f,n.spot.length=S,n.rectArea.length=y,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,R.sunLength=p,R.directionalLength=f,R.pointLength=g,R.spotLength=S,R.rectAreaLength=y,R.hemiLength=M,R.numSunShadows=m,R.numDirectionalShadows=E,R.numPointShadows=T,R.numSpotShadows=_,R.numSpotMaps=b,n.version=H2++)}function l(c,u){let d=0,h=0,p=0,m=0,x=0,f=0,g=u.matrixWorldInverse;for(let S=0,y=c.length;S<y;S++){let M=c[S];if(M.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),h++}else if(M.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){let E=n.hemi[f];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:n}}function U0(s){let e=new V2(s),t=[],n=[],i=[];function r(d){u.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function W2(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new U0(s),e.set(i,[o])):r>=a.length?(o=new U0(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var X2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q2=`uniform sampler2D shadow_pass;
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
}`,Y2=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],$2=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],O0=new Vt,wl=new H,mf=new H;function Z2(s,e,t){let n=new mr,i=new Re,r=new Re,a=new en,o=new Qc,l=new eu,c={},u=t.maxTextureSize,d={[Mr]:di,[di]:Mr,[yi]:yi},h=new Fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:X2,fragmentShader:q2}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let m=new tn;m.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new et(m,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gl;let g=this.type;this.render=function(T,_,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;this.type===Rm&&(vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gl);let P=s.getRenderTarget(),R=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Wr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=g!==this.type;I&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(G=>G.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,G=T.length;L<G;L++){let X=T[L],k=X.shadow;if(k===void 0){vt("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let ee=k.getFrameExtents();i.multiply(ee),r.copy(k.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ee.x),i.x=r.x*ee.x,k.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ee.y),i.y=r.y*ee.y,k.mapSize.y=r.y));let K=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=K,k.map===null||I===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ja){if(X.isPointLight){vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Li(i.x,i.y,{format:br,type:us,minFilter:Kn,magFilter:Kn,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new Js(i.x,i.y,fi),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=ys,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=_n,k.map.depthTexture.magFilter=_n}else X.isPointLight?(k.map=new Rl(i.x),k.map.depthTexture=new tl(i.x,cs)):(k.map=new Li(i.x,i.y),k.map.depthTexture=new Js(i.x,i.y,cs)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=ys,this.type===gl?(k.map.depthTexture.compareFunction=K?Jd:Zd,k.map.depthTexture.minFilter=Kn,k.map.depthTexture.magFilter=Kn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=_n,k.map.depthTexture.magFilter=_n);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);let te=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,b);let Me=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let ae=0;ae<te;ae++){let ke=k.getCamera(ae);if(X.isPointLight){let V=k.camera,he=k.matrix,Se=X.distance||V.far;Se!==V.far&&(V.far=Se,V.updateProjectionMatrix()),wl.setFromMatrixPosition(X.matrixWorld),V.position.copy(wl),mf.copy(V.position),mf.add(Y2[ae]),V.up.copy($2[ae]),V.lookAt(mf),V.updateMatrixWorld(),he.makeTranslation(-wl.x,-wl.y,-wl.z),O0.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),k._frustum.setFromProjectionMatrix(O0,V.coordinateSystem,V.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,ae),s.clear();else{ae===0&&(s.setRenderTarget(k.map),s.clear());let V=k.getViewport(ae);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),U.viewport(a)}n=k.getFrustum(ae),M(_,b,ke,X,Me,this.type)}k.isPointLightShadow!==!0&&this.type===ja&&S(k,b),k.needsUpdate=!1}g=this.type,f.needsUpdate=!1,s.setRenderTarget(P,R,C)};function S(T,_){let b=e.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Li(i.x,i.y,{format:br,type:us}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(_,null,b,h,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(_,null,b,p,x,null)}function y(T,_,b,P){let R=null,C=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)R=C;else if(R=b.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=R.uuid,I=_.uuid,L=c[U];L===void 0&&(L={},c[U]=L);let G=L[I];G===void 0&&(G=R.clone(),L[I]=G,_.addEventListener("dispose",E)),R=G}if(R.visible=_.visible,R.wireframe=_.wireframe,P===ja?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:d[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=s.properties.get(R);U.light=b}return R}function M(T,_,b,P,R,C){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&C===ja)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let L=e.update(T),G=T.material;if(Array.isArray(G)){let X=L.groups;for(let k=0,ee=X.length;k<ee;k++){let K=X[k],te=G[K.materialIndex];if(te&&te.visible){let Me=y(T,te,P,C);T.onBeforeShadow(s,T,_,b,L,Me,K),s.renderBufferDirect(b,null,L,Me,T,K),T.onAfterShadow(s,T,_,b,L,Me,K)}}}else if(G.visible){let X=y(T,G,P,C);T.onBeforeShadow(s,T,_,b,L,X,null),s.renderBufferDirect(b,null,L,X,T,null),T.onAfterShadow(s,T,_,b,L,X,null)}}let I=T.children;for(let L=0,G=I.length;L<G;L++)M(I[L],_,b,P,R,C)}function E(T){T.target.removeEventListener("dispose",E);for(let b in c){let P=c[b],R=T.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function J2(s,e){function t(){let B=!1,re=new en,ge=null,Ce=new en(0,0,0,0);return{setMask:function(De){ge!==De&&!B&&(s.colorMask(De,De,De,De),ge=De)},setLocked:function(De){B=De},setClear:function(De,Ne,ot,_e,lt){lt===!0&&(De*=_e,Ne*=_e,ot*=_e),re.set(De,Ne,ot,_e),Ce.equals(re)===!1&&(s.clearColor(De,Ne,ot,_e),Ce.copy(re))},reset:function(){B=!1,ge=null,Ce.set(-1,0,0,0)}}}function n(){let B=!1,re=!1,ge=null,Ce=null,De=null;return{setReversed:function(Ne){if(re!==Ne){let ot=e.get("EXT_clip_control");Ne?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT),re=Ne;let _e=De;De=null,this.setClear(_e)}},getReversed:function(){return re},setTest:function(Ne){Ne?pe(s.DEPTH_TEST):Oe(s.DEPTH_TEST)},setMask:function(Ne){ge!==Ne&&!B&&(s.depthMask(Ne),ge=Ne)},setFunc:function(Ne){if(re&&(Ne=o0[Ne]),Ce!==Ne){switch(Ne){case Dc:s.depthFunc(s.NEVER);break;case Nc:s.depthFunc(s.ALWAYS);break;case Fc:s.depthFunc(s.LESS);break;case Na:s.depthFunc(s.LEQUAL);break;case Uc:s.depthFunc(s.EQUAL);break;case Oc:s.depthFunc(s.GEQUAL);break;case Bc:s.depthFunc(s.GREATER);break;case zc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ce=Ne}},setLocked:function(Ne){B=Ne},setClear:function(Ne){De!==Ne&&(De=Ne,re&&(Ne=1-Ne),s.clearDepth(Ne))},reset:function(){B=!1,ge=null,Ce=null,De=null,re=!1}}}function i(){let B=!1,re=null,ge=null,Ce=null,De=null,Ne=null,ot=null,_e=null,lt=null;return{setTest:function(Ge){B||(Ge?pe(s.STENCIL_TEST):Oe(s.STENCIL_TEST))},setMask:function(Ge){re!==Ge&&!B&&(s.stencilMask(Ge),re=Ge)},setFunc:function(Ge,Ve,rt){(ge!==Ge||Ce!==Ve||De!==rt)&&(s.stencilFunc(Ge,Ve,rt),ge=Ge,Ce=Ve,De=rt)},setOp:function(Ge,Ve,rt){(Ne!==Ge||ot!==Ve||_e!==rt)&&(s.stencilOp(Ge,Ve,rt),Ne=Ge,ot=Ve,_e=rt)},setLocked:function(Ge){B=Ge},setClear:function(Ge){lt!==Ge&&(s.clearStencil(Ge),lt=Ge)},reset:function(){B=!1,re=null,ge=null,Ce=null,De=null,Ne=null,ot=null,_e=null,lt=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,u={},d={},h={},p=new WeakMap,m=[],x=null,f=!1,g=null,S=null,y=null,M=null,E=null,T=null,_=null,b=new Et(0,0,0),P=0,R=!1,C=null,U=null,I=null,L=null,G=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,ee=0,K=s.getParameter(s.VERSION);K.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(K)[1]),k=ee>=1):K.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),k=ee>=2);let te=null,Me={},ae=s.getParameter(s.SCISSOR_BOX),ke=s.getParameter(s.VIEWPORT),V=new en().fromArray(ae),he=new en().fromArray(ke);function Se(B,re,ge,Ce){let De=new Uint8Array(4),Ne=s.createTexture();s.bindTexture(B,Ne),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ot=0;ot<ge;ot++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(re,0,s.RGBA,1,1,Ce,0,s.RGBA,s.UNSIGNED_BYTE,De):s.texImage2D(re+ot,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,De);return Ne}let He={};He[s.TEXTURE_2D]=Se(s.TEXTURE_2D,s.TEXTURE_2D,1),He[s.TEXTURE_CUBE_MAP]=Se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[s.TEXTURE_2D_ARRAY]=Se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),He[s.TEXTURE_3D]=Se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(s.DEPTH_TEST),a.setFunc(Na),de(!1),Ue(Cd),pe(s.CULL_FACE),Q(Wr);function pe(B){u[B]!==!0&&(s.enable(B),u[B]=!0)}function Oe(B){u[B]!==!1&&(s.disable(B),u[B]=!1)}function St(B,re){return B===s.FRAMEBUFFER?h[s.DRAW_FRAMEBUFFER]===re&&h[s.READ_FRAMEBUFFER]===re?!1:(s.bindFramebuffer(s.FRAMEBUFFER,re),h[s.DRAW_FRAMEBUFFER]=re,h[s.READ_FRAMEBUFFER]=re,!0):h[B]===re?!1:(s.bindFramebuffer(B,re),h[B]=re,!0)}function it(B){return B===s.FRAMEBUFFER&&(B=s.DRAW_FRAMEBUFFER),h[B]||null}function at(B,re){let ge=m,Ce=!1;if(B){ge=p.get(re),ge===void 0&&(ge=[],p.set(re,ge));let De=B.textures;if(ge.length!==De.length||ge[0]!==s.COLOR_ATTACHMENT0){for(let Ne=0,ot=De.length;Ne<ot;Ne++)ge[Ne]=s.COLOR_ATTACHMENT0+Ne;ge.length=De.length,Ce=!0}}else ge[0]!==s.BACK&&(ge[0]=s.BACK,Ce=!0);Ce&&s.drawBuffers(ge)}function xe(B){return x!==B?(s.useProgram(B),x=B,!0):!1}let Z={[Xr]:s.FUNC_ADD,[Pm]:s.FUNC_SUBTRACT,[Im]:s.FUNC_REVERSE_SUBTRACT};Z[Lm]=s.MIN,Z[Dm]=s.MAX;let Y={[Nm]:s.ZERO,[Fm]:s.ONE,[Um]:s.SRC_COLOR,[Ld]:s.SRC_ALPHA,[Gm]:s.SRC_ALPHA_SATURATE,[km]:s.DST_COLOR,[Bm]:s.DST_ALPHA,[Om]:s.ONE_MINUS_SRC_COLOR,[Dd]:s.ONE_MINUS_SRC_ALPHA,[Hm]:s.ONE_MINUS_DST_COLOR,[zm]:s.ONE_MINUS_DST_ALPHA,[Vm]:s.CONSTANT_COLOR,[Wm]:s.ONE_MINUS_CONSTANT_COLOR,[Xm]:s.CONSTANT_ALPHA,[qm]:s.ONE_MINUS_CONSTANT_ALPHA};function Q(B,re,ge,Ce,De,Ne,ot,_e,lt,Ge){if(B===Wr){f===!0&&(Oe(s.BLEND),f=!1);return}if(f===!1&&(pe(s.BLEND),f=!0),B!==Cm){if(B!==g||Ge!==R){if((S!==Xr||E!==Xr)&&(s.blendEquation(s.FUNC_ADD),S=Xr,E=Xr),Ge)switch(B){case Qa:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ji:s.blendFunc(s.ONE,s.ONE);break;case Pd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Id:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:yt("WebGLState: Invalid blending: ",B);break}else switch(B){case Qa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ji:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Pd:yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Id:yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yt("WebGLState: Invalid blending: ",B);break}y=null,M=null,T=null,_=null,b.set(0,0,0),P=0,g=B,R=Ge}return}De=De||re,Ne=Ne||ge,ot=ot||Ce,(re!==S||De!==E)&&(s.blendEquationSeparate(Z[re],Z[De]),S=re,E=De),(ge!==y||Ce!==M||Ne!==T||ot!==_)&&(s.blendFuncSeparate(Y[ge],Y[Ce],Y[Ne],Y[ot]),y=ge,M=Ce,T=Ne,_=ot),(_e.equals(b)===!1||lt!==P)&&(s.blendColor(_e.r,_e.g,_e.b,lt),b.copy(_e),P=lt),g=B,R=!1}function ve(B,re){B.side===yi?Oe(s.CULL_FACE):pe(s.CULL_FACE);let ge=B.side===di;re&&(ge=!ge),de(ge),B.blending===Qa&&B.transparent===!1?Q(Wr):Q(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ce=B.stencilWrite;o.setTest(Ce),Ce&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Je(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?pe(s.SAMPLE_ALPHA_TO_COVERAGE):Oe(s.SAMPLE_ALPHA_TO_COVERAGE)}function de(B){C!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),C=B)}function Ue(B){B!==wm?(pe(s.CULL_FACE),B!==U&&(B===Cd?s.cullFace(s.BACK):B===Am?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Oe(s.CULL_FACE),U=B}function We(B){B!==I&&(k&&s.lineWidth(B),I=B)}function Je(B,re,ge){B?(pe(s.POLYGON_OFFSET_FILL),(L!==re||G!==ge)&&(L=re,G=ge,a.getReversed()&&(re=-re,ge=-ge),s.polygonOffset(re,ge))):Oe(s.POLYGON_OFFSET_FILL)}function ct(B){B?pe(s.SCISSOR_TEST):Oe(s.SCISSOR_TEST)}function xt(B){B===void 0&&(B=s.TEXTURE0+X-1),te!==B&&(s.activeTexture(B),te=B)}function W(B,re,ge){ge===void 0&&(te===null?ge=s.TEXTURE0+X-1:ge=te);let Ce=Me[ge];Ce===void 0&&(Ce={type:void 0,texture:void 0},Me[ge]=Ce),(Ce.type!==B||Ce.texture!==re)&&(te!==ge&&(s.activeTexture(ge),te=ge),s.bindTexture(B,re||He[B]),Ce.type=B,Ce.texture=re)}function Lt(){let B=Me[te];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Mt(){try{s.compressedTexImage2D(...arguments)}catch(B){yt("WebGLState:",B)}}function Tt(){try{s.compressedTexImage3D(...arguments)}catch(B){yt("WebGLState:",B)}}function we(){try{s.texSubImage2D(...arguments)}catch(B){yt("WebGLState:",B)}}function Wt(){try{s.texSubImage3D(...arguments)}catch(B){yt("WebGLState:",B)}}function ut(){try{s.compressedTexSubImage2D(...arguments)}catch(B){yt("WebGLState:",B)}}function Qe(){try{s.compressedTexSubImage3D(...arguments)}catch(B){yt("WebGLState:",B)}}function N(){try{s.texStorage2D(...arguments)}catch(B){yt("WebGLState:",B)}}function w(){try{s.texStorage3D(...arguments)}catch(B){yt("WebGLState:",B)}}function j(){try{s.texImage2D(...arguments)}catch(B){yt("WebGLState:",B)}}function be(){try{s.texImage3D(...arguments)}catch(B){yt("WebGLState:",B)}}function fe(B){return d[B]!==void 0?d[B]:s.getParameter(B)}function Le(B,re){d[B]!==re&&(s.pixelStorei(B,re),d[B]=re)}function Fe(B){V.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),V.copy(B))}function le(B){he.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),he.copy(B))}function q(B,re){let ge=c.get(re);ge===void 0&&(ge=new WeakMap,c.set(re,ge));let Ce=ge.get(B);Ce===void 0&&(Ce=s.getUniformBlockIndex(re,B.name),s.uniformBlockBinding(re,Ce,Ce),ge.set(B,Ce))}function Pe(B,re,ge){let De=c.get(re).get(B);l[De]!==ge&&(s.bindBufferBase(s.UNIFORM_BUFFER,De,ge),l[De]=ge)}function Ke(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},te=null,Me={},h={},l={},p=new WeakMap,m=[],x=null,f=!1,g=null,S=null,y=null,M=null,E=null,T=null,_=null,b=new Et(0,0,0),P=0,R=!1,C=null,U=null,I=null,L=null,G=null,V.set(0,0,s.canvas.width,s.canvas.height),he.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:Oe,bindFramebuffer:St,getBoundFramebuffer:it,drawBuffers:at,useProgram:xe,setBlending:Q,setMaterial:ve,setFlipSided:de,setCullFace:Ue,setLineWidth:We,setPolygonOffset:Je,setScissorTest:ct,activeTexture:xt,bindTexture:W,unbindTexture:Lt,compressedTexImage2D:Mt,compressedTexImage3D:Tt,texImage2D:j,texImage3D:be,pixelStorei:Le,getParameter:fe,updateUBOMapping:q,uniformBlockBinding:Pe,texStorage2D:N,texStorage3D:w,texSubImage2D:we,texSubImage3D:Wt,compressedTexSubImage2D:ut,compressedTexSubImage3D:Qe,scissor:Fe,viewport:le,reset:Ke}}function K2(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,u=new WeakMap,d=new Set,h,p=new WeakMap,m=new Set,x=new FinalizationRegistry(N=>m.delete(N)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,w){return f?new OffscreenCanvas(N,w):qo("canvas")}function S(N,w,j){let be=1,fe=Qe(N);if((fe.width>j||fe.height>j)&&(be=j/Math.max(fe.width,fe.height)),be<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Le=Math.floor(be*fe.width),Fe=Math.floor(be*fe.height);h===void 0&&(h=g(Le,Fe));let le=w?g(Le,Fe):h;return le.width=Le,le.height=Fe,le.getContext("2d").drawImage(N,0,0,Le,Fe),vt("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+Le+"x"+Fe+")."),le}else return"data"in N&&vt("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),N;return N}function y(N){return N.type===fi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function M(N){s.generateMipmap(N)}function E(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(N,w,j,be,fe,Le=!1){if(N!==null){if(s[N]!==void 0)return s[N];vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Fe;be&&(Fe=e.get("EXT_texture_norm16"),Fe||vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=w;if(w===s.RED&&(j===s.FLOAT&&(le=s.R32F),j===s.HALF_FLOAT&&(le=s.R16F),j===s.UNSIGNED_BYTE&&(le=s.R8),j===s.UNSIGNED_SHORT&&Fe&&(le=Fe.R16_EXT),j===s.SHORT&&Fe&&(le=Fe.R16_SNORM_EXT)),w===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(le=s.R8UI),j===s.UNSIGNED_SHORT&&(le=s.R16UI),j===s.UNSIGNED_INT&&(le=s.R32UI),j===s.BYTE&&(le=s.R8I),j===s.SHORT&&(le=s.R16I),j===s.INT&&(le=s.R32I)),w===s.RG&&(j===s.FLOAT&&(le=s.RG32F),j===s.HALF_FLOAT&&(le=s.RG16F),j===s.UNSIGNED_BYTE&&(le=s.RG8),j===s.UNSIGNED_SHORT&&Fe&&(le=Fe.RG16_EXT),j===s.SHORT&&Fe&&(le=Fe.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(le=s.RG8UI),j===s.UNSIGNED_SHORT&&(le=s.RG16UI),j===s.UNSIGNED_INT&&(le=s.RG32UI),j===s.BYTE&&(le=s.RG8I),j===s.SHORT&&(le=s.RG16I),j===s.INT&&(le=s.RG32I)),w===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(le=s.RGB8UI),j===s.UNSIGNED_SHORT&&(le=s.RGB16UI),j===s.UNSIGNED_INT&&(le=s.RGB32UI),j===s.BYTE&&(le=s.RGB8I),j===s.SHORT&&(le=s.RGB16I),j===s.INT&&(le=s.RGB32I)),w===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(le=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(le=s.RGBA16UI),j===s.UNSIGNED_INT&&(le=s.RGBA32UI),j===s.BYTE&&(le=s.RGBA8I),j===s.SHORT&&(le=s.RGBA16I),j===s.INT&&(le=s.RGBA32I)),w===s.RGB&&(j===s.UNSIGNED_SHORT&&Fe&&(le=Fe.RGB16_EXT),j===s.SHORT&&Fe&&(le=Fe.RGB16_SNORM_EXT),j===s.UNSIGNED_INT_5_9_9_9_REV&&(le=s.RGB9_E5),j===s.UNSIGNED_INT_10F_11F_11F_REV&&(le=s.R11F_G11F_B10F)),w===s.RGBA){let q=Le?Xo:Ot.getTransfer(fe);j===s.FLOAT&&(le=s.RGBA32F),j===s.HALF_FLOAT&&(le=s.RGBA16F),j===s.UNSIGNED_BYTE&&(le=q===$t?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT&&Fe&&(le=Fe.RGBA16_EXT),j===s.SHORT&&Fe&&(le=Fe.RGBA16_SNORM_EXT),j===s.UNSIGNED_SHORT_4_4_4_4&&(le=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(le=s.RGB5_A1)}return(le===s.R16F||le===s.R32F||le===s.RG16F||le===s.RG32F||le===s.RGBA16F||le===s.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function _(N,w){let j;return N?w===null||w===cs||w===$r?j=s.DEPTH24_STENCIL8:w===fi?j=s.DEPTH32F_STENCIL8:w===eo&&(j=s.DEPTH24_STENCIL8,vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===cs||w===$r?j=s.DEPTH_COMPONENT24:w===fi?j=s.DEPTH_COMPONENT32F:w===eo&&(j=s.DEPTH_COMPONENT16),j}function b(N,w){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==_n&&N.minFilter!==Kn?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function P(N){let w=new WeakRef(N);n.get(N).__ref=w,m.add(w),x.register(N,w,w)}function R(N){let w=n.get(N).__ref;w!==void 0&&(m.delete(w),x.unregister(w))}function C(N){I(N.target)}function U(N){L(N.target)}function I(N){N.removeEventListener("dispose",C),R(N),X(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&d.delete(N)}function L(N){N.removeEventListener("dispose",U),R(N),ee(N)}function G(){for(let N of m){let w=N.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):I(w))}m.clear(),d.clear()}function X(N){let w=n.get(N);if(w.__webglInit===void 0)return;let j=N.source,be=p.get(j);if(be){let fe=be[w.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&k(N),Object.keys(be).length===0&&p.delete(j)}n.remove(N)}function k(N){let w=n.get(N);s.deleteTexture(w.__webglTexture);let j=N.source,be=p.get(j);delete be[w.__cacheKey],a.memory.textures--}function ee(N){let w=n.get(N);w.__depthDisposeCallback&&w.__depthDisposeCallback();let j=N.depthTexture;if(j&&j.renderTarget===N&&I(j),N.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(w.__webglFramebuffer[fe]))for(let Le=0;Le<w.__webglFramebuffer[fe].length;Le++)s.deleteFramebuffer(w.__webglFramebuffer[fe][Le]);else s.deleteFramebuffer(w.__webglFramebuffer[fe]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[fe])}else{if(Array.isArray(w.__webglFramebuffer))for(let fe=0;fe<w.__webglFramebuffer.length;fe++)s.deleteFramebuffer(w.__webglFramebuffer[fe]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let fe=0;fe<w.__webglColorRenderbuffer.length;fe++)w.__webglColorRenderbuffer[fe]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[fe]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let be=N.textures;for(let fe=0,Le=be.length;fe<Le;fe++){let Fe=n.get(be[fe]);Fe.__webglTexture&&(s.deleteTexture(Fe.__webglTexture),a.memory.textures--),n.remove(be[fe])}n.remove(N)}let K=0;function te(){K=0}function Me(){return K}function ae(N){K=N}function ke(){let N=K;return N>=i.maxTextures&&vt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),K+=1,N}function V(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.mipmapsAutoUpdate),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function he(N,w){let j=n.get(N);if(N.isVideoTexture&&Wt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&j.__version!==N.version){let be=N.image;if(be===null)vt("WebGLRenderer: Texture marked for update but no image data found.");else if(be.complete===!1)vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Q(j,N,w);return}}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+w)}function Se(N,w){let j=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){Q(j,N,w);return}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+w)}function He(N,w){let j=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){Q(j,N,w);return}t.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+w)}function pe(N,w){let j=n.get(N);if(N.version>0&&j.__version!==N.version){ve(j,N,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+w)}let Oe={[kc]:s.REPEAT,[xs]:s.CLAMP_TO_EDGE,[Hc]:s.MIRRORED_REPEAT},St={[_n]:s.NEAREST,[gu]:s.NEAREST_MIPMAP_NEAREST,[Gd]:s.NEAREST_MIPMAP_LINEAR,[Kn]:s.LINEAR,[Zm]:s.LINEAR_MIPMAP_NEAREST,[Yr]:s.LINEAR_MIPMAP_LINEAR},it={[Qm]:s.NEVER,[Kd]:s.ALWAYS,[e0]:s.LESS,[Zd]:s.LEQUAL,[t0]:s.EQUAL,[Jd]:s.GEQUAL,[n0]:s.GREATER,[i0]:s.NOTEQUAL};function at(N,w){let j=w.magFilter,be=w.minFilter;if(w.type===fi&&w.format!==ys&&w.format!==Ps&&e.has("OES_texture_float_linear")===!1&&((j!==_n||be!==_n&&be!==gu)&&vs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=_n,be=be!==_n&&be!==Kn&&w.mipmaps.length>0?gu:_n),s.texParameteri(N,s.TEXTURE_WRAP_S,Oe[w.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,Oe[w.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,Oe[w.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,St[j]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,St[be]),w.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,it[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===_n||w.minFilter!==Gd&&w.minFilter!==Yr||w.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let fe=e.get("EXT_texture_filter_anisotropic");s.texParameterf(N,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function xe(N,w){let j=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",C),P(w));let be=w.source,fe=p.get(be);fe===void 0&&(fe={},p.set(be,fe));let Le=V(w);if(Le!==N.__cacheKey){fe[Le]===void 0&&(fe[Le]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,j=!0),fe[Le].usedTimes++;let Fe=fe[N.__cacheKey];Fe!==void 0&&(fe[N.__cacheKey].usedTimes--,Fe.usedTimes===0&&k(w)),N.__cacheKey=Le,N.__webglTexture=fe[Le].texture}return j}function Z(N,w,j){return Math.floor(Math.floor(N/j)/w)}function Y(N,w,j,be){let Le=N.updateRanges;if(Le.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,j,be,w.data);else{Le.sort((Ke,B)=>Ke.start-B.start);let Fe=0;for(let Ke=1;Ke<Le.length;Ke++){let B=Le[Fe],re=Le[Ke],ge=B.start+B.count,Ce=Z(re.start,w.width,4),De=Z(B.start,w.width,4);re.start<=ge+1&&Ce===De&&Z(re.start+re.count-1,w.width,4)===Ce?B.count=Math.max(B.count,re.start+re.count-B.start):(++Fe,Le[Fe]=re)}Le.length=Fe+1;let le=t.getParameter(s.UNPACK_ROW_LENGTH),q=t.getParameter(s.UNPACK_SKIP_PIXELS),Pe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let Ke=0,B=Le.length;Ke<B;Ke++){let re=Le[Ke],ge=Math.floor(re.start/4),Ce=Math.ceil(re.count/4),De=ge%w.width,Ne=Math.floor(ge/w.width),ot=Ce,_e=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,De),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(s.TEXTURE_2D,0,De,Ne,ot,_e,j,be,w.data)}N.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,le),t.pixelStorei(s.UNPACK_SKIP_PIXELS,q),t.pixelStorei(s.UNPACK_SKIP_ROWS,Pe)}}function Q(N,w,j){let be=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(be=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(be=s.TEXTURE_3D);let fe=xe(N,w),Le=w.source;t.bindTexture(be,N.__webglTexture,s.TEXTURE0+j);let Fe=n.get(Le);if(Le.version!==Fe.__version||fe===!0){if(t.activeTexture(s.TEXTURE0+j),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let _e=Ot.getPrimaries(Ot.workingColorSpace),lt=w.colorSpace===Qs?null:Ot.getPrimaries(w.colorSpace),Ge=w.colorSpace===Qs||_e===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let q=S(w.image,!1,i.maxTextureSize);q=ut(w,q);let Pe=r.convert(w.format,w.colorSpace),Ke=r.convert(w.type),B=T(w.internalFormat,Pe,Ke,w.normalized,w.colorSpace,w.isVideoTexture);at(be,w);let re,ge=w.mipmaps,Ce=w.isVideoTexture!==!0,De=Fe.__version===void 0||fe===!0,Ne=Le.dataReady,ot=b(w,q);if(w.isDepthTexture)B=_(w.format===Ps,w.type),De&&(Ce?t.texStorage2D(s.TEXTURE_2D,1,B,q.width,q.height):t.texImage2D(s.TEXTURE_2D,0,B,q.width,q.height,0,Pe,Ke,null));else if(w.isDataTexture)if(ge.length>0){Ce&&De&&t.texStorage2D(s.TEXTURE_2D,ot,B,ge[0].width,ge[0].height);for(let _e=0,lt=ge.length;_e<lt;_e++)re=ge[_e],Ce?Ne&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,re.width,re.height,Pe,Ke,re.data):t.texImage2D(s.TEXTURE_2D,_e,B,re.width,re.height,0,Pe,Ke,re.data);w.generateMipmaps=!1}else Ce?(De&&t.texStorage2D(s.TEXTURE_2D,ot,B,q.width,q.height),Ne&&Y(w,q,Pe,Ke)):t.texImage2D(s.TEXTURE_2D,0,B,q.width,q.height,0,Pe,Ke,q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ce&&De&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ot,B,ge[0].width,ge[0].height,q.depth);for(let _e=0,lt=ge.length;_e<lt;_e++)if(re=ge[_e],w.format!==hs)if(Pe!==null)if(Ce){if(Ne)if(w.layerUpdates.size>0){let Ge=lf(re.width,re.height,w.format,w.type);for(let Ve of w.layerUpdates){let rt=re.data.subarray(Ve*Ge/re.data.BYTES_PER_ELEMENT,(Ve+1)*Ge/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,Ve,re.width,re.height,1,Pe,rt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,re.width,re.height,q.depth,Pe,re.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,_e,B,re.width,re.height,q.depth,0,re.data,0,0);else vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?Ne&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,re.width,re.height,q.depth,Pe,Ke,re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,_e,B,re.width,re.height,q.depth,0,Pe,Ke,re.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ce&&De&&t.texStorage2D(s.TEXTURE_2D,ot,B,ge[0].width,ge[0].height);for(let _e=0,lt=ge.length;_e<lt;_e++)re=ge[_e],w.format!==hs?Pe!==null?Ce?Ne&&t.compressedTexSubImage2D(s.TEXTURE_2D,_e,0,0,re.width,re.height,Pe,re.data):t.compressedTexImage2D(s.TEXTURE_2D,_e,B,re.width,re.height,0,re.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?Ne&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,re.width,re.height,Pe,Ke,re.data):t.texImage2D(s.TEXTURE_2D,_e,B,re.width,re.height,0,Pe,Ke,re.data)}else if(w.isDataArrayTexture)if(Ce){if(De&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ot,B,q.width,q.height,q.depth),Ne)if(w.layerUpdates.size>0){let _e=lf(q.width,q.height,w.format,w.type);for(let lt of w.layerUpdates){let Ge=q.data.subarray(lt*_e/q.data.BYTES_PER_ELEMENT,(lt+1)*_e/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,lt,q.width,q.height,1,Pe,Ke,Ge)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,Pe,Ke,q.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,B,q.width,q.height,q.depth,0,Pe,Ke,q.data);else if(w.isData3DTexture)Ce?(De&&t.texStorage3D(s.TEXTURE_3D,ot,B,q.width,q.height,q.depth),Ne&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,Pe,Ke,q.data)):t.texImage3D(s.TEXTURE_3D,0,B,q.width,q.height,q.depth,0,Pe,Ke,q.data);else if(w.isFramebufferTexture){if(De)if(Ce)t.texStorage2D(s.TEXTURE_2D,ot,B,q.width,q.height);else{let _e=q.width,lt=q.height;for(let Ge=0;Ge<ot;Ge++)t.texImage2D(s.TEXTURE_2D,Ge,B,_e,lt,0,Pe,Ke,null),_e>>=1,lt>>=1}}else if(w.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let _e=s.canvas;if(_e.getAttribute("content")!=="drawable"&&_e.setAttribute("content","drawable"),q.hasAttribute("drawable")||q.setAttribute("drawable",""),q.parentNode!==_e){_e.appendChild(q),d.add(w),_e.onpaint=rt=>{let At=rt.changedElements;for(let Zt of d)At.includes(Zt.image)&&(Zt.needsUpdate=!0)},_e.requestPaint();return}let lt;try{lt=_e.getElementImageDefaultSize(q)}catch(rt){if(rt.name!=="InvalidStateError")throw rt;_e.requestPaint();return}let Ge=Math.ceil(lt.width),Ve=Math.ceil(lt.height);if(Ge===0||Ve===0)return;(De||N.__width!==Ge||N.__height!==Ve)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ge,Ve,0,s.RGBA,s.UNSIGNED_BYTE,null),N.__width=Ge,N.__height=Ve),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,q,{width:Ge,height:Ve}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ge.length>0){if(Ce&&De){let _e=Qe(ge[0]);t.texStorage2D(s.TEXTURE_2D,ot,B,_e.width,_e.height)}for(let _e=0,lt=ge.length;_e<lt;_e++)re=ge[_e],Ce?Ne&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Pe,Ke,re):t.texImage2D(s.TEXTURE_2D,_e,B,Pe,Ke,re);w.generateMipmaps=!1}else if(Ce){if(De){let _e=Qe(q);t.texStorage2D(s.TEXTURE_2D,ot,B,_e.width,_e.height)}Ne&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Pe,Ke,q)}else t.texImage2D(s.TEXTURE_2D,0,B,Pe,Ke,q);y(w)&&w.mipmapsAutoUpdate===!0&&M(be),Fe.__version=Le.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function ve(N,w,j){if(w.image.length!==6)return;let be=xe(N,w),fe=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+j);let Le=n.get(fe);if(fe.version!==Le.__version||be===!0){t.activeTexture(s.TEXTURE0+j);let Fe=Ot.getPrimaries(Ot.workingColorSpace),le=w.colorSpace===Qs?null:Ot.getPrimaries(w.colorSpace),q=w.colorSpace===Qs||Fe===le?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let Pe=w.isCompressedTexture||w.image[0].isCompressedTexture,Ke=w.image[0]&&w.image[0].isDataTexture,B=[];for(let Ve=0;Ve<6;Ve++)!Pe&&!Ke?B[Ve]=S(w.image[Ve],!0,i.maxCubemapSize):B[Ve]=Ke?w.image[Ve].image:w.image[Ve],B[Ve]=ut(w,B[Ve]);let re=B[0],ge=r.convert(w.format,w.colorSpace),Ce=r.convert(w.type),De=T(w.internalFormat,ge,Ce,w.normalized,w.colorSpace),Ne=w.isVideoTexture!==!0,ot=Le.__version===void 0||be===!0,_e=fe.dataReady,lt=b(w,re);at(s.TEXTURE_CUBE_MAP,w);let Ge;if(w.isDepthTexture){if(De=_(w.format===Ps,w.type),ot)if(Ne)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,De,re.width,re.height);else for(let Ve=0;Ve<6;Ve++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,De,re.width,re.height,0,ge,Ce,null)}else if(Pe){Ne&&ot&&t.texStorage2D(s.TEXTURE_CUBE_MAP,lt,De,re.width,re.height);for(let Ve=0;Ve<6;Ve++){Ge=B[Ve].mipmaps;for(let rt=0;rt<Ge.length;rt++){let At=Ge[rt];w.format!==hs?ge!==null?Ne?_e&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,rt,0,0,At.width,At.height,ge,At.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,rt,De,At.width,At.height,0,At.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,rt,0,0,At.width,At.height,ge,Ce,At.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,rt,De,At.width,At.height,0,ge,Ce,At.data)}}}else{if(Ge=w.mipmaps,Ne&&ot){Ge.length>0&&lt++;let Ve=Qe(B[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,lt,De,Ve.width,Ve.height)}for(let Ve=0;Ve<6;Ve++)if(Ke){Ne?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,B[Ve].width,B[Ve].height,ge,Ce,B[Ve].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,De,B[Ve].width,B[Ve].height,0,ge,Ce,B[Ve].data);for(let rt=0;rt<Ge.length;rt++){let Zt=Ge[rt].image[Ve].image;Ne?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,rt+1,0,0,Zt.width,Zt.height,ge,Ce,Zt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,rt+1,De,Zt.width,Zt.height,0,ge,Ce,Zt.data)}}else{Ne?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,ge,Ce,B[Ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,De,ge,Ce,B[Ve]);for(let rt=0;rt<Ge.length;rt++){let At=Ge[rt];Ne?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,rt+1,0,0,ge,Ce,At.image[Ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,rt+1,De,ge,Ce,At.image[Ve])}}}y(w)&&w.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),Le.__version=fe.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function de(N,w,j,be,fe,Le){let Fe=r.convert(j.format,j.colorSpace),le=r.convert(j.type),q=T(j.internalFormat,Fe,le,j.normalized,j.colorSpace),Pe=n.get(w),Ke=n.get(j);if(Ke.__renderTarget=w,!Pe.__hasExternalTextures){let B=Math.max(1,w.width>>Le),re=Math.max(1,w.height>>Le);fe===s.TEXTURE_3D||fe===s.TEXTURE_2D_ARRAY?t.texImage3D(fe,Le,q,B,re,w.depth,0,Fe,le,null):t.texImage2D(fe,Le,q,B,re,0,Fe,le,null)}t.bindFramebuffer(s.FRAMEBUFFER,N),we(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,be,fe,Ke.__webglTexture,0,Tt(w)):(fe===s.TEXTURE_2D||fe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,be,fe,Ke.__webglTexture,Le),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ue(N,w,j){if(s.bindRenderbuffer(s.RENDERBUFFER,N),w.depthBuffer){let be=w.depthTexture,fe=be&&be.isDepthTexture?be.type:null,Le=_(w.stencilBuffer,fe),Fe=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;we(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Tt(w),Le,w.width,w.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt(w),Le,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Le,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Fe,s.RENDERBUFFER,N)}else{let be=w.textures;for(let fe=0;fe<be.length;fe++){let Le=be[fe],Fe=r.convert(Le.format,Le.colorSpace),le=r.convert(Le.type),q=T(Le.internalFormat,Fe,le,Le.normalized,Le.colorSpace);we(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Tt(w),q,w.width,w.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt(w),q,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,q,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function We(N,w,j){let be=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let fe=n.get(w.depthTexture);fe.__renderTarget=w;let Le=be?w.depthTexture.image[0]:w.depthTexture.image;(!fe.__webglTexture||Le.width!==w.width||Le.height!==w.height)&&(Le.width=w.width,Le.height=w.height,w.depthTexture.needsUpdate=!0),be?pe(w.depthTexture,0):he(w.depthTexture,0);let Fe=fe.__webglTexture,le=Tt(w),q=be?s.TEXTURE_CUBE_MAP_POSITIVE_X+j:s.TEXTURE_2D,Pe=w.depthTexture.format===Ps?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===ys)we(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pe,q,Fe,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,Pe,q,Fe,0);else if(w.depthTexture.format===Ps)we(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pe,q,Fe,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,Pe,q,Fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(N){let w=n.get(N),j=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let be=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),be){let fe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,be.removeEventListener("dispose",fe)};be.addEventListener("dispose",fe),w.__depthDisposeCallback=fe}w.__boundDepthTexture=be}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(j)for(let be=0;be<6;be++)We(w.__webglFramebuffer[be],N,be);else N.texture.mipmaps.length>0?We(w.__webglFramebuffer[0],N,0):We(w.__webglFramebuffer,N,0);else if(j){w.__webglDepthbuffer=[];for(let be=0;be<6;be++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[be]),w.__webglDepthbuffer[be]===void 0)w.__webglDepthbuffer[be]=s.createRenderbuffer(),Ue(w.__webglDepthbuffer[be],N,!1);else{let fe=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=w.__webglDepthbuffer[be];s.bindRenderbuffer(s.RENDERBUFFER,Le),s.framebufferRenderbuffer(s.FRAMEBUFFER,fe,s.RENDERBUFFER,Le)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Ue(w.__webglDepthbuffer,N,!1);else{let fe=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Le),s.framebufferRenderbuffer(s.FRAMEBUFFER,fe,s.RENDERBUFFER,Le)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ct(N,w,j){let be=n.get(N);w!==void 0&&de(be.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&Je(N)}function xt(N){let w=N.texture,j=n.get(N),be=n.get(w);N.addEventListener("dispose",U),P(N);let fe=N.textures,Le=N.isWebGLCubeRenderTarget===!0,Fe=fe.length>1;if(Fe||(be.__webglTexture===void 0&&(be.__webglTexture=s.createTexture()),be.__version=w.version,a.memory.textures++),Le){j.__webglFramebuffer=[];for(let le=0;le<6;le++)if(w.mipmaps.length>0){j.__webglFramebuffer[le]=[];for(let q=0;q<w.mipmaps.length;q++)j.__webglFramebuffer[le][q]=s.createFramebuffer()}else j.__webglFramebuffer[le]=s.createFramebuffer()}else{if(w.mipmaps.length>0){j.__webglFramebuffer=[];for(let le=0;le<w.mipmaps.length;le++)j.__webglFramebuffer[le]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(Fe)for(let le=0,q=fe.length;le<q;le++){let Pe=n.get(fe[le]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=s.createTexture(),a.memory.textures++)}if(N.samples>0&&we(N)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let le=0;le<fe.length;le++){let q=fe[le];j.__webglColorRenderbuffer[le]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[le]);let Pe=r.convert(q.format,q.colorSpace),Ke=r.convert(q.type),B=T(q.internalFormat,Pe,Ke,q.normalized,q.colorSpace,N.isXRRenderTarget===!0),re=Tt(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,re,B,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,j.__webglColorRenderbuffer[le])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),Ue(j.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Le){t.bindTexture(s.TEXTURE_CUBE_MAP,be.__webglTexture),at(s.TEXTURE_CUBE_MAP,w);for(let le=0;le<6;le++)if(w.mipmaps.length>0)for(let q=0;q<w.mipmaps.length;q++)de(j.__webglFramebuffer[le][q],N,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,q);else de(j.__webglFramebuffer[le],N,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);y(w)?M(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Fe){for(let le=0,q=fe.length;le<q;le++){let Pe=fe[le],Ke=n.get(Pe),B=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(B=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(B,Ke.__webglTexture),at(B,Pe),de(j.__webglFramebuffer,N,Pe,s.COLOR_ATTACHMENT0+le,B,0),y(Pe)&&M(B)}t.unbindTexture()}else{let le=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(le=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(le,be.__webglTexture),at(le,w),w.mipmaps.length>0)for(let q=0;q<w.mipmaps.length;q++)de(j.__webglFramebuffer[q],N,w,s.COLOR_ATTACHMENT0,le,q);else de(j.__webglFramebuffer,N,w,s.COLOR_ATTACHMENT0,le,0);y(w)?M(le):w.mipmaps.length>0&&s.texParameteri(le,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Je(N)}function W(N){let w=N.textures;for(let j=0,be=w.length;j<be;j++){let fe=w[j];if(y(fe)&&fe.mipmapsAutoUpdate===!0){let Le=E(N),Fe=n.get(fe).__webglTexture;t.bindTexture(Le,Fe),M(Le),t.unbindTexture()}}}let Lt=[];function Mt(N){if(N.samples>0){if(we(N)===!1){let w=N.textures,j=N.width,be=N.height,fe=s.COLOR_BUFFER_BIT,Le=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Fe=n.get(N),le=w.length>1;if(le)for(let Pe=0;Pe<w.length;Pe++)t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Pe=0;Pe<w.length;Pe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(fe|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(fe|=s.STENCIL_BUFFER_BIT)),le){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Fe.__webglColorRenderbuffer[Pe]);let Ke=n.get(w[Pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ke,0)}s.blitFramebuffer(0,0,j,be,0,0,j,be,fe,s.NEAREST),l===!0&&(Lt.length=0,Lt.push(s.COLOR_ATTACHMENT0+Pe),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Lt.push(Le),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),le)for(let Pe=0;Pe<w.length;Pe++){t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,Fe.__webglColorRenderbuffer[Pe]);let Ke=n.get(w[Pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,Ke,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let w=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Tt(N){return Math.min(i.maxSamples,N.samples)}function we(N){let w=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Wt(N){let w=a.render.frame;u.get(N)!==w&&(u.set(N,w),N.update())}function ut(N,w){let j=N.colorSpace,be=N.format,fe=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||j!==Wo&&j!==Qs&&(Ot.getTransfer(j)===$t?(be!==hs||fe!==Mi)&&vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yt("WebGLTextures: Unsupported texture color space:",j)),w}function Qe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=ke,this.resetTextureUnits=te,this.getTextureUnits=Me,this.setTextureUnits=ae,this.setTexture2D=he,this.setTexture2DArray=Se,this.setTexture3D=He,this.setTextureCube=pe,this.rebindTextures=ct,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=de,this.useMultisampledRTT=we,this.dispose=G}function j2(s,e){function t(n,i=Qs){let r,a=Ot.getTransfer(i);if(n===Mi)return s.UNSIGNED_BYTE;if(n===xu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===vu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Xd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===qd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vd)return s.BYTE;if(n===Wd)return s.SHORT;if(n===eo)return s.UNSIGNED_SHORT;if(n===_u)return s.INT;if(n===cs)return s.UNSIGNED_INT;if(n===fi)return s.FLOAT;if(n===us)return s.HALF_FLOAT;if(n===Yd)return s.ALPHA;if(n===$d)return s.RGB;if(n===hs)return s.RGBA;if(n===ys)return s.DEPTH_COMPONENT;if(n===Ps)return s.DEPTH_STENCIL;if(n===yu)return s.RED;if(n===Mu)return s.RED_INTEGER;if(n===br)return s.RG;if(n===Su)return s.RG_INTEGER;if(n===bu)return s.RGBA_INTEGER;if(n===vl||n===yl||n===Ml||n===Sl)if(a===$t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ml)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Eu||n===Tu||n===wu||n===Au)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Eu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Au)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ru||n===Cu||n===Pu||n===Iu||n===Lu||n===bl||n===Du)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ru||n===Cu)return a===$t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pu)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Iu)return r.COMPRESSED_R11_EAC;if(n===Lu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===bl)return r.COMPRESSED_RG11_EAC;if(n===Du)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Nu||n===Fu||n===Uu||n===Ou||n===Bu||n===zu||n===ku||n===Hu||n===Gu||n===Vu||n===Wu||n===Xu||n===qu||n===Yu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nu)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fu)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uu)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ou)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bu)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zu)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ku)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hu)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gu)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vu)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wu)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xu)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qu)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yu)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$u||n===Zu||n===Ju)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$u)return a===$t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ju)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ku||n===ju||n===El||n===Qu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ku)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ju)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$r?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Q2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eS=`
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

}`,bf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Fi({vertexShader:Q2,fragmentShader:eS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ef=class extends Ms{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,m=null,x=typeof XRWebGLBinding<"u",f=new bf,g={},S=t.getContextAttributes(),y=null,M=null,E=[],T=[],_=new Re,b=null,P=null,R=new Jn;R.viewport=new en;let C=new Jn;C.viewport=new en;let U=[R,C],I=new fu,L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let he=E[V];return he===void 0&&(he=new za,E[V]=he),he.getTargetRaySpace()},this.getControllerGrip=function(V){let he=E[V];return he===void 0&&(he=new za,E[V]=he),he.getGripSpace()},this.getHand=function(V){let he=E[V];return he===void 0&&(he=new za,E[V]=he),he.getHandSpace()};function X(V){let he=T.indexOf(V.inputSource);if(he===-1)return;let Se=E[he];Se!==void 0&&(Se.update(V.inputSource,V.frame,c||a),Se.dispatchEvent({type:V.type,data:V.inputSource}))}function k(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",ee);for(let V=0;V<E.length;V++){let he=T[V];he!==null&&(T[V]=null,E[V].disconnect(he))}L=null,G=null,f.reset();for(let V in g)delete g[V];if(e.setRenderTarget(y),p=null,h=null,d=null,i=null,M=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),P!==null){let V=P.camera;V.fov=P.fov,V.zoom=P.zoom,V.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",k),i.addEventListener("inputsourceschange",ee),S.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,He=null,pe=null;S.depth&&(pe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=S.stencil?Ps:ys,He=S.stencil?$r:cs);let Oe={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Oe),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Li(h.textureWidth,h.textureHeight,{format:hs,type:Mi,depthTexture:new Js(h.textureWidth,h.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Se={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,Se),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Li(p.framebufferWidth,p.framebufferHeight,{format:hs,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ke.setContext(i),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function ee(V){for(let he=0;he<V.removed.length;he++){let Se=V.removed[he],He=T.indexOf(Se);He>=0&&(T[He]=null,E[He].disconnect(Se))}for(let he=0;he<V.added.length;he++){let Se=V.added[he],He=T.indexOf(Se);if(He===-1){for(let Oe=0;Oe<E.length;Oe++)if(Oe>=T.length){T.push(Se),He=Oe;break}else if(T[Oe]===null){T[Oe]=Se,He=Oe;break}if(He===-1)break}let pe=E[He];pe&&pe.connect(Se)}}function K(V,he){he===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(he.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let he=V.near,Se=V.far;f.texture!==null&&(f.depthNear>0&&(he=f.depthNear),f.depthFar>0&&(Se=f.depthFar)),I.near=C.near=R.near=he,I.far=C.far=R.far=Se,(L!==I.near||G!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),L=I.near,G=I.far),I.layers.mask=V.layers.mask|6,R.layers.mask=I.layers.mask&-5,C.layers.mask=I.layers.mask&-3;let He=V.parent,pe=I.cameras;K(I,He);for(let Oe=0;Oe<pe.length;Oe++)K(pe[Oe],He);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&V.isPerspectiveCamera&&(P={camera:V,fov:V.fov,zoom:V.zoom}),te(V,I,He)};function te(V,he,Se){Se===null?V.matrix.copy(he.matrixWorld):(V.matrix.copy(Se.matrixWorld),V.matrix.invert(),V.matrix.multiply(he.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(he.projectionMatrix),V.projectionMatrixInverse.copy(he.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Oa*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(V){l=V,h!==null&&(h.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(I)},this.getCameraTexture=function(V){return g[V]};let Me=null;function ae(V,he){if(u=he.getViewerPose(c||a),m=he,u!==null){let Se=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let He=!1;Se.length!==I.cameras.length&&(I.cameras.length=0,He=!0);for(let it=0;it<Se.length;it++){let at=Se[it],xe=null;if(p!==null)xe=p.getViewport(at);else{let Y=d.getViewSubImage(h,at);xe=Y.viewport,it===0&&(e.setRenderTargetTextures(M,Y.colorTexture,Y.depthStencilTexture),e.setRenderTarget(M))}let Z=U[it];Z===void 0&&(Z=new Jn,Z.layers.enable(it),Z.viewport=new en,U[it]=Z),Z.matrix.fromArray(at.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(at.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(xe.x,xe.y,xe.width,xe.height),it===0&&(I.matrix.copy(Z.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),He===!0&&I.cameras.push(Z)}let pe=i.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let it=d.getDepthInformation(Se[0]);it&&it.isValid&&it.texture&&f.init(it,i.renderState)}if(pe&&pe.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let it=0;it<Se.length;it++){let at=Se[it].camera;if(at){let xe=g[at];xe||(xe=new nl,g[at]=xe);let Z=d.getCameraImage(at);xe.sourceTexture=Z}}}}for(let Se=0;Se<E.length;Se++){let He=T[Se],pe=E[Se];He!==null&&pe!==void 0&&pe.update(He,he,c||a)}Me&&Me(V,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),m=null}let ke=new B0;ke.setAnimationLoop(ae),this.setAnimationLoop=function(V){Me=V},this.dispose=function(){}}},tS=new Vt,$0=new bt;$0.set(-1,0,0,0,1,0,0,0,1);function nS(s,e){function t(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function n(f,g){g.color.getRGB(f.fogColor.value,rf(s)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function i(f,g,S,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),d(f,g)):g.isMeshPhongMaterial?(r(f,g),u(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),h(f,g),g.isMeshPhysicalMaterial&&p(f,g,M)):g.isMeshMatcapMaterial?(r(f,g),m(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),x(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,S,y):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,t(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===di&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,t(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===di&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,t(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,t(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let S=e.get(g),y=S.envMap,M=S.envMapRotation;y&&(f.envMap.value=y,f.envMapRotation.value.setFromMatrix4(tS.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply($0),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,S,y){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*S,f.scale.value=y*.5,g.map&&(f.map.value=g.map,t(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function u(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function d(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function h(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function p(f,g,S){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===di&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=S.texture,f.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,g){g.matcap&&(f.matcap.value=g.matcap)}function x(f,g){let S=e.get(g).light;f.referencePosition.value.setFromMatrixPosition(S.matrixWorld),f.nearDistance.value=S.shadow.camera.near,f.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function iS(s,e,t,n){let i={},r={};function a(S,y){let M=y.program;n.uniformBlockBinding(S,M,i[S.id])}function o(S,y){let M=i[S.id];M===void 0&&(m(S),M=l(S),i[S.id]=M,S.addEventListener("dispose",f));let E=y.program;n.updateUBOMapping(S,E);let T=e.render.frame;r[S.id]!==T&&(c(S),r[S.id]=T)}function l(S){let y=s.createBuffer(),M=S.__size,E=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,M,E),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(S){let y=i[S.id],M=S.uniforms,E=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let T=0,_=M.length;T<_;T++){let b=M[T];if(Array.isArray(b))for(let P=0,R=b.length;P<R;P++)u(b[P],T,P,E);else u(b,T,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(S,y,M,E){if(h(S,y,M,E)===!0){let T=S.__offset,_=S.value;if(Array.isArray(_)){let b=0;for(let P=0;P<_.length;P++){let R=_[P],C=x(R,!0);d(R,S.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,S.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,S.__data)}}function d(S,y,M){typeof S=="number"||typeof S=="boolean"?y[M]=S:S.isMatrix3?(y[M]=S.elements[0],y[M+1]=S.elements[1],y[M+2]=S.elements[2],y[M+3]=0,y[M+4]=S.elements[3],y[M+5]=S.elements[4],y[M+6]=S.elements[5],y[M+7]=0,y[M+8]=S.elements[6],y[M+9]=S.elements[7],y[M+10]=S.elements[8],y[M+11]=0):ArrayBuffer.isView(S)?y.set(S.subarray(0,y.length-M),M):S.toArray(y,M)}function h(S,y,M,E){let T=S.value,_=y+"_"+M;if(Array.isArray(T)){E[_]===void 0&&(E[_]=[]);let b=E[_],P=!1;for(let R=0;R<T.length;R++)p(T[R],b,R)===!0&&(P=!0);return P}return p(T,E,_)}function p(S,y,M){if(y[M]===void 0)return typeof S=="number"||typeof S=="boolean"?y[M]=S:ArrayBuffer.isView(S)?y[M]=S.slice():y[M]=S.clone(),!0;{let E=y[M];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return y[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(E.equals(S)===!1)return E.copy(S),!0}}return!1}function m(S){let y=S.uniforms,M=0,E=16;for(let _=0,b=y.length;_<b;_++){let P=Array.isArray(y[_])?y[_]:[y[_]];for(let R=0,C=P.length;R<C;R++){let U=P[R],I=Array.isArray(U.value)?U.value:[U.value],L=Array.isArray(y[_])||Array.isArray(U.value),G=M;for(let k=0,ee=I.length;k<ee;k++){let K=I[k],te=x(K,L),Me=M%E,ae=Me%te.boundary,ke=Me+ae;M+=ae,ke!==0&&E-ke<te.storage&&(M+=E-ke),k===0&&(G=M),M+=te.storage}let X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((M-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}let T=M%E;return T>0&&(M+=E-T),S.__size=M,S.__cache={},this}function x(S,y){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):vt("WebGLRenderer: Unsupported uniform value type.",S),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(S){let y=S.target;y.removeEventListener("dispose",f),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function g(){for(let S in i)s.deleteBuffer(i[S]);i={},r={}}return{bind:a,update:o,dispose:g}}var sS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Is=null;function rS(){return Is===null&&(Is=new Ko(sS,16,16,br,us),Is.name="DFG_LUT",Is.minFilter=Kn,Is.magFilter=Kn,Is.wrapS=xs,Is.wrapT=xs,Is.generateMipmaps=!1,Is.needsUpdate=!0),Is}var io=class{constructor(e={}){let{canvas:t=s0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Mi}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=p,f=new Set([bu,Su,Mu]),g=new Set([Mi,cs,eo,$r,xu,vu]),S=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,_=[],b=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,U=null,I=null,L=null,G=null;this._outputColorSpace=un;let X=0,k=0,ee=null,K=-1,te=null,Me=new en,ae=new en,ke=null,V=new Et(0),he=0,Se=t.width,He=t.height,pe=1,Oe=null,St=null,it=new en(0,0,Se,He),at=new en(0,0,Se,He),xe=!1,Z=new mr,Y=new qc,Q=!1,ve=!1,de=new Vt,Ue=new H,We=new en,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function xt(){return ee===null?pe:1}let W=n;function Lt(v,A){return t.getContext(v,A)}let Mt,Tt,we,Wt,ut,Qe,N,w,j,be,fe,Le,Fe,le,q,Pe,Ke,B,re,ge,Ce,De,Ne;try{let v={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",lt,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),W===null){let A="webgl2";if(W=Lt(A,v),W===null)throw Lt(A)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(v){throw t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),yt("WebGLRenderer: "+v.message),v}function ot(){Mt=new gM(W),Mt.init(),Ce=new j2(W,Mt),Tt=new rM(W,Mt,e,Ce),we=new J2(W,Mt),Tt.reversedDepthBuffer&&h&&we.buffers.depth.setReversed(!0),I=W.createFramebuffer(),L=W.createFramebuffer(),G=W.createFramebuffer(),Wt=new vM(W),ut=new U2,Qe=new K2(W,Mt,we,ut,Tt,Ce,Wt),N=new mM(R),w=new xx(W),De=new iM(W,w),j=new _M(W,w,Wt,De),be=new MM(W,j,w,De,Wt),B=new yM(W,Tt,Qe),q=new aM(ut),fe=new F2(R,N,Mt,Tt,De,q),Le=new nS(R,ut),Fe=new B2,le=new W2(Mt),Ke=new nM(R,N,we,be,m,l),Pe=new Z2(R,be,Tt),Ne=new iS(W,Wt,Tt,we),re=new sM(W,Mt,Wt),ge=new xM(W,Mt,Wt),Wt.programs=fe.programs,R.capabilities=Tt,R.extensions=Mt,R.properties=ut,R.renderLists=Fe,R.shadowMap=Pe,R.state=we,R.info=Wt}x!==Mi&&(P=new bM(x,t.width,t.height,o,i,r));let _e=new Ef(R,W);this.xr=_e,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let v=Mt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Mt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(v){v===void 0||v===pe||(pe=v,this.setSize(Se,He,!1))},this.getSize=function(v){return v.set(Se,He)},this.setSize=function(v,A,O=!0){if(_e.isPresenting){vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=v,He=A,t.width=Math.floor(v*pe),t.height=Math.floor(A*pe),O===!0&&(t.style.width=v+"px",t.style.height=A+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,v,A)},this.getDrawingBufferSize=function(v){return v.set(Se*pe,He*pe).floor()},this.setDrawingBufferSize=function(v,A,O){Se=v,He=A,pe=O,t.width=Math.floor(v*O),t.height=Math.floor(A*O),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,v,A)},this.setEffects=function(v){if(x===Mi){yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let A=0;A<v.length;A++)if(v[A].isOutputPass===!0){vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(Me)},this.getViewport=function(v){return v.copy(it)},this.setViewport=function(v,A,O,D){v.isVector4?it.set(v.x,v.y,v.z,v.w):it.set(v,A,O,D),we.viewport(Me.copy(it).multiplyScalar(xt()).round())},this.getScissor=function(v){return v.copy(at)},this.setScissor=function(v,A,O,D){v.isVector4?at.set(v.x,v.y,v.z,v.w):at.set(v,A,O,D),we.scissor(ae.copy(at).multiplyScalar(xt()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(v){we.setScissorTest(xe=v)},this.setOpaqueSort=function(v){Oe=v},this.setTransparentSort=function(v){St=v},this.getClearColor=function(v){return v.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(v=!0,A=!0,O=!0){let D=0;if(v){let z=!1;if(ee!==null){let me=ee.texture.format;z=f.has(me)}if(z){let me=ee.texture.type,Te=g.has(me),Ee=Ke.getClearColor(),Ie=Ke.getClearAlpha(),Ae=Ee.r,J=Ee.g,ce=Ee.b;Te?(S[0]=Ae,S[1]=J,S[2]=ce,S[3]=Ie,W.clearBufferuiv(W.COLOR,0,S)):(y[0]=Ae,y[1]=J,y[2]=ce,y[3]=Ie,W.clearBufferiv(W.COLOR,0,y))}else D|=W.COLOR_BUFFER_BIT}A&&(D|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),O&&(D|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D!==0&&W.clear(D)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),U=v},this.dispose=function(){t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),P!==null&&P.dispose(),Ke.dispose(),Fe.dispose(),le.dispose(),Qe.dispose(),ut.dispose(),N.dispose(),be.dispose(),j.dispose(),De.dispose(),Ne.dispose(),fe.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Ci),_e.removeEventListener("sessionend",_i),Vn.stop()};function lt(v){v.preventDefault(),Yo("WebGLRenderer: Context Lost."),C=!0}function Ge(){Yo("WebGLRenderer: Context Restored."),C=!1;let v=Wt.autoReset,A=Pe.enabled,O=Pe.autoUpdate,D=Pe.needsUpdate,z=Pe.type;ot(),Wt.autoReset=v,Pe.enabled=A,Pe.autoUpdate=O,Pe.needsUpdate=D,Pe.type=z}function Ve(v){yt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function rt(v){let A=v.target;A.removeEventListener("dispose",rt),At(A)}function At(v){Zt(v),ut.remove(v)}function Zt(v){let A=ut.get(v).programs;A!==void 0&&(A.forEach(function(O){fe.releaseProgram(O)}),(v.isShaderMaterial||v.isNodeMaterial)&&fe.releaseShaderCache(v))}this.renderBufferDirect=function(v,A,O,D,z,me){A===null&&(A=Je);let Te=z.isMesh&&z.matrixWorld.determinantAffine()<0,Ee=Yt(v,A,O,D,z);we.setMaterial(D,Te);let Ie=O.index,Ae=1;if(D.wireframe===!0){if(Ie=j.getWireframeAttribute(O),Ie===void 0)return;Ae=2}let J=O.drawRange,ce=O.attributes.position,se=J.start*Ae,Be=(J.start+J.count)*Ae;me!==null&&(se=Math.max(se,me.start*Ae),Be=Math.min(Be,(me.start+me.count)*Ae)),Ie!==null?(se=Math.max(se,0),Be=Math.min(Be,Ie.count)):ce!=null&&(se=Math.max(se,0),Be=Math.min(Be,ce.count));let je=Be-se;if(je<0||je===1/0)return;De.setup(z,D,Ee,O,Ie);let st,gt=re;if(Ie!==null&&(st=w.get(Ie),gt=ge,gt.setIndex(st)),z.isMesh)D.wireframe===!0?(we.setLineWidth(D.wireframeLinewidth*xt()),gt.setMode(W.LINES)):gt.setMode(W.TRIANGLES);else if(z.isLine){let Kt=D.linewidth;Kt===void 0&&(Kt=1),we.setLineWidth(Kt*xt()),z.isLineSegments?gt.setMode(W.LINES):z.isLineLoop?gt.setMode(W.LINE_LOOP):gt.setMode(W.LINE_STRIP)}else z.isPoints?gt.setMode(W.POINTS):z.isSprite&&gt.setMode(W.TRIANGLES);if(z.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))gt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Kt=z._multiDrawStarts,nt=z._multiDrawCounts,Rn=z._multiDrawCount,Bt=Ie?w.get(Ie).bytesPerElement:1,Gi=ut.get(D).currentProgram.getUniforms();for(let Cn=0;Cn<Rn;Cn++)Gi.setValue(W,"_gl_DrawID",Cn),gt.render(Kt[Cn]/Bt,nt[Cn])}else if(z.isInstancedMesh)gt.renderInstances(se,je,z.count);else if(O.isInstancedBufferGeometry){let Kt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,nt=Math.min(O.instanceCount,Kt);gt.renderInstances(se,je,nt)}else gt.render(se,je)};function on(v,A,O,D){U!==null&&v.isNodeMaterial&&U.setObject(D,v),Q===!0&&q.setState(v,O,!1),v.transparent===!0&&v.side===yi&&v.forceSinglePass===!1?(v.side=di,v.needsUpdate=!0,Xe(v,A,D),v.side=Mr,v.needsUpdate=!0,Xe(v,A,D),v.side=yi):Xe(v,A,D)}this.compile=function(v,A,O=null){O===null&&(O=v),U!==null&&U.renderStart(v,A,O),T=le.get(O),T.init(A),b.push(T),O.traverseVisible(function(z){z.isLight&&z.layers.test(A.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),v!==O&&v.traverseVisible(function(z){z.isLight&&z.layers.test(A.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),ve=this.localClippingEnabled,Q=q.init(this.clippingPlanes,ve),Q===!0&&q.setGlobalState(this.clippingPlanes,A),U!==null&&Pe.render(T.state.shadowsArray,O,A);let D=new Set;return v.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let me=z.material;if(me)if(Array.isArray(me))for(let Te=0;Te<me.length;Te++){let Ee=me[Te];on(Ee,O,A,z),D.add(Ee)}else on(me,O,A,z),D.add(me)}),T=b.pop(),U!==null&&U.renderEnd(),D},this.compileAsync=function(v,A,O=null){let D=this.compile(v,A,O);return new Promise(z=>{function me(){if(D.forEach(function(Te){let Ie=ut.get(Te).currentProgram;(Ie===void 0||Ie.isReady())&&D.delete(Te)}),D.size===0){z(v);return}setTimeout(me,10)}Mt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let ps=null;function Zn(v){ps&&ps(v)}function Ci(){Vn.stop()}function _i(){Vn.start()}let Vn=new B0;Vn.setAnimationLoop(Zn),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(v){ps=v,_e.setAnimationLoop(v),v===null?Vn.stop():Vn.start()},_e.addEventListener("sessionstart",Ci),_e.addEventListener("sessionend",_i),this.render=function(v,A){if(A!==void 0&&A.isCamera!==!0){yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;U!==null&&U.renderStart(v,A);let O=_e.enabled===!0&&_e.isPresenting===!0,D=P!==null&&(ee===null||O)&&P.begin(R,ee);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(A),A=_e.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,A,ee),T=le.get(v,b.length),T.init(A),T.state.textureUnits=Qe.getTextureUnits(),b.push(T),de.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),A.isArrayCamera?Y.setFromArrayCamera(A):Z.setFromProjectionMatrix(de,Xi,A.reversedDepth),ve=this.localClippingEnabled,Q=q.init(this.clippingPlanes,ve),E=Fe.get(v,_.length),E.init(),_.push(E),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let Te=R.xr.getDepthSensingMesh();Te!==null&&oi(Te,A,-1/0,R.sortObjects)}oi(v,A,0,R.sortObjects),E.finish(),U!==null&&U.updateLights(T.state.lightsArray),R.sortObjects===!0&&E.sort(Oe,St),ct=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,ct&&Ke.addToRenderList(E,v),this.info.autoReset===!0&&this.info.reset(),Q===!0&&q.beginShadows();let z=T.state.shadowsArray;if(Pe.render(z,v,A),Q===!0&&q.endShadows(),(D&&P.hasRenderPass())===!1){let Te=E.opaque,Ee=E.transmissive;if(T.setupLights(),A.isArrayCamera){let Ie=A.cameras;if(Ee.length>0)for(let Ae=0,J=Ie.length;Ae<J;Ae++){let ce=Ie[Ae];Ze(Te,Ee,v,ce)}ct&&Ke.render(v);for(let Ae=0,J=Ie.length;Ae<J;Ae++){let ce=Ie[Ae];ie(E,v,ce,ce.viewport)}}else Ee.length>0&&Ze(Te,Ee,v,A),ct&&Ke.render(v),ie(E,v,A)}ee!==null&&k===0&&(Qe.updateMultisampleRenderTarget(ee),Qe.updateRenderTargetMipmap(ee)),D&&P.end(R),v.isScene===!0&&v.onAfterRender(R,v,A),De.resetDefaultState(),K=-1,te=null,b.pop(),b.length>0?(T=b[b.length-1],Qe.setTextureUnits(T.state.textureUnits),Q===!0&&q.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,U!==null&&U.renderEnd()};function oi(v,A,O,D){if(v.visible===!1)return;if(v.layers.test(A.layers)){if(v.isGroup)O=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(A);else if(v.isLight)T.pushLight(v),v.castShadow&&T.pushShadow(v);else if(v.isSprite){let Te=A.isArrayCamera?Y:Z;if(!v.frustumCulled||v.intersectsFrustum(Te)){D&&We.setFromMatrixPosition(v.matrixWorld).applyMatrix4(de);let Ee=be.update(v),Ie=v.material;Ie.visible&&E.push(v,Ee,Ie,O,We.z,null,A)}}else if(v.isMesh||v.isLine||v.isPoints){let Te=A.isArrayCamera?Y:Z;if(!v.frustumCulled||v.intersectsFrustum(Te)){let Ee=be.update(v),Ie=v.material;if(D&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),We.copy(v.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),We.copy(Ee.boundingSphere.center)),We.applyMatrix4(v.matrixWorld).applyMatrix4(de)),Array.isArray(Ie)){let Ae=Ee.groups;for(let J=0,ce=Ae.length;J<ce;J++){let se=Ae[J],Be=Ie[se.materialIndex];Be&&Be.visible&&E.push(v,Ee,Be,O,We.z,se,A)}}else Ie.visible&&E.push(v,Ee,Ie,O,We.z,null,A)}}}let me=v.children;for(let Te=0,Ee=me.length;Te<Ee;Te++)oi(me[Te],A,O,D)}function ie(v,A,O,D){let{opaque:z,transmissive:me,transparent:Te}=v;T.setupLightsView(O),Q===!0&&q.setGlobalState(R.clippingPlanes,O),D&&we.viewport(Me.copy(D)),z.length>0&&oe(z,A,O),me.length>0&&oe(me,A,O),Te.length>0&&oe(Te,A,O),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Ze(v,A,O,D){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[D.id]===void 0){let se=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[D.id]=new Li(1,1,{generateMipmaps:!0,type:se?us:Mi,minFilter:Yr,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ot.workingColorSpace})}let me=T.state.transmissionRenderTarget[D.id],Te=D.viewport||Me;me.setSize(Te.z*R.transmissionResolutionScale,Te.w*R.transmissionResolutionScale);let Ee=R.getRenderTarget(),Ie=R.getActiveCubeFace(),Ae=R.getActiveMipmapLevel();R.setRenderTarget(me),R.getClearColor(V),he=R.getClearAlpha(),he<1&&R.setClearColor(16777215,.5),R.clear(),ct&&Ke.render(O);let J=R.toneMapping;R.toneMapping=Cs;let ce=D.viewport;if(D.viewport!==void 0&&(D.viewport=void 0),T.setupLightsView(D),Q===!0&&q.setGlobalState(R.clippingPlanes,D),oe(v,O,D),Qe.updateMultisampleRenderTarget(me),Qe.updateRenderTargetMipmap(me),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Be=0,je=A.length;Be<je;Be++){let st=A[Be],{object:gt,geometry:Kt,material:nt,group:Rn}=st;if(nt.side===yi&&gt.layers.test(D.layers)){let Bt=nt.side;nt.side=di,nt.needsUpdate=!0,ft(gt,O,D,Kt,nt,Rn),nt.side=Bt,nt.needsUpdate=!0,se=!0}}se===!0&&(Qe.updateMultisampleRenderTarget(me),Qe.updateRenderTargetMipmap(me))}R.setRenderTarget(Ee,Ie,Ae),R.setClearColor(V,he),ce!==void 0&&(D.viewport=ce),R.toneMapping=J}function oe(v,A,O){let D=A.isScene===!0?A.overrideMaterial:null;for(let z=0,me=v.length;z<me;z++){let Te=v[z],{object:Ee,geometry:Ie,group:Ae}=Te,J=Te.material;J.allowOverride===!0&&D!==null&&(J=D),Ee.layers.test(O.layers)&&ft(Ee,A,O,Ie,J,Ae)}}function ft(v,A,O,D,z,me){U!==null&&z.isNodeMaterial&&U.setObject(v,z),v.onBeforeRender(R,A,O,D,z,me),v.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),z.onBeforeRender(R,A,O,D,v,me),z.transparent===!0&&z.side===yi&&z.forceSinglePass===!1?(z.side=di,z.needsUpdate=!0,R.renderBufferDirect(O,A,D,z,v,me),z.side=Mr,z.needsUpdate=!0,R.renderBufferDirect(O,A,D,z,v,me),z.side=yi):R.renderBufferDirect(O,A,D,z,v,me),v.onAfterRender(R,A,O,D,z,me)}function qe(v){let A=0;for(let O of v)O.texture!==null&&A++;return A}function Xe(v,A,O){A.isScene!==!0&&(A=Je);let D=ut.get(v),z=T.state.lights,me=T.state.shadowsArray,Te=z.state.version,Ee=fe.getParameters(v,z.state,me,A,O,T.state.lightProbeGridArray),Ie=fe.getProgramCacheKey(Ee),Ae=D.programs;D.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,D.fog=A.fog;let J=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;D.envMap=N.get(v.envMap||D.environment,J),D.envMapRotation=D.environment!==null&&v.envMap===null?A.environmentRotation:v.envMapRotation,Ae===void 0&&(v.addEventListener("dispose",rt),Ae=new Map,D.programs=Ae,D.programVariants=new Map);let ce=Ae.get(Ie);if(ce!==void 0){if(D.currentProgram===ce&&D.lightsStateVersion===Te)return Ut(v,Ee),ce}else Ee.uniforms=fe.getUniforms(v),U!==null&&v.isNodeMaterial&&U.build(v,O,Ee),v.onBeforeCompile(Ee,R),ce=fe.acquireProgram(Ee,Ie),Ae.set(Ie,ce),D.uniforms=Ee.uniforms;let se=D.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(se.clippingPlanes=q.uniform),Ut(v,Ee),D.needsLights=F(v),D.lightsStateVersion=Te,D.needsLights&&(se.ambientLightColor.value=z.state.ambient,se.sunLights.value=z.state.sun,se.sunLightShadows.value=z.state.sunShadow,se.directionalLights.value=z.state.directional,se.directionalLightShadows.value=z.state.directionalShadow,se.spotLights.value=z.state.spot,se.spotLightShadows.value=z.state.spotShadow,se.rectAreaLights.value=z.state.rectArea,se.ltc_1.value=z.state.rectAreaLTC1,se.ltc_2.value=z.state.rectAreaLTC2,se.pointLights.value=z.state.point,se.pointLightShadows.value=z.state.pointShadow,se.hemisphereLights.value=z.state.hemi,se.sunShadowMatrix.value=z.state.sunShadowMatrix,se.sunShadowCascade.value=z.state.sunShadowCascade,se.directionalShadowMatrix.value=z.state.directionalShadowMatrix,se.spotLightMatrix.value=z.state.spotLightMatrix,se.spotLightMap.value=z.state.spotLightMap,se.pointShadowMatrix.value=z.state.pointShadowMatrix),D.numLightProbeGrids=qe(T.state.lightProbeGridArray),D.currentProgram=ce,D.uniformsList=null,ce}function tt(v,A,O,D,z){let me=ut.get(v),Te=me.currentProgram.id+","+D+","+z,Ee=me.programVariants.get(Te);return Ee===void 0?(Ee=Xe(v,A,O),me.programVariants.set(Te,Ee)):(me.currentProgram=Ee,me.uniformsList=null,me.outputColorSpace=D,me.toneMapping=z),Ee}function pt(v){if(v.uniformsList===null){let A=v.currentProgram.getUniforms();v.uniformsList=to.seqWithValue(A.seq,v.uniforms)}return v.uniformsList}function Ut(v,A){let O=ut.get(v);O.outputColorSpace=A.outputColorSpace,O.batching=A.batching,O.batchingColor=A.batchingColor,O.instancing=A.instancing,O.instancingColor=A.instancingColor,O.instancingMorph=A.instancingMorph,O.skinning=A.skinning,O.morphTargets=A.morphTargets,O.morphNormals=A.morphNormals,O.morphColors=A.morphColors,O.morphTargetsCount=A.morphTargetsCount,O.numClippingPlanes=A.numClippingPlanes,O.numIntersection=A.numClipIntersection,O.vertexAlphas=A.vertexAlphas,O.vertexTangents=A.vertexTangents,O.toneMapping=A.toneMapping}function Yt(v,A,O,D,z){A.isScene!==!0&&(A=Je),Qe.resetTextureUnits();let me=A.fog,Te=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?A.environment:null,Ee=ee===null?R.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Ot.workingColorSpace,Ie=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap,Ae=N.get(D.envMap||Te,Ie),J=D.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,ce=!!O.attributes.tangent&&(!!D.normalMap||D.anisotropy>0),se=!!O.morphAttributes.position,Be=!!O.morphAttributes.normal,je=!!O.morphAttributes.color,st=Cs;D.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(st=R.toneMapping);let gt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Kt=gt!==void 0?gt.length:0,nt=ut.get(D),Rn=T.state.lights;if(Q===!0&&(ve===!0||v!==te)){let Jt=v===te&&D.id===K;q.setState(D,v,Jt)}let Bt=!1,Gi=!1;D.version===nt.__version?nt.needsLights&&nt.lightsStateVersion!==Rn.state.version||z.isBatchedMesh&&nt.batching===!1||!z.isBatchedMesh&&nt.batching===!0||z.isBatchedMesh&&nt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&nt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&nt.instancing===!1||!z.isInstancedMesh&&nt.instancing===!0||z.isSkinnedMesh&&nt.skinning===!1||!z.isSkinnedMesh&&nt.skinning===!0||z.isInstancedMesh&&nt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&nt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&nt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&nt.instancingMorph===!1&&z.morphTexture!==null||nt.envMap!==Ae||D.fog===!0&&nt.fog!==me||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==q.numPlanes||nt.numIntersection!==q.numIntersection)||nt.vertexAlphas!==J||nt.vertexTangents!==ce||nt.morphTargets!==se||nt.morphNormals!==Be||nt.morphColors!==je||nt.morphTargetsCount!==Kt||nt.numLightProbeGrids!==qe(T.state.lightProbeGridArray)?Bt=!0:(nt.outputColorSpace!==Ee||nt.toneMapping!==st)&&(Gi=!0):(Bt=!0,nt.__version=D.version);let Cn=nt.currentProgram;(Bt===!0||Gi===!0)&&(Cn=Gi===!0?tt(D,A,z,Ee,st):Xe(D,A,z),U&&D.isNodeMaterial&&U.onUpdateProgram(D,Cn,nt));let Gs=!1,li=!1,Vi=!1,Dt=Cn.getUniforms(),bn=nt.uniforms;if(we.useProgram(Cn.program)&&(Gs=!0,li=!0,Vi=!0),D.id!==K&&(K=D.id,li=!0),Gs||te!==v){we.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Dt.setValue(W,"projectionMatrix",v.projectionMatrix),Dt.setValue(W,"viewMatrix",v.matrixWorldInverse);let pn=Dt.map.cameraPosition;pn!==void 0&&pn.setValue(W,Ue.setFromMatrixPosition(v.matrixWorld)),Tt.logarithmicDepthBuffer&&Dt.setValue(W,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(D.isMeshPhongMaterial||D.isMeshToonMaterial||D.isMeshLambertMaterial||D.isMeshBasicMaterial||D.isMeshStandardMaterial||D.isShaderMaterial)&&Dt.setValue(W,"isOrthographic",v.isOrthographicCamera===!0),te!==v&&(te=v,li=!0,Vi=!0)}if(nt.needsLights&&(Rn.state.sunShadowMap.length>0&&Dt.setValue(W,"sunShadowMap",Rn.state.sunShadowMap,Qe),Rn.state.directionalShadowMap.length>0&&Dt.setValue(W,"directionalShadowMap",Rn.state.directionalShadowMap,Qe),Rn.state.spotShadowMap.length>0&&Dt.setValue(W,"spotShadowMap",Rn.state.spotShadowMap,Qe),Rn.state.pointShadowMap.length>0&&Dt.setValue(W,"pointShadowMap",Rn.state.pointShadowMap,Qe)),z.isSkinnedMesh){Dt.setOptional(W,z,"bindMatrix"),Dt.setOptional(W,z,"bindMatrixInverse");let Jt=z.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Dt.setValue(W,"boneTexture",Jt.boneTexture,Qe))}z.isBatchedMesh&&(Dt.setOptional(W,z,"batchingTexture"),Dt.setValue(W,"batchingTexture",z._matricesTexture,Qe),Dt.setOptional(W,z,"batchingIdTexture"),Dt.setValue(W,"batchingIdTexture",z._indirectTexture,Qe),Dt.setOptional(W,z,"batchingColorTexture"),z._colorsTexture!==null&&Dt.setValue(W,"batchingColorTexture",z._colorsTexture,Qe));let ci=O.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&B.update(z,O,Cn),(li||nt.receiveShadow!==z.receiveShadow)&&(nt.receiveShadow=z.receiveShadow,Dt.setValue(W,"receiveShadow",z.receiveShadow)),(D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial)&&D.envMap===null&&A.environment!==null&&(bn.envMapIntensity.value=A.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=rS()),li){if(Dt.setValue(W,"toneMappingExposure",R.toneMappingExposure),nt.needsLights&&Ln(bn,Vi),me&&D.fog===!0&&Le.refreshFogUniforms(bn,me),Le.refreshMaterialUniforms(bn,D,pe,He,T.state.transmissionRenderTarget[v.id]),nt.needsLights&&nt.numLightProbeGrids>0){let Jt=M,pn=0;for(let Wn of T.state.lightProbeGridArray)Wn.texture!==null&&(Jt.textures[pn]=Wn.texture,Jt.min[pn]=Wn.boundingBox.min,Jt.max[pn]=Wn.boundingBox.max,Jt.resolution[pn]=Wn.resolution,Jt.intensity[pn]=Wn.intensity,pn++);for(let Wn in Jt)Jt[Wn].length=pn;bn.probesSH.value=Jt.textures,bn.probesMin.value=Jt.min,bn.probesMax.value=Jt.max,bn.probesResolution.value=Jt.resolution,bn.probesIntensity.value=Jt.intensity}to.upload(W,pt(nt),bn,Qe)}if(D.isShaderMaterial&&D.uniformsNeedUpdate===!0&&(to.upload(W,pt(nt),bn,Qe),D.uniformsNeedUpdate=!1),D.isSpriteMaterial&&Dt.setValue(W,"center",z.center),Dt.setValue(W,"modelViewMatrix",z.modelViewMatrix),Dt.setValue(W,"normalMatrix",z.normalMatrix),Dt.setValue(W,"modelMatrix",z.matrixWorld),D.uniformsGroups!==void 0){let Jt=D.uniformsGroups;for(let pn=0,Wn=Jt.length;pn<Wn;pn++){let ms=Jt[pn];Ne.update(ms,Cn),Ne.bind(ms,Cn)}}return Cn}function Ln(v,A){v.ambientLightColor.needsUpdate=A,v.sunLights.needsUpdate=A,v.sunLightShadows.needsUpdate=A,v.directionalLights.needsUpdate=A,v.directionalLightShadows.needsUpdate=A,v.pointLights.needsUpdate=A,v.pointLightShadows.needsUpdate=A,v.spotLights.needsUpdate=A,v.spotLightShadows.needsUpdate=A,v.rectAreaLights.needsUpdate=A,v.hemisphereLights.needsUpdate=A}function F(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(v,A,O){let D=ut.get(v);D.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,D.__autoAllocateDepthBuffer===!1&&(D.__useRenderToTexture=!1),ut.get(v.texture).__webglTexture=A,ut.get(v.depthTexture).__webglTexture=D.__autoAllocateDepthBuffer?void 0:O,D.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,A){let O=ut.get(v);O.__webglFramebuffer=A,O.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(v,A=0,O=0){ee=v,X=A,k=O;let D=null,z=!1,me=!1;if(v){let Ee=ut.get(v);if(Ee.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(W.FRAMEBUFFER,Ee.__webglFramebuffer),Me.copy(v.viewport),ae.copy(v.scissor),ke=v.scissorTest,we.viewport(Me),we.scissor(ae),we.setScissorTest(ke),K=-1;return}else if(Ee.__webglFramebuffer===void 0)Qe.setupRenderTarget(v);else if(Ee.__hasExternalTextures)Qe.rebindTextures(v,ut.get(v.texture).__webglTexture,ut.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let J=v.depthTexture;if(Ee.__boundDepthTexture!==J){if(J!==null&&ut.has(J)&&(v.width!==J.image.width||v.height!==J.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(v)}}let Ie=v.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(me=!0);let Ae=ut.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ae[A])?D=Ae[A][O]:D=Ae[A],z=!0):v.samples>0&&Qe.useMultisampledRTT(v)===!1?D=ut.get(v).__webglMultisampledFramebuffer:Array.isArray(Ae)?D=Ae[O]:D=Ae,Me.copy(v.viewport),ae.copy(v.scissor),ke=v.scissorTest}else Me.copy(it).multiplyScalar(pe).round(),ae.copy(at).multiplyScalar(pe).round(),ke=xe;if(O!==0&&(D=I),we.bindFramebuffer(W.FRAMEBUFFER,D)&&we.drawBuffers(v,D),we.viewport(Me),we.scissor(ae),we.setScissorTest(ke),z){let Ee=ut.get(v.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+A,Ee.__webglTexture,O)}else if(me){let Ee=A;for(let Ie=0;Ie<v.textures.length;Ie++){let Ae=ut.get(v.textures[Ie]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ie,Ae.__webglTexture,O,Ee)}}else if(v!==null&&O!==0){let Ee=ut.get(v.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ee.__webglTexture,O)}K=-1};function ne(v){let A=ut.get(v);return(A.__readFormat!==v.format||A.__readType!==v.type)&&(A.__readFormat=v.format,A.__readType=v.type,A.__formatReadable=Tt.textureFormatReadable(v.format),A.__typeReadable=Tt.textureTypeReadable(v.type)),A}this.readRenderTargetPixels=function(v,A,O,D,z,me,Te,Ee=0){if(!(v&&v.isWebGLRenderTarget)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=ut.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Te!==void 0&&(Ie=Ie[Te]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let Ae=we.getBoundFramebuffer(W.READ_FRAMEBUFFER);we.bindFramebuffer(W.READ_FRAMEBUFFER,Ie);try{let J=v.textures[Ee],ce=J.format,se=J.type;v.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ee);let Be=ne(J);if(Be.__formatReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=v.width-D&&O>=0&&O<=v.height-z&&W.readPixels(A,O,D,z,Ce.convert(ce),Ce.convert(se),me)}finally{we.bindFramebuffer(W.READ_FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(v,A,O,D,z,me,Te,Ee=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=ut.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Te!==void 0&&(Ie=Ie[Te]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(A>=0&&A<=v.width-D&&O>=0&&O<=v.height-z){let Ae=we.getBoundFramebuffer(W.READ_FRAMEBUFFER);we.bindFramebuffer(W.READ_FRAMEBUFFER,Ie);let J=v.textures[Ee],ce=J.format,se=J.type;v.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ee);let Be=ne(J);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,je),W.bufferData(W.PIXEL_PACK_BUFFER,me.byteLength,W.STREAM_READ),W.readPixels(A,O,D,z,Ce.convert(ce),Ce.convert(se),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),we.bindFramebuffer(W.READ_FRAMEBUFFER,Ae);let st=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await a0(W,st,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,je),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,me),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(je),W.deleteSync(st),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,A=null,O=0){let D=Math.pow(2,-O),z=Math.floor(v.image.width*D),me=Math.floor(v.image.height*D),Te=A!==null?A.x:0,Ee=A!==null?A.y:0;Qe.setTexture2D(v,0),we.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,O,0,0,Te,Ee,z,me),we.unbindTexture()},this.copyTextureToTexture=function(v,A,O=null,D=null,z=0,me=0){let Te,Ee,Ie,Ae,J,ce,se,Be,je,st=v.isCompressedTexture?v.mipmaps[me]:v.image;if(O!==null)Te=O.max.x-O.min.x,Ee=O.max.y-O.min.y,Ie=O.isBox3?O.max.z-O.min.z:1,Ae=O.min.x,J=O.min.y,ce=O.isBox3?O.min.z:0;else{let Dt=Math.pow(2,-z);Te=Math.floor(v.width*Dt),Ee=Math.floor(v.height*Dt),v.isDataArrayTexture?Ie=st.depth:v.isData3DTexture?Ie=Math.floor(st.depth*Dt):Ie=1,Ae=0,J=0,ce=0}D!==null?(se=D.x,Be=D.y,je=D.z):(se=0,Be=0,je=0);let gt=Ce.convert(A.format),Kt=Ce.convert(A.type),nt;A.isData3DTexture?(Qe.setTexture3D(A,0),nt=W.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(Qe.setTexture2DArray(A,0),nt=W.TEXTURE_2D_ARRAY):(Qe.setTexture2D(A,0),nt=W.TEXTURE_2D),we.activeTexture(W.TEXTURE0),we.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,A.flipY),we.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),we.pixelStorei(W.UNPACK_ALIGNMENT,A.unpackAlignment);let Rn=we.getParameter(W.UNPACK_ROW_LENGTH),Bt=we.getParameter(W.UNPACK_IMAGE_HEIGHT),Gi=we.getParameter(W.UNPACK_SKIP_PIXELS),Cn=we.getParameter(W.UNPACK_SKIP_ROWS),Gs=we.getParameter(W.UNPACK_SKIP_IMAGES);we.pixelStorei(W.UNPACK_ROW_LENGTH,st.width),we.pixelStorei(W.UNPACK_IMAGE_HEIGHT,st.height),we.pixelStorei(W.UNPACK_SKIP_PIXELS,Ae),we.pixelStorei(W.UNPACK_SKIP_ROWS,J),we.pixelStorei(W.UNPACK_SKIP_IMAGES,ce);let li=v.isDataArrayTexture||v.isData3DTexture,Vi=A.isDataArrayTexture||A.isData3DTexture;if(v.isDepthTexture){let Dt=ut.get(v),bn=ut.get(A),ci=ut.get(Dt.__renderTarget),Jt=ut.get(bn.__renderTarget);we.bindFramebuffer(W.READ_FRAMEBUFFER,ci.__webglFramebuffer),we.bindFramebuffer(W.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let pn=0;pn<Ie;pn++)li&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ut.get(v).__webglTexture,z,ce+pn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ut.get(A).__webglTexture,me,je+pn)),W.blitFramebuffer(Ae,J,Ae+Te,J+Ee,se,Be,se+Te,Be+Ee,W.DEPTH_BUFFER_BIT,W.NEAREST);we.bindFramebuffer(W.READ_FRAMEBUFFER,null),we.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(z!==0||v.isRenderTargetTexture||ut.has(v)){let Dt=ut.get(v),bn=ut.get(A);we.bindFramebuffer(W.READ_FRAMEBUFFER,L),we.bindFramebuffer(W.DRAW_FRAMEBUFFER,G);for(let ci=0;ci<Ie;ci++)li?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Dt.__webglTexture,z,ce+ci):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Dt.__webglTexture,z),Vi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,bn.__webglTexture,me,je+ci):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,bn.__webglTexture,me),z!==0?W.blitFramebuffer(Ae,J,Ae+Te,J+Ee,se,Be,se+Te,Be+Ee,W.COLOR_BUFFER_BIT,W.NEAREST):Vi?W.copyTexSubImage3D(nt,me,se,Be,je+ci,Ae,J,Te,Ee):W.copyTexSubImage2D(nt,me,se,Be,Ae,J,Te,Ee);we.bindFramebuffer(W.READ_FRAMEBUFFER,null),we.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Vi?v.isDataTexture||v.isData3DTexture?W.texSubImage3D(nt,me,se,Be,je,Te,Ee,Ie,gt,Kt,st.data):A.isCompressedArrayTexture?W.compressedTexSubImage3D(nt,me,se,Be,je,st.width,st.height,Ie,gt,st.data):W.texSubImage3D(nt,me,se,Be,je,Te,Ee,Ie,gt,Kt,st):v.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,me,se,Be,Te,Ee,gt,Kt,st.data):v.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,me,se,Be,st.width,st.height,gt,st.data):W.texSubImage2D(W.TEXTURE_2D,me,se,Be,Te,Ee,gt,Kt,st);we.pixelStorei(W.UNPACK_ROW_LENGTH,Rn),we.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Bt),we.pixelStorei(W.UNPACK_SKIP_PIXELS,Gi),we.pixelStorei(W.UNPACK_SKIP_ROWS,Cn),we.pixelStorei(W.UNPACK_SKIP_IMAGES,Gs),me===0&&A.generateMipmaps===!0&&A.mipmapsAutoUpdate===!0&&W.generateMipmap(nt),we.unbindTexture()},this.initRenderTarget=function(v){ut.get(v).__webglFramebuffer===void 0&&Qe.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Qe.setTextureCube(v,0):v.isData3DTexture?Qe.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Qe.setTexture2DArray(v,0):Qe.setTexture2D(v,0),we.unbindTexture()},this.resetState=function(){X=0,k=0,ee=null,we.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}};var Cl=new H;function Ki(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;Cl.copy(e),Cl[n]=0,Cl.normalize();let c=.5*a/(a+o),u=1-Cl.angleTo(s)/l;return Math.sign(Cl[t])===1?u*c:o/(a+o)+c+c*(1-u)}var ao=class s extends Di{constructor(e=1,t=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new H,c=new H,u=new H(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,p=this.attributes.uv.array,m=d.length/6,x=new H,f=.5/a;for(let g=0,S=0;g<d.length;g+=3,S+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*f,c.y-=Math.sign(c.y)*f,c.z-=Math.sign(c.z)*f,c.normalize(),d[g+0]=u.x*Math.sign(l.x)+c.x*r,d[g+1]=u.y*Math.sign(l.y)+c.y*r,d[g+2]=u.z*Math.sign(l.z)+c.z*r,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/m)){case 0:x.set(1,0,0),p[S+0]=Ki(x,c,"z","y",r,n),p[S+1]=1-Ki(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),p[S+0]=1-Ki(x,c,"z","y",r,n),p[S+1]=1-Ki(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),p[S+0]=1-Ki(x,c,"x","z",r,e),p[S+1]=Ki(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),p[S+0]=1-Ki(x,c,"x","z",r,e),p[S+1]=1-Ki(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),p[S+0]=1-Ki(x,c,"x","y",r,e),p[S+1]=1-Ki(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),p[S+0]=Ki(x,c,"x","y",r,e),p[S+1]=1-Ki(x,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function tr(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function ig(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}var Ti={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Fl={duration:.5,overwrite:!1,delay:0},kf,jn,fn,Qi=1e8,Qt=1/Qi,Lf=Math.PI*2,aS=Lf/4,oS=0,sg=Math.sqrt,lS=Math.cos,cS=Math.sin,Hn=function(e){return typeof e=="string"},Tn=function(e){return typeof e=="function"},ir=function(e){return typeof e=="number"},yh=function(e){return typeof e>"u"},Fs=function(e){return typeof e=="object"},Ei=function(e){return e!==!1},Hf=function(){return typeof window<"u"},ch=function(e){return Tn(e)||Hn(e)},rg=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},si=Array.isArray,uS=/random\([^)]+\)/g,hS=/,\s*/g,Z0=/(?:-?\.?\d|\.)+/gi,Gf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Qr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Tf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Vf=/[+-]=-?[.\d]+/,dS=/[^,'"\[\]\s]+/gi,fS=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,vn,Ds,Df,Wf,Bi={},fh={},ag,og=function(e){return(fh=lo(e,Bi))&&ri},Mh=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Ul=function(e,t){return!t&&console.warn(e)},lg=function(e,t){return e&&(Bi[e]=t)&&fh&&(fh[e]=t)||Bi},Ol=function(){return 0},pS={suppressEvents:!0,isStart:!0,kill:!1},uh={suppressEvents:!0,kill:!1},mS={suppressEvents:!0},Xf={},Tr=[],Nf={},cg,Si={},wf={},J0=30,hh=[],qf="",Yf=function(e){var t=e[0],n,i;if(Fs(t)||Tn(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=hh.length;i--&&!hh[i].targetTest(t););n=hh[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Kf(e[i],n)))||e.splice(i,1);return e},wr=function(e){return e._gsap||Yf(es(e))[0]._gsap},$f=function(e,t,n){return(n=e[t])&&Tn(n)?e[t]():yh(n)&&e.getAttribute&&e.getAttribute(t)||n},pi=function(e,t){return(e=e.split(",")).forEach(t)||e},wn=function(e){return Math.round(e*1e5)/1e5||0},xn=function(e){return Math.round(e*1e7)/1e7||0},ea=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},gS=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},ph=function(){var e=Tr.length,t=Tr.slice(0),n,i;for(Nf={},Tr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Zf=function(e){return!!(e._initted||e._startAt||e.add)},ug=function(e,t,n,i){Tr.length&&!jn&&ph(),e.render(t,n,i||!!(jn&&t<0&&Zf(e))),Tr.length&&!jn&&ph()},hg=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(dS).length<2?t:Hn(e)?e.trim():e},dg=function(e){return e},zi=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},_S=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},lo=function(e,t){for(var n in t)e[n]=t[n];return e},K0=function s(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Fs(t[n])?s(e[n]||(e[n]={}),t[n]):t[n]);return e},mh=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},Ll=function(e){var t=e.parent||vn,n=e.keyframes?_S(si(e.keyframes)):zi;if(Ei(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},xS=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},fg=function(e,t,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var a=e[i],o;if(r)for(o=t[r];a&&a[r]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=a,t.parent=t._dp=e,t},Sh=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,a=t._next;r?r._next=a:e[n]===t&&(e[n]=a),a?a._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},Ar=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Jr=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},vS=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Ff=function(e,t,n,i){return e._startAt&&(jn?e._startAt.revert(uh):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},yS=function s(e){return!e||e._ts&&s(e.parent)},j0=function(e){return e._repeat?co(e._tTime,e=e.duration()+e._rDelay)*e:0},co=function(e,t){var n=Math.floor(e=xn(e/t));return e&&n===e?n-1:n},gh=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},bh=function(e){return e._end=xn(e._start+(e._tDur/Math.abs(e._ts||e._rts||Qt)||0))},Eh=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=xn(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),bh(e),n._dirty||Jr(n,e)),e},pg=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=gh(e.rawTime(),t),(!t._dur||Hl(0,t.totalDuration(),n)-t._tTime>Qt)&&t.render(n,!0)),Jr(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Qt}},Ns=function(e,t,n,i){return t.parent&&Ar(t),t._start=xn((ir(n)?n:!n&&_h(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==vn?ji(e,n,t):e._time)+t._delay),t._end=xn(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),fg(e,t,"_first","_last",e._sort?"_start":0),_h(t)||(e._recent=t),i||pg(e,t),e._ts<0&&Eh(e,e._tTime),e},mg=function(e,t){return(Bi.ScrollTrigger||Mh("scrollTrigger",t))&&Bi.ScrollTrigger.create(t,e)},gg=function(e,t,n,i,r){if(ep(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!jn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&cg!==bi.frame)return Tr.push(e),e._lazy=[r,i],1},MS=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},_h=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},SS=function(e,t,n,i){var r=e.ratio,a=t<0||!t&&(!e._start&&MS(e)&&!(!e._initted&&_h(e))||(e._ts<0||e._dp._ts<0)&&!_h(e))?0:1,o=e._rDelay,l=0,c,u,d;if(o&&e._repeat&&(l=Hl(0,e._tDur,t),u=co(l,o),e._yoyo&&u&1&&(a=1-a),u!==co(e._tTime,o)&&(r=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==r||jn||i||e._zTime===Qt||!t&&e._zTime){if(!e._initted&&gg(e,t,i,n,l))return;for(d=e._zTime,e._zTime=t||(n?Qt:0),n||(n=t&&!d),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Ff(e,t,n,!0),e._onUpdate&&!n&&Oi(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&Oi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Ar(e,1),!n&&!jn&&(Oi(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},bS=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},uo=function(e,t,n,i){var r=e._repeat,a=xn(t)||0,o=e._tTime/e._tDur;return o&&!i&&(e._time*=a/e._dur),e._dur=a,e._tDur=r?r<0?1e10:xn(a*(r+1)+e._rDelay*r):a,o>0&&!i&&Eh(e,e._tTime=e._tDur*o),e.parent&&bh(e),n||Jr(e.parent,e),e},Q0=function(e){return e instanceof ii?Jr(e):uo(e,e._dur)},ES={_start:0,endTime:Ol,totalDuration:Ol},ji=function s(e,t,n){var i=e.labels,r=e._recent||ES,a=e.duration()>=Qi?r.endTime(!1):e._dur,o,l,c;return Hn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?r:n).totalDuration()/100:1)):o<0?(t in i||(i[t]=a),i[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&n&&(l=l/100*(si(n)?n[0]:n).totalDuration()),o>1?s(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},Dl=function(e,t,n){var i=ir(t[1]),r=(i?2:1)+(e<2?0:1),a=t[r],o,l;if(i&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Ei(l.vars.inherit)&&l.parent;a.immediateRender=Ei(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[r-1]}return new Pn(t[0],a,t[r+1])},Rr=function(e,t){return e||e===0?t(e):t},Hl=function(e,t,n){return n<e?e:n>t?t:n},Qn=function(e,t){return!Hn(e)||!(t=fS.exec(e))?"":t[1]},TS=function(e,t,n){return Rr(n,function(i){return Hl(e,t,i)})},Uf=[].slice,_g=function(e,t){return e&&Fs(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Fs(e[0]))&&!e.nodeType&&e!==Ds},wS=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return Hn(i)&&!t||_g(i,1)?(r=n).push.apply(r,es(i)):n.push(i)})||n},es=function(e,t,n){return fn&&!t&&fn.selector?fn.selector(e):Hn(e)&&!n&&(Df||!ho())?Uf.call((t||Wf).querySelectorAll(e),0):si(e)?wS(e,n):_g(e)?Uf.call(e,0):e?[e]:[]},Of=function(e){return e=es(e)[0]||Ul("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return es(t,n.querySelectorAll?n:n===e?Ul("Invalid scope")||Wf.createElement("div"):e)}},xg=function(e){return e.sort(function(){return .5-Math.random()})},vg=function(e){if(Tn(e))return e;var t=Fs(e)?e:{each:e},n=Kr(t.ease),i=t.from||0,r=parseFloat(t.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=t.axis,u=i,d=i;return Hn(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(u=i[0],d=i[1]),function(h,p,m){var x=(m||t).length,f=a[x],g,S,y,M,E,T,_,b,P;if(!f){if(P=t.grid==="auto"?0:(t.grid||[1,Qi])[1],!P){for(_=-Qi;_<(_=m[P++].getBoundingClientRect().left)&&P<x;);P<x&&P--}for(f=a[x]=[],g=l?Math.min(P,x)*u-.5:i%P,S=P===Qi?0:l?x*d/P-.5:i/P|0,_=0,b=Qi,T=0;T<x;T++)y=T%P-g,M=S-(T/P|0),f[T]=E=c?Math.abs(c==="y"?M:y):sg(y*y+M*M),E>_&&(_=E),E<b&&(b=E);i==="random"&&xg(f),f.max=_-b,f.min=b,f.v=x=(parseFloat(t.amount)||parseFloat(t.each)*(P>x?x-1:c?c==="y"?x/P:P:Math.max(P,x/P))||0)*(i==="edges"?-1:1),f.b=x<0?r-x:r,f.u=Qn(t.amount||t.each)||0,n=n&&x<0?zS(n):n}return x=(f[h]-f.min)/f.max||0,xn(f.b+(n?n(x):x)*f.v)+f.u}},Bf=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=xn(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(ir(n)?0:Qn(n))}},yg=function(e,t){var n=si(e),i,r;return!n&&Fs(e)&&(i=n=e.radius||Qi,e.values?(e=es(e.values),(r=!ir(e[0]))&&(i*=i)):e=Bf(e.increment)),Rr(t,n?Tn(e)?function(a){return r=e(a),Math.abs(r-a)<=i?r:a}:function(a){for(var o=parseFloat(r?a.x:a),l=parseFloat(r?a.y:0),c=Qi,u=0,d=e.length,h,p;d--;)r?(h=e[d].x-o,p=e[d].y-l,h=h*h+p*p):h=Math.abs(e[d]-o),h<c&&(c=h,u=d);return u=!i||c<=i?e[u]:a,r||u===a||ir(a)?u:u+Qn(a)}:Bf(e))},Mg=function(e,t,n,i){return Rr(si(e)?!t:n===!0?!!(n=0):!i,function(){return si(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},AS=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,a){return a(r)},i)}},RS=function(e,t){return function(n){return e(parseFloat(n))+(t||Qn(n))}},CS=function(e,t,n){return bg(e,t,0,1,n)},Sg=function(e,t,n){return Rr(n,function(i){return e[~~t(i)]})},PS=function s(e,t,n){var i=t-e;return si(e)?Sg(e,s(0,e.length),t):Rr(n,function(r){return(i+(r-e)%i)%i+e})},IS=function s(e,t,n){var i=t-e,r=i*2;return si(e)?Sg(e,s(0,e.length-1),t):Rr(n,function(a){return a=(r+(a-e)%r)%r||0,e+(a>i?r-a:a)})},fo=function(e){return e.replace(uS,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(hS);return Mg(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},bg=function(e,t,n,i,r){var a=t-e,o=i-n;return Rr(r,function(l){return n+((l-e)/a*o||0)})},LS=function s(e,t,n,i){var r=isNaN(e+t)?0:function(p){return(1-p)*e+p*t};if(!r){var a=Hn(e),o={},l,c,u,d,h;if(n===!0&&(i=1)&&(n=null),a)e={p:e},t={p:t};else if(si(e)&&!si(t)){for(u=[],d=e.length,h=d-2,c=1;c<d;c++)u.push(s(e[c-1],e[c]));d--,r=function(m){m*=d;var x=Math.min(h,~~m);return u[x](m-x)},n=t}else i||(e=lo(si(e)?[]:{},e));if(!u){for(l in t)jf.call(o,e,l,"get",t[l]);r=function(m){return ip(m,o)||(a?e.p:e)}}}return Rr(n,r)},eg=function(e,t,n){var i=e.labels,r=Qi,a,o,l;for(a in i)o=i[a]-t,o<0==!!n&&o&&r>(o=Math.abs(o))&&(l=a,r=o);return l},Oi=function(e,t,n){var i=e.vars,r=i[t],a=fn,o=e._ctx,l,c,u;if(r)return l=i[t+"Params"],c=i.callbackScope||e,n&&Tr.length&&ph(),o&&(fn=o),u=l?r.apply(c,l):r.call(c),fn=a,u},Pl=function(e){return Ar(e),e.scrollTrigger&&e.scrollTrigger.kill(!!jn),e.progress()<1&&Oi(e,"onInterrupt"),e},oo,Eg=[],Tg=function(e){if(e)if(e=!e.name&&e.default||e,Hf()||e.headless){var t=e.name,n=Tn(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:Ol,render:ip,add:jf,kill:ZS,modifier:$S,rawVars:0},a={targetTest:0,get:0,getSetter:Th,aliases:{},register:0};if(ho(),e!==i){if(Si[t])return;zi(i,zi(mh(e,r),a)),lo(i.prototype,lo(r,mh(e,a))),Si[i.prop=t]=i,e.targetTest&&(hh.push(i),Xf[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}lg(t,i),e.register&&e.register(ri,i,mi)}else Eg.push(e)},nn=255,Il={aqua:[0,nn,nn],lime:[0,nn,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,nn],navy:[0,0,128],white:[nn,nn,nn],olive:[128,128,0],yellow:[nn,nn,0],orange:[nn,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[nn,0,0],pink:[nn,192,203],cyan:[0,nn,nn],transparent:[nn,nn,nn,0]},Af=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*nn+.5|0},wg=function(e,t,n){var i=e?ir(e)?[e>>16,e>>8&nn,e&nn]:0:Il.black,r,a,o,l,c,u,d,h,p,m;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Il[e])i=Il[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+r+r+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&nn,i&nn,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&nn,e&nn]}else if(e.substr(0,3)==="hsl"){if(i=m=e.match(Z0),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,a=u<=.5?u*(c+1):u+c-u*c,r=u*2-a,i.length>3&&(i[3]*=1),i[0]=Af(l+1/3,r,a),i[1]=Af(l,r,a),i[2]=Af(l-1/3,r,a);else if(~e.indexOf("="))return i=e.match(Gf),n&&i.length<4&&(i[3]=1),i}else i=e.match(Z0)||Il.transparent;i=i.map(Number)}return t&&!m&&(r=i[0]/nn,a=i[1]/nn,o=i[2]/nn,d=Math.max(r,a,o),h=Math.min(r,a,o),u=(d+h)/2,d===h?l=c=0:(p=d-h,c=u>.5?p/(2-d-h):p/(d+h),l=d===r?(a-o)/p+(a<o?6:0):d===a?(o-r)/p+2:(r-a)/p+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Ag=function(e){var t=[],n=[],i=-1;return e.split(nr).forEach(function(r){var a=r.match(Qr)||[];t.push.apply(t,a),n.push(i+=a.length+1)}),t.c=n,t},tg=function(e,t,n){var i="",r=(e+i).match(nr),a=t?"hsla(":"rgba(",o=0,l,c,u,d;if(!r)return e;if(r=r.map(function(h){return(h=wg(h,t,1))&&a+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=Ag(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(nr,"1").split(Qr),d=c.length-1;o<d;o++)i+=c[o]+(~l.indexOf(o)?r.shift()||a+"0,0,0,0)":(u.length?u:r.length?r:n).shift());if(!c)for(c=e.split(nr),d=c.length-1;o<d;o++)i+=c[o]+r[o];return i+c[d]},nr=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Il)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),DS=/hsl[a]?\(/,Jf=function(e){var t=e.join(" "),n;if(nr.lastIndex=0,nr.test(t))return n=DS.test(t),e[1]=tg(e[1],n),e[0]=tg(e[0],n,Ag(e[1])),!0},Bl,bi=(function(){var s=Date.now,e=500,t=33,n=s(),i=n,r=1e3/240,a=r,o=[],l,c,u,d,h,p,m=function x(f){var g=s()-i,S=f===!0,y,M,E,T;if((g>e||g<0)&&(n+=g-t),i+=g,E=i-n,y=E-a,(y>0||S)&&(T=++d.frame,h=E-d.time*1e3,d.time=E=E/1e3,a+=y+(y>=r?0:r-y),M=1),S||(l=c(x)),M)for(p=0;p<o.length;p++)o[p](E,h,T,f)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(f){return h/(1e3/(f||60))},wake:function(){ag&&(!Df&&Hf()&&(Ds=Df=window,Wf=Ds.document||{},Bi.gsap=ri,(Ds.gsapVersions||(Ds.gsapVersions=[])).push(ri.version),og(fh||Ds.GreenSockGlobals||!Ds.gsap&&Ds||{}),Eg.forEach(Tg)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(f){return setTimeout(f,a-d.time*1e3+1|0)},Bl=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Bl=0,c=Ol},lagSmoothing:function(f,g){e=f||1/0,t=Math.min(g||33,e)},fps:function(f){r=1e3/(f||240),a=d.time*1e3+r},add:function(f,g,S){var y=g?function(M,E,T,_){f(M,E,T,_),d.remove(y)}:f;return d.remove(f),o[S?"unshift":"push"](y),ho(),y},remove:function(f,g){~(g=o.indexOf(f))&&o.splice(g,1)&&p>=g&&p--},_listeners:o},d})(),ho=function(){return!Bl&&bi.wake()},zt={},NS=/^[\d.\-M][\d.\-,\s]/,FS=/["']/g,US=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,a=n.length,o,l,c;r<a;r++)l=n[r],o=r!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[i]=isNaN(c)?c.replace(FS,"").trim():+c,i=l.substr(o+1).trim();return t},OS=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},BS=function(e){var t=(e+"").split("("),n=zt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[US(t[1])]:OS(e).split(",").map(hg)):zt._CE&&NS.test(e)?zt._CE("",e):n},zS=function(e){return function(t){return 1-e(1-t)}},Kr=function(e,t){return e&&(Tn(e)?e:zt[e]||BS(e))||t},ta=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},a;return pi(e,function(o){zt[o]=Bi[o]=r,zt[a=o.toLowerCase()]=n;for(var l in r)zt[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=zt[o+"."+l]=r[l]}),r},Rg=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Rf=function s(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),a=r/Lf*(Math.asin(1/i)||0),o=function(u){return u===1?1:i*Math.pow(2,-10*u)*cS((u-a)*r)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:Rg(o);return r=Lf/r,l.config=function(c,u){return s(e,c,u)},l},Cf=function s(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:Rg(n);return i.config=function(r){return s(e,r)},i};pi("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;ta(s+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});zt.Linear.easeNone=zt.none=zt.Linear.easeIn;ta("Elastic",Rf("in"),Rf("out"),Rf());(function(s,e){var t=1/e,n=2*t,i=2.5*t,r=function(o){return o<t?s*o*o:o<n?s*Math.pow(o-1.5/e,2)+.75:o<i?s*(o-=2.25/e)*o+.9375:s*Math.pow(o-2.625/e,2)+.984375};ta("Bounce",function(a){return 1-r(1-a)},r)})(7.5625,2.75);ta("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});ta("Circ",function(s){return-(sg(1-s*s)-1)});ta("Sine",function(s){return s===1?1:-lS(s*aS)+1});ta("Back",Cf("in"),Cf("out"),Cf());zt.SteppedEase=zt.steps=Bi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,a=1-Qt;return function(o){return((i*Hl(0,a,o)|0)+r)*n}}};Fl.ease=zt["quad.out"];pi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return qf+=s+","+s+"Params,"});var Kf=function(e,t){this.id=oS++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:$f,this.set=t?t.getSetter:Th},zl=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,uo(this,+t.duration,1,1),this.data=t.data,fn&&(this._ctx=fn,fn.data.push(this)),Bl||bi.wake()}var e=s.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,uo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(ho(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Eh(this,n),!r._dp||r.parent||pg(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Ns(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Qt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),ug(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+j0(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+j0(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?co(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Qt?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?gh(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Qt?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||r>0&&r<o)&&this.totalTime(Hl(-Math.abs(this._delay),o,r),i!==!1),bh(this),vS(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{ho(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Qt,a;if(r)for(this._tTime-=Qt,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+Qt){r=!1;break}a=a._next}this.totalTime(i,r)}return this},e.startTime=function(n){if(arguments.length){this._start=xn(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Ns(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Ei(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?gh(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=mS);var i=jn;return jn=n,Zf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),jn=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Q0(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Q0(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(ji(this,n),Ei(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Ei(i)),this._dur||(this._zTime=-Qt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Qt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Qt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-Qt)},e.eventCallback=function(n,i,r){var a=this.vars;return arguments.length>1?(i?(a[n]=i,r&&(a[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},e.then=function(n){var i=this,r=i._prom;return new Promise(function(a){var o=Tn(n)?n:dg,l=function(){var u=i.then;i.then=null,r&&r(),Tn(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=u),a(o),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){Pl(this)},s})();zi(zl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Qt,_prom:0,_ps:!1,_rts:1});var ii=(function(s){ig(e,s);function e(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=Ei(n.sortChildren),vn&&Ns(n.parent||vn,tr(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&mg(tr(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,a){return Dl(0,arguments,this),this},t.from=function(i,r,a){return Dl(1,arguments,this),this},t.fromTo=function(i,r,a,o){return Dl(2,arguments,this),this},t.set=function(i,r,a){return r.duration=0,r.parent=this,Ll(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Pn(i,r,ji(this,a),1),this},t.call=function(i,r,a){return Ns(this,Pn.delayedCall(0,i,r),a)},t.staggerTo=function(i,r,a,o,l,c,u){return a.duration=r,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new Pn(i,a,ji(this,l)),this},t.staggerFrom=function(i,r,a,o,l,c,u){return a.runBackwards=1,Ll(a).immediateRender=Ei(a.immediateRender),this.staggerTo(i,r,a,o,l,c,u)},t.staggerFromTo=function(i,r,a,o,l,c,u,d){return o.startAt=a,Ll(o).immediateRender=Ei(o.immediateRender),this.staggerTo(i,r,o,l,c,u,d)},t.render=function(i,r,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:xn(i),d=this._zTime<0!=i<0&&(this._initted||!c),h,p,m,x,f,g,S,y,M,E,T,_;if(this!==vn&&u>l&&i>=0&&(u=l),u!==this._tTime||a||d){if(o!==this._time&&c&&(u+=this._time-o,i+=this._time-o),h=u,M=this._start,y=this._ts,g=!y,d&&(c||(o=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(T=this._yoyo,f=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(f*100+i,r,a);if(h=xn(u%f),u===l?(x=this._repeat,h=c):(E=xn(u/f),x=~~E,x&&x===E&&(h=c,x--),h>c&&(h=c)),E=co(this._tTime,f),!o&&this._tTime&&E!==x&&this._tTime-E*f-this._dur<=0&&(E=x),T&&x&1&&(h=c-h,_=1),x!==E&&!this._lock){var b=T&&E&1,P=b===(T&&x&1);if(x<E&&(b=!b),o=b?0:u%c?c:u,this._lock=1,this.render(o||(_?0:xn(x*f)),r,!c)._lock=0,this._tTime=u,!r&&this.parent&&Oi(this,"onRepeat"),this.vars.repeatRefresh&&!_&&(this.invalidate()._lock=1,E=x),o&&o!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,o=b?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!_&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(S=bS(this,xn(o),xn(h)),S&&(u-=h-(h=S._start))),this._tTime=u,this._time=h,this._act=!!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&u&&c&&!r&&!E&&(Oi(this,"onStart"),this._tTime!==u))return this;if(h>=o&&i>=0)for(p=this._first;p;){if(m=p._next,(p._act||h>=p._start)&&p._ts&&S!==p){if(p.parent!==this)return this.render(i,r,a);if(p.render(p._ts>0?(h-p._start)*p._ts:(p._dirty?p.totalDuration():p._tDur)+(h-p._start)*p._ts,r,a),h!==this._time||!this._ts&&!g){S=0,m&&(u+=this._zTime=-Qt);break}}p=m}else{p=this._last;for(var R=i<0?i:h;p;){if(m=p._prev,(p._act||R<=p._end)&&p._ts&&S!==p){if(p.parent!==this)return this.render(i,r,a);if(p.render(p._ts>0?(R-p._start)*p._ts:(p._dirty?p.totalDuration():p._tDur)+(R-p._start)*p._ts,r,a||jn&&Zf(p)),h!==this._time||!this._ts&&!g){S=0,m&&(u+=this._zTime=R?-Qt:Qt);break}}p=m}}if(S&&!r&&(this.pause(),S.render(h>=o?0:-Qt)._zTime=h>=o?1:-1,this._ts))return this._start=M,bh(this),this.render(i,r,a);this._onUpdate&&!r&&Oi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(M===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Ar(this,1),!r&&!(i<0&&!o)&&(u||o||!l)&&(Oi(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var a=this;if(ir(r)||(r=ji(this,r,i)),!(i instanceof zl)){if(si(i))return i.forEach(function(o){return a.add(o,r)}),this;if(Hn(i))return this.addLabel(i,r);if(Tn(i))i=Pn.delayedCall(0,i);else return this}return this!==i?Ns(this,i,r):this},t.getChildren=function(i,r,a,o){i===void 0&&(i=!0),r===void 0&&(r=!0),a===void 0&&(a=!0),o===void 0&&(o=-Qi);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Pn?r&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,a)))),c=c._next;return l},t.getById=function(i){for(var r=this.getChildren(1,1,1),a=r.length;a--;)if(r[a].vars.id===i)return r[a]},t.remove=function(i){return Hn(i)?this.removeLabel(i):Tn(i)?this.killTweensOf(i):(i.parent===this&&Sh(this,i),i===this._recent&&(this._recent=this._last),Jr(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=xn(bi.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=ji(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,a){var o=Pn.delayedCall(0,r||Ol,a);return o.data="isPause",this._hasPause=1,Ns(this,o,ji(this,i))},t.removePause=function(i){var r=this._first;for(i=ji(this,i);r;)r._start===i&&r.data==="isPause"&&Ar(r),r=r._next},t.killTweensOf=function(i,r,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)Er!==o[l]&&o[l].kill(i,r);return this},t.getTweensOf=function(i,r){for(var a=[],o=es(i),l=this._first,c=ir(r),u;l;)l instanceof Pn?gS(l._targets,o)&&(c?(!Er||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&a.push(l):(u=l.getTweensOf(o,r)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(i,r){r=r||{};var a=this,o=ji(a,i),l=r,c=l.startAt,u=l.onStart,d=l.onStartParams,h=l.immediateRender,p,m=Pn.to(a,zi({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||Qt,onStart:function(){if(a.pause(),!p){var f=r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());m._dur!==f&&uo(m,f,0,1).render(m._time,!0,!0),p=1}u&&u.apply(m,d||[])}},r));return h?m.render(0):m},t.tweenFromTo=function(i,r,a){return this.tweenTo(r,zi({startAt:{time:ji(this,i)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),eg(this,ji(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),eg(this,ji(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Qt)},t.shiftChildren=function(i,r,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=xn(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(r)for(c in l)l[c]>=a&&(l[c]+=i);return Jr(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,a;r;)a=r._next,this.remove(r),r=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Jr(this)},t.totalDuration=function(i){var r=0,a=this,o=a._last,l=Qi,c,u,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(d=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Ns(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(r-=u,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=xn(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>r&&o._ts&&(r=o._end),o=c;uo(a,a===vn&&a._time>r?a._time:r,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(i){if(vn._ts&&(ug(vn,gh(i,vn)),cg=bi.frame),bi.frame>=J0){J0+=Ti.autoSleep||120;var r=vn._first;if((!r||!r._ts)&&Ti.autoSleep&&bi._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||bi.sleep()}}},e})(zl);zi(ii.prototype,{_lock:0,_hasPause:0,_forcing:0});var kS=function(e,t,n,i,r,a,o){var l=new mi(this._pt,e,t,0,1,np,null,r),c=0,u=0,d,h,p,m,x,f,g,S;for(l.b=n,l.e=i,n+="",i+="",(g=~i.indexOf("random("))&&(i=fo(i)),a&&(S=[n,i],a(S,e,t),n=S[0],i=S[1]),h=n.match(Tf)||[];d=Tf.exec(i);)m=d[0],x=i.substring(c,d.index),p?p=(p+1)%5:x.substr(-5)==="rgba("&&(p=1),m!==h[u++]&&(f=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:x||u===1?x:",",s:f,c:m.charAt(1)==="="?ea(f,m)-f:parseFloat(m)-f,m:p&&p<4?Math.round:0},c=Tf.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(Vf.test(i)||g)&&(l.e=0),this._pt=l,l},jf=function(e,t,n,i,r,a,o,l,c,u){Tn(i)&&(i=i(r||0,e,a));var d=e[t],h=n!=="get"?n:Tn(d)?c?e[t.indexOf("set")||!Tn(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,p=Tn(d)?c?XS:Pg:tp,m;if(Hn(i)&&(~i.indexOf("random(")&&(i=fo(i)),i.charAt(1)==="="&&(m=ea(h,i)+(Qn(h)||0),(m||m===0)&&(i=m))),!u||h!==i||zf)return!isNaN(h*i)&&i!==""?(m=new mi(this._pt,e,t,+h||0,i-(h||0),typeof d=="boolean"?YS:Ig,0,p),c&&(m.fp=c),o&&m.modifier(o,this,e),this._pt=m):(!d&&!(t in e)&&Mh(t,i),kS.call(this,e,t,h,i,p,l||Ti.stringFilter,c))},HS=function(e,t,n,i,r){if(Tn(e)&&(e=Nl(e,r,t,n,i)),!Fs(e)||e.style&&e.nodeType||si(e)||rg(e))return Hn(e)?Nl(e,r,t,n,i):e;var a={},o;for(o in e)a[o]=Nl(e[o],r,t,n,i);return a},Qf=function(e,t,n,i,r,a){var o,l,c,u;if(Si[e]&&(o=new Si[e]).init(r,o.rawVars?t[e]:HS(t[e],i,r,a,n),n,i,a)!==!1&&(n._pt=l=new mi(n._pt,r,e,0,1,o.render,o,0,o.priority),n!==oo))for(c=n._ptLookup[n._targets.indexOf(r)],u=o._props.length;u--;)c[o._props[u]]=l;return o},Er,zf,ep=function s(e,t,n){var i=e.vars,r=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,h=i.keyframes,p=i.autoRevert,m=e._dur,x=e._startAt,f=e._targets,g=e.parent,S=g&&g.data==="nested"?g.vars.targets:f,y=e._overwrite==="auto"&&!kf,M=e.timeline,E=i.easeReverse||d,T,_,b,P,R,C,U,I,L,G,X,k,ee;if(M&&(!h||!r)&&(r="none"),e._ease=Kr(r,Fl.ease),e._rEase=E&&(Kr(E)||e._ease),e._from=!M&&!!i.runBackwards,e._from&&(e.ratio=1),!M||h&&!i.stagger){if(I=f[0]?wr(f[0]).harness:0,k=I&&i[I.prop],T=mh(i,Xf),x&&(x._zTime<0&&x.progress(1),t<0&&u&&o&&!p?x.render(-1,!0):x.revert(u&&m?uh:pS),x._lazy=0),a){if(Ar(e._startAt=Pn.set(f,zi({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!x&&Ei(l),startAt:null,delay:0,onUpdate:c&&function(){return Oi(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(jn||!o&&!p)&&e._startAt.revert(uh),o&&m&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&m&&!x){if(t&&(o=!1),b=zi({overwrite:!1,data:"isFromStart",lazy:o&&!x&&Ei(l),immediateRender:o,stagger:0,parent:g},T),k&&(b[I.prop]=k),Ar(e._startAt=Pn.set(f,b)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(jn?e._startAt.revert(uh):e._startAt.render(-1,!0)),e._zTime=t,!o)s(e._startAt,Qt,Qt);else if(!t)return}for(e._pt=e._ptCache=0,l=m&&Ei(l)||l&&!m,_=0;_<f.length;_++){if(R=f[_],U=R._gsap||Yf(f)[_]._gsap,e._ptLookup[_]=G={},Nf[U.id]&&Tr.length&&ph(),X=S===f?_:S.indexOf(R),I&&(L=new I).init(R,k||T,e,X,S)!==!1&&(e._pt=P=new mi(e._pt,R,L.name,0,1,L.render,L,0,L.priority),L._props.forEach(function(K){G[K]=P}),L.priority&&(C=1)),!I||k)for(b in T)Si[b]&&(L=Qf(b,T,e,X,R,S))?L.priority&&(C=1):G[b]=P=jf.call(e,R,b,"get",T[b],X,S,0,i.stringFilter);e._op&&e._op[_]&&e.kill(R,e._op[_]),y&&e._pt&&(Er=e,vn.killTweensOf(R,G,e.globalTime(t)),ee=!e.parent,Er=0),e._pt&&l&&(Nf[U.id]=1)}C&&sp(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!ee,h&&t<=0&&M.render(Qi,!0,!0)},GS=function(e,t,n,i,r,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,d,h,p;if(!c)for(c=e._ptCache[t]=[],h=e._ptLookup,p=e._targets.length;p--;){if(u=h[p][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return zf=1,e.vars[t]="+=0",ep(e,o),zf=0,l?Ul(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(p=c.length;p--;)d=c[p],u=d._pt||d,u.s=(i||i===0)&&!r?i:u.s+(i||0)+a*u.c,u.c=n-u.s,d.e&&(d.e=wn(n)+Qn(d.e)),d.b&&(d.b=u.s+Qn(d.b))},VS=function(e,t){var n=e[0]?wr(e[0]).harness:0,i=n&&n.aliases,r,a,o,l;if(!i)return t;r=lo({},t);for(a in i)if(a in r)for(l=i[a].split(","),o=l.length;o--;)r[l[o]]=r[a];return r},WS=function(e,t,n,i){var r=t.ease||i||"power1.inOut",a,o;if(si(t))o=n[e]||(n[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:r})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:r})},Nl=function(e,t,n,i,r){return Tn(e)?e.call(t,n,i,r):Hn(e)&&~e.indexOf("random(")?fo(e):e},xh=qf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Cg={};pi(xh+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return Cg[s]=1});xh=xh.split(",");var Pn=(function(s){ig(e,s);function e(n,i,r,a){var o;typeof i=="number"&&(r.duration=i,i=r,r=null),o=s.call(this,a?i:Ll(i))||this;var l=o.vars,c=l.duration,u=l.delay,d=l.immediateRender,h=l.stagger,p=l.overwrite,m=l.keyframes,x=l.defaults,f=l.scrollTrigger,g=i.parent||vn,S=(si(n)||rg(n)?ir(n[0]):"length"in i)?[n]:es(n),y,M,E,T,_,b,P,R;if(o._targets=S.length?Yf(S):Ul("GSAP target "+n+" not found. https://gsap.com",!Ti.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=p,m||h||ch(c)||ch(u)){i=o.vars;var C=i.easeReverse||i.yoyoEase;if(y=o.timeline=new ii({data:"nested",defaults:x||{},targets:g&&g.data==="nested"?g.vars.targets:S}),y.kill(),y.parent=y._dp=tr(o),y._start=0,h||ch(c)||ch(u)){if(T=S.length,P=h&&vg(h),Fs(h))for(_ in h)~xh.indexOf(_)&&(R||(R={}),R[_]=h[_]);for(M=0;M<T;M++)E=mh(i,Cg),E.stagger=0,C&&(E.easeReverse=C),R&&lo(E,R),b=S[M],E.duration=+Nl(c,tr(o),M,b,S),E.delay=(+Nl(u,tr(o),M,b,S)||0)-o._delay,!h&&T===1&&E.delay&&(o._delay=u=E.delay,o._start+=u,E.delay=0),y.to(b,E,P?P(M,b,S):0),y._ease=zt.none;y.duration()?c=u=0:o.timeline=0}else if(m){Ll(zi(y.vars.defaults,{ease:"none"})),y._ease=Kr(m.ease||i.ease||"none");var U=0,I,L,G;if(si(m))m.forEach(function(X){return y.to(S,X,">")}),y.duration();else{E={};for(_ in m)_==="ease"||_==="easeEach"||WS(_,m[_],E,m.easeEach);for(_ in E)for(I=E[_].sort(function(X,k){return X.t-k.t}),U=0,M=0;M<I.length;M++)L=I[M],G={ease:L.e,duration:(L.t-(M?I[M-1].t:0))/100*c},G[_]=L.v,y.to(S,G,U),U+=G.duration;y.duration()<c&&y.to({},{duration:c-y.duration()})}}c||o.duration(c=y.duration())}else o.timeline=0;return p===!0&&!kf&&(Er=tr(o),vn.killTweensOf(S),Er=0),Ns(g,tr(o),r),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(d||!c&&!m&&o._start===xn(g._time)&&Ei(d)&&yS(tr(o))&&g.data!=="nested")&&(o._tTime=-Qt,o.render(Math.max(0,-u)||0)),f&&mg(tr(o),f),o}var t=e.prototype;return t.render=function(i,r,a){var o=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-Qt&&!u?l:i<Qt?0:i,h,p,m,x,f,g,S,y;if(!c)SS(this,i,r,a);else if(d!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=d,y=this.timeline,this._repeat){if(x=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(x*100+i,r,a);if(h=xn(d%x),d===l?(m=this._repeat,h=c):(f=xn(d/x),m=~~f,m&&m===f?(h=c,m--):h>c&&(h=c)),g=this._yoyo&&m&1,g&&(h=c-h),f=co(this._tTime,x),h===o&&!a&&this._initted&&m===f)return this._tTime=d,this;m!==f&&this.vars.repeatRefresh&&!g&&!this._lock&&h!==x&&this._initted&&(this._lock=a=1,this.render(xn(x*m),!0).invalidate()._lock=0)}if(!this._initted){if(gg(this,u?i:h,a,r,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&m!==f))return this;if(c!==this._dur)return this.render(i,r,a)}if(this._rEase){var M=h<o;if(M!==this._inv){var E=M?o:c-o;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=E?(M?-1:1)/E:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=S=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=S=this._ease(h/c);if(this._from&&(this.ratio=S=1-S),this._tTime=d,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!r&&!f&&(Oi(this,"onStart"),this._tTime!==d))return this;for(p=this._pt;p;)p.r(S,p.d),p=p._next;y&&y.render(i<0?i:y._dur*y._ease(h/this._dur),r,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(u&&Ff(this,i,r,a),Oi(this,"onUpdate")),this._repeat&&m!==f&&this.vars.onRepeat&&!r&&this.parent&&Oi(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&Ff(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Ar(this,1),!r&&!(u&&!o)&&(d||o||g)&&(Oi(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,a,o,l){Bl||bi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||ep(this,c),u=this._ease(c/this._dur),GS(this,i,r,a,o,u,c,l)?this.resetTo(i,r,a,o,1):(Eh(this,0),this.parent||fg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Pl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!jn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Er&&Er.vars.overwrite!==!0)._first||Pl(this),this.parent&&a!==this.timeline.totalDuration()&&uo(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?es(i):o,c=this._ptLookup,u=this._pt,d,h,p,m,x,f,g;if((!r||r==="all")&&xS(o,l))return r==="all"&&(this._pt=0),Pl(this);for(d=this._op=this._op||[],r!=="all"&&(Hn(r)&&(x={},pi(r,function(S){return x[S]=1}),r=x),r=VS(o,r)),g=o.length;g--;)if(~l.indexOf(o[g])){h=c[g],r==="all"?(d[g]=r,m=h,p={}):(p=d[g]=d[g]||{},m=r);for(x in m)f=h&&h[x],f&&((!("kill"in f.d)||f.d.kill(x)===!0)&&Sh(this,f,"_pt"),delete h[x]),p!=="all"&&(p[x]=1)}return this._initted&&!this._pt&&u&&Pl(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return Dl(1,arguments)},e.delayedCall=function(i,r,a,o){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(i,r,a){return Dl(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,a){return vn.killTweensOf(i,r,a)},e})(zl);zi(Pn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});pi("staggerTo,staggerFrom,staggerFromTo",function(s){Pn[s]=function(){var e=new ii,t=Uf.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});var tp=function(e,t,n){return e[t]=n},Pg=function(e,t,n){return e[t](n)},XS=function(e,t,n,i){return e[t](i.fp,n)},qS=function(e,t,n){return e.setAttribute(t,n)},Th=function(e,t){return Tn(e[t])?Pg:yh(e[t])&&e.setAttribute?qS:tp},Ig=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},YS=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},np=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},ip=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},$S=function(e,t,n,i){for(var r=this._pt,a;r;)a=r._next,r.p===i&&r.modifier(e,t,n),r=a},ZS=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?Sh(this,t,"_pt"):t.dep||(n=1),t=i;return!n},JS=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},sp=function(e){for(var t=e._pt,n,i,r,a;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:a)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:a=t,t=n}e._pt=r},mi=(function(){function s(t,n,i,r,a,o,l,c,u){this.t=n,this.s=r,this.c=a,this.p=i,this.r=o||Ig,this.d=l||this,this.set=c||tp,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=JS,this.m=n,this.mt=r,this.tween=i},s})();pi(qf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return Xf[s]=1});Bi.TweenMax=Bi.TweenLite=Pn;Bi.TimelineLite=Bi.TimelineMax=ii;vn=new ii({sortChildren:!1,defaults:Fl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Ti.stringFilter=Jf;var jr=[],dh={},KS=[],ng=0,jS=0,Pf=function(e){return(dh[e]||KS).map(function(t){return t()})},kl=function(){var e=Date.now(),t=[];e-ng>2&&(Pf("matchMediaInit"),jr.forEach(function(n){var i=n.queries,r=n.conditions,a,o,l,c;for(o in i)a=Ds.matchMedia(i[o]).matches,a&&(l=1),a!==r[o]&&(r[o]=a,c=1);c&&(n.revert(),l&&t.push(n))}),Pf("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),ng=e,Pf("matchMedia"))},Lg=(function(){function s(t,n){this.selector=n&&Of(n),this.data=[],this._r=[],this.isReverted=!1,this.id=jS++,t&&this.add(t)}var e=s.prototype;return e.add=function(n,i,r){Tn(n)&&(r=i,i=n,n=Tn);var a=this,o=function(){var c=fn,u=a.selector,d;return c&&c!==a&&c.data.push(a),r&&(a.selector=Of(r)),fn=a,d=i.apply(a,arguments),Tn(d)&&a._r.push(d),fn=c,a.selector=u,a.isReverted=!1,d};return a.last=o,n===Tn?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var i=fn;fn=null,n(this),fn=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof Pn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var o=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof ii?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Pn)&&c.revert&&c.revert(n);r._r.forEach(function(u){return u(n,r)}),r.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=jr.length;a--;)jr[a].id===this.id&&jr.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(kl):o.removeEventListener("change",kl)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},s})(),QS=(function(){function s(t){this.contexts=[],this.scope=t,fn&&fn.data.push(this)}var e=s.prototype;return e.add=function(n,i,r){Fs(n)||(n={matches:n});var a=new Lg(0,r||this.scope),o=a.conditions={},l,c,u;fn&&!a.selector&&(a.selector=fn.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?u=1:(l=Ds.matchMedia(n[c]),l&&(jr.indexOf(a)<0&&jr.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(kl):l.addEventListener("change",kl),(a._mqs||(a._mqs=[])).push(l)));return u&&i(a,function(d){return a.add(null,d)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),vh={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return Tg(i)})},timeline:function(e){return new ii(e)},getTweensOf:function(e,t){return vn.getTweensOf(e,t)},getProperty:function(e,t,n,i){Hn(e)&&(e=es(e)[0]);var r=wr(e||{}).get,a=n?dg:hg;return n==="native"&&(n=""),e&&(t?a((Si[t]&&Si[t].get||r)(e,t,n,i)):function(o,l,c){return a((Si[o]&&Si[o].get||r)(e,o,l,c))})},quickSetter:function(e,t,n){if(e=es(e),e.length>1){var i=e.map(function(u){return ri.quickSetter(u,t,n)}),r=i.length;return function(u){for(var d=r;d--;)i[d](u)}}e=e[0]||{};var a=Si[t],o=wr(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var d=new a;oo._pt=0,d.init(e,n?u+n:u,oo,0,[e]),d.render(1,d),oo._pt&&ip(1,oo)}:o.set(e,l);return a?c:function(u){return c(e,l,n?u+n:u,o,1)}},quickTo:function(e,t,n){var i,r=ri.to(e,zi((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,u){return r.resetTo(t,l,c,u)};return a.tween=r,a},isTweening:function(e){return vn.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Kr(e.ease,Fl.ease)),K0(Fl,e||{})},config:function(e){return K0(Ti,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,a=e.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!Si[o]&&!Bi[o]&&Ul(t+" effect requires "+o+" plugin.")}),wf[t]=function(o,l,c){return n(es(o),zi(l||{},r),c)},a&&(ii.prototype[t]=function(o,l,c){return this.add(wf[t](o,Fs(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){zt[e]=Kr(t)},parseEase:function(e,t){return arguments.length?Kr(e,t):zt},getById:function(e){return vn.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new ii(e),i,r;for(n.smoothChildTiming=Ei(e.smoothChildTiming),vn.remove(n),n._dp=0,n._time=n._tTime=vn._time,i=vn._first;i;)r=i._next,(t||!(!i._dur&&i instanceof Pn&&i.vars.onComplete===i._targets[0]))&&Ns(n,i,i._start-i._delay),i=r;return Ns(vn,n,0),n},context:function(e,t){return e?new Lg(e,t):fn},matchMedia:function(e){return new QS(e)},matchMediaRefresh:function(){return jr.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||kl()},addEventListener:function(e,t){var n=dh[e]||(dh[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=dh[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:PS,wrapYoyo:IS,distribute:vg,random:Mg,snap:yg,normalize:CS,getUnit:Qn,clamp:TS,splitColor:wg,toArray:es,selector:Of,mapRange:bg,pipe:AS,unitize:RS,interpolate:LS,shuffle:xg},install:og,effects:wf,ticker:bi,updateRoot:ii.updateRoot,plugins:Si,globalTimeline:vn,core:{PropTween:mi,globals:lg,Tween:Pn,Timeline:ii,Animation:zl,getCache:wr,_removeLinkedListItem:Sh,reverting:function(){return jn},context:function(e){return e&&fn&&(fn.data.push(e),e._ctx=fn),fn},suppressOverwrites:function(e){return kf=e}}};pi("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return vh[s]=Pn[s]});bi.add(ii.updateRoot);oo=vh.to({},{duration:0});var eb=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},tb=function(e,t){var n=e._targets,i,r,a;for(i in t)for(r=n.length;r--;)a=e._ptLookup[r][i],a&&(a=a.d)&&(a._pt&&(a=eb(a,i)),a&&a.modifier&&a.modifier(t[i],e,n[r],i))},If=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,a){a._onInit=function(o){var l,c;if(Hn(r)&&(l={},pi(r,function(u){return l[u]=1}),r=l),t){l={};for(c in r)l[c]=t(r[c]);r=l}tb(o,r)}}}},ri=vh.registerPlugin({name:"attr",init:function(e,t,n,i,r){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],i,r,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)jn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},If("roundProps",Bf),If("modifiers"),If("snap",yg))||vh;Pn.version=ii.version=ri.version="3.15.1";ag=1;Hf()&&ho();var nb=zt.Power0,ib=zt.Power1,sb=zt.Power2,rb=zt.Power3,ab=zt.Power4,ob=zt.Linear,lb=zt.Quad,cb=zt.Cubic,ub=zt.Quart,hb=zt.Quint,db=zt.Strong,fb=zt.Elastic,pb=zt.Back,mb=zt.SteppedEase,gb=zt.Bounce,_b=zt.Sine,xb=zt.Expo,vb=zt.Circ;var Dg,Cr,mo,up,ra,yb,Ng,hp,Mb=function(){return typeof window<"u"},rr={},sa=180/Math.PI,go=Math.PI/180,po=Math.atan2,Fg=1e8,dp=/([A-Z])/g,Sb=/(left|right|width|margin|padding|x)/i,bb=/[\s,\(]\S/,Us={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},ap=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Eb=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Tb=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},wb=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Ab=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Vg=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Wg=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Rb=function(e,t,n){return e.style[t]=n},Cb=function(e,t,n){return e.style.setProperty(t,n)},Pb=function(e,t,n){return e._gsap[t]=n},Ib=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},Lb=function(e,t,n,i,r){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(r,a)},Db=function(e,t,n,i,r){var a=e._gsap;a[t]=n,a.renderTransform(r,a)},yn="transform",wi=yn+"Origin",Nb=function s(e,t){var n=this,i=this.target,r=i.style,a=i._gsap;if(e in rr&&r){if(this.tfm=this.tfm||{},e!=="transform")e=Us[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=sr(i,o)}):this.tfm[e]=a.x?a[e]:sr(i,e),e===wi&&(this.tfm.zOrigin=a.zOrigin);else return Us.transform.split(",").forEach(function(o){return s.call(n,o,t)});if(this.props.indexOf(yn)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(wi,t,"")),e=yn}(r||t)&&this.props.push(e,t,r[e])},Xg=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Fb=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,a;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(dp,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=hp(),(!r||!r.isStart)&&!n[yn]&&(Xg(n),i.zOrigin&&n[wi]&&(n[wi]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},qg=function(e,t){var n={target:e,props:[],revert:Fb,save:Nb};return e._gsap||ri.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},Yg,op=function(e,t){var n=Cr.createElementNS?Cr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Cr.createElement(e);return n&&n.style?n:Cr.createElement(e)},ki=function s(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(dp,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&s(e,_o(t)||t,1)||""},Ug="O,Moz,ms,Ms,Webkit".split(","),_o=function(e,t,n){var i=t||ra,r=i.style,a=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(Ug[a]+e in r););return a<0?null:(a===3?"ms":a>=0?Ug[a]:"")+e},lp=function(){Mb()&&window.document&&(Dg=window,Cr=Dg.document,mo=Cr.documentElement,ra=op("div")||{style:{}},yb=op("div"),yn=_o(yn),wi=yn+"Origin",ra.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Yg=!!_o("perspective"),hp=ri.core.reverting,up=1)},Og=function(e){var t=e.ownerSVGElement,n=op("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),r;i.style.display="block",n.appendChild(i),mo.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),mo.removeChild(n),r},Bg=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},$g=function(e){var t,n;try{t=e.getBBox()}catch{t=Og(e),n=1}return t&&(t.width||t.height)||n||(t=Og(e)),t&&!t.width&&!t.x&&!t.y?{x:+Bg(e,["x","cx","x1"])||0,y:+Bg(e,["y","cy","y1"])||0,width:0,height:0}:t},Zg=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&$g(e))},Ir=function(e,t){if(t){var n=e.style,i;t in rr&&t!==wi&&(t=yn),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(dp,"-$1").toLowerCase())):n.removeAttribute(t)}},Pr=function(e,t,n,i,r,a){var o=new mi(e._pt,t,n,0,1,a?Wg:Vg);return e._pt=o,o.b=i,o.e=r,e._props.push(n),o},zg={deg:1,rad:1,turn:1},Ub={grid:1,flex:1},Lr=function s(e,t,n,i){var r=parseFloat(n)||0,a=(n+"").trim().substr((r+"").length)||"px",o=ra.style,l=Sb.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,h=i==="px",p=i==="%",m,x,f,g;if(i===a||!r||zg[i]||zg[a])return r;if(a!=="px"&&!h&&(r=s(e,t,n,"px")),g=e.getCTM&&Zg(e),(p||a==="%")&&(rr[t]||~t.indexOf("adius")))return m=g?e.getBBox()[l?"width":"height"]:e[u],wn(p?r/m*d:r/100*m);if(o[l?"width":"height"]=d+(h?a:i),x=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,g&&(x=(e.ownerSVGElement||{}).parentNode),(!x||x===Cr||!x.appendChild)&&(x=Cr.body),f=x._gsap,f&&p&&f.width&&l&&f.time===bi.time&&!f.uncache)return wn(r/f.width*d);if(p&&(t==="height"||t==="width")){var S=e.style[t];e.style[t]=d+i,m=e[u],S?e.style[t]=S:Ir(e,t)}else(p||a==="%")&&!Ub[ki(x,"display")]&&(o.position=ki(e,"position")),x===e&&(o.position="static"),x.appendChild(ra),m=ra[u],x.removeChild(ra),o.position="absolute";return l&&p&&(f=wr(x),f.time=bi.time,f.width=x[u]),wn(h?m*r/d:m&&r?d/m*r:0)},sr=function(e,t,n,i){var r;return up||lp(),t in Us&&t!=="transform"&&(t=Us[t],~t.indexOf(",")&&(t=t.split(",")[0])),rr[t]&&t!=="transform"?(r=Wl(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:Ah(ki(e,wi))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=wh[t]&&wh[t](e,t,n)||ki(e,t)||$f(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Lr(e,t,r,n)+n:r},Ob=function(e,t,n,i){if(!n||n==="none"){var r=_o(t,e,1),a=r&&ki(e,r,1);a&&a!==n?(t=r,n=a):t==="borderColor"&&(n=ki(e,"borderTopColor"))}var o=new mi(this._pt,e.style,t,0,1,np),l=0,c=0,u,d,h,p,m,x,f,g,S,y,M,E;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=ki(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(x=e.style[t],e.style[t]=i,i=ki(e,t)||i,x?e.style[t]=x:Ir(e,t)),u=[n,i],Jf(u),n=u[0],i=u[1],h=n.match(Qr)||[],E=i.match(Qr)||[],E.length){for(;d=Qr.exec(i);)f=d[0],S=i.substring(l,d.index),m?m=(m+1)%5:(S.substr(-5)==="rgba("||S.substr(-5)==="hsla(")&&(m=1),f!==(x=h[c++]||"")&&(p=parseFloat(x)||0,M=x.substr((p+"").length),f.charAt(1)==="="&&(f=ea(p,f)+M),g=parseFloat(f),y=f.substr((g+"").length),l=Qr.lastIndex-y.length,y||(y=y||Ti.units[t]||M,l===i.length&&(i+=y,o.e+=y)),M!==y&&(p=Lr(e,t,x,y)||0),o._pt={_next:o._pt,p:S||c===1?S:",",s:p,c:g-p,m:m&&m<4||t==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=t==="display"&&i==="none"?Wg:Vg;return Vf.test(i)&&(o.e=0),this._pt=o,o},kg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Bb=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=kg[n]||n,t[1]=kg[i]||i,t.join(" ")},zb=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,a=n._gsap,o,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)o=r[c],rr[o]&&(l=1,o=o==="transformOrigin"?wi:yn),Ir(n,o);l&&(Ir(n,yn),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Wl(n,1),a.uncache=1,Xg(i)))}},wh={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var a=e._pt=new mi(e._pt,t,n,0,0,zb);return a.u=i,a.pr=-10,a.tween=r,e._props.push(n),1}}},Vl=[1,0,0,1,0,0],Jg={},Kg=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Hg=function(e){var t=ki(e,yn);return Kg(t)?Vl:t.substr(7).match(Gf).map(wn)},fp=function(e,t){var n=e._gsap||wr(e),i=e.style,r=Hg(e),a,o,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Vl:r):(r===Vl&&!e.offsetParent&&e!==mo&&!n.svg&&(l=i.display,i.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,mo.appendChild(e)),r=Hg(e),l?i.display=l:Ir(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):mo.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},cp=function(e,t,n,i,r,a){var o=e._gsap,l=r||fp(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,d=o.xOffset||0,h=o.yOffset||0,p=l[0],m=l[1],x=l[2],f=l[3],g=l[4],S=l[5],y=t.split(" "),M=parseFloat(y[0])||0,E=parseFloat(y[1])||0,T,_,b,P;n?l!==Vl&&(_=p*f-m*x)&&(b=M*(f/_)+E*(-x/_)+(x*S-f*g)/_,P=M*(-m/_)+E*(p/_)-(p*S-m*g)/_,M=b,E=P):(T=$g(e),M=T.x+(~y[0].indexOf("%")?M/100*T.width:M),E=T.y+(~(y[1]||y[0]).indexOf("%")?E/100*T.height:E)),i||i!==!1&&o.smooth?(g=M-c,S=E-u,o.xOffset=d+(g*p+S*x)-g,o.yOffset=h+(g*m+S*f)-S):o.xOffset=o.yOffset=0,o.xOrigin=M,o.yOrigin=E,o.smooth=!!i,o.origin=t,o.originIsAbsolute=!!n,e.style[wi]="0px 0px",a&&(Pr(a,o,"xOrigin",c,M),Pr(a,o,"yOrigin",u,E),Pr(a,o,"xOffset",d,o.xOffset),Pr(a,o,"yOffset",h,o.yOffset)),e.setAttribute("data-svg-origin",M+" "+E)},Wl=function(e,t){var n=e._gsap||new Kf(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=ki(e,wi)||"0",u,d,h,p,m,x,f,g,S,y,M,E,T,_,b,P,R,C,U,I,L,G,X,k,ee,K,te,Me,ae,ke,V,he;return u=d=h=x=f=g=S=y=M=0,p=m=1,n.svg=!!(e.getCTM&&Zg(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[yn]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[yn]!=="none"?l[yn]:"")),i.scale=i.rotate=i.translate="none"),_=fp(e,n.svg),n.svg&&(n.uncache?(ee=e.getBBox(),c=n.xOrigin-ee.x+"px "+(n.yOrigin-ee.y)+"px",k=""):k=!t&&e.getAttribute("data-svg-origin"),cp(e,k||c,!!k||n.originIsAbsolute,n.smooth!==!1,_)),E=n.xOrigin||0,T=n.yOrigin||0,_!==Vl&&(C=_[0],U=_[1],I=_[2],L=_[3],u=G=_[4],d=X=_[5],_.length===6?(p=Math.sqrt(C*C+U*U),m=Math.sqrt(L*L+I*I),x=C||U?po(U,C)*sa:0,S=I||L?po(I,L)*sa+x:0,S&&(m*=Math.abs(Math.cos(S*go))),n.svg&&(u-=E-(E*C+T*I),d-=T-(E*U+T*L))):(he=_[6],ke=_[7],te=_[8],Me=_[9],ae=_[10],V=_[11],u=_[12],d=_[13],h=_[14],b=po(he,ae),f=b*sa,b&&(P=Math.cos(-b),R=Math.sin(-b),k=G*P+te*R,ee=X*P+Me*R,K=he*P+ae*R,te=G*-R+te*P,Me=X*-R+Me*P,ae=he*-R+ae*P,V=ke*-R+V*P,G=k,X=ee,he=K),b=po(-I,ae),g=b*sa,b&&(P=Math.cos(-b),R=Math.sin(-b),k=C*P-te*R,ee=U*P-Me*R,K=I*P-ae*R,V=L*R+V*P,C=k,U=ee,I=K),b=po(U,C),x=b*sa,b&&(P=Math.cos(b),R=Math.sin(b),k=C*P+U*R,ee=G*P+X*R,U=U*P-C*R,X=X*P-G*R,C=k,G=ee),f&&Math.abs(f)+Math.abs(x)>359.9&&(f=x=0,g=180-g),p=wn(Math.sqrt(C*C+U*U+I*I)),m=wn(Math.sqrt(X*X+he*he)),b=po(G,X),S=Math.abs(b)>2e-4?b*sa:0,M=V?1/(V<0?-V:V):0),n.svg&&(k=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!Kg(ki(e,yn)),k&&e.setAttribute("transform",k))),Math.abs(S)>90&&Math.abs(S)<270&&(r?(p*=-1,S+=x<=0?180:-180,x+=x<=0?180:-180):(m*=-1,S+=S<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=h+a,n.scaleX=wn(p),n.scaleY=wn(m),n.rotation=wn(x)+o,n.rotationX=wn(f)+o,n.rotationY=wn(g)+o,n.skewX=S+o,n.skewY=y+o,n.transformPerspective=M+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[wi]=Ah(c)),n.xOffset=n.yOffset=0,n.force3D=Ti.force3D,n.renderTransform=n.svg?Hb:Yg?jg:kb,n.uncache=0,n},Ah=function(e){return(e=e.split(" "))[0]+" "+e[1]},rp=function(e,t,n){var i=Qn(t);return wn(parseFloat(t)+parseFloat(Lr(e,"x",n+"px",i)))+i},kb=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,jg(e,t)},na="0deg",Gl="0px",ia=") ",jg=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,h=n.skewX,p=n.skewY,m=n.scaleX,x=n.scaleY,f=n.transformPerspective,g=n.force3D,S=n.target,y=n.zOrigin,M="",E=g==="auto"&&e&&e!==1||g===!0;if(y&&(d!==na||u!==na)){var T=parseFloat(u)*go,_=Math.sin(T),b=Math.cos(T),P;T=parseFloat(d)*go,P=Math.cos(T),a=rp(S,a,_*P*-y),o=rp(S,o,-Math.sin(T)*-y),l=rp(S,l,b*P*-y+y)}f!==Gl&&(M+="perspective("+f+ia),(i||r)&&(M+="translate("+i+"%, "+r+"%) "),(E||a!==Gl||o!==Gl||l!==Gl)&&(M+=l!==Gl||E?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+ia),c!==na&&(M+="rotate("+c+ia),u!==na&&(M+="rotateY("+u+ia),d!==na&&(M+="rotateX("+d+ia),(h!==na||p!==na)&&(M+="skew("+h+", "+p+ia),(m!==1||x!==1)&&(M+="scale("+m+", "+x+ia),S.style[yn]=M||"translate(0, 0)"},Hb=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,h=n.scaleY,p=n.target,m=n.xOrigin,x=n.yOrigin,f=n.xOffset,g=n.yOffset,S=n.forceCSS,y=parseFloat(a),M=parseFloat(o),E,T,_,b,P;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=go,c*=go,E=Math.cos(l)*d,T=Math.sin(l)*d,_=Math.sin(l-c)*-h,b=Math.cos(l-c)*h,c&&(u*=go,P=Math.tan(c-u),P=Math.sqrt(1+P*P),_*=P,b*=P,u&&(P=Math.tan(u),P=Math.sqrt(1+P*P),E*=P,T*=P)),E=wn(E),T=wn(T),_=wn(_),b=wn(b)):(E=d,b=h,T=_=0),(y&&!~(a+"").indexOf("px")||M&&!~(o+"").indexOf("px"))&&(y=Lr(p,"x",a,"px"),M=Lr(p,"y",o,"px")),(m||x||f||g)&&(y=wn(y+m-(m*E+x*_)+f),M=wn(M+x-(m*T+x*b)+g)),(i||r)&&(P=p.getBBox(),y=wn(y+i/100*P.width),M=wn(M+r/100*P.height)),P="matrix("+E+","+T+","+_+","+b+","+y+","+M+")",p.setAttribute("transform",P),S&&(p.style[yn]=P)},Gb=function(e,t,n,i,r){var a=360,o=Hn(r),l=parseFloat(r)*(o&&~r.indexOf("rad")?sa:1),c=l-i,u=i+c+"deg",d,h;return o&&(d=r.split("_")[1],d==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),d==="cw"&&c<0?c=(c+a*Fg)%a-~~(c/a)*a:d==="ccw"&&c>0&&(c=(c-a*Fg)%a-~~(c/a)*a)),e._pt=h=new mi(e._pt,t,n,i,c,Eb),h.e=u,h.u="deg",e._props.push(n),h},Gg=function(e,t){for(var n in t)e[n]=t[n];return e},Vb=function(e,t,n){var i=Gg({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,u,d,h,p,m;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[yn]=t,o=Wl(n,1),Ir(n,yn),n.setAttribute("transform",c)):(c=getComputedStyle(n)[yn],a[yn]=t,o=Wl(n,1),a[yn]=c);for(l in rr)c=i[l],u=o[l],c!==u&&r.indexOf(l)<0&&(p=Qn(c),m=Qn(u),d=p!==m?Lr(n,l,c,m):parseFloat(c),h=parseFloat(u),e._pt=new mi(e._pt,o,l,d,h-d,ap),e._pt.u=m||0,e._props.push(l));Gg(o,i)};pi("padding,margin,Width,Radius",function(s,e){var t="Top",n="Right",i="Bottom",r="Left",a=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(o){return e<2?s+o:"border"+o+s});wh[e>1?"border"+s:s]=function(o,l,c,u,d){var h,p;if(arguments.length<4)return h=a.map(function(m){return sr(o,m,c)}),p=h.join(" "),p.split(h[0]).length===5?h[0]:p;h=(u+"").split(" "),p={},a.forEach(function(m,x){return p[m]=h[x]=h[x]||h[(x-1)/2|0]}),o.init(l,p,d)}});var pp={name:"css",register:lp,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var a=this._props,o=e.style,l=n.vars.startAt,c,u,d,h,p,m,x,f,g,S,y,M,E,T,_,b,P;up||lp(),this.styles=this.styles||qg(e),b=this.styles.props,this.tween=n;for(x in t)if(x!=="autoRound"&&(u=t[x],!(Si[x]&&Qf(x,t,n,i,e,r)))){if(p=typeof u,m=wh[x],p==="function"&&(u=u.call(n,i,e,r),p=typeof u),p==="string"&&~u.indexOf("random(")&&(u=fo(u)),m)m(this,e,x,u,n)&&(_=1);else if(x.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(x)+"").trim(),u+="",nr.lastIndex=0,nr.test(c)||(f=Qn(c),g=Qn(u),g?f!==g&&(c=Lr(e,x,c,g)+g):f&&(u+=f)),this.add(o,"setProperty",c,u,i,r,0,0,x),a.push(x),b.push(x,0,o[x]);else if(p!=="undefined"){if(l&&x in l?(c=typeof l[x]=="function"?l[x].call(n,i,e,r):l[x],Hn(c)&&~c.indexOf("random(")&&(c=fo(c)),Qn(c+"")||c==="auto"||(c+=Ti.units[x]||Qn(sr(e,x))||""),(c+"").charAt(1)==="="&&(c=sr(e,x))):c=sr(e,x),h=parseFloat(c),S=p==="string"&&u.charAt(1)==="="&&u.substr(0,2),S&&(u=u.substr(2)),d=parseFloat(u),x in Us&&(x==="autoAlpha"&&(h===1&&sr(e,"visibility")==="hidden"&&d&&(h=0),b.push("visibility",0,o.visibility),Pr(this,o,"visibility",h?"inherit":"hidden",d?"inherit":"hidden",!d)),x!=="scale"&&x!=="transform"&&(x=Us[x],~x.indexOf(",")&&(x=x.split(",")[0]))),y=x in rr,y){if(this.styles.save(x),P=u,p==="string"&&u.substring(0,6)==="var(--"){if(u=ki(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var R=e.style.perspective;e.style.perspective=u,u=ki(e,"perspective"),R?e.style.perspective=R:Ir(e,"perspective")}d=parseFloat(u)}if(M||(E=e._gsap,E.renderTransform&&!t.parseTransform||Wl(e,t.parseTransform),T=t.smoothOrigin!==!1&&E.smooth,M=this._pt=new mi(this._pt,o,yn,0,1,E.renderTransform,E,0,-1),M.dep=1),x==="scale")this._pt=new mi(this._pt,E,"scaleY",E.scaleY,(S?ea(E.scaleY,S+d):d)-E.scaleY||0,ap),this._pt.u=0,a.push("scaleY",x),x+="X";else if(x==="transformOrigin"){b.push(wi,0,o[wi]),u=Bb(u),E.svg?cp(e,u,0,T,0,this):(g=parseFloat(u.split(" ")[2])||0,g!==E.zOrigin&&Pr(this,E,"zOrigin",E.zOrigin,g),Pr(this,o,x,Ah(c),Ah(u)));continue}else if(x==="svgOrigin"){cp(e,u,1,T,0,this);continue}else if(x in Jg){Gb(this,E,x,h,S?ea(h,S+u):u);continue}else if(x==="smoothOrigin"){Pr(this,E,"smooth",E.smooth,u);continue}else if(x==="force3D"){E[x]=u;continue}else if(x==="transform"){Vb(this,u,e);continue}}else x in o||(x=_o(x)||x);if(y||(d||d===0)&&(h||h===0)&&!bb.test(u)&&x in o)f=(c+"").substr((h+"").length),d||(d=0),g=Qn(u)||(x in Ti.units?Ti.units[x]:f),f!==g&&(h=Lr(e,x,c,g)),this._pt=new mi(this._pt,y?E:o,x,h,(S?ea(h,S+d):d)-h,!y&&(g==="px"||x==="zIndex")&&t.autoRound!==!1?Ab:ap),this._pt.u=g||0,y&&P!==u?(this._pt.b=c,this._pt.e=P,this._pt.r=wb):f!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=Tb);else if(x in o)Ob.call(this,e,x,c,S?S+u:u);else if(x in e)this.add(e,x,c||e[x],S?S+u:u,i,r);else if(x!=="parseTransform"){Mh(x,u);continue}y||(x in o?b.push(x,0,o[x]):typeof e[x]=="function"?b.push(x,2,e[x]()):b.push(x,1,c||e[x])),a.push(x)}}_&&sp(this)},render:function(e,t){if(t.tween._time||!hp())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:sr,aliases:Us,getSetter:function(e,t,n){var i=Us[t];return i&&i.indexOf(",")<0&&(t=i),t in rr&&t!==wi&&(e._gsap.x||sr(e,"x"))?n&&Ng===n?t==="scale"?Ib:Pb:(Ng=n||{})&&(t==="scale"?Lb:Db):e.style&&!yh(e.style[t])?Rb:~t.indexOf("-")?Cb:Th(e,t)},core:{_removeProperty:Ir,_getMatrix:fp}};ri.utils.checkPrefix=_o;ri.core.getStyleSaver=qg;(function(s,e,t,n){var i=pi(s+","+e+","+t,function(r){rr[r]=1});pi(e,function(r){Ti.units[r]="deg",Jg[r]=1}),Us[i[13]]=s+","+e,pi(n,function(r){var a=r.split(":");Us[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");pi("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){Ti.units[s]="px"});ri.registerPlugin(pp);var Xl=ri.registerPlugin(pp)||ri,Pw=Xl.core.Tween;var Qg={F:{a:.587,d:[["M",.066,0],["L",.066,.745],["L",.576,.745],["L",.576,.61],["L",.221,.61],["L",.221,.421],["L",.526,.421],["L",.526,.286],["L",.221,.286],["L",.221,0]]},Y:{a:.672,d:[["M",.259,0],["L",.259,.325],["L",.011,.745],["L",.188,.745],["L",.368,.429],["L",.305,.429],["L",.484,.745],["L",.661,.745],["L",.414,.326],["L",.414,0]]},P:{a:.649,d:[["M",.066,0],["L",.066,.745],["L",.352,.745],["Q",.429,.745,.4885,.718],["Q",.548,.691,.582,.638],["Q",.616,.585,.616,.507],["Q",.616,.431,.5815,.378],["Q",.547,.325,.4875,.2975],["Q",.428,.27,.352,.27],["L",.221,.27],["L",.221,0],["M",.221,.405],["L",.353,.405],["Q",.386,.405,.41,.418],["Q",.434,.431,.4475,.454],["Q",.461,.477,.461,.507],["Q",.461,.538,.4475,.561],["Q",.434,.584,.41,.597],["Q",.386,.61,.353,.61],["L",.221,.61]]},C:{a:.772,d:[["M",.42,-.012],["Q",.34,-.012,.2715,.017],["Q",.203,.046,.152,.098],["Q",.101,.15,.0725,.22],["Q",.044,.29,.044,.373],["Q",.044,.456,.072,.5265],["Q",.1,.597,.151,.6485],["Q",.202,.7,.2705,.7285],["Q",.339,.757,.42,.757],["Q",.501,.757,.5655,.73],["Q",.63,.703,.675,.658],["Q",.72,.613,.739,.558],["L",.602,.492],["Q",.583,.546,.5355,.5815],["Q",.488,.617,.42,.617],["Q",.354,.617,.304,.586],["Q",.254,.555,.2265,.5005],["Q",.199,.446,.199,.373],["Q",.199,.3,.2265,.245],["Q",.254,.19,.304,.159],["Q",.354,.128,.42,.128],["Q",.488,.128,.5355,.1635],["Q",.583,.199,.602,.253],["L",.739,.187],["Q",.72,.132,.675,.087],["Q",.63,.042,.5655,.015],["Q",.501,-.012,.42,-.012]]},O:{a:.878,d:[["M",.439,-.012],["Q",.355,-.012,.283,.017],["Q",.211,.046,.1575,.0985],["Q",.104,.151,.074,.221],["Q",.044,.291,.044,.373],["Q",.044,.455,.0735,.525],["Q",.103,.595,.1565,.647],["Q",.21,.699,.282,.728],["Q",.354,.757,.439,.757],["Q",.524,.757,.596,.728],["Q",.668,.699,.7215,.647],["Q",.775,.595,.8045,.525],["Q",.834,.455,.834,.373],["Q",.834,.291,.804,.221],["Q",.774,.151,.7205,.0985],["Q",.667,.046,.595,.017],["Q",.523,-.012,.439,-.012],["M",.439,.128],["Q",.49,.128,.5335,.146],["Q",.577,.164,.61,.1965],["Q",.643,.229,.661,.274],["Q",.679,.319,.679,.373],["Q",.679,.427,.661,.4715],["Q",.643,.516,.61,.549],["Q",.577,.582,.5335,.5995],["Q",.49,.617,.439,.617],["Q",.388,.617,.3445,.5995],["Q",.301,.582,.268,.549],["Q",.235,.516,.217,.4715],["Q",.199,.427,.199,.373],["Q",.199,.319,.217,.274],["Q",.235,.229,.268,.1965],["Q",.301,.164,.3445,.146],["Q",.388,.128,.439,.128]]},R:{a:.667,d:[["M",.066,0],["L",.066,.745],["L",.351,.745],["Q",.428,.745,.4875,.718],["Q",.547,.691,.581,.638],["Q",.615,.585,.615,.507],["Q",.615,.431,.58,.3775],["Q",.545,.324,.486,.297],["L",.656,0],["L",.482,0],["L",.298,.329],["L",.398,.27],["L",.221,.27],["L",.221,0],["M",.221,.405],["L",.352,.405],["Q",.385,.405,.409,.418],["Q",.433,.431,.4465,.454],["Q",.46,.477,.46,.507],["Q",.46,.538,.4465,.561],["Q",.433,.584,.409,.597],["Q",.385,.61,.352,.61],["L",.221,.61]]}};function aa(s,e,t=0){let n=s<e;if(n){let r=Math.round(Math.min(s*.9,e*.78)),a=Math.round((s-r)/2),o=Math.round(Math.min(r*.68,e*.42)),l=e*.016,c=Math.min(24,Math.max(13,s*.039)),u=Math.round(Math.min(Math.max((e-o)/2,t+r*.54+l),e*.95-c*4.1-o-l*2)),d={x:a,y:u,w:r,h:o};return{P:n,toma:d,objeto:d,radio:Math.round(r*.05),hoja:{x:a,w:r,y:t,fin:u-l},sub:u+o+l*1.8}}let i=Math.round(s*.41);return{P:n,toma:{x:i,y:0,w:s-i,h:e},objeto:{x:i,y:0,w:s-i,h:e*.88},radio:0,hoja:{x:s*.04,w:s*.345,y:e*.07,fin:e*.8}}}var oa={r:.27,hex:[[-75.053,-.51,.148],[-74.585,-.51,.18],[-74.819,-.915,.194],[-74.351,-.915,.181],[-75.053,-1.32,.164],[-74.585,-1.32,.194],[-74.118,-1.32,.199],[-73.65,-1.32,.13],[-75.287,-1.725,.156],[-74.819,-1.725,.196],[-74.351,-1.725,.192],[-73.884,-1.725,.122],[-75.988,-2.13,.12],[-75.521,-2.13,.126],[-75.053,-2.13,.128],[-74.585,-2.13,.152],[-74.118,-2.13,.156],[-73.65,-2.13,.193],[-73.182,-2.13,.138],[-76.222,-2.535,.151],[-75.754,-2.535,.139],[-75.287,-2.535,.124],[-74.819,-2.535,.152],[-74.351,-2.535,.175],[-73.884,-2.535,.178],[-73.416,-2.535,.184],[-72.948,-2.535,.136],[-72.481,-2.535,.148],[-72.013,-2.535,.191],[-71.545,-2.535,.129],[-71.078,-2.535,.144],[-70.61,-2.535,.157],[-77.391,-2.94,.164],[-76.923,-2.94,.139],[-76.456,-2.94,.141],[-75.988,-2.94,.148],[-75.521,-2.94,.175],[-75.053,-2.94,.176],[-74.585,-2.94,.167],[-74.118,-2.94,.15],[-73.65,-2.94,.15],[-73.182,-2.94,.139],[-72.715,-2.94,.192],[-72.247,-2.94,.169],[-71.779,-2.94,.187],[-71.312,-2.94,.165],[-70.844,-2.94,.133],[-70.376,-2.94,.192],[-78.093,-3.345,.217],[-77.625,-3.345,.154],[-77.157,-3.345,.164],[-76.69,-3.345,.128],[-76.222,-3.345,.155],[-75.754,-3.345,.149],[-75.287,-3.345,.162],[-74.819,-3.345,.16],[-74.351,-3.345,.134],[-73.884,-3.345,.18],[-73.416,-3.345,.161],[-72.948,-3.345,.169],[-72.481,-3.345,.159],[-72.013,-3.345,.163],[-71.545,-3.345,.188],[-71.078,-3.345,.166],[-70.61,-3.345,.145],[-80.665,-3.75,.176],[-78.326,-3.75,.283],[-77.859,-3.75,.219],[-77.391,-3.75,.169],[-76.923,-3.75,.14],[-76.456,-3.75,.163],[-75.988,-3.75,.176],[-75.521,-3.75,.177],[-75.053,-3.75,.172],[-74.585,-3.75,.172],[-74.118,-3.75,.16],[-73.65,-3.75,.135],[-73.182,-3.75,.198],[-72.715,-3.75,.169],[-72.247,-3.75,.129],[-71.779,-3.75,.127],[-71.312,-3.75,.123],[-70.844,-3.75,.156],[-80.899,-4.155,.244],[-78.56,-4.155,.347],[-78.093,-4.155,.245],[-77.625,-4.155,.158],[-77.157,-4.155,.173],[-76.69,-4.155,.18],[-76.222,-4.155,.197],[-75.754,-4.155,.139],[-75.287,-4.155,.124],[-74.819,-4.155,.19],[-74.351,-4.155,.167],[-73.884,-4.155,.128],[-73.416,-4.155,.192],[-72.948,-4.155,.198],[-72.481,-4.155,.187],[-72.013,-4.155,.145],[-71.545,-4.155,.177],[-71.078,-4.155,.125],[-70.61,-4.155,.137],[-70.142,-4.155,.143],[-81.132,-4.56,.224],[-80.665,-4.56,.236],[-80.197,-4.56,.484],[-79.729,-4.56,.744],[-78.326,-4.56,.498],[-77.859,-4.56,.237],[-77.391,-4.56,.208],[-76.923,-4.56,.178],[-76.456,-4.56,.182],[-75.988,-4.56,.149],[-75.521,-4.56,.193],[-75.053,-4.56,.137],[-74.585,-4.56,.179],[-74.118,-4.56,.177],[-73.65,-4.56,.166],[-73.182,-4.56,.156],[-72.715,-4.56,.192],[-72.247,-4.56,.138],[-80.899,-4.965,.299],[-80.431,-4.965,.392],[-79.963,-4.965,.841],[-79.496,-4.965,1.125],[-78.56,-4.965,.5],[-78.093,-4.965,.347],[-77.625,-4.965,.267],[-77.157,-4.965,.179],[-76.69,-4.965,.156],[-76.222,-4.965,.137],[-75.754,-4.965,.177],[-75.287,-4.965,.192],[-74.819,-4.965,.161],[-74.351,-4.965,.13],[-73.884,-4.965,.175],[-73.416,-4.965,.186],[-72.948,-4.965,.196],[-80.665,-5.37,.226],[-80.197,-5.37,.64],[-79.729,-5.37,.569],[-79.262,-5.37,1.012],[-78.794,-5.37,.821],[-78.326,-5.37,.578],[-77.859,-5.37,.283],[-77.391,-5.37,.209],[-76.923,-5.37,.187],[-76.456,-5.37,.198],[-75.988,-5.37,.177],[-75.521,-5.37,.127],[-75.053,-5.37,.191],[-74.585,-5.37,.16],[-74.118,-5.37,.146],[-73.65,-5.37,.132],[-73.182,-5.37,.132],[-80.431,-5.775,.246],[-79.963,-5.775,.431],[-79.496,-5.775,.904],[-79.028,-5.775,1.002],[-78.56,-5.775,.965],[-78.093,-5.775,.673],[-77.625,-5.775,.316],[-77.157,-5.775,.154],[-76.69,-5.775,.168],[-76.222,-5.775,.141],[-75.754,-5.775,.188],[-75.287,-5.775,.195],[-74.819,-5.775,.192],[-74.351,-5.775,.153],[-73.884,-5.775,.19],[-73.416,-5.775,.198],[-80.665,-6.18,.204],[-80.197,-6.18,.264],[-79.729,-6.18,.601],[-79.262,-6.18,.613],[-78.794,-6.18,1.131],[-78.326,-6.18,.637],[-77.859,-6.18,.449],[-77.391,-6.18,.328],[-76.923,-6.18,.239],[-76.456,-6.18,.188],[-75.988,-6.18,.136],[-75.521,-6.18,.138],[-75.053,-6.18,.166],[-74.585,-6.18,.125],[-74.118,-6.18,.177],[-73.65,-6.18,.177],[-79.963,-6.585,.488],[-79.496,-6.585,.727],[-79.028,-6.585,1.069],[-78.56,-6.585,.953],[-78.093,-6.585,.55],[-77.625,-6.585,.358],[-77.157,-6.585,.28],[-76.69,-6.585,.186],[-76.222,-6.585,.135],[-75.754,-6.585,.181],[-75.287,-6.585,.18],[-74.819,-6.585,.168],[-74.351,-6.585,.142],[-73.884,-6.585,.157],[-73.416,-6.585,.13],[-79.729,-6.99,.473],[-79.262,-6.99,.788],[-78.794,-6.99,.974],[-78.326,-6.99,.688],[-77.859,-6.99,.511],[-77.391,-6.99,.515],[-76.923,-6.99,.267],[-76.456,-6.99,.165],[-75.988,-6.99,.153],[-75.521,-6.99,.184],[-75.053,-6.99,.146],[-74.585,-6.99,.142],[-74.118,-6.99,.191],[-79.496,-7.395,.458],[-79.028,-7.395,.614],[-78.56,-7.395,.737],[-78.093,-7.395,.988],[-77.625,-7.395,.76],[-77.157,-7.395,.459],[-76.69,-7.395,.25],[-76.222,-7.395,.209],[-75.754,-7.395,.203],[-75.287,-7.395,.184],[-74.819,-7.395,.15],[-74.351,-7.395,.146],[-79.262,-7.8,.596],[-78.794,-7.8,.823],[-78.326,-7.8,1.156],[-77.859,-7.8,1.094],[-77.391,-7.8,.548],[-76.923,-7.8,.38],[-76.456,-7.8,.268],[-75.988,-7.8,.136],[-75.521,-7.8,.197],[-75.053,-7.8,.165],[-74.585,-7.8,.166],[-74.118,-7.8,.151],[-78.56,-8.205,.878],[-78.093,-8.205,1.112],[-77.625,-8.205,.633],[-77.157,-8.205,.627],[-76.69,-8.205,.343],[-76.222,-8.205,.203],[-75.754,-8.205,.166],[-75.287,-8.205,.204],[-74.819,-8.205,.197],[-74.351,-8.205,.154],[-73.884,-8.205,.141],[-78.326,-8.61,1.087],[-77.859,-8.61,1.064],[-77.391,-8.61,.955],[-76.923,-8.61,.669],[-76.456,-8.61,.327],[-75.988,-8.61,.272],[-75.521,-8.61,.175],[-75.053,-8.61,.131],[-74.585,-8.61,.184],[-74.118,-8.61,.15],[-73.65,-8.61,.148],[-78.56,-9.015,.694],[-78.093,-9.015,.741],[-77.625,-9.015,1.223],[-77.157,-9.015,.835],[-76.69,-9.015,.572],[-76.222,-9.015,.362],[-75.754,-9.015,.189],[-75.287,-9.015,.141],[-74.819,-9.015,.193],[-74.351,-9.015,.16],[-73.884,-9.015,.132],[-73.416,-9.015,.148],[-78.326,-9.42,.474],[-77.859,-9.42,.765],[-77.391,-9.42,1.01],[-76.923,-9.42,.674],[-76.456,-9.42,.431],[-75.988,-9.42,.288],[-75.521,-9.42,.18],[-75.053,-9.42,.187],[-74.585,-9.42,.195],[-74.118,-9.42,.165],[-73.65,-9.42,.157],[-73.182,-9.42,.147],[-78.093,-9.825,.603],[-77.625,-9.825,1.101],[-77.157,-9.825,1.021],[-76.69,-9.825,.73],[-76.222,-9.825,.445],[-75.754,-9.825,.385],[-75.287,-9.825,.187],[-74.819,-9.825,.153],[-74.351,-9.825,.203],[-73.884,-9.825,.192],[-73.416,-9.825,.128],[-72.948,-9.825,.173],[-72.481,-9.825,.142],[-77.859,-10.23,.488],[-77.391,-10.23,.728],[-76.923,-10.23,.787],[-76.456,-10.23,.967],[-75.988,-10.23,.523],[-75.521,-10.23,.299],[-75.053,-10.23,.239],[-74.585,-10.23,.17],[-74.118,-10.23,.125],[-73.65,-10.23,.161],[-73.182,-10.23,.138],[-72.715,-10.23,.14],[-72.247,-10.23,.181],[-71.779,-10.23,.143],[-71.312,-10.23,.184],[-70.844,-10.23,.178],[-77.625,-10.635,.491],[-77.157,-10.635,.87],[-76.69,-10.635,1.207],[-76.222,-10.635,.801],[-75.754,-10.635,.755],[-75.287,-10.635,.48],[-74.819,-10.635,.295],[-74.351,-10.635,.15],[-73.884,-10.635,.13],[-73.416,-10.635,.165],[-72.948,-10.635,.125],[-72.481,-10.635,.169],[-72.013,-10.635,.177],[-71.545,-10.635,.145],[-71.078,-10.635,.132],[-77.391,-11.04,.728],[-76.923,-11.04,.607],[-76.456,-11.04,1.197],[-75.988,-11.04,1.092],[-75.521,-11.04,.615],[-75.053,-11.04,.459],[-74.585,-11.04,.344],[-74.118,-11.04,.151],[-73.65,-11.04,.18],[-73.182,-11.04,.189],[-72.715,-11.04,.139],[-72.247,-11.04,.158],[-71.779,-11.04,.174],[-71.312,-11.04,.149],[-70.844,-11.04,.182],[-69.909,-11.04,.128],[-77.157,-11.445,.518],[-76.69,-11.445,.777],[-76.222,-11.445,1.192],[-75.754,-11.445,.943],[-75.287,-11.445,.655],[-74.819,-11.445,.617],[-74.351,-11.445,.263],[-73.884,-11.445,.182],[-73.416,-11.445,.216],[-72.948,-11.445,.128],[-72.481,-11.445,.126],[-72.013,-11.445,.142],[-71.545,-11.445,.123],[-71.078,-11.445,.173],[-70.61,-11.445,.133],[-70.142,-11.445,.134],[-69.675,-11.445,.18],[-76.923,-11.85,.535],[-76.456,-11.85,.845],[-75.988,-11.85,.787],[-75.521,-11.85,.714],[-75.053,-11.85,.641],[-74.585,-11.85,.516],[-74.118,-11.85,.415],[-73.65,-11.85,.215],[-73.182,-11.85,.239],[-72.715,-11.85,.171],[-72.247,-11.85,.203],[-71.779,-11.85,.15],[-71.312,-11.85,.14],[-70.844,-11.85,.148],[-70.376,-11.85,.195],[-69.909,-11.85,.178],[-69.441,-11.85,.195],[-76.69,-12.255,.518],[-76.222,-12.255,.701],[-75.754,-12.255,.819],[-75.287,-12.255,1.071],[-74.819,-12.255,.791],[-74.351,-12.255,.467],[-73.884,-12.255,.353],[-73.416,-12.255,.272],[-72.948,-12.255,.227],[-72.481,-12.255,.211],[-72.013,-12.255,.139],[-71.545,-12.255,.178],[-71.078,-12.255,.166],[-70.61,-12.255,.156],[-70.142,-12.255,.161],[-69.675,-12.255,.188],[-69.207,-12.255,.151],[-76.456,-12.66,.474],[-75.988,-12.66,.738],[-75.521,-12.66,1.02],[-75.053,-12.66,1.075],[-74.585,-12.66,1.032],[-74.118,-12.66,.787],[-73.65,-12.66,.638],[-73.182,-12.66,.391],[-72.715,-12.66,.332],[-72.247,-12.66,.204],[-71.779,-12.66,.191],[-71.312,-12.66,.139],[-70.844,-12.66,.138],[-70.376,-12.66,.19],[-69.909,-12.66,.192],[-69.441,-12.66,.173],[-68.973,-12.66,.199],[-76.222,-13.065,.338],[-75.754,-13.065,.727],[-75.287,-13.065,.796],[-74.819,-13.065,.765],[-74.351,-13.065,1.173],[-73.884,-13.065,.669],[-73.416,-13.065,.496],[-72.948,-13.065,.521],[-72.481,-13.065,.362],[-72.013,-13.065,.319],[-71.545,-13.065,.326],[-71.078,-13.065,.175],[-70.61,-13.065,.168],[-70.142,-13.065,.173],[-69.675,-13.065,.155],[-69.207,-13.065,.169],[-75.988,-13.47,.389],[-75.521,-13.47,.483],[-75.053,-13.47,1.009],[-74.585,-13.47,1.009],[-74.118,-13.47,1.194],[-73.65,-13.47,1.123],[-73.182,-13.47,.64],[-72.715,-13.47,.655],[-72.247,-13.47,.461],[-71.779,-13.47,.515],[-71.312,-13.47,.399],[-70.844,-13.47,.255],[-70.376,-13.47,.174],[-69.909,-13.47,.221],[-69.441,-13.47,.14],[-76.222,-13.875,.2],[-75.754,-13.875,.324],[-75.287,-13.875,.637],[-74.819,-13.875,.507],[-74.351,-13.875,.743],[-73.884,-13.875,.698],[-73.416,-13.875,1.005],[-72.948,-13.875,1.18],[-72.481,-13.875,.74],[-72.013,-13.875,.741],[-71.545,-13.875,.674],[-71.078,-13.875,.414],[-70.61,-13.875,.355],[-70.142,-13.875,.209],[-69.675,-13.875,.244],[-69.207,-13.875,.202],[-75.988,-14.28,.215],[-75.521,-14.28,.323],[-75.053,-14.28,.293],[-74.585,-14.28,.53],[-74.118,-14.28,.827],[-73.65,-14.28,.711],[-73.182,-14.28,1.077],[-72.715,-14.28,1.077],[-72.247,-14.28,1.076],[-71.779,-14.28,.727],[-71.312,-14.28,.791],[-70.844,-14.28,.581],[-70.376,-14.28,.386],[-69.909,-14.28,.232],[-69.441,-14.28,.233],[-75.754,-14.685,.164],[-75.287,-14.685,.281],[-74.819,-14.685,.277],[-74.351,-14.685,.349],[-73.884,-14.685,.539],[-73.416,-14.685,.517],[-72.948,-14.685,.642],[-72.481,-14.685,.797],[-72.013,-14.685,.715],[-71.545,-14.685,1.117],[-71.078,-14.685,.615],[-70.61,-14.685,.519],[-70.142,-14.685,.436],[-69.675,-14.685,.408],[-75.053,-15.09,.235],[-74.585,-15.09,.166],[-74.118,-15.09,.323],[-73.65,-15.09,.341],[-73.182,-15.09,.539],[-72.715,-15.09,.671],[-72.247,-15.09,.611],[-71.779,-15.09,.868],[-71.312,-15.09,.984],[-70.844,-15.09,.844],[-70.376,-15.09,.807],[-69.909,-15.09,.675],[-69.441,-15.09,.549],[-74.819,-15.495,.171],[-74.351,-15.495,.197],[-73.884,-15.495,.266],[-73.416,-15.495,.285],[-72.948,-15.495,.299],[-72.481,-15.495,.494],[-72.013,-15.495,.729],[-71.545,-15.495,.799],[-71.078,-15.495,1.088],[-70.61,-15.495,.807],[-70.142,-15.495,.963],[-69.675,-15.495,.64],[-74.118,-15.9,.159],[-73.65,-15.9,.158],[-73.182,-15.9,.154],[-72.715,-15.9,.277],[-72.247,-15.9,.417],[-71.779,-15.9,.358],[-71.312,-15.9,.656],[-70.844,-15.9,.586],[-70.376,-15.9,.767],[-69.909,-15.9,.808],[-69.441,-15.9,.503],[-72.948,-16.305,.202],[-72.481,-16.305,.263],[-72.013,-16.305,.29],[-71.545,-16.305,.273],[-71.078,-16.305,.444],[-70.61,-16.305,.897],[-70.142,-16.305,1.08],[-69.675,-16.305,.951],[-69.207,-16.305,.498],[-72.247,-16.71,.206],[-71.779,-16.71,.198],[-71.312,-16.71,.409],[-70.844,-16.71,.467],[-70.376,-16.71,.71],[-69.909,-16.71,1.159],[-69.441,-16.71,.583],[-71.545,-17.115,.267],[-71.078,-17.115,.406],[-70.61,-17.115,.565],[-70.142,-17.115,1.03],[-69.675,-17.115,1.113],[-71.312,-17.52,.187],[-70.844,-17.52,.297],[-70.376,-17.52,.761],[-69.909,-17.52,.667],[-70.61,-17.925,.344],[-70.142,-17.925,.407]]};var Rh={n:7e3,tierra:[26,36,39,44,47,52,57,60,65,73,81,86,91,94,95,96,99,104,107,111,113,115,116,117,128,129,130,141,142,146,149,150,158,162,163,166,167,170,171,172,176,180,183,184,189,192,196,197,200,201,204,205,206,207,210,211,213,214,217,218,221,222,224,227,229,230,232,233,235,236,237,238,240,243,245,246,248,249,251,253,254,256,258,259,261,264,266,267,269,270,272,274,277,279,280,282,285,287,288,290,292,293,295,298,300,301,303,306,308,309,311,313,314,316,319,321,322,324,326,327,329,330,331,332,333,334,335,336,337,338,339,340,341,342,344,346,349,350,351,352,354,355,357,358,359,362,363,364,365,367,368,370,371,372,373,375,376,378,380,381,383,384,386,388,389,391,392,393,394,395,396,397,398,399,400,401,402,404,405,406,407,409,410,412,414,417,418,419,420,422,423,425,426,427,430,431,433,435,438,439,440,441,443,444,446,448,451,452,453,454,455,456,457,459,460,461,464,465,467,469,472,473,477,478,480,481,482,485,486,487,488,490,493,494,495,498,501,503,506,507,508,510,511,512,514,515,516,519,520,522,524,527,528,530,531,532,535,536,537,540,541,544,545,548,549,550,553,555,556,558,561,562,565,566,569,570,571,574,579,582,583,584,585,587,590,591,592,595,596,597,599,600,603,604,605,608,613,616,617,619,620,621,624,625,626,629,630,633,634,635,637,638,639,642,645,646,647,650,651,654,655,658,659,660,663,668,671,672,673,675,676,679,680,681,684,685,686,688,689,692,693,694,697,699,700,701,702,705,706,707,709,710,713,714,715,718,719,720,721,723,726,727,728,730,731,734,735,736,739,740,741,743,744,747,748,749,752,754,755,756,757,760,761,762,764,765,768,769,770,773,775,777,778,781,782,783,785,786,788,789,790,791,794,795,796,798,799,802,803,804,807,809,811,812,815,816,817,820,823,824,825,828,829,830,832,833,836,837,838,841,844,845,846,849,850,851,853,854,857,858,859,862,864,866,867,870,871,872,874,875,878,879,880,883,885,887,888,891,892,893,896,898,899,900,901,904,905,906,909,912,913,914,917,919,921,922,925,926,927,929,930,933,934,935,938,939,940,942,943,946,947,951,953,954,955,956,959,960,961,964,967,968,969,972,974,976,977,980,981,985,987,988,989,993,994,995,997,998,1001,1002,1003,1006,1008,1010,1011,1014,1015,1016,1019,1022,1023,1027,1028,1029,1031,1032,1035,1036,1040,1042,1044,1045,1048,1049,1050,1053,1056,1057,1058,1061,1063,1065,1066,1069,1070,1074,1078,1082,1083,1084,1087,1090,1091,1095,1097,1098,1099,1100,1103,1104,1105,1108,1110,1111,1112,1113,1116,1117,1118,1120,1121,1124,1125,1129,1131,1133,1134,1137,1138,1139,1142,1145,1146,1150,1152,1154,1155,1158,1159,1163,1165,1167,1171,1172,1176,1179,1180,1184,1188,1189,1192,1193,1194,1197,1199,1200,1201,1202,1205,1209,1210,1213,1214,1215,1218,1220,1222,1226,1227,1228,1231,1234,1235,1236,1239,1243,1244,1247,1248,1249,1252,1254,1256,1257,1260,1261,1265,1269,1270,1273,1277,1278,1281,1282,1283,1286,1290,1291,1294,1299,1302,1303,1304,1307,1309,1311,1315,1316,1320,1324,1325,1328,1332,1333,1336,1337,1341,1343,1345,1346,1349,1351,1354,1357,1358,1359,1362,1366,1370,1371,1375,1379,1380,1383,1387,1388,1391,1392,1393,1396,1398,1400,1401,1404,1405,1409,1412,1413,1417,1419,1421,1422,1425,1426,1430,1433,1434,1435,1438,1443,1446,1447,1451,1454,1455,1456,1459,1460,1464,1468,1469,1472,1474,1476,1477,1480,1481,1485,1487,1489,1490,1493,1498,1501,1502,1506,1508,1510,1511,1514,1515,1519,1523,1524,1527,1529,1532,1535,1536,1540,1542,1543,1544,1545,1548,1553,1557,1558,1561,1563,1565,1566,1569,1570,1574,1576,1577,1578,1579,1582,1587,1590,1591,1595,1597,1599,1600,1603,1608,1612,1613,1616,1618,1621,1624,1625,1629,1631,1633,1634,1637,1639,1642,1645,1646,1647,1650,1652,1654,1655,1658,1659,1660,1663,1665,1667,1668,1671,1673,1676,1679,1680,1681,1684,1686,1688,1689,1692,1697,1701,1702,1705,1707,1710,1713,1714,1715,1718,1720,1722,1723,1726,1728,1731,1734,1735,1736,1739,1741,1743,1744,1747,1749,1752,1756,1757,1760,1762,1765,1768,1769,1770,1773,1775,1781,1783,1786,1789,1790,1791,1794,1796,1798,1799,1802,1804,1807,1809,1812,1815,1817,1820,1823,1824,1825,1828,1830,1833,1836,1838,1841,1845,1846,1849,1851,1854,1857,1858,1859,1862,1864,1867,1870,1872,1875,1878,1879,1883,1885,1888,1891,1893,1896,1898,1901,1904,1906,1909,1912,1913,1914,1917,1919,1922,1925,1927,1930,1934,1935,1938,1940,1943,1946,1947,1948,1951,1953,1956,1959,1961,1964,1967,1968,1969,1972,1974,1980,1982,1985,1987,1990,1993,1995,1998,2001,2003,2006,2008,2011,2014,2016,2019,2023,2027,2029,2032,2035,2037,2040,2042,2045,2048,2050,2056,2057,2058,2061,2063,2066,2069,2071,2074,2076,2078,2079,2082,2084,2090,2092,2095,2097,2100,2103,2105,2112,2113,2116,2118,2121,2124,2126,2129,2131,2134,2137,2139,2145,2147,2150,2152,2155,2158,2160,2165,2167,2171,2173,2175,2176,2179,2181,2184,2186,2189,2192,2194,2201,2202,2205,2207,2210,2213,2215,2218,2220,2222,2223,2226,2228,2230,2236,2239,2241,2243,2244,2247,2249,2256,2257,2262,2265,2270,2273,2275,2278,2281,2283,2285,2291,2294,2296,2299,2302,2304,2309,2311,2317,2323,2325,2328,2330,2333,2336,2338,2340,2345,2346,2351,2354,2359,2362,2364,2366,2372,2380,2383,2385,2387,2388,2391,2393,2395,2399,2400,2401,2406,2409,2414,2417,2419,2421,2422,2425,2427,2435,2440,2443,2446,2448,2453,2455,2461,2469,2472,2474,2476,2477,2480,2482,2490,2495,2501,2503,2506,2508,2510,2514,2516,2524,2529,2532,2535,2537,2542,2545,2550,2558,2561,2563,2565,2566,2571,2579,2584,2586,2590,2592,2597,2600,2605,2613,2618,2620,2621,2624,2626,2631,2634,2639,2645,2647,2650,2652,2660,2668,2673,2675,2679,2681,2686,2687,2689,2694,2702,2705,2707,2713,2715,2723,2728,2730,2734,2736,2741,2744,2749,2757,2762,2770,2775,2778,2783,2789,2791,2794,2796,2804,2812,2817,2819,2823,2825,2830,2831,2833,2838,2846,2849,2851,2854,2859,2861,2867,2872,2880,2882,2885,2888,2893,2895,2901,2906,2909,2914,2916,2920,2922,2927,2929,2935,2938,2940,2943,2948,2950,2954,2956,2961,2969,2971,2974,2975,2977,2982,2984,2990,2993,2995,2998,3003,3005,3011,3016,3018,3024,3026,3029,3032,3037,3039,3045,3050,3058,3060,3066,3071,3079,3081,3084,3087,3092,3094,3100,3105,3113,3115,3118,3121,3126,3128,3134,3136,3139,3145,3147,3149,3155,3168,3170,3173,3176,3179,3181,3183,3187,3189,3191,3202,3204,3210,3215,3223,3225,3231,3236,3238,3244,3257,3259,3265,3270,3272,3276,3278,3280,3289,3291,3293,3299,3312,3314,3320,3323,3325,3327,3333,3335,3346,3348,3354,3361,3365,3367,3369,3378,3380,3382,3388,3401,3403,3409,3414,3416,3420,3422,3424,3435,3437,3441,3443,3450,3454,3456,3458,3467,3469,3471,3477,3490,3492,3498,3503,3505,3509,3511,3513,3522,3524,3526,3532,3539,3543,3545,3547,3558,3560,3566,3568,3579,3581,3587,3594,3598,3600,3602,3606,3613,3615,3619,3621,3623,3634,3636,3647,3649,3653,3655,3657,3666,3668,3670,3676,3678,3683,3689,3691,3702,3704,3710,3712,3716,3723,3725,3733,3738,3744,3746,3757,3759,3763,3765,3767,3771,3772,3778,3780,3788,3791,3793,3799,3801,3810,3812,3814,3822,3826,3827,3833,3835,3843,3846,3848,3854,3856,3860,3867,3869,3877,3881,3882,3888,3890,3901,3902,3903,3909,3911,3915,3916,3920,3922,3924,3932,3935,3937,3943,3945,3956,3958,3966,3970,3971,3975,3977,3979,3987,3990,3992,3998,4e3,4004,4011,4013,4021,4026,4032,4034,4045,4047,4053,4055,4060,4066,4068,4076,4079,4081,4085,4087,4089,4100,4102,4110,4115,4121,4123,4134,4136,4142,4144,4155,4156,4157,4165,4170,4176,4178,4189,4191,4197,4199,4204,4210,4212,4216,4223,4225,4231,4233,4244,4246,4254,4259,4265,4267,4271,4278,4280,4286,4288,4292,4299,4301,4305,4309,4312,4314,4320,4322,4333,4335,4343,4348,4354,4356,4360,4362,4367,4369,4375,4377,4388,4390,4398,4403,4409,4411,4422,4424,4430,4432,4436,4443,4445,4449,4451,4456,4458,4464,4466,4477,4479,4483,4487,4498,4500,4504,4511,4513,4519,4521,4525,4532,4534,4538,4540,4542,4545,4553,4555,4559,4566,4568,4572,4575,4576,4580,4587,4589,4593,4595,4600,4602,4608,4610,4614,4621,4623,4627,4631,4642,4644,4648,4655,4657,4661,4665,4669,4676,4678,4682,4684,4689,4697,4699,4703,4710,4712,4716,4720,4724,4731,4733,4737,4744,4746,4750,4754,4758,4765,4767,4771,4773,4784,4786,4788,4792,4799,4801,4805,4809,4813,4820,4822,4826,4828,4833,4835,4839,4841,4843,4847,4854,4856,4860,4864,4868,4873,4875,4877,4881,4888,4890,4894,4898,4902,4909,4911,4915,4917,4923,4928,4930,4932,4936,4943,4945,4949,4957,4964,4966,4970,4977,4979,4983,4987,4991,4998,5e3,5004,5012,5017,5019,5021,5025,5032,5034,5038,5046,5053,5055,5059,5067,5068,5072,5076,5080,5087,5089,5093,5101,5106,5108,5110,5114,5121,5123,5127,5135,5142,5144,5148,5156,5161,5165,5169,5176,5178,5182,5190,5197,5199,5203,5211,5212,5216,5224,5231,5233,5237,5245,5250,5252,5254,5258,5265,5267,5271,5279,5286,5288,5292,5300,5301,5305,5309,5313,5320,5322,5326,5334,5341,5343,5347,5356,5360,5368,5375,5377,5389,5394,5398,5402,5409,5411,5423,5432,5445,5449,5457,5466,5478,5487,5500,5512,5521,5534,5555,5567,5589,5601,5610,5622,5644,5651,5656,5665,5678,5699,5733,5767,5788,5800,5822,5829,5855,5877,5911,5918,5966,6e3,6007,6055,6110,6144,6199,6233,6288,6343]};var Nt=[2,8.5,14,19.5,24,28.5,35,40,46,50.5,54.5,60.5,64.5,70],la=Nt[13],ye={distribuidora:3.63,marcas:4.88,sede:6.34,huancayo:7.23,mision:8.84,importar:9.68,distribuir:10.28,calidad:10.81,peru:12.73,directo:14.54,conMarcas:15.55,permiso:16.42,todo:17.29,original:18.39,exploramos:20,otrosPaises:20.85,tendencias:22.42,ferias:24.34,feria1:25.36,feria2:26.66,feria3:27.34,distribuimos:28.66,marcaHoy:29.39,te:30.47,perlas:30.83,jugo:31.22,anio:32.01,marcaNueva:33.39,registro:36,sanitario:36.44,venta:37.72,boleta:38.38,factura:38.92,abastecemos:40.35,bodegas:40.95,minimarkets:41.47,cafeterias:42.23,precios:43.35,volumen:43.84,material:44.3,desdeHuancayo:46.34,despachamos:46.95,provincias:47.48,cajas:49.1,selladas:49.41,universidades:51.52,enFerias:52.64,eventos:53.15,vision:54.95,lideres:56,internacionales:56.56,solidez:58.46,cobertura:59.09,integridad:60.6,valorCalidad:61.55,compromiso:62.39,cercania:63.29,cierre:64.55,cotiza:66.42,whatsapp:67.32},qn=.5,Yn=.28,[Uw,e1,t1,r1,n1,mp,gp,i1,a1,o1,Ch,s1]=Nt,l1={somos:[ye.distribuidora-.6,e1+Yn,"fondo"],mision:[e1-qn,t1+Yn,"fondo"],directo:[t1-qn,r1+.05,"fondo"],paises:[ye.tendencias-qn,n1+Yn,"fondo"],ferias:[n1-qn,mp+.1,"fondo"],producto:[mp+.8,gp-.1,"producto"],garantia:[gp-.2,ye.venta+.4,"fondo"],boleta:[ye.venta-.15,i1+Yn,"fondo"],clientes:[i1-qn,a1+.1,"fondo"],eventoA:[o1-qn,Ch+Yn,"fondo"],eventoB:[ye.enFerias-.4,Ch+Yn,"fondo"],eventoC:[ye.eventos-.4,Ch+Yn,"fondo"],vision:[Ch-qn,s1+Yn,"fondo"],valores:[s1-qn,Nt[12]+.05,"fondo"]},Yb=[[0,ye.distribuidora+.5],[r1-.3,ye.tendencias+.15],[mp,gp-.1],[a1-.2,o1-.05],[Nt[12]-.1,la+9]],c1=s=>Math.max(0,...Yb.map(([e,t])=>Math.min(1,(s-e)/.25+(e?0:1),(t-s)/.3)));var $b=6,u1=s=>/\.(mp4|webm|mov|m4v)$/i.test(s),Zb={somos:[[3,.46,.45,1.02],[8.8,.5,.45,1.12]],mision:[[8,.47,.6,1.22],[14.3,.47,.6,1.1]],directo:[[13.6,.5,.5,1],[16.2,.5,.5,1],[19.6,.5,.55,1.06]],paises:[[21.9,.56,.45,1],[24.3,.58,.47,1.1]],ferias:[[23.5,.48,.5,1],[28.6,.52,.47,1.08]],garantia:[[34.8,.5,.55,1],[38,.5,.6,1.12]],boleta:[[37.5,.46,.5,1],[40,.46,.5,1.1]],clientes:[[39.5,.49,.5,1],[46,.49,.5,1.04]],eventoA:[[51.8,.5,.5,1],[53.4,.2,.5,1]],eventoB:[[52,.8,.5,1]],vision:[[54,.5,.55,1.12],[60.8,.48,.5,1]],valores:[[60,.47,.5,1],[64.6,.47,.5,1.06]]},Ph=s=>s*s*(3-2*s),ql=(s,e,t)=>Math.min(t,Math.max(e,s));function Jb(s,e,t){let n=["eventoA","eventoB","eventoC"].indexOf(s);if(n<0)return t;let i=Ph(ql((e-ye.enFerias+.3)/.55,0,1)),r=Ph(ql((e-ye.eventos+.3)/.55,0,1)),a=r/3,o=i*(1-a)/2,l=[0,1-a-o,1-a][n],c=[1-a-o,o,a][n],u=n?2:0;return{x:t.x+l*t.w+u,y:t.y,w:Math.max(0,c*t.w-u),h:t.h}}var h1=["directo","clientes"],Kb=(s,e,t,n)=>h1.includes(s)&&!t.P?{...t.toma,y:n*.12,h:Math.min(n*.69,t.toma.w*.72)}:Jb(s,e,t.toma);function jb(s,e){let t=Zb[s];if(!t)return[.5,.5,1];if(e<=t[0][0])return t[0].slice(1);let n=t.findIndex(o=>e<o[0]);if(n<0)return t[t.length-1].slice(1);let[i,r]=[t[n-1],t[n]],a=Ph((e-i[0])/(r[0]-i[0]));return[1,2,3].map(o=>i[o]+(r[o]-i[o])*a)}function d1(s){let e=s?.REAL_MEDIA||{},t=s?.disponibles,n=f=>{let g=document.createElement("div");return g.className=f,g.setAttribute("aria-hidden","true"),g},i=n("cine-media"),r=n("cine-media cine-media-frente"),a={},o=1,l=1,c=aa(1,1),u=Object.entries(l1).map(([f,[g,S,y]])=>{let M=e[f]||{};a[f]=0;let E=[M.src,M.fallbackSrc].filter(T=>T&&(!t||t.includes(T)));return{nombre:f,ini:g,fin:S,modo:y,c:M,fuentes:E,caja:null,el:null,lista:!1,pedida:!1}}).filter(f=>f.fuentes.length),d=null;function h(f){f.pedida=!0;let g=f.fuentes.shift();if(!g)return;let S=u1(g),y=document.createElement(S?"video":"img"),M=f.modo==="producto"&&!S&&f.c.isCutoutPng;if(f.caja||(f.caja=n(""),(f.modo==="fondo"?i:r).append(f.caja),x(f)),f.caja.className=`cine-medio cine-medio-${f.modo} medio-${f.nombre}${M?" es-recorte":""}`,f.caja.replaceChildren(y),f.modo==="fondo"){let T=n("cine-velo");T.style.opacity=f.c.overlayOpacity??0,f.caja.append(T),h1.includes(f.nombre)&&f.caja.append(n("cine-sombra"))}let E=()=>{f.el===y&&(f.lista=!1,f.el=null,h(f))};f.el=y,y.addEventListener("error",E,{once:!0}),S?(y.muted=y.defaultMuted=!0,y.loop=!0,y.playsInline=!0,y.preload="auto",y.addEventListener("loadeddata",()=>{y.playbackRate=Math.min(1,Math.max(.75,y.duration/(f.fin-f.ini)||1)),f.lista=!0,d?.()},{once:!0})):(y.alt="",y.decoding="async",y.addEventListener("load",()=>{f.lista=!0,d?.()},{once:!0})),y.src=g,S&&y.load()}let p=(f,g,S)=>Ph(ql(Math.min((f-g)/.4,(S-f)/.3),0,1));function m(f,g,S){let y=f.el,M=y.videoWidth||y.naturalWidth||16,E=y.videoHeight||y.naturalHeight||9,T=c.toma,_=Math.max(T.w/M,T.h/E),b=Math.max(S.w/M,S.h/E)/_,[P,R,C]=jb(f.nombre,g),U=b*C,I=M*_*U,L=E*_*U,G=o+"x"+l;f.medida!==G&&(f.medida=G,y.style.width=`${M*_}px`,y.style.height=`${E*_}px`),y.style.transform=`translate(${(S.x+ql(S.w/2-P*I,S.w-I,0)).toFixed(1)}px, ${(S.y+ql(S.h*.48-R*L,S.h-L,0)).toFixed(1)}px) scale(${U.toFixed(4)})`}let x=f=>{if(f.modo!=="producto"||!f.caja)return;let g=c.toma;Object.assign(f.caja.style,{left:`${g.x+g.w*.14}px`,top:`${g.y+g.h*.12}px`,width:`${g.w*.72}px`,height:`${g.h*.76}px`})};return{fondo:i,frente:r,enPausa(f){d=f},medir(f,g,S){o=f,l=g,c=S,u.forEach(x)},pintar(f,g,S=null){for(let y of u){let M=f>=y.ini&&f<y.fin,E=S?.film===y.nombre?S:null;!y.pedida&&(g||d)&&f>=y.ini-$b&&f<y.fin&&h(y);let T=u.some(b=>b!==y&&b.modo==="fondo"&&Math.abs(b.ini-y.fin)<1.2&&b.ini<y.fin&&b.lista),_=a[y.nombre]=!y.lista||!M?0:E?Math.min(1,E.k*4):y.nombre==="eventoB"||y.nombre==="eventoC"?1:p(f,["somos","garantia","boleta"].includes(y.nombre)||y.modo==="producto"?y.ini:-9,T?999:y.fin);if(y.caja){if(y.caja.style.opacity=_,y.caja.style.visibility=_>0?"visible":"hidden",y.modo==="producto")y.caja.style.transform=`translateY(${(Math.sin(f*1.2)*.8).toFixed(2)}cqh) scale(${(.95+_*.05).toFixed(3)})`;else if(y.modo==="fondo"&&_>0){let b=Kb(y.nombre,f,c,l),P=E&&E.k<1?E:null,R=[b.y,b.x+b.w,b.y+b.h,b.x];P&&(R[0]=Math.max(R[0],P.y-P.h/2),R[1]=Math.min(R[1],P.x+P.w/2),R[2]=Math.min(R[2],P.y+P.h/2),R[3]=Math.max(R[3],P.x-P.w/2));let C=R[1]<=R[3]||R[2]<=R[0]?"inset(50%)":`inset(${R[0].toFixed(1)}px ${(o-R[1]).toFixed(1)}px ${(l-R[2]).toFixed(1)}px ${R[3].toFixed(1)}px round ${(P?P.r:0).toFixed(1)}px)`;y.corte!==C&&(y.corte=C,y.caja.style.clipPath=y.caja.style.webkitClipPath=C),y.el&&m(y,f,b)}y.el?.tagName==="VIDEO"&&y.lista&&(M&&g?y.el.paused&&!y.negado&&(y.negado=!0,y.el.play().then(()=>{y.negado=!1},b=>{b.name==="NotAllowedError"&&y.fuentes[0]&&!u1(y.fuentes[0])&&(y.lista=!1,h(y))})):(!y.el.paused||!M&&y.el.currentTime>0)&&(y.el.pause(),y.negado=!1,M||(y.el.currentTime=0)))}}return a},pausar(){u.forEach(f=>{f.el?.tagName==="VIDEO"&&f.el.pause(),f.negado=!1})},destruir(){d=null,u.forEach(f=>{f.fuentes=[],f.el?.tagName==="VIDEO"&&(f.el.removeAttribute("src"),f.el.load())}),i.remove(),r.remove()}}}var Qb=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),xo=(s,e,t)=>s+(e-s)*t,vo=s=>1-(1-s)**4,yo=s=>s<.5?4*s**3:1-(2-2*s)**3/2,Mn=(s,e,t)=>Qb((s-e)/t),hn=s=>`<svg class="cv-ico" viewBox="0 0 48 48" aria-hidden="true">${s}</svg>`,an=(s,e=0)=>`<path d="${s}" pathLength="1" stroke-dasharray="1.02" data-a="traza" data-r="${e}"/>`,ca={importar:hn('<path d="M4 33h40l-5 9H10z"/><g data-a="baja" data-r=".1"><path d="M24 4v7M15 11h18v11H15zM21 11v11M27 11v11"/></g><path d="M12 33v-7h24v7"/>'),distribuir:hn('<g data-a="corre"><path d="M4 13h24v20H4zM28 20h9l6 7v6H28z"/><circle cx="13" cy="36" r="4"/><circle cx="35" cy="36" r="4"/></g><path d="M2 42h44" stroke-dasharray="5 4"/>'),marca:hn(`${an("M24 5a19 19 0 1 1 0 38a19 19 0 1 1 0-38")}${an("M5 24h38M24 5c-7 6-9 12-9 19s2 13 9 19c7-6 9-12 9-19s-2-13-9-19",.2)}`),tienda:hn('<path d="M8 8h32l5 11c0 4-6 5-7 1-1 4-8 4-9 0-1 4-9 4-10 0-1 4-8 4-9 0-1 4-7 3-7-1z"/><path d="M8 23v18h32V23"/><path d="M27 41V29h8v12M13 29h9v7h-9z"/>'),permiso:hn(`${an("M12 4h18l8 8v32H12zM30 4v8h8")}${an("M18 27l6 6 10-12",.25)}`),tendencia:hn(`<path d="M5 5v38h38"/>${an("M10 36l9-10 7 6 14-20")}${an("M31 11l9 1 0 9",.45)}`),gafete:hn(`<path d="M16 3l8 10 8-10"/><rect x="9" y="13" width="30" height="31" rx="5"/><circle cx="24" cy="25" r="5"/>${an("M15 38c2-5 16-5 18 0",.1)}`),documento:hn(`<path d="M12 4h18l8 8v32H12z"/><path d="M30 4v8h8"/>${an("M18 20h14")}${an("M18 27h14",.15)}${an("M18 34h9",.3)}`),bodega:hn('<path d="M6 9h36l3 9H3z"/><path d="M7 22v20h34V22M20 42V29h9v13"/><g data-a="baja"><path d="M3 18c0 5 8 5 8 0 0 5 9 5 9 0 0 5 8 5 8 0 0 5 9 5 9 0 0 5 8 5 8 0"/></g>'),minimarket:hn('<g data-a="corre"><path d="M3 7h7l6 23h20l6-17H13"/><circle cx="19" cy="38" r="3.4"/><circle cx="33" cy="38" r="3.4"/></g>'),cafeteria:hn(`<path d="M8 20h27v12a10 10 0 0 1-10 10h-7A10 10 0 0 1 8 32zM35 23h3a5 5 0 0 1 0 11h-3"/>${an("M16 14c-3-4 3-5 0-10")}${an("M26 14c-3-4 3-5 0-10",.2)}`),precios:hn('<g data-a="crece"><path d="M4 32h10v11H4z"/></g><g data-a="crece" data-r=".18"><path d="M19 21h10v22H19zM19 32h10"/></g><g data-a="crece" data-r=".36"><path d="M34 7h10v36H34zM34 19h10M34 31h10"/></g>'),material:hn('<path d="M12 44h24M24 44V40"/><g data-a="crece" data-r=".05"><path d="M12 4h24v36H12z"/><path d="M18 12h12M18 19h12"/><circle cx="24" cy="30" r="5"/></g>'),pin:hn('<g data-a="baja"><path d="M24 44C14 31 9 25 9 18a15 15 0 0 1 30 0c0 7-5 13-15 26z"/><circle cx="24" cy="18" r="6"/></g>'),solidez:hn('<g data-a="crece"><path d="M4 34h19v9H4zM25 34h19v9H25z"/></g><g data-a="baja" data-r=".15"><path d="M14 23h20v9H14z"/></g><g data-a="baja" data-r=".32"><path d="M19 12h10v9H19z"/></g>'),cobertura:hn(`${an("M24 24L9 11M24 24l17-9M24 24L10 38M24 24l15 14M24 24V5")}<circle cx="24" cy="24" r="4.5"/><circle cx="8" cy="10" r="3"/><circle cx="42" cy="14" r="3"/><circle cx="9" cy="39" r="3"/><circle cx="40" cy="39" r="3"/><circle cx="24" cy="5" r="3"/>`),integridad:hn(`${an("M24 4l17 6v13c0 11-8 17-17 21C15 40 7 34 7 23V10z")}${an("M16 24l6 6 11-13",.3)}`),calidad:hn(an("M24 5l6 13 14 1-11 9 4 14-13-8-13 8 4-14L4 19l14-1z")),compromiso:hn(`${an("M4 14l9-4 11 6 11-6 9 4v18l-7 3")}${an("M11 35l10 7c2 1 4 0 4-2 2 2 5 1 5-1 3 1 5-1 4-3 2 0 4-2 3-4L24 22l-6 5c-3 1-5-2-4-4l6-7",.2)}`),cercania:hn(an("M24 42C9 32 4 25 4 17A10 10 0 0 1 24 13a10 10 0 0 1 20 4c0 8-5 15-20 25z")),recibo:hn(`<path d="M11 4h26v39l-4.3-3.5-4.3 3.5-4.4-3.5-4.4 3.5-4.3-3.5L11 43z"/>${an("M18 14h12")}${an("M18 22h12",.15)}${an("M18 30h7",.3)}`),caja:hn(`<path d="M5 15l19-9 19 9v19l-19 9-19-9z"/><path d="M5 15l19 9 19-9M24 24v19"/>${an("M14.5 10.5l19 9v7")}`),universidad:hn(`<path d="M3 18L24 8l21 10-21 10z"/><path d="M11 23v11c7 7 19 7 26 0V23"/>${an("M43 19v13")}`),calendario:hn(`<path d="M6 10h36v32H6zM6 19h36M15 5v9M33 5v9"/>${an("M16 30l6 6 11-12")}`),whatsapp:'<svg class="cv-ico cv-ico-wa" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.200-1.400A10 10 0 1 0 12 2zm5.800 14.100c-.2.700-1.400 1.300-2 1.400-.5.100-1.200.1-1.900-.1-.4-.1-1-.3-1.700-.6-3-1.300-5-4.3-5.100-4.500-.2-.2-1.200-1.600-1.200-3.100s.8-2.200 1.100-2.500c.3-.3.600-.4.800-.4h.6c.2 0 .4 0 .6.5l.9 2.100c.1.2.1.300 0 .5l-.3.5-.5.500c-.1.100-.3.300-.1.600.2.300.800 1.300 1.700 2.100 1.200 1 2.100 1.400 2.400 1.500.3.100.5.100.6-.1l.9-1.100c.2-.3.4-.2.6-.1l2 1c.3.100.5.200.6.300.1.200.1.700-.1 1.400z"/></svg>'},kt=(s,e,t="")=>`<span class="cv-t ${t}" data-t="${s}" data-v="${e}"></span>`,f1=(s,e,t,n="",i="")=>`<span class="cv-cifra ${n}" data-v="${e}" data-d="${t}">${[...s].map(r=>`<span class="cv-dig"><span class="cv-rueda" data-n="${r}">${"01234567890123456789".split("").map(a=>`<i>${a}</i>`).join("")}</span></span>`).join("")}${i&&`<b>${i}</b>`}</span>`,Os=(s,e,t,n,i)=>({id:s,t:e,c:t,html:n,...i}),p1=(s,e,t,n)=>Os(s,e,"cv-celda",ca[t]+`<span class="cv-pila">${n}</span>`),On=(s,e,t,n)=>p1(s,e,t,kt(n,e,"cv-fuerte")),Ai=(s,e,...t)=>Os(s,e,"cv-titulo",t.join("")),_p=s=>`<span class="cv-visto" data-v="${s}">${hn(an("M9 25l10 10 20-22"))}</span>`,e3=s=>[[[Os("cabecera",ye.distribuidora-.3,"cv-cabecera",ca.tienda+`<b>FYP CORP</b><span class="cv-pais"><img src="${s}img/banderas/pe.svg" alt="">${kt("somos.0",ye.distribuidora)}</span>`)],[Ai("somos",ye.distribuidora,kt("somos.1",ye.distribuidora,"cv-h"),kt("somos.2",ye.marcas,"cv-h2 cv-oro"))],[p1("sede",ye.sede,"pin",kt("sede.0",ye.sede,"cv-ceja")+kt("sede.1",ye.huancayo,"cv-fuerte"))]],[[Ai("mision",ye.mision,kt("mision.0",ye.mision,"cv-ceja"))],[On("importar",ye.importar,"importar","accion.importar"),On("distribuir",ye.distribuir,"distribuir","accion.distribuir")],[Ai("calidad",ye.calidad,kt("mision.1",ye.calidad,"cv-h"),kt("mision.2",ye.peru,"cv-h2 cv-oro"))]],[[Ai("directo",ye.directo,kt("directo.0",ye.directo,"cv-ceja"),kt("directo.1",ye.directo,"cv-h"))],[On("marca",ye.conMarcas,"marca","accion.marca"),Os("fyp",ye.conMarcas+.15,"cv-celda",ca.tienda+'<span class="cv-pila"><b class="cv-fuerte">FYP CORP</b></span>')],[On("permiso",ye.permiso,"permiso","accion.permiso"),Os("original",ye.todo,"cv-celda cv-cien",f1("100",ye.todo,ye.original-ye.todo,"","%")+`<span class="cv-pila">${kt("original",ye.original)}</span>`)]],[[Ai("paises",ye.exploramos,kt("paises.0",ye.exploramos,"cv-ceja"),kt("paises.1",ye.exploramos,"cv-h"),kt("paises.2",ye.otrosPaises,"cv-h2 cv-oro"))],[On("tendencia",ye.tendencias,"tendencia","accion.tendencias")]],[[Ai("ferias",ye.ferias,kt("ferias.0",ye.ferias,"cv-ceja"),kt("ferias.1",ye.ferias,"cv-h"))],...[0,1,2].map(e=>[On("feria"+e,ye["feria"+(e+1)],"gafete","ferias_nombres."+e)])],[[Ai("hoy",ye.marcaHoy,kt("marca",ye.marcaHoy,"cv-h"),kt("producto.0",ye.te,"cv-h2 cv-oro"),kt("producto.1",ye.jugo,"cv-h2 cv-oro"))],[Os("nueva",ye.anio,"cv-celda cv-anio",f1("2027",ye.anio,.95)+`<span class="cv-pila">${kt("accion.nueva",ye.marcaNueva,"cv-fuerte")}</span>`)]],[[Ai("confianza",Nt[6]+Yn,kt("garantia.0",Nt[6]+Yn,"cv-h"))],[Os("registro",ye.registro,"cv-celda",ca.documento+`<span class="cv-pila">${kt("sellos.1",ye.registro,"cv-fuerte")}</span>`+_p(ye.sanitario+.2))],[Os("recibo",ye.venta,"cv-celda",ca.recibo+`<span class="cv-pila">${kt("sellos.2",ye.boleta,"cv-fuerte")}</span>`+_p(ye.factura+.1))]],[[Ai("abastecemos",ye.abastecemos,kt("clientes.0",ye.abastecemos,"cv-h"))],[On("c0",ye.bodegas,"bodega","clientes.1.0"),On("c1",ye.minimarkets,"minimarket","clientes.1.1"),On("c2",ye.cafeterias,"cafeteria","clientes.1.2")],[On("precios",ye.precios,"precios","clientes.1.3"),On("material",ye.material,"material","clientes.1.4")]],[[Ai("envios",ye.desdeHuancayo,kt("sede.1",ye.desdeHuancayo,"cv-ceja"),kt("envios.0",ye.despachamos,"cv-h2"),kt("envios.1",ye.provincias,"cv-h cv-oro"))],[Os("selladas",ye.cajas,"cv-celda",ca.caja+`<span class="cv-pila">${kt("accion.selladas",ye.cajas,"cv-fuerte")}</span>`+_p(ye.selladas+.25))]],[[Ai("encuentras",Nt[9]+Yn,kt("eventos.0",Nt[9]+Yn,"cv-h"))],[On("universidades",ye.universidades,"universidad","accion.universidades"),On("enFerias",ye.enFerias,"gafete","accion.ferias"),On("eventos",ye.eventos,"calendario","accion.eventos")]],[[Ai("vision",ye.vision,kt("vision.0",ye.vision,"cv-ceja"))],[Ai("lideres",ye.lideres,kt("vision.1",ye.lideres,"cv-h"),kt("vision.2",ye.internacionales,"cv-h2 cv-oro"))],[On("solidez",ye.solidez,"solidez","accion.solidez"),On("cobertura",ye.cobertura,"cobertura","accion.cobertura")]],[[Ai("valores",ye.integridad,kt("accion.valores",ye.integridad,"cv-ceja"))],[On("v0",ye.integridad,"integridad","valores.0"),On("v1",ye.valorCalidad,"calidad","valores.1")],[On("v2",ye.compromiso,"compromiso","valores.2"),On("v3",ye.cercania,"cercania","valores.3")]]],xp=[{t:Nt[1],de:[0,"sede"],film:"mision"},{t:Nt[2],de:[1,"calidad"],film:"directo"},{t:Nt[3]+.1,de:[2,"original"],a:"globo"},{t:Nt[4],de:[3,"tendencia"],film:"ferias"},{t:Nt[6],de:[5,"nueva"],film:"garantia"},{t:Nt[7],de:[6,"recibo"],film:"clientes"},{t:Nt[8]+.1,de:[7,"material"],a:"pin"},{t:Nt[9],de:[8,"selladas"],film:"eventoA"},{t:Nt[10],de:[9,"eventos"],film:"vision"},{t:Nt[11],de:[10,"cobertura"],film:"valores"}],t3=.84,vp=ye.distribuidora-.55,n3=Nt[12];function m1(s){let e=(C,U)=>{let I=document.createElement("div");return I.className=C,U?.append(I),I},t=e("cv-capa"),n=e("cv-hoja",t),i=e("cv-viajero",t),r=1,a=1,o=aa(1,1),l="es",c=null;function u(C,U){C.el=e(`cv ${C.c}`,U),C.el.innerHTML=C.html;let I=L=>[...C.el.querySelectorAll(L)];C.textos=I("[data-t]"),C.textos.forEach((L,G)=>{let X=Math.min(+L.dataset.v,C.t+G*.12);L.dataset.e=X}),C.lineas=C.textos.filter(L=>+L.dataset.v>+L.dataset.e+.2).map(L=>({el:L,v:+L.dataset.v})),C.partes=I("[data-a]").filter(L=>!L.closest(".cv-visto")).map(L=>({el:L,a:L.dataset.a,r:+L.dataset.r||0})),C.cifras=I(".cv-cifra").map(L=>({t:+L.dataset.v,d:+L.dataset.d,ruedas:[...L.querySelectorAll(".cv-rueda")]})),C.vistos=I(".cv-visto").map(L=>({el:L,t:+L.dataset.v,traza:L.querySelector("path")})),C.onda=I(".cv-onda")[0]}let d=e3(s).map((C,U)=>{let I={i:U,ini:U?Nt[U]:vp,fin:Nt[U+1],caja:e("cv-escena",n)};return I.filas=C.map((L,G)=>{G||(L[0].t=Math.min(L[0].t,I.ini-.08)),L.forEach((k,ee)=>{k.voz=k.t,ee&&!k.c.includes("cv-cien")&&(k.t=L[0].t+ee*.1)});let X={piezas:L,t:L[0].t,linea:G?e("cv-linea",I.caja):null};return L.forEach((k,ee)=>{k.corte=ee?e("cv-corte",I.caja):null,u(k,I.caja)}),X.n=L.length,X.n>2&&L.forEach(k=>k.el.classList.add("es-tercio")),X}),I.piezas=C.flat(),I}),h=Os("cotiza",ye.cotiza,"cv-wa",ca.whatsapp+kt("accion.whatsapp",ye.cotiza)+'<span class="cv-onda"></span>');u(h,t);let p=([C,U])=>d[C].piezas.find(I=>I.id===U);xp.forEach(C=>{C.desde=p(C.de)});let m=C=>C==="marca"?"Popping Jacky":C==="original"?c.sellos[0].replace(/100\s*%\s*/,""):C.split(".").reduce((U,I)=>U?.[I],c)??"",x=C=>/^(ja|zh)/.test(l)&&/[\u3040-\u9fff]/.test(C);function f(C){return x(C)?Intl.Segmenter?[...new Intl.Segmenter(l,{granularity:"word"}).segment(C)].reduce((U,{segment:I,isWordLike:L})=>(L===!1&&U.length?U[U.length-1]+=I:U.push(I),U),[]):[C]:C.split(" ")}function g(C,U,I){l=U,c={...C,ferias_nombres:I},[h,...d.flatMap(L=>L.piezas)].forEach(L=>{L.palabras=[],L.textos.forEach(G=>{let X=m(G.dataset.t),k=f(X),ee=x(X);G.replaceChildren(),G.dir=U==="ar"&&!/[\u0600-\u06ff]/.test(X)?"ltr":"",k.forEach((K,te)=>{let Me=document.createElement("span"),ae=document.createElement("b");Me.className="cv-m",ae.textContent=K,Me.append(ae),te&&!ee&&G.append(" "),G.append(Me),L.palabras.push({el:ae,t:+G.dataset.e+te*.035})})})})}let S=16;function y(C,U,I){r=C,a=U,o=I;let{P:L,hoja:G}=o;t.classList.toggle("es-vertical",L),S=L?Math.min(r*.0455,a*.0275):Math.max(6.5,Math.min(r*.0172,a*.0306)),n.style.width=`${G.w}px`,n.style.fontSize=`${S}px`,d.forEach(X=>{let k=S;for(let ee=0;ee<10;ee++){X.caja.style.fontSize=`${k}px`,X.alto=0;let K=1,te=[];if(X.filas.forEach(ae=>{ae.piezas.forEach(ke=>{ke.w=G.w/ae.n,ke.el.style.width=`${ke.w}px`,ke.el.style.height="",ke.textos.forEach(V=>{V.style.fontSize=""}),ke.textos.forEach(V=>{let he=ke.palabras.filter(He=>V.contains(He.el)).reduce((He,pe)=>Math.max(He,pe.el.offsetWidth),0),Se=Math.min(1,V.clientWidth/he*.97||1);ae.n>1&&V.classList.contains("cv-fuerte")?(te.push(V),K=Math.min(K,Se)):Se<1&&(V.style.fontSize=`${(parseFloat(getComputedStyle(V).fontSize)*Se).toFixed(2)}px`)})})}),K<1){let ae=te.map(ke=>parseFloat(getComputedStyle(ke).fontSize));te.forEach((ke,V)=>{ke.style.fontSize=`${(ae[V]*K).toFixed(2)}px`})}X.filas.forEach(ae=>{ae.h=Math.max(...ae.piezas.map(ke=>ke.el.offsetHeight)),ae.y=X.alto,X.alto+=ae.h,ae.piezas.forEach((ke,V)=>{ke.h=ae.h,ke.x=G.w/ae.n*(l==="ar"?ae.n-1-V:V),ke.el.style.height=`${ae.h}px`})});let Me=(G.fin-G.y)/X.alto;if(Me>=.995)break;k*=Math.max(.95,Me)}X.y=L?G.fin-X.alto:(G.y+G.fin-X.alto)/2}),h.el.style.fontSize=`${S*1.1}px`,h.w=h.el.offsetWidth,h.h=h.el.offsetHeight}let M={ventana:null},E=(C,U)=>C.filas.reduce((I,L,G)=>I+L.h*(G?yo(Mn(U,L.t-.22,.5)):1),0),T=(C,U,I,L)=>{C[U]!==I&&(C[U]=I,L(I))},_=(C,U)=>{let I=U.filas.find(L=>L.piezas.includes(C));return{x:o.hoja.x+C.x+C.w/2,y:U.y+I.y+I.h/2,w:C.w,h:I.h}};function b(C,U={}){if(M.ventana=null,!c)return M;let I=d.findIndex(V=>C<V.fin-.2);I<0&&(I=d.length-1);let L=d[I],G=d[I-1],X=yo(Mn(C,vp,.6)),k=yo(Mn(C,n3-.35,.35)),ee=G?yo(Mn(C,L.ini-.2,.5)):1,K=xo(G?G.alto:0,E(L,C),G?ee:X),te=xo(G?G.y:L.y,L.y,ee),Me=Mn(C,vp,.3)*(1-k);T(n,"op",Me.toFixed(3),V=>{n.style.opacity=V,n.style.visibility=Me>0?"visible":"hidden"}),T(n,"alto",K.toFixed(1),V=>{n.style.height=`${V}px`}),T(n,"lugar",`translate(${o.hoja.x.toFixed(1)}px, ${(te+k*S).toFixed(1)}px)`,V=>{n.style.transform=V}),d.forEach(V=>{let he=Me>0&&C>=V.ini-.16&&C<V.fin;if(T(V,"ver",he,()=>{V.caja.style.visibility=he?"inherit":"hidden"}),!he)return;let Se=V.i<d.length-1?Mn(C,V.fin-.28,.24):0;T(V,"va",Se,()=>{V.caja.style.opacity=1-Se,V.caja.style.transform=`translateY(${(-Se*Se*.6).toFixed(3)}em)`}),V.filas.forEach(He=>{if(He.linea){let pe=yo(Mn(C,He.t-.22,.6));T(He,"k",`translateY(${He.y}px) scaleX(${pe.toFixed(4)})`,Oe=>{He.linea.style.transform=Oe}),He.linea.style.opacity=pe>0?1:0}He.piezas.forEach(pe=>{let Oe=vo(Mn(C,pe.t-.08,.6));pe.corte&&T(pe.corte,"k",`translate(${(pe.x+(l==="ar"?pe.w:0)).toFixed(1)}px, ${He.y}px) scaleY(${(Oe*.56).toFixed(3)})`,St=>{pe.corte.style.height=`${He.h}px`,pe.corte.style.transform=St,pe.corte.style.opacity=Oe}),T(pe,"k",`translate(${pe.x.toFixed(1)}px, ${(He.y+(1-Oe)*S*.7).toFixed(1)}px)`,St=>{pe.el.style.transform=St}),T(pe,"luz",(Oe*(.36+.64*Mn(C,pe.voz-.12,.3))).toFixed(3),St=>{pe.el.style.opacity=St}),Oe>0&&P(pe,C)})})});{let V=vo(Mn(C,ye.cotiza-.1,.6)),he=Mn(C,ye.whatsapp,.3),Se=Mn(C,ye.whatsapp,.7);h.el.style.opacity=V,h.el.style.visibility=V>0?"visible":"hidden",V>0&&(h.el.style.transform=`translate(${((r-h.w)/2).toFixed(1)}px, ${(a*t3-h.h+(1-V)*S).toFixed(1)}px) scale(${(1-.04*Math.sin(Math.PI*he)).toFixed(4)})`,P(h,C),h.onda.style.opacity=Se>0&&Se<1?1-Se:0,h.onda.style.transform=`scale(${(1+Se*.1).toFixed(3)}, ${(1+Se*.4).toFixed(3)})`)}let ae=xp.find(V=>C>=V.t-qn&&C<V.t+Yn+.22),ke=0;if(xp.forEach(V=>T(V,"brillo",V===ae&&C<V.t+.05?Mn(C,V.t-qn,.2):0,he=>{V.desde.el.style.backgroundColor=he?`rgba(230,193,88,${(he*.16).toFixed(3)})`:""})),ae){let V=yo(Mn(C,ae.t-qn,qn+Yn)),he=_(ae.desde,d[ae.de[0]]),Se=o.toma,He=U[ae.a],pe=null;if(ae.film){let Oe=(Z,Y)=>xo(Z,Y,V),[St,it,at,xe]=o.P?[Oe(he.x-he.w/2,Se.x),Oe(he.x+he.w/2,Se.x+Se.w),Se.y,Oe(Se.y,Se.y+Se.h)]:[Se.x,Oe(Se.x,Se.x+Se.w),Oe(he.y-he.h/2,Se.y),Oe(he.y+he.h/2,Se.y+Se.h)];pe={x:(St+it)/2,y:(at+xe)/2,w:it-St,h:xe-at,r:o.radio},M.ventana={film:ae.film,...pe,k:V>=.999?1:Math.max(.002,V)},ke=Mn(C,ae.t-qn,.12)*(1-Mn(C,ae.t+.1,.18))}else if(He){let Oe=S*xo(.5,.9,V);pe={x:xo(he.x-he.w/2+S*2.1,He.x,V),y:xo(he.y,He.y,V),w:Oe,h:Oe,r:Oe/2},ke=Mn(C,ae.t-qn,.12)*(1-Mn(C,ae.t+Yn-.05,.25))}if(pe){let Oe=ae.film?"borde":"luz";i.dataset.piel!==Oe&&(i.dataset.piel=Oe),i.style.width=`${pe.w.toFixed(1)}px`,i.style.height=`${pe.h.toFixed(1)}px`,i.style.borderRadius=`${pe.r.toFixed(1)}px`,i.style.transform=`translate(${(pe.x-pe.w/2).toFixed(1)}px, ${(pe.y-pe.h/2).toFixed(1)}px)`}}return i.style.opacity=ke,i.style.visibility=ke>0?"visible":"hidden",M}function P(C,U){C.palabras?.forEach(I=>{let L=vo(Mn(U,I.t,.6));I.k!==L&&(I.k=L,I.el.style.transform=`translateY(${((1-L)*118).toFixed(1)}%)`)}),C.lineas.forEach(I=>T(I,"o",(.5+.5*Mn(U,I.v-.1,.35)).toFixed(3),L=>{I.el.style.opacity=L})),C.partes.forEach(I=>{let L=vo(Mn(U,C.t+I.r,.9));I.k!==L&&(I.k=L,I.a==="traza"?I.el.style.strokeDashoffset=(1.02*(1-L)).toFixed(3):I.el.style.transform=I.a==="baja"?`translateY(${((1-L)*-9).toFixed(1)}px)`:I.a==="corre"?`translateX(${((1-L)*-14).toFixed(1)}px)`:`scaleY(${Math.max(.001,L).toFixed(3)})`)}),C.cifras.forEach(I=>I.ruedas.forEach((L,G)=>{let X=+L.dataset.n,k=vo(Mn(U,I.t+G*.05,I.d));L.style.transform=`translateY(${(-(10+X)*k*5).toFixed(2)}%)`})),C.vistos.forEach(I=>{let L=vo(Mn(U,I.t,.45));I.el.style.opacity=L,I.traza.style.strokeDashoffset=(1.02*(1-L)).toFixed(3)})}let R=C=>{let U=d[C[0]];return U.alto?_(p(C),U):{x:r/2,y:a/2}};return{raiz:t,ponerTextos:g,medir:y,pintar:b,cabecera:()=>{let C=R([0,"cabecera"]);return{x:o.hoja.x+S*2,y:C.y}}}}var i3={yue:"zh-TW","pt-PT":"pt","fr-CA":"fr",qu:"es",ay:"es",gn:"es"};function x1(s,e){let t=i3[s]||s||"es";return e[t]?t:e.en&&t!=="es"?"en":"es"}var s3={es:"es-PE",en:"en-US",pt:"pt-BR","zh-CN":"zh-CN","zh-TW":"zh-TW",ja:"ja-JP",ko:"ko-KR",fr:"fr-FR",de:"de-DE",it:"it-IT",ru:"ru-RU",ar:"ar-SA",hi:"hi-IN"},r3={"zh-CN":4.2,"zh-TW":4.2,ja:6.4,ko:5.8,ar:11,hi:12},g1=.95,_1=/paulina|sabina|dalia|camila|m[oó]nica|elena|samantha|jenny|aria|zira|luciana|francisca|tingting|ting-ting|xiaoxiao|mei-?jia|hsiaochen|hsiaoyu|hanhan|yating|kyoko|nanami|yuna|sunhi|amelie|amélie|audrey|denise|hortense|anna|katja|hedda|alice|federica|elsa|isabella|milena|katya|irina|svetlana|lekha|swara|kalpana|hoda|laila|salma|zariyah|female|google/i;function v1(){let s=window.speechSynthesis,e=-1,t=0,n=null,i=1;if(!s)return{hablar(){},preparar(){},callar(){},ritmo:()=>1,espera:()=>!1};s.getVoices();let r=a=>{let o=a.slice(0,2),l=s.getVoices().filter(u=>u.lang.replace("_","-").toLowerCase().startsWith(o)&&!/^zh.HK/i.test(u.lang)),c=l.filter(u=>u.lang.replace("_","-")===a);return c.find(u=>_1.test(u.name))||l.find(u=>_1.test(u.name))||c[0]||l[0]||null};return{hablar(a,o,l){let c=o.findLastIndex(y=>a>=y.start);if(c<=e)return;e=c;let{start:u,end:d,text:h,tts:p}=o[c],m=s3[l]||l,x=(p||h).replace(/FYP CORP/g,"F-Y-P Corp").replace(/Corp\.(?=\s)/g,"Corp,").replace(/^(\.{3}|…+)|(\.{3}|…+)$/g,""),f=new SpeechSynthesisUtterance(x),g=++t,S=x.length/(r3[l]||13.5)/g1;f.lang=m,f.voice=r(m),f.rate=g1,n={u:f,empezo:0,pedida:performance.now(),dura:S*i,sitio:d-a},f.onstart=()=>{g===t&&(n.empezo=performance.now())},f.onend=f.onerror=y=>{g===t&&(y.type==="end"&&n.empezo&&(i=Math.min(1.8,Math.max(.6,(performance.now()-n.empezo)/1e3/S))),n=null)},s.speak(f)},ritmo:()=>n?Math.min(1,Math.max(.6,n.sitio/(n.dura+.3))):1,espera(){if(!n)return!1;let a=performance.now();return n.empezo?a-n.empezo<(n.dura*1.6+2)*1e3:a-n.pedida<1500},preparar(a,o,l){if(t++,n=null,s.cancel(),e=o.findLastIndex(c=>a>c.start+(c.end-c.start)*.6),l){let c=new SpeechSynthesisUtterance(" ");c.volume=0,s.speak(c)}},callar(){t++,n=null,s.cancel()}}}var a3="#D4AF37",Mp="#F1D27A",yp="#FAF6EC",o3="#0A0A0A",l3='"Plus Jakarta Sans", Arial, sans-serif',{lerp:Bs,clamp:In,smoothstep:tA}=ds,Ih=[{n:"Mango Maracuy\xE1",s:"Popping Jacky",img:"img/lata-mango.webp",c:"#F6B24A"},{n:"Lychee",s:"Popping Jacky",img:"img/lata-lychee.webp",c:"#6FC4EE"},{n:"Fresa Pitahaya",s:"Popping Jacky",img:"img/lata-fresa.webp",c:"#F08A92"},{n:"Durazno",s:"Popping Jacky",img:"img/lata-durazno.webp",c:"#B5DC63"},{n:"Caja x 24",s:"Popping Jacky",img:"img/caja-mango.png",c:"#F3C98A",caja:!0}],Lh=2,c3=[[139.7,35.7],[100.5,13.7],[77.2,28.6],[28.9,41],[12.5,41.9],[-3.7,40.4],[18.4,-33.9],[-46.6,-23.5],[-74,40.7],[-99.1,19.4],[-118,34]],y1=[[100,34],[12,50],[20,5],[-98,42],[-75.5,-10]],M1=[["Huancayo",-75.2,-12.07],["Lima",-76.9,-12],["Trujillo",-78.9,-8.1],["Tarapoto",-76.4,-6.5],["Cusco",-72,-13.5],["Arequipa",-71.5,-16.3]];function gi(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e;let i=n.getContext("2d");t(i,s,e);let r=new $i(n);return r.colorSpace=un,r.anisotropy=8,r}var Hi=(s,e,t)=>{let n=s.createLinearGradient(0,0,e,t);return[[0,"#9C7A23"],[.35,a3],[.55,Mp],[.78,"#C9A13B"],[1,"#9C7A23"]].forEach(([i,r])=>n.addColorStop(i,r)),n},$n=(s,e,t,n,i,r)=>{s.beginPath(),s.roundRect(e,t,n,i,r)},wt=(s,e,t,n,i="left")=>{s.font=`${e} ${t}px ${l3}`,s.fillStyle=n,s.textAlign=i,s.textBaseline="middle"},ar=(s,e,t,n,i,r)=>{let a=Math.min(i/e.width,r/e.height);s.drawImage(e,t+(i-e.width*a)/2,n+(r-e.height*a)/2,e.width*a,e.height*a)},u3=()=>{let s="M98 80L42 160Q36 186 58 187";for(let e=0;e<10;e++){let t=80+e*36.4;s+=`Q${t-2} 187 ${t} 172Q${t+3} 188 ${t+18.2} 188Q${t+33} 188 ${t+36.4} 172`}return s+"Q446 187 466 187Q488 186 482 160L426 80"},Dh=[{p:[[87,58],[87,41],[437,41],[437,75],[87,75],[87,58]],r:16.9},{d:u3()},{p:[[83,186],[83,409],[439,409],[439,186]],r:6},{p:[[182,230],[233,230],[233,323],[132,323],[132,230],[182,230]],r:6},{p:[[291,405],[291,230],[388,230],[388,405]],r:6},{p:[[340,251],[367,251],[367,319],[311,319],[311,251],[340,251]],r:6}];function Sp({p:s,r:e,d:t}){let n=(o,l)=>new H((o-262)/100,(225-l)/100,0),i=new zr;if(t){let o=null;for(let[,l,c]of t.matchAll(/([MLQ])([^MLQ]+)/g)){let u=c.trim().split(/\s+/).map(Number);if(l==="M")o=n(u[0],u[1]);else if(l==="L"){let d=n(u[0],u[1]);i.add(new _r(o,d)),o=d}else{let d=n(u[2],u[3]);i.add(new Ks(o,n(u[0],u[1]),d)),o=d}}return i}let r=s.map(([o,l])=>n(o,l)),a=r[0];for(let o=1;o<r.length;o++){if(o===r.length-1){i.add(new _r(a,r[o]));break}let l=r[o].clone().lerp(r[o-1],Math.min(.5,e/100/r[o].distanceTo(r[o-1]))),c=r[o].clone().lerp(r[o+1],Math.min(.5,e/100/r[o].distanceTo(r[o+1])));a.distanceTo(l)>1e-4&&i.add(new _r(a,l)),i.add(new Ks(l,r[o],c)),a=c}return i}function fs(s,e,t,n,i){s.save(),s.translate(e-262*n,t-225*n),s.scale(n,n),s.strokeStyle=i,s.lineWidth=14,s.lineJoin=s.lineCap="round",Dh.forEach(r=>{if(r.d){s.stroke(new Path2D(r.d));return}s.beginPath(),s.moveTo(...r.p[0]);for(let a=1;a<r.p.length-1;a++)s.arcTo(...r.p[a],...r.p[a+1],r.r);s.lineTo(...r.p[r.p.length-1]),s.stroke()}),s.beginPath(),s.arc(365,346,9,0,7),s.fillStyle=i,s.fill(),s.restore()}function S1(s,e,t){let n=new As,i=s/2,r=e/2;return n.moveTo(-i+t,-r),n.lineTo(i-t,-r),n.absarc(i-t,-r+t,t,-Math.PI/2,0),n.lineTo(i,r-t),n.absarc(i-t,r-t,t,0,Math.PI/2),n.lineTo(-i+t,r),n.absarc(-i+t,r-t,t,Math.PI/2,Math.PI),n.lineTo(-i,-r+t),n.absarc(-i+t,-r+t,t,Math.PI,Math.PI*1.5),n}function zs(s,e,t){let n=new Gr(S1(s,e,t),10),i=n.attributes.position,r=n.attributes.uv;for(let a=0;a<i.count;a++)r.setXY(a,i.getX(a)/s+.5,i.getY(a)/e+.5);return n}var or=(s,e,t,n,i=.03)=>new $a(S1(s-2*i,e-2*i,t-i),{depth:n,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:4,curveSegments:12}).translate(0,0,-n);function bp(s){let e=[],t=0;for(let n of s){if(n===" "){t+=.24;continue}let i=Qg[n],r=new ml;for(let[a,...o]of i.d){let l=o.map((c,u)=>u%2?c:c+t);a==="M"?r.moveTo(...l):a==="L"?r.lineTo(...l):a==="Q"?r.quadraticCurveTo(...l):r.bezierCurveTo(...l)}e.push(...r.toShapes()),t+=i.a-.015}return new $a(e,{depth:.12,bevelEnabled:!0,bevelSize:.012,bevelThickness:.02,bevelSegments:3,curveSegments:10}).translate(0,-.35,-.06)}function Ep(s){let e=new fr,t=(r,a,o,l,c)=>{let u=new et(new rn(r,a),new En({color:new Et(l).multiplyScalar(c),side:yi}));u.position.set(...o),u.lookAt(0,0,0),e.add(u)};e.background=new Et("#1a140a"),t(9,3,[0,8,3],"#fff3d6",7),t(2.2,10,[-9,1,4],"#ffd98a",6),t(1.4,10,[9,0,5],"#fff6e2",7),t(8,1.2,[0,-7,5],"#c98f2a",2.4),t(6,6,[2,2,11],"#fff0cf",1.3),t(12,1,[0,3,-9],"#ffd37a",5);let n=new no(s),i=n.fromScene(e,.03).texture;return n.dispose(),i}var Mo=s=>new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=s}),Tp=(s,e,t)=>Promise.race([s.compileAsync(e,t).catch(()=>{}),new Promise(n=>setTimeout(n,5e3))]);async function b1(s,e={}){let t=e.base||"assets/",[n]=await Promise.all([Promise.all(Ih.map($=>$.img?Mo(t+$.img):null)),Promise.all(["300","500","700","800"].map($=>document.fonts.load(`${$} 40px "Plus Jakarta Sans"`))).catch(()=>{})]),i=new io({antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.captura});i.setClearColor(o3,0),i.toneMapping=qr,i.toneMappingExposure=1.08,i.localClippingEnabled=!0;let r=i.domElement;r.className="cine-lienzo",r.setAttribute("aria-hidden","true");let a=document.createElement("div");a.className="cine-capa notranslate",a.setAttribute("aria-hidden","true");let o=m1(t);a.innerHTML='<p class="cine-sub"><span></span></p>',a.prepend(o.raiz);let l=d1(e.contenido),c=document.createElement("div");c.className="cine-marco",c.setAttribute("aria-hidden","true"),s.append(l.fondo,r,c,l.frente,a);let u=$=>a.querySelector($),d=new fr;d.environment=Ep(i);let h=new Jn(30,16/9,.1,80),p=new Vr("#ffe9b8",1.6);p.position.set(-4,6,8),d.add(p);let m={value:-9},x=new Zi({color:"#E0B63C",metalness:1,roughness:.24}),f=x.clone();f.onBeforeCompile=$=>{$.uniforms.uBarrido=m,$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMundo;`).replace("#include <project_vertex>",`#include <project_vertex>
vMundo=(modelMatrix*vec4(transformed,1.)).xyz;`),$.fragmentShader=$.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vMundo; uniform float uBarrido;`).replace("#include <emissivemap_fragment>","float bz=(vMundo.x+vMundo.y*.45-uBarrido); totalEmissiveRadiance+=vec3(1.,.8,.42)*(exp(-bz*bz*5.)*.95+.05)+vec3(1.,.95,.8)*exp(-bz*bz*60.)*.9;")};let g=new Zi({color:"#17130c",metalness:.85,roughness:.34}),S=($,ue)=>new En({map:$,transparent:!0,toneMapped:!1,...ue}),y=gi(128,128,$=>{let ue=$.createRadialGradient(64,64,0,64,64,64);ue.addColorStop(0,"rgba(255,240,200,1)"),ue.addColorStop(.18,"rgba(255,205,105,.6)"),ue.addColorStop(.5,"rgba(212,160,50,.14)"),ue.addColorStop(1,"rgba(212,160,50,0)"),$.fillStyle=ue,$.fillRect(0,0,128,128)}),M=gi(512,32,$=>{let ue=$.createRadialGradient(256,256,0,256,256,256);ue.addColorStop(0,"#fff"),ue.addColorStop(.25,"rgba(255,220,130,.9)"),ue.addColorStop(1,"rgba(212,160,50,0)"),$.setTransform(1,0,0,1/16,0,0),$.fillStyle=ue,$.fillRect(0,0,512,512)}),E=($,ue,ze)=>{let Ye=new et(new rn(ue,ze),new En({map:$,transparent:!0,blending:Ji,depthWrite:!1,depthTest:!1,toneMapped:!1}));return Ye.renderOrder=20,Ye},T=new et(new rn(40,26),new En({map:gi(256,256,$=>{let ue=$.createRadialGradient(128,128,0,128,128,128);ue.addColorStop(0,"rgba(150,108,30,.55)"),ue.addColorStop(.45,"rgba(90,64,18,.2)"),ue.addColorStop(1,"rgba(10,10,10,0)"),$.fillStyle=ue,$.fillRect(0,0,256,256)}),transparent:!0,depthWrite:!1,toneMapped:!1}));T.position.z=-11,T.renderOrder=-5,d.add(T);let _=240,b=new tn,P=new Float32Array(_*3).map(($,ue)=>Math.abs(Math.sin(ue*91.7+3)*43758.5)%1);b.setAttribute("position",new Xn(new Float32Array(_*3),3));let R=new Br(b,new gr({map:y,size:.13,transparent:!0,depthWrite:!1,blending:Ji,opacity:.5,toneMapped:!1}));R.frustumCulled=!1,d.add(R);let C=new Ht,U=new Ht;d.add(C),C.add(U);let I=Dh.map($=>{let ue=new Rs(Sp($),$.d?340:180,.07,8,!1),ze=new et(ue,f);return ze.userData.n=ue.index.count,U.add(ze),ze}),L=new et(new vi(.09,16,12),f);L.position.set(1.03,-1.21,0),U.add(L);let G=bp("FYP CORP");G.computeBoundingBox();let X=G.boundingBox.max.x,k=new et(G,f);C.add(k);let ee=new xi(new H(0,-1,0),0),K=new xi(new H(0,1,0),0);f.clippingPlanes=[ee,K],f.transparent=!0;let te=E(M,13,.16),Me=E(M,13,.16),ae=E(y,3,3);d.add(te,Me,ae);let ke=1.5,V=2.06,he=or(ke+.05,V+.05,.17,.05,.02),Se=zs(ke,V,.15),He=($,ue)=>gi(720,990,(ze,Ye,ht)=>{ze.fillStyle=yp,ze.fillRect(0,0,Ye,ht);let Xt=ze.createRadialGradient(Ye/2,330,20,Ye/2,380,560);Xt.addColorStop(0,"#fff"),Xt.addColorStop(.25,$.c),Xt.addColorStop(1,$.c),ze.fillStyle=Xt,$n(ze,30,30,Ye-60,740,52),ze.fill(),n[ue]&&ue!==Lh&&(ze.save(),ze.shadowColor="rgba(60,30,0,.45)",ze.shadowBlur=40,ze.shadowOffsetY=24,ar(ze,n[ue],$.caja?60:120,70,$.caja?Ye-120:Ye-240,660),ze.restore()),wt(ze,800,62,"#1A1A1A"),ze.fillText($.n,46,842,Ye-92),wt(ze,500,44,"#6B5310"),ze.fillText($.s,46,912,Ye-92)}),pe=Ih.map(($,ue)=>{let ze=new Ht,Ye=He($,ue),ht=new et(Se,S(Ye));if(ht.position.z=.025,ze.add(new et(he,x),ht),ue===Lh&&n[ue]){let Xt=new Fn(n[ue]);Xt.colorSpace=un,Xt.anisotropy=8,Xt.needsUpdate=!0;let dt=1.36,mt=new et(new rn(dt*n[ue].width/n[ue].height,dt),S(Xt));mt.position.set(0,.2,.04),mt.renderOrder=3,ze.add(mt),ze.userData.lata=mt}return d.add(ze),ze}),Oe=new Za(.965,1,80),St=new En({color:Mp,transparent:!0,depthTest:!1,toneMapped:!1,blending:Ji}),it=new vi(1,28,20),at=Array.from({length:13},($,ue)=>{let ze=new et(it,new Zi({color:["#F2707E","#F6A04A","#F08A92"][ue%3],roughness:.12,metalness:.15,transparent:!0,emissive:"#5a1520",emissiveIntensity:.5})),Ye=new et(Oe,St.clone());Ye.renderOrder=21,d.add(ze,Ye);let ht=ue/13*Math.PI*2+.4;return{m:ze,o:Ye,g:ht,r:1.75+ue*7%5*.17,tam:.13+ue*5%4*.035,cuando:ue*5%13/13}}),xe=new Ht,Z=new Ht,Y=2.5;xe.add(Z),d.add(xe);let Q=($,ue,ze=Y)=>{let Ye=ue*Math.PI/180,ht=$*Math.PI/180;return new H(Math.cos(Ye)*Math.sin(ht)*ze,Math.sin(Ye)*ze,Math.cos(Ye)*Math.cos(ht)*ze)},ve=new et(new vi(Y*.992,64,48),new Fi({vertexShader:"varying float vN; void main(){vec4 p=modelViewMatrix*vec4(position,1.); vN=dot(normalize(normalMatrix*normal),normalize(-p.xyz)); gl_Position=projectionMatrix*p;}",fragmentShader:"varying float vN; void main(){float b=pow(1.-clamp(vN,0.,1.),3.); gl_FragColor=vec4(vec3(.035,.028,.016)+vec3(.95,.68,.22)*b*.75,1.);}"}));Z.add(ve);let de=new pr(new il(.03,7),new En({color:"#E3BC4A",toneMapped:!1}),Rh.tierra.length),Ue=new Un;Rh.tierra.forEach(($,ue)=>{let ze=Math.asin(1-2*($+.5)/Rh.n)*180/Math.PI,Ye=Q($*180*(3-Math.sqrt(5)),ze);Ue.position.copy(Ye),Ue.lookAt(Ye.multiplyScalar(2)),Ue.updateMatrix(),de.setMatrixAt(ue,Ue.matrix)}),de.frustumCulled=!1,Z.add(de);let We=[-75.5,-10],Je=c3.map(([$,ue],ze)=>{let Ye=Q($,ue,1),ht=Q(...We,1),Xt=Ye.angleTo(ht),dt=Ye.clone().cross(ht).normalize(),mt=.1+Xt*.13,jt=new ws(Array.from({length:41},(sn,Gt)=>Ye.clone().applyAxisAngle(dt,Xt*Gt/40).multiplyScalar(Y*(1.004+Math.sin(Math.PI*Gt/40)*mt)))),Rt={value:0},qt=E(y,.5,.5);return qt.material.depthTest=!0,Z.add(qt),{c:jt,u:Rt,punta:qt,i:ze}}),ct=new Yi(new qi({map:y,blending:Ji,transparent:!0,toneMapped:!1,depthTest:!1}));ct.position.copy(Q(...We,Y*1.01)),Z.add(ct);let xt=$=>gi(420,130,(ue,ze)=>{wt(ue,800,78,yp,"center"),ue.shadowColor="#000",ue.shadowBlur=16,ue.fillText($,ze/2,66,ze-20),ue.fillText($,ze/2,66,ze-20)}),W=y1.map(([$,ue],ze)=>{let Ye=new Yi(new qi({transparent:!0,depthTest:!1,toneMapped:!1}));return Ye.renderOrder=24,Ye.position.copy(Q($,ue,Y*1.03)),ze===y1.length-1&&(Ye.position.y+=.32),Ye.scale.set(1.5,.464,1),Z.add(Ye),Ye}),Lt=new Ht,Mt=new Ht,Tt=new Ht;d.add(Lt),Lt.add(Mt),Mt.add(Tt);let we=.52,Wt=($,ue,ze=0)=>new H(($+75)*we,ze,-(ue+9.4)*we),ut=($,ue)=>oa.hex.reduce((ze,Ye)=>{let ht=Math.hypot(Ye[0]-$,Ye[1]-ue);return ht<ze[0]?[ht,Ye[2]]:ze},[9,0])[1]*we,Qe=M1.map(([,$,ue])=>Wt($,ue,ut($,ue)+.04)),N=new zr;Qe.slice(1).forEach(($,ue)=>{let ze=Qe[ue],Ye=ze.distanceTo($),ht=ze.clone().lerp($,.5);ht.y+=.35+Ye*.5,N.add(new Ks(ze,ht,$))});let w=N.getCurveLengths(),j=w[w.length-1],be=[0,...w.map($=>$/j)],fe=Array.from({length:221},($,ue)=>N.getPointAt(ue/220)),Le={value:0},Fe={value:1},le={value:0},q=oa.hex.length,Pe=new Float32Array(q),Ke=new Float32Array(q),B=new Float32Array(q),re=new Vt,ge=new hi(oa.r*we*.95,oa.r*we*.95,1,6).translate(0,.5,0),Ce=new Zi({color:"#2b2416",metalness:.75,roughness:.42});Ce.onBeforeCompile=$=>{$.uniforms.uCabeza=Le,$.uniforms.uVelo=Fe,$.uniforms.uOla=le,$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
attribute float aP; attribute float aD; attribute float aH; varying float vH; varying float vP; varying float vD; varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=aP; vD=aD; vH=aH; vL=position;`),$.fragmentShader=$.fragmentShader.replace("#include <common>",`#include <common>
uniform float uCabeza; uniform float uVelo; uniform float uOla; varying float vH; varying float vP; varying float vD; varying vec3 vL;`).replace("#include <emissivemap_fragment>",`float an=atan(vL.x,vL.z), ap=${(oa.r*we*.95*Math.cos(Math.PI/6)).toFixed(4)};
        float bor=cos(mod(an,1.0471976)-.5235988)*length(vL.xz)/ap; float filo=smoothstep(.86,.97,bor)*step(.999,vL.y);
        float ya=smoothstep(vP-.012,vP+.012,uCabeza), chispa=ya*exp(-max(uCabeza-vP,0.)*14.), cerca=exp(-vD*vD*7.);
        totalEmissiveRadiance+=vec3(.83,.6,.17)*(filo*(.1+ya*cerca*.7+chispa*cerca*2.2)+step(.999,vL.y)*cerca*(ya*.09+chispa*.6));
        float ola=smoothstep(0.,.15,uOla)*smoothstep(6.4,5.,uOla), fr=vH-uOla;
        totalEmissiveRadiance+=vec3(.95,.7,.22)*step(.999,vL.y)*ola*(exp(-fr*fr*9.)*(.45+filo*1.4)+step(vH,uOla)*filo*.35);`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb*=uVelo;`)};let De=new pr(ge,Ce,q);oa.hex.forEach(([$,ue,ze],Ye)=>{let ht=Wt($,ue);De.setMatrixAt(Ye,re.makeScale(1,ze*we,1).setPosition(ht));let Xt=99;fe.forEach((dt,mt)=>{let jt=Math.hypot(dt.x-ht.x,dt.z-ht.z);jt<Xt&&(Xt=jt,Pe[Ye]=mt/220)}),Ke[Ye]=Xt,B[Ye]=Math.hypot(ht.x-Qe[0].x,ht.z-Qe[0].z)}),ge.setAttribute("aP",new Ts(Pe,1)),ge.setAttribute("aH",new Ts(B,1)),ge.setAttribute("aD",new Ts(Ke,1)),De.frustumCulled=!1,Tt.add(De);let Ne=($,ue,ze=N,Ye=Tt,ht=Le,Xt=Fe)=>{let dt=new et(new Rs(ze,260,$,8,!1),new Fi({uniforms:{uCabeza:ht,f:{value:ue},uVelo:Xt},transparent:!0,blending:Ji,depthWrite:!1,vertexShader:"varying vec2 vU; varying float vN; void main(){vU=uv; vec4 p=modelViewMatrix*vec4(position,1.); vN=abs(dot(normalize(normalMatrix*normal),normalize(-p.xyz))); gl_Position=projectionMatrix*p;}",fragmentShader:"uniform float uCabeza,f,uVelo; varying vec2 vU; varying float vN; void main(){float d=uCabeza-vU.x; if(d<0.)discard; float k=.3+exp(-d*9.)*1.6; gl_FragColor=vec4(mix(vec3(1.,.68,.2),vec3(1.,.95,.78),exp(-d*30.)),k*f*pow(vN,2.)*uVelo);}"}));dt.renderOrder=10,Ye.add(dt)};Ne(.028,1),Ne(.11,.3);let ot={value:1};Je.forEach(({c:$,u:ue})=>{Ne(.016,1.1,$,Z,ue,ot),Ne(.05,.3,$,Z,ue,ot)});let _e=new Yi(new qi({map:y,blending:Ji,depthTest:!1,transparent:!0,toneMapped:!1}));_e.renderOrder=12,Tt.add(_e);let lt=M1.map(([$],ue)=>{let ze=gi(420,110,(Xt,dt)=>{wt(Xt,700,58,yp,"center"),Xt.shadowColor="#000",Xt.shadowBlur=14,Xt.fillText($,dt/2,58),Xt.fillText($,dt/2,58)}),Ye=new Yi(new qi({map:ze,transparent:!0,depthTest:!1,toneMapped:!1})),ht=new Yi(_e.material.clone());return Ye.renderOrder=14,ht.renderOrder=11,Ye.position.copy(Qe[ue]).add(new H(0,.32,0)),ht.position.copy(Qe[ue]),Tt.add(Ye,ht),{s:Ye,p:ht,u:be[ue]}}),Ge=new Yi(new qi({map:gi(256,320,$=>{$.beginPath(),$.moveTo(128,312),$.lineTo(84,220),$.lineTo(172,220),$.closePath(),$.fillStyle="#C9A13B",$.fill(),$.beginPath(),$.arc(128,122,114,0,7),$.fillStyle=Hi($,256,256),$.fill(),$.beginPath(),$.arc(128,122,98,0,7),$.fillStyle="#14100a",$.fill(),fs($,128,122,.32,Mp)}),transparent:!0,depthTest:!1,toneMapped:!1}));Ge.center.set(.5,.02),Ge.renderOrder=15,Ge.position.copy(Qe[0]),Tt.add(Ge);let Ve=new Ht,rt=.62;Tt.add(Ve),Ve.position.copy(Qe[Qe.length-1]);let At=new Ht;At.position.y=rt/2,Ve.add(At);let Zt=new Zi({color:"#14110a",metalness:.3,roughness:.45}),on=new Zi({color:"#D9AE36",metalness:.92,roughness:.36}),ps=S(gi(1024,1024,$=>{fs($,512,400,1.12,"#171207"),wt($,800,136,"#171207","center"),$.fillText("FYP CORP",512,790)}),{depthWrite:!1}),Zn=[new et(new Di(rt*1.154,.004,rt*.16).translate(0,rt/2+.001,0),Zt)];At.add(new et(new ao(rt*1.15,rt,rt,4,.022),on)),[-1,1].forEach($=>Zn.push(new et(new Di(.004,rt*.3,rt*.16).translate($*(rt*.575+.001),rt*.35,0),Zt))),At.add(...Zn);let Ci=new et(new rn(rt*.86,rt*.86),ps);Ci.position.z=rt/2+.003,At.add(Ci);let _i=new et(new Za(.975,1,90).rotateX(-Math.PI/2),St.clone());_i.material.depthTest=!0,_i.position.copy(Ve.position).y+=.03,Tt.add(_i);let Vn=E(M,9,.3),oi=E(M,4,.22),ie=E(y,2.6,2.6);oi.rotation.z=Math.PI/2;let Ze=new Ht;Ze.add(Vn,oi,ie),d.add(Ze);let oe={sube:0,fondo:0,linea:0,lineaA:0,abre:0,trazo:0,letras:0,logoA:0,logoZ:0,barrido:-9,out:Ih.map(()=>0),sale:0,acerca:0,lata:0,globo:0,rutas:0,perlas:0,pop:0,mapa:0,sede:0,ola:0,ruta:0,sigue:0,caja:0,cinta:0,aro:0,zoom:0,fin:0,finZ:0,flare:0,flareX:0},ft=Xl.timeline({paused:!0,defaults:{ease:"power3.out"}}),qe=($,ue,ze,Ye,ht)=>ft.to(oe,{...$,duration:ze,ease:Ye||"power3.out",...ht},ue);qe({linea:1},.05,.8,"power4.inOut"),qe({lineaA:1},.05,.3),qe({fondo:.7},.3,1.2),qe({logoA:1},.6,.05,"none"),qe({abre:1},.62,.75,"expo.out"),qe({trazo:1},.55,.9,"power2.inOut"),qe({letras:1},.62,.8),qe({lineaA:0},.95,.5,"power2.in"),qe({barrido:6},.85,1.2,"power2.inOut"),qe({logoZ:1},ye.distribuidora-.75,.8,"power3.inOut"),qe({logoA:0},ye.distribuidora-.2,.25,"none"),qe({globo:1},Nt[3]+.05,.9,"power3.out"),qe({rutas:1},ye.exploramos-.3,2.5,"sine.inOut"),qe({globo:2},ye.tendencias-.6,.75,"power3.in"),qe({fondo:1},Nt[5],.5),Ih.forEach(($,ue)=>ft.to(oe.out,{[ue]:1,duration:.8,ease:"power3.out"},Nt[5]+.1+[0,.08,.16,.05,.2][ue])),qe({sale:1},ye.marcaHoy-.25,.6,"power3.in"),qe({acerca:1},ye.marcaHoy-.25,.8,"power3.inOut"),qe({lata:1},ye.marcaHoy+.35,.7,"power3.out"),qe({perlas:1},ye.perlas-.1,.8,"power3.out"),qe({pop:1},ye.jugo+.15,1.2,"none"),qe({mapa:1},Nt[8]-.15,.8,"expo.out"),qe({sede:1},ye.desdeHuancayo,.6,"power3.out"),qe({ruta:1},ye.despachamos,1.85,"sine.inOut"),qe({sigue:1},ye.despachamos,.7,"sine.inOut"),qe({ola:6.5},ye.provincias,1.5,"sine.inOut"),qe({zoom:1},ye.cajas-.55,.7,"power3.inOut"),qe({sede:0},ye.cajas-.55,.3,"power2.in"),qe({caja:1},ye.cajas-.32,.6,"power3.out"),qe({aro:1},ye.cajas-.12,.8,"power2.out"),qe({cinta:1},ye.selladas,.4,"power3.inOut"),qe({mapa:2},Nt[9]+.1,.01,"none");let Xe=Nt[12];qe({trazo:0,letras:0,barrido:-9,logoZ:0},Xe-.5,.01,"none"),qe({fin:1},Xe-.1,.05,"none"),qe({trazo:1},Xe-.1,.75,"power2.inOut"),qe({letras:1},Xe-.05,.75,"expo.out"),qe({finZ:1},Xe-.1,1.4,"expo.out"),qe({barrido:6},Xe+.7,1.15,"power2.inOut"),qe({barrido:-9},Xe+2.5,.01,"none"),qe({barrido:6},Xe+2.6,1.6,"power2.inOut"),qe({flareX:1},Xe+2.7,1.3,"power2.inOut"),qe({flare:1},Xe+2.8,.7,"power2.out"),qe({flare:0},Xe+3.6,.9,"power2.inOut"),qe({sube:1},ye.cotiza-.35,.8,"power3.inOut"),ft.to({},{duration:.01},la);let tt=!1,pt=!1,Ut=16/9,Yt=0,Ln=new H,F=new H,ne=new H,v=new H(0,1,0),A=($,ue)=>pt?ue:$,O=3.75,D=aa(16,9),z={w:3.9,h:3.75,min:3.75},me=[[-.6,.46,0],[.6,.46,0],[-.6,-.46,0],[.6,-.46,0]],Te=u(".cine-sub"),Ee=u(".cine-sub span"),Ie=null,Ae=e.contenido?.SUBTITLES_I18N||{},J=e.contenido?.TITULOS_I18N||{},ce="",se=[],Be=($,ue)=>{$.map?.dispose(),$.map=ue,$.needsUpdate=!0};function je($){let ue=x1($,Ae);if(ue===ce)return;ce=ue,se=Ae[ce]||[],a.lang=Te.lang=ce,a.classList.toggle("cv-rtl",ce==="ar"),Te.dir=ce==="ar"?"rtl":"ltr";let ze=J[ce]||J.es;ze&&(o.ponerTextos(ze,ce,e.contenido.FERIAS||[]),W.forEach((Ye,ht)=>Be(Ye.material,xt(ze.continentes[ht]))))}je(e.idioma);function st($){Yt=$;let ue=$;ft.time(Math.min(ue,ft.duration()),!0);let ze=c1(ue),Ye=ue>Nt[1]&&ue<Nt[12]-.5,ht=Math.sin($*.55),Xt=s.clientWidth,dt=s.clientHeight,mt=D.objeto;h.position.set(ht*.2,Math.sin($*.4)*.1,14),h.lookAt(0,0,0),Ye?h.setViewOffset(Xt,dt,Xt/2-mt.x-mt.w/2,dt/2-mt.y-mt.h/2,Xt,dt):h.clearViewOffset(),h.updateMatrixWorld(),ze>0&&Gs(ue,ht);let jt=o.pintar(ue,{pin:ue>Nt[8]-.6&&ue<Nt[8]+1?Gi():null,globo:{x:mt.x+mt.w/2,y:mt.y+mt.h/2,r:gt*Math.min(mt.w,mt.h)/2}}),Rt=ue-ye.tendencias,qt=Rt>=-qn&&Rt<Yn?{film:"paises",...Cn(),k:In((Rt+qn)/.55,.002,1)}:jt.ventana,sn=l.pintar(ue,tt,qt);c.style.opacity=(In((ue-ye.distribuidora+.7)/.5,0,1)*In((Nt[12]+.1-ue)/.4,0,1)).toFixed(3),c.style.zIndex=Ye?1:0,r.style.zIndex=Ye?0:1,r.style.opacity=(ze*(1-In((Rt+.35)/.4,0,1)*(Rt<1?1:0))).toFixed(3),r.style.visibility=ze>0?"visible":"hidden",Kt=sn.producto||0,nt=Math.max(sn.somos||0,sn.paises||0);let Gt=se.findIndex(Dn=>$>=Dn.start&&$<Dn.end),dn=Gt<0?"":ce+Gt;dn!==Ie&&(Ie=dn,Gt>=0&&(Ee.textContent=se[Gt].text),Te.classList.toggle("is-on",Gt>=0),Te.classList.toggle("bajo-toma",Gt>=0&&Gt<se.length-1)),Te.classList.toggle("is-limpio",$<2)}let gt=.8,Kt=0,nt=0,Rn=$=>($.project(h),{x:($.x+1)/2*s.clientWidth,y:(1-$.y)/2*s.clientHeight}),Bt=({x:$,y:ue})=>[($/s.clientWidth*2-1)*O*Ut,(1-ue/s.clientHeight*2)*O],Gi=()=>{Lt.updateMatrixWorld(!0);let $=Rn(Ge.getWorldPosition(new H)),ue=Math.min(s.clientWidth,s.clientHeight)*.035;return{...$,y:$.y-ue*1.4,r:ue}},Cn=()=>{let $=Rn(xe.position.clone()),ue=Rn(xe.position.clone().add(Ln.set(0,Y*xe.scale.x*.97,0))),ze=$.y-ue.y,Ye=In((Yt-ye.tendencias+.1)/.35,0,1),ht=s.clientWidth,Xt=s.clientHeight,dt=1+Ye*Ye*3;return{...$,w:Math.min(ht*3,ze*2*dt),h:Math.min(Xt*3,ze*2*dt),r:ze*dt}};function Gs($,ue){let ze=$;T.material.opacity=oe.fondo*(oe.mapa>0&&oe.mapa<2?.55:1)*.85*(1-nt*.75),T.position.set(0,oe.mapa===1?2:-1.5,-11);let Ye=b.attributes.position;for(let dt=0;dt<_;dt++){let mt=P[dt*3],jt=P[dt*3+1],Rt=P[dt*3+2];Ye.setXYZ(dt,(mt-.5)*20+Math.sin(ze*.3+dt)*.3,((jt+ze*(.012+Rt*.03))%1-.5)*11,-6+Rt*13)}Ye.needsUpdate=!0,R.material.opacity=.12+oe.fondo*.4;let ht=oe.logoA>.01||oe.fin>0;if(C.visible=ht,ht){let dt=A(1,Ut<.7?.62:.78),mt=oe.fin>0,jt=A(.62,.72),Rt=A(1.5,1.02),qt=4.5*jt,sn=.55,Gt=qt+sn+X*Rt;U.scale.setScalar(jt),k.scale.setScalar(Rt),pt?(U.position.set(0,1.05,0),k.position.set(-X*Rt/2,-1.35,0)):(U.position.set(-Gt/2+qt/2,0,0),k.position.set(-Gt/2+qt+sn,0,0)),k.position.y+=(1-oe.letras)*-1.6,I.forEach((Up,F1)=>{let U1=In(oe.trazo*1.5-F1*.1,0,1);Up.geometry.setDrawRange(0,Math.floor(Up.userData.n*U1/48)*48)}),L.scale.setScalar(In(oe.trazo*4-3,.001,1));let dn=mt?1-oe.finZ:0,Dn=oe.logoZ,[Zl,N1]=Bt(o.cabecera()),Np=oe.sube;C.scale.setScalar(dt*(mt?(1+dn*.12)*(1-Np*A(.1,.06)):Bs(1,.12,Dn))),C.position.set(mt?0:Zl*Dn,mt?.15+Np*O*.16:Bs(.15,N1,Dn),0),C.rotation.set(0,mt?dn*-.35+ue*.04:Math.sin($*1.2)*.04*(1-Dn),0);let Fp=mt?9:oe.abre*3.2+oe.logoZ*6;ee.constant=.15+Fp,K.constant=-.15+Fp,f.opacity=mt?1:oe.logoA,m.value=oe.barrido*A(1,.55)}if([te,Me].forEach((dt,mt)=>{dt.visible=oe.lineaA>.01,dt.scale.set(Math.max(.001,oe.linea*A(1,.55)),1+oe.linea*.3,1),dt.position.set(0,.15+(mt?-1:1)*oe.abre*2,.6),dt.material.opacity=oe.lineaA}),ae.visible=oe.lineaA>.01&&$<1.4,ae.position.set(0,.15,.5),ae.scale.set(1+oe.linea,.6,1),ae.material.opacity=oe.lineaA*(1-oe.abre)*.9,pe.forEach((dt,mt)=>{let jt=oe.out[mt],Rt=mt===Lh;if(dt.visible=jt>.001&&$<Nt[7]&&(Rt||oe.sale<.999),!dt.visible)return;let qt=Rt?[0,0,.6]:me[mt-(mt>Lh?1:0)],sn=Rt?oe.acerca:0,Gt=dt.userData.lata;dt.position.set(qt[0]*z.w,qt[1]*z.h-(1-jt)*z.h*.12+Math.sin($*1.1+mt*1.7)*.05,qt[2]),dt.rotation.set(Math.sin($*.9+mt)*.03,Math.sin($*.8+mt*2)*.06+(1-jt)*.5+sn*A(.18,.14),0),dt.scale.setScalar(Math.max(1e-4,Bs(.82,1,jt)*jt**.3*Bs(z.min*A(.26,.27),Math.min(z.h*.6,z.w*.62),sn)*(Rt?1-Kt:1-oe.sale))),Gt&&(Gt.position.z=.04+oe.lata*.32,Gt.scale.setScalar(1+oe.lata*.2),Gt.position.y=.2+oe.lata*.1,Gt.rotation.z=oe.lata*-.05)}),at.forEach(({m:dt,o:mt,g:jt,r:Rt,tam:qt,cuando:sn})=>{let Gt=oe.perlas,dn=In((oe.pop-sn*.72)/.28,0,1);if(dt.visible=Gt>.01&&dn<.999,mt.visible=dn>.01&&dn<.99,!dt.visible&&!mt.visible)return;let Dn=z.min/3.75,Zl=jt+$*.35;dt.position.set(Math.cos(Zl)*Rt*Gt*Dn*1.05,Math.sin(Zl)*Rt*Gt*Dn,2.4+Math.sin(jt*3)*.4),dt.scale.setScalar(Math.max(.001,qt*Gt*Dn*(1.1+dn*.9))),dt.material.opacity=1-dn*dn,mt.position.copy(dt.position),mt.scale.setScalar(qt*(1+dn*3.4)*Dn),mt.material.opacity=1-dn}),xe.visible=oe.globo>.001&&oe.globo<1.999,xe.visible){let dt=Math.min(1,oe.globo),mt=Math.max(0,oe.globo-1),jt=In(oe.rutas,0,1);xe.position.set(0,0,0),xe.scale.setScalar(z.min*gt/Y*(.94+.06*dt)*(1+mt*1.6)),Z.rotation.y=-Bs(118,-72,jt)*Math.PI/180,xe.rotation.x=.12,Je.forEach(({c:qt,u:sn,punta:Gt,i:dn})=>{let Dn=In((jt-dn*.035)/.62,0,1);sn.value=Dn,Gt.visible=Dn>.01&&Dn<.99,qt.getPointAt(Dn,Gt.position),Gt.quaternion.copy(Z.quaternion).invert()});let Rt=In((jt-.72)*6,0,1);ct.scale.setScalar(.01+Rt*(.8+Math.sin($*7)*.12)),W.forEach((qt,sn)=>{let Gt=Ln.copy(qt.position).normalize().applyAxisAngle(v,Z.rotation.y).z,dn=sn===W.length-1;qt.scale.set(A(1.5,1.8),A(.464,.557),1),qt.material.opacity=In((Gt-.55)*5,0,1)*(1-mt)*(dn?Rt:In(dt*2-1,0,1))})}if(Lt.visible=oe.mapa>.001&&oe.mapa<2,Lt.visible){let dt=oe.mapa,mt=oe.zoom,jt=Ve.position;Le.value=oe.ruta,le.value=oe.ola,Fe.value=Bs(1,.5,mt)*In(dt*1.4,0,1),N.getPointAt(In(oe.ruta,0,1),_e.position),F.copy(ne).lerp(_e.position,oe.sigue*.62).lerp(Ln.set(jt.x,jt.y+rt*.5,jt.z),mt),Tt.position.copy(F).negate(),Mt.rotation.y=Bs(A(.62,.1),.5,mt)+(1-dt)*-.25+($-48)*.02,Lt.rotation.x=Bs(A(.98,.85),.36,mt),Lt.scale.setScalar(Bs(z.min*.23*(1+oe.sigue*.32),z.min*1.45,mt)),Lt.position.set(0,Bs(-.02,-.06,mt)*z.h-(1-dt)*z.h*.25,0),_e.visible=oe.ruta>.001&&oe.ruta<.999,_e.scale.setScalar(.95+Math.sin($*30)*.06),lt.forEach(({s:Rt,p:qt,u:sn},Gt)=>{let dn=In((oe.ruta-sn+.015)*16,0,1)*In(1-mt*3,0,1)*dt;qt.visible=dn>.01,Rt.visible=Gt>0&&dn>.01;let Dn=A(1.5,1.9)*(.7+.3*dn);Rt.scale.set(Dn,Dn*.262,1),Rt.material.opacity=dn,Rt.position.y=Qe[Gt].y+A(.3,.36),qt.scale.setScalar(.42*dn)}),oe.ola>0&&mt<.3&&lt.forEach(({p:Rt},qt)=>{let sn=In((oe.ola-Math.hypot(Qe[qt].x-Qe[0].x,Qe[qt].z-Qe[0].z))*3,0,1);Rt.visible||(Rt.visible=sn>.01),Rt.scale.setScalar(Math.max(Rt.scale.x,.5*sn))}),Ge.visible=oe.sede>.001,Ge.scale.set(A(.95,1.25)*oe.sede,A(1.19,1.56)*oe.sede,1),Ve.visible=oe.caja>.001,Zn.forEach((Rt,qt)=>{let sn=In(oe.cinta*1.6-(qt?.6:0),.001,1);qt?(Rt.scale.y=sn,Rt.position.y=rt/2*(1-sn)):(Rt.scale.x=sn,Rt.position.x=-rt*.575*(1-sn))}),Ci.material.opacity=In(oe.cinta*3-2,0,1),Ci.scale.setScalar(1.35-.35*In(oe.cinta*3-2,0,1)),At.position.y=rt/2+(1-oe.caja)*.35,At.rotation.set(0,-.2+(1-oe.caja)*.4,0),At.scale.setScalar(Math.max(.001,oe.caja)),_i.visible=oe.aro>.001&&oe.aro<.999,_i.scale.setScalar(.2+oe.aro*2.2),_i.material.opacity=1-oe.aro}Ze.visible=oe.flare>.004;let Xt=(oe.flareX-.5)*A(8.6,4);Ze.position.set(Xt,A(.75,-.7)+.1,1),Ze.scale.setScalar(.5+oe.flare*.7),[Vn,oi,ie].forEach(dt=>{dt.material.opacity=oe.flare}),i.render(d,h)}let li=Math.min(window.devicePixelRatio||1,2);function Vi(){let $=s.clientWidth,ue=s.clientHeight;if(!$||!ue)return;Ut=$/ue,pt=Ut<1,a.classList.toggle("is-vertical",pt),[l.fondo,l.frente].forEach(Ye=>Ye.classList.toggle("is-vertical-medios",pt));let ze=Math.max(3.75,(pt?4.6:12.4)/2/Ut);O=ze,h.fov=2*Math.atan(ze/14)*180/Math.PI,h.aspect=Ut,h.updateProjectionMatrix(),D=aa($,ue,parseFloat(getComputedStyle(o.raiz).paddingTop)||0),z.w=O*Ut*D.objeto.w/$,z.h=O*D.objeto.h/ue,z.min=Math.min(z.w,z.h),c.classList.toggle("is-vertical",pt),c.style.setProperty("--toma",`${D.toma.x}px`),Object.assign(c.style,pt?{left:`${D.toma.x}px`,top:`${D.toma.y}px`,width:`${D.toma.w}px`,height:`${D.toma.h}px`,borderRadius:`${D.radio}px`}:{left:"",top:"",width:"",height:"",borderRadius:""}),Te.style.setProperty("--sub",`${D.sub||0}px`),l.medir($,ue,D),o.medir($,ue,D),i.setPixelRatio(e.dpr||li),i.setSize($,ue,!1),st(Yt)}let Dt=0,bn=0,ci=0,Jt=-1,pn=0,Wn=!1,ms=!1,mn=0,To=0,Gh=null,ln=new Audio;ln.preload="none";let lr=!1;ln.addEventListener("error",()=>{lr=!0});let wo=v1(),pa=!1;function Rp(){let $=e.voces?.[ce];pa=!!$,lr=!1,ln.src=$||e.musica||""}Rp();let Cp=Nt[12]+66,Pp=$=>$>=Nt[12]?$+66:$,Vh=la+.6;function Ip($){if(!tt)return;let ue=Math.min(.1,($-bn)/1e3);bn=$;let ze=ms&&(!pa||lr),Ye=ze&&se.find(ht=>mn>=ht.start&&mn<ht.end);if(ze){let ht=mn+ue*wo.ritmo();mn=Ye&&ht>=Ye.end-.04&&wo.espera()?Math.max(mn,Ye.end-.04):ht}else mn+=ue;if(ze&&!lr&&ln.readyState&&!ln.seeking){let ht=ln.currentTime;(mn>=Nt[12]?ht<Cp:ht>Cp-2)&&(ln.currentTime=Pp(mn))}if(ms&&pa&&!lr&&!ln.ended&&(!ln.paused&&ln.currentTime!==Jt?(!Wn&&mn-ln.currentTime>.6&&(ln.currentTime=mn),Wn=!0,Jt=ln.currentTime,pn=0):Wn&&(pn+=ue)>2&&(Wn=!1),Wn)){let ht=ln.currentTime-mn;Math.abs(ht)>.12?mn=ln.currentTime:mn+=ht*.1}if(ze&&wo.hablar(mn,se,ce),ue>.03&&ue<.1?++To>40&&li>1?(li=Math.max(1,li*.75),To=0,Vi()):To>90&&a.classList.add("cv-simple"):To=Math.max(0,To-1),st(Math.min(mn,Vh)),mn>=Vh){tt=!1,l.pausar(),Gh&&Gh(ms);return}Dt=requestAnimationFrame(Ip)}let Lp=new AbortController,Ao={get tiempo(){return Yt},duracion:la,get activo(){return tt},get conVoz(){return ms},get lengua(){return ce},set alTerminar($){Gh=$},medir:Vi,irA:$=>{mn=$,st($)},retomar($){l.enPausa(()=>{tt||st(Yt)}),Ao.irA($)},idioma($){let ue=ce;if(je($),ce===ue)return;o.medir(s.clientWidth,s.clientHeight,D);let ze=tt&&ms;ze&&Ao.pausar(),Rp(),ze?Ao.reproducir({voz:!0}):st(Yt)},async reproducir({voz:$=!1,desde:ue}={}){ue!==void 0?mn=ue:mn>=Vh&&(mn=0);let ze=++ci;if(ms=$,$&&wo.preparar(mn,se,!pa),$&&!lr){ln.currentTime=pa?mn:Pp(mn),Jt=ln.currentTime,Wn=!1,pn=0;let Ye=ln.play().catch(ht=>{ht.name!=="AbortError"&&ht.name!=="NotAllowedError"&&(lr=!0)});await Promise.race([Ye,new Promise(ht=>setTimeout(ht,800))])}else ln.pause();ze===ci&&(cancelAnimationFrame(Dt),tt=!0,bn=performance.now(),Dt=requestAnimationFrame(Ip))},pausar(){ci++,tt=!1,cancelAnimationFrame(Dt),ln.pause(),wo.callar(),l.pausar()},destruir(){Ao.pausar(),Lp.abort(),Dp.disconnect(),i.dispose(),i.forceContextLoss(),r.remove(),a.remove(),c.remove(),l.destruir(),ln.removeAttribute("src"),ln.load()}},{signal:D1}=Lp;s.addEventListener("pointerup",()=>{tt&&ms&&!lr&&!ln.ended&&!(pa?Wn:!ln.paused)&&ln.play().catch(()=>{})},{signal:D1});let Dp=new ResizeObserver(Vi);return Dp.observe(s),Vi(),await Tp(i,d,h),Ao}function T1(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new tn;l.morphTargetsRelative=o;let c=0;for(let u=0;u<s.length;++u){let d=s[u],h=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==s[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0,d=[];for(let h=0;h<s.length;++h){let p=s[h].index;for(let m=0;m<p.count;++m)d.push(p.getX(m)+u);u+=s[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=E1(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let p=[];for(let x=0;x<a[u].length;++x)p.push(a[u][x][h]);let m=E1(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function E1(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?fi:u.gpuType;if(i===-1&&(i=d),i!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Xn(a,t,n),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let h=0,p=u.count;h<p;h++)for(let m=0;m<t;m++){let x=u.getComponent(h,m);o.setComponent(h+d,m,x)}}else a.set(u.array,l);l+=u.count*t}return i!==void 0&&(o.gpuType=i),o}var h3=new Float64Array(1),sA=new Int32Array(h3.buffer);var ua="#D4AF37",Gn="#F1D27A",ns="#FAF6EC",wp="#0A0A0A",{clamp:Fh}=ds,Sn=[{n:"Fresa Pitahaya",id:"fresa",c:"#F08A92",p:["#F2707E","#F08A92","#FFB3B8"]},{n:"Mango Maracuy\xE1",id:"mango",c:"#F6B24A",p:["#F6A04A","#F6B24A","#FFD27A"]},{n:"Lychee",id:"lychee",c:"#6FC4EE",p:["#6FC4EE","#A6DDF7","#4FA9DB"]},{n:"Durazno",id:"durazno",c:"#B5DC63",p:["#B5DC63","#D3EB92","#F3B77A"]}],ts=(s,e=0,t=0,n=0,i=0,r=0,a=0)=>(r&&s.rotateX(r),a&&s.rotateZ(a),i&&s.rotateY(i),s.translate(e,t,n)),_t=(s,e,t,n,i,r,a=.03)=>ts(new ao(s,e,t,2,Math.min(a,s/2.1,e/2.1,t/2.1)),n,i,r),ks=(s,e,t=!1)=>new Rs(new ws(s.map(n=>new H(...n)),t,"catmullrom",.05),s.length*10,e,7,t),Nh=(s,e=24)=>new hl(s.map(t=>new Re(...t)),e);function Ri(s){let e=new Ht,t=new Map;return s.forEach(([n,i])=>{let r=i.index?i.toNonIndexed():i;Object.keys(r.attributes).forEach(a=>{a!=="position"&&a!=="normal"&&r.deleteAttribute(a)}),t.has(n)||t.set(n,[]),t.get(n).push(r)}),t.forEach((n,i)=>e.add(new et(T1(n),i))),e}var Yl={carrito:s=>[[s.oro,ks([[-.46,.68,0],[-.32,.68,0],[-.2,.22,0],[.3,.22,0]],.03)],...[-.15,.15].flatMap(e=>[[s.oro,ks([[-.29,.56,e],[.42,.56,e],[.3,.28,e],[-.21,.28,e],[-.29,.56,e]],.022)],[s.oro,ks([[-.25,.42,e],[.36,.42,e]],.016)]]),...[-.08,.08,.24].flatMap(e=>[-.15,.15].map(t=>[s.oro,ks([[e,.28,t],[e,.56,t]],.013)])),[s.crema,_t(.2,.24,.2,-.06,.47,0)],[s.oro,_t(.2,.32,.2,.18,.5,0)],...[-.14,.24].flatMap(e=>[-.13,.13].map(t=>[s.crema,ts(new Ja(.055,.026,8,16),e,.08,t)]))],copa:s=>[[s.oro,Nh([[0,0],[.2,0],[.2,.03],[.035,.06],[.03,.34],[.06,.38],[.27,.74],[.25,.74],[.05,.41],[0,.4]])],[s.jugo,Nh([[0,.43],[.05,.43],[.2,.67],[0,.67]])],[s.crema,ks([[.02,.5,0],[.24,.95,0]],.016)],[s.jugo,ts(new vi(.07,14,10),-.08,.72,.05)],[s.oro,ts(new vi(.06,14,10),.06,.72,.08)]],bolsa:s=>[[s.crema,_t(.56,.5,.26,0,.25,0,.04)],[s.oro,_t(.58,.07,.28,0,.47,0,.02)],...[-.09,.09].map(e=>[s.oro,ks([[-.15,.46,e],[-.14,.64,e],[0,.73,e],[.14,.64,e],[.15,.46,e]],.022)]),[s.oro,ts(new hi(.1,.1,.02,24),0,.22,.135,0,Math.PI/2)]],taza:s=>[[s.oro,Nh([[0,0],[.32,.02],[.36,.06],[0,.05]])],[s.crema,Nh([[0,.06],[.15,.06],[.24,.16],[.28,.42],[.25,.42],[.2,.2],[0,.16]])],[s.oro,ts(new Ja(.1,.03,8,18),.32,.26,0)],[s.cafe,ts(new hi(.25,.25,.01,24),0,.37,0)],...[-.08,.08].map(e=>[s.oro,ks([[e,.5,0],[e+.05,.59,0],[e-.05,.69,0],[e,.79,0]],.016)])],cajas:s=>[[s.oro,_t(.34,.3,.32,-.2,.15,0)],[s.oro,_t(.34,.3,.32,.19,.15,.02)],[s.oro,_t(.34,.3,.32,0,.455,0)],...[-.2,.19,0].map((e,t)=>[s.cinta,_t(.07,.305,.325,e,t<2?.15:.455,t===1?.02:0,.005)])],mas:s=>[[s.oro,_t(.62,.17,.17,0,.4,0,.05)],[s.oro,_t(.17,.62,.17,0,.4,0,.05)]]};function d3(s,e,t,n){let i=null,r=null,a=null,o,l,c,u=null,d=null,h=null,p=async x=>{let f=await fetch(`${s}cine/${x}.mp3?v=${e}`);if(!f.ok)throw new Error(x);let g=await f.arrayBuffer();return new Promise((S,y)=>i.decodeAudioData(g,S,y))},m=()=>{if(d){try{d.stop()}catch{}d=null}};return{get reloj(){return i&&i.state==="running"?i.currentTime:null},get trabado(){return!!i&&i.state!=="running"},despertar(){i&&i.resume().catch(()=>{})},preparar(){i||(i=new(window.AudioContext||window.webkitAudioContext),navigator.audioSession&&(navigator.audioSession.type="playback"),o=i.createGain(),l=i.createGain(),c=i.createGain(),o.gain.value=.32,c.gain.value=.5,[o,l,c].forEach(f=>f.connect(i.destination)));let x=i.resume();return h||(h=Promise.all([p(t),p("red-musica")]).then(([f,g])=>{r=f,a=g}).catch(()=>{h=null})),Promise.all([x,h])},musica(x){!i||!a||(u&&(u.stop(i.currentTime+.3),u=null),x&&(u=i.createBufferSource(),u.buffer=a,u.loop=!0,u.loopStart=1,u.loopEnd=17,u.connect(o),u.start(0,1),o.gain.setTargetAtTime(.32,i.currentTime,.2)))},hablar(x,f=0){if(!r)return;m();let[g,S]=n[x];if(f>=S)return;d=i.createBufferSource(),d.buffer=r,d.connect(l),d.start(0,g+f,S-f+.12);let y=i.currentTime;o.gain.cancelScheduledValues(y),o.gain.setTargetAtTime(.16,y,.08),o.gain.setTargetAtTime(.32,y+S-f,.25)},callar:m,bajar(){i&&o.gain.setTargetAtTime(0,i.currentTime,.35)},nota(x,f=x,g=.14,S=.3){if(!i||i.state!=="running")return;let y=i.createOscillator(),M=i.createGain(),E=i.currentTime;y.frequency.setValueAtTime(x,E),y.frequency.exponentialRampToValueAtTime(f,E+g),M.gain.setValueAtTime(S,E),M.gain.exponentialRampToValueAtTime(.001,E+g),y.connect(M).connect(c),y.start(),y.stop(E+g+.02)},pausar(){i&&i.suspend()},cerrar(){m(),i&&i.close().catch(()=>{}),i=null},seguir(){return i?i.resume():null}}}var Ft=(s,e,t="")=>`<span class="cine-m"><span class="cine-l ${t}" data-l="${s}">${e}</span></span>`,An=(...s)=>`<div class="cine-rot red-rot">${s.join("")}</div>`,Uh=()=>Promise.all(["500","700","800"].map(s=>document.fonts.load(`${s} 40px "Plus Jakarta Sans"`))).catch(()=>{});function Oh(s,e,{textos:t,clase:n="",S:i}){let r=new io({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.captura});r.setClearColor(wp),r.toneMapping=qr,r.toneMappingExposure=1.1;let a=r.domElement;a.className="cine-lienzo",a.setAttribute("aria-hidden","true");let o=document.createElement("div");o.className=`cine-capa red-capa notranslate ${n}`,o.setAttribute("aria-hidden","true"),o.innerHTML=t+'<div class="cine-destello"></div><p class="cine-sub"><span></span></p>',s.append(a,o);let l=xe=>o.querySelector(xe),c=new fr;c.environment=Ep(r);let u=new Jn(30,1,.1,80),d=new Vr("#ffe9b8",1.7);d.position.set(-4,6,8),c.add(d);let h=(xe,Z,Y,Q)=>new Zi({color:xe,metalness:Z,roughness:Y,...Q}),p={oro:h("#E0B63C",1,.25),oscuro:h("#1c160d",.75,.38),crema:h("#F3EAD2",.05,.5),cinta:h("#14110a",.3,.45),vidrio:h("#0c0b09",.9,.08),jugo:h("#F2707E",.1,.15,{emissive:"#7a1f2c",emissiveIntensity:.7}),cafe:h("#4a2a12",.1,.3),goma:h("#2b2720",.3,.55)},m=(xe,Z)=>new En({map:xe,transparent:!0,toneMapped:!1,...Z}),x=xe=>({transparent:!0,blending:Ji,depthWrite:!1,toneMapped:!1,...xe}),f=gi(128,128,xe=>{let Z=xe.createRadialGradient(64,64,0,64,64,64);Z.addColorStop(0,"rgba(255,240,200,1)"),Z.addColorStop(.18,"rgba(255,205,105,.6)"),Z.addColorStop(.5,"rgba(212,160,50,.14)"),Z.addColorStop(1,"rgba(212,160,50,0)"),xe.fillStyle=Z,xe.fillRect(0,0,128,128)}),g=(xe="#fff")=>new Yi(new qi(x({map:f,color:xe}))),S=xe=>{let Z=new Fn(xe);return Z.colorSpace=un,Z.anisotropy=8,Z.needsUpdate=!0,Z},y=()=>{let xe=new Ht;return c.add(xe),xe.visible=!1,xe},M=new et(new rn(40,26),new En({map:gi(256,256,xe=>{let Z=xe.createRadialGradient(128,128,0,128,128,128);Z.addColorStop(0,"rgba(150,108,30,.55)"),Z.addColorStop(.45,"rgba(90,64,18,.2)"),Z.addColorStop(1,"rgba(10,10,10,0)"),xe.fillStyle=Z,xe.fillRect(0,0,256,256)}),transparent:!0,depthWrite:!1,toneMapped:!1}));M.position.set(0,-1,-11),M.renderOrder=-5,c.add(M);let E=200,T=new tn,_=Array.from({length:E*3},(xe,Z)=>Math.abs(Math.sin(Z*91.7+3)*43758.5)%1);T.setAttribute("position",new Xn(new Float32Array(E*3),3));let b=new Br(T,new gr(x({map:f,size:.13,opacity:.45})));b.frustumCulled=!1,c.add(b);let P=(xe,Z,Y)=>{let Q=document.createElement("div");return Q.className="red-opciones",Q.hidden=!0,Q.setAttribute("role","group"),Q.setAttribute("aria-label",xe),Z.forEach((ve,de)=>{let Ue=document.createElement("button");Ue.type="button",Ue.className="red-opcion",Ue.setAttribute("aria-label",ve),Ue.addEventListener("click",()=>Y(de)),Q.append(Ue)}),s.append(Q),Q},R={P:!0,asp:1,U:3.75,X:3,t:0,vivo:0,W:1,H:1,mx:0,my:0},C=new H,U=xe=>R.U*(1-2*xe),I=(xe,Z)=>R.P?Z:xe,L=xe=>1-Math.pow(1-Fh(xe,0,1),3),G=(xe,Z,Y,Q)=>{C.copy(Z).project(u);let ve=(C.x*.5+.5)*R.W,de=(.5-C.y*.5)*R.H,Ue=R.H/2/R.U;xe.style.transform=`translate(${(ve-Y*Ue/2).toFixed(1)}px,${(de-Q*Ue/2).toFixed(1)}px)`,xe.style.width=(Y*Ue).toFixed(1)+"px",xe.style.height=(Q*Ue).toFixed(1)+"px"},X=Xl.timeline({paused:!0}),k=(xe,Z,Y,Q="power3.out")=>X.to(i,{...xe,duration:Y,ease:Q},Z),te={renderer:r,canvas:a,capa:o,$:l,escena:c,camara:u,M:p,met:h,plano:m,suma:x,brillo:g,texDe:S,grupoEn:y,grupo:P,V:R,en:U,L:I,alza:L,poner:G,tl:X,a:k,texto:(xe,Z,Y)=>{let Q=l(`[data-l="${xe}"]`);X.fromTo(Q,{yPercent:125},{yPercent:0,duration:.6,ease:"expo.out",immediateRender:!0},Z),Y&&X.to(Q,{yPercent:-125,duration:.32,ease:"power3.in"},Y)},flash:(xe,Z=.8)=>{k({destello:Z},xe-.16,.16,"power2.in"),k({destello:0},xe,.5)},S:i,sonido:null},Me=90,ae=new pr(new vi(1,22,16),h("#fff",.15,.12),Me),ke=Array.from({length:Me},()=>({v:9,d:1,p:new H,q:new H,r:0})),V=new Un,he=new Et,Se=0;ae.frustumCulled=!1;for(let xe=0;xe<Me;xe++)ae.setColorAt(xe,he.set("#fff"));c.add(ae);function He(xe,Z,Y,Q,ve=16,de=1){for(let Ue=0;Ue<ve;Ue++){let We=Se++%Me,Je=ke[We],ct=Ue/ve*Math.PI*2+Math.random()*.5,xt=(1.6+Math.random()*2.2)*de;Je.v=0,Je.d=.8+Math.random()*.6,Je.p.set(xe,Z,Y),Je.q.set(Math.cos(ct)*xt,Math.sin(ct)*xt+1.6*de,.4+Math.random()*1.4),Je.r=(.09+Math.random()*.1)*Math.sqrt(de),ae.setColorAt(We,he.set(Q[Ue%Q.length]))}ae.instanceColor.needsUpdate=!0;for(let Ue=0;Ue<4;Ue++)setTimeout(()=>te.sonido.nota(480+Math.random()*380,1100+Math.random()*500,.1,.16),Ue*45)}te.explotar=He,te.vivas=ke;let pe="";te.encima=()=>pe;let Oe=l(".cine-sub"),St=l(".cine-sub span"),it=l(".cine-destello"),at="";return te.pintar=(xe,Z,Y)=>{let{vivo:Q,mx:ve,my:de}=R;R.t=xe,X.time(Math.min(xe,X.duration()),!0),u.position.set(ve*.9+Math.sin(Q*.5)*.14,de*.5+Math.sin(Q*.4)*.1,14),u.lookAt(0,0,0),u.updateMatrixWorld(),M.material.opacity=i.fondo*.85;let Ue=T.attributes.position;for(let Je=0;Je<E;Je++)Ue.setXYZ(Je,(_[Je*3]-.5)*20+Math.sin(Q*.3+Je)*.3,((_[Je*3+1]+Q*(.012+_[Je*3+2]*.03))%1-.5)*11,-6+_[Je*3+2]*13);Ue.needsUpdate=!0,Z(xe),ke.forEach((Je,ct)=>{let xt=Fh(Je.v/Je.d,0,1);V.position.copy(Je.p),V.scale.setScalar(xt>=1?0:Je.r*Math.min(1,xt*9)*(xt>.86?1+(xt-.86)*6:1)),V.updateMatrix(),ae.setMatrixAt(ct,V.matrix)}),ae.instanceMatrix.needsUpdate=!0,it.style.opacity=i.destello.toFixed(3);let We=Y(xe)||"";We!==at&&(at=We,We&&(St.textContent=We),Oe.classList.toggle("is-on",!!We)),r.render(c,u)},te.sobre=(xe,Z)=>[...xe.children].forEach((Y,Q)=>{["pointerenter","focus"].forEach(ve=>Y.addEventListener(ve,()=>{pe=Z+Q})),["pointerleave","blur"].forEach(ve=>Y.addEventListener(ve,()=>{pe=""}))}),te}function Bh({M:s,plano:e,brillo:t,grupoEn:n},i){let r=n(),a=new Ht;r.add(a),a.add(Ri([[s.oro,_t(2.7,1.55,1.2,-.55,1.3,0,.07)],[s.oscuro,_t(3.95,.16,1.05,.05,.47,0,.03)],[s.oro,_t(1.02,1.12,1.14,1.42,1.06,0,.16)],[s.vidrio,_t(.5,.46,1.18,1.62,1.3,0,.06)],[s.vidrio,_t(.06,.46,.92,1.92,1.3,0,.02)],[s.oscuro,_t(.14,.22,1.16,1.95,.5,0,.04)],[s.crema,_t(.07,.13,.2,1.95,.78,.4,.03)]]));let o=[-1.35,1.35].flatMap(y=>[.5,-.5].map(M=>{let E=Ri([[s.goma,ts(new hi(.38,.38,.24,28),0,0,0,0,Math.PI/2)],[s.oro,ts(new hi(.2,.2,.26,6),0,0,0,0,Math.PI/2)]]);return E.position.set(y,.38,M),a.add(E),E})),l=document.createElement("canvas");l.width=1024,l.height=560;let c=l.getContext("2d"),u=new $i(l);u.colorSpace=un,u.anisotropy=8;let d=new et(zs(2.52,1.38,.06),e(u));d.position.set(-.55,1.3,.607),a.add(d);let h=-1;function p(y){if(y===h)return;h=y;let M=c.createLinearGradient(0,0,1024,560);M.addColorStop(0,"#1b150a"),M.addColorStop(1,"#0b0905"),c.fillStyle=M,c.fillRect(0,0,1024,560);let E=c.createRadialGradient(800,290,20,800,290,330);E.addColorStop(0,Sn[y].c),E.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=E,c.fillRect(420,0,604,560),fs(c,300,205,.52,Gn),wt(c,800,92,Hi(c,600,500),"center"),c.fillText("FYP CORP",300,430),i[y]&&(c.save(),c.translate(800,285),c.rotate(.13),ar(c,i[y],-110,-262,220,524),c.restore()),u.needsUpdate=!0}let m=t();m.scale.set(2.6,1.5,1),m.position.set(2.2,.78,.4),a.add(m);let x=new et(new rn(40,3.4).rotateX(-Math.PI/2),new En({color:"#0d0b07",toneMapped:!1}));r.add(x);let f=Array.from({length:14},()=>{let y=new et(new rn(1.1,.09).rotateX(-Math.PI/2),new En({color:Gn,toneMapped:!1}));return y.position.set(0,.01,1.25),r.add(y),y});[-1.68,1.68].forEach(y=>r.add(new et(new Di(40,.04,.05).translate(0,.01,y),s.oro)));let g=[[-4.5,2.6,"#1d170c",.5,5],[-7,4.2,"#120f08",.22,11]].map(([y,M,E,T,_])=>{let b=new Ht,P=Array.from({length:11},(R,C)=>[C*2,C===10?0:(C%2?M:M*.35)*(.7+.3*Math.abs(Math.sin(C*_)))]);return P[10][1]=P[0][1],[-20,0,20].forEach(R=>{let C=new As;C.moveTo(R,-1),P.forEach(([I,L])=>C.lineTo(R+I,L)),C.lineTo(R+20,-1),b.add(new et(new Gr(C),new En({color:E,toneMapped:!1})));let U=new tn().setFromPoints(P.map(([I,L])=>new H(R+I,L,.01)));b.add(new jo(U,new Xa({color:ua,transparent:!0,opacity:.75,toneMapped:!1})))}),b.position.z=y,r.add(b),{g:b,vel:T}});return{viaje:r,camion:a,rotularCamion:p,avanzarViaje:(y,M,E,T,_,b)=>{a.position.set(ds.lerp(-11,_,E)+T*10,Math.abs(Math.sin(M*3))*.02*b,0),a.rotation.z=Math.sin(y*9)*.004+(1-E)*.03,o.forEach(P=>{P.rotation.z=-(M+E*11+T*10)/.38}),f.forEach((P,R)=>{P.position.x=((R*2.4-M)%33.6+33.6)%33.6-16.8}),g.forEach(({g:P,vel:R})=>{P.position.x=-10-M*R%20})}}}function zh(s,e,t,{duracion:n,voz:i,frases:r,guion:a,preguntas:o,eleccion:l,vestir:c,dibujar:u,subtitulo:d}){let{V:h,canvas:p,capa:m,camara:x,renderer:f,escena:g,vivas:S,explotar:y,tl:M}=t,E=t.sonido=d3(e.base||"assets/",e.v||"",i,r),T={},_=Object.values(o).map(Y=>Y.g),b=0,P=0,{signal:R}=t.fin=new AbortController,C=!1,U=Math.min(window.devicePixelRatio||1,2),I=0,L=0,G=!1,X=!1,k=0,ee=0,K=-1,te=null,Me=0,ae=0,ke=0,V=null;t.activo=()=>G;let he=Y=>{t.pintar(Y,u,d),e.alAvanzar&&e.alAvanzar(Y)},Se=()=>_.forEach(Y=>{Y.hidden=!0});function He(Y,Q,ve){let de=o[Y];if(T[Y]||h.t<de.abre-.01||h.t>de.t+.01)return;T[Y]=!0,l[Y]=Q,P=0,de.g.hidden=!0,ve&&(E.nota(660,990,.16,.35),X&&E.callar());let{x:Ue,y:We,colores:Je}=de.brota(Q);y(Ue,We,1.6,Je,18),c(Y,ve),k=Math.max(k,de.t+.02),e.alElegir&&e.alElegir(Y,Q,ve),G||he(k)}s.addEventListener("pointermove",Y=>{let Q=s.getBoundingClientRect();(Y.pointerType==="mouse"||V)&&(ae=Fh((Y.clientX-Q.left)/Q.width*2-1,-1,1),ke=Fh(1-(Y.clientY-Q.top)/Q.height*2,-1,1))},{signal:R}),s.addEventListener("pointerleave",()=>{ae=ke=0},{signal:R}),s.addEventListener("pointerdown",Y=>{V=[Y.clientX,Y.clientY]},{signal:R}),s.addEventListener("pointercancel",()=>{V=null,ae=ke=0},{signal:R}),s.addEventListener("pointerup",()=>{G&&X&&E.trabado&&E.despertar()},{signal:R});let pe=0;s.addEventListener("pointerup",Y=>{if(V&&Math.hypot(Y.clientX-V[0],Y.clientY-V[1])<9&&G&&!Y.target.closest("button, a")){let Q=s.getBoundingClientRect();y(((Y.clientX-Q.left)/Q.width*2-1)*h.X*.86,(1-(Y.clientY-Q.top)/Q.height*2)*h.U*.86,2,Sn[pe++%4].p,9,.6)}V=null,Y.pointerType!=="mouse"&&(ae=ke=0)},{signal:R});function Oe(){if(h.W=s.clientWidth,h.H=s.clientHeight,!h.W||!h.H)return;let Y=h.asp=h.W/h.H;h.P=Y<1.05,m.classList.toggle("is-vertical",h.P),h.U=Math.max(3.75,(h.P?4.6:12.4)/2/Y),h.X=h.U*Y,x.fov=2*Math.atan(h.U/14)*180/Math.PI,x.aspect=Y,x.updateProjectionMatrix(),f.setPixelRatio(e.dpr||U),f.setSize(h.W,h.H,!1),he(h.t)}let St=()=>{for(let Y in o)T[Y]=!1;P=0,S.forEach(Y=>{Y.v=9}),Se()};function it(Y){h.vivo+=Y,h.mx+=(ae-h.mx)*(1-Math.exp(-Y*5)),h.my+=(ke-h.my)*(1-Math.exp(-Y*5));for(let ve of S)ve.v<ve.d&&(ve.v+=Y,ve.q.y-=5.5*Y,ve.p.addScaledVector(ve.q,Y));let Q=k+Y;for(let ve in o){let de=o[ve];T[ve]||(de.g.hidden=Q<de.abre||Q>de.t+.5,k<=de.t&&Q>=de.t&&(Q=de.t,P+=Y,P>(X?12:4.5)&&(k=de.t,He(ve,de.auto(b++)),Q=k)))}if(k=Q,X){let ve=a.findLastIndex(([de])=>k>=de);if(ve>K){K=ve;let[de,Ue]=a[ve],We=k-de;E.hablar(typeof Ue=="function"?Ue():Ue,We>.4?We:0)}}}function at(Y){if(!G)return;let Q=Y-L,ve=Math.min(X?.25:.1,Q/1e3);if(L=Y,Q>30&&Q<100?++ee>40&&U>1&&(U=Math.max(1,U*.75),ee=0,Oe()):ee=Math.max(0,ee-1),it(ve),he(k),k>=n){G=!1,t.alPausar?.(),X&&E.bajar(),te&&te(X);return}I=requestAnimationFrame(at)}let xe={get tiempo(){return h.t},duracion:n,get activo(){return G},get conVoz(){return X},set alTerminar(Y){te=Y},medir:Oe,eleccion:l,responder:He,irA(Y){E.callar(),k=Y,P=0;for(let Q in o)Y<=o[Q].t&&(T[Q]=!1);Se(),K=a.findLastIndex(([Q])=>Y>Q+.5),he(Y)},retomar(Y,Q){Object.assign(l,Q),c(),xe.irA(Y),C=!0},avanzar(Y,Q=Math.ceil(Y*60)){for(let ve=0;ve<Q;ve++)it(Y/Q);he(k)},async reproducir({voz:Y=!1,desde:Q}={}){let ve=++Me;(Q!==void 0||k>=n)&&(k=Q||0,St()),c();let de=Y!==X;if(X=Y,Y){let Ue=()=>{E.callar(),E.musica(!0),K=Math.max(-1,a.findLastIndex(([ct])=>k>ct+.5)-(C?1:0))},We=!1,Je=E.preparar().catch(()=>{}).then(()=>{We=!0});if(await Promise.race([Je,new Promise(ct=>setTimeout(ct,C?800:4e3))]),ve!==Me)return;(de||Q!==void 0)&&(Ue(),We||Je.then(()=>{ve===Me&&G&&(C=!0,Ue(),C=!1)})),C=!1}else E.callar(),E.musica(!1);cancelAnimationFrame(I),G=!0,L=performance.now(),I=requestAnimationFrame(at)},pausar(){Me++,G=!1,t.alPausar?.(),cancelAnimationFrame(I),X&&E.pausar()},destruir(){xe.pausar(),t.fin.abort(),E.cerrar(),M.kill(),Z.disconnect(),f.dispose(),f.forceContextLoss(),[p,m,..._].forEach(Y=>Y.remove()),t.alDestruir?.()}},Z=new ResizeObserver(Oe);return Z.observe(s),c(),Oe(),Tp(f,g,x).then(()=>xe)}var{lerp:Bn,clamp:Hs,smoothstep:f3}=ds,w1=37,p3=[[.1,4.26],[4.66,4.35],[9.31,2.05],[11.66,3.76],[15.71,3.52],[19.54,3.22],[23.06,3.83],[27.18,3.07],[30.55,3.01],[33.86,1.68],[35.84,3.98],[40.12,3.31],[43.73,3.01],[47.03,2.65]],m3=3,g3=[[.8,0],[5.5,1],[10.2,2],[13.2,null],[17.8,9],[20.9,10],[25.4,11],[29.2,12],[33.1,13]],_3=[[.8,2.05,"\xBFTienes un negocio?"],[2.1,5.1,"S\xFAmate a la red de distribuci\xF3n de FYP CORP"],[5.5,8.1,"Traemos marcas internacionales en tendencia"],[8.15,9.9,"100% originales"],[10.2,12.9,"Cu\xE9ntanos, \xBFqu\xE9 negocio tienes?"],[13.2,17.1,null],[17.8,20.3,"Ahora elige tu sabor"],[20.9,22.75,"Tu pedido sale de Huancayo"],[22.8,24.95,"y llega a tu local, en todo el Per\xFA"],[25.4,27.15,"Accedes a precios de distribuidor"],[27.2,28.8,"y material publicitario"],[29.2,30.6,"D\xE9janos tus datos"],[30.65,32.3,"y un asesor te escribe por WhatsApp"],[33.1,35.9,"Registra tu negocio hoy, sin costo"]],kh={negocio:{abre:11.3,t:12.6},sabor:{abre:18.7,t:20.1}},x3={paises:[5.3,10,.56],mision:[20.8,25.3,.46],clientes:[25.2,29.1,.46]},v3=6,So=1.5;async function A1(s,e={}){let t=e.base||"assets/",n=e.negocios,[i,r]=await Promise.all([Promise.all(Sn.map(ie=>Mo(`${t}img/lata-${ie.id}.webp`))),Promise.all(Sn.map(ie=>Mo(`${t}img/caja-${ie.id}.png`))),Uh()]),a=An(Ft("a1","\xBFTienes un negocio?"),Ft("a2","S\xFAmate a nuestra red","cine-oro"))+An(Ft("b1","Marcas internacionales"),Ft("b2","en tendencia","cine-oro"))+An(Ft("c1","\xBFQu\xE9 negocio tienes?","cine-oro"),Ft("c2","T\xF3calo para continuar","cine-fina"))+An(Ft("d1","","cine-oro"),Ft("d2","","cine-fina"))+An(Ft("e1","Elige tu sabor","cine-oro"),Ft("e2","T\xF3calo para continuar","cine-fina"))+An(Ft("f1","Sale de Huancayo"),Ft("f2","y llega a todo el Per\xFA","cine-oro"))+An(Ft("g1","Lo que recibes","cine-oro"))+An(Ft("h1","D\xE9janos tus datos"),Ft("h2","y te escribimos","cine-oro"))+An(Ft("i1","Registra tu negocio","cine-oro"),Ft("i2","Hoy y sin costo","cine-fina")),o={fondo:0,a:0,luz:0,abre:0,aZ:0,b:0,orig:0,bs:0,c:0,cs:0,d:0,cor:0,ds:0,e:0,es:0,f:0,avance:0,fs:0,g:0,rec:[0,0,0],gs:0,h:0,llena:0,toca:0,chat:0,hs:0,i:0,trazo:0,letras:0,destello:0},l=Oh(s,e,{textos:a,S:o}),{escena:c,$:u,M:d,met:h,plano:p,brillo:m,texDe:x,grupoEn:f,grupo:g,V:S,en:y,L:M,alza:E,poner:T,a:_,texto:b,flash:P,tl:R,explotar:C}=l,U=i.map(ie=>ie&&x(ie)),I=r.map(ie=>ie&&x(ie)),L=g("\xBFQu\xE9 negocio tienes?",n.map(ie=>ie.nombre),ie=>oi.responder("negocio",ie,!0)),G=g("Elige tu sabor",Sn.map(ie=>ie.n),ie=>oi.responder("sabor",ie,!0));l.sobre(L,"n"),l.sobre(G,"s");let X=f(),k=4.4,ee=3.1,K=gi(1024,720,(ie,Ze,oe)=>{let ft=ie.createLinearGradient(0,0,0,oe);ft.addColorStop(0,"#FFE7AE"),ft.addColorStop(.5,"#E9B24E"),ft.addColorStop(1,"#8A5A17"),ie.fillStyle=ft,ie.fillRect(0,0,Ze,oe),[.36,.72].forEach((Xe,tt)=>{for(let pt=0;pt<9;pt++){let Ut=i[(pt+tt*2)%4];Ut&&ar(ie,Ut,18+pt*76,oe*Xe-196,66,194)}ie.fillStyle="#5b3a10",ie.fillRect(0,oe*Xe,712,13),ie.fillStyle="rgba(255,240,200,.75)",ie.fillRect(0,oe*Xe,712,3)});let qe=ie.createRadialGradient(350,0,20,350,0,620);qe.addColorStop(0,"rgba(255,250,225,.75)"),qe.addColorStop(1,"rgba(255,240,200,0)"),ie.fillStyle=qe,ie.fillRect(0,0,Ze,oe)}),te=new En({map:K,toneMapped:!1});X.add(Ri([[d.oscuro,_t(.3,ee,.5,-k/2+.15,ee/2,0,.04)],[d.oscuro,_t(.3,ee,.5,k/2-.15,ee/2,0,.04)],[d.oscuro,_t(.22,1.95,.5,.86,.97,0,.03)],[d.oscuro,_t(k,1.2,.5,0,ee-.6,0,.05)],[d.oscuro,_t(2.85,.56,.56,-.62,.28,.02,.03)],[d.oro,_t(2.95,.07,.66,-.62,.58,.06,.02)],...[-1.45,-.62,.21].map(ie=>[d.oro,_t(.68,.3,.02,ie,.27,.305,.008)]),...[-1.45,-.62,.21].map(ie=>[d.oscuro,_t(.62,.24,.03,ie,.27,.306,.008)]),[d.oro,_t(k+.16,.09,.66,0,ee+.03,0,.03)],[d.oro,_t(k+.3,.08,.95,0,-.04,.1,.02)],[d.oro,_t(.05,1.3,.05,-2,1.25,.24,.01)],[d.oro,_t(.05,1.3,.05,.74,1.25,.24,.01)],[d.oro,_t(.045,1.9,.05,.99,.95,.24,.01)],[d.oro,_t(.045,1.9,.05,1.86,.95,.24,.01)],[d.oro,_t(.05,.34,.07,1.12,.95,.27,.02)]]));let Me=new et(new rn(4.1,2.05),te);Me.position.set(0,.98,-.2),X.add(Me);let ae=new Ht;ae.add(Ri(Array.from({length:15},(ie,Ze)=>[Ze%5===4?d.oro:d.oscuro,_t(3.95,.125,.07,0,-.07-Ze*.131,0,.03)]))),ae.position.set(0,1.97,.17),X.add(ae);let ke=[],V=11,he=(k+.3)/V;for(let ie=0;ie<V;ie++){let Ze=-(k+.3)/2+he*(ie+.5),oe=ie%2?d.crema:d.oro;ke.push([oe,ts(_t(he*.985,.045,.95,0,0,0,.015),Ze,2.02,.66,0,.5)],[oe,ts(new hi(he*.49,he*.49,.045,18,1,!1,-Math.PI/2,Math.PI),Ze,1.79,1.08,0,Math.PI/2)])}X.add(Ri(ke));let Se=document.createElement("canvas");Se.width=1024,Se.height=190;let He=Se.getContext("2d"),pe=new $i(Se);pe.colorSpace=un,pe.anisotropy=8;let Oe=new et(zs(3.7,.686,.12),p(pe));Oe.position.set(0,2.68,.53),X.add(new et(or(3.8,.78,.15,.06,.02).translate(0,2.68,.285),d.oro),Oe);let St="";function it(ie){ie!==St&&(St=ie,He.fillStyle="#0d0a05",He.fillRect(0,0,1024,190),wt(He,800,104,Hi(He,1024,190),"center"),He.shadowColor="rgba(255,200,90,.8)",He.shadowBlur=22,He.fillText(ie,512,100,940),He.shadowBlur=0,pe.needsUpdate=!0)}let at=new Ht;at.position.set(0,ee+.07,0),X.add(at);let xe=m();xe.scale.set(8,6,1),xe.position.set(0,1.2,-.7),X.add(xe);let Z=[0,1].map(()=>{let ie=f();return{g:ie,l:Sn.map((Ze,oe)=>{let ft=new Ht,qe=i[oe],Xe=2.6,tt=qe?Xe*qe.width/qe.height:1,pt=new et(new rn(tt,Xe),p(U[oe],{alphaTest:.02})),Ut=m(Ze.c),Yt=new et(new hi(.62,.66,.12,48),d.oro);return pt.position.y=Xe/2+.08,pt.renderOrder=3,Ut.scale.set(3.2,4.2,1),Ut.position.set(0,1.3,-.3),Ut.material.opacity=.4,ft.add(Ut,Yt,pt),ie.add(ft),{o:ft,lata:pt,luz:Ut,base:Yt}})}}),Y=ie=>{let Ze=document.createElement("canvas").getContext("2d");wt(Ze,800,64,"#000");let oe=Math.ceil(Ze.measureText(ie).width)+170,ft=136,qe=gi(oe,ft,tt=>{$n(tt,3,3,oe-6,ft-6,65),tt.fillStyle=Hi(tt,oe,ft),tt.fill(),tt.lineWidth=3,tt.strokeStyle="#FCEBB4",tt.stroke(),tt.fillStyle="#1A1A1A",tt.beginPath(),tt.arc(72,ft/2,27,0,7),tt.fill(),tt.strokeStyle=Gn,tt.lineWidth=8,tt.lineCap=tt.lineJoin="round",tt.beginPath(),tt.moveTo(60,69),tt.lineTo(69,78),tt.lineTo(85,58),tt.stroke(),wt(tt,800,64,"#1A1A1A"),tt.fillText(ie,118,ft/2+3)}),Xe=new et(new rn(oe/ft,1),p(qe,{depthTest:!1}));return Xe.userData.w=oe/ft,Xe.renderOrder=8,c.add(Xe),Xe.visible=!1,Xe},Q=Y("100% originales"),ve=["Precios de distribuidor","Material publicitario","Boleta o factura"].map(Y),de=1.5,Ue=1.9,We=or(de+.06,Ue+.06,.17,.06,.02),Je=zs(de,Ue,.15),ct=["#F3C98A","#B5DC63","#F0B48A","#F08A92","#8FD0F2","#E9CF7D"],xt=n.map((ie,Ze)=>{let oe=f(),ft=gi(600,760,tt=>{tt.fillStyle=ns,tt.fillRect(0,0,600,760);let pt=tt.createRadialGradient(300,260,10,300,300,430);pt.addColorStop(0,"#fff"),pt.addColorStop(.35,ct[Ze]),pt.addColorStop(1,ct[Ze]),tt.fillStyle=pt,$n(tt,26,26,548,560,44),tt.fill(),wt(tt,800,82,"#1A1A1A","center"),tt.fillText(ie.nombre,300,672,540)}),qe=new et(Je,p(ft));qe.position.z=.09;let Xe=Ri(Yl[ie.adorno](d));return Xe.scale.setScalar(1.25),Xe.position.set(0,-.28,.42),Xe.rotation.x=.16,oe.add(new et(We,d.oro),qe,Xe),oe.userData={ico:Xe,enc:0},oe}),W=e.contenido?.disponibles,Lt=Object.entries(x3).map(([ie,[Ze,oe,ft]])=>{let qe=e.contenido?.REAL_MEDIA?.[ie]||{},Xe=[qe.src,qe.fallbackSrc].filter(Yt=>Yt&&(!W||W.includes(Yt))),tt=f(),pt=p(null,{color:"#fff"}),Ut=new et(zs(So,1,.06),pt);return Ut.position.z=.012,tt.add(new et(or(So+.03,1.03,.072,.04,.008),d.oro),Ut),{nombre:ie,ini:Ze,fin:oe,foco:ft,fuentes:Xe,g:tt,mat:pt,el:null,lista:!1,pedida:!1}}),[Mt,Tt,we]=Lt;function Wt(ie){ie.pedida=!0;let Ze=ie.fuentes.shift();if(!Ze)return;let oe=/\.mp4$/i.test(Ze),ft=document.createElement(oe?"video":"img"),qe=()=>{let Xe=ie.mat.map;ie.mat.map=oe?new Qo(ft):x(ft),ie.mat.map.colorSpace=un,ie.mat.needsUpdate=!0,Xe&&Xe.dispose(),ie.lista=!0};ie.el&&ie.el.remove(),ie.el=ft,ft.className="red-toma",ft.setAttribute("aria-hidden","true"),ft.addEventListener("error",()=>{ie.lista=!1,Wt(ie)},{once:!0}),oe?(ft.muted=ft.loop=ft.playsInline=!0,ft.setAttribute("muted",""),ft.setAttribute("playsinline",""),ft.preload="auto",ft.addEventListener("loadeddata",qe,{once:!0}),s.insertBefore(ft,l.canvas)):ft.addEventListener("load",qe,{once:!0}),ft.src=Ze,oe&&ft.load()}function ut(ie,Ze,oe,ft,qe){let{el:Xe,ini:tt,fin:pt}=ie,Ut=l.activo(),Yt=Ze>=tt&&Ze<pt;if(!ie.pedida&&Ut&&Ze>=tt-v3&&Ze<pt&&Wt(ie),Xe?.tagName==="VIDEO"&&(Yt&&Ut&&Xe.paused&&!ie.pide?(ie.pide=!0,Xe.play().then(()=>{ie.pide=!1},O=>{ie.pide=!1,O.name==="NotAllowedError"&&(ie.lista=!1,Wt(ie))})):!Yt&&(!Xe.paused||Xe.currentTime>0)&&(Xe.pause(),Xe.currentTime=0)),ie.g.visible=Yt&&ie.lista,!ie.g.visible)return!1;let Ln=E((Ze-tt)/.9),F=Hs((Ze-pt+.45)/.45,0,1),ne=(Xe.videoWidth||Xe.naturalWidth||16)/(Xe.videoHeight||Xe.naturalHeight||9),v=Bn(.98,.9,Hs((Ze-tt)/(pt-tt),0,1)),A=v*So/ne;return ie.g.scale.setScalar(qe/So*Bn(.94,1,Ln)),ie.g.position.set(oe-F*F*S.X*2.4,ft-(1-Ln)*.7,-.9),ie.g.rotation.set(0,S.mx*.1+Math.sin(S.vivo*.5)*.02,0),ie.mat.map.repeat.set(A,v),ie.mat.map.offset.set(Hs(ie.foco-A/2,0,1-A),(1-v)/2),!0}l.alPausar=()=>Lt.forEach(ie=>{ie.el?.tagName==="VIDEO"&&ie.el.pause()}),l.alDestruir=()=>Lt.forEach(ie=>{ie.el&&(ie.fuentes=[],ie.el.removeAttribute("src"),ie.el.load?.(),ie.el.remove())});let{viaje:Qe,rotularCamion:N,avanzarViaje:w}=Bh(l,i),j=f(),be=p(I[0],{alphaTest:.02}),fe=new et(new rn(4.2,4.2*.404),be),Le=m();fe.renderOrder=3,Le.scale.set(6.5,4.5,1),Le.position.z=-.4,j.add(Le,fe);let Fe=f();Fe.add(new et(or(2.3,4.7,.36,.2,.05),d.oro),new et(or(2.24,4.64,.33,.02,.03).translate(0,0,.065),d.oscuro));let le=document.createElement("canvas");le.width=640,le.height=1340;let q=le.getContext("2d"),Pe=new $i(le);Pe.colorSpace=un,Pe.anisotropy=8;let Ke=new et(zs(2.14,4.5,.28),p(Pe));Ke.position.z=.1,Fe.add(Ke);let B="";function re(ie,Ze,oe){let ft=n[Ge.negocio],qe=Ve()||ft.titulo,Xe=[ie.toFixed(2),Ze.toFixed(2),oe.toFixed(2),qe].join("|");if(Xe===B)return;B=Xe;let tt=q.createLinearGradient(0,0,0,1340);if(tt.addColorStop(0,"#2a2010"),tt.addColorStop(.4,"#141009"),tt.addColorStop(1,wp),q.fillStyle=tt,q.fillRect(0,0,640,1340),q.fillStyle="#000",$n(q,230,26,180,46,23),q.fill(),fs(q,92,150,.16,Gn),wt(q,800,38,ns),q.fillText("FYP CORP",150,152),wt(q,800,50,Gn),q.fillText("Registro de negocios",40,270,560),[["Negocio",qe],["Rubro",ft.nombre],["WhatsApp","9\u2022\u2022 \u2022\u2022\u2022 \u2022\u2022\u2022"]].forEach(([pt,Ut],Yt)=>{let Ln=330+Yt*165,F=Hs(ie*3-Yt,0,1);wt(q,700,28,"#CDBE93"),q.fillText(pt,44,Ln+14),$n(q,40,Ln+40,560,92,26),q.fillStyle="rgba(250,246,236,.08)",q.fill(),q.lineWidth=F>0&&F<1?5:3,q.strokeStyle=F>0?ua:"rgba(212,175,55,.4)",q.stroke(),wt(q,700,38,ns),q.fillText(Ut.slice(0,Math.round(Ut.length*F)),70,Ln+88,500)}),$n(q,40,860,560,112,56),q.fillStyle=Ze>.5?"#FFF1C4":Hi(q,640,970),q.fill(),wt(q,800,38,"#1A1A1A","center"),q.fillText("REGISTRAR",320,918),oe>0){q.globalAlpha=Hs(oe*1.6,0,1);let pt=1030+(1-oe)*70;q.fillStyle=ns,$n(q,40,pt,560,210,36),q.fill(),q.fillStyle="#25A35A",q.beginPath(),q.arc(110,pt+72,36,0,7),q.fill(),q.strokeStyle="#fff",q.lineWidth=8,q.lineCap=q.lineJoin="round",q.beginPath(),q.moveTo(94,pt+73),q.lineTo(106,pt+85),q.lineTo(128,pt+59),q.stroke(),wt(q,800,36,"#1A1A1A"),q.fillText("Asesor de FYP CORP",166,pt+74,410),wt(q,500,34,"#3c3420"),q.fillText("\xA1Hola! Te ayudo a empezar",70,pt+152,500),q.globalAlpha=1}Pe.needsUpdate=!0}let ge=f(),Ce=h("#E8BF48",1,.24,{emissive:"#6b4a0c",emissiveIntensity:.35}),De=new Ht,Ne=Dh.map(ie=>{let Ze=new Rs(Sp(ie),ie.d?300:160,.07,8,!1),oe=new et(Ze,Ce);return oe.userData.n=Ze.index.count,De.add(oe),oe}),ot=bp("FYP CORP");ot.computeBoundingBox();let _e=ot.boundingBox.max.x,lt=new et(ot,Ce);ge.add(De,lt);let Ge={negocio:0,sabor:0},Ve=()=>e.nombre?e.nombre():"";function rt(){let ie=n[Ge.negocio];u('[data-l="d1"]').textContent=Ve()||ie.titulo,u('[data-l="d2"]').textContent=ie.corta,at.clear(),at.add(Ri(Yl[ie.adorno==="mas"?"cajas":ie.adorno](d))),at.scale.setScalar(1.35),N(Ge.sabor),I[Ge.sabor]&&(be.map=I[Ge.sabor])}_({fondo:1},.1,1.4),_({a:1},.1,1.5,"expo.out"),_({luz:1},1.7,.5,"none"),_({abre:1},2.1,1.4,"power3.inOut"),b("a1",.7,5),b("a2",2.4,5.05),_({aZ:1},4.7,.65,"power2.in"),P(5.32,1),_({b:1},5.25,1.3,"expo.out"),b("b1",5.6,9.75),b("b2",6.9,9.8),_({orig:1},8.1,.6,"power3.out"),_({bs:1},9.6,.5,"power3.in"),_({c:1},10,1.3,"expo.out"),b("c1",10.15,12.7),b("c2",10.7,12.65),_({cs:1},12.65,.75,"power3.inOut"),P(13.32,1),_({d:1},13.25,1.1,"expo.out"),_({cor:1},13.75,.75,"power3.out"),b("d1",13.3,17.3),b("d2",14,17.35),_({ds:1},17.2,.5,"power3.in"),_({e:1},17.5,1.1,"expo.out"),b("e1",17.65,20.5),b("e2",18.2,20.45),_({es:1},20.15,.75,"power3.inOut"),P(20.86,1),_({f:1},20.88,1.1,"expo.out"),_({avance:1},20.8,4.3,"power1.inOut"),b("f1",20.95,25),b("f2",22.7,25.05),_({fs:1},24.9,.45,"power3.in"),_({g:1},25.15,1,"expo.out"),b("g1",25.3,28.8),[25.7,27.2,28].forEach((ie,Ze)=>R.to(o.rec,{[Ze]:1,duration:.6,ease:"power3.out"},ie)),_({gs:1},28.75,.45,"power3.in"),_({h:1},29,1,"expo.out"),b("h1",29.15,32.5),b("h2",30.6,32.55),_({llena:1},29.5,1.3,"none"),_({toca:1},30.95,.1,"none"),_({toca:0},31.15,.2,"none"),_({chat:1},31.2,.5,"power3.out"),_({hs:1},32.45,.45,"power3.in"),_({i:1},32.8,1.2,"expo.out"),_({trazo:1},32.8,1,"power2.inOut"),_({letras:1},33,.8,"expo.out"),b("i1",33.2),b("i2",34.5),R.to({},{duration:.01},w1);let{P:At,U:Zt,X:on}=S,ps=new H,Zn=()=>At?{x:0,y:y(.555),w:on*2*.9,h:Zt*2*.55}:{x:on*.47,y:y(.49),w:on*.94,h:Zt*2*.7},Ci=()=>At?{x:0,y:y(.58),w:on*2*.94,h:Zt*2*.56}:{x:0,y:y(.58),w:on*2*.9,h:Zt*2*.5};function _i(ie){({P:At,U:Zt,X:on}=S);let{vivo:Ze,mx:oe}=S,ft=n[Ge.negocio],qe=l.encima(),Xe=Zn(),tt=Ci(),pt=ie<5.35,Ut=ie>13.2&&ie<17.75;if(X.visible=pt||Ut,X.visible){let Ae=Math.min(Xe.w/4.75,Xe.h/(Ut?4.35:3.5)),J=pt?o.a:o.d,ce=pt?o.aZ:0;X.scale.setScalar(Ae*(pt?Bn(.8,1,J)+ce*.5:Bn(1.12,1,J)));let se=(Ut?4.1:3.2)*X.scale.x;X.position.set(Bn(Xe.x,0,ce)-(Ut?o.ds*(on*2+2):0),Xe.y-se/2-ce*.6*Ae,0),X.rotation.set(.05,(pt?Bn(-.45,-.2,J):Bn(.35,.2,J))*(1-ce)+oe*.16+Math.sin(Ze*.6)*.03,0);let Be=o.luz<.999&&o.luz>0?Math.sin(o.luz*40)>-.2?1:.25:1,je=pt?o.luz*Be:1;te.color.setScalar(.04+je*.96),xe.material.opacity=je*.5,Oe.material.color.setScalar(.18+je*.82),ae.scale.y=pt?Bn(1,.07,o.abre):.07,it(pt?"TU NEGOCIO":(Ve()||ft.titulo).toUpperCase()),at.visible=Ut&&o.cor>.001,at.position.y=ee+.07+(1-o.cor)*.5,at.rotation.y=Math.sin(Ze*1.1)*.35}let Yt=Math.min(Xe.w,Zt*2*M(.48,.36)*So),Ln=Hs(Zt*2*.36*So,0,Xe.w);ut(Mt,ie,Xe.x,y(M(.42,.44)),Yt),ut(Tt,ie,M(on*.47,0),y(M(.36,.41)),M(Yt*.82,Ln)),ut(we,ie,M(-on*.45,0),y(M(.45,.37)),Yt);let[F,ne]=Z;if(F.g.visible=o.b>.001&&o.bs<.999,ne.g.visible=o.e>.001&&o.es<.999,F.g.visible){let Ae=Mt.g.visible,J=Math.min(Xe.w/M(5.4,4.9),Xe.h/3.4)*(Ae?.74:1);F.g.position.set(Xe.x,(Ae?y(M(.7,.665)):Xe.y)-1.35*J,Ae?.4:0),F.g.scale.setScalar(J),F.g.rotation.y=oe*.2,F.l.forEach((ce,se)=>{let Be=Hs(o.b*1.45-se*.15,0,1),je=se-1.5;ce.o.position.set(je*1.18+(1-Be)*1.2-o.bs*12,[.1,.42,.42,.1][se]*Be-(1-Be)*1.2+Math.sin(Ze*1.4+se)*.03,[0,.7,.7,0][se]),ce.lata.material.opacity=Be,ce.o.rotation.set(0,(1-Be)*.6-je*.1,-je*.035),ce.base.visible=!1,ce.luz.material.opacity=.4*Be})}if(Q.visible=o.orig>.01&&o.bs<.999,Q.visible){let Ae=Math.min(.62,Xe.w/Q.userData.w*.72);Q.scale.setScalar(Ae*Bn(.5,1,o.orig)),Q.position.set(Xe.x-o.bs*12,Mt.g.visible?y(M(.86,.785)):Xe.y-Xe.h*M(.4,.37),2),Q.material.opacity=Hs(o.orig*1.5,0,1)}if(ne.g.visible){let Ae=tt.w/4,J=Math.min(Ae/1.42,tt.h/3.5,1.35),ce=Math.min(Ae,1.75*J);ne.g.position.set(0,tt.y-1.45*J,0),ne.g.scale.setScalar(J),ne.l.forEach((se,Be)=>{let je=E(o.e*1.5-Be*.14),st=Ge.sabor===Be&&ie>kh.sabor.t,gt=o.es,Kt=(Be-1.5)*ce/J;se.enc=Bn(se.enc||0,qe==="s"+Be?1:0,.18),se.base.visible=!0,se.lata.material.opacity=je,se.o.position.set(Bn(Kt,st?0:Kt,gt),-(1-je)*1.5-(st?0:gt*7)+(st?Math.sin(gt*Math.PI)*.7:0),st?gt*5:se.enc*.5),se.lata.position.y=1.38+Math.sin(Ze*2+Be*1.2)*.06*je+se.enc*.16,se.lata.rotation.set(0,st?0:(1-je)*.6,Math.sin(Ze*1.5+Be)*.025),se.luz.material.opacity=je*(.34+se.enc*.35+Math.max(0,Math.sin(Ze*2.4-Be*.9))*.2),G.hidden||(se.o.updateWorldMatrix(!0,!1),T(G.children[Be],ps.set(0,1.35,0).applyMatrix4(se.o.matrixWorld),ce*.96,3.1*J))})}let v=At?3:6,A=n.length/v,O=tt.w/v,D=tt.h/A,z=Math.min(O/(de+.22),D/(Ue+.26),1.35),me=At?O:Math.min(O,(de+.3)*z),Te=Math.min(D,(Ue+.3)*z);if(xt.forEach((Ae,J)=>{let ce=E(o.c*1.6-J*.1),se=o.cs,Be=ie>kh.negocio.t&&Ge.negocio===J,je=Ae.userData;if(Ae.visible=o.c>.001&&se<.999,!Ae.visible)return;je.enc=Bn(je.enc,qe==="n"+J?1:0,.18);let st=(J%v-(v-1)/2)*me,gt=tt.y+((A-1)/2-Math.floor(J/v))*Te,Kt=Math.max(0,Math.sin(Ze*2.2-J*.8))*.04;Be?(Ae.position.set(Bn(st,0,se),Bn(gt,y(.5),se),se*4),Ae.rotation.set(0,0,0),Ae.scale.setScalar(z*(1+se*.35))):(Ae.position.set(st+se*Math.sign(st||.5)*7,gt-(1-ce)*(Zt*2+2)*(1-ce)+Math.sin(Ze*1.2+J*1.6)*.03,je.enc*.7-se*2),Ae.rotation.set(Math.sin(Ze*.9+J)*.04-je.enc*.1,(1-ce)*.5-st/on*.16+Math.sin(Ze*.8+J*2)*.06,0),Ae.scale.setScalar(z*(1+Kt+je.enc*.07))),je.ico.rotation.y=Math.sin(Ze*1.1+J)*.4+je.enc*.5,je.ico.position.z=.42+je.enc*.2,L.hidden||T(L.children[J],ps.set(Ae.position.x,gt,0),de*z,Ue*z)}),Qe.visible=o.f>.001&&o.fs<.999,Qe.visible){let Ae=M(1.35,Math.min(1.15,on*2/4.9)),J=o.avance*26,ce=1-f3(o.avance,.8,1);Qe.scale.setScalar(Ae),Qe.position.set(0,y(Tt.g.visible?M(.84,.8):M(.8,.72)),0),Qe.rotation.set(.13,M(-.24,-.3)+oe*.12,0),w(Ze,J,o.f,o.fs,M(2,0),ce)}j.visible=o.g>.001&&o.gs<.999;let Ee=M(-on*.45,0),Ie=y(At?.42:.5);if(j.visible){let Ae=Math.min(M(on*.95,on*1.75)/4.2,1.25),J=we.g.visible,ce=Ae*(J?M(.62,.5):1);j.scale.setScalar(ce*Bn(.9,1,o.g)),j.position.set(Ee+(J?Yt*.26:0)-o.gs*12,J?y(M(.72,.545))-(1-o.g)*.6:Ie,J?.5:0),j.rotation.set(0,(1-o.g)*-.4+.12+oe*.25,-.03),Le.material.color.set(Sn[Ge.sabor].c),Le.material.opacity=.55}if(ve.forEach((Ae,J)=>{let ce=o.rec[J];if(Ae.visible=ce>.001&&o.gs<.999,!Ae.visible)return;let se=we.g.visible,Be=Math.min(M(.78,se?.58:.62),M(on*.92,on*1.62)/ve[0].userData.w),je=M(y(.4+J*.155),y(se?.64+J*.08:.61+J*.105));Ae.scale.setScalar(Be*Bn(.94,1,ce)),Ae.position.set(M(on*.46,0)+[-.12,.12,-.05][J]+o.gs*10,je+Math.sin(Ze*1.5+J*1.4)*.04-(1-ce)*.5,1.2),Ae.rotation.y=M(-.14,0),Ae.material.opacity=Hs(ce*1.5,0,1)}),Fe.visible=o.h>.001&&o.hs<.999,Fe.visible&&(Fe.scale.setScalar(Math.min(Xe.h/4.8,1.3)*M(1.08,1.2)),Fe.position.set(Xe.x,Bn(Xe.y-3,Xe.y,o.h)+Math.sin(Ze*1.3)*.05+o.hs*11,0),Fe.rotation.set(Bn(-.2,-.03,o.h),Bn(-.5,M(-.24,.1),o.h)+oe*.25+Math.sin(Ze*.7)*.04,0),re(o.llena,o.toca,o.chat)),ge.visible=o.i>.001,ge.visible){let Ae=M(.52,.62),J=M(1.25,.95),ce=Math.min(1,on*2*.86/(_e*J));if(ge.scale.setScalar(ce*Bn(1.12,1,o.i)),ge.position.set(0,y(M(.36,.4)),0),ge.rotation.set(0,(1-o.i)*-.4+oe*.3+Math.sin(Ze*.7)*.06,0),De.scale.setScalar(Ae),lt.scale.setScalar(J),At)De.position.set(0,.95,0),lt.position.set(-_e*J/2,-1.2-(1-o.letras)*1.6,0);else{let se=4.5*Ae+.5+_e*J;De.position.set(-se/2+2.25*Ae,0,0),lt.position.set(-se/2+4.5*Ae+.5,-(1-o.letras)*1.6,0)}Ne.forEach((se,Be)=>se.geometry.setDrawRange(0,Math.floor(se.userData.n*Hs(o.trazo*1.5-Be*.1,0,1)/48)*48))}}let Vn=ie=>ie.getWorldPosition(new H),oi=await zh(s,e,l,{duracion:w1,voz:"red-voz",frases:p3,guion:g3.map(([ie,Ze])=>[ie,Ze===null?()=>m3+Ge.negocio:Ze]),eleccion:Ge,vestir:rt,dibujar:_i,subtitulo:ie=>{let Ze=_3.find(([oe,ft])=>ie>=oe&&ie<ft);return Ze&&(Ze[2]||n[Ge.negocio].frase)},preguntas:{negocio:{...kh.negocio,g:L,auto:ie=>(ie>>1)%n.length,brota:ie=>({x:Vn(xt[ie]).x,y:Vn(xt[ie]).y,colores:[ua,Gn,ct[ie]]})},sabor:{...kh.sabor,g:G,auto:ie=>(ie>>1)%4,brota:ie=>{let{x:Ze,y:oe}=Vn(Z[1].l[ie].o);return{x:Ze,y:oe+1,colores:Sn[ie].p}}}}});return oi}var{lerp:ai,clamp:bo,smoothstep:R1}=ds,C1=50,I1=[6.05,17.75,37.55],P1=[[.1,2.37],[2.77,2.88],[5.95,.85],[7.1,1.49],[8.89,.59],[9.79,4.03],[14.12,1.65],[16.06,3.18],[19.55,1.13],[20.97,2.18],[23.45,.9],[24.65,2.61],[27.56,.64],[28.5,1.46],[30.25,.76],[31.31,3.35],[34.96,1.28],[36.54,2.36],[39.2,1.22],[40.72,2.35],[43.37,.64],[44.32,2.36],[46.98,1.12],[48.4,2.79]],y3=[[[0,"Hola, quiero hacer un pedido"],[.68,"\xBFC\xF3mo hago?"]],[[0,"\xA1Es muy f\xE1cil! Son solo 3 pasos"]],[[0,"\xBFCu\xE1l es el primero?"]],[[0,"Elige tu sabor favorito"]],[[0,"\xA1Este!"]],[[0,"\xBFCu\xE1ntas quieres?"],[.3,"Por unidad, por caja o en pack distribuidor"]],[[0,"Listo, ya est\xE1 en mi carrito"]],[[0,"Ahora escr\xEDbenos por WhatsApp"],[.52,"y dinos a d\xF3nde lo enviamos"]],[[0,"\xBFY si estoy cerca?"]],[[0,"La entrega es local, hasta tu puerta"]],[[0,"\xBFY a provincias?"]],[[0,"Te lo enviamos por agencia"],[.55,"con tu clave de recojo"]],[[0,"\xBFC\xF3mo pago?"]],[[0,"Elige c\xF3mo quieres pagar"]],[[0,"\xA1Perfecto!"]],[[0,"Pagas, nos env\xEDas la captura"],[.56,"y confirmamos tu pedido"]],[[0,"\xBFPuedo pagar al recibir?"]],[[0,"Claro, pagas cuando lo recibes en tu puerta"]],[[0,"\xBFMe dan comprobante?"]],[[0,"S\xED, boleta o factura electr\xF3nica"]],[[0,"\xA1Genial!"]],[[0,"Preparamos tu pedido y sale en camino"]],[[0,"\xA1Ya lleg\xF3 mi pedido!"]],[[0,"Ahora te toca a ti"],[.4,"Haz tu pedido por WhatsApp"]]],ha={sabor:{abre:7.2,t:9},cantidad:{abre:11.3,t:14.4},destino:{abre:20.4,t:21.5},pago:{abre:27.2,t:28.6}},da=[{n:"Por unidad",d:"Las latas que quieras",chat:"unas latas"},{n:"Por caja",d:"24 latas",chat:"1 caja"},{n:"Pack distribuidor",d:"4 cajas para tu negocio",chat:"1 pack distribuidor"}],fa=[{n:"El Tambo",d:"Hasta tu puerta",chat:"Estoy en El Tambo",r:"Entrega local, hasta tu puerta"},{n:"Huancayo",d:"Hasta tu puerta",chat:"Estoy en Huancayo",r:"Entrega local, hasta tu puerta"},{n:"Provincia",d:"Por agencia",chat:"Estoy en provincia",r:"Va por Shalom o Marvisur, con tu clave de recojo"}],$l=[{n:"Yape",d:"Al instante"},{n:"Plin",d:"Al instante"},{n:"Transferencia",d:"BCP o Interbank"},{n:"Contra entrega",d:"Solo en El Tambo"}],Eo=3,Ap=0,Hh=2;async function L1(s,e={}){let t=e.base||"assets/",n=F=>Mo(`${t}img/${F}`),[i,r,a]=await Promise.all([Promise.all(Sn.map(F=>n(`lata-${F.id}.webp`))),Promise.all(Sn.map(F=>n(`caja-${F.id}.png`))),Promise.all([n("logo-yape.webp"),n("logo-plin.webp")]),Uh()]),o=An(Ft("a1","Tu pedido"),Ft("a2","en 3 pasos","cine-oro"))+An(Ft("b0","Paso 1","cine-fina"),Ft("b1","Elige tu sabor","cine-oro"))+An(Ft("c0","Paso 1","cine-fina"),Ft("c1","\xBFCu\xE1ntas quieres?","cine-oro"))+An(Ft("d1","En tu carrito","cine-oro"))+An(Ft("e0","Paso 2","cine-fina"),Ft("e1","\xBFC\xF3mo pagas?","cine-oro"))+An(Ft("f1","","cine-oro"))+An(Ft("g1","Boleta o factura","cine-oro"),Ft("g2","Llega con tu pedido","cine-fina"))+An(Ft("h0","Paso 3","cine-fina"),Ft("h1","Lo preparamos","cine-oro"))+An(Ft("i1","Sale en camino"),Ft("i2","","cine-oro"))+An(Ft("j1","","cine-oro"))+An(Ft("k1","Haz tu pedido","cine-oro"),Ft("k2","Te respondemos por WhatsApp","cine-fina")),l={fondo:0,destello:0,a:0,as:0,nums:0,b:0,bs:0,c:0,cs:0,d:0,cae:0,ds:0,chat:0,m:[0,0,0,0],op:0,mapa:0,chs:0,e:0,es:0,pil:[0,0,0],fs:0,g:0,papel:0,gs:0,h:0,mete:0,tapa:0,hs:0,i:0,km:0,is:0,j:0,llega:0,abre:0,js:0,k:0},c=Oh(s,e,{textos:o,clase:"red-compra",S:l}),{escena:u,$:d,M:h,met:p,plano:m,brillo:x,texDe:f,grupoEn:g,grupo:S,V:y,en:M,alza:E,poner:T,a:_,texto:b,flash:P,tl:R,explotar:C}=c,U=i.map(F=>F&&f(F)),I=r.map(F=>F&&f(F)),L={sabor:0,cantidad:1,destino:0,pago:0},G=S("Elige tu sabor",Sn.map(F=>F.n),F=>Ln.responder("sabor",F,!0)),X=S("\xBFCu\xE1ntas quieres?",da.map(F=>`${F.n}: ${F.d}`),F=>Ln.responder("cantidad",F,!0)),k=S("\xBFA d\xF3nde lo enviamos?",fa.map(F=>`${F.n}: ${F.d}`),F=>Ln.responder("destino",F,!0)),ee=S("\xBFC\xF3mo pagas?",$l.map(F=>`${F.n}: ${F.d}`),F=>Ln.responder("pago",F,!0));c.sobre(G,"s"),c.sobre(X,"c"),c.sobre(k,"d"),c.sobre(ee,"p");let K=(F,ne,v,A,O=.15)=>{let D=document.createElement("canvas");D.width=v,D.height=Math.round(v*ne/F);let z=D.getContext("2d"),me=new $i(D);me.colorSpace=un,me.anisotropy=8;let Te=new et(zs(F,ne,O),m(me));return Te.pinta=(...Ee)=>{z.clearRect(0,0,D.width,D.height),A(z,D.width,D.height,...Ee),me.needsUpdate=!0},Te.tex=me,Te},te=(F,ne,v,A)=>{let O=g(),D=K(F,ne,v,A,.17);D.position.z=.09;let z=new et(or(F+.07,ne+.07,.19,.06,.02),h.oro);return O.add(z,D),O.pinta=D.pinta,O.frente=D,O.enc=0,O},Me=(F,ne,v,A,O,D,z,me)=>{F.fillStyle=ns,F.fillRect(0,0,ne,v);let Te=(O+D)/2,Ee=(z+me)/2,Ie=F.createRadialGradient(Te,Ee,8,Te,Ee,(D-O)*.75);Ie.addColorStop(0,"#fff"),Ie.addColorStop(.4,A),Ie.addColorStop(1,A),F.fillStyle=Ie,$n(F,O,z,D-O,me-z,38),F.fill()},ae=(F,ne,v)=>{let A=[""];return ne.split(" ").forEach(O=>{let D=A[A.length-1],z=D?D+" "+O:O;F.measureText(z).width>v&&D?A.push(O):A[A.length-1]=z}),A},ke=(F,ne,v,A,O,D)=>{F.fillStyle=O,F.beginPath(),F.arc(ne,v,A,0,7),F.fill(),F.strokeStyle=D,F.lineWidth=A*.28,F.lineCap=F.lineJoin="round",F.beginPath(),F.moveTo(ne-A*.42,v+A*.04),F.lineTo(ne-A*.1,v+A*.36),F.lineTo(ne+A*.46,v-A*.32),F.stroke()},V=g(),he=(F,ne)=>{let v=i[F]?ne*i[F].width/i[F].height:ne*.38,A=new et(new rn(v,ne),m(U[F],{alphaTest:.02,side:yi}));return A.renderOrder=3,A},Se=[0,1,2,3].map(F=>{let ne=new Ht,v=x(Sn[F].c);return v.scale.set(2.6,3.6,1),v.position.z=-.3,v.material.opacity=.42,ne.add(v,he(F,2.5)),V.add(ne),ne}),He=["Elige","Escr\xEDbenos","Recibe"].map((F,ne)=>{let v=K(1.32,1.5,420,(A,O,D)=>{A.fillStyle=ns,A.fillRect(0,0,O,D),A.fillStyle=Hi(A,O,D),A.beginPath(),A.arc(O/2,D*.38,112,0,7),A.fill(),wt(A,800,140,"#1A1A1A","center"),A.fillText(ne+1,O/2,D*.39),wt(A,800,66,"#1A1A1A","center"),A.fillText(F,O/2,D*.82,O-34)});return v.pinta(),u.add(v),v.visible=!1,v}),pe=Sn.map((F,ne)=>{let v=g(),A=x(F.c),O=new et(new hi(.62,.66,.12,48),h.oro),D=he(ne,2),z=K(1.9,.36,620,(me,Te,Ee)=>{wt(me,700,66,ns,"center"),me.fillText(F.n,Te/2,Ee/2,Te-10)},.05);return z.pinta(),z.position.set(0,-.3,.4),A.scale.set(2.6,3.2,1),A.position.set(0,1,-.3),v.add(A,O,D,z),{g:v,l:A,m:D,b:O,n:z,enc:0}}),Oe=4,St=1.5,it=da.map((F,ne)=>te(Oe,St,880,(v,A,O)=>{let D=Sn[L.sabor],z=r[L.sabor],me=i[L.sabor];Me(v,A,O,D.c,22,380,22,O-22),ne===0&&me&&[-1,0,1].forEach(Ee=>{v.save(),v.translate(201+Ee*82,O/2+Math.abs(Ee)*8),v.rotate(Ee*.1),ar(v,me,-60,-128,120,256),v.restore()}),ne===1&&z&&ar(v,z,34,30,334,O-60),ne===2&&z&&[[96,176],[212,176],[96,92],[212,92]].forEach(([Ee,Ie])=>ar(v,z,Ee-60,Ie-20,206,150)),wt(v,800,ne===2?54:64,"#1A1A1A");let Te=ae(v,F.n,440);Te.forEach((Ee,Ie)=>v.fillText(Ee,414,O*.42+(Ie-(Te.length-1)/2)*58)),wt(v,600,37,"#5a4a22"),v.fillText(F.d,414,O*(Te.length>1?.78:.68),446)})),at=()=>{let F=new Ht,ne=[-1,0,1].map(A=>{let O=he(0,1.35);return O.position.set(A*.5,.7,A===0?.1:0),O.rotation.z=-A*.07,F.add(O),O}),v=[[0,0,0],[-.42,0,.06],[.42,0,.12],[-.42,.5,.18],[.42,.5,.24]].map(([A,O,D],z)=>{let me=z?1.05:1.9,Te=new et(new rn(me,me*.404),m(I[0],{alphaTest:.02}));return Te.position.set(A,me*.202+O,D),Te.renderOrder=3,F.add(Te),Te});return F.viste=()=>{let{sabor:A,cantidad:O}=L;ne.forEach(D=>{D.visible=O===0,D.material.map=U[A]}),v.forEach((D,z)=>{D.visible=O===1?z===0:O===2&&z>0,D.material.map=I[A]})},F},xe=g(),Z=at(),Y=Ri([...Yl.carrito({...h,crema:h.goma}).filter((F,ne,v)=>ne!==v.length-6&&ne!==v.length-5),...[-.13,.13].flatMap(F=>[[h.oro,ks([[-.21,.28,F],[-.16,.17,F],[.3,.17,F]],.018)],...[-.14,.24].map(ne=>[h.oro,ks([[ne,.18,F],[ne,.09,F]],.014)])])]),Q=x();Y.scale.setScalar(4.1),Q.scale.set(6,5,1),Q.position.set(0,1.5,-1),Q.material.opacity=.4,Z.scale.setScalar(1.12),xe.add(Q,Z,Y);let ve=K(2.9,.66,760,(F,ne,v)=>{$n(F,3,3,ne-6,v-6,v/2-3),F.fillStyle=Hi(F,ne,v),F.fill(),ke(F,88,v/2,40,"#1A1A1A",Gn),wt(F,800,58,"#1A1A1A"),F.fillText(da[L.cantidad].n,156,v/2+3,ne-190)},.33);u.add(ve),ve.visible=!1;let de=g(),Ue=K(4.8,1.5,1e3,(F,ne,v)=>{F.fillStyle="#0F5C50",F.fillRect(0,0,ne,v),F.fillStyle="#0A0A0A",$n(F,70,150,118,118,28),F.fill(),F.strokeStyle=ua,F.lineWidth=4,F.stroke(),fs(F,129,209,.2,Gn),wt(F,800,56,"#fff"),F.fillText("FYP CORP",216,188),wt(F,500,38,"#BFE3DA"),F.fillText("en l\xEDnea",216,242)},.001);Ue.pinta(),Ue.position.z=.5;let We=new et(new rn(6,12),new En({color:"#17140d",toneMapped:!1,transparent:!0}));We.position.z=-.6,de.add(We,Ue);let Je=F=>{let ne=K(3.7,1.7,860,(v,A,O,D)=>{wt(v,600,50,"#1A1A1A");let z=ae(v,D,A-90),me=Math.max(...z.map(Ie=>v.measureText(Ie).width))+76,Te=z.length*62+44,Ee=F?A-me-4:4;ne.alto=Te/A*3.7,$n(v,Ee,4,me,Te,34),v.fillStyle=F?"#DCF5C8":ns,v.fill(),v.fillStyle="#1A1A1A",z.forEach((Ie,Ae)=>v.fillText(Ie,Ee+38,58+Ae*62))},.001);return de.add(ne),ne},ct=[Je(!0),Je(!1),Je(!0),Je(!1)],xt=new Ht;[0,1,2].forEach(F=>{let ne=new et(new vi(.085,16,12),h.oro);ne.position.x=F*.28,xt.add(ne)}),de.add(xt);let W=4.1,Lt=2.5,Mt=[[.14,.7],[.3,.3],[.52,.82],[.66,.24],[.86,.42]],Tt=new ws(Mt.map(([F,ne])=>new H((F-.5)*W,(.5-ne)*Lt,.16))),we=te(W,Lt,900,(F,ne,v)=>{F.fillStyle="#F3EAD2",F.fillRect(0,0,ne,v),F.strokeStyle="#fff",F.lineWidth=20,[[0,.2,1,.12],[0,.62,1,.5],[0,.95,1,.86],[.22,0,.16,1],[.46,0,.42,1],[.74,0,.78,1]].forEach(([Te,Ee,Ie,Ae])=>{F.beginPath(),F.moveTo(Te*ne,Ee*v),F.lineTo(Ie*ne,Ae*v),F.stroke()}),F.strokeStyle="#B48A28",F.lineWidth=13,F.lineCap="round",F.setLineDash([2,26]),F.beginPath(),Tt.getPoints(80).forEach((Te,Ee)=>F[Ee?"lineTo":"moveTo"]((Te.x/W+.5)*ne,(.5-Te.y/Lt)*v)),F.stroke(),F.setLineDash([]);let[A,O]=[.14*ne,.7*v],[D,z]=[.86*ne,.42*v];F.fillStyle="#0A0A0A",$n(F,A-62,O-58,124,116,28),F.fill(),fs(F,A,O,.22,Gn),F.fillStyle="#1A1A1A",F.beginPath(),F.arc(D,z-72,58,0,7),F.fill(),F.beginPath(),F.moveTo(D-48,z-42),F.lineTo(D+48,z-42),F.lineTo(D,z+14),F.fill(),F.fillStyle=Gn,F.beginPath(),F.arc(D,z-72,24,0,7),F.fill();let me=L.destino===Hh?"Tu agencia":"Tu casa";wt(F,800,44,"#1A1A1A","center"),F.fillText("FYP CORP",A+26,O+98),F.fillText(me,D-14,z+62)}),Wt=new et(new vi(.13,24,16),h.oro);we.add(Wt);let ut=fa.map((F,ne)=>{let v=te(3.7,.8,860,(A,O,D)=>{A.fillStyle=Hi(A,O,D),A.fillRect(0,0,O,D),A.fillStyle="#1A1A1A",A.beginPath(),A.arc(92,D*.43,38,0,7),A.fill(),A.beginPath(),A.moveTo(60,D*.56),A.lineTo(124,D*.56),A.lineTo(92,D*.84),A.fill(),A.fillStyle=Gn,A.beginPath(),A.arc(92,D*.43,15,0,7),A.fill(),wt(A,800,60,"#1A1A1A"),A.fillText(F.n,166,D/2+3),wt(A,700,38,"#3b2d08","right"),A.fillText(F.d,O-40,D/2+4)});return v.pinta(),v}),Qe=1.94,N=2.05,w=(F,ne,v)=>{F.fillStyle="#1A1A1A",F.beginPath(),F.moveTo(ne-100,v-30),F.lineTo(ne,v-92),F.lineTo(ne+100,v-30),F.fill(),[-72,-24,24,72].forEach(A=>F.fillRect(ne+A-11,v-16,22,78)),F.fillRect(ne-100,v+72,200,20)},j=(F,ne,v)=>{F.fillStyle="#1A1A1A",$n(F,ne-118,v-66,236,132,20),F.fill(),F.strokeStyle=Gn,F.lineWidth=7,$n(F,ne-100,v-48,200,96,10),F.stroke(),F.beginPath(),F.arc(ne,v,28,0,7),F.stroke()},be=["#D9B8E6","#A9E3EC","#F0D58A","#BFE0A8"],fe=$l.map((F,ne)=>te(Qe,N,560,(A,O,D,z)=>{Me(A,O,D,z?"#cfc8b6":be[ne],24,O-24,24,D*.66);let me=a[ne];z?(wt(A,800,54,"#4a4231","center"),A.fillText("Solo en",O/2,D*.3),A.fillText("El Tambo",O/2,D*.41)):me?(A.save(),$n(A,O/2-98,D*.35-98,196,196,44),A.clip(),A.drawImage(me,O/2-98,D*.35-98,196,196),A.restore()):(ne===2?w:j)(A,O/2,D*.35),wt(A,800,62,"#1A1A1A","center"),A.fillText(F.n,O/2,D*.765,O-40),wt(A,600,38,"#5a4a22","center"),A.fillText(z?"No disponible":F.d,O/2,D*.89,O-40),z&&(A.fillStyle="rgba(10,10,10,.42)",A.fillRect(0,0,O,D))})),Le=[0,1,2].map(F=>{let ne=K(4,.74,960,(v,A,O,D)=>{$n(v,3,3,A-6,O-6,O/2-3),v.fillStyle=Hi(v,A,O),v.fill(),F===2?ke(v,92,O/2,48,"#1A1A1A",Gn):(v.fillStyle="#1A1A1A",v.beginPath(),v.arc(92,O/2,48,0,7),v.fill(),wt(v,800,58,Gn,"center"),v.fillText(F+1,92,O/2+3)),wt(v,800,58,"#1A1A1A"),v.fillText(D,170,O/2+3,A-215)},.37);return u.add(ne),ne.visible=!1,ne}),Fe=()=>[["Sabor",Sn[L.sabor].n],["Cantidad",da[L.cantidad].n],["Destino",fa[L.destino].n],["Pago",$l[L.pago].n]],le=F=>(ne,v,A)=>{ne.fillStyle=ns,ne.fillRect(0,0,v,A),fs(ne,130,128,.27,"#9C7A23"),wt(ne,800,66,"#1A1A1A"),ne.fillText("FYP CORP",214,106),wt(ne,600,40,"#6d5a26"),ne.fillText(F,214,166,v-260),Fe().forEach(([O,D],z)=>{let me=292+z*128;ne.strokeStyle="rgba(156,122,35,.45)",ne.lineWidth=3,ne.setLineDash([12,10]),ne.beginPath(),ne.moveTo(56,me-62),ne.lineTo(v-56,me-62),ne.stroke(),ne.setLineDash([]),wt(ne,600,42,"#6d5a26"),ne.fillText(O,60,me),wt(ne,800,50,"#1A1A1A","right"),ne.fillText(D,v-60,me,v-330)})},q=g(),Pe=K(3.3,3.3,800,le("Boleta o factura electr\xF3nica"),.02),Ke=Ri([[h.oro,_t(4,.5,.7,0,0,.1,.16)],[h.oscuro,_t(3.5,.08,.5,0,.24,.12,.03)]]),B=Pe.geometry.attributes.position.array.slice();q.add(Pe,Ke);let re=te(3.7,3.4,850,le("As\xED queda tu pedido")),ge=he(0,2.1),Ce=x();u.add(ge,Ce),ge.renderOrder=6,ge.material.depthTest=!1;let De=p("#C2925A",.05,.75),Ne=g(),ot=at(),_e=2.5,lt=1.5,Ge=1.7;Ne.add(Ri([[De,_t(_e,lt,.06,0,lt/2,Ge/2,.02)],[De,_t(_e,lt,.06,0,lt/2,-Ge/2,.02)],[De,_t(.06,lt,Ge,-_e/2,lt/2,0,.02)],[De,_t(.06,lt,Ge,_e/2,lt/2,0,.02)],[De,_t(_e,.06,Ge,0,.03,0,.02)]]),ot);let Ve=[1,-1].map(F=>{let ne=new Ht;return ne.position.set(0,lt,F*Ge/2),ne.add(new et(_t(_e,.05,Ge/2,0,0,-F*Ge/4,.02),De)),Ne.add(ne),ne}),rt=new et(_t(_e+.03,.03,.26,0,lt+.04,0,.01),h.oro);Ne.add(rt);let At=K(1.5,1,480,(F,ne,v)=>{F.fillStyle="#0d0a05",F.fillRect(0,0,ne,v),fs(F,ne/2,118,.36,Gn),wt(F,800,66,Gn,"center"),F.fillText("FYP CORP",ne/2,262)},.08);At.pinta(),At.position.set(0,lt/2,Ge/2+.045),Ne.add(At);let{viaje:Zt,rotularCamion:on,avanzarViaje:ps}=Bh(c,i),Zn=g();Zn.add(Ri([[h.oscuro,_t(4.1,3.6,.4,0,1.8,-.3,.05)],[h.oro,_t(4.4,.14,.8,0,3.66,-.2,.04)],[h.oro,_t(1.62,2.52,.12,-.85,1.26,-.06,.04)],[h.oro,_t(1.5,1.34,.1,1,1.75,-.07,.04)],[h.oro,_t(4.8,.12,2.2,0,-.06,.5,.03)]]));let Ci=new et(new rn(1.34,1.18),new En({color:"#FFDf9a",toneMapped:!1}));Ci.position.set(1,1.75,0),Zn.add(Ci,new et(_t(.05,1.18,.04,1,1.75,.02,.01),h.oro),new et(_t(1.34,.05,.04,1,1.75,.02,.01),h.oro));let _i=new et(new rn(1.42,2.34),Ci.material);_i.position.set(-.85,1.2,.01);let Vn=Ri([[h.crema,_t(1.42,2.34,.08,.71,1.17,.04,.03)],[h.oro,_t(.09,.34,.12,1.24,1.17,.1,.03)]]);Vn.position.set(-1.56,.03,.02),Zn.add(_i,Vn);let oi=K(2.7,.6,760,(F,ne,v,A)=>{F.fillStyle="#0d0a05",F.fillRect(0,0,ne,v),wt(F,800,84,Hi(F,ne,v),"center"),F.fillText(A,ne/2,v/2+4,ne-50)},.08);oi.position.set(0,3.1,.02),Zn.add(oi);let ie=x();ie.scale.set(7,6,1),ie.position.set(0,1.8,-.9),ie.material.opacity=.45,Zn.add(ie);function Ze(F){let{sabor:ne,cantidad:v,destino:A}=L;A!==Ap&&L.pago===Eo&&(L.pago=0);let O=L.pago,D=O===Eo,z=A===Hh;F!=="destino"&&F!=="pago"&&it.forEach(me=>me.pinta()),fe.forEach((me,Te)=>me.pinta(Te===Eo&&A!==Ap)),ee.children[Eo].disabled=A!==Ap,Z.viste(),ot.viste(),ve.pinta(),on(ne),Pe.pinta(),re.pinta(),ge.material.map=U[ne],Ce.material.color.set(Sn[ne].c),ct[0].pinta(`Hola FYP CORP, quiero ${da[v].chat} de ${Sn[ne].n}`),ct[1].pinta("\xA1Hola! \xBFA d\xF3nde lo enviamos?"),ct[2].pinta(fa[A].chat),ct[3].pinta(fa[A].r),(D?["Recibes tu pedido","Pagas en tu puerta","Efectivo, Yape o Plin"]:["Pagas","Env\xEDas la captura","Confirmamos tu pedido"]).forEach((me,Te)=>Le[Te].pinta(me)),we.pinta(),oi.pinta(z?"TU AGENCIA":"TU CASA"),d('[data-l="f1"]').textContent=D?"Pagas al recibir":"Pago seguro",d('[data-l="i2"]').textContent=z?"hacia tu agencia":"hasta tu puerta",d('[data-l="j1"]').textContent=z?"Listo para recoger":"\xA1Pedido entregado!"}let oe=(F,ne,v,A=.6,O="back.out(1.5)")=>R.to(F,{[ne]:1,duration:A,ease:O},v);_({fondo:1},.1,1.2),_({a:1},.1,1.5,"expo.out"),b("a1",.4,5.75),b("a2",1,5.8),_({nums:1},3.1,1.5,"none"),_({as:1},5.6,.55,"power3.in"),P(6.1,.7),_({b:1},6.05,1.2,"expo.out"),b("b0",6.2,9.4),b("b1",6.35,9.45),_({bs:1},9.1,.8,"power3.inOut"),P(9.95,.6),_({c:1},9.9,1.2,"expo.out"),b("c0",10.05,14.7),b("c1",10.2,14.75),_({cs:1},14.5,.8,"power3.inOut"),_({d:1},15,.9,"expo.out"),_({cae:1},15.5,.75,"bounce.out"),b("d1",15.3,17.4),_({ds:1},17.2,.55,"power3.in"),P(17.78,.5),_({chat:1},17.75,.7,"expo.out"),oe(l.m,0,18.3,.45),oe(l.m,1,19.9,.45),_({op:1},20.15,.8,"expo.out"),_({op:2},21.55,.35,"power3.in"),oe(l.m,2,21.8,.45),oe(l.m,3,23.15,.45),_({mapa:1},23.5,.7,"back.out(1.3)"),_({chs:1},25.6,.45,"power3.in"),P(26,.5),_({e:1},25.95,1.1,"expo.out"),b("e0",26.05,28.85),b("e1",26.2,28.9),_({es:1},28.65,.8,"power3.inOut"),b("f1",29.3,33.1),[29.8,30.9,32].forEach((F,ne)=>oe(l.pil,ne,F)),_({fs:1},33.05,.45,"power3.in"),_({g:1},33.4,.9,"expo.out"),b("g1",33.6,37.2),b("g2",35.1,37.15),_({papel:1},34.1,1.7,"steps(14)"),_({gs:1},37.05,.45,"power3.in"),P(37.52,.5),_({h:1},37.5,.8,"expo.out"),b("h0",37.6,39.7),b("h1",37.75,39.75),_({mete:1},37.95,.7,"power2.in"),_({tapa:1},38.7,.55,"power2.inOut"),_({hs:1},39.6,.45,"power3.in"),_({i:1},39.95,1,"expo.out"),_({km:1},39.95,2.5,"none"),b("i1",40,42),b("i2",40.6,42.05),_({is:1},41.95,.45,"power3.in"),P(42.35,.7),_({j:1},42.3,.9,"expo.out"),_({llega:1},42.55,.7,"bounce.out"),_({abre:1},43,.9,"power2.inOut"),b("j1",42.6,45),_({js:1},44.85,.5,"power3.in"),_({k:1},45.2,1.1,"expo.out"),b("k1",45.4),b("k2",46.9),R.to({},{duration:.01},C1);let ft=new H,qe=F=>F.getWorldPosition(new H),Xe=!1;function tt(F){let{X:ne,vivo:v,mx:A}=y,O=c.encima(),D=ne/2.3;V.visible=l.a>.001&&l.as<.999,V.visible&&(V.position.set(0,M(.45),0),V.scale.setScalar(D*ai(.6,1,l.a)*(1+l.as*1.2)),Se.forEach((J,ce)=>{let se=v*.55+(1-l.a)*5+ce*Math.PI/2,Be=Math.cos(se);J.position.set(Math.sin(se)*1.25,Math.sin(v*1.3+ce)*.06,Be*1.3),J.children[1].material.color.setScalar(.55+.45*R1(Be,-1,.6)),J.children[1].renderOrder=3+Math.round(Be*2),J.rotation.z=Math.sin(v+ce)*.04})),He.forEach((J,ce)=>{let se=E(l.nums*2.2-ce*.6);J.visible=se>.001&&l.as<.999,J.visible&&(J.scale.setScalar(D*ai(.3,1,se)),J.position.set((ce-1)*1.42*D,M(.76)-(1-se)*2+Math.sin(v*1.6+ce)*.03-l.as*5,0),J.rotation.y=(1-se)*2.4+Math.sin(v+ce)*.08,J.material.opacity=bo(se*2,0,1))}),pe.forEach((J,ce)=>{let se=E(l.b*1.5-ce*.14),Be=l.bs,je=F>ha.sabor.t&&L.sabor===ce,st=(ce%2?.53:-.53)*ne,gt=M(ce<2?.5:.82);J.g.visible=l.b>.001&&Be<.999,J.g.visible&&(J.enc=ai(J.enc,O==="s"+ce?1:0,.18),J.g.scale.setScalar(D*(je?1+Be*.35:1)),J.g.position.set(je?ai(st,0,Be):st*(1+Be*2),je?ai(gt,M(.62),Be):gt-(1-se)*7-Be*2,je?Be*2.5:J.enc*.4),J.m.position.y=1.1+Math.sin(v*2+ce*1.2)*.05+J.enc*.12,J.m.rotation.set(0,je?Be*Math.PI*2:(1-se)*2,Math.sin(v*1.5+ce)*.025),J.l.material.opacity=se*(.32+J.enc*.35+Math.max(0,Math.sin(v*2.4-ce*.9))*.2),J.n.material.opacity=bo(se*2-1,0,1)*(1-Be),G.hidden||T(G.children[ce],ft.set(st,gt+.75*D,0),2*D,2.75*D))});let z=(J,ce,se,Be,je,st,gt,Kt,nt,Rn,Bt,Gi,Cn=1)=>{let Gs=E(gt*1.5-ce*.14);if(J.visible=gt>.001&&st<.999,!J.visible)return;J.enc=ai(J.enc,O===se+ce?1:0,.18);let li=Math.max(0,Math.sin(v*2.2-ce*.9))*.025;Kt?(J.position.set(ai(Be,0,st),ai(je,M(.5),st),st*2+Math.sin(st*Math.PI)),J.rotation.set(0,nt*st*Math.PI*2,0),J.scale.setScalar(D*Cn*(1+st*.2))):(J.position.set(Be+(1-Gs)*(ce%2?6:-6)+st*(ce%2?7:-7),je+Math.sin(v*1.2+ce*1.6)*.025,J.enc*.5-st),J.rotation.set(0,(1-Gs)*1.6+Math.sin(v*.8+ce*2)*.05+A*.1,0),J.scale.setScalar(D*Cn*(1+li+J.enc*.04))),Gi.hidden||T(Gi.children[ce],ft.set(Be,je,0),Rn*D,Bt*D)};if(it.forEach((J,ce)=>z(J,ce,"c",0,M(.36+ce*.205),l.cs,l.c,F>ha.cantidad.t&&L.cantidad===ce,1,Oe,St,X)),xe.visible=l.d>.001&&l.ds<.999,xe.visible){xe.position.set((1-l.d)*-7+l.ds*8,M(.76),0),xe.scale.setScalar(D),xe.rotation.y=.28+Math.sin(v*.9)*.05+A*.2;let J=L.cantidad;Z.visible=l.cae>.001,Z.position.set(.2,1.35+(1-l.cae)*4.5,0),Z.scale.setScalar(J===1?1.15:1.25)}if(ve.visible=l.cae>.5&&l.ds<.999,ve.visible){let J=E((l.cae-.5)*2);ve.scale.setScalar(D*ai(.5,1,J)),ve.position.set(l.ds*8,M(.31),1),ve.material.opacity=J}de.visible=l.chat>.001&&l.chs<.999;let me=0;if(de.visible){let J=1-l.chat,ce=l.chs*9;de.position.set(0,-ce,0),Ue.scale.setScalar(D),Ue.position.set(0,y.U-.75*D+J*2,.5),We.material.opacity=l.chat*.85;let se=y.U-1.75*D;ct.forEach((je,st)=>{let gt=l.m[st],Kt=(je.alto+.2)*D;je.visible=gt>.001,je.scale.setScalar(D*ai(.7,1,gt)),je.position.set((st%2?-1:1)*(ne-1.98*D)+(st%2?-1:1)*(1-gt)*1.2,se-.85*D,.2+st*.01),je.material.opacity=bo(gt*1.6,0,1),se-=Kt}),me=se;let Be=F>19&&F<19.9||F>22.6&&F<23.15;if(xt.visible=Be,Be){let je=y.U-1.75*D-ct.slice(0,F<20?1:3).reduce((st,gt)=>st+(gt.alto+.2)*D,0);xt.position.set(-ne+.5*D,je-.3,.3),xt.children.forEach((st,gt)=>{st.position.y=Math.max(0,Math.sin(v*9-gt*.9))*.14})}}if(we.visible=l.mapa>.001&&l.chs<.999,we.visible){let J=l.mapa,ce=M(.875),se=me-.1-ce,Be=Math.min(D,se/Lt);we.scale.setScalar(Be*ai(.6,1,J)),we.position.set(0,Math.max(M(.7),ce+Lt*Be/2)-(1-J)*4-l.chs*9,.4),we.rotation.set(0,(1-J)*.9+A*.15,0),Wt.position.copy(Tt.getPoint(R1(F,23.9,25.5)))}let Te=bo(l.op,0,1),Ee=bo(l.op-1,0,1);if(ut.forEach((J,ce)=>{z(J,ce,"d",0,M(.53+ce*.125),Ee,Te,!1,0,3.7,.8,k)}),fe.forEach((J,ce)=>{let se=F>ha.pago.t&&L.pago===ce,Be=(ce%2?.5:-.5)*2.16*D,je=M(ce<2?.41:.71);z(J,ce,"p",Be,je,l.es,l.e,se,1,Qe,N,ee),se&&l.fs<.999&&(J.visible=!0,J.position.set(ai(Be,0,l.es)+l.fs*8,ai(je,M(.39),l.es),Math.sin(l.es*Math.PI)*3),J.rotation.y=l.es*Math.PI*2+(l.es>.99?Math.sin(v*1.2)*.12:0),J.scale.setScalar(D*ai(1,1.12,l.es)))}),Le.forEach((J,ce)=>{let se=l.pil[ce];J.visible=se>.001&&l.fs<.999,J.visible&&(J.scale.setScalar(D*ai(.4,1,se)),J.position.set(-l.fs*8,M(.605+ce*.1)-(1-se)*1.4,1),J.material.opacity=bo(se*1.5,0,1))}),q.visible=l.g>.001&&l.gs<.999,q.visible){let J=Math.max(l.papel,.001),ce=Pe.geometry.attributes.position;for(let se=0;se<ce.count;se++)ce.setXYZ(se,B[se*3],(B[se*3+1]+1.65)*J,0);ce.needsUpdate=!0,Pe.tex.repeat.y=J,Pe.tex.offset.y=1-J,Pe.position.set(0,.22,.12),Pe.visible=l.papel>.01,q.position.set(l.gs*-8,M(.8)-(1-l.g)*5+(l.papel>0&&l.papel<1?Math.sin(v*60)*.012:0),0),q.scale.setScalar(D*1.12),q.rotation.set(-.04,Math.sin(v*.8)*.06+A*.15,0)}let Ie=l.h>.001&&l.hs<.999,Ae=l.j>.001&&l.js<.999;if(Ne.visible=Ie||Ae&&l.llega>.001,Ne.visible){let J=Ie?l.tapa:1;Ve.forEach((ce,se)=>{ce.rotation.x=(se?1:-1)*-(1-J)*2.1}),rt.visible=J>.98,ot.visible=Ie&&J<.9,ot.position.set(0,.15+(1-l.mete)*3.4,0),ot.scale.setScalar(L.cantidad===1?.95:.85),Ie?(Ne.scale.setScalar(D*1.25),Ne.position.set(l.hs*8,M(.78)-(1-l.h)*5,0),Ne.rotation.set(.32,-.35+Math.sin(v*.9)*.06+A*.2+J*.2,0)):(Ne.scale.setScalar(D*.62),Ne.position.set((.95+l.js*-9)*D,M(.8)+(1-l.llega)*4,1.6),Ne.rotation.set(.12,-.3,0))}if(Zt.visible=l.i>.001&&l.is<.999,Zt.visible&&(Zt.scale.setScalar(D*.94),Zt.position.set(0,M(.72),0),Zt.rotation.set(.13,-.3+A*.12,0),ps(v,l.km*17,l.i,l.is,0,1)),Zn.visible=Ae,Ae&&(Vn.rotation.y=-l.abre*1.25,Zn.scale.setScalar(D*.98*ai(1.4,1,l.j)),Zn.position.set(-l.js*9,M(.8),0),Zn.rotation.set(.05,.22+(1-l.j)*.5+Math.sin(v*.7)*.03+A*.15,0)),F>42.95&&F<44&&!Xe?(Xe=!0,C(.6,M(.68),2.2,Sn[L.sabor].p,26,1.1)):(F<42||F>45)&&(Xe=!1),re.visible=ge.visible=Ce.visible=l.k>.001,re.visible){let J=l.k;re.scale.setScalar(D*.98),re.position.set(0,M(.5)-(1-J)*8,0),re.rotation.set(0,(1-J)*-1.4+Math.sin(v*.8)*.05+A*.2,0),ge.scale.setScalar(D*.62),ge.position.set(1.42*D,M(.5)+1.4*D-(1-J)*8+Math.sin(v*1.7)*.05,1),ge.rotation.z=-.14+Math.sin(v*1.3)*.04,Ce.position.set(0,M(.485),-1),Ce.scale.set(7,7,1),Ce.material.opacity=J*.5}}let pt=[[.5,0],[3,1],[6.3,2],[7.25,3],[9.1,4],[10.2,5],[15.6,6],[18.1,7],[21.75,()=>L.destino===Hh?10:8],[23.1,()=>L.destino===Hh?11:9],[26.1,12],[26.95,13],[28.85,()=>L.pago===Eo?16:14],[30.2,()=>L.pago===Eo?17:15],[33.75,18],[35.1,19],[37.65,20],[38.55,21],[42.6,22],[45.4,23]].sort((F,ne)=>F[0]-ne[0]),Ut=F=>{let ne=pt.findLastIndex(([z])=>F>=z);if(ne<0)return"";let v=pt[ne][1],A=typeof v=="function"?v():v,O=P1[A][1],D=F-pt[ne][0];return D>O+.25?"":y3[A].findLast(([z])=>D>=z*O)[1]},Yt=(F,ne)=>v=>{let{x:A,y:O}=qe(F[v]);return{x:A,y:O,colores:ne||[ua,Gn,ns]}},Ln=await zh(s,e,c,{duracion:C1,voz:"comprar-voz",frases:P1,guion:pt,eleccion:L,vestir:Ze,dibujar:tt,subtitulo:Ut,preguntas:{sabor:{...ha.sabor,g:G,auto:F=>(F>>2)%4,brota:F=>{let{x:ne,y:v}=qe(pe[F].g);return{x:ne,y:v+1,colores:Sn[F].p}}},cantidad:{...ha.cantidad,g:X,auto:F=>((F>>2)+1)%3,brota:Yt(it)},destino:{...ha.destino,g:k,auto:F=>(F>>2)%3,brota:Yt(ut)},pago:{...ha.pago,g:ee,auto:F=>(F>>2)%3,brota:Yt(fe)}}});return Ln}return G1(M3);})();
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
