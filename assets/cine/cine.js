var FypCine=(()=>{var Ph=Object.defineProperty;var Yg=Object.getOwnPropertyDescriptor;var $g=Object.getOwnPropertyNames;var Zg=Object.prototype.hasOwnProperty;var Jg=(s,e)=>{for(var t in e)Ph(s,t,{get:e[t],enumerable:!0})},Kg=(s,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of $g(e))!Zg.call(s,i)&&i!==t&&Ph(s,i,{get:()=>e[i],enumerable:!(n=Yg(e,i))||n.enumerable});return s};var Qg=s=>Kg(Ph({},"__esModule",{value:!0}),s);var Mb={};Jg(Mb,{CANTIDADES:()=>ra,DESTINOS:()=>aa,DURACION:()=>po,PAGOS:()=>Ol,PASOS_COMPRA:()=>Xg,SABORES:()=>bn,montar:()=>Og,montarCompra:()=>qg,montarRed:()=>Hg});var tm=0,md=1,nm=2;var al=1,im=2,Ya=3,_r=0,li=1,xi=2,kr=0,$a=1,Ji=2,gd=3,_d=4,sm=5;var Hr=100,rm=101,am=102,om=103,lm=104,cm=200,um=201,hm=202,dm=203,xd=204,vd=205,fm=206,pm=207,mm=208,gm=209,_m=210,xm=211,vm=212,ym=213,Mm=214,Sc=0,bc=1,Ec=2,Ra=3,Tc=4,Ac=5,wc=6,Rc=7,yd=0,Sm=1,bm=2,Ps=0,Md=1,Sd=2,bd=3,Gr=4,Ed=5,Td=6,Ad=7;var wd=300,Ks=301,xr=302,ol=303,ll=304,Cc=1e3,vs=1001,Pc=1002,xn=1003,ru=1004;var Rd=1005;var ai=1006,Em=1007;var Vr=1008;var vi=1009,Cd=1010,Pd=1011,Za=1012,au=1013,us=1014,ci=1015,hs=1016,ou=1017,lu=1018,Wr=1020,Id=35902,Ld=35899,Dd=1021,Nd=1022,ds=1023,Ms=1026,Is=1027,cu=1028,uu=1029,vr=1030,hu=1031;var du=1033,cl=33776,ul=33777,hl=33778,dl=33779,fu=35840,pu=35841,mu=35842,gu=35843,_u=36196,xu=37492,vu=37496,yu=37488,Mu=37489,fl=37490,Su=37491,bu=37808,Eu=37809,Tu=37810,Au=37811,wu=37812,Ru=37813,Cu=37814,Pu=37815,Iu=37816,Lu=37817,Du=37818,Nu=37819,Uu=37820,Fu=37821,Ou=36492,Bu=36494,zu=36495,ku=36283,Hu=36284,pl=36285,Gu=36286;var Uo=2300,Ic=2301,yc=2302,sd=2303,rd=2400,ad=2401,od=2402;var Tm=3200;var Vu=0,Am=1,Qs="",ln="srgb",Fo="srgb-linear",Oo="linear",Yt="srgb";var Mc=7680;var wm=519,Rm=512,Cm=513,Pm=514,Ud=515,Im=516,Lm=517,Fd=518,Od=519,Bd=35044;var zd="300 es",qi=2e3,Ca=2001;function jg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var e1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(e1.Float16Array=Float16Array);function t1(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Bo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Dm(){let s=Bo("canvas");return s.style.display="block",s}var dp={},Pa=null;function zo(...s){let e="THREE."+s.shift();Pa?Pa("log",e,...s):console.log(e,...s)}function Nm(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function mt(...s){s=Nm(s);let e="THREE."+s.shift();if(Pa)Pa("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function _t(...s){s=Nm(s);let e="THREE."+s.shift();if(Pa)Pa("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function ys(...s){let e=s.join(" ");e in dp||(dp[e]=!0,mt(...s))}function Um(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Fm={[Sc]:Sc,[Ec]:wc,[Tc]:Tc,[Ra]:Ac,[bc]:bc,[wc]:Ec,[Rc]:Rc,[Ac]:Ra},Ss=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fp=1234567,Io=Math.PI/180,Ia=180/Math.PI;function js(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zn[s&255]+Zn[s>>8&255]+Zn[s>>16&255]+Zn[s>>24&255]+"-"+Zn[e&255]+Zn[e>>8&255]+"-"+Zn[e>>16&15|64]+Zn[e>>24&255]+"-"+Zn[t&63|128]+Zn[t>>8&255]+"-"+Zn[t>>16&255]+Zn[t>>24&255]+Zn[n&255]+Zn[n>>8&255]+Zn[n>>16&255]+Zn[n>>24&255]).toLowerCase()}function At(s,e,t){return Math.max(e,Math.min(t,s))}function kd(s,e){return(s%e+e)%e}function n1(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function i1(s,e,t){return s!==e?(t-s)/(e-s):0}function Lo(s,e,t){return(1-t)*s+t*e}function s1(s,e,t,n){return Lo(s,e,1-Math.exp(-t*n))}function r1(s,e=1){return e-Math.abs(kd(s,e*2)-e)}function a1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function o1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function l1(s,e){return s+Math.floor(Math.random()*(e-s+1))}function c1(s,e){return s+Math.random()*(e-s)}function u1(s){return s*(.5-Math.random())}function h1(s){s!==void 0&&(fp=s);let e=fp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function d1(s){return s*Io}function f1(s){return s*Ia}function p1(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function m1(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function ml(s){return Math.pow(2,Math.floor(Math.log2(s)))}function g1(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*u,l*d,l*h,o*c);break;case"YZY":s.set(l*h,o*u,l*d,o*c);break;case"ZXZ":s.set(l*d,l*h,o*u,o*c);break;case"XZX":s.set(o*u,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*u,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*u,o*c);break;default:mt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Wu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hd(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Wu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Gd(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Wu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var fs={DEG2RAD:Io,RAD2DEG:Ia,generateUUID:js,clamp:At,euclideanModulo:kd,mapLinear:n1,inverseLerp:i1,lerp:Lo,damp:s1,pingpong:r1,smoothstep:a1,smootherstep:o1,randInt:l1,randFloat:c1,randFloatSpread:u1,seededRandom:h1,degToRad:d1,radToDeg:f1,isPowerOfTwo:p1,ceilPowerOfTwo:m1,floorPowerOfTwo:ml,setQuaternionFromProperEuler:g1,normalize:Gd,denormalize:Hd},$d=class $d{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$d.prototype.isVector2=!0;var Se=$d,bs=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=r[a+0],f=r[a+1],p=r[a+2],g=r[a+3];if(d!==g||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*g;m<0&&(h=-h,f=-f,p=-p,g=-g,m=-m);let x=1-o;if(m<.9995){let M=Math.acos(m),E=Math.sin(M);x=Math.sin(x*M)/E,o=Math.sin(o*M)/E,l=l*x+h*o,c=c*x+f*o,u=u*x+p*o,d=d*x+g*o}else{l=l*x+h*o,c=c*x+f*o,u=u*x+p*o,d=d*x+g*o;let M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[a],h=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-o*f,e[t+2]=c*p+u*f+o*h-l*d,e[t+3]=u*p-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),d=o(r/2),h=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:mt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zd=class Zd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=i+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ih.copy(this).projectOnVector(e),this.sub(Ih)}reflect(e){return this.sub(Ih.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zd.prototype.isVector3=!0;var z=Zd,Ih=new z,pp=new bs,Jd=class Jd{constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],g=i[0],m=i[3],x=i[6],M=i[1],E=i[4],y=i[7],A=i[2],w=i[5],_=i[8];return r[0]=a*g+o*M+l*A,r[3]=a*m+o*E+l*w,r[6]=a*x+o*y+l*_,r[1]=c*g+u*M+d*A,r[4]=c*m+u*E+d*w,r[7]=c*x+u*y+d*_,r[2]=h*g+f*M+p*A,r[5]=h*m+f*E+p*w,r[8]=h*x+f*y+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,p=t*d+n*h+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=d*g,e[1]=(i*c-u*n)*g,e[2]=(o*n-i*a)*g,e[3]=h*g,e[4]=(u*t-i*l)*g,e[5]=(i*r-o*t)*g,e[6]=f*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ys("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lh.makeScale(e,t)),this}rotate(e){return ys("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lh.makeRotation(-e)),this}translate(e,t){return ys("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Jd.prototype.isMatrix3=!0;var St=Jd,Lh=new St,mp=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gp=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _1(){let s={enabled:!0,workingColorSpace:Fo,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Yt&&(i.r=Ys(i.r),i.g=Ys(i.g),i.b=Ys(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Yt&&(i.r=wa(i.r),i.g=wa(i.g),i.b=wa(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qs?Oo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Fo]:{primaries:e,whitePoint:n,transfer:Oo,toXYZ:mp,fromXYZ:gp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:n,transfer:Yt,toXYZ:mp,fromXYZ:gp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),s}var Ut=_1();function Ys(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function wa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ca,Lc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ca===void 0&&(ca=Bo("canvas")),ca.width=e.width,ca.height=e.height;let i=ca.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ca}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Bo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ys(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ys(t[n]/255)*255):t[n]=Ys(t[n]);return{data:t,width:e.width,height:e.height}}else return mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},x1=0,La=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=js(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Dh(i[a].image)):r.push(Dh(i[a]))}else r=Dh(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Dh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Lc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(mt("Texture: Unable to serialize Texture."),{})}var v1=0,Nh=new z,Fn=class s extends Ss{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=vs,i=vs,r=ai,a=Vr,o=ds,l=vi,c=s.DEFAULT_ANISOTROPY,u=Qs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=js(),this.name="",this.source=new La(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nh).x}get height(){return this.source.getSize(Nh).y}get depth(){return this.source.getSize(Nh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){mt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){mt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cc:e.x=e.x-Math.floor(e.x);break;case vs:e.x=e.x<0?0:1;break;case Pc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cc:e.y=e.y-Math.floor(e.y);break;case vs:e.y=e.y<0?0:1;break;case Pc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=wd;Fn.DEFAULT_ANISOTROPY=1;var Kd=class Kd{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=At(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],g=l[2],m=l[6],x=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,y=(f+1)/2,A=(x+1)/2,w=(u+h)/4,_=(d+g)/4,S=(p+m)/4;return E>y&&E>A?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=w/n,r=_/n):y>A?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=w/i,r=S/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=_/r,i=S/r),this.set(n,i,r,t),this}let M=Math.sqrt((m-p)*(m-p)+(d-g)*(d-g)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(d-g)/M,this.z=(h-u)/M,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Kd.prototype.isVector4=!0;var Zt=Kd,Dc=class extends Ss{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Fn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new La(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class extends Dc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ko=class extends Fn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nc=class extends Fn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var su=class su{constructor(e,t,n,i,r,a,o,l,c,u,d,h,f,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,u,d,h,f,p,g,m)}set(e,t,n,i,r,a,o,l,c,u,d,h,f,p,g,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=u,x[10]=d,x[14]=h,x[3]=f,x[7]=p,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new su().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ua.setFromMatrixColumn(e,0).length(),r=1/ua.setFromMatrixColumn(e,1).length(),a=1/ua.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,p=o*u,g=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-g*c,t[9]=-o*l,t[2]=g-h*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,g=c*d;t[0]=h+g*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=g+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,g=c*d;t[0]=h-g*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=g-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,p=o*u,g=o*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+g,t[1]=l*d,t[5]=g*c+h,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,p=o*l,g=o*c;t[0]=l*u,t[4]=g-h*d,t[8]=p*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-g*d}else if(e.order==="XZY"){let h=a*l,f=a*c,p=o*l,g=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+g,t[5]=a*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*u,t[10]=g*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(y1,e,M1)}lookAt(e,t,n){let i=this.elements;return Ci.subVectors(e,t),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),rr.crossVectors(n,Ci),rr.lengthSq()===0&&(Math.abs(n.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),rr.crossVectors(n,Ci)),rr.normalize(),zl.crossVectors(Ci,rr),i[0]=rr.x,i[4]=zl.x,i[8]=Ci.x,i[1]=rr.y,i[5]=zl.y,i[9]=Ci.y,i[2]=rr.z,i[6]=zl.z,i[10]=Ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],g=n[6],m=n[10],x=n[14],M=n[3],E=n[7],y=n[11],A=n[15],w=i[0],_=i[4],S=i[8],P=i[12],C=i[1],k=i[5],V=i[9],U=i[13],F=i[2],q=i[6],$=i[10],W=i[14],j=i[3],K=i[7],ie=i[11],ge=i[15];return r[0]=a*w+o*C+l*F+c*j,r[4]=a*_+o*k+l*q+c*K,r[8]=a*S+o*V+l*$+c*ie,r[12]=a*P+o*U+l*W+c*ge,r[1]=u*w+d*C+h*F+f*j,r[5]=u*_+d*k+h*q+f*K,r[9]=u*S+d*V+h*$+f*ie,r[13]=u*P+d*U+h*W+f*ge,r[2]=p*w+g*C+m*F+x*j,r[6]=p*_+g*k+m*q+x*K,r[10]=p*S+g*V+m*$+x*ie,r[14]=p*P+g*U+m*W+x*ge,r[3]=M*w+E*C+y*F+A*j,r[7]=M*_+E*k+y*q+A*K,r[11]=M*S+E*V+y*$+A*ie,r[15]=M*P+E*U+y*W+A*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],g=e[7],m=e[11],x=e[15],M=l*f-c*h,E=o*f-c*d,y=o*h-l*d,A=a*f-c*u,w=a*h-l*u,_=a*d-o*u;return t*(g*M-m*E+x*y)-n*(p*M-m*A+x*w)+i*(p*E-g*A+x*_)-r*(p*y-g*w+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],g=e[13],m=e[14],x=e[15],M=t*o-n*a,E=t*l-i*a,y=t*c-r*a,A=n*l-i*o,w=n*c-r*o,_=i*c-r*l,S=u*g-d*p,P=u*m-h*p,C=u*x-f*p,k=d*m-h*g,V=d*x-f*g,U=h*x-f*m,F=M*U-E*V+y*k+A*C-w*P+_*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/F;return e[0]=(o*U-l*V+c*k)*q,e[1]=(i*V-n*U-r*k)*q,e[2]=(g*_-m*w+x*A)*q,e[3]=(h*w-d*_-f*A)*q,e[4]=(l*C-a*U-c*P)*q,e[5]=(t*U-i*C+r*P)*q,e[6]=(m*y-p*_-x*E)*q,e[7]=(u*_-h*y+f*E)*q,e[8]=(a*V-o*C+c*S)*q,e[9]=(n*C-t*V-r*S)*q,e[10]=(p*w-g*y+x*M)*q,e[11]=(d*y-u*w-f*M)*q,e[12]=(o*P-a*k-l*S)*q,e[13]=(t*k-n*P+i*S)*q,e[14]=(g*E-p*A-m*M)*q,e[15]=(u*A-d*E+h*M)*q,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,p=r*d,g=a*u,m=a*d,x=o*d,M=l*c,E=l*u,y=l*d,A=n.x,w=n.y,_=n.z;return i[0]=(1-(g+x))*A,i[1]=(f+y)*A,i[2]=(p-E)*A,i[3]=0,i[4]=(f-y)*w,i[5]=(1-(h+x))*w,i[6]=(m+M)*w,i[7]=0,i[8]=(p+E)*_,i[9]=(m-M)*_,i[10]=(1-(h+g))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ua.set(i[0],i[1],i[2]).length(),o=ua.set(i[4],i[5],i[6]).length(),l=ua.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ss.copy(this);let c=1/a,u=1/o,d=1/l;return ss.elements[0]*=c,ss.elements[1]*=c,ss.elements[2]*=c,ss.elements[4]*=u,ss.elements[5]*=u,ss.elements[6]*=u,ss.elements[8]*=d,ss.elements[9]*=d,ss.elements[10]*=d,t.setFromRotationMatrix(ss),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=qi,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i),p,g;if(l)p=r/(a-r),g=a*r/(a-r);else if(o===qi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ca)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=qi,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-i),h=-(t+e)/(t-e),f=-(n+i)/(n-i),p,g;if(l)p=1/(a-r),g=a/(a-r);else if(o===qi)p=-2/(a-r),g=-(a+r)/(a-r);else if(o===Ca)p=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};su.prototype.isMatrix4=!0;var Gt=su,ua=new z,ss=new Gt,y1=new z(0,0,0),M1=new z(1,1,1),rr=new z,zl=new z,Ci=new z,_p=new Gt,xp=new bs,$s=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-At(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(At(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-At(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(At(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _p.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_p,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xp.setFromEuler(this),this.setFromQuaternion(xp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$s.DEFAULT_ORDER="XYZ";var Ho=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},S1=0,vp=new z,ha=new bs,Gs=new Gt,kl=new z,yo=new z,b1=new z,E1=new bs,yp=new z(1,0,0),Mp=new z(0,1,0),Sp=new z(0,0,1),bp={type:"added"},T1={type:"removed"},da={type:"childadded",child:null},Uh={type:"childremoved",child:null},Fh=!0,Oh=!0,Dn=class s extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:S1++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new z,t=new $s,n=new bs,i=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Gt},normalMatrix:{value:new St}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=Fh,this.matrixWorldAutoUpdate=Oh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ha.setFromAxisAngle(e,t),this.quaternion.multiply(ha),this}rotateOnWorldAxis(e,t){return ha.setFromAxisAngle(e,t),this.quaternion.premultiply(ha),this}rotateX(e){return this.rotateOnAxis(yp,e)}rotateY(e){return this.rotateOnAxis(Mp,e)}rotateZ(e){return this.rotateOnAxis(Sp,e)}translateOnAxis(e,t){return vp.copy(e).applyQuaternion(this.quaternion),this.position.add(vp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yp,e)}translateY(e){return this.translateOnAxis(Mp,e)}translateZ(e){return this.translateOnAxis(Sp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?kl.copy(e):kl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gs.lookAt(yo,kl,this.up):Gs.lookAt(kl,yo,this.up),this.quaternion.setFromRotationMatrix(Gs),i&&(Gs.extractRotation(i.matrixWorld),ha.setFromRotationMatrix(Gs),this.quaternion.premultiply(ha.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bp),da.child=e,this.dispatchEvent(da),da.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(T1),Uh.child=e,this.dispatchEvent(Uh),Uh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bp),da.child=e,this.dispatchEvent(da),da.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,e,b1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,E1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ys('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ys('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ys('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ys('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oh=e}};Dn.DEFAULT_UP=new z(0,1,0);var Ot=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},A1={type:"move"},Da=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),x=this._getHandJoint(c,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(A1)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function Bh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ut.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ut.workingColorSpace){if(e=kd(e,1),t=At(t,0,1),n=At(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Bh(a,r,e+1/3),this.g=Bh(a,r,e),this.b=Bh(a,r,e-1/3)}return Ut.colorSpaceToWorking(this,i),this}setStyle(e,t=ln){function n(r){r!==void 0&&parseFloat(r)<1&&mt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:mt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let n=Om[e.toLowerCase()];return n!==void 0?this.setHex(n,t):mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}copyLinearToSRGB(e){return this.r=wa(e.r),this.g=wa(e.g),this.b=wa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return Ut.workingToColorSpace(Jn.copy(this),e),Math.round(At(Jn.r*255,0,255))*65536+Math.round(At(Jn.g*255,0,255))*256+Math.round(At(Jn.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.workingToColorSpace(Jn.copy(this),t);let n=Jn.r,i=Jn.g,r=Jn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ut.workingColorSpace){return Ut.workingToColorSpace(Jn.copy(this),t),e.r=Jn.r,e.g=Jn.g,e.b=Jn.b,e}getStyle(e=ln){Ut.workingToColorSpace(Jn.copy(this),e);let t=Jn.r,n=Jn.g,i=Jn.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(Cr),rs.s===0&&(rs.h=Cr.h),Cr.s===0&&(Cr.h=rs.h);let n=Lo(rs.h,Cr.h,t),i=Lo(rs.s,Cr.s,t),r=Lo(rs.l,Cr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new Et;Et.NAMES=Om;var cr=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $s,this.environmentIntensity=1,this.environmentRotation=new $s,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},as=new z,Vs=new z,zh=new z,Ws=new z,fa=new z,pa=new z,Ep=new z,kh=new z,Hh=new z,Gh=new z,Vh=new Zt,Wh=new Zt,Xh=new Zt,Na=class s{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),as.subVectors(e,t),i.cross(as);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){as.subVectors(i,t),Vs.subVectors(n,t),zh.subVectors(e,t);let a=as.dot(as),o=as.dot(Vs),l=as.dot(zh),c=Vs.dot(Vs),u=Vs.dot(zh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ws)===null?!1:Ws.x>=0&&Ws.y>=0&&Ws.x+Ws.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Ws)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ws.x),l.addScaledVector(a,Ws.y),l.addScaledVector(o,Ws.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Vh.setScalar(0),Wh.setScalar(0),Xh.setScalar(0),Vh.fromBufferAttribute(e,t),Wh.fromBufferAttribute(e,n),Xh.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Vh,r.x),a.addScaledVector(Wh,r.y),a.addScaledVector(Xh,r.z),a}static isFrontFacing(e,t,n,i){return as.subVectors(n,t),Vs.subVectors(e,t),as.cross(Vs).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return as.subVectors(this.c,this.b),Vs.subVectors(this.a,this.b),as.cross(Vs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;fa.subVectors(i,n),pa.subVectors(r,n),kh.subVectors(e,n);let l=fa.dot(kh),c=pa.dot(kh);if(l<=0&&c<=0)return t.copy(n);Hh.subVectors(e,i);let u=fa.dot(Hh),d=pa.dot(Hh);if(u>=0&&d<=u)return t.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(fa,a);Gh.subVectors(e,r);let f=fa.dot(Gh),p=pa.dot(Gh);if(p>=0&&f<=p)return t.copy(r);let g=f*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(pa,o);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return Ep.subVectors(r,i),o=(d-u)/(d-u+(f-p)),t.copy(i).addScaledVector(Ep,o);let x=1/(m+g+h);return a=g*x,o=h*x,t.copy(n).addScaledVector(fa,a).addScaledVector(pa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Es=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(os.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(os.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=os.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,os):os.fromBufferAttribute(r,a),os.applyMatrix4(e.matrixWorld),this.expandByPoint(os);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hl.copy(n.boundingBox)),Hl.applyMatrix4(e.matrixWorld),this.union(Hl)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,os),os.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Mo),Gl.subVectors(this.max,Mo),ma.subVectors(e.a,Mo),ga.subVectors(e.b,Mo),_a.subVectors(e.c,Mo),!qh(w1,ma,ga,_a,Gl)))return!1;ar.subVectors(ga,ma),or.subVectors(_a,ga),Pr.subVectors(ma,_a);let t=[0,-ar.z,ar.y,0,-or.z,or.y,0,-Pr.z,Pr.y,ar.z,0,-ar.x,or.z,0,-or.x,Pr.z,0,-Pr.x,-ar.y,ar.x,0,-or.y,or.x,0,-Pr.y,Pr.x,0];return qh(t,ma,ga,_a,Gl)?(Vl.crossVectors(ar,or),t=[Vl.x,Vl.y,Vl.z],qh(t,ma,ga,_a,Gl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,os).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(os).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xs=[new z,new z,new z,new z,new z,new z,new z,new z],os=new z,Hl=new Es,ma=new z,ga=new z,_a=new z,ar=new z,or=new z,Pr=new z,Mo=new z,Gl=new z,Vl=new z,Ir=new z,w1=[1,0,0,0,1,0,0,0,1];function qh(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ir.fromArray(s,r);let o=i.x*Math.abs(Ir.x)+i.y*Math.abs(Ir.y)+i.z*Math.abs(Ir.z),l=e.dot(Ir),c=t.dot(Ir),u=n.dot(Ir);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ln=new z,Wl=new Se,R1=0,Gn=class extends Ss{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:R1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bd,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=e!==void 0?Wu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wl.fromBufferAttribute(this,t),Wl.applyMatrix3(e),this.setXY(t,Wl.x,Wl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix3(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gd(e,this.array)}};var Ua=class extends Gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fa=class extends Gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends Gn{constructor(e,t,n){super(new Float32Array(e),t,n)}},C1=new Es,So=new z,Yh=new z,Ts=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):C1.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;So.subVectors(e,this.center);let t=So.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(So,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(So.copy(e.center).add(Yh)),this.expandByPoint(So.copy(e.center).sub(Yh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},P1=0,Xi=new Gt,$h=new Dn,xa=new z,Pi=new Es,bo=new Es,_s=new z,Xl=new z,ql=new z,Jt=class s extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jg(e)?Fa:Ua)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new St().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xi.makeRotationFromQuaternion(e),this.applyMatrix4(Xi),this}rotateX(e){return Xi.makeRotationX(e),this.applyMatrix4(Xi),this}rotateY(e){return Xi.makeRotationY(e),this.applyMatrix4(Xi),this}rotateZ(e){return Xi.makeRotationZ(e),this.applyMatrix4(Xi),this}translate(e,t,n){return Xi.makeTranslation(e,t,n),this.applyMatrix4(Xi),this}scale(e,t,n){return Xi.makeScale(e,t,n),this.applyMatrix4(Xi),this}lookAt(e){return $h.lookAt(e),$h.updateMatrix(),this.applyMatrix4($h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xa).negate(),this.translate(xa.x,xa.y,xa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Xl.addVectors(this.boundingBox.min,Pi.min),ql.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(Xl),this.boundingBox.expandByPoint(ql)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Pi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];bo.setFromBufferAttribute(o),this.morphTargetsRelative?(Xl.addVectors(Pi.min,bo.min),ql.addVectors(Pi.max,bo.max),Pi.expandByPoint(Xl),Pi.expandByPoint(ql)):(Pi.expandByPoint(bo.min),Pi.expandByPoint(bo.max))}Pi.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)_s.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(_s));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)_s.fromBufferAttribute(o,c),l&&(xa.fromBufferAttribute(e,c),_s.add(xa)),i=Math.max(i,n.distanceToSquared(_s))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new z,l[P]=new z;let u=new z,d=new z,h=new z,f=new Se,p=new Se,g=new Se,m=new z,x=new z;function M(P,C,k){c[P]=c[C]=c[k]=1,u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,C),h.fromBufferAttribute(n,k),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,C),g.fromBufferAttribute(r,k),d.sub(u),h.sub(u),p.sub(f),g.sub(f);let V=1/(p.x*g.y-g.x*p.y);isFinite(V)&&(m.copy(d).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(V),x.copy(h).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(V),o[P].add(m),o[C].add(m),o[k].add(m),l[P].add(x),l[C].add(x),l[k].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,C=E.length;P<C;++P){let k=E[P],V=k.start,U=k.count;for(let F=V,q=Math.min(e.count,V+U);F<q;F+=3)M(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new z,A=new z,w=new z,_=new z;function S(P){w.fromBufferAttribute(i,P),_.copy(w);let C=o[P];y.copy(C),y.sub(w.multiplyScalar(w.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),A.crossVectors(_,C);let V=A.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,V)}for(let P=0,C=n.count;P<C;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new z,r=new z,a=new z,o=new z,l=new z,c=new z,u=new z,d=new z;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),g=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_s.fromBufferAttribute(e,t),_s.normalize(),e.setXYZ(t,_s.x,_s.y,_s.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*u;for(let x=0;x<u;x++)h[p++]=c[f++]}return new Gn(h,u,d)}if(this.index===null)return mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Go=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bd,this.updateRanges=[],this.version=0,this.uuid=js()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Tp(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=js()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var ri=new z,Oa=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Wu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix4(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyNormalMatrix(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.transformDirection(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){zo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Gn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){zo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gd(e,this.data.array)}},Zh=new z,I1=new z,L1=new St,gi=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Zh.subVectors(n,t).cross(I1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Zh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||L1.getNormalMatrix(e),i=this.coplanarPoint(Zh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},D1=0,cs=class extends Ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=js(),this.name="",this.type="Material",this.blending=$a,this.side=_r,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xd,this.blendDst=vd,this.blendEquation=Hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mc,this.stencilZFail=Mc,this.stencilZPass=Mc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){mt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new gi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yi=class extends cs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},va,Eo=new z,ya=new z,Ma=new z,Sa=new Se,To=new Se,Bm=new Gt,Yl=new z,Ao=new z,$l=new z,Ap=new Se,Jh=new Se,wp=new Se,$i=class extends Dn{constructor(e=new Yi){if(super(),this.isSprite=!0,this.type="Sprite",va===void 0){va=new Jt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Go(t,5);va.setIndex([0,1,2,0,2,3]),va.setAttribute("position",new Oa(n,3,0,!1)),va.setAttribute("uv",new Oa(n,2,3,!1))}this.geometry=va,this.material=e,this.center=new Se(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&_t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ya.setFromMatrixScale(this.matrixWorld),Bm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ma.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ya.multiplyScalar(-Ma.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Zl(Yl.set(-.5,-.5,0),Ma,a,ya,i,r),Zl(Ao.set(.5,-.5,0),Ma,a,ya,i,r),Zl($l.set(.5,.5,0),Ma,a,ya,i,r),Ap.set(0,0),Jh.set(1,0),wp.set(1,1);let o=e.ray.intersectTriangle(Yl,Ao,$l,!1,Eo);if(o===null&&(Zl(Ao.set(-.5,.5,0),Ma,a,ya,i,r),Jh.set(0,1),o=e.ray.intersectTriangle(Yl,$l,Ao,!1,Eo),o===null))return;let l=e.ray.origin.distanceTo(Eo);l<e.near||l>e.far||t.push({distance:l,point:Eo.clone(),uv:Na.getInterpolation(Eo,Yl,Ao,$l,Ap,Jh,wp,new Se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Zl(s,e,t,n,i,r){Sa.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(To.x=r*Sa.x-i*Sa.y,To.y=i*Sa.x+r*Sa.y):To.copy(Sa),s.copy(e),s.x+=To.x,s.y+=To.y,s.applyMatrix4(Bm)}var qs=new z,Kh=new z,Jl=new z,Kl=new z,Ba=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qs.copy(this.origin).addScaledVector(this.direction,t),qs.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Kh.copy(e).add(t).multiplyScalar(.5),Jl.copy(t).sub(e).normalize(),Kl.copy(this.origin).sub(Kh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Jl),o=Kl.dot(this.direction),l=-Kl.dot(Jl),c=Kl.lengthSq(),u=Math.abs(1-a*a),d,h,f,p;if(u>0)if(d=a*l-o,h=a*o-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let g=1/u;d*=g,h*=g,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Kh).addScaledVector(Jl,h),f}intersectSphere(e,t){if(e.radius<0)return null;qs.subVectors(e.center,this.origin);let n=qs.dot(this.direction),i=qs.dot(qs)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,qs)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,p=t.x-a.x,g=t.y-a.y,m=t.z-a.z,x=n.x-a.x,M=n.y-a.y,E=n.z-a.z,y=Math.abs(l),A=Math.abs(c),w=Math.abs(u),_,S,P,C,k,V,U,F,q,$,W,j;if(y>=A&&y>=w?(P=l,V=d,q=p,j=x,l>=0?(_=c,S=u,C=h,k=f,U=g,F=m,$=M,W=E):(_=u,S=c,C=f,k=h,U=m,F=g,$=E,W=M)):A>=w?(P=c,V=h,q=g,j=M,c>=0?(_=u,S=l,C=f,k=d,U=m,F=p,$=E,W=x):(_=l,S=u,C=d,k=f,U=p,F=m,$=x,W=E)):(P=u,V=f,q=m,j=E,u>=0?(_=l,S=c,C=d,k=h,U=p,F=g,$=x,W=M):(_=c,S=l,C=h,k=d,U=g,F=p,$=M,W=x)),P===0)return null;let K=_/P,ie=S/P,ge=1/P,me=C-K*V,Je=k-ie*V,N=U-K*q,ye=F-ie*q,Be=$-K*j,Xe=W-ie*j,Pe=Be*ye-Xe*N,Ye=me*Xe-Je*Be,Ct=N*Je-ye*me;if(i){if(Pe<0||Ye<0||Ct<0)return null}else if((Pe<0||Ye<0||Ct<0)&&(Pe>0||Ye>0||Ct>0))return null;let Qe=Pe+Ye+Ct;if(Qe===0)return null;let fe=ge*(Pe*V+Ye*q+Ct*j);return(Qe>0?fe<0:fe>0)?null:this.at(fe/Qe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vn=class extends cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $s,this.combine=yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rp=new Gt,Lr=new Ba,Ql=new Ts,Cp=new z,jl=new z,ec=new z,tc=new z,Pp=new z,Ip=new z,Lp=new z,nc=new Se,ic=new Se,sc=new Se,Qh=new Zt,rc=new Zt,Dp=new z,ac=new z,ke=class extends Dn{constructor(e=new Jt,t=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){rc.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(Qh.fromBufferAttribute(a[c],t),o?rc.addScaledVector(Qh,d):rc.addScaledVector(Qh.sub(n),d))}n.add(rc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ql.copy(n.boundingSphere),Ql.applyMatrix4(r),Lr.copy(e.ray).recast(e.near),!(Ql.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(Ql,Cp)===null||Lr.origin.distanceToSquared(Cp)>(e.far-e.near)**2))&&(Rp.copy(r).invert(),Lr.copy(e.ray).applyMatrix4(Rp),!(n.boundingBox!==null&&Lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Lr)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=h.length;p<g;p++){let m=h[p],x=a[m.materialIndex],M=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,A=E;y<A;y+=3){let w=o.getX(y),_=o.getX(y+1),S=o.getX(y+2);i=oc(this,x,e,n,c,u,d,w,_,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=p,x=g;m<x;m+=3){let M=o.getX(m),E=o.getX(m+1),y=o.getX(m+2);i=oc(this,a,e,n,c,u,d,M,E,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=h.length;p<g;p++){let m=h[p],x=a[m.materialIndex],M=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,A=E;y<A;y+=3){let w=y,_=y+1,S=y+2;i=oc(this,x,e,n,c,u,d,w,_,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=p,x=g;m<x;m+=3){let M=m,E=m+1,y=m+2;i=oc(this,a,e,n,c,u,d,M,E,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function N1(s,e,t,n,i,r,a,o){let l;if(e.side===li?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===_r,o),l===null)return null;ac.copy(o),ac.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(ac);return c<t.near||c>t.far?null:{distance:c,point:ac.clone(),object:s}}function oc(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,jl),s.getVertexAttribute("position",l,ec),s.getVertexAttribute("position",c,tc);let u=N1(s,e,t,n,jl,ec,tc,Dp);if(u){let d=new z;Na.getBarycoord(Dp,jl,ec,tc,d),i&&(s.getVertexAttribute("uv",o,nc),s.getVertexAttribute("uv",l,ic),s.getVertexAttribute("uv",c,sc),u.uv=new Se().addScaledVector(nc,d.x).addScaledVector(ic,d.y).addScaledVector(sc,d.z)),r&&(s.getVertexAttribute("uv1",o,nc),s.getVertexAttribute("uv1",l,ic),s.getVertexAttribute("uv1",c,sc),u.uv1=new Se().addScaledVector(nc,d.x).addScaledVector(ic,d.y).addScaledVector(sc,d.z)),a&&(s.getVertexAttribute("normal",o,Pp),s.getVertexAttribute("normal",l,Ip),s.getVertexAttribute("normal",c,Lp),u.normal=new z().addScaledVector(Pp,d.x).addScaledVector(Ip,d.y).addScaledVector(Lp,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new z,materialIndex:0};Na.getNormal(jl,ec,tc,h.normal),u.face=h,u.barycoord=d}return u}var Vo=class extends Fn{constructor(e=null,t=1,n=1,i,r,a,o,l,c=xn,u=xn,d,h){super(null,a,o,l,c,u,i,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var As=class extends Gn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ba=new Gt,Np=new Gt,lc=[],Up=new Es,U1=new Gt,wo=new ke,Ro=new Ts,ur=class extends ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new As(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,U1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Es),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ba),Up.copy(e.boundingBox).applyMatrix4(ba),this.boundingBox.union(Up)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ts),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ba),Ro.copy(e.boundingSphere).applyMatrix4(ba),this.boundingSphere.union(Ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(n),e.ray.intersectsSphere(Ro)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ba),Np.multiplyMatrices(n,ba),wo.matrixWorld=Np,wo.raycast(e,lc);for(let a=0,o=lc.length;a<o;a++){let l=lc[a];l.instanceId=r,l.object=this,t.push(l)}lc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new As(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vo(new Float32Array(i*this.count),i,this.count,cu,ci));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Dr=new Ts,F1=new Se(.5,.5),cc=new z,hr=class{constructor(e=new gi,t=new gi,n=new gi,i=new gi,r=new gi,a=new gi){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qi,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],g=r[9],m=r[10],x=r[11],M=r[12],E=r[13],y=r[14],A=r[15];if(i[0].setComponents(c-a,f-u,x-p,A-M).normalize(),i[1].setComponents(c+a,f+u,x+p,A+M).normalize(),i[2].setComponents(c+o,f+d,x+g,A+E).normalize(),i[3].setComponents(c-o,f-d,x-g,A-E).normalize(),n)i[4].setComponents(l,h,m,y).normalize(),i[5].setComponents(c-l,f-h,x-m,A-y).normalize();else if(i[4].setComponents(c-l,f-h,x-m,A-y).normalize(),t===qi)i[5].setComponents(c+l,f+h,x+m,A+y).normalize();else if(t===Ca)i[5].setComponents(l,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(e){Dr.center.set(0,0,0);let t=F1.distanceTo(e.center);return Dr.radius=.7071067811865476+t,Dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(cc.x=i.normal.x>0?e.max.x:e.min.x,cc.y=i.normal.y>0?e.max.y:e.min.y,cc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(cc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fp=new Gt,Uc=class s{constructor(){this.coordinateSystem=qi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Fp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new hr),n[i].setFromProjectionMatrix(Fp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new hr),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var za=class extends cs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fc=new z,Oc=new z,Op=new Gt,Co=new Ba,uc=new Ts,jh=new z,Bp=new z,Wo=class extends Dn{constructor(e=new Jt,t=new za){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Fc.fromBufferAttribute(t,i-1),Oc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Fc.distanceTo(Oc);e.setAttribute("lineDistance",new wt(n,1))}else mt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(i),uc.radius+=r,e.ray.intersectsSphere(uc)===!1)return;Op.copy(i).invert(),Co.copy(e.ray).applyMatrix4(Op);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=f,m=p-1;g<m;g+=c){let x=u.getX(g),M=u.getX(g+1),E=hc(this,e,Co,l,x,M,g);E&&t.push(E)}if(this.isLineLoop){let g=u.getX(p-1),m=u.getX(f),x=hc(this,e,Co,l,g,m,p-1);x&&t.push(x)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=f,m=p-1;g<m;g+=c){let x=hc(this,e,Co,l,g,g+1,g);x&&t.push(x)}if(this.isLineLoop){let g=hc(this,e,Co,l,p-1,f,p-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function hc(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Fc.fromBufferAttribute(o,i),Oc.fromBufferAttribute(o,r),t.distanceSqToSegment(Fc,Oc,jh,Bp)>n)return;jh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(jh);if(!(c<e.near||c>e.far))return{distance:c,point:Bp.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var dr=class extends cs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zp=new Gt,ld=new Ba,dc=new Ts,fc=new z,Nr=class extends Dn{constructor(e=new Jt,t=new dr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dc.copy(n.boundingSphere),dc.applyMatrix4(i),dc.radius+=r,e.ray.intersectsSphere(dc)===!1)return;zp.copy(i).invert(),ld.copy(e.ray).applyMatrix4(zp);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=h,g=f;p<g;p++){let m=c.getX(p);fc.fromBufferAttribute(d,m),kp(fc,m,l,i,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=h,g=f;p<g;p++)fc.fromBufferAttribute(d,p),kp(fc,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function kp(s,e,t,n,i,r,a){let o=ld.distanceSqToPoint(s);if(o<t){let l=new z;ld.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Xo=class extends Fn{constructor(e=[],t=Ks,n,i,r,a,o,l,c,u){super(e,t,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Li=class extends Fn{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zs=class extends Fn{constructor(e,t,n=us,i,r,a,o=xn,l=xn,c,u=Ms,d=1){if(u!==Ms&&u!==Is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new La(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},qo=class extends Zs{constructor(e,t=us,n=Ks,i,r,a=xn,o=xn,l,c=Ms){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Yo=class extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Di=class s extends Jt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(d,2));function p(g,m,x,M,E,y,A,w,_,S,P){let C=y/_,k=A/S,V=y/2,U=A/2,F=w/2,q=_+1,$=S+1,W=0,j=0,K=new z;for(let ie=0;ie<$;ie++){let ge=ie*k-U;for(let me=0;me<q;me++){let Je=me*C-V;K[g]=Je*M,K[m]=ge*E,K[x]=F,c.push(K.x,K.y,K.z),K[g]=0,K[m]=0,K[x]=w>0?1:-1,u.push(K.x,K.y,K.z),d.push(me/_),d.push(1-ie/S),W+=1}}for(let ie=0;ie<S;ie++)for(let ge=0;ge<_;ge++){let me=h+ge+q*ie,Je=h+ge+q*(ie+1),N=h+(ge+1)+q*(ie+1),ye=h+(ge+1)+q*ie;l.push(me,Je,ye),l.push(Je,N,ye),j+=6}o.addGroup(f,j,P),f+=j,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ka=class s extends Jt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new z,u=new Se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(o,3)),this.setAttribute("uv",new wt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},oi=class s extends Jt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,g=[],m=n/2,x=0;M(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new wt(d,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(f,2));function M(){let y=new z,A=new z,w=0,_=(t-e)/n;for(let S=0;S<=r;S++){let P=[],C=S/r,k=C*(t-e)+e;for(let V=0;V<=i;V++){let U=V/i,F=U*l+o,q=Math.sin(F),$=Math.cos(F);A.x=k*q,A.y=-C*n+m,A.z=k*$,d.push(A.x,A.y,A.z),y.set(q,_,$).normalize(),h.push(y.x,y.y,y.z),f.push(U,1-C),P.push(p++)}g.push(P)}for(let S=0;S<i;S++)for(let P=0;P<r;P++){let C=g[P][S],k=g[P+1][S],V=g[P+1][S+1],U=g[P][S+1];(e>0||P!==0)&&(u.push(C,k,U),w+=3),(t>0||P!==r-1)&&(u.push(k,V,U),w+=3)}c.addGroup(x,w,0),x+=w}function E(y){let A=p,w=new Se,_=new z,S=0,P=y===!0?e:t,C=y===!0?1:-1;for(let V=1;V<=i;V++)d.push(0,m*C,0),h.push(0,C,0),f.push(.5,.5),p++;let k=p;for(let V=0;V<=i;V++){let F=V/i*l+o,q=Math.cos(F),$=Math.sin(F);_.x=P*$,_.y=m*C,_.z=P*q,d.push(_.x,_.y,_.z),h.push(0,C,0),w.x=q*.5+.5,w.y=$*.5*C+.5,f.push(w.x,w.y),p++}for(let V=0;V<i;V++){let U=A+V,F=k+V;y===!0?u.push(F,F+1,U):u.push(F+1,F,U),S+=3}c.addGroup(x,S,y===!0?1:2),x+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){mt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let u=n[i],h=n[i+1]-u,f=(a-u)/h;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new Se:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,i=[],r=[],a=[],o=new z,l=new Gt;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(At(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(At(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ha=class extends Ni{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Se){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Bc=class extends Ha{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Vd(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,i(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Hp=new z,Gp=new z,ed=new Vd,td=new Vd,nd=new Vd,ws=class extends Ni{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new z){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%r]:(Gp.subVectors(i[0],i[1]).add(i[0]),c=Gp);let d=i[o%r],h=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(Hp.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Hp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),ed.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,g,m),td.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,g,m),nd.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,g,m)}else this.curveType==="catmullrom"&&(ed.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),td.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),nd.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(ed.calc(l),td.calc(l),nd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new z().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Vp(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function O1(s,e){let t=1-s;return t*t*e}function B1(s,e){return 2*(1-s)*s*e}function z1(s,e){return s*s*e}function Do(s,e,t,n){return O1(s,e)+B1(s,t)+z1(s,n)}function k1(s,e){let t=1-s;return t*t*t*e}function H1(s,e){let t=1-s;return 3*t*t*s*e}function G1(s,e){return 3*(1-s)*s*s*e}function V1(s,e){return s*s*s*e}function No(s,e,t,n,i){return k1(s,e)+H1(s,t)+G1(s,n)+V1(s,i)}var $o=class extends Ni{constructor(e=new Se,t=new Se,n=new Se,i=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Se){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(No(e,i.x,r.x,a.x,o.x),No(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zc=class extends Ni{constructor(e=new z,t=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new z){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(No(e,i.x,r.x,a.x,o.x),No(e,i.y,r.y,a.y,o.y),No(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zo=class extends Ni{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fr=class extends Ni{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends Ni{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Do(e,i.x,r.x,a.x),Do(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Js=class extends Ni{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Do(e,i.x,r.x,a.x),Do(e,i.y,r.y,a.y),Do(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends Ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Vp(o,l.x,c.x,u.x,d.x),Vp(o,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Se().fromArray(i))}return this}},kc=Object.freeze({__proto__:null,ArcCurve:Bc,CatmullRomCurve3:ws,CubicBezierCurve:$o,CubicBezierCurve3:zc,EllipseCurve:Ha,LineCurve:Zo,LineCurve3:fr,QuadraticBezierCurve:Jo,QuadraticBezierCurve3:Js,SplineCurve:Ko}),Ur=class extends Ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new kc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Fr=class extends Ur{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Zo(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Jo(this.currentPoint.clone(),new Se(e,t),new Se(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new $o(this.currentPoint.clone(),new Se(e,t),new Se(n,i),new Se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ko(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new Ha(e,t,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Rs=class extends Fr{constructor(e){super(e),this.uuid=js(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Fr().fromJSON(i))}return this}};function W1(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=zm(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Z1(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let u=o,d=l;for(let h=t;h<i;h+=t){let f=s[h],p=s[h+1];f<o&&(o=f),p<l&&(l=p),f>u&&(u=f),p>d&&(d=p)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Qo(r,a,t,o,l,c,0),a}function zm(s,e,t,n,i){let r;if(i===a_(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=Wp(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Wp(a/n|0,s[a],s[a+1],r);return r&&Ga(r,r.next)&&(el(r),r=r.next),r}function Or(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ga(t,t.next)||_n(t.prev,t,t.next)===0)){if(el(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Qo(s,e,t,n,i,r,a){if(!s)return;!a&&r&&e_(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?q1(s,n,i,r):X1(s)){e.push(l.i,s.i,c.i),el(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Y1(Or(s),e),Qo(s,e,t,n,i,r,2)):a===2&&$1(s,e,t,n,i,r):Qo(Or(s),e,t,n,i,r,1);break}}}function X1(s){let e=s.prev,t=s,n=s.next;if(_n(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(i,r,a),d=Math.min(o,l,c),h=Math.max(i,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&Po(i,o,r,l,a,c,p.x,p.y)&&_n(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function q1(s,e,t,n){let i=s.prev,r=s,a=s.next;if(_n(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,u=i.y,d=r.y,h=a.y,f=Math.min(o,l,c),p=Math.min(u,d,h),g=Math.max(o,l,c),m=Math.max(u,d,h),x=cd(f,p,e,t,n),M=cd(g,m,e,t,n),E=s.prevZ,y=s.nextZ;for(;E&&E.z>=x&&y&&y.z<=M;){if(E.x>=f&&E.x<=g&&E.y>=p&&E.y<=m&&E!==i&&E!==a&&Po(o,u,l,d,c,h,E.x,E.y)&&_n(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=f&&y.x<=g&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&Po(o,u,l,d,c,h,y.x,y.y)&&_n(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=x;){if(E.x>=f&&E.x<=g&&E.y>=p&&E.y<=m&&E!==i&&E!==a&&Po(o,u,l,d,c,h,E.x,E.y)&&_n(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=g&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&Po(o,u,l,d,c,h,y.x,y.y)&&_n(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Y1(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Ga(n,i)&&Hm(n,t,t.next,i)&&jo(n,i)&&jo(i,n)&&(e.push(n.i,t.i,i.i),el(t),el(t.next),t=s=i),t=t.next}while(t!==s);return Or(t)}function $1(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&i_(a,o)){let l=Gm(a,o);a=Or(a,a.next),l=Or(l,l.next),Qo(a,e,t,n,i,r,0),Qo(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Z1(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=zm(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(n_(c))}i.sort(J1);for(let r=0;r<i.length;r++)t=K1(i[r],t);return t}function J1(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function K1(s,e){let t=Q1(s,e);if(!t)return e;let n=Gm(t,s);return Or(n,n.next),Or(t,t.next)}function Q1(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(Ga(s,t))return t;do{if(Ga(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&km(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let d=Math.abs(i-t.y)/(n-t.x);jo(t,s)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&j1(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function j1(s,e){return _n(s.prev,s,e.prev)<0&&_n(e.next,s,s.next)<0}function e_(s,e,t,n){let i=s;do i.z===0&&(i.z=cd(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,t_(i)}function t_(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function cd(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function n_(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function km(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Po(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&km(s,e,t,n,i,r,a,o)}function i_(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!s_(s,e)&&(jo(s,e)&&jo(e,s)&&r_(s,e)&&(_n(s.prev,s,e.prev)||_n(s,e.prev,e))||Ga(s,e)&&_n(s.prev,s,s.next)>0&&_n(e.prev,e,e.next)>0)}function _n(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ga(s,e){return s.x===e.x&&s.y===e.y}function Hm(s,e,t,n){let i=mc(_n(s,e,t)),r=mc(_n(s,e,n)),a=mc(_n(t,n,s)),o=mc(_n(t,n,e));return!!(i!==r&&a!==o||i===0&&pc(s,t,e)||r===0&&pc(s,n,e)||a===0&&pc(t,s,n)||o===0&&pc(t,e,n))}function pc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function mc(s){return s>0?1:s<0?-1:0}function s_(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Hm(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function jo(s,e){return _n(s.prev,s,s.next)<0?_n(s,e,s.next)>=0&&_n(s,s.prev,e)>=0:_n(s,e,s.prev)<0||_n(s,s.next,e)<0}function r_(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Gm(s,e){let t=ud(s.i,s.x,s.y),n=ud(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Wp(s,e,t,n){let i=ud(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function el(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ud(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function a_(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var hd=class{static triangulate(e,t,n=2){return W1(e,t,n)}},ls=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Xp(e),qp(n,e);let a=e.length;t.forEach(Xp);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,qp(n,t[l]);let o=hd.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Xp(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function qp(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Va=class s extends Jt{constructor(e=new Rs([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new wt(i,3)),this.setAttribute("uv",new wt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:o_,E,y=!1,A,w,_,S;if(x){E=x.getSpacedPoints(u),y=!0,h=!1;let X=x.isCatmullRomCurve3?x.closed:!1;A=x.computeFrenetFrames(u,X),w=new z,_=new z,S=new z}h||(m=0,f=0,p=0,g=0);let P=o.extractPoints(c),C=P.shape,k=P.holes;!ls.isClockWise(C)&&(C=C.reverse());for(let X=0,le=k.length;X<le;X++){let re=k[X];ls.isClockWise(re)&&(k[X]=re.reverse())}function U(X){let re=10000000000000001e-36,Ce=X[0];for(let xe=1;xe<=X.length;xe++){let Ue=xe%X.length,Fe=X[Ue],$e=Fe.x-Ce.x,dt=Fe.y-Ce.y,rt=$e*$e+dt*dt,H=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(Ce.x),Math.abs(Ce.y)),zt=re*H*H;if(rt<=zt){X.splice(Ue,1),xe--;continue}Ce=Fe}}U(C),k.forEach(U);let F=k.length,q=C;for(let X=0;X<F;X++){let le=k[X];C=C.concat(le)}function $(X,le,re){return le||_t("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(le,re)}let W=C.length;function j(X,le,re){let Ce,xe,Ue,Fe=X.x-le.x,$e=X.y-le.y,dt=re.x-X.x,rt=re.y-X.y,H=Fe*Fe+$e*$e,zt=Fe*rt-$e*dt;if(Math.abs(zt)>Number.EPSILON){let yt=Math.sqrt(H),Pt=Math.sqrt(dt*dt+rt*rt),we=le.x-$e/yt,Ht=le.y+Fe/yt,et=re.x-rt/Pt,nt=re.y+dt/Pt,I=((et-we)*rt-(nt-Ht)*dt)/(Fe*rt-$e*dt);Ce=we+Fe*I-X.x,xe=Ht+$e*I-X.y;let b=Ce*Ce+xe*xe;if(b<=2)return new Se(Ce,xe);Ue=Math.sqrt(b/2)}else{let yt=!1;Fe>Number.EPSILON?dt>Number.EPSILON&&(yt=!0):Fe<-Number.EPSILON?dt<-Number.EPSILON&&(yt=!0):Math.sign($e)===Math.sign(rt)&&(yt=!0),yt?(Ce=-$e,xe=Fe,Ue=Math.sqrt(H)):(Ce=Fe,xe=$e,Ue=Math.sqrt(H/2))}return new Se(Ce/Ue,xe/Ue)}let K=[];for(let X=0,le=q.length,re=le-1,Ce=X+1;X<le;X++,re++,Ce++)re===le&&(re=0),Ce===le&&(Ce=0),K[X]=j(q[X],q[re],q[Ce]);let ie=[],ge,me=K.concat();for(let X=0,le=F;X<le;X++){let re=k[X];ge=[];for(let Ce=0,xe=re.length,Ue=xe-1,Fe=Ce+1;Ce<xe;Ce++,Ue++,Fe++)Ue===xe&&(Ue=0),Fe===xe&&(Fe=0),ge[Ce]=j(re[Ce],re[Ue],re[Fe]);ie.push(ge),me=me.concat(ge)}let Je;if(m===0)Je=ls.triangulateShape(q,k);else{let X=[],le=[];for(let re=0;re<m;re++){let Ce=re/m,xe=f*Math.cos(Ce*Math.PI/2),Ue=p*Math.sin(Ce*Math.PI/2)+g;for(let Fe=0,$e=q.length;Fe<$e;Fe++){let dt=$(q[Fe],K[Fe],Ue);Ye(dt.x,dt.y,-xe),Ce===0&&X.push(dt)}for(let Fe=0,$e=F;Fe<$e;Fe++){let dt=k[Fe];ge=ie[Fe];let rt=[];for(let H=0,zt=dt.length;H<zt;H++){let yt=$(dt[H],ge[H],Ue);Ye(yt.x,yt.y,-xe),Ce===0&&rt.push(yt)}Ce===0&&le.push(rt)}}Je=ls.triangulateShape(X,le)}let N=Je.length,ye=p+g;for(let X=0;X<W;X++){let le=h?$(C[X],me[X],ye):C[X];y?(_.copy(A.normals[0]).multiplyScalar(le.x),w.copy(A.binormals[0]).multiplyScalar(le.y),S.copy(E[0]).add(_).add(w),Ye(S.x,S.y,S.z)):Ye(le.x,le.y,0)}for(let X=1;X<=u;X++)for(let le=0;le<W;le++){let re=h?$(C[le],me[le],ye):C[le];y?(_.copy(A.normals[X]).multiplyScalar(re.x),w.copy(A.binormals[X]).multiplyScalar(re.y),S.copy(E[X]).add(_).add(w),Ye(S.x,S.y,S.z)):Ye(re.x,re.y,d/u*X)}for(let X=m-1;X>=0;X--){let le=X/m,re=f*Math.cos(le*Math.PI/2),Ce=p*Math.sin(le*Math.PI/2)+g;for(let xe=0,Ue=q.length;xe<Ue;xe++){let Fe=$(q[xe],K[xe],Ce);Ye(Fe.x,Fe.y,d+re)}for(let xe=0,Ue=k.length;xe<Ue;xe++){let Fe=k[xe];ge=ie[xe];for(let $e=0,dt=Fe.length;$e<dt;$e++){let rt=$(Fe[$e],ge[$e],Ce);y?Ye(rt.x,rt.y+E[u-1].y,E[u-1].x+re):Ye(rt.x,rt.y,d+re)}}}Be(),Xe();function Be(){let X=i.length/3;if(h){let le=0,re=W*le;for(let Ce=0;Ce<N;Ce++){let xe=Je[Ce];Ct(xe[2]+re,xe[1]+re,xe[0]+re)}le=u+m*2,re=W*le;for(let Ce=0;Ce<N;Ce++){let xe=Je[Ce];Ct(xe[0]+re,xe[1]+re,xe[2]+re)}}else{for(let le=0;le<N;le++){let re=Je[le];Ct(re[2],re[1],re[0])}for(let le=0;le<N;le++){let re=Je[le];Ct(re[0]+W*u,re[1]+W*u,re[2]+W*u)}}n.addGroup(X,i.length/3-X,0)}function Xe(){let X=i.length/3,le=0;Pe(q,le),le+=q.length;for(let re=0,Ce=k.length;re<Ce;re++){let xe=k[re];Pe(xe,le),le+=xe.length}n.addGroup(X,i.length/3-X,1)}function Pe(X,le){let re=X.length;for(;--re>=0;){let Ce=re,xe=re-1;xe<0&&(xe=X.length-1);for(let Ue=0,Fe=u+m*2;Ue<Fe;Ue++){let $e=W*Ue,dt=W*(Ue+1),rt=le+Ce+$e,H=le+xe+$e,zt=le+xe+dt,yt=le+Ce+dt;Qe(rt,H,zt,yt)}}}function Ye(X,le,re){l.push(X),l.push(le),l.push(re)}function Ct(X,le,re){fe(X),fe(le),fe(re);let Ce=i.length/3,xe=M.generateTopUV(n,i,Ce-3,Ce-2,Ce-1);se(xe[0]),se(xe[1]),se(xe[2])}function Qe(X,le,re,Ce){fe(X),fe(le),fe(Ce),fe(le),fe(re),fe(Ce);let xe=i.length/3,Ue=M.generateSideWallUV(n,i,xe-6,xe-3,xe-2,xe-1);se(Ue[0]),se(Ue[1]),se(Ue[3]),se(Ue[1]),se(Ue[2]),se(Ue[3])}function fe(X){i.push(l[X*3+0]),i.push(l[X*3+1]),i.push(l[X*3+2])}function se(X){r.push(X.x),r.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return l_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new kc[i.type]().fromJSON(i)),new s(n,e.options)}},o_={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new Se(r,a),new Se(o,l),new Se(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[i*3],f=e[i*3+1],p=e[i*3+2],g=e[r*3],m=e[r*3+1],x=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Se(a,1-l),new Se(c,1-d),new Se(h,1-p),new Se(g,1-x)]:[new Se(o,1-l),new Se(u,1-d),new Se(f,1-p),new Se(m,1-x)]}};function l_(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var tl=class s extends Jt{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=At(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,d=new z,h=new Se,f=new z,p=new z,g=new z,m=0,x=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,x=e[M+1].y-e[M].y,f.x=x*1,f.y=-m,f.z=x*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:m=e[M+1].x-e[M].x,x=e[M+1].y-e[M].y,f.x=x*1,f.y=-m,f.z=x*0,p.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(p)}for(let M=0;M<=t;M++){let E=n+M*u*i,y=Math.sin(E),A=Math.cos(E);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*y,d.y=e[w].y,d.z=e[w].x*A,a.push(d.x,d.y,d.z),h.x=M/t,h.y=w/(e.length-1),o.push(h.x,h.y);let _=l[3*w+0]*y,S=l[3*w+1],P=l[3*w+0]*A;c.push(_,S,P)}}for(let M=0;M<t;M++)for(let E=0;E<e.length-1;E++){let y=E+M*e.length,A=y,w=y+e.length,_=y+e.length+1,S=y+1;r.push(A,w,S),r.push(_,S,w)}this.setIndex(r),this.setAttribute("position",new wt(a,3)),this.setAttribute("uv",new wt(o,2)),this.setAttribute("normal",new wt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Kt=class s extends Jt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,d=e/o,h=t/l,f=[],p=[],g=[],m=[];for(let x=0;x<u;x++){let M=x*h-a;for(let E=0;E<c;E++){let y=E*d-r;p.push(y,-M,0),g.push(0,0,1),m.push(E/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<o;M++){let E=M+c*x,y=M+c*(x+1),A=M+1+c*(x+1),w=M+1+c*x;f.push(E,y,w),f.push(y,A,w)}this.setIndex(f),this.setAttribute("position",new wt(p,3)),this.setAttribute("normal",new wt(g,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Wa=class s extends Jt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],u=[],d=e,h=(t-e)/i,f=new z,p=new Se;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){let x=r+m/n*a;f.x=d*Math.cos(x),f.y=d*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}d+=h}for(let g=0;g<i;g++){let m=g*(n+1);for(let x=0;x<n;x++){let M=x+m,E=M,y=M+n+1,A=M+n+2,w=M+1;o.push(E,y,w),o.push(y,A,w)}}this.setIndex(o),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Br=class s extends Jt{constructor(e=new Rs([new Se(0,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new wt(i,3)),this.setAttribute("normal",new wt(r,3)),this.setAttribute("uv",new wt(a,2));function c(u){let d=i.length/3,h=u.extractPoints(t),f=h.shape,p=h.holes;ls.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,x=p.length;m<x;m++){let M=p[m];ls.isClockWise(M)===!0&&(p[m]=M.reverse())}let g=ls.triangulateShape(f,p);for(let m=0,x=p.length;m<x;m++){let M=p[m];f=f.concat(M)}for(let m=0,x=f.length;m<x;m++){let M=f[m];i.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,x=g.length;m<x;m++){let M=g[m],E=M[0]+d,y=M[1]+d,A=M[2]+d;n.push(E,y,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return c_(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function c_(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var _i=class s extends Jt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new z,h=new z,f=[],p=[],g=[],m=[];for(let x=0;x<=n;x++){let M=[],E=x/n,y=a+E*o,A=e*Math.cos(y),w=Math.sqrt(e*e-A*A),_=0;x===0&&a===0?_=.5/t:x===n&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let P=S/t,C=i+P*r;d.x=-w*Math.cos(C),d.y=A,d.z=w*Math.sin(C),p.push(d.x,d.y,d.z),h.copy(d).normalize(),g.push(h.x,h.y,h.z),m.push(P+_,1-E),M.push(c++)}u.push(M)}for(let x=0;x<n;x++)for(let M=0;M<t;M++){let E=u[x][M+1],y=u[x][M],A=u[x+1][M],w=u[x+1][M+1];(x!==0||a>0)&&f.push(E,y,w),(x!==n-1||l<Math.PI)&&f.push(y,A,w)}this.setIndex(f),this.setAttribute("position",new wt(p,3)),this.setAttribute("normal",new wt(g,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xa=class s extends Jt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],d=[],h=new z,f=new z,p=new z;for(let g=0;g<=n;g++){let m=a+g/n*o;for(let x=0;x<=i;x++){let M=x/i*r;f.x=(e+t*Math.cos(m))*Math.cos(M),f.y=(e+t*Math.cos(m))*Math.sin(M),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(x/i),d.push(g/n)}}for(let g=1;g<=n;g++)for(let m=1;m<=i;m++){let x=(i+1)*g+m-1,M=(i+1)*(g-1)+m-1,E=(i+1)*(g-1)+m,y=(i+1)*g+m;l.push(x,M,y),l.push(M,E,y)}this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Cs=class s extends Jt{constructor(e=new Js(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,l=new z,c=new Se,u=new z,d=[],h=[],f=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new wt(d,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(f,2));function g(){for(let E=0;E<t;E++)m(E);m(r===!1?t:0),M(),x()}function m(E){u=e.getPointAt(E/t,u);let y=a.normals[E],A=a.binormals[E];for(let w=0;w<=i;w++){let _=w/i*Math.PI*2,S=Math.sin(_),P=-Math.cos(_);l.x=P*y.x+S*A.x,l.y=P*y.y+S*A.y,l.z=P*y.z+S*A.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,d.push(o.x,o.y,o.z)}}function x(){for(let E=1;E<=t;E++)for(let y=1;y<=i;y++){let A=(i+1)*(E-1)+(y-1),w=(i+1)*E+(y-1),_=(i+1)*E+y,S=(i+1)*(E-1)+y;p.push(A,w,S),p.push(w,_,S)}}function M(){for(let E=0;E<=t;E++)for(let y=0;y<=i;y++)c.x=E/t,c.y=y/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new kc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Xr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Yp(i))i.isRenderTargetTexture?(mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Yp(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Kn(s){let e={};for(let t=0;t<s.length;t++){let n=Xr(s[t]);for(let i in n)e[i]=n[i]}return e}function Yp(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function u_(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Wd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}var Vm={clone:Xr,merge:Kn},h_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ui=class extends cs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h_,this.fragmentShader=d_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xr(e.uniforms),this.uniformsGroups=u_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Et().setHex(i.value);break;case"v2":this.uniforms[n].value=new Se().fromArray(i.value);break;case"v3":this.uniforms[n].value=new z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Zt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new St().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Gt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Hc=class extends Ui{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zi=class extends cs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vu,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $s,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Gc=class extends cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vc=class extends cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ea(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function gc(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var pr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wc=class extends pr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rd,endingEnd:rd}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ad:r=e,o=2*t-n;break;case od:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ad:a=e,l=2*n-t;break;case od:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),g=p*p,m=g*p,x=-h*m+2*h*g-h*p,M=(1+h)*m+(-1.5-2*h)*g+(-.5+h)*p+1,E=(-1-f)*m+(1.5+f)*g+.5*p,y=f*m-f*g;for(let A=0;A!==o;++A)r[A]=x*a[u+A]+M*a[c+A]+E*a[l+A]+y*a[d+A];return r}},Xc=class extends pr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(i-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},qc=class extends pr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Yc=class extends pr{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(i-t),g=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*g+a[l+m]*p;return r}let h=o*2,f=e-1;for(let p=0;p!==o;++p){let g=a[c+p],m=a[l+p],x=f*h+p*2,M=d[x],E=d[x+1],y=e*h+p*2,A=u[y],w=u[y+1],_=p_(n,t,M,A,i);r[p]=Wm(_,g,E,w,m)}return r}};function Wm(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function f_(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function p_(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=Wm(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=f_(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Fi=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ea(t,this.TimeBufferType),this.values=Ea(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ea(e.times,Array),values:Ea(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),gc(e.settings)&&(n.settings={inTangents:Ea(e.settings.inTangents,Array),outTangents:Ea(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Yc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Uo:t=this.InterpolantFactoryMethodDiscrete;break;case Ic:t=this.InterpolantFactoryMethodLinear;break;case yc:t=this.InterpolantFactoryMethodSmooth;break;case sd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return mt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Uo;case this.InterpolantFactoryMethodLinear:return Ic;case this.InterpolantFactoryMethodSmooth:return yc;case this.InterpolantFactoryMethodBezier:return sd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;gc(this.settings)&&($p(this.settings.inTangents,e),$p(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;gc(this.settings)&&(Zp(this.settings.inTangents,e),Zp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(_t("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(_t("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){_t("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){_t("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&t1(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){_t("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===yc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(i)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let g=t[d+p];if(g!==t[h+p]||g!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,gc(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function $p(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Zp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Fi.prototype.ValueTypeName="";Fi.prototype.TimeBufferType=Float32Array;Fi.prototype.ValueBufferType=Float32Array;Fi.prototype.DefaultInterpolation=Ic;var mr=class extends Fi{constructor(e,t,n){super(e,t,n)}};mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=Uo;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var $c=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}};$c.prototype.ValueTypeName="color";var Zc=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}};Zc.prototype.ValueTypeName="number";var Jc=class extends pr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let u=c+o;c!==u;c+=4)bs.slerpFlat(r,0,a,c-o,a,c,l);return r}},nl=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Jc(this.times,this.values,this.getValueSize(),e)}};nl.prototype.ValueTypeName="quaternion";nl.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends Fi{constructor(e,t,n){super(e,t,n)}};gr.prototype.ValueTypeName="string";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=Uo;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Kc=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}};Kc.prototype.ValueTypeName="vector";var Qc=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xm=new Qc,jc=class{constructor(e){this.manager=e!==void 0?e:Xm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};jc.DEFAULT_MATERIAL_NAME="__DEFAULT";var eu=class extends Dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var id=new Gt,Jp=new z,Kp=new z,tu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Jp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jp),Kp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){id.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(id,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Ca||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(id)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_c=new z,xc=new bs,xs=new z,il=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_c,xc,xs),xs.x===1&&xs.y===1&&xs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,xc,xs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(_c,xc,xs),xs.x===1&&xs.y===1&&xs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,xc,xs.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},lr=new z,Qp=new Se,jp=new Se,Xn=class extends il{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ia*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ia*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lr.x,lr.y).multiplyScalar(-e/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lr.x,lr.y).multiplyScalar(-e/lr.z)}getViewSize(e,t){return this.getViewBounds(e,Qp,jp),t.subVectors(jp,Qp)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Io*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var sl=class extends il{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dd=class extends tu{constructor(){super(new sl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zr=class extends eu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new dd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ta=-90,Aa=1,qa=class extends Dn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Xn(Ta,Aa,e,t);i.layers=this.layers,this.add(i);let r=new Xn(Ta,Aa,e,t);r.layers=this.layers,this.add(r);let a=new Xn(Ta,Aa,e,t);a.layers=this.layers,this.add(a);let o=new Xn(Ta,Aa,e,t);o.layers=this.layers,this.add(o);let l=new Xn(Ta,Aa,e,t);l.layers=this.layers,this.add(l);let c=new Xn(Ta,Aa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===qi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ca)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},nu=class extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Xd="\\[\\]\\.:\\/",m_=new RegExp("["+Xd+"]","g"),qd="[^"+Xd+"]",g_="[^"+Xd.replace("\\.","")+"]",__=/((?:WC+[\/:])*)/.source.replace("WC",qd),x_=/(WCOD+)?/.source.replace("WCOD",g_),v_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qd),y_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qd),M_=new RegExp("^"+__+x_+v_+y_+"$"),S_=["material","materials","bones","map"],vc=["__proto__","constructor","prototype"],fd=class{constructor(e,t,n){let i=n||on.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},on=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(m_,"")}static parseTrackName(e){let t=M_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);S_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){mt("PropertyBinding: No target node found for track: "+this.path+".");return}if(vc.includes(n)||vc.includes(t.objectIndex)||vc.includes(i)||vc.includes(r)){_t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){_t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){_t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){_t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){_t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){_t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;_t("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){_t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=fd;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bb=new Float32Array(1);var Qd=class Qd{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};Qd.prototype.isMatrix2=!0;var pd=Qd,em=new Se,iu=class{constructor(e=new Se(1/0,1/0),t=new Se(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=em.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,em).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var rl=class{constructor(){this.type="ShapePath",this.color=new Et,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new Fr,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,a){return this.currentPath.bezierCurveTo(e,t,n,i,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let u=!1,d=c.length;for(let h=0,f=d-1;h<d;f=h++){let p=c[h],g=c[f];p.y>l.y!=g.y>l.y&&l.x<(g.x-p.x)*(l.y-p.y)/(g.y-p.y)+p.x&&(u=!u)}return u}function t(l,c){let u=c.getCenter(new Se);if(e(u,l))return u;let d=u.y,h=[],f=l.length;for(let p=0;p<f;p++){let g=l[p],m=l[(p+1)%f];if(g.y>d!=m.y>d){let x=g.x+(d-g.y)*(m.x-g.x)/(m.y-g.y);h.push(x)}}return h.length>1&&(h.sort((p,g)=>p-g),u.x=(h[0]+h[1])/2),u}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(mt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let u=ls.area(c);if(u===0)continue;let d=new iu;for(let h=0;h<c.length;h++)d.expandByPoint(c[h]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:t(c,d),absArea:Math.abs(u),winding:u<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],u=0;for(let d=l-1;d>=0;d--){let h=r[d];if(h.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,h.points)){c.container=h.exclude?h.container:h,u=h.winding,c.winding+=u;break}}i(c.winding)===i(u)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Rs;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let u=new Fr;u.curves=l.subPath.curves,c.holes.push(u)}return a}};function Yd(s,e,t,n){let i=b_(n);switch(t){case Dd:return s*e;case cu:return s*e/i.components*i.byteLength;case uu:return s*e/i.components*i.byteLength;case vr:return s*e*2/i.components*i.byteLength;case hu:return s*e*2/i.components*i.byteLength;case Nd:return s*e*3/i.components*i.byteLength;case ds:return s*e*4/i.components*i.byteLength;case du:return s*e*4/i.components*i.byteLength;case cl:case ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case hl:case dl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case pu:case gu:return Math.max(s,16)*Math.max(e,8)/4;case fu:case mu:return Math.max(s,8)*Math.max(e,8)/2;case _u:case xu:case yu:case Mu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case vu:case fl:case Su:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case bu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Eu:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Tu:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Au:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case wu:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ru:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Cu:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Pu:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Iu:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Lu:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Du:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Nu:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Uu:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Fu:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ou:case Bu:case zu:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ku:case Hu:return Math.ceil(s/4)*Math.ceil(e/4)*8;case pl:case Gu:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function b_(s){switch(s){case vi:case Cd:return{byteLength:1,components:1};case Za:case Pd:case hs:return{byteLength:2,components:1};case ou:case lu:return{byteLength:2,components:4};case us:case au:case ci:return{byteLength:4,components:1};case Id:case Ld:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function f0(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function R_(s){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=s.HALF_FLOAT;else if(u instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=s.SHORT;else if(u instanceof Uint32Array)p=s.UNSIGNED_INT;else if(u instanceof Int32Array)p=s.INT;else if(u instanceof Int8Array)p=s.BYTE;else if(u instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(s.bindBuffer(u,l),h.length===0)s.bufferSubData(u,0,d);else{h.sort(i);let f=0;for(let p=1;p<h.length;p++){let g=h[f],m=h[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){let m=h[p];s.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var C_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P_=`#ifdef USE_ALPHAHASH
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
#endif`,I_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U_=`#ifdef USE_AOMAP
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
#endif`,F_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O_=`#ifdef USE_BATCHING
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
#endif`,B_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G_=`#ifdef USE_IRIDESCENCE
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
#endif`,V_=`#ifdef USE_BUMPMAP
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
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Z_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,J_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,K_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Q_=`#define PI 3.141592653589793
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
} // validated`,j_=`vec3 transformedNormal = objectNormal;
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
#endif`,ex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ix=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sx="gl_FragColor = linearToOutputTexel( gl_FragColor );",rx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ax=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lx=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ux=`#ifdef USE_ENVMAP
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
#endif`,hx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,px=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mx=`#ifdef USE_GRADIENTMAP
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
}`,gx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yx=`#ifdef USE_ANISOTROPY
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
#endif`,Mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tx=`PhysicalMaterial material;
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
#endif`,Ax=`uniform sampler2D dfgLUT;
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
}`,wx=`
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
#endif`,Rx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Px=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bx=`#if defined( USE_POINTS_UV )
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
#endif`,zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wx=`#ifdef USE_MORPHTARGETS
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
#endif`,Xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kx=`#ifdef USE_NORMALMAP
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
#endif`,Qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ev=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,av=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ov=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fv=`float getShadowMask() {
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
}`,pv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mv=`#ifdef USE_SKINNING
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
#endif`,gv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_v=`#ifdef USE_SKINNING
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
#endif`,xv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sv=`#ifdef USE_TRANSMISSION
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
#endif`,bv=`#ifdef USE_TRANSMISSION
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
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cv=`uniform sampler2D t2D;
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
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iv=`uniform float backgroundBlurriness;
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
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nv=`#include <common>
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
}`,Uv=`#if DEPTH_PACKING == 3200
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
}`,Fv=`#define DISTANCE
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
}`,Ov=`#define DISTANCE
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
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kv=`uniform float scale;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,Gv=`#include <common>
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Wv=`#define LAMBERT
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
}`,Xv=`#define LAMBERT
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
}`,qv=`#define MATCAP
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
}`,Yv=`#define MATCAP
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
}`,$v=`#define NORMAL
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
}`,Zv=`#define NORMAL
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
}`,Jv=`#define PHONG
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
}`,Kv=`#define PHONG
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
}`,Qv=`#define STANDARD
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
}`,jv=`#define STANDARD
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
}`,ey=`#define TOON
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
}`,ty=`#define TOON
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
}`,ny=`uniform float size;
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
}`,iy=`uniform vec3 diffuse;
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
}`,sy=`#include <common>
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
}`,ry=`uniform vec3 color;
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
}`,ay=`uniform float rotation;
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
}`,oy=`uniform vec3 diffuse;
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
}`,Rt={alphahash_fragment:C_,alphahash_pars_fragment:P_,alphamap_fragment:I_,alphamap_pars_fragment:L_,alphatest_fragment:D_,alphatest_pars_fragment:N_,aomap_fragment:U_,aomap_pars_fragment:F_,batching_pars_vertex:O_,batching_vertex:B_,begin_vertex:z_,beginnormal_vertex:k_,bsdfs:H_,iridescence_fragment:G_,bumpmap_pars_fragment:V_,clipping_planes_fragment:W_,clipping_planes_pars_fragment:X_,clipping_planes_pars_vertex:q_,clipping_planes_vertex:Y_,color_fragment:$_,color_pars_fragment:Z_,color_pars_vertex:J_,color_vertex:K_,common:Q_,defaultnormal_vertex:j_,displacementmap_pars_vertex:ex,displacementmap_vertex:tx,emissivemap_fragment:nx,emissivemap_pars_fragment:ix,colorspace_fragment:sx,colorspace_pars_fragment:rx,envmap_fragment:ax,envmap_common_pars_fragment:ox,envmap_pars_fragment:lx,envmap_pars_vertex:cx,envmap_physical_pars_fragment:yx,envmap_vertex:ux,fog_vertex:hx,fog_pars_vertex:dx,fog_fragment:fx,fog_pars_fragment:px,gradientmap_pars_fragment:mx,lightmap_pars_fragment:gx,lights_lambert_fragment:_x,lights_lambert_pars_fragment:xx,lights_pars_begin:vx,lights_toon_fragment:Mx,lights_toon_pars_fragment:Sx,lights_phong_fragment:bx,lights_phong_pars_fragment:Ex,lights_physical_fragment:Tx,lights_physical_pars_fragment:Ax,lights_fragment_begin:wx,lights_fragment_maps:Rx,lights_fragment_end:Cx,lightprobes_pars_fragment:Px,logdepthbuf_fragment:Ix,logdepthbuf_pars_fragment:Lx,logdepthbuf_pars_vertex:Dx,logdepthbuf_vertex:Nx,map_fragment:Ux,map_pars_fragment:Fx,map_particle_fragment:Ox,map_particle_pars_fragment:Bx,metalnessmap_fragment:zx,metalnessmap_pars_fragment:kx,morphinstance_vertex:Hx,morphcolor_vertex:Gx,morphnormal_vertex:Vx,morphtarget_pars_vertex:Wx,morphtarget_vertex:Xx,normal_fragment_begin:qx,normal_fragment_maps:Yx,normal_pars_fragment:$x,normal_pars_vertex:Zx,normal_vertex:Jx,normalmap_pars_fragment:Kx,clearcoat_normal_fragment_begin:Qx,clearcoat_normal_fragment_maps:jx,clearcoat_pars_fragment:ev,iridescence_pars_fragment:tv,opaque_fragment:nv,packing:iv,premultiplied_alpha_fragment:sv,project_vertex:rv,dithering_fragment:av,dithering_pars_fragment:ov,roughnessmap_fragment:lv,roughnessmap_pars_fragment:cv,shadowmap_pars_fragment:uv,shadowmap_pars_vertex:hv,shadowmap_vertex:dv,shadowmask_pars_fragment:fv,skinbase_vertex:pv,skinning_pars_vertex:mv,skinning_vertex:gv,skinnormal_vertex:_v,specularmap_fragment:xv,specularmap_pars_fragment:vv,tonemapping_fragment:yv,tonemapping_pars_fragment:Mv,transmission_fragment:Sv,transmission_pars_fragment:bv,uv_pars_fragment:Ev,uv_pars_vertex:Tv,uv_vertex:Av,worldpos_vertex:wv,background_vert:Rv,background_frag:Cv,backgroundCube_vert:Pv,backgroundCube_frag:Iv,cube_vert:Lv,cube_frag:Dv,depth_vert:Nv,depth_frag:Uv,distance_vert:Fv,distance_frag:Ov,equirect_vert:Bv,equirect_frag:zv,linedashed_vert:kv,linedashed_frag:Hv,meshbasic_vert:Gv,meshbasic_frag:Vv,meshlambert_vert:Wv,meshlambert_frag:Xv,meshmatcap_vert:qv,meshmatcap_frag:Yv,meshnormal_vert:$v,meshnormal_frag:Zv,meshphong_vert:Jv,meshphong_frag:Kv,meshphysical_vert:Qv,meshphysical_frag:jv,meshtoon_vert:ey,meshtoon_frag:ty,points_vert:ny,points_frag:iy,shadow_vert:sy,shadow_frag:ry,sprite_vert:ay,sprite_frag:oy},xl=class extends Ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Xo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Di(5,5,5),r=new Ui({name:"CubemapFromEquirect",uniforms:Xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:li,blending:kr});r.uniforms.tEquirect.value=t;let a=new ke(i,r),o=t.minFilter;return t.minFilter===Vr&&(t.minFilter=ai),new qa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Yu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new qa(1,10,null),this._boxMesh=new ke(new Di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ks||e.mapping===xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ym(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ym(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function $u(s,e,t){return new xl(s,{minFilter:Vr,generateMipmaps:e,type:hs,colorSpace:Fo,depthBuffer:t})}function ja(s,e,t){return new Ui({name:s,uniforms:e,vertexShader:Rt.cube_vert,fragmentShader:t,side:li,blending:kr,depthTest:!1,depthWrite:!1})}function qm(s){return ja(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ym(s){return ja(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ly=256,$m=256,cy=512,tf=class{constructor(e){this._cubeMapGenerator=new Yu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(ml(6/r),16),ly),o=Math.min(2*a,$m),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=$u(a,!1,!1),n.texture.minFilter=ai);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=uy());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Ks||e.mapping===xr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ml(i),$m),cy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$u(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function uy(){return ja("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var He={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Ds={basic:{uniforms:Kn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:Rt.meshbasic_vert,fragmentShader:Rt.meshbasic_frag},lambert:{uniforms:Kn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:Rt.meshlambert_vert,fragmentShader:Rt.meshlambert_frag},phong:{uniforms:Kn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphong_vert,fragmentShader:Rt.meshphong_frag},standard:{uniforms:Kn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag},toon:{uniforms:Kn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Et(0)}}]),vertexShader:Rt.meshtoon_vert,fragmentShader:Rt.meshtoon_frag},matcap:{uniforms:Kn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:Rt.meshmatcap_vert,fragmentShader:Rt.meshmatcap_frag},points:{uniforms:Kn([He.points,He.fog]),vertexShader:Rt.points_vert,fragmentShader:Rt.points_frag},dashed:{uniforms:Kn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rt.linedashed_vert,fragmentShader:Rt.linedashed_frag},depth:{uniforms:Kn([He.common,He.displacementmap]),vertexShader:Rt.depth_vert,fragmentShader:Rt.depth_frag},normal:{uniforms:Kn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:Rt.meshnormal_vert,fragmentShader:Rt.meshnormal_frag},sprite:{uniforms:Kn([He.sprite,He.fog]),vertexShader:Rt.sprite_vert,fragmentShader:Rt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rt.background_vert,fragmentShader:Rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:Rt.backgroundCube_vert,fragmentShader:Rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rt.cube_vert,fragmentShader:Rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rt.equirect_vert,fragmentShader:Rt.equirect_frag},distance:{uniforms:Kn([He.common,He.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rt.distance_vert,fragmentShader:Rt.distance_frag},shadow:{uniforms:Kn([He.lights,He.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:Rt.shadow_vert,fragmentShader:Rt.shadow_frag}};Ds.physical={uniforms:Kn([Ds.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag};var Xu={r:0,b:0,g:0},hy=new Gt,p0=new St;p0.set(-1,0,0,0,1,0,0,0,1);function dy(s,e,t,n,i,r){let a=new Et(0),o=i===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function g(A){let w=A.isScene===!0?A.background:null;if(w&&w.isTexture){let _=w.mapping;(_===Ks||_===xr||_===ol||_===ll)&&A.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(A):w=e.get(w)}return w}function m(A){let w=A.background,_=f.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(A,_));let S=A.backgroundBlurriness;if(_.texture!==w||_.version!==w.pmremVersion||_.blurriness!==S){let P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new tf(s)),_.renderTarget=p.fromTexture(w,S,_.renderTarget),_.texture!==w&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),w.addEventListener("dispose",_.onTextureDispose),_.texture=w),_.version=w.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function x(A){let w=!1,_=g(A);_===null?E(a,o):_&&_.isColor&&(E(_,1),w=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(A,w){let _=g(w);_&&_.isCubeTexture?(c===void 0&&(c=new ke(new Di(1,1,1),new Ui({name:"BackgroundCubeMaterial",uniforms:Xr(Ds.backgroundCube.uniforms),vertexShader:Ds.backgroundCube.vertexShader,fragmentShader:Ds.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hy.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(p0),c.material.toneMapped=Ut.getTransfer(_.colorSpace)!==Yt,(u!==_||d!==_.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,h=s.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ke(new Kt(2,2),new Ui({name:"BackgroundMaterial",uniforms:Xr(Ds.background.uniforms),vertexShader:Ds.background.vertexShader,fragmentShader:Ds.background.fragmentShader,side:_r,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ut.getTransfer(_.colorSpace)!==Yt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,h=s.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,w){A.getRGB(Xu,Wd(s)),t.buffers.color.setClear(Xu.r,Xu.g,Xu.b,w,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,w=1){a.set(A),o=w,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,E(a,o)},render:x,addToRenderList:M,dispose:y}}function fy(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,a=!1;function o(k,V,U,F,q){let $=!1,W=d(k,F,U,V);r!==W&&(r=W,c(r.object)),$=f(k,F,U,q),$&&p(k,F,U,q),q!==null&&e.update(q,s.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,y(k,V,U,F),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return s.createVertexArray()}function c(k){return s.bindVertexArray(k)}function u(k){return s.deleteVertexArray(k)}function d(k,V,U,F){let q=F.wireframe===!0,$=n[V.id];$===void 0&&($={},n[V.id]=$);let W=k.isInstancedMesh===!0?k.id:0,j=$[W];j===void 0&&(j={},$[W]=j);let K=j[U.id];K===void 0&&(K={},j[U.id]=K);let ie=K[q];return ie===void 0&&(ie=h(l()),K[q]=ie),ie}function h(k){let V=[],U=[],F=[];for(let q=0;q<t;q++)V[q]=0,U[q]=0,F[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:U,attributeDivisors:F,object:k,attributes:{},index:null}}function f(k,V,U,F){let q=r.attributes,$=V.attributes,W=0,j=U.getAttributes();for(let K in j)if(j[K].location>=0){let ge=q[K],me=$[K];if(me===void 0&&(K==="instanceMatrix"&&k.instanceMatrix&&(me=k.instanceMatrix),K==="instanceColor"&&k.instanceColor&&(me=k.instanceColor)),ge===void 0||ge.attribute!==me||me&&ge.data!==me.data)return!0;W++}return r.attributesNum!==W||r.index!==F}function p(k,V,U,F){let q={},$=V.attributes,W=0,j=U.getAttributes();for(let K in j)if(j[K].location>=0){let ge=$[K];ge===void 0&&(K==="instanceMatrix"&&k.instanceMatrix&&(ge=k.instanceMatrix),K==="instanceColor"&&k.instanceColor&&(ge=k.instanceColor));let me={};me.attribute=ge,ge&&ge.data&&(me.data=ge.data),q[K]=me,W++}r.attributes=q,r.attributesNum=W,r.index=F}function g(){let k=r.newAttributes;for(let V=0,U=k.length;V<U;V++)k[V]=0}function m(k){x(k,0)}function x(k,V){let U=r.newAttributes,F=r.enabledAttributes,q=r.attributeDivisors;U[k]=1,F[k]===0&&(s.enableVertexAttribArray(k),F[k]=1),q[k]!==V&&(s.vertexAttribDivisor(k,V),q[k]=V)}function M(){let k=r.newAttributes,V=r.enabledAttributes;for(let U=0,F=V.length;U<F;U++)V[U]!==k[U]&&(s.disableVertexAttribArray(U),V[U]=0)}function E(k,V,U,F,q,$,W){W===!0?s.vertexAttribIPointer(k,V,U,q,$):s.vertexAttribPointer(k,V,U,F,q,$)}function y(k,V,U,F){g();let q=F.attributes,$=U.getAttributes(),W=V.defaultAttributeValues;for(let j in $){let K=$[j];if(K.location>=0){let ie=q[j];if(ie===void 0&&(j==="instanceMatrix"&&k.instanceMatrix&&(ie=k.instanceMatrix),j==="instanceColor"&&k.instanceColor&&(ie=k.instanceColor)),ie!==void 0){let ge=ie.normalized,me=ie.itemSize,Je=e.get(ie);if(Je===void 0)continue;let N=Je.buffer,ye=Je.type,Be=Je.bytesPerElement,Xe=ye===s.INT||ye===s.UNSIGNED_INT||ie.gpuType===au;if(ie.isInterleavedBufferAttribute){let Pe=ie.data,Ye=Pe.isInterleavedBuffer===!0?Pe.stride:Pe.itemSize,Ct=ie.offset;if(Pe.isInstancedInterleavedBuffer||Pe.isInstancedBufferAttribute){for(let Qe=0;Qe<K.locationSize;Qe++)x(K.location+Qe,Pe.meshPerAttribute);k.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let Qe=0;Qe<K.locationSize;Qe++)m(K.location+Qe);s.bindBuffer(s.ARRAY_BUFFER,N);for(let Qe=0;Qe<K.locationSize;Qe++)E(K.location+Qe,me/K.locationSize,ye,ge,Ye*Be,(Ct+me/K.locationSize*Qe)*Be,Xe)}else{if(ie.isInstancedBufferAttribute){for(let Pe=0;Pe<K.locationSize;Pe++)x(K.location+Pe,ie.meshPerAttribute);k.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Pe=0;Pe<K.locationSize;Pe++)m(K.location+Pe);s.bindBuffer(s.ARRAY_BUFFER,N);for(let Pe=0;Pe<K.locationSize;Pe++)E(K.location+Pe,me/K.locationSize,ye,ge,me*Be,me/K.locationSize*Pe*Be,Xe)}}else if(W!==void 0){let ge=W[j];if(ge!==void 0)switch(ge.length){case 2:s.vertexAttrib2fv(K.location,ge);break;case 3:s.vertexAttrib3fv(K.location,ge);break;case 4:s.vertexAttrib4fv(K.location,ge);break;default:s.vertexAttrib1fv(K.location,ge)}}}}M()}function A(){P();for(let k in n){let V=n[k];for(let U in V){let F=V[U];for(let q in F){let $=F[q];for(let W in $)u($[W].object),delete $[W];delete F[q]}}delete n[k]}}function w(k){if(n[k.id]===void 0)return;let V=n[k.id];for(let U in V){let F=V[U];for(let q in F){let $=F[q];for(let W in $)u($[W].object),delete $[W];delete F[q]}}delete n[k.id]}function _(k){for(let V in n){let U=n[V];for(let F in U){let q=U[F];if(q[k.id]===void 0)continue;let $=q[k.id];for(let W in $)u($[W].object),delete $[W];delete q[k.id]}}}function S(k){for(let V in n){let U=n[V],F=k.isInstancedMesh===!0?k.id:0,q=U[F];if(q!==void 0){for(let $ in q){let W=q[$];for(let j in W)u(W[j].object),delete W[j];delete q[$]}delete U[F],Object.keys(U).length===0&&delete n[V]}}}function P(){C(),a=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function py(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function my(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==ds&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===hs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==vi&&_!==ci&&!S&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(mt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&mt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:y,maxSamples:A,samples:w}}function gy(s){let e=this,t=null,n=0,i=!1,r=!1,a=new gi,o=new St,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,x=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?u(null):c();else{let M=r?0:n,E=M*4,y=x.clippingState||null;l.value=y,y=u(p,h,E,f);for(let A=0;A!==E;++A)y[A]=t[A];x.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,p){let g=d!==null?d.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let x=f+g*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<x)&&(m=new Float32Array(x));for(let E=0,y=f;E!==g;++E,y+=4)a.copy(d[E]).applyMatrix4(M,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}var Zm=256,_y=3,xy=20,m0=256,g0=16,vy=3,yy=new z,My=new Et,Ka=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=yy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(My));let m=new qa(n,i,u);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,e.background=g,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zm,ml(e))}_fromTexture(e,t){e.mapping===Ks||e.mapping===xr?this._setSize(e.image.length===0?Zm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=$u(e,!1,!1),n=Math.log2(e)-_y;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$u(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Sy(),this._integrationMaterial=by());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/g0);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-vy)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(m0*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ey());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Sy(){return ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${m0}u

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
	`)}function by(){return ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:g0}},`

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
	`)}function Ey(){return ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xy}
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
	`)}function Ty(s){let e=new WeakMap,t=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===ol||f===ll)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let g=new xl(p.height);return g.fromEquirectangularTexture(s,h),e.set(h,g),h.addEventListener("dispose",c),o(g.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===ol||f===ll,g=f===Ks||f===xr;if(p||g){let m=t.get(h),x=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return n===null&&(n=new Ka(s)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let M=h.image;return p&&M&&M.height>0||g&&M&&l(M)?(n===null&&(n=new Ka(s)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===ol?h.mapping=Ks:f===ll&&(h.mapping=xr),h}function l(h){let f=0,p=6;for(let g=0;g<p;g++)h[g]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Ay(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ys("WebGLRenderer: "+n+" extension not supported."),i}}}function wy(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let g=r.get(p);g&&(e.remove(g),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,g){return i[g.id]!==void 0||(g.addEventListener("dispose",o),i[g.id]=new WeakRef(g),a.register(g,g.id,g),t.memory.geometries++),g}function u(p){let g=p.attributes;for(let m in g)e.update(g[m],s.ARRAY_BUFFER)}function d(p){let g=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let M=g!==null?g.count:m.count-1,E=m.count>=65535?Fa:Ua,y=new E(Math.ceil(M/3)*6,1),A=y.array;if(g!==null){let _=g.array;x=g.version;for(let S=0,P=0;S<M;S+=3){let C=_[S+0],k=_[S+1],V=_[S+2];A[P++]=C,A[P++]=k,A[P++]=k,A[P++]=V,A[P++]=V,A[P++]=C}}else{x=m.version;for(let _=0,S=0;_<M;_+=3){let P=_+0,C=_+1,k=_+2;A[S++]=P,A[S++]=C,A[S++]=C,A[S++]=k,A[S++]=k,A[S++]=P}}y.version=x;let w=r.get(p);w&&e.remove(w),r.set(p,y)}function h(p){let g=r.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in i){let g=i[p].deref();g!==void 0&&l(g)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function Ry(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){s.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(s.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let g=0;for(let m=0;m<f;m++)g+=h[m];t.update(g,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Cy(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:_t("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Py(s,e,t){let n=new WeakMap,i=new Zt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),g===!0&&(E=3);let y=o.attributes.position.count*E,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*A*4*d),_=new ko(w,y,A,d);_.type=ci,_.needsUpdate=!0;let S=E*4;for(let C=0;C<d;C++){let k=m[C],V=x[C],U=M[C],F=y*A*4*C;for(let q=0;q<k.count;q++){let $=q*S;f===!0&&(i.fromBufferAttribute(k,q),w[F+$+0]=i.x,w[F+$+1]=i.y,w[F+$+2]=i.z,w[F+$+3]=0),p===!0&&(i.fromBufferAttribute(V,q),w[F+$+4]=i.x,w[F+$+5]=i.y,w[F+$+6]=i.z,w[F+$+7]=0),g===!0&&(i.fromBufferAttribute(U,q),w[F+$+8]=i.x,w[F+$+9]=i.y,w[F+$+10]=i.z,w[F+$+11]=U.itemSize===4?i.w:1)}}h={count:d,texture:_,size:new Se(y,A)},n.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function Iy(s,e,t,n,i){let r=new WeakMap;function a(c){let u=i.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Ly={[Md]:"LINEAR_TONE_MAPPING",[Sd]:"REINHARD_TONE_MAPPING",[bd]:"CINEON_TONE_MAPPING",[Gr]:"ACES_FILMIC_TONE_MAPPING",[Td]:"AGX_TONE_MAPPING",[Ad]:"NEUTRAL_TONE_MAPPING",[Ed]:"CUSTOM_TONE_MAPPING"};function Dy(s,e,t,n,i,r){let a=new Ii(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Jt;u.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new wt([0,2,0,0,2,0],2));let d=new Hc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ke(u,d),f=new sl(-1,1,1,-1,0,1),p=null,g=null,m=!1,x,M=null,E=[],y=!1,A=performance.now();this.setSize=function(w,_){a.setSize(w,_),o!==null&&o.setSize(w,_),l!==null&&l.setSize(w,_);for(let S=0;S<E.length;S++){let P=E[S];P.setSize&&P.setSize(w,_)}},this.setEffects=function(w){E=w,y=E.length>0&&E[0].isRenderPass===!0;let _=a.width,S=a.height;E.length>0&&o===null&&(o=new Ii(_,S,{type:hs,depthBuffer:!1,stencilBuffer:!1}),l=new Ii(_,S,{type:hs,depthBuffer:!1,stencilBuffer:!1}));let P=i===!0&&E.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Zs(_,S),r===!0&&(c.format=Is,c.type=Wr)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<E.length;C++){let k=E[C];k.setSize&&k.setSize(_,S),P&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(w,_){if(m||w.toneMapping===Ps&&E.length===0)return!1;if(M=_,_!==null){let S=_.width,P=_.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return y===!1&&w.setRenderTarget(a),x=w.toneMapping,w.toneMapping=Ps,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=x,m=!0;let _=performance.now(),S=(_-A)/1e3;A=_;let P=a,C=o;for(let k=0;k<E.length;k++){let V=E[k];V.enabled!==!1&&(V.render(w,C,P,S),V.needsSwap!==!1&&(P=C,C=C===o?l:o))}if(p!==w.outputColorSpace||g!==w.toneMapping){p=w.outputColorSpace,g=w.toneMapping,d.defines={},Ut.getTransfer(p)===Yt&&(d.defines.SRGB_TRANSFER="");let k=Ly[g];k&&(d.defines[k]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(M),w.render(h,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var _0=new Fn,x0=new Zs(1,1),v0=new qo(1),y0=new ko,M0=new Nc,S0=new Xo,Jm=[],Km=[],Qm=new Float32Array(16),jm=new Float32Array(9),e0=new Float32Array(4);function eo(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Jm[i];if(r===void 0&&(r=new Float32Array(i),Jm[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function On(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Bn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Zu(s,e){let t=Km[e];t===void 0&&(t=new Int32Array(e),Km[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Ny(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Uy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;s.uniform2fv(this.addr,e),Bn(t,e)}}function Fy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(On(t,e))return;s.uniform3fv(this.addr,e),Bn(t,e)}}function Oy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;s.uniform4fv(this.addr,e),Bn(t,e)}}function By(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Bn(t,e)}else{if(On(t,n))return;e0.set(n),s.uniformMatrix2fv(this.addr,!1,e0),Bn(t,n)}}function zy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Bn(t,e)}else{if(On(t,n))return;jm.set(n),s.uniformMatrix3fv(this.addr,!1,jm),Bn(t,n)}}function ky(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Bn(t,e)}else{if(On(t,n))return;Qm.set(n),s.uniformMatrix4fv(this.addr,!1,Qm),Bn(t,n)}}function Hy(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Gy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;s.uniform2iv(this.addr,e),Bn(t,e)}}function Vy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;s.uniform3iv(this.addr,e),Bn(t,e)}}function Wy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;s.uniform4iv(this.addr,e),Bn(t,e)}}function Xy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function qy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;s.uniform2uiv(this.addr,e),Bn(t,e)}}function Yy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;s.uniform3uiv(this.addr,e),Bn(t,e)}}function $y(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;s.uniform4uiv(this.addr,e),Bn(t,e)}}function Ju(s){return s.version===0&&(s.compareFunction=Od,s.needsUpdate=!0),s}function Zy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Ju(x0):r=_0,t.setTexture2D(e||r,i)}function Jy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||M0,i)}function Ky(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Ju(v0):r=S0,t.setTextureCube(e||r,i)}function Qy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||y0,i)}function jy(s){switch(s){case 5126:return Ny;case 35664:return Uy;case 35665:return Fy;case 35666:return Oy;case 35674:return By;case 35675:return zy;case 35676:return ky;case 5124:case 35670:return Hy;case 35667:case 35671:return Gy;case 35668:case 35672:return Vy;case 35669:case 35673:return Wy;case 5125:return Xy;case 36294:return qy;case 36295:return Yy;case 36296:return $y;case 35678:case 36198:case 36298:case 36306:case 35682:return Zy;case 35679:case 36299:case 36307:return Jy;case 35680:case 36300:case 36308:case 36293:return Ky;case 36289:case 36303:case 36311:case 36292:return Qy}}function eM(s,e){s.uniform1fv(this.addr,e)}function tM(s,e){let t=eo(e,this.size,2);s.uniform2fv(this.addr,t)}function nM(s,e){let t=eo(e,this.size,3);s.uniform3fv(this.addr,t)}function iM(s,e){let t=eo(e,this.size,4);s.uniform4fv(this.addr,t)}function sM(s,e){let t=eo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function rM(s,e){let t=eo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function aM(s,e){let t=eo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function oM(s,e){s.uniform1iv(this.addr,e)}function lM(s,e){s.uniform2iv(this.addr,e)}function cM(s,e){s.uniform3iv(this.addr,e)}function uM(s,e){s.uniform4iv(this.addr,e)}function hM(s,e){s.uniform1uiv(this.addr,e)}function dM(s,e){s.uniform2uiv(this.addr,e)}function fM(s,e){s.uniform3uiv(this.addr,e)}function pM(s,e){s.uniform4uiv(this.addr,e)}function mM(s,e,t){let n=this.cache,i=e.length,r=Zu(t,i);On(n,r)||(s.uniform1iv(this.addr,r),Bn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Ju(x0):a=_0;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function gM(s,e,t){let n=this.cache,i=e.length,r=Zu(t,i);On(n,r)||(s.uniform1iv(this.addr,r),Bn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||M0,r[a])}function _M(s,e,t){let n=this.cache,i=e.length,r=Zu(t,i);On(n,r)||(s.uniform1iv(this.addr,r),Bn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Ju(v0):a=S0;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function xM(s,e,t){let n=this.cache,i=e.length,r=Zu(t,i);On(n,r)||(s.uniform1iv(this.addr,r),Bn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||y0,r[a])}function vM(s){switch(s){case 5126:return eM;case 35664:return tM;case 35665:return nM;case 35666:return iM;case 35674:return sM;case 35675:return rM;case 35676:return aM;case 5124:case 35670:return oM;case 35667:case 35671:return lM;case 35668:case 35672:return cM;case 35669:case 35673:return uM;case 5125:return hM;case 36294:return dM;case 36295:return fM;case 36296:return pM;case 35678:case 36198:case 36298:case 36306:case 35682:return mM;case 35679:case 36299:case 36307:return gM;case 35680:case 36300:case 36308:case 36293:return _M;case 36289:case 36303:case 36311:case 36292:return xM}}var nf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jy(t.type)}},sf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vM(t.type)}},rf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},jd=/(\w+)(\])?(\[|\.)?/g;function t0(s,e){s.seq.push(e),s.map[e.id]=e}function yM(s,e,t){let n=s.name,i=n.length;for(jd.lastIndex=0;;){let r=jd.exec(n),a=jd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){t0(t,c===void 0?new nf(o,s,e):new sf(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new rf(o),t0(t,d)),t=d}}}var Ja=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);yM(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function n0(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var MM=37297,SM=0;function bM(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var i0=new St;function EM(s){Ut._getMatrix(i0,Ut.workingColorSpace,s);let e=`mat3( ${i0.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(s)){case Oo:return[e,"LinearTransferOETF"];case Yt:return[e,"sRGBTransferOETF"];default:return mt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function s0(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+bM(s.getShaderSource(e),o)}else return r}function TM(s,e){let t=EM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var AM={[Md]:"Linear",[Sd]:"Reinhard",[bd]:"Cineon",[Gr]:"ACESFilmic",[Td]:"AgX",[Ad]:"Neutral",[Ed]:"Custom"};function wM(s,e){let t=AM[e];return t===void 0?(mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qu=new z;function RM(){Ut.getLuminanceCoefficients(qu);let s=qu.x.toFixed(4),e=qu.y.toFixed(4),t=qu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function CM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_l).join(`
`)}function PM(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function IM(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function _l(s){return s!==""}function r0(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function a0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var LM=/^[ \t]*#include +<([\w\d./]+)>/gm;function af(s){return s.replace(LM,DM)}function DM(s,e){let t=Rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return af(t)}var NM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function o0(s){return s.replace(NM,UM)}function UM(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function l0(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var FM={[al]:"SHADOWMAP_TYPE_PCF",[Ya]:"SHADOWMAP_TYPE_VSM"};function OM(s){return FM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var BM={[xr]:"ENVMAP_MODE_REFRACTION"};function zM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":BM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kM={[yd]:"ENVMAP_BLENDING_MULTIPLY",[Sm]:"ENVMAP_BLENDING_MIX",[bm]:"ENVMAP_BLENDING_ADD"};function HM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":kM[s.combine]||"ENVMAP_BLENDING_NONE"}function GM(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=OM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=zM(t),d=HM(t),h=CM(t),f=PM(r),p=i.createProgram(),g,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(_l).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(_l).join(`
`),m.length>0&&(m+=`
`)):(g=[l0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_l).join(`
`),m=[l0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ps?"#define TONE_MAPPING":"",t.toneMapping!==Ps?Rt.tonemapping_pars_fragment:"",t.toneMapping!==Ps?wM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Rt.colorspace_pars_fragment,TM("linearToOutputTexel",t.outputColorSpace),RM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_l).join(`
`)),a=af(a),a=r0(a,t),a=a0(a,t),o=af(o),o=r0(o,t),o=a0(o,t),a=o0(a),o=o0(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===zd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=x+g+a,E=x+m+o,y=n0(i,i.VERTEX_SHADER,M),A=n0(i,i.FRAGMENT_SHADER,E);i.attachShader(p,y),i.attachShader(p,A),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function w(C){if(s.debug.checkShaderErrors){let k=i.getProgramInfoLog(p)||"",V=i.getShaderInfoLog(y)||"",U=i.getShaderInfoLog(A)||"",F=k.trim(),q=V.trim(),$=U.trim(),W=!0,j=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,y,A);else{let K=s0(i,y,"vertex"),ie=s0(i,A,"fragment");_t("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+K+`
`+ie)}else F!==""?mt("WebGLProgram: Program Info Log:",F):(q===""||$==="")&&(j=!1);j&&(C.diagnostics={runnable:W,programLog:F,vertexShader:{log:q,prefix:g},fragmentShader:{log:$,prefix:m}})}i.deleteShader(y),i.deleteShader(A),_=new Ja(i,p),S=IM(i,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,MM)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=SM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=A,this}var VM=0,of=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lf(e),t.set(e,n)),n}},lf=class{constructor(e){this.id=VM++,this.code=e,this.usedTimes=0}};function WM(s){return s===vr||s===fl||s===pl}function XM(s,e,t,n,i,r){let a=new Ho,o=new of,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,S,P,C,k,V){let U=C.fog,F=k.geometry,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,W=e.get(_.envMap||q,$),j=h[_.type],K=n.precision;_.precision!==null&&(K=n.getMaxPrecision(_.precision),K!==_.precision&&mt("WebGLProgram.getParameters:",_.precision,"not supported, using",K,"instead."));let ie=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ge=ie!==void 0?ie.length:0,me=0;F.morphAttributes.position!==void 0&&(me=1),F.morphAttributes.normal!==void 0&&(me=2),F.morphAttributes.color!==void 0&&(me=3);let Je,N,ye,Be;if(j){let ze=Ds[j];Je=ze.vertexShader,N=ze.fragmentShader}else{Je=_.vertexShader,N=_.fragmentShader;let ze=o.getVertexShaderStage(_),xt=o.getFragmentShaderStage(_);o.update(_,ze,xt),ye=ze.id,Be=xt.id}let Xe=s.getRenderTarget(),Pe=s.state.buffers.depth.getReversed(),Ye=k.isInstancedMesh===!0,Ct=k.isBatchedMesh===!0,Qe=!!_.map,fe=!!_.matcap,se=!!W,X=se&&W.isPMREMTexture===!0,le=!!_.aoMap,re=!!_.lightMap,Ce=!!_.bumpMap&&_.wireframe===!1,xe=!!_.normalMap,Ue=!!_.displacementMap,Fe=!!_.emissiveMap,$e=!!_.metalnessMap,dt=!!_.roughnessMap,rt=_.anisotropy>0,H=_.clearcoat>0,zt=_.diffuseRoughness>0,yt=_.dispersion>0,Pt=_.retroreflectivity>0,we=_.iridescence>0,Ht=_.sheen>0,et=_.transmission>0,nt=rt&&!!_.anisotropyMap,I=H&&!!_.clearcoatMap,b=H&&!!_.clearcoatNormalMap,J=H&&!!_.clearcoatRoughnessMap,_e=zt&&!!_.diffuseRoughnessMap,ae=we&&!!_.iridescenceMap,Ie=we&&!!_.iridescenceThicknessMap,Le=Ht&&!!_.sheenColorMap,oe=Ht&&!!_.sheenRoughnessMap,Q=!!_.specularMap,be=!!_.specularColorMap,Ge=!!_.specularIntensityMap,O=et&&!!_.transmissionMap,te=et&&!!_.thicknessMap,he=!!_.gradientMap,Me=!!_.alphaMap,De=_.alphaTest>0,Ee=!!_.alphaHash,Ke=!!_.extensions,ue=Ps;_.toneMapped&&(Xe===null||Xe.isXRRenderTarget===!0)&&(ue=s.toneMapping);let at=X?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Ve={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:Je,fragmentShader:N,defines:_.defines,customVertexShaderID:ye,customFragmentShaderID:Be,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:K,batching:Ct,batchingColor:Ct&&k._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&k.instanceColor!==null,instancingMorph:Ye&&k.morphTexture!==null,outputColorSpace:Xe===null?s.outputColorSpace:Xe.isXRRenderTarget===!0?Xe.texture.colorSpace:Ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Qe,matcap:fe,envMap:se,envMapMode:se&&W.mapping,envMapPMREM:X,envMapMaxLod:X?at.length-1:null,envMapSize:X?at[0].width:null,aoMap:le,lightMap:re,bumpMap:Ce,normalMap:xe,displacementMap:Ue,emissiveMap:Fe,normalMapObjectSpace:xe&&_.normalMapType===Am,normalMapTangentSpace:xe&&_.normalMapType===Vu,packedNormalMap:xe&&_.normalMapType===Vu&&WM(_.normalMap.format),metalnessMap:$e,roughnessMap:dt,anisotropy:rt,anisotropyMap:nt,clearcoat:H,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:J,diffuseRoughness:zt,diffuseRoughnessMap:_e,dispersion:yt,retroreflection:Pt,iridescence:we,iridescenceMap:ae,iridescenceThicknessMap:Ie,sheen:Ht,sheenColorMap:Le,sheenRoughnessMap:oe,specularMap:Q,specularColorMap:be,specularIntensityMap:Ge,transmission:et,transmissionMap:O,thicknessMap:te,gradientMap:he,opaque:_.transparent===!1&&_.blending===$a&&_.alphaToCoverage===!1,alphaMap:Me,alphaTest:De,alphaHash:Ee,combine:_.combine,mapUv:Qe&&f(_.map.channel),aoMapUv:le&&f(_.aoMap.channel),lightMapUv:re&&f(_.lightMap.channel),bumpMapUv:Ce&&f(_.bumpMap.channel),normalMapUv:xe&&f(_.normalMap.channel),displacementMapUv:Ue&&f(_.displacementMap.channel),emissiveMapUv:Fe&&f(_.emissiveMap.channel),metalnessMapUv:$e&&f(_.metalnessMap.channel),roughnessMapUv:dt&&f(_.roughnessMap.channel),anisotropyMapUv:nt&&f(_.anisotropyMap.channel),clearcoatMapUv:I&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:oe&&f(_.sheenRoughnessMap.channel),specularMapUv:Q&&f(_.specularMap.channel),specularColorMapUv:be&&f(_.specularColorMap.channel),specularIntensityMapUv:Ge&&f(_.specularIntensityMap.channel),transmissionMapUv:O&&f(_.transmissionMap.channel),thicknessMapUv:te&&f(_.thicknessMap.channel),alphaMapUv:Me&&f(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(xe||rt),vertexNormals:!!F.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!F.attributes.uv&&(Qe||Me),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||F.attributes.normal===void 0&&xe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Pe,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:me,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(ze=>ze.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:ue,decodeVideoTexture:Qe&&_.map.isVideoTexture===!0&&Ut.getTransfer(_.map.colorSpace)===Yt,decodeVideoTextureEmissive:Fe&&_.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(_.emissiveMap.colorSpace)===Yt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===xi,flipSided:_.side===li,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ke&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&_.extensions.multiDraw===!0||Ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function g(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)S.push(P),S.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(S,_),x(S,_)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function x(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let S=h[_.type],P;if(S){let C=Ds[S];P=Vm.clone(C.uniforms)}else P=_.uniforms;return P}function E(_,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new GM(s,S,_,i),c.push(P),u.set(S,P)),P}function y(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:M,acquireProgram:E,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:w}}function qM(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function YM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function c0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function u0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,p,g,m,x){let M=s[e];return M===void 0?(M={id:h.id,object:h,geometry:f,material:p,materialVariant:a(h),groupOrder:g,renderOrder:h.renderOrder,z:m,group:x},s[e]=M):(M.id=h.id,M.object=h,M.geometry=f,M.material=p,M.materialVariant=a(h),M.groupOrder=g,M.renderOrder=h.renderOrder,M.z=m,M.group=x),e++,M}function l(h,f,p,g,m,x,M){M.reversedDepth===!0&&(m=-m);let E=o(h,f,p,g,m,x);p.transmission>0?n.push(E):p.transparent===!0?i.push(E):t.push(E)}function c(h,f,p,g,m,x){let M=o(h,f,p,g,m,x);p.transmission>0?n.unshift(M):p.transparent===!0?i.unshift(M):t.unshift(M)}function u(h,f){t.length>1&&t.sort(h||YM),n.length>1&&n.sort(f||c0),i.length>1&&i.sort(f||c0)}function d(){for(let h=e,f=s.length;h<f;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:u}}function $M(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new u0,s.set(n,[a])):i>=r.length?(a=new u0,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function ZM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Et};break;case"SpotLight":t={position:new z,direction:new z,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":t={color:new Et,position:new z,halfWidth:new z,halfHeight:new z};break}return s[e.id]=t,t}}}function JM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var KM=0;function QM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function jM(s){let e=new ZM,t=JM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,r=new Gt,a=new Gt;function o(c){let u=0,d=0,h=0,f=0,p=0,g=0,m=0,x=0,M=0,E=0,y=0,A=0,w=0,_=0,S=0,P=0;c.sort(QM);for(let k=0,V=c.length;k<V;k++){let U=c[k],F=U.color,q=U.intensity,$=U.distance,W=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===vr?W=U.shadow.map.texture:W=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=F.r*q,d+=F.g*q,h+=F.b*q;else if(U.isSunLight){let j=e.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let K=U.shadow,ie=t.get(U);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[p]=ie,n.sunShadowMap[p]=W;let ge=K.getViewportCount();for(let me=0;me<ge;me++)n.sunShadowMatrix[g+me]=K.getMatrix(me),n.sunShadowCascade[g+me]=K._cascadeData[me];g+=ge,p++}n.sun[f]=j,f++}else if(U.isDirectionalLight){let j=e.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let K=U.shadow,ie=t.get(U);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,n.directionalShadow[m]=ie,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=U.shadow.matrix,A++}n.directional[m]=j,m++}else if(U.isSpotLight){let j=e.get(U);j.position.setFromMatrixPosition(U.matrixWorld),j.color.copy(F).multiplyScalar(q),j.distance=$,j.coneCos=Math.cos(U.angle),j.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),j.decay=U.decay,n.spot[M]=j;let K=U.shadow;if(U.map&&(n.spotLightMap[S]=U.map,S++,K.updateMatrices(U),U.castShadow&&P++),n.spotLightMatrix[M]=K.matrix,U.castShadow){let ie=t.get(U);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,n.spotShadow[M]=ie,n.spotShadowMap[M]=W,_++}M++}else if(U.isRectAreaLight){let j=e.get(U);j.color.copy(F).multiplyScalar(q),j.halfWidth.set(U.width*.5,0,0),j.halfHeight.set(0,U.height*.5,0),n.rectArea[E]=j,E++}else if(U.isPointLight){let j=e.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),j.distance=U.distance,j.decay=U.decay,U.castShadow){let K=U.shadow,ie=t.get(U);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,ie.shadowCameraNear=K.camera.near,ie.shadowCameraFar=K.camera.far,n.pointShadow[x]=ie,n.pointShadowMap[x]=W,n.pointShadowMatrix[x]=U.shadow.matrix,w++}n.point[x]=j,x++}else if(U.isHemisphereLight){let j=e.get(U);j.skyColor.copy(U.color).multiplyScalar(q),j.groundColor.copy(U.groundColor).multiplyScalar(q),n.hemi[y]=j,y++}}E>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let C=n.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==x||C.spotLength!==M||C.rectAreaLength!==E||C.hemiLength!==y||C.numSunShadows!==p||C.numDirectionalShadows!==A||C.numPointShadows!==w||C.numSpotShadows!==_||C.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=E,n.point.length=x,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,C.sunLength=f,C.directionalLength=m,C.pointLength=x,C.spotLength=M,C.rectAreaLength=E,C.hemiLength=y,C.numSunShadows=p,C.numDirectionalShadows=A,C.numPointShadows=w,C.numSpotShadows=_,C.numSpotMaps=S,n.version=KM++)}function l(c,u){let d=0,h=0,f=0,p=0,g=0,m=0,x=u.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let y=c[M];if(y.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(x),d++}else if(y.isDirectionalLight){let A=n.directional[h];A.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(x),h++}else if(y.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(x),p++}else if(y.isRectAreaLight){let A=n.rectArea[g];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(x),a.identity(),r.copy(y.matrixWorld),r.premultiply(x),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(x),f++}else if(y.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:n}}function h0(s){let e=new jM(s),t=[],n=[],i=[];function r(d){u.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function e2(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new h0(s),e.set(i,[o])):r>=a.length?(o=new h0(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var t2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n2=`uniform sampler2D shadow_pass;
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
}`,i2=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],s2=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],d0=new Gt,gl=new z,ef=new z;function r2(s,e,t){let n=new hr,i=new Se,r=new Se,a=new Zt,o=new Gc,l=new Vc,c={},u=t.maxTextureSize,d={[_r]:li,[li]:_r,[xi]:xi},h=new Ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:t2,fragmentShader:n2}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new Jt;p.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ke(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=al;let x=this.type;this.render=function(w,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===im&&(mt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=al);let P=s.getRenderTarget(),C=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),V=s.state;V.setBlending(kr),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let U=x!==this.type;U&&_.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(q=>q.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,q=w.length;F<q;F++){let $=w[F],W=$.shadow;if(W===void 0){mt("WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let j=W.getFrameExtents();i.multiply(j),r.copy(W.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/j.x),i.x=r.x*j.x,W.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/j.y),i.y=r.y*j.y,W.mapSize.y=r.y));let K=s.state.buffers.depth.getReversed();if(W.camera._reversedDepth=K,W.map===null||U===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Ya){if($.isPointLight){mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Ii(i.x,i.y,{format:vr,type:hs,minFilter:ai,magFilter:ai,generateMipmaps:!1}),W.map.texture.name=$.name+".shadowMap",W.map.depthTexture=new Zs(i.x,i.y,ci),W.map.depthTexture.name=$.name+".shadowMapDepth",W.map.depthTexture.format=Ms,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=xn,W.map.depthTexture.magFilter=xn}else $.isPointLight?(W.map=new xl(i.x),W.map.depthTexture=new qo(i.x,us)):(W.map=new Ii(i.x,i.y),W.map.depthTexture=new Zs(i.x,i.y,us)),W.map.depthTexture.name=$.name+".shadowMap",W.map.depthTexture.format=Ms,this.type===al?(W.map.depthTexture.compareFunction=K?Fd:Ud,W.map.depthTexture.minFilter=ai,W.map.depthTexture.magFilter=ai):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=xn,W.map.depthTexture.magFilter=xn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==i.x||W.map.height!==i.y)&&W.map.setSize(i.x,i.y);let ie=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();$.isPointLight!==!0&&W.updateMatrices($,S);let ge=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:S.layers;for(let me=0;me<ie;me++){let Je=W.getCamera(me);if($.isPointLight){let N=W.camera,ye=W.matrix,Be=$.distance||N.far;Be!==N.far&&(N.far=Be,N.updateProjectionMatrix()),gl.setFromMatrixPosition($.matrixWorld),N.position.copy(gl),ef.copy(N.position),ef.add(i2[me]),N.up.copy(s2[me]),N.lookAt(ef),N.updateMatrixWorld(),ye.makeTranslation(-gl.x,-gl.y,-gl.z),d0.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),W._frustum.setFromProjectionMatrix(d0,N.coordinateSystem,N.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)s.setRenderTarget(W.map,me),s.clear();else{me===0&&(s.setRenderTarget(W.map),s.clear());let N=W.getViewport(me);a.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),V.viewport(a)}n=W.getFrustum(me),y(_,S,Je,$,ge,this.type)}W.isPointLightShadow!==!0&&this.type===Ya&&M(W,S),W.needsUpdate=!1}x=this.type,m.needsUpdate=!1,s.setRenderTarget(P,C,k)};function M(w,_){let S=e.update(g);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ii(i.x,i.y,{format:vr,type:hs}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(_,null,S,h,g,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(_,null,S,f,g,null)}function E(w,_,S,P){let C=null,k=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(k!==void 0)C=k;else if(C=S.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let V=C.uuid,U=_.uuid,F=c[V];F===void 0&&(F={},c[V]=F);let q=F[U];q===void 0&&(q=C.clone(),F[U]=q,_.addEventListener("dispose",A)),C=q}if(C.visible=_.visible,C.wireframe=_.wireframe,P===Ya?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:d[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let V=s.properties.get(C);V.light=S}return C}function y(w,_,S,P,C,k){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&k===Ya)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let F=e.update(w),q=w.material;if(Array.isArray(q)){let $=F.groups;for(let W=0,j=$.length;W<j;W++){let K=$[W],ie=q[K.materialIndex];if(ie&&ie.visible){let ge=E(w,ie,P,k);w.onBeforeShadow(s,w,_,S,F,ge,K),s.renderBufferDirect(S,null,F,ge,w,K),w.onAfterShadow(s,w,_,S,F,ge,K)}}}else if(q.visible){let $=E(w,q,P,k);w.onBeforeShadow(s,w,_,S,F,$,null),s.renderBufferDirect(S,null,F,$,w,null),w.onAfterShadow(s,w,_,S,F,$,null)}}let U=w.children;for(let F=0,q=U.length;F<q;F++)y(U[F],_,S,P,C,k)}function A(w){w.target.removeEventListener("dispose",A);for(let S in c){let P=c[S],C=w.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function a2(s,e){function t(){let O=!1,te=new Zt,he=null,Me=new Zt(0,0,0,0);return{setMask:function(De){he!==De&&!O&&(s.colorMask(De,De,De,De),he=De)},setLocked:function(De){O=De},setClear:function(De,Ee,Ke,ue,at){at===!0&&(De*=ue,Ee*=ue,Ke*=ue),te.set(De,Ee,Ke,ue),Me.equals(te)===!1&&(s.clearColor(De,Ee,Ke,ue),Me.copy(te))},reset:function(){O=!1,he=null,Me.set(-1,0,0,0)}}}function n(){let O=!1,te=!1,he=null,Me=null,De=null;return{setReversed:function(Ee){if(te!==Ee){let Ke=e.get("EXT_clip_control");Ee?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),te=Ee;let ue=De;De=null,this.setClear(ue)}},getReversed:function(){return te},setTest:function(Ee){Ee?Pe(s.DEPTH_TEST):Ye(s.DEPTH_TEST)},setMask:function(Ee){he!==Ee&&!O&&(s.depthMask(Ee),he=Ee)},setFunc:function(Ee){if(te&&(Ee=Fm[Ee]),Me!==Ee){switch(Ee){case Sc:s.depthFunc(s.NEVER);break;case bc:s.depthFunc(s.ALWAYS);break;case Ec:s.depthFunc(s.LESS);break;case Ra:s.depthFunc(s.LEQUAL);break;case Tc:s.depthFunc(s.EQUAL);break;case Ac:s.depthFunc(s.GEQUAL);break;case wc:s.depthFunc(s.GREATER);break;case Rc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Me=Ee}},setLocked:function(Ee){O=Ee},setClear:function(Ee){De!==Ee&&(De=Ee,te&&(Ee=1-Ee),s.clearDepth(Ee))},reset:function(){O=!1,he=null,Me=null,De=null,te=!1}}}function i(){let O=!1,te=null,he=null,Me=null,De=null,Ee=null,Ke=null,ue=null,at=null;return{setTest:function(Ve){O||(Ve?Pe(s.STENCIL_TEST):Ye(s.STENCIL_TEST))},setMask:function(Ve){te!==Ve&&!O&&(s.stencilMask(Ve),te=Ve)},setFunc:function(Ve,ze,xt){(he!==Ve||Me!==ze||De!==xt)&&(s.stencilFunc(Ve,ze,xt),he=Ve,Me=ze,De=xt)},setOp:function(Ve,ze,xt){(Ee!==Ve||Ke!==ze||ue!==xt)&&(s.stencilOp(Ve,ze,xt),Ee=Ve,Ke=ze,ue=xt)},setLocked:function(Ve){O=Ve},setClear:function(Ve){at!==Ve&&(s.clearStencil(Ve),at=Ve)},reset:function(){O=!1,te=null,he=null,Me=null,De=null,Ee=null,Ke=null,ue=null,at=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],g=null,m=!1,x=null,M=null,E=null,y=null,A=null,w=null,_=null,S=new Et(0,0,0),P=0,C=!1,k=null,V=null,U=null,F=null,q=null,$=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,j=0,K=s.getParameter(s.VERSION);K.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(K)[1]),W=j>=1):K.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),W=j>=2);let ie=null,ge={},me=s.getParameter(s.SCISSOR_BOX),Je=s.getParameter(s.VIEWPORT),N=new Zt().fromArray(me),ye=new Zt().fromArray(Je);function Be(O,te,he,Me){let De=new Uint8Array(4),Ee=s.createTexture();s.bindTexture(O,Ee),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ke=0;Ke<he;Ke++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(te,0,s.RGBA,1,1,Me,0,s.RGBA,s.UNSIGNED_BYTE,De):s.texImage2D(te+Ke,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,De);return Ee}let Xe={};Xe[s.TEXTURE_2D]=Be(s.TEXTURE_2D,s.TEXTURE_2D,1),Xe[s.TEXTURE_CUBE_MAP]=Be(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xe[s.TEXTURE_2D_ARRAY]=Be(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Xe[s.TEXTURE_3D]=Be(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Pe(s.DEPTH_TEST),a.setFunc(Ra),xe(!1),Ue(md),Pe(s.CULL_FACE),re(kr);function Pe(O){u[O]!==!0&&(s.enable(O),u[O]=!0)}function Ye(O){u[O]!==!1&&(s.disable(O),u[O]=!1)}function Ct(O,te){return O===s.FRAMEBUFFER?h[s.DRAW_FRAMEBUFFER]===te&&h[s.READ_FRAMEBUFFER]===te?!1:(s.bindFramebuffer(s.FRAMEBUFFER,te),h[s.DRAW_FRAMEBUFFER]=te,h[s.READ_FRAMEBUFFER]=te,!0):h[O]===te?!1:(s.bindFramebuffer(O,te),h[O]=te,!0)}function Qe(O){return O===s.FRAMEBUFFER&&(O=s.DRAW_FRAMEBUFFER),h[O]||null}function fe(O,te){let he=p,Me=!1;if(O){he=f.get(te),he===void 0&&(he=[],f.set(te,he));let De=O.textures;if(he.length!==De.length||he[0]!==s.COLOR_ATTACHMENT0){for(let Ee=0,Ke=De.length;Ee<Ke;Ee++)he[Ee]=s.COLOR_ATTACHMENT0+Ee;he.length=De.length,Me=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,Me=!0);Me&&s.drawBuffers(he)}function se(O){return g!==O?(s.useProgram(O),g=O,!0):!1}let X={[Hr]:s.FUNC_ADD,[rm]:s.FUNC_SUBTRACT,[am]:s.FUNC_REVERSE_SUBTRACT};X[om]=s.MIN,X[lm]=s.MAX;let le={[cm]:s.ZERO,[um]:s.ONE,[hm]:s.SRC_COLOR,[xd]:s.SRC_ALPHA,[_m]:s.SRC_ALPHA_SATURATE,[mm]:s.DST_COLOR,[fm]:s.DST_ALPHA,[dm]:s.ONE_MINUS_SRC_COLOR,[vd]:s.ONE_MINUS_SRC_ALPHA,[gm]:s.ONE_MINUS_DST_COLOR,[pm]:s.ONE_MINUS_DST_ALPHA,[xm]:s.CONSTANT_COLOR,[vm]:s.ONE_MINUS_CONSTANT_COLOR,[ym]:s.CONSTANT_ALPHA,[Mm]:s.ONE_MINUS_CONSTANT_ALPHA};function re(O,te,he,Me,De,Ee,Ke,ue,at,Ve){if(O===kr){m===!0&&(Ye(s.BLEND),m=!1);return}if(m===!1&&(Pe(s.BLEND),m=!0),O!==sm){if(O!==x||Ve!==C){if((M!==Hr||A!==Hr)&&(s.blendEquation(s.FUNC_ADD),M=Hr,A=Hr),Ve)switch(O){case $a:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ji:s.blendFunc(s.ONE,s.ONE);break;case gd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _d:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:_t("WebGLState: Invalid blending: ",O);break}else switch(O){case $a:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ji:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case gd:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _d:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",O);break}E=null,y=null,w=null,_=null,S.set(0,0,0),P=0,x=O,C=Ve}return}De=De||te,Ee=Ee||he,Ke=Ke||Me,(te!==M||De!==A)&&(s.blendEquationSeparate(X[te],X[De]),M=te,A=De),(he!==E||Me!==y||Ee!==w||Ke!==_)&&(s.blendFuncSeparate(le[he],le[Me],le[Ee],le[Ke]),E=he,y=Me,w=Ee,_=Ke),(ue.equals(S)===!1||at!==P)&&(s.blendColor(ue.r,ue.g,ue.b,at),S.copy(ue),P=at),x=O,C=!1}function Ce(O,te){O.side===xi?Ye(s.CULL_FACE):Pe(s.CULL_FACE);let he=O.side===li;te&&(he=!he),xe(he),O.blending===$a&&O.transparent===!1?re(kr):re(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Me=O.stencilWrite;o.setTest(Me),Me&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),$e(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Pe(s.SAMPLE_ALPHA_TO_COVERAGE):Ye(s.SAMPLE_ALPHA_TO_COVERAGE)}function xe(O){k!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),k=O)}function Ue(O){O!==tm?(Pe(s.CULL_FACE),O!==V&&(O===md?s.cullFace(s.BACK):O===nm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ye(s.CULL_FACE),V=O}function Fe(O){O!==U&&(W&&s.lineWidth(O),U=O)}function $e(O,te,he){O?(Pe(s.POLYGON_OFFSET_FILL),(F!==te||q!==he)&&(F=te,q=he,a.getReversed()&&(te=-te,he=-he),s.polygonOffset(te,he))):Ye(s.POLYGON_OFFSET_FILL)}function dt(O){O?Pe(s.SCISSOR_TEST):Ye(s.SCISSOR_TEST)}function rt(O){O===void 0&&(O=s.TEXTURE0+$-1),ie!==O&&(s.activeTexture(O),ie=O)}function H(O,te,he){he===void 0&&(ie===null?he=s.TEXTURE0+$-1:he=ie);let Me=ge[he];Me===void 0&&(Me={type:void 0,texture:void 0},ge[he]=Me),(Me.type!==O||Me.texture!==te)&&(ie!==he&&(s.activeTexture(he),ie=he),s.bindTexture(O,te||Xe[O]),Me.type=O,Me.texture=te)}function zt(){let O=ge[ie];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function yt(){try{s.compressedTexImage2D(...arguments)}catch(O){_t("WebGLState:",O)}}function Pt(){try{s.compressedTexImage3D(...arguments)}catch(O){_t("WebGLState:",O)}}function we(){try{s.texSubImage2D(...arguments)}catch(O){_t("WebGLState:",O)}}function Ht(){try{s.texSubImage3D(...arguments)}catch(O){_t("WebGLState:",O)}}function et(){try{s.compressedTexSubImage2D(...arguments)}catch(O){_t("WebGLState:",O)}}function nt(){try{s.compressedTexSubImage3D(...arguments)}catch(O){_t("WebGLState:",O)}}function I(){try{s.texStorage2D(...arguments)}catch(O){_t("WebGLState:",O)}}function b(){try{s.texStorage3D(...arguments)}catch(O){_t("WebGLState:",O)}}function J(){try{s.texImage2D(...arguments)}catch(O){_t("WebGLState:",O)}}function _e(){try{s.texImage3D(...arguments)}catch(O){_t("WebGLState:",O)}}function ae(O){return d[O]!==void 0?d[O]:s.getParameter(O)}function Ie(O,te){d[O]!==te&&(s.pixelStorei(O,te),d[O]=te)}function Le(O){N.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),N.copy(O))}function oe(O){ye.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),ye.copy(O))}function Q(O,te){let he=c.get(te);he===void 0&&(he=new WeakMap,c.set(te,he));let Me=he.get(O);Me===void 0&&(Me=s.getUniformBlockIndex(te,O.name),s.uniformBlockBinding(te,Me,Me),he.set(O,Me))}function be(O,te,he){let De=c.get(te).get(O);l[De]!==he&&(s.bindBufferBase(s.UNIFORM_BUFFER,De,he),l[De]=he)}function Ge(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},ie=null,ge={},h={},l={},f=new WeakMap,p=[],g=null,m=!1,x=null,M=null,E=null,y=null,A=null,w=null,_=null,S=new Et(0,0,0),P=0,C=!1,k=null,V=null,U=null,F=null,q=null,N.set(0,0,s.canvas.width,s.canvas.height),ye.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Pe,disable:Ye,bindFramebuffer:Ct,getBoundFramebuffer:Qe,drawBuffers:fe,useProgram:se,setBlending:re,setMaterial:Ce,setFlipSided:xe,setCullFace:Ue,setLineWidth:Fe,setPolygonOffset:$e,setScissorTest:dt,activeTexture:rt,bindTexture:H,unbindTexture:zt,compressedTexImage2D:yt,compressedTexImage3D:Pt,texImage2D:J,texImage3D:_e,pixelStorei:Ie,getParameter:ae,updateUBOMapping:Q,uniformBlockBinding:be,texStorage2D:I,texStorage3D:b,texSubImage2D:we,texSubImage3D:Ht,compressedTexSubImage2D:et,compressedTexSubImage3D:nt,scissor:Le,viewport:oe,reset:Ge}}function o2(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,g=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,b){return m?new OffscreenCanvas(I,b):Bo("canvas")}function M(I,b,J){let _e=1,ae=nt(I);if((ae.width>J||ae.height>J)&&(_e=J/Math.max(ae.width,ae.height)),_e<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Ie=Math.floor(_e*ae.width),Le=Math.floor(_e*ae.height);h===void 0&&(h=x(Ie,Le));let oe=b?x(Ie,Le):h;return oe.width=Ie,oe.height=Le,oe.getContext("2d").drawImage(I,0,0,Ie,Le),mt("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Ie+"x"+Le+")."),oe}else return"data"in I&&mt("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),I;return I}function E(I){return I.type===ci&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function y(I){s.generateMipmap(I)}function A(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(I,b,J,_e,ae,Ie=!1){if(I!==null){if(s[I]!==void 0)return s[I];mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Le;_e&&(Le=e.get("EXT_texture_norm16"),Le||mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=b;if(b===s.RED&&(J===s.FLOAT&&(oe=s.R32F),J===s.HALF_FLOAT&&(oe=s.R16F),J===s.UNSIGNED_BYTE&&(oe=s.R8),J===s.UNSIGNED_SHORT&&Le&&(oe=Le.R16_EXT),J===s.SHORT&&Le&&(oe=Le.R16_SNORM_EXT)),b===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(oe=s.R8UI),J===s.UNSIGNED_SHORT&&(oe=s.R16UI),J===s.UNSIGNED_INT&&(oe=s.R32UI),J===s.BYTE&&(oe=s.R8I),J===s.SHORT&&(oe=s.R16I),J===s.INT&&(oe=s.R32I)),b===s.RG&&(J===s.FLOAT&&(oe=s.RG32F),J===s.HALF_FLOAT&&(oe=s.RG16F),J===s.UNSIGNED_BYTE&&(oe=s.RG8),J===s.UNSIGNED_SHORT&&Le&&(oe=Le.RG16_EXT),J===s.SHORT&&Le&&(oe=Le.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(oe=s.RG8UI),J===s.UNSIGNED_SHORT&&(oe=s.RG16UI),J===s.UNSIGNED_INT&&(oe=s.RG32UI),J===s.BYTE&&(oe=s.RG8I),J===s.SHORT&&(oe=s.RG16I),J===s.INT&&(oe=s.RG32I)),b===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(oe=s.RGB8UI),J===s.UNSIGNED_SHORT&&(oe=s.RGB16UI),J===s.UNSIGNED_INT&&(oe=s.RGB32UI),J===s.BYTE&&(oe=s.RGB8I),J===s.SHORT&&(oe=s.RGB16I),J===s.INT&&(oe=s.RGB32I)),b===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(oe=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(oe=s.RGBA16UI),J===s.UNSIGNED_INT&&(oe=s.RGBA32UI),J===s.BYTE&&(oe=s.RGBA8I),J===s.SHORT&&(oe=s.RGBA16I),J===s.INT&&(oe=s.RGBA32I)),b===s.RGB&&(J===s.UNSIGNED_SHORT&&Le&&(oe=Le.RGB16_EXT),J===s.SHORT&&Le&&(oe=Le.RGB16_SNORM_EXT),J===s.UNSIGNED_INT_5_9_9_9_REV&&(oe=s.RGB9_E5),J===s.UNSIGNED_INT_10F_11F_11F_REV&&(oe=s.R11F_G11F_B10F)),b===s.RGBA){let Q=Ie?Oo:Ut.getTransfer(ae);J===s.FLOAT&&(oe=s.RGBA32F),J===s.HALF_FLOAT&&(oe=s.RGBA16F),J===s.UNSIGNED_BYTE&&(oe=Q===Yt?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT&&Le&&(oe=Le.RGBA16_EXT),J===s.SHORT&&Le&&(oe=Le.RGBA16_SNORM_EXT),J===s.UNSIGNED_SHORT_4_4_4_4&&(oe=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(oe=s.RGB5_A1)}return(oe===s.R16F||oe===s.R32F||oe===s.RG16F||oe===s.RG32F||oe===s.RGBA16F||oe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function _(I,b){let J;return I?b===null||b===us||b===Wr?J=s.DEPTH24_STENCIL8:b===ci?J=s.DEPTH32F_STENCIL8:b===Za&&(J=s.DEPTH24_STENCIL8,mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===us||b===Wr?J=s.DEPTH_COMPONENT24:b===ci?J=s.DEPTH_COMPONENT32F:b===Za&&(J=s.DEPTH_COMPONENT16),J}function S(I,b){return E(I)===!0||I.isFramebufferTexture&&I.minFilter!==xn&&I.minFilter!==ai?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function P(I){let b=new WeakRef(I);n.get(I).__ref=b,p.add(b),g.register(I,b,b)}function C(I){let b=n.get(I).__ref;b!==void 0&&(p.delete(b),g.unregister(b))}function k(I){U(I.target)}function V(I){F(I.target)}function U(I){I.removeEventListener("dispose",k),C(I),$(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&d.delete(I)}function F(I){I.removeEventListener("dispose",V),C(I),j(I)}function q(){for(let I of p){let b=I.deref();b!==void 0&&(b.isRenderTarget===!0?F(b):U(b))}p.clear(),d.clear()}function $(I){let b=n.get(I);if(b.__webglInit===void 0)return;let J=I.source,_e=f.get(J);if(_e){let ae=_e[b.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&W(I),Object.keys(_e).length===0&&f.delete(J)}n.remove(I)}function W(I){let b=n.get(I);s.deleteTexture(b.__webglTexture);let J=I.source,_e=f.get(J);delete _e[b.__cacheKey],a.memory.textures--}function j(I){let b=n.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();let J=I.depthTexture;if(J&&J.renderTarget===I&&U(J),I.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(b.__webglFramebuffer[ae]))for(let Ie=0;Ie<b.__webglFramebuffer[ae].length;Ie++)s.deleteFramebuffer(b.__webglFramebuffer[ae][Ie]);else s.deleteFramebuffer(b.__webglFramebuffer[ae]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[ae])}else{if(Array.isArray(b.__webglFramebuffer))for(let ae=0;ae<b.__webglFramebuffer.length;ae++)s.deleteFramebuffer(b.__webglFramebuffer[ae]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ae=0;ae<b.__webglColorRenderbuffer.length;ae++)b.__webglColorRenderbuffer[ae]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[ae]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let _e=I.textures;for(let ae=0,Ie=_e.length;ae<Ie;ae++){let Le=n.get(_e[ae]);Le.__webglTexture&&(s.deleteTexture(Le.__webglTexture),a.memory.textures--),n.remove(_e[ae])}n.remove(I)}let K=0;function ie(){K=0}function ge(){return K}function me(I){K=I}function Je(){let I=K;return I>=i.maxTextures&&mt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+i.maxTextures),K+=1,I}function N(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function ye(I,b){let J=n.get(I);if(I.isVideoTexture&&Ht(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&J.__version!==I.version){let _e=I.image;if(_e===null)mt("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)mt("WebGLRenderer: Texture marked for update but image is incomplete");else{re(J,I,b);return}}else I.isExternalTexture&&(J.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+b)}function Be(I,b){let J=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){re(J,I,b);return}else I.isExternalTexture&&(J.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+b)}function Xe(I,b){let J=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){re(J,I,b);return}t.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+b)}function Pe(I,b){let J=n.get(I);if(I.version>0&&J.__version!==I.version){Ce(J,I,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+b)}let Ye={[Cc]:s.REPEAT,[vs]:s.CLAMP_TO_EDGE,[Pc]:s.MIRRORED_REPEAT},Ct={[xn]:s.NEAREST,[ru]:s.NEAREST_MIPMAP_NEAREST,[Rd]:s.NEAREST_MIPMAP_LINEAR,[ai]:s.LINEAR,[Em]:s.LINEAR_MIPMAP_NEAREST,[Vr]:s.LINEAR_MIPMAP_LINEAR},Qe={[Rm]:s.NEVER,[Od]:s.ALWAYS,[Cm]:s.LESS,[Ud]:s.LEQUAL,[Pm]:s.EQUAL,[Fd]:s.GEQUAL,[Im]:s.GREATER,[Lm]:s.NOTEQUAL};function fe(I,b){let J=b.magFilter,_e=b.minFilter;if(b.type===ci&&b.format!==Ms&&b.format!==Is&&e.has("OES_texture_float_linear")===!1&&((J!==xn||_e!==xn&&_e!==ru)&&ys("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=xn,_e=_e!==xn&&_e!==ai&&b.mipmaps.length>0?ru:xn),s.texParameteri(I,s.TEXTURE_WRAP_S,Ye[b.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,Ye[b.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,Ye[b.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,Ct[J]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,Ct[_e]),b.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Qe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===xn||b.minFilter!==Rd&&b.minFilter!==Vr||b.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function se(I,b){let J=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",k),P(b));let _e=b.source,ae=f.get(_e);ae===void 0&&(ae={},f.set(_e,ae));let Ie=N(b);if(Ie!==I.__cacheKey){ae[Ie]===void 0&&(ae[Ie]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ae[Ie].usedTimes++;let Le=ae[I.__cacheKey];Le!==void 0&&(ae[I.__cacheKey].usedTimes--,Le.usedTimes===0&&W(b)),I.__cacheKey=Ie,I.__webglTexture=ae[Ie].texture}return J}function X(I,b,J){return Math.floor(Math.floor(I/J)/b)}function le(I,b,J,_e){let Ie=I.updateRanges;if(Ie.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,J,_e,b.data);else{Ie.sort((Ge,O)=>Ge.start-O.start);let Le=0;for(let Ge=1;Ge<Ie.length;Ge++){let O=Ie[Le],te=Ie[Ge],he=O.start+O.count,Me=X(te.start,b.width,4),De=X(O.start,b.width,4);te.start<=he+1&&Me===De&&X(te.start+te.count-1,b.width,4)===Me?O.count=Math.max(O.count,te.start+te.count-O.start):(++Le,Ie[Le]=te)}Ie.length=Le+1;let oe=t.getParameter(s.UNPACK_ROW_LENGTH),Q=t.getParameter(s.UNPACK_SKIP_PIXELS),be=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let Ge=0,O=Ie.length;Ge<O;Ge++){let te=Ie[Ge],he=Math.floor(te.start/4),Me=Math.ceil(te.count/4),De=he%b.width,Ee=Math.floor(he/b.width),Ke=Me,ue=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,De),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(s.TEXTURE_2D,0,De,Ee,Ke,ue,J,_e,b.data)}I.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,oe),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(s.UNPACK_SKIP_ROWS,be)}}function re(I,b,J){let _e=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(_e=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(_e=s.TEXTURE_3D);let ae=se(I,b),Ie=b.source;t.bindTexture(_e,I.__webglTexture,s.TEXTURE0+J);let Le=n.get(Ie);if(Ie.version!==Le.__version||ae===!0){if(t.activeTexture(s.TEXTURE0+J),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ue=Ut.getPrimaries(Ut.workingColorSpace),at=b.colorSpace===Qs?null:Ut.getPrimaries(b.colorSpace),Ve=b.colorSpace===Qs||ue===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=M(b.image,!1,i.maxTextureSize);Q=et(b,Q);let be=r.convert(b.format,b.colorSpace),Ge=r.convert(b.type),O=w(b.internalFormat,be,Ge,b.normalized,b.colorSpace,b.isVideoTexture);fe(_e,b);let te,he=b.mipmaps,Me=b.isVideoTexture!==!0,De=Le.__version===void 0||ae===!0,Ee=Ie.dataReady,Ke=S(b,Q);if(b.isDepthTexture)O=_(b.format===Is,b.type),De&&(Me?t.texStorage2D(s.TEXTURE_2D,1,O,Q.width,Q.height):t.texImage2D(s.TEXTURE_2D,0,O,Q.width,Q.height,0,be,Ge,null));else if(b.isDataTexture)if(he.length>0){Me&&De&&t.texStorage2D(s.TEXTURE_2D,Ke,O,he[0].width,he[0].height);for(let ue=0,at=he.length;ue<at;ue++)te=he[ue],Me?Ee&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,te.width,te.height,be,Ge,te.data):t.texImage2D(s.TEXTURE_2D,ue,O,te.width,te.height,0,be,Ge,te.data);b.generateMipmaps=!1}else Me?(De&&t.texStorage2D(s.TEXTURE_2D,Ke,O,Q.width,Q.height),Ee&&le(b,Q,be,Ge)):t.texImage2D(s.TEXTURE_2D,0,O,Q.width,Q.height,0,be,Ge,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Me&&De&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ke,O,he[0].width,he[0].height,Q.depth);for(let ue=0,at=he.length;ue<at;ue++)if(te=he[ue],b.format!==ds)if(be!==null)if(Me){if(Ee)if(b.layerUpdates.size>0){let Ve=Yd(te.width,te.height,b.format,b.type);for(let ze of b.layerUpdates){let xt=te.data.subarray(ze*Ve/te.data.BYTES_PER_ELEMENT,(ze+1)*Ve/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,ze,te.width,te.height,1,be,xt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,te.width,te.height,Q.depth,be,te.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ue,O,te.width,te.height,Q.depth,0,te.data,0,0);else mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Ee&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,te.width,te.height,Q.depth,be,Ge,te.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ue,O,te.width,te.height,Q.depth,0,be,Ge,te.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Me&&De&&t.texStorage2D(s.TEXTURE_2D,Ke,O,he[0].width,he[0].height);for(let ue=0,at=he.length;ue<at;ue++)te=he[ue],b.format!==ds?be!==null?Me?Ee&&t.compressedTexSubImage2D(s.TEXTURE_2D,ue,0,0,te.width,te.height,be,te.data):t.compressedTexImage2D(s.TEXTURE_2D,ue,O,te.width,te.height,0,te.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Ee&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,te.width,te.height,be,Ge,te.data):t.texImage2D(s.TEXTURE_2D,ue,O,te.width,te.height,0,be,Ge,te.data)}else if(b.isDataArrayTexture)if(Me){if(De&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ke,O,Q.width,Q.height,Q.depth),Ee)if(b.layerUpdates.size>0){let ue=Yd(Q.width,Q.height,b.format,b.type);for(let at of b.layerUpdates){let Ve=Q.data.subarray(at*ue/Q.data.BYTES_PER_ELEMENT,(at+1)*ue/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,at,Q.width,Q.height,1,be,Ge,Ve)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,be,Ge,Q.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,O,Q.width,Q.height,Q.depth,0,be,Ge,Q.data);else if(b.isData3DTexture)Me?(De&&t.texStorage3D(s.TEXTURE_3D,Ke,O,Q.width,Q.height,Q.depth),Ee&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,be,Ge,Q.data)):t.texImage3D(s.TEXTURE_3D,0,O,Q.width,Q.height,Q.depth,0,be,Ge,Q.data);else if(b.isFramebufferTexture){if(De)if(Me)t.texStorage2D(s.TEXTURE_2D,Ke,O,Q.width,Q.height);else{let ue=Q.width,at=Q.height;for(let Ve=0;Ve<Ke;Ve++)t.texImage2D(s.TEXTURE_2D,Ve,O,ue,at,0,be,Ge,null),ue>>=1,at>>=1}}else if(b.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ue=s.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ue){ue.appendChild(Q),d.add(b),ue.onpaint=xt=>{let Wt=xt.changedElements;for(let nn of d)Wt.includes(nn.image)&&(nn.needsUpdate=!0)},ue.requestPaint();return}let at;try{at=ue.getElementImageDefaultSize(Q)}catch(xt){if(xt.name!=="InvalidStateError")throw xt;ue.requestPaint();return}let Ve=Math.ceil(at.width),ze=Math.ceil(at.height);if(Ve===0||ze===0)return;(De||I.__width!==Ve||I.__height!==ze)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ve,ze,0,s.RGBA,s.UNSIGNED_BYTE,null),I.__width=Ve,I.__height=ze),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Q,{width:Ve,height:ze}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(he.length>0){if(Me&&De){let ue=nt(he[0]);t.texStorage2D(s.TEXTURE_2D,Ke,O,ue.width,ue.height)}for(let ue=0,at=he.length;ue<at;ue++)te=he[ue],Me?Ee&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,be,Ge,te):t.texImage2D(s.TEXTURE_2D,ue,O,be,Ge,te);b.generateMipmaps=!1}else if(Me){if(De){let ue=nt(Q);t.texStorage2D(s.TEXTURE_2D,Ke,O,ue.width,ue.height)}Ee&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,be,Ge,Q)}else t.texImage2D(s.TEXTURE_2D,0,O,be,Ge,Q);E(b)&&b.mipmapsAutoUpdate===!0&&y(_e),Le.__version=Ie.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Ce(I,b,J){if(b.image.length!==6)return;let _e=se(I,b),ae=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+J);let Ie=n.get(ae);if(ae.version!==Ie.__version||_e===!0){t.activeTexture(s.TEXTURE0+J);let Le=Ut.getPrimaries(Ut.workingColorSpace),oe=b.colorSpace===Qs?null:Ut.getPrimaries(b.colorSpace),Q=b.colorSpace===Qs||Le===oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let be=b.isCompressedTexture||b.image[0].isCompressedTexture,Ge=b.image[0]&&b.image[0].isDataTexture,O=[];for(let ze=0;ze<6;ze++)!be&&!Ge?O[ze]=M(b.image[ze],!0,i.maxCubemapSize):O[ze]=Ge?b.image[ze].image:b.image[ze],O[ze]=et(b,O[ze]);let te=O[0],he=r.convert(b.format,b.colorSpace),Me=r.convert(b.type),De=w(b.internalFormat,he,Me,b.normalized,b.colorSpace),Ee=b.isVideoTexture!==!0,Ke=Ie.__version===void 0||_e===!0,ue=ae.dataReady,at=S(b,te);fe(s.TEXTURE_CUBE_MAP,b);let Ve;if(b.isDepthTexture){if(De=_(b.format===Is,b.type),Ke)if(Ee)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,De,te.width,te.height);else for(let ze=0;ze<6;ze++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,De,te.width,te.height,0,he,Me,null)}else if(be){Ee&&Ke&&t.texStorage2D(s.TEXTURE_CUBE_MAP,at,De,te.width,te.height);for(let ze=0;ze<6;ze++){Ve=O[ze].mipmaps;for(let xt=0;xt<Ve.length;xt++){let Wt=Ve[xt];b.format!==ds?he!==null?Ee?ue&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt,0,0,Wt.width,Wt.height,he,Wt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt,De,Wt.width,Wt.height,0,Wt.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt,0,0,Wt.width,Wt.height,he,Me,Wt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt,De,Wt.width,Wt.height,0,he,Me,Wt.data)}}}else{if(Ve=b.mipmaps,Ee&&Ke){Ve.length>0&&at++;let ze=nt(O[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,at,De,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(Ge){Ee?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,O[ze].width,O[ze].height,he,Me,O[ze].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,De,O[ze].width,O[ze].height,0,he,Me,O[ze].data);for(let xt=0;xt<Ve.length;xt++){let nn=Ve[xt].image[ze].image;Ee?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt+1,0,0,nn.width,nn.height,he,Me,nn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt+1,De,nn.width,nn.height,0,he,Me,nn.data)}}else{Ee?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,he,Me,O[ze]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,De,he,Me,O[ze]);for(let xt=0;xt<Ve.length;xt++){let Wt=Ve[xt];Ee?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt+1,0,0,he,Me,Wt.image[ze]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt+1,De,he,Me,Wt.image[ze])}}}E(b)&&b.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),Ie.__version=ae.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function xe(I,b,J,_e,ae,Ie){let Le=r.convert(J.format,J.colorSpace),oe=r.convert(J.type),Q=w(J.internalFormat,Le,oe,J.normalized,J.colorSpace),be=n.get(b),Ge=n.get(J);if(Ge.__renderTarget=b,!be.__hasExternalTextures){let O=Math.max(1,b.width>>Ie),te=Math.max(1,b.height>>Ie);ae===s.TEXTURE_3D||ae===s.TEXTURE_2D_ARRAY?t.texImage3D(ae,Ie,Q,O,te,b.depth,0,Le,oe,null):t.texImage2D(ae,Ie,Q,O,te,0,Le,oe,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),we(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,ae,Ge.__webglTexture,0,Pt(b)):(ae===s.TEXTURE_2D||ae>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,_e,ae,Ge.__webglTexture,Ie),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ue(I,b,J){if(s.bindRenderbuffer(s.RENDERBUFFER,I),b.depthBuffer){let _e=b.depthTexture,ae=_e&&_e.isDepthTexture?_e.type:null,Ie=_(b.stencilBuffer,ae),Le=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;we(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pt(b),Ie,b.width,b.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pt(b),Ie,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Ie,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Le,s.RENDERBUFFER,I)}else{let _e=b.textures;for(let ae=0;ae<_e.length;ae++){let Ie=_e[ae],Le=r.convert(Ie.format,Ie.colorSpace),oe=r.convert(Ie.type),Q=w(Ie.internalFormat,Le,oe,Ie.normalized,Ie.colorSpace);we(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pt(b),Q,b.width,b.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pt(b),Q,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Q,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Fe(I,b,J){let _e=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(b.depthTexture);ae.__renderTarget=b;let Ie=_e?b.depthTexture.image[0]:b.depthTexture.image;(!ae.__webglTexture||Ie.width!==b.width||Ie.height!==b.height)&&(Ie.width=b.width,Ie.height=b.height,b.depthTexture.needsUpdate=!0),_e?Pe(b.depthTexture,0):ye(b.depthTexture,0);let Le=ae.__webglTexture,oe=Pt(b),Q=_e?s.TEXTURE_CUBE_MAP_POSITIVE_X+J:s.TEXTURE_2D,be=b.depthTexture.format===Is?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ms)we(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,be,Q,Le,0,oe):s.framebufferTexture2D(s.FRAMEBUFFER,be,Q,Le,0);else if(b.depthTexture.format===Is)we(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,be,Q,Le,0,oe):s.framebufferTexture2D(s.FRAMEBUFFER,be,Q,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(I){let b=n.get(I),J=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let _e=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),_e){let ae=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,_e.removeEventListener("dispose",ae)};_e.addEventListener("dispose",ae),b.__depthDisposeCallback=ae}b.__boundDepthTexture=_e}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(J)for(let _e=0;_e<6;_e++)Fe(b.__webglFramebuffer[_e],I,_e);else I.texture.mipmaps.length>0?Fe(b.__webglFramebuffer[0],I,0):Fe(b.__webglFramebuffer,I,0);else if(J){b.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[_e]),b.__webglDepthbuffer[_e]===void 0)b.__webglDepthbuffer[_e]=s.createRenderbuffer(),Ue(b.__webglDepthbuffer[_e],I,!1);else{let ae=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=b.__webglDepthbuffer[_e];s.bindRenderbuffer(s.RENDERBUFFER,Ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,ae,s.RENDERBUFFER,Ie)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Ue(b.__webglDepthbuffer,I,!1);else{let ae=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,ae,s.RENDERBUFFER,Ie)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function dt(I,b,J){let _e=n.get(I);b!==void 0&&xe(_e.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&$e(I)}function rt(I){let b=I.texture,J=n.get(I),_e=n.get(b);I.addEventListener("dispose",V),P(I);let ae=I.textures,Ie=I.isWebGLCubeRenderTarget===!0,Le=ae.length>1;if(Le||(_e.__webglTexture===void 0&&(_e.__webglTexture=s.createTexture()),_e.__version=b.version,a.memory.textures++),Ie){J.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(b.mipmaps.length>0){J.__webglFramebuffer[oe]=[];for(let Q=0;Q<b.mipmaps.length;Q++)J.__webglFramebuffer[oe][Q]=s.createFramebuffer()}else J.__webglFramebuffer[oe]=s.createFramebuffer()}else{if(b.mipmaps.length>0){J.__webglFramebuffer=[];for(let oe=0;oe<b.mipmaps.length;oe++)J.__webglFramebuffer[oe]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(Le)for(let oe=0,Q=ae.length;oe<Q;oe++){let be=n.get(ae[oe]);be.__webglTexture===void 0&&(be.__webglTexture=s.createTexture(),a.memory.textures++)}if(I.samples>0&&we(I)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let oe=0;oe<ae.length;oe++){let Q=ae[oe];J.__webglColorRenderbuffer[oe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[oe]);let be=r.convert(Q.format,Q.colorSpace),Ge=r.convert(Q.type),O=w(Q.internalFormat,be,Ge,Q.normalized,Q.colorSpace,I.isXRRenderTarget===!0),te=Pt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,te,O,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.RENDERBUFFER,J.__webglColorRenderbuffer[oe])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),Ue(J.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ie){t.bindTexture(s.TEXTURE_CUBE_MAP,_e.__webglTexture),fe(s.TEXTURE_CUBE_MAP,b);for(let oe=0;oe<6;oe++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)xe(J.__webglFramebuffer[oe][Q],I,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Q);else xe(J.__webglFramebuffer[oe],I,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);E(b)?y(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let oe=0,Q=ae.length;oe<Q;oe++){let be=ae[oe],Ge=n.get(be),O=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(O=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(O,Ge.__webglTexture),fe(O,be),xe(J.__webglFramebuffer,I,be,s.COLOR_ATTACHMENT0+oe,O,0),E(be)&&y(O)}t.unbindTexture()}else{let oe=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(oe=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(oe,_e.__webglTexture),fe(oe,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)xe(J.__webglFramebuffer[Q],I,b,s.COLOR_ATTACHMENT0,oe,Q);else xe(J.__webglFramebuffer,I,b,s.COLOR_ATTACHMENT0,oe,0);E(b)?y(oe):b.mipmaps.length>0&&s.texParameteri(oe,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&$e(I)}function H(I){let b=I.textures;for(let J=0,_e=b.length;J<_e;J++){let ae=b[J];if(E(ae)&&ae.mipmapsAutoUpdate===!0){let Ie=A(I),Le=n.get(ae).__webglTexture;t.bindTexture(Ie,Le),y(Ie),t.unbindTexture()}}}let zt=[];function yt(I){if(I.samples>0){if(we(I)===!1){let b=I.textures,J=I.width,_e=I.height,ae=s.COLOR_BUFFER_BIT,Ie=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=n.get(I),oe=b.length>1;if(oe)for(let be=0;be<b.length;be++)t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let be=0;be<b.length;be++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ae|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ae|=s.STENCIL_BUFFER_BIT)),oe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Le.__webglColorRenderbuffer[be]);let Ge=n.get(b[be]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ge,0)}s.blitFramebuffer(0,0,J,_e,0,0,J,_e,ae,s.NEAREST),l===!0&&(zt.length=0,zt.push(s.COLOR_ATTACHMENT0+be),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&zt.push(Ie),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),oe)for(let be=0;be<b.length;be++){t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,Le.__webglColorRenderbuffer[be]);let Ge=n.get(b[be]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,Ge,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let b=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Pt(I){return Math.min(i.maxSamples,I.samples)}function we(I){let b=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ht(I){let b=a.render.frame;u.get(I)!==b&&(u.set(I,b),I.update())}function et(I,b){let J=I.colorSpace,_e=I.format,ae=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||J!==Fo&&J!==Qs&&(Ut.getTransfer(J)===Yt?(_e!==ds||ae!==vi)&&mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",J)),b}function nt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Je,this.resetTextureUnits=ie,this.getTextureUnits=ge,this.setTextureUnits=me,this.setTexture2D=ye,this.setTexture2DArray=Be,this.setTexture3D=Xe,this.setTextureCube=Pe,this.rebindTextures=dt,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=we,this.dispose=q}function l2(s,e){function t(n,i=Qs){let r,a=Ut.getTransfer(i);if(n===vi)return s.UNSIGNED_BYTE;if(n===ou)return s.UNSIGNED_SHORT_4_4_4_4;if(n===lu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Id)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ld)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cd)return s.BYTE;if(n===Pd)return s.SHORT;if(n===Za)return s.UNSIGNED_SHORT;if(n===au)return s.INT;if(n===us)return s.UNSIGNED_INT;if(n===ci)return s.FLOAT;if(n===hs)return s.HALF_FLOAT;if(n===Dd)return s.ALPHA;if(n===Nd)return s.RGB;if(n===ds)return s.RGBA;if(n===Ms)return s.DEPTH_COMPONENT;if(n===Is)return s.DEPTH_STENCIL;if(n===cu)return s.RED;if(n===uu)return s.RED_INTEGER;if(n===vr)return s.RG;if(n===hu)return s.RG_INTEGER;if(n===du)return s.RGBA_INTEGER;if(n===cl||n===ul||n===hl||n===dl)if(a===Yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===cl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fu||n===pu||n===mu||n===gu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_u||n===xu||n===vu||n===yu||n===Mu||n===fl||n===Su)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_u||n===xu)return a===Yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yu)return r.COMPRESSED_R11_EAC;if(n===Mu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fl)return r.COMPRESSED_RG11_EAC;if(n===Su)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bu||n===Eu||n===Tu||n===Au||n===wu||n===Ru||n===Cu||n===Pu||n===Iu||n===Lu||n===Du||n===Nu||n===Uu||n===Fu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Au)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ru)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Iu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Du)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ou||n===Bu||n===zu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ou)return a===Yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ku||n===Hu||n===pl||n===Gu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ku)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var c2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u2=`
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

}`,cf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Yo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ui({vertexShader:c2,fragmentShader:u2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new Kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uf=class extends Ss{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,g=typeof XRWebGLBinding<"u",m=new cf,x={},M=t.getContextAttributes(),E=null,y=null,A=[],w=[],_=new Se,S=null,P=null,C=new Xn;C.viewport=new Zt;let k=new Xn;k.viewport=new Zt;let V=[C,k],U=new nu,F=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let ye=A[N];return ye===void 0&&(ye=new Da,A[N]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(N){let ye=A[N];return ye===void 0&&(ye=new Da,A[N]=ye),ye.getGripSpace()},this.getHand=function(N){let ye=A[N];return ye===void 0&&(ye=new Da,A[N]=ye),ye.getHandSpace()};function $(N){let ye=w.indexOf(N.inputSource);if(ye===-1)return;let Be=A[ye];Be!==void 0&&(Be.update(N.inputSource,N.frame,c||a),Be.dispatchEvent({type:N.type,data:N.inputSource}))}function W(){i.removeEventListener("select",$),i.removeEventListener("selectstart",$),i.removeEventListener("selectend",$),i.removeEventListener("squeeze",$),i.removeEventListener("squeezestart",$),i.removeEventListener("squeezeend",$),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",j);for(let N=0;N<A.length;N++){let ye=w[N];ye!==null&&(w[N]=null,A[N].disconnect(ye))}F=null,q=null,m.reset();for(let N in x)delete x[N];if(e.setRenderTarget(E),f=null,h=null,d=null,i=null,y=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),P!==null){let N=P.camera;N.fov=P.fov,N.zoom=P.zoom,N.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,n.isPresenting===!0&&mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(N){if(i=N,i!==null){if(E=e.getRenderTarget(),i.addEventListener("select",$),i.addEventListener("selectstart",$),i.addEventListener("selectend",$),i.addEventListener("squeeze",$),i.addEventListener("squeezestart",$),i.addEventListener("squeezeend",$),i.addEventListener("end",W),i.addEventListener("inputsourceschange",j),M.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Be=null,Xe=null,Pe=null;M.depth&&(Pe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Be=M.stencil?Is:Ms,Xe=M.stencil?Wr:us);let Ye={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ye),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Ii(h.textureWidth,h.textureHeight,{format:ds,type:vi,depthTexture:new Zs(h.textureWidth,h.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,Be),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Be={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Be),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ii(f.framebufferWidth,f.framebufferHeight,{format:ds,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Je.setContext(i),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(N){for(let ye=0;ye<N.removed.length;ye++){let Be=N.removed[ye],Xe=w.indexOf(Be);Xe>=0&&(w[Xe]=null,A[Xe].disconnect(Be))}for(let ye=0;ye<N.added.length;ye++){let Be=N.added[ye],Xe=w.indexOf(Be);if(Xe===-1){for(let Ye=0;Ye<A.length;Ye++)if(Ye>=w.length){w.push(Be),Xe=Ye;break}else if(w[Ye]===null){w[Ye]=Be,Xe=Ye;break}if(Xe===-1)break}let Pe=A[Xe];Pe&&Pe.connect(Be)}}function K(N,ye){ye===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(ye.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(i===null)return;let ye=N.near,Be=N.far;m.texture!==null&&(m.depthNear>0&&(ye=m.depthNear),m.depthFar>0&&(Be=m.depthFar)),U.near=k.near=C.near=ye,U.far=k.far=C.far=Be,(F!==U.near||q!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),F=U.near,q=U.far),U.layers.mask=N.layers.mask|6,C.layers.mask=U.layers.mask&-5,k.layers.mask=U.layers.mask&-3;let Xe=N.parent,Pe=U.cameras;K(U,Xe);for(let Ye=0;Ye<Pe.length;Ye++)K(Pe[Ye],Xe);U.projectionMatrix.copy(C.projectionMatrix),U.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&N.isPerspectiveCamera&&(P={camera:N,fov:N.fov,zoom:N.zoom}),ie(N,U,Xe)};function ie(N,ye,Be){Be===null?N.matrix.copy(ye.matrixWorld):(N.matrix.copy(Be.matrixWorld),N.matrix.invert(),N.matrix.multiply(ye.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(ye.projectionMatrix),N.projectionMatrixInverse.copy(ye.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Ia*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(N){l=N,h!==null&&(h.fixedFoveation=N),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=N)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(N){return x[N]};let ge=null;function me(N,ye){if(u=ye.getViewerPose(c||a),p=ye,u!==null){let Be=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Xe=!1;Be.length!==U.cameras.length&&(U.cameras.length=0,Xe=!0);for(let Qe=0;Qe<Be.length;Qe++){let fe=Be[Qe],se=null;if(f!==null)se=f.getViewport(fe);else{let le=d.getViewSubImage(h,fe);se=le.viewport,Qe===0&&(e.setRenderTargetTextures(y,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(y))}let X=V[Qe];X===void 0&&(X=new Xn,X.layers.enable(Qe),X.viewport=new Zt,V[Qe]=X),X.matrix.fromArray(fe.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(fe.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(se.x,se.y,se.width,se.height),Qe===0&&(U.matrix.copy(X.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Xe===!0&&U.cameras.push(X)}let Pe=i.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){d=n.getBinding();let Qe=d.getDepthInformation(Be[0]);Qe&&Qe.isValid&&Qe.texture&&m.init(Qe,i.renderState)}if(Pe&&Pe.includes("camera-access")&&g){e.state.unbindTexture(),d=n.getBinding();for(let Qe=0;Qe<Be.length;Qe++){let fe=Be[Qe].camera;if(fe){let se=x[fe];se||(se=new Yo,x[fe]=se);let X=d.getCameraImage(fe);se.sourceTexture=X}}}}for(let Be=0;Be<A.length;Be++){let Xe=w[Be],Pe=A[Be];Xe!==null&&Pe!==void 0&&Pe.update(Xe,ye,c||a)}ge&&ge(N,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),p=null}let Je=new f0;Je.setAnimationLoop(me),this.setAnimationLoop=function(N){ge=N},this.dispose=function(){}}},h2=new Gt,b0=new St;b0.set(-1,0,0,0,1,0,0,0,1);function d2(s,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Wd(s)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function i(m,x,M,E,y){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),d(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),h(m,x),x.isMeshPhysicalMaterial&&f(m,x,y)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),g(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,M,E):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===li&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===li&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let M=e.get(x),E=M.envMap,y=M.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(h2.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(b0),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,M,E){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*M,m.scale.value=E*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function h(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,M){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===li&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function g(m,x){let M=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function f2(s,e,t,n){let i={},r={};function a(M,E){let y=E.program;n.uniformBlockBinding(M,y,i[M.id])}function o(M,E){let y=i[M.id];y===void 0&&(p(M),y=l(M),i[M.id]=y,M.addEventListener("dispose",m));let A=E.program;n.updateUBOMapping(M,A);let w=e.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function l(M){let E=s.createBuffer(),y=M.__size,A=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,y,A),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function c(M){let E=i[M.id],y=M.uniforms,A=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let w=0,_=y.length;w<_;w++){let S=y[w];if(Array.isArray(S))for(let P=0,C=S.length;P<C;P++)u(S[P],w,P,A);else u(S,w,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(M,E,y,A){if(h(M,E,y,A)===!0){let w=M.__offset,_=M.value;if(Array.isArray(_)){let S=0;for(let P=0;P<_.length;P++){let C=_[P],k=g(C,!0);d(C,M.__data,S),S+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,M.__data)}}function d(M,E,y){typeof M=="number"||typeof M=="boolean"?E[y]=M:M.isMatrix3?(E[y]=M.elements[0],E[y+1]=M.elements[1],E[y+2]=M.elements[2],E[y+3]=0,E[y+4]=M.elements[3],E[y+5]=M.elements[4],E[y+6]=M.elements[5],E[y+7]=0,E[y+8]=M.elements[6],E[y+9]=M.elements[7],E[y+10]=M.elements[8],E[y+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-y),y):M.toArray(E,y)}function h(M,E,y,A){let w=M.value,_=E+"_"+y;if(Array.isArray(w)){A[_]===void 0&&(A[_]=[]);let S=A[_],P=!1;for(let C=0;C<w.length;C++)f(w[C],S,C)===!0&&(P=!0);return P}return f(w,A,_)}function f(M,E,y){if(E[y]===void 0)return typeof M=="number"||typeof M=="boolean"?E[y]=M:ArrayBuffer.isView(M)?E[y]=M.slice():E[y]=M.clone(),!0;{let A=E[y];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return E[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function p(M){let E=M.uniforms,y=0,A=16;for(let _=0,S=E.length;_<S;_++){let P=Array.isArray(E[_])?E[_]:[E[_]];for(let C=0,k=P.length;C<k;C++){let V=P[C],U=Array.isArray(V.value)?V.value:[V.value],F=Array.isArray(E[_])||Array.isArray(V.value),q=y;for(let W=0,j=U.length;W<j;W++){let K=U[W],ie=g(K,F),ge=y%A,me=ge%ie.boundary,Je=ge+me;y+=me,Je!==0&&A-Je<ie.storage&&(y+=A-Je),W===0&&(q=y),y+=ie.storage}let $=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new $((y-q)/Float32Array.BYTES_PER_ELEMENT),V.__offset=q}}let w=y%A;return w>0&&(y+=A-w),M.__size=y,M.__cache={},this}function g(M,E){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):mt("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(M){let E=M.target;E.removeEventListener("dispose",m),s.deleteBuffer(i[E.id]),delete i[E.id],delete r[E.id]}function x(){for(let M in i)s.deleteBuffer(i[M]);i={},r={}}return{bind:a,update:o,dispose:x}}var p2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ls=null;function m2(){return Ls===null&&(Ls=new Vo(p2,16,16,vr,hs),Ls.name="DFG_LUT",Ls.minFilter=ai,Ls.magFilter=ai,Ls.wrapS=vs,Ls.wrapT=vs,Ls.generateMipmaps=!1,Ls.needsUpdate=!0),Ls}var Qa=class{constructor(e={}){let{canvas:t=Dm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=vi}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=f,m=new Set([du,hu,uu]),x=new Set([vi,us,Za,Wr,ou,lu]),M=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,w=null,_=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,k=!1,V=null,U=null,F=null,q=null;this._outputColorSpace=ln;let $=0,W=0,j=null,K=-1,ie=null,ge=new Zt,me=new Zt,Je=null,N=new Et(0),ye=0,Be=t.width,Xe=t.height,Pe=1,Ye=null,Ct=null,Qe=new Zt(0,0,Be,Xe),fe=new Zt(0,0,Be,Xe),se=!1,X=new hr,le=new Uc,re=!1,Ce=!1,xe=new Gt,Ue=new z,Fe=new Zt,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function rt(){return j===null?Pe:1}let H=n;function zt(v,T){return t.getContext(v,T)}let yt,Pt,we,Ht,et,nt,I,b,J,_e,ae,Ie,Le,oe,Q,be,Ge,O,te,he,Me,De,Ee;try{let v={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",ze,!1),H===null){let T="webgl2";if(H=zt(T,v),H===null)throw zt(T)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(v){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),_t("WebGLRenderer: "+v.message),v}function Ke(){yt=new Ay(H),yt.init(),Me=new l2(H,yt),Pt=new my(H,yt,e,Me),we=new a2(H,yt),Pt.reversedDepthBuffer&&h&&we.buffers.depth.setReversed(!0),U=H.createFramebuffer(),F=H.createFramebuffer(),q=H.createFramebuffer(),Ht=new Cy(H),et=new qM,nt=new o2(H,yt,we,et,Pt,Me,Ht),I=new Ty(C),b=new R_(H),De=new fy(H,b),J=new wy(H,b,Ht,De),_e=new Iy(H,J,b,De,Ht),O=new Py(H,Pt,nt),Q=new gy(et),ae=new XM(C,I,yt,Pt,De,Q),Ie=new d2(C,et),Le=new $M,oe=new e2(yt),Ge=new dy(C,I,we,_e,p,l),be=new r2(C,_e,Pt),Ee=new f2(H,Ht,Pt,we),te=new py(H,yt,Ht),he=new Ry(H,yt,Ht),Ht.programs=ae.programs,C.capabilities=Pt,C.extensions=yt,C.properties=et,C.renderLists=Le,C.shadowMap=be,C.state=we,C.info=Ht}g!==vi&&(P=new Dy(g,t.width,t.height,o,i,r));let ue=new uf(C,H);this.xr=ue,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let v=yt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=yt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Pe},this.setPixelRatio=function(v){v===void 0||v===Pe||(Pe=v,this.setSize(Be,Xe,!1))},this.getSize=function(v){return v.set(Be,Xe)},this.setSize=function(v,T,L=!0){if(ue.isPresenting){mt("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=v,Xe=T,t.width=Math.floor(v*Pe),t.height=Math.floor(T*Pe),L===!0&&(t.style.width=v+"px",t.style.height=T+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,v,T)},this.getDrawingBufferSize=function(v){return v.set(Be*Pe,Xe*Pe).floor()},this.setDrawingBufferSize=function(v,T,L){Be=v,Xe=T,Pe=L,t.width=Math.floor(v*L),t.height=Math.floor(T*L),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,v,T)},this.setEffects=function(v){if(g===vi){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let T=0;T<v.length;T++)if(v[T].isOutputPass===!0){mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(ge)},this.getViewport=function(v){return v.copy(Qe)},this.setViewport=function(v,T,L,R){v.isVector4?Qe.set(v.x,v.y,v.z,v.w):Qe.set(v,T,L,R),we.viewport(ge.copy(Qe).multiplyScalar(rt()).round())},this.getScissor=function(v){return v.copy(fe)},this.setScissor=function(v,T,L,R){v.isVector4?fe.set(v.x,v.y,v.z,v.w):fe.set(v,T,L,R),we.scissor(me.copy(fe).multiplyScalar(rt()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(v){we.setScissorTest(se=v)},this.setOpaqueSort=function(v){Ye=v},this.setTransparentSort=function(v){Ct=v},this.getClearColor=function(v){return v.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(v=!0,T=!0,L=!0){let R=0;if(v){let B=!1;if(j!==null){let ee=j.texture.format;B=m.has(ee)}if(B){let ee=j.texture.type,de=x.has(ee),pe=Ge.getClearColor(),Te=Ge.getClearAlpha(),je=pe.r,Z=pe.g,Ae=pe.b;de?(M[0]=je,M[1]=Z,M[2]=Ae,M[3]=Te,H.clearBufferuiv(H.COLOR,0,M)):(E[0]=je,E[1]=Z,E[2]=Ae,E[3]=Te,H.clearBufferiv(H.COLOR,0,E))}else R|=H.COLOR_BUFFER_BIT}T&&(R|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),L&&(R|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R!==0&&H.clear(R)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),V=v},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),P!==null&&P.dispose(),Ge.dispose(),Le.dispose(),oe.dispose(),nt.dispose(),et.dispose(),I.dispose(),_e.dispose(),J.dispose(),De.dispose(),Ee.dispose(),ae.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Ft),ue.removeEventListener("sessionend",Xt),lt.stop()};function at(v){v.preventDefault(),zo("WebGLRenderer: Context Lost."),k=!0}function Ve(){zo("WebGLRenderer: Context Restored."),k=!1;let v=Ht.autoReset,T=be.enabled,L=be.autoUpdate,R=be.needsUpdate,B=be.type;Ke(),Ht.autoReset=v,be.enabled=T,be.autoUpdate=L,be.needsUpdate=R,be.type=B}function ze(v){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function xt(v){let T=v.target;T.removeEventListener("dispose",xt),Wt(T)}function Wt(v){nn(v),et.remove(v)}function nn(v){let T=et.get(v).programs;T!==void 0&&(T.forEach(function(L){ae.releaseProgram(L)}),(v.isShaderMaterial||v.isNodeMaterial)&&ae.releaseShaderCache(v))}this.renderBufferDirect=function(v,T,L,R,B,ee){T===null&&(T=$e);let de=B.isMesh&&B.matrixWorld.determinantAffine()<0,pe=Ai(v,T,L,R,B);we.setMaterial(R,de);let Te=L.index,je=1;if(R.wireframe===!0){if(Te=J.getWireframeAttribute(L),Te===void 0)return;je=2}let Z=L.drawRange,Ae=L.attributes.position,ve=Z.start*je,Ze=(Z.start+Z.count)*je;ee!==null&&(ve=Math.max(ve,ee.start*je),Ze=Math.min(Ze,(ee.start+ee.count)*je)),Te!==null?(ve=Math.max(ve,0),Ze=Math.min(Ze,Te.count)):Ae!=null&&(ve=Math.max(ve,0),Ze=Math.min(Ze,Ae.count));let Mt=Ze-ve;if(Mt<0||Mt===1/0)return;De.setup(B,R,pe,L,Te);let gt,bt=te;if(Te!==null&&(gt=b.get(Te),bt=he,bt.setIndex(gt)),B.isMesh)R.wireframe===!0?(we.setLineWidth(R.wireframeLinewidth*rt()),bt.setMode(H.LINES)):bt.setMode(H.TRIANGLES);else if(B.isLine){let fn=R.linewidth;fn===void 0&&(fn=1),we.setLineWidth(fn*rt()),B.isLineSegments?bt.setMode(H.LINES):B.isLineLoop?bt.setMode(H.LINE_LOOP):bt.setMode(H.LINE_STRIP)}else B.isPoints?bt.setMode(H.POINTS):B.isSprite&&bt.setMode(H.TRIANGLES);if(B.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))bt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let fn=B._multiDrawStarts,qe=B._multiDrawCounts,jt=B._multiDrawCount,It=Te?b.get(Te).bytesPerElement:1,wi=et.get(R).currentProgram.getUniforms();for(let cn=0;cn<jt;cn++)wi.setValue(H,"_gl_DrawID",cn),bt.render(fn[cn]/It,qe[cn])}else if(B.isInstancedMesh)bt.renderInstances(ve,Mt,B.count);else if(L.isInstancedBufferGeometry){let fn=L._maxInstanceCount!==void 0?L._maxInstanceCount:1/0,qe=Math.min(L.instanceCount,fn);bt.renderInstances(ve,Mt,qe)}else bt.render(ve,Mt)};function Re(v,T,L,R){V!==null&&v.isNodeMaterial&&V.setObject(R,v),re===!0&&Q.setState(v,L,!1),v.transparent===!0&&v.side===xi&&v.forceSinglePass===!1?(v.side=li,v.needsUpdate=!0,Un(v,T,R),v.side=_r,v.needsUpdate=!0,Un(v,T,R),v.side=xi):Un(v,T,R)}this.compile=function(v,T,L=null){L===null&&(L=v),V!==null&&V.renderStart(v,T,L),w=oe.get(L),w.init(T),S.push(w),L.traverseVisible(function(B){B.isLight&&B.layers.test(T.layers)&&(w.pushLight(B),B.castShadow&&w.pushShadow(B))}),v!==L&&v.traverseVisible(function(B){B.isLight&&B.layers.test(T.layers)&&(w.pushLight(B),B.castShadow&&w.pushShadow(B))}),w.setupLights(),V!==null&&V.updateLights(w.state.lightsArray),Ce=this.localClippingEnabled,re=Q.init(this.clippingPlanes,Ce),re===!0&&Q.setGlobalState(this.clippingPlanes,T),V!==null&&be.render(w.state.shadowsArray,L,T);let R=new Set;return v.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ee=B.material;if(ee)if(Array.isArray(ee))for(let de=0;de<ee.length;de++){let pe=ee[de];Re(pe,L,T,B),R.add(pe)}else Re(ee,L,T,B),R.add(ee)}),w=S.pop(),V!==null&&V.renderEnd(),R},this.compileAsync=function(v,T,L=null){let R=this.compile(v,T,L);return new Promise(B=>{function ee(){if(R.forEach(function(de){let Te=et.get(de).currentProgram;(Te===void 0||Te.isReady())&&R.delete(de)}),R.size===0){B(v);return}setTimeout(ee,10)}yt.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let ot=null;function it(v){ot&&ot(v)}function Ft(){lt.stop()}function Xt(){lt.start()}let lt=new f0;lt.setAnimationLoop(it),typeof self<"u"&&lt.setContext(self),this.setAnimationLoop=function(v){ot=v,ue.setAnimationLoop(v),v===null?lt.stop():lt.start()},ue.addEventListener("sessionstart",Ft),ue.addEventListener("sessionend",Xt),this.render=function(v,T){if(T!==void 0&&T.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;V!==null&&V.renderStart(v,T);let L=ue.enabled===!0&&ue.isPresenting===!0,R=P!==null&&(j===null||L)&&P.begin(C,j);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),T.parent===null&&T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(T),T=ue.getCamera()),v.isScene===!0&&v.onBeforeRender(C,v,T,j),w=oe.get(v,S.length),w.init(T),w.state.textureUnits=nt.getTextureUnits(),S.push(w),xe.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),T.isArrayCamera?le.setFromArrayCamera(T):X.setFromProjectionMatrix(xe,qi,T.reversedDepth),Ce=this.localClippingEnabled,re=Q.init(this.clippingPlanes,Ce),A=Le.get(v,_.length),A.init(),_.push(A),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let de=C.xr.getDepthSensingMesh();de!==null&&We(de,T,-1/0,C.sortObjects)}We(v,T,0,C.sortObjects),A.finish(),V!==null&&V.updateLights(w.state.lightsArray),C.sortObjects===!0&&A.sort(Ye,Ct),dt=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,dt&&Ge.addToRenderList(A,v),this.info.autoReset===!0&&this.info.reset(),re===!0&&Q.beginShadows();let B=w.state.shadowsArray;if(be.render(B,v,T),re===!0&&Q.endShadows(),(R&&P.hasRenderPass())===!1){let de=A.opaque,pe=A.transmissive;if(w.setupLights(),T.isArrayCamera){let Te=T.cameras;if(pe.length>0)for(let je=0,Z=Te.length;je<Z;je++){let Ae=Te[je];sn(de,pe,v,Ae)}dt&&Ge.render(v);for(let je=0,Z=Te.length;je<Z;je++){let Ae=Te[je];vt(A,v,Ae,Ae.viewport)}}else pe.length>0&&sn(de,pe,v,T),dt&&Ge.render(v),vt(A,v,T)}j!==null&&W===0&&(nt.updateMultisampleRenderTarget(j),nt.updateRenderTargetMipmap(j)),R&&P.end(C),v.isScene===!0&&v.onAfterRender(C,v,T),De.resetDefaultState(),K=-1,ie=null,S.pop(),S.length>0?(w=S[S.length-1],nt.setTextureUnits(w.state.textureUnits),re===!0&&Q.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,V!==null&&V.renderEnd()};function We(v,T,L,R){if(v.visible===!1)return;if(v.layers.test(T.layers)){if(v.isGroup)L=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(T);else if(v.isLight)w.pushLight(v),v.castShadow&&w.pushShadow(v);else if(v.isSprite){let de=T.isArrayCamera?le:X;if(!v.frustumCulled||v.intersectsFrustum(de)){R&&Fe.setFromMatrixPosition(v.matrixWorld).applyMatrix4(xe);let pe=_e.update(v),Te=v.material;Te.visible&&A.push(v,pe,Te,L,Fe.z,null,T)}}else if(v.isMesh||v.isLine||v.isPoints){let de=T.isArrayCamera?le:X;if(!v.frustumCulled||v.intersectsFrustum(de)){let pe=_e.update(v),Te=v.material;if(R&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Fe.copy(v.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Fe.copy(pe.boundingSphere.center)),Fe.applyMatrix4(v.matrixWorld).applyMatrix4(xe)),Array.isArray(Te)){let je=pe.groups;for(let Z=0,Ae=je.length;Z<Ae;Z++){let ve=je[Z],Ze=Te[ve.materialIndex];Ze&&Ze.visible&&A.push(v,pe,Ze,L,Fe.z,ve,T)}}else Te.visible&&A.push(v,pe,Te,L,Fe.z,null,T)}}}let ee=v.children;for(let de=0,pe=ee.length;de<pe;de++)We(ee[de],T,L,R)}function vt(v,T,L,R){let{opaque:B,transmissive:ee,transparent:de}=v;w.setupLightsView(L),re===!0&&Q.setGlobalState(C.clippingPlanes,L),R&&we.viewport(ge.copy(R)),B.length>0&&rn(B,T,L),ee.length>0&&rn(ee,T,L),de.length>0&&rn(de,T,L),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function sn(v,T,L,R){if((L.isScene===!0?L.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[R.id]===void 0){let ve=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[R.id]=new Ii(1,1,{generateMipmaps:!0,type:ve?hs:vi,minFilter:Vr,samples:Math.max(4,Pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ut.workingColorSpace})}let ee=w.state.transmissionRenderTarget[R.id],de=R.viewport||ge;ee.setSize(de.z*C.transmissionResolutionScale,de.w*C.transmissionResolutionScale);let pe=C.getRenderTarget(),Te=C.getActiveCubeFace(),je=C.getActiveMipmapLevel();C.setRenderTarget(ee),C.getClearColor(N),ye=C.getClearAlpha(),ye<1&&C.setClearColor(16777215,.5),C.clear(),dt&&Ge.render(L);let Z=C.toneMapping;C.toneMapping=Ps;let Ae=R.viewport;if(R.viewport!==void 0&&(R.viewport=void 0),w.setupLightsView(R),re===!0&&Q.setGlobalState(C.clippingPlanes,R),rn(v,L,R),nt.updateMultisampleRenderTarget(ee),nt.updateRenderTargetMipmap(ee),yt.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let Ze=0,Mt=T.length;Ze<Mt;Ze++){let gt=T[Ze],{object:bt,geometry:fn,material:qe,group:jt}=gt;if(qe.side===xi&&bt.layers.test(R.layers)){let It=qe.side;qe.side=li,qe.needsUpdate=!0,Wn(bt,L,R,fn,qe,jt),qe.side=It,qe.needsUpdate=!0,ve=!0}}ve===!0&&(nt.updateMultisampleRenderTarget(ee),nt.updateRenderTargetMipmap(ee))}C.setRenderTarget(pe,Te,je),C.setClearColor(N,ye),Ae!==void 0&&(R.viewport=Ae),C.toneMapping=Z}function rn(v,T,L){let R=T.isScene===!0?T.overrideMaterial:null;for(let B=0,ee=v.length;B<ee;B++){let de=v[B],{object:pe,geometry:Te,group:je}=de,Z=de.material;Z.allowOverride===!0&&R!==null&&(Z=R),pe.layers.test(L.layers)&&Wn(pe,T,L,Te,Z,je)}}function Wn(v,T,L,R,B,ee){V!==null&&B.isNodeMaterial&&V.setObject(v,B),v.onBeforeRender(C,T,L,R,B,ee),v.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),B.onBeforeRender(C,T,L,R,v,ee),B.transparent===!0&&B.side===xi&&B.forceSinglePass===!1?(B.side=li,B.needsUpdate=!0,C.renderBufferDirect(L,T,R,B,v,ee),B.side=_r,B.needsUpdate=!0,C.renderBufferDirect(L,T,R,B,v,ee),B.side=xi):C.renderBufferDirect(L,T,R,B,v,ee),v.onAfterRender(C,T,L,R,B,ee)}function Nn(v){let T=0;for(let L of v)L.texture!==null&&T++;return T}function Un(v,T,L){T.isScene!==!0&&(T=$e);let R=et.get(v),B=w.state.lights,ee=w.state.shadowsArray,de=B.state.version,pe=ae.getParameters(v,B.state,ee,T,L,w.state.lightProbeGridArray),Te=ae.getProgramCacheKey(pe),je=R.programs;R.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,R.fog=T.fog;let Z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;R.envMap=I.get(v.envMap||R.environment,Z),R.envMapRotation=R.environment!==null&&v.envMap===null?T.environmentRotation:v.envMapRotation,je===void 0&&(v.addEventListener("dispose",xt),je=new Map,R.programs=je,R.programVariants=new Map);let Ae=je.get(Te);if(Ae!==void 0){if(R.currentProgram===Ae&&R.lightsStateVersion===de)return fi(v,pe),Ae}else pe.uniforms=ae.getUniforms(v),V!==null&&v.isNodeMaterial&&V.build(v,L,pe),v.onBeforeCompile(pe,C),Ae=ae.acquireProgram(pe,Te),je.set(Te,Ae),R.uniforms=pe.uniforms;let ve=R.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(ve.clippingPlanes=Q.uniform),fi(v,pe),R.needsLights=D(v),R.lightsStateVersion=de,R.needsLights&&(ve.ambientLightColor.value=B.state.ambient,ve.sunLights.value=B.state.sun,ve.sunLightShadows.value=B.state.sunShadow,ve.directionalLights.value=B.state.directional,ve.directionalLightShadows.value=B.state.directionalShadow,ve.spotLights.value=B.state.spot,ve.spotLightShadows.value=B.state.spotShadow,ve.rectAreaLights.value=B.state.rectArea,ve.ltc_1.value=B.state.rectAreaLTC1,ve.ltc_2.value=B.state.rectAreaLTC2,ve.pointLights.value=B.state.point,ve.pointLightShadows.value=B.state.pointShadow,ve.hemisphereLights.value=B.state.hemi,ve.sunShadowMatrix.value=B.state.sunShadowMatrix,ve.sunShadowCascade.value=B.state.sunShadowCascade,ve.directionalShadowMatrix.value=B.state.directionalShadowMatrix,ve.spotLightMatrix.value=B.state.spotLightMatrix,ve.spotLightMap.value=B.state.spotLightMap,ve.pointShadowMatrix.value=B.state.pointShadowMatrix),R.numLightProbeGrids=Nn(w.state.lightProbeGridArray),R.currentProgram=Ae,R.uniformsList=null,Ae}function ms(v,T,L,R,B){let ee=et.get(v),de=ee.currentProgram.id+","+R+","+B,pe=ee.programVariants.get(de);return pe===void 0?(pe=Un(v,T,L),ee.programVariants.set(de,pe)):(ee.currentProgram=pe,ee.uniformsList=null,ee.outputColorSpace=R,ee.toneMapping=B),pe}function di(v){if(v.uniformsList===null){let T=v.currentProgram.getUniforms();v.uniformsList=Ja.seqWithValue(T.seq,v.uniforms)}return v.uniformsList}function fi(v,T){let L=et.get(v);L.outputColorSpace=T.outputColorSpace,L.batching=T.batching,L.batchingColor=T.batchingColor,L.instancing=T.instancing,L.instancingColor=T.instancingColor,L.instancingMorph=T.instancingMorph,L.skinning=T.skinning,L.morphTargets=T.morphTargets,L.morphNormals=T.morphNormals,L.morphColors=T.morphColors,L.morphTargetsCount=T.morphTargetsCount,L.numClippingPlanes=T.numClippingPlanes,L.numIntersection=T.numClipIntersection,L.vertexAlphas=T.vertexAlphas,L.vertexTangents=T.vertexTangents,L.toneMapping=T.toneMapping}function Ai(v,T,L,R,B){T.isScene!==!0&&(T=$e),nt.resetTextureUnits();let ee=T.fog,de=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?T.environment:null,pe=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ut.workingColorSpace,Te=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap,je=I.get(R.envMap||de,Te),Z=R.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,Ae=!!L.attributes.tangent&&(!!R.normalMap||R.anisotropy>0),ve=!!L.morphAttributes.position,Ze=!!L.morphAttributes.normal,Mt=!!L.morphAttributes.color,gt=Ps;R.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(gt=C.toneMapping);let bt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,fn=bt!==void 0?bt.length:0,qe=et.get(R),jt=w.state.lights;if(re===!0&&(Ce===!0||v!==ie)){let Lt=v===ie&&R.id===K;Q.setState(R,v,Lt)}let It=!1,wi=!1;R.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==jt.state.version||B.isBatchedMesh&&qe.batching===!1||!B.isBatchedMesh&&qe.batching===!0||B.isBatchedMesh&&qe.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&qe.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&qe.instancing===!1||!B.isInstancedMesh&&qe.instancing===!0||B.isSkinnedMesh&&qe.skinning===!1||!B.isSkinnedMesh&&qe.skinning===!0||B.isInstancedMesh&&qe.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&qe.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&qe.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&qe.instancingMorph===!1&&B.morphTexture!==null||qe.envMap!==je||R.fog===!0&&qe.fog!==ee||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Q.numPlanes||qe.numIntersection!==Q.numIntersection)||qe.vertexAlphas!==Z||qe.vertexTangents!==Ae||qe.morphTargets!==ve||qe.morphNormals!==Ze||qe.morphColors!==Mt||qe.morphTargetsCount!==fn||qe.numLightProbeGrids!==Nn(w.state.lightProbeGridArray)?It=!0:(qe.outputColorSpace!==pe||qe.toneMapping!==gt)&&(wi=!0):(It=!0,qe.__version=R.version);let cn=qe.currentProgram;(It===!0||wi===!0)&&(cn=wi===!0?ms(R,T,B,pe,gt):Un(R,T,B),V&&R.isNodeMaterial&&V.onUpdateProgram(R,cn,qe));let Vi=!1,si=!1,Wi=!1,Nt=cn.getUniforms(),En=qe.uniforms;if(we.useProgram(cn.program)&&(Vi=!0,si=!0,Wi=!0),R.id!==K&&(K=R.id,si=!0),Vi||ie!==v){we.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Nt.setValue(H,"projectionMatrix",v.projectionMatrix),Nt.setValue(H,"viewMatrix",v.matrixWorldInverse);let un=Nt.map.cameraPosition;un!==void 0&&un.setValue(H,Ue.setFromMatrixPosition(v.matrixWorld)),Pt.logarithmicDepthBuffer&&Nt.setValue(H,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(R.isMeshPhongMaterial||R.isMeshToonMaterial||R.isMeshLambertMaterial||R.isMeshBasicMaterial||R.isMeshStandardMaterial||R.isShaderMaterial)&&Nt.setValue(H,"isOrthographic",v.isOrthographicCamera===!0),ie!==v&&(ie=v,si=!0,Wi=!0)}if(qe.needsLights&&(jt.state.sunShadowMap.length>0&&Nt.setValue(H,"sunShadowMap",jt.state.sunShadowMap,nt),jt.state.directionalShadowMap.length>0&&Nt.setValue(H,"directionalShadowMap",jt.state.directionalShadowMap,nt),jt.state.spotShadowMap.length>0&&Nt.setValue(H,"spotShadowMap",jt.state.spotShadowMap,nt),jt.state.pointShadowMap.length>0&&Nt.setValue(H,"pointShadowMap",jt.state.pointShadowMap,nt)),B.isSkinnedMesh){Nt.setOptional(H,B,"bindMatrix"),Nt.setOptional(H,B,"bindMatrixInverse");let Lt=B.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),Nt.setValue(H,"boneTexture",Lt.boneTexture,nt))}B.isBatchedMesh&&(Nt.setOptional(H,B,"batchingTexture"),Nt.setValue(H,"batchingTexture",B._matricesTexture,nt),Nt.setOptional(H,B,"batchingIdTexture"),Nt.setValue(H,"batchingIdTexture",B._indirectTexture,nt),Nt.setOptional(H,B,"batchingColorTexture"),B._colorsTexture!==null&&Nt.setValue(H,"batchingColorTexture",B._colorsTexture,nt));let Hn=L.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&O.update(B,L,cn),(si||qe.receiveShadow!==B.receiveShadow)&&(qe.receiveShadow=B.receiveShadow,Nt.setValue(H,"receiveShadow",B.receiveShadow)),(R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial)&&R.envMap===null&&T.environment!==null&&(En.envMapIntensity.value=T.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=m2()),si){if(Nt.setValue(H,"toneMappingExposure",C.toneMappingExposure),qe.needsLights&&ce(En,Wi),ee&&R.fog===!0&&Ie.refreshFogUniforms(En,ee),Ie.refreshMaterialUniforms(En,R,Pe,Xe,w.state.transmissionRenderTarget[v.id]),qe.needsLights&&qe.numLightProbeGrids>0){let Lt=y,un=0;for(let pi of w.state.lightProbeGridArray)pi.texture!==null&&(Lt.textures[un]=pi.texture,Lt.min[un]=pi.boundingBox.min,Lt.max[un]=pi.boundingBox.max,Lt.resolution[un]=pi.resolution,Lt.intensity[un]=pi.intensity,un++);for(let pi in Lt)Lt[pi].length=un;En.probesSH.value=Lt.textures,En.probesMin.value=Lt.min,En.probesMax.value=Lt.max,En.probesResolution.value=Lt.resolution,En.probesIntensity.value=Lt.intensity}Ja.upload(H,di(qe),En,nt)}if(R.isShaderMaterial&&R.uniformsNeedUpdate===!0&&(Ja.upload(H,di(qe),En,nt),R.uniformsNeedUpdate=!1),R.isSpriteMaterial&&Nt.setValue(H,"center",B.center),Nt.setValue(H,"modelViewMatrix",B.modelViewMatrix),Nt.setValue(H,"normalMatrix",B.normalMatrix),Nt.setValue(H,"modelMatrix",B.matrixWorld),R.uniformsGroups!==void 0){let Lt=R.uniformsGroups;for(let un=0,pi=Lt.length;un<pi;un++){let mi=Lt[un];Ee.update(mi,cn),Ee.bind(mi,cn)}}return cn}function ce(v,T){v.ambientLightColor.needsUpdate=T,v.sunLights.needsUpdate=T,v.sunLightShadows.needsUpdate=T,v.directionalLights.needsUpdate=T,v.directionalLightShadows.needsUpdate=T,v.pointLights.needsUpdate=T,v.pointLightShadows.needsUpdate=T,v.spotLights.needsUpdate=T,v.spotLightShadows.needsUpdate=T,v.rectAreaLights.needsUpdate=T,v.hemisphereLights.needsUpdate=T}function D(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(v,T,L){let R=et.get(v);R.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,R.__autoAllocateDepthBuffer===!1&&(R.__useRenderToTexture=!1),et.get(v.texture).__webglTexture=T,et.get(v.depthTexture).__webglTexture=R.__autoAllocateDepthBuffer?void 0:L,R.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,T){let L=et.get(v);L.__webglFramebuffer=T,L.__useDefaultFramebuffer=T===void 0},this.setRenderTarget=function(v,T=0,L=0){j=v,$=T,W=L;let R=null,B=!1,ee=!1;if(v){let pe=et.get(v);if(pe.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(H.FRAMEBUFFER,pe.__webglFramebuffer),ge.copy(v.viewport),me.copy(v.scissor),Je=v.scissorTest,we.viewport(ge),we.scissor(me),we.setScissorTest(Je),K=-1;return}else if(pe.__webglFramebuffer===void 0)nt.setupRenderTarget(v);else if(pe.__hasExternalTextures)nt.rebindTextures(v,et.get(v.texture).__webglTexture,et.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Z=v.depthTexture;if(pe.__boundDepthTexture!==Z){if(Z!==null&&et.has(Z)&&(v.width!==Z.image.width||v.height!==Z.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(v)}}let Te=v.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ee=!0);let je=et.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(je[T])?R=je[T][L]:R=je[T],B=!0):v.samples>0&&nt.useMultisampledRTT(v)===!1?R=et.get(v).__webglMultisampledFramebuffer:Array.isArray(je)?R=je[L]:R=je,ge.copy(v.viewport),me.copy(v.scissor),Je=v.scissorTest}else ge.copy(Qe).multiplyScalar(Pe).round(),me.copy(fe).multiplyScalar(Pe).round(),Je=se;if(L!==0&&(R=U),we.bindFramebuffer(H.FRAMEBUFFER,R)&&we.drawBuffers(v,R),we.viewport(ge),we.scissor(me),we.setScissorTest(Je),B){let pe=et.get(v.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+T,pe.__webglTexture,L)}else if(ee){let pe=T;for(let Te=0;Te<v.textures.length;Te++){let je=et.get(v.textures[Te]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Te,je.__webglTexture,L,pe)}}else if(v!==null&&L!==0){let pe=et.get(v.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,pe.__webglTexture,L)}K=-1};function G(v){let T=et.get(v);return(T.__readFormat!==v.format||T.__readType!==v.type)&&(T.__readFormat=v.format,T.__readType=v.type,T.__formatReadable=Pt.textureFormatReadable(v.format),T.__typeReadable=Pt.textureTypeReadable(v.type)),T}this.readRenderTargetPixels=function(v,T,L,R,B,ee,de,pe=0){if(!(v&&v.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=et.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&de!==void 0&&(Te=Te[de]),Array.isArray(Te)&&(Te=Te[0]),Te){let je=we.getBoundFramebuffer(H.READ_FRAMEBUFFER);we.bindFramebuffer(H.READ_FRAMEBUFFER,Te);try{let Z=v.textures[pe],Ae=Z.format,ve=Z.type;v.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+pe);let Ze=G(Z);if(Ze.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}T>=0&&T<=v.width-R&&L>=0&&L<=v.height-B&&H.readPixels(T,L,R,B,Me.convert(Ae),Me.convert(ve),ee)}finally{we.bindFramebuffer(H.READ_FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(v,T,L,R,B,ee,de,pe=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=et.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&de!==void 0&&(Te=Te[de]),Array.isArray(Te)&&(Te=Te[0]),Te)if(T>=0&&T<=v.width-R&&L>=0&&L<=v.height-B){let je=we.getBoundFramebuffer(H.READ_FRAMEBUFFER);we.bindFramebuffer(H.READ_FRAMEBUFFER,Te);let Z=v.textures[pe],Ae=Z.format,ve=Z.type;v.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+pe);let Ze=G(Z);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Mt),H.bufferData(H.PIXEL_PACK_BUFFER,ee.byteLength,H.STREAM_READ),H.readPixels(T,L,R,B,Me.convert(Ae),Me.convert(ve),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),we.bindFramebuffer(H.READ_FRAMEBUFFER,je);let gt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Um(H,gt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Mt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,ee),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Mt),H.deleteSync(gt),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,T=null,L=0){let R=Math.pow(2,-L),B=Math.floor(v.image.width*R),ee=Math.floor(v.image.height*R),de=T!==null?T.x:0,pe=T!==null?T.y:0;nt.setTexture2D(v,0),we.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,L,0,0,de,pe,B,ee),we.unbindTexture()},this.copyTextureToTexture=function(v,T,L=null,R=null,B=0,ee=0){let de,pe,Te,je,Z,Ae,ve,Ze,Mt,gt=v.isCompressedTexture?v.mipmaps[ee]:v.image;if(L!==null)de=L.max.x-L.min.x,pe=L.max.y-L.min.y,Te=L.isBox3?L.max.z-L.min.z:1,je=L.min.x,Z=L.min.y,Ae=L.isBox3?L.min.z:0;else{let Nt=Math.pow(2,-B);de=Math.floor(v.width*Nt),pe=Math.floor(v.height*Nt),v.isDataArrayTexture?Te=gt.depth:v.isData3DTexture?Te=Math.floor(gt.depth*Nt):Te=1,je=0,Z=0,Ae=0}R!==null?(ve=R.x,Ze=R.y,Mt=R.z):(ve=0,Ze=0,Mt=0);let bt=Me.convert(T.format),fn=Me.convert(T.type),qe;T.isData3DTexture?(nt.setTexture3D(T,0),qe=H.TEXTURE_3D):T.isDataArrayTexture||T.isCompressedArrayTexture?(nt.setTexture2DArray(T,0),qe=H.TEXTURE_2D_ARRAY):(nt.setTexture2D(T,0),qe=H.TEXTURE_2D),we.activeTexture(H.TEXTURE0),we.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,T.flipY),we.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),we.pixelStorei(H.UNPACK_ALIGNMENT,T.unpackAlignment);let jt=we.getParameter(H.UNPACK_ROW_LENGTH),It=we.getParameter(H.UNPACK_IMAGE_HEIGHT),wi=we.getParameter(H.UNPACK_SKIP_PIXELS),cn=we.getParameter(H.UNPACK_SKIP_ROWS),Vi=we.getParameter(H.UNPACK_SKIP_IMAGES);we.pixelStorei(H.UNPACK_ROW_LENGTH,gt.width),we.pixelStorei(H.UNPACK_IMAGE_HEIGHT,gt.height),we.pixelStorei(H.UNPACK_SKIP_PIXELS,je),we.pixelStorei(H.UNPACK_SKIP_ROWS,Z),we.pixelStorei(H.UNPACK_SKIP_IMAGES,Ae);let si=v.isDataArrayTexture||v.isData3DTexture,Wi=T.isDataArrayTexture||T.isData3DTexture;if(v.isDepthTexture){let Nt=et.get(v),En=et.get(T),Hn=et.get(Nt.__renderTarget),Lt=et.get(En.__renderTarget);we.bindFramebuffer(H.READ_FRAMEBUFFER,Hn.__webglFramebuffer),we.bindFramebuffer(H.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let un=0;un<Te;un++)si&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,et.get(v).__webglTexture,B,Ae+un),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,et.get(T).__webglTexture,ee,Mt+un)),H.blitFramebuffer(je,Z,je+de,Z+pe,ve,Ze,ve+de,Ze+pe,H.DEPTH_BUFFER_BIT,H.NEAREST);we.bindFramebuffer(H.READ_FRAMEBUFFER,null),we.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(B!==0||v.isRenderTargetTexture||et.has(v)){let Nt=et.get(v),En=et.get(T);we.bindFramebuffer(H.READ_FRAMEBUFFER,F),we.bindFramebuffer(H.DRAW_FRAMEBUFFER,q);for(let Hn=0;Hn<Te;Hn++)si?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Nt.__webglTexture,B,Ae+Hn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Nt.__webglTexture,B),Wi?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,En.__webglTexture,ee,Mt+Hn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,En.__webglTexture,ee),B!==0?H.blitFramebuffer(je,Z,je+de,Z+pe,ve,Ze,ve+de,Ze+pe,H.COLOR_BUFFER_BIT,H.NEAREST):Wi?H.copyTexSubImage3D(qe,ee,ve,Ze,Mt+Hn,je,Z,de,pe):H.copyTexSubImage2D(qe,ee,ve,Ze,je,Z,de,pe);we.bindFramebuffer(H.READ_FRAMEBUFFER,null),we.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Wi?v.isDataTexture||v.isData3DTexture?H.texSubImage3D(qe,ee,ve,Ze,Mt,de,pe,Te,bt,fn,gt.data):T.isCompressedArrayTexture?H.compressedTexSubImage3D(qe,ee,ve,Ze,Mt,gt.width,gt.height,Te,bt,gt.data):H.texSubImage3D(qe,ee,ve,Ze,Mt,de,pe,Te,bt,fn,gt):v.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,ee,ve,Ze,de,pe,bt,fn,gt.data):v.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,ee,ve,Ze,gt.width,gt.height,bt,gt.data):H.texSubImage2D(H.TEXTURE_2D,ee,ve,Ze,de,pe,bt,fn,gt);we.pixelStorei(H.UNPACK_ROW_LENGTH,jt),we.pixelStorei(H.UNPACK_IMAGE_HEIGHT,It),we.pixelStorei(H.UNPACK_SKIP_PIXELS,wi),we.pixelStorei(H.UNPACK_SKIP_ROWS,cn),we.pixelStorei(H.UNPACK_SKIP_IMAGES,Vi),ee===0&&T.generateMipmaps===!0&&T.mipmapsAutoUpdate===!0&&H.generateMipmap(qe),we.unbindTexture()},this.initRenderTarget=function(v){et.get(v).__webglFramebuffer===void 0&&nt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?nt.setTextureCube(v,0):v.isData3DTexture?nt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?nt.setTexture2DArray(v,0):nt.setTexture2D(v,0),we.unbindTexture()},this.resetState=function(){$=0,W=0,j=null,we.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}};var vl=new z;function Ki(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;vl.copy(e),vl[n]=0,vl.normalize();let c=.5*a/(a+o),u=1-vl.angleTo(s)/l;return Math.sign(vl[t])===1?u*c:o/(a+o)+c+c*(1-u)}var to=class s extends Di{constructor(e=1,t=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new z,c=new z,u=new z(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,g=new z,m=.5/a;for(let x=0,M=0;x<d.length;x+=3,M+=2)switch(l.fromArray(d,x),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[x+0]=u.x*Math.sign(l.x)+c.x*r,d[x+1]=u.y*Math.sign(l.y)+c.y*r,d[x+2]=u.z*Math.sign(l.z)+c.z*r,h[x+0]=c.x,h[x+1]=c.y,h[x+2]=c.z,Math.floor(x/p)){case 0:g.set(1,0,0),f[M+0]=Ki(g,c,"z","y",r,n),f[M+1]=1-Ki(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),f[M+0]=1-Ki(g,c,"z","y",r,n),f[M+1]=1-Ki(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),f[M+0]=1-Ki(g,c,"x","z",r,e),f[M+1]=Ki(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),f[M+0]=1-Ki(g,c,"x","z",r,e),f[M+1]=1-Ki(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),f[M+0]=1-Ki(g,c,"x","y",r,e),f[M+1]=1-Ki(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),f[M+0]=Ki(g,c,"x","y",r,e),f[M+1]=1-Ki(g,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function er(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function L0(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}var bi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Tl={duration:.5,overwrite:!1,delay:0},Af,qn,dn,ji=1e8,$t=1/ji,xf=Math.PI*2,g2=xf/4,_2=0,D0=Math.sqrt,x2=Math.cos,v2=Math.sin,zn=function(e){return typeof e=="string"},An=function(e){return typeof e=="function"},nr=function(e){return typeof e=="number"},ch=function(e){return typeof e>"u"},Fs=function(e){return typeof e=="object"},Si=function(e){return e!==!1},wf=function(){return typeof window<"u"},Qu=function(e){return An(e)||zn(e)},N0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},jn=Array.isArray,y2=/random\([^)]+\)/g,M2=/,\s*/g,E0=/(?:-?\.?\d|\.)+/gi,Rf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Zr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,hf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Cf=/[+-]=-?[.\d]+/,S2=/[^,'"\[\]\s]+/gi,b2=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Mn,Ns,vf,Pf,Bi={},nh={},U0,F0=function(e){return(nh=io(e,Bi))&&ei},uh=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Al=function(e,t){return!t&&console.warn(e)},O0=function(e,t){return e&&(Bi[e]=t)&&nh&&(nh[e]=t)||Bi},wl=function(){return 0},E2={suppressEvents:!0,isStart:!0,kill:!1},ju={suppressEvents:!0,kill:!1},T2={suppressEvents:!0},If={},Mr=[],yf={},B0,yi={},df={},T0=30,eh=[],Lf="",Df=function(e){var t=e[0],n,i;if(Fs(t)||An(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=eh.length;i--&&!eh[i].targetTest(t););n=eh[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Of(e[i],n)))||e.splice(i,1);return e},Sr=function(e){return e._gsap||Df(es(e))[0]._gsap},Nf=function(e,t,n){return(n=e[t])&&An(n)?e[t]():ch(n)&&e.getAttribute&&e.getAttribute(t)||n},ui=function(e,t){return(e=e.split(",")).forEach(t)||e},wn=function(e){return Math.round(e*1e5)/1e5||0},yn=function(e){return Math.round(e*1e7)/1e7||0},Jr=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},A2=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},ih=function(){var e=Mr.length,t=Mr.slice(0),n,i;for(yf={},Mr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Uf=function(e){return!!(e._initted||e._startAt||e.add)},z0=function(e,t,n,i){Mr.length&&!qn&&ih(),e.render(t,n,i||!!(qn&&t<0&&Uf(e))),Mr.length&&!qn&&ih()},k0=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(S2).length<2?t:zn(e)?e.trim():e},H0=function(e){return e},zi=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},w2=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},io=function(e,t){for(var n in t)e[n]=t[n];return e},A0=function s(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Fs(t[n])?s(e[n]||(e[n]={}),t[n]):t[n]);return e},sh=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},Sl=function(e){var t=e.parent||Mn,n=e.keyframes?w2(jn(e.keyframes)):zi;if(Si(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},R2=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},G0=function(e,t,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var a=e[i],o;if(r)for(o=t[r];a&&a[r]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=a,t.parent=t._dp=e,t},hh=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,a=t._next;r?r._next=a:e[n]===t&&(e[n]=a),a?a._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},br=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},qr=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},C2=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Mf=function(e,t,n,i){return e._startAt&&(qn?e._startAt.revert(ju):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},P2=function s(e){return!e||e._ts&&s(e.parent)},w0=function(e){return e._repeat?so(e._tTime,e=e.duration()+e._rDelay)*e:0},so=function(e,t){var n=Math.floor(e=yn(e/t));return e&&n===e?n-1:n},rh=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},dh=function(e){return e._end=yn(e._start+(e._tDur/Math.abs(e._ts||e._rts||$t)||0))},fh=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=yn(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),dh(e),n._dirty||qr(n,e)),e},V0=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=rh(e.rawTime(),t),(!t._dur||Il(0,t.totalDuration(),n)-t._tTime>$t)&&t.render(n,!0)),qr(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-$t}},Us=function(e,t,n,i){return t.parent&&br(t),t._start=yn((nr(n)?n:!n&&ah(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Mn?Qi(e,n,t):e._time)+t._delay),t._end=yn(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),G0(e,t,"_first","_last",e._sort?"_start":0),ah(t)||(e._recent=t),i||V0(e,t),e._ts<0&&fh(e,e._tTime),e},W0=function(e,t){return(Bi.ScrollTrigger||uh("scrollTrigger",t))&&Bi.ScrollTrigger.create(t,e)},X0=function(e,t,n,i,r){if(kf(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!qn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&B0!==Mi.frame)return Mr.push(e),e._lazy=[r,i],1},I2=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},ah=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},L2=function(e,t,n,i){var r=e.ratio,a=t<0||!t&&(!e._start&&I2(e)&&!(!e._initted&&ah(e))||(e._ts<0||e._dp._ts<0)&&!ah(e))?0:1,o=e._rDelay,l=0,c,u,d;if(o&&e._repeat&&(l=Il(0,e._tDur,t),u=so(l,o),e._yoyo&&u&1&&(a=1-a),u!==so(e._tTime,o)&&(r=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==r||qn||i||e._zTime===$t||!t&&e._zTime){if(!e._initted&&X0(e,t,i,n,l))return;for(d=e._zTime,e._zTime=t||(n?$t:0),n||(n=t&&!d),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Mf(e,t,n,!0),e._onUpdate&&!n&&Oi(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&Oi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&br(e,1),!n&&!qn&&(Oi(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},D2=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},ro=function(e,t,n,i){var r=e._repeat,a=yn(t)||0,o=e._tTime/e._tDur;return o&&!i&&(e._time*=a/e._dur),e._dur=a,e._tDur=r?r<0?1e10:yn(a*(r+1)+e._rDelay*r):a,o>0&&!i&&fh(e,e._tTime=e._tDur*o),e.parent&&dh(e),n||qr(e.parent,e),e},R0=function(e){return e instanceof Qn?qr(e):ro(e,e._dur)},N2={_start:0,endTime:wl,totalDuration:wl},Qi=function s(e,t,n){var i=e.labels,r=e._recent||N2,a=e.duration()>=ji?r.endTime(!1):e._dur,o,l,c;return zn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?r:n).totalDuration()/100:1)):o<0?(t in i||(i[t]=a),i[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&n&&(l=l/100*(jn(n)?n[0]:n).totalDuration()),o>1?s(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},bl=function(e,t,n){var i=nr(t[1]),r=(i?2:1)+(e<2?0:1),a=t[r],o,l;if(i&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Si(l.vars.inherit)&&l.parent;a.immediateRender=Si(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[r-1]}return new Pn(t[0],a,t[r+1])},Er=function(e,t){return e||e===0?t(e):t},Il=function(e,t,n){return n<e?e:n>t?t:n},Yn=function(e,t){return!zn(e)||!(t=b2.exec(e))?"":t[1]},U2=function(e,t,n){return Er(n,function(i){return Il(e,t,i)})},Sf=[].slice,q0=function(e,t){return e&&Fs(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Fs(e[0]))&&!e.nodeType&&e!==Ns},F2=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return zn(i)&&!t||q0(i,1)?(r=n).push.apply(r,es(i)):n.push(i)})||n},es=function(e,t,n){return dn&&!t&&dn.selector?dn.selector(e):zn(e)&&!n&&(vf||!ao())?Sf.call((t||Pf).querySelectorAll(e),0):jn(e)?F2(e,n):q0(e)?Sf.call(e,0):e?[e]:[]},bf=function(e){return e=es(e)[0]||Al("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return es(t,n.querySelectorAll?n:n===e?Al("Invalid scope")||Pf.createElement("div"):e)}},Y0=function(e){return e.sort(function(){return .5-Math.random()})},$0=function(e){if(An(e))return e;var t=Fs(e)?e:{each:e},n=Yr(t.ease),i=t.from||0,r=parseFloat(t.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=t.axis,u=i,d=i;return zn(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(u=i[0],d=i[1]),function(h,f,p){var g=(p||t).length,m=a[g],x,M,E,y,A,w,_,S,P;if(!m){if(P=t.grid==="auto"?0:(t.grid||[1,ji])[1],!P){for(_=-ji;_<(_=p[P++].getBoundingClientRect().left)&&P<g;);P<g&&P--}for(m=a[g]=[],x=l?Math.min(P,g)*u-.5:i%P,M=P===ji?0:l?g*d/P-.5:i/P|0,_=0,S=ji,w=0;w<g;w++)E=w%P-x,y=M-(w/P|0),m[w]=A=c?Math.abs(c==="y"?y:E):D0(E*E+y*y),A>_&&(_=A),A<S&&(S=A);i==="random"&&Y0(m),m.max=_-S,m.min=S,m.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(P>g?g-1:c?c==="y"?g/P:P:Math.max(P,g/P))||0)*(i==="edges"?-1:1),m.b=g<0?r-g:r,m.u=Yn(t.amount||t.each)||0,n=n&&g<0?Z2(n):n}return g=(m[h]-m.min)/m.max||0,yn(m.b+(n?n(g):g)*m.v)+m.u}},Ef=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=yn(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(nr(n)?0:Yn(n))}},Z0=function(e,t){var n=jn(e),i,r;return!n&&Fs(e)&&(i=n=e.radius||ji,e.values?(e=es(e.values),(r=!nr(e[0]))&&(i*=i)):e=Ef(e.increment)),Er(t,n?An(e)?function(a){return r=e(a),Math.abs(r-a)<=i?r:a}:function(a){for(var o=parseFloat(r?a.x:a),l=parseFloat(r?a.y:0),c=ji,u=0,d=e.length,h,f;d--;)r?(h=e[d].x-o,f=e[d].y-l,h=h*h+f*f):h=Math.abs(e[d]-o),h<c&&(c=h,u=d);return u=!i||c<=i?e[u]:a,r||u===a||nr(a)?u:u+Yn(a)}:Ef(e))},J0=function(e,t,n,i){return Er(jn(e)?!t:n===!0?!!(n=0):!i,function(){return jn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},O2=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,a){return a(r)},i)}},B2=function(e,t){return function(n){return e(parseFloat(n))+(t||Yn(n))}},z2=function(e,t,n){return Q0(e,t,0,1,n)},K0=function(e,t,n){return Er(n,function(i){return e[~~t(i)]})},k2=function s(e,t,n){var i=t-e;return jn(e)?K0(e,s(0,e.length),t):Er(n,function(r){return(i+(r-e)%i)%i+e})},H2=function s(e,t,n){var i=t-e,r=i*2;return jn(e)?K0(e,s(0,e.length-1),t):Er(n,function(a){return a=(r+(a-e)%r)%r||0,e+(a>i?r-a:a)})},oo=function(e){return e.replace(y2,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(M2);return J0(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Q0=function(e,t,n,i,r){var a=t-e,o=i-n;return Er(r,function(l){return n+((l-e)/a*o||0)})},G2=function s(e,t,n,i){var r=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!r){var a=zn(e),o={},l,c,u,d,h;if(n===!0&&(i=1)&&(n=null),a)e={p:e},t={p:t};else if(jn(e)&&!jn(t)){for(u=[],d=e.length,h=d-2,c=1;c<d;c++)u.push(s(e[c-1],e[c]));d--,r=function(p){p*=d;var g=Math.min(h,~~p);return u[g](p-g)},n=t}else i||(e=io(jn(e)?[]:{},e));if(!u){for(l in t)Bf.call(o,e,l,"get",t[l]);r=function(p){return Vf(p,o)||(a?e.p:e)}}}return Er(n,r)},C0=function(e,t,n){var i=e.labels,r=ji,a,o,l;for(a in i)o=i[a]-t,o<0==!!n&&o&&r>(o=Math.abs(o))&&(l=a,r=o);return l},Oi=function(e,t,n){var i=e.vars,r=i[t],a=dn,o=e._ctx,l,c,u;if(r)return l=i[t+"Params"],c=i.callbackScope||e,n&&Mr.length&&ih(),o&&(dn=o),u=l?r.apply(c,l):r.call(c),dn=a,u},yl=function(e){return br(e),e.scrollTrigger&&e.scrollTrigger.kill(!!qn),e.progress()<1&&Oi(e,"onInterrupt"),e},no,j0=[],eg=function(e){if(e)if(e=!e.name&&e.default||e,wf()||e.headless){var t=e.name,n=An(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:wl,render:Vf,add:Bf,kill:rS,modifier:sS,rawVars:0},a={targetTest:0,get:0,getSetter:ph,aliases:{},register:0};if(ao(),e!==i){if(yi[t])return;zi(i,zi(sh(e,r),a)),io(i.prototype,io(r,sh(e,a))),yi[i.prop=t]=i,e.targetTest&&(eh.push(i),If[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}O0(t,i),e.register&&e.register(ei,i,hi)}else j0.push(e)},Qt=255,Ml={aqua:[0,Qt,Qt],lime:[0,Qt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Qt],navy:[0,0,128],white:[Qt,Qt,Qt],olive:[128,128,0],yellow:[Qt,Qt,0],orange:[Qt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Qt,0,0],pink:[Qt,192,203],cyan:[0,Qt,Qt],transparent:[Qt,Qt,Qt,0]},ff=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Qt+.5|0},tg=function(e,t,n){var i=e?nr(e)?[e>>16,e>>8&Qt,e&Qt]:0:Ml.black,r,a,o,l,c,u,d,h,f,p;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Ml[e])i=Ml[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+r+r+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Qt,i&Qt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Qt,e&Qt]}else if(e.substr(0,3)==="hsl"){if(i=p=e.match(E0),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,a=u<=.5?u*(c+1):u+c-u*c,r=u*2-a,i.length>3&&(i[3]*=1),i[0]=ff(l+1/3,r,a),i[1]=ff(l,r,a),i[2]=ff(l-1/3,r,a);else if(~e.indexOf("="))return i=e.match(Rf),n&&i.length<4&&(i[3]=1),i}else i=e.match(E0)||Ml.transparent;i=i.map(Number)}return t&&!p&&(r=i[0]/Qt,a=i[1]/Qt,o=i[2]/Qt,d=Math.max(r,a,o),h=Math.min(r,a,o),u=(d+h)/2,d===h?l=c=0:(f=d-h,c=u>.5?f/(2-d-h):f/(d+h),l=d===r?(a-o)/f+(a<o?6:0):d===a?(o-r)/f+2:(r-a)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},ng=function(e){var t=[],n=[],i=-1;return e.split(tr).forEach(function(r){var a=r.match(Zr)||[];t.push.apply(t,a),n.push(i+=a.length+1)}),t.c=n,t},P0=function(e,t,n){var i="",r=(e+i).match(tr),a=t?"hsla(":"rgba(",o=0,l,c,u,d;if(!r)return e;if(r=r.map(function(h){return(h=tg(h,t,1))&&a+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=ng(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(tr,"1").split(Zr),d=c.length-1;o<d;o++)i+=c[o]+(~l.indexOf(o)?r.shift()||a+"0,0,0,0)":(u.length?u:r.length?r:n).shift());if(!c)for(c=e.split(tr),d=c.length-1;o<d;o++)i+=c[o]+r[o];return i+c[d]},tr=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Ml)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),V2=/hsl[a]?\(/,Ff=function(e){var t=e.join(" "),n;if(tr.lastIndex=0,tr.test(t))return n=V2.test(t),e[1]=P0(e[1],n),e[0]=P0(e[0],n,ng(e[1])),!0},Rl,Mi=(function(){var s=Date.now,e=500,t=33,n=s(),i=n,r=1e3/240,a=r,o=[],l,c,u,d,h,f,p=function g(m){var x=s()-i,M=m===!0,E,y,A,w;if((x>e||x<0)&&(n+=x-t),i+=x,A=i-n,E=A-a,(E>0||M)&&(w=++d.frame,h=A-d.time*1e3,d.time=A=A/1e3,a+=E+(E>=r?0:r-E),y=1),M||(l=c(g)),y)for(f=0;f<o.length;f++)o[f](A,h,w,m)};return d={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return h/(1e3/(m||60))},wake:function(){U0&&(!vf&&wf()&&(Ns=vf=window,Pf=Ns.document||{},Bi.gsap=ei,(Ns.gsapVersions||(Ns.gsapVersions=[])).push(ei.version),F0(nh||Ns.GreenSockGlobals||!Ns.gsap&&Ns||{}),j0.forEach(eg)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(m){return setTimeout(m,a-d.time*1e3+1|0)},Rl=1,p(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Rl=0,c=wl},lagSmoothing:function(m,x){e=m||1/0,t=Math.min(x||33,e)},fps:function(m){r=1e3/(m||240),a=d.time*1e3+r},add:function(m,x,M){var E=x?function(y,A,w,_){m(y,A,w,_),d.remove(E)}:m;return d.remove(m),o[M?"unshift":"push"](E),ao(),E},remove:function(m,x){~(x=o.indexOf(m))&&o.splice(x,1)&&f>=x&&f--},_listeners:o},d})(),ao=function(){return!Rl&&Mi.wake()},Bt={},W2=/^[\d.\-M][\d.\-,\s]/,X2=/["']/g,q2=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,a=n.length,o,l,c;r<a;r++)l=n[r],o=r!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[i]=isNaN(c)?c.replace(X2,"").trim():+c,i=l.substr(o+1).trim();return t},Y2=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},$2=function(e){var t=(e+"").split("("),n=Bt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[q2(t[1])]:Y2(e).split(",").map(k0)):Bt._CE&&W2.test(e)?Bt._CE("",e):n},Z2=function(e){return function(t){return 1-e(1-t)}},Yr=function(e,t){return e&&(An(e)?e:Bt[e]||$2(e))||t},Kr=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},a;return ui(e,function(o){Bt[o]=Bi[o]=r,Bt[a=o.toLowerCase()]=n;for(var l in r)Bt[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Bt[o+"."+l]=r[l]}),r},ig=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},pf=function s(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),a=r/xf*(Math.asin(1/i)||0),o=function(u){return u===1?1:i*Math.pow(2,-10*u)*v2((u-a)*r)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:ig(o);return r=xf/r,l.config=function(c,u){return s(e,c,u)},l},mf=function s(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:ig(n);return i.config=function(r){return s(e,r)},i};ui("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;Kr(s+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});Bt.Linear.easeNone=Bt.none=Bt.Linear.easeIn;Kr("Elastic",pf("in"),pf("out"),pf());(function(s,e){var t=1/e,n=2*t,i=2.5*t,r=function(o){return o<t?s*o*o:o<n?s*Math.pow(o-1.5/e,2)+.75:o<i?s*(o-=2.25/e)*o+.9375:s*Math.pow(o-2.625/e,2)+.984375};Kr("Bounce",function(a){return 1-r(1-a)},r)})(7.5625,2.75);Kr("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});Kr("Circ",function(s){return-(D0(1-s*s)-1)});Kr("Sine",function(s){return s===1?1:-x2(s*g2)+1});Kr("Back",mf("in"),mf("out"),mf());Bt.SteppedEase=Bt.steps=Bi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,a=1-$t;return function(o){return((i*Il(0,a,o)|0)+r)*n}}};Tl.ease=Bt["quad.out"];ui("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return Lf+=s+","+s+"Params,"});var Of=function(e,t){this.id=_2++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Nf,this.set=t?t.getSetter:ph},Cl=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,ro(this,+t.duration,1,1),this.data=t.data,dn&&(this._ctx=dn,dn.data.push(this)),Rl||Mi.wake()}var e=s.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,ro(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(ao(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(fh(this,n),!r._dp||r.parent||V0(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Us(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===$t||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),z0(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+w0(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+w0(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?so(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-$t?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?rh(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-$t?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||r>0&&r<o)&&this.totalTime(Il(-Math.abs(this._delay),o,r),i!==!1),dh(this),C2(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{ao(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==$t,a;if(r)for(this._tTime-=$t,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+$t){r=!1;break}a=a._next}this.totalTime(i,r)}return this},e.startTime=function(n){if(arguments.length){this._start=yn(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Us(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Si(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?rh(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=T2);var i=qn;return qn=n,Uf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),qn=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,R0(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,R0(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Qi(this,n),Si(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Si(i)),this._dur||(this._zTime=-$t),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-$t:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-$t,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-$t)},e.eventCallback=function(n,i,r){var a=this.vars;return arguments.length>1?(i?(a[n]=i,r&&(a[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},e.then=function(n){var i=this,r=i._prom;return new Promise(function(a){var o=An(n)?n:H0,l=function(){var u=i.then;i.then=null,r&&r(),An(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=u),a(o),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){yl(this)},s})();zi(Cl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-$t,_prom:0,_ps:!1,_rts:1});var Qn=(function(s){L0(e,s);function e(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=Si(n.sortChildren),Mn&&Us(n.parent||Mn,er(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&W0(er(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,a){return bl(0,arguments,this),this},t.from=function(i,r,a){return bl(1,arguments,this),this},t.fromTo=function(i,r,a,o){return bl(2,arguments,this),this},t.set=function(i,r,a){return r.duration=0,r.parent=this,Sl(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Pn(i,r,Qi(this,a),1),this},t.call=function(i,r,a){return Us(this,Pn.delayedCall(0,i,r),a)},t.staggerTo=function(i,r,a,o,l,c,u){return a.duration=r,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new Pn(i,a,Qi(this,l)),this},t.staggerFrom=function(i,r,a,o,l,c,u){return a.runBackwards=1,Sl(a).immediateRender=Si(a.immediateRender),this.staggerTo(i,r,a,o,l,c,u)},t.staggerFromTo=function(i,r,a,o,l,c,u,d){return o.startAt=a,Sl(o).immediateRender=Si(o.immediateRender),this.staggerTo(i,r,o,l,c,u,d)},t.render=function(i,r,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:yn(i),d=this._zTime<0!=i<0&&(this._initted||!c),h,f,p,g,m,x,M,E,y,A,w,_;if(this!==Mn&&u>l&&i>=0&&(u=l),u!==this._tTime||a||d){if(o!==this._time&&c&&(u+=this._time-o,i+=this._time-o),h=u,y=this._start,E=this._ts,x=!E,d&&(c||(o=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(w=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,r,a);if(h=yn(u%m),u===l?(g=this._repeat,h=c):(A=yn(u/m),g=~~A,g&&g===A&&(h=c,g--),h>c&&(h=c)),A=so(this._tTime,m),!o&&this._tTime&&A!==g&&this._tTime-A*m-this._dur<=0&&(A=g),w&&g&1&&(h=c-h,_=1),g!==A&&!this._lock){var S=w&&A&1,P=S===(w&&g&1);if(g<A&&(S=!S),o=S?0:u%c?c:u,this._lock=1,this.render(o||(_?0:yn(g*m)),r,!c)._lock=0,this._tTime=u,!r&&this.parent&&Oi(this,"onRepeat"),this.vars.repeatRefresh&&!_&&(this.invalidate()._lock=1,A=g),o&&o!==this._time||x!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,o=S?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!_&&this.invalidate()),this._lock=0,!this._ts&&!x)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(M=D2(this,yn(o),yn(h)),M&&(u-=h-(h=M._start))),this._tTime=u,this._time=h,this._act=!!E,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&u&&c&&!r&&!A&&(Oi(this,"onStart"),this._tTime!==u))return this;if(h>=o&&i>=0)for(f=this._first;f;){if(p=f._next,(f._act||h>=f._start)&&f._ts&&M!==f){if(f.parent!==this)return this.render(i,r,a);if(f.render(f._ts>0?(h-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(h-f._start)*f._ts,r,a),h!==this._time||!this._ts&&!x){M=0,p&&(u+=this._zTime=-$t);break}}f=p}else{f=this._last;for(var C=i<0?i:h;f;){if(p=f._prev,(f._act||C<=f._end)&&f._ts&&M!==f){if(f.parent!==this)return this.render(i,r,a);if(f.render(f._ts>0?(C-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(C-f._start)*f._ts,r,a||qn&&Uf(f)),h!==this._time||!this._ts&&!x){M=0,p&&(u+=this._zTime=C?-$t:$t);break}}f=p}}if(M&&!r&&(this.pause(),M.render(h>=o?0:-$t)._zTime=h>=o?1:-1,this._ts))return this._start=y,dh(this),this.render(i,r,a);this._onUpdate&&!r&&Oi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(y===this._start||Math.abs(E)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&br(this,1),!r&&!(i<0&&!o)&&(u||o||!l)&&(Oi(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var a=this;if(nr(r)||(r=Qi(this,r,i)),!(i instanceof Cl)){if(jn(i))return i.forEach(function(o){return a.add(o,r)}),this;if(zn(i))return this.addLabel(i,r);if(An(i))i=Pn.delayedCall(0,i);else return this}return this!==i?Us(this,i,r):this},t.getChildren=function(i,r,a,o){i===void 0&&(i=!0),r===void 0&&(r=!0),a===void 0&&(a=!0),o===void 0&&(o=-ji);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Pn?r&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,a)))),c=c._next;return l},t.getById=function(i){for(var r=this.getChildren(1,1,1),a=r.length;a--;)if(r[a].vars.id===i)return r[a]},t.remove=function(i){return zn(i)?this.removeLabel(i):An(i)?this.killTweensOf(i):(i.parent===this&&hh(this,i),i===this._recent&&(this._recent=this._last),qr(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=yn(Mi.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=Qi(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,a){var o=Pn.delayedCall(0,r||wl,a);return o.data="isPause",this._hasPause=1,Us(this,o,Qi(this,i))},t.removePause=function(i){var r=this._first;for(i=Qi(this,i);r;)r._start===i&&r.data==="isPause"&&br(r),r=r._next},t.killTweensOf=function(i,r,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)yr!==o[l]&&o[l].kill(i,r);return this},t.getTweensOf=function(i,r){for(var a=[],o=es(i),l=this._first,c=nr(r),u;l;)l instanceof Pn?A2(l._targets,o)&&(c?(!yr||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&a.push(l):(u=l.getTweensOf(o,r)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(i,r){r=r||{};var a=this,o=Qi(a,i),l=r,c=l.startAt,u=l.onStart,d=l.onStartParams,h=l.immediateRender,f,p=Pn.to(a,zi({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||$t,onStart:function(){if(a.pause(),!f){var m=r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());p._dur!==m&&ro(p,m,0,1).render(p._time,!0,!0),f=1}u&&u.apply(p,d||[])}},r));return h?p.render(0):p},t.tweenFromTo=function(i,r,a){return this.tweenTo(r,zi({startAt:{time:Qi(this,i)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),C0(this,Qi(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),C0(this,Qi(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+$t)},t.shiftChildren=function(i,r,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=yn(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(r)for(c in l)l[c]>=a&&(l[c]+=i);return qr(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,a;r;)a=r._next,this.remove(r),r=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),qr(this)},t.totalDuration=function(i){var r=0,a=this,o=a._last,l=ji,c,u,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(d=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Us(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(r-=u,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=yn(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>r&&o._ts&&(r=o._end),o=c;ro(a,a===Mn&&a._time>r?a._time:r,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(i){if(Mn._ts&&(z0(Mn,rh(i,Mn)),B0=Mi.frame),Mi.frame>=T0){T0+=bi.autoSleep||120;var r=Mn._first;if((!r||!r._ts)&&bi.autoSleep&&Mi._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||Mi.sleep()}}},e})(Cl);zi(Qn.prototype,{_lock:0,_hasPause:0,_forcing:0});var J2=function(e,t,n,i,r,a,o){var l=new hi(this._pt,e,t,0,1,Gf,null,r),c=0,u=0,d,h,f,p,g,m,x,M;for(l.b=n,l.e=i,n+="",i+="",(x=~i.indexOf("random("))&&(i=oo(i)),a&&(M=[n,i],a(M,e,t),n=M[0],i=M[1]),h=n.match(hf)||[];d=hf.exec(i);)p=d[0],g=i.substring(c,d.index),f?f=(f+1)%5:g.substr(-5)==="rgba("&&(f=1),p!==h[u++]&&(m=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:m,c:p.charAt(1)==="="?Jr(m,p)-m:parseFloat(p)-m,m:f&&f<4?Math.round:0},c=hf.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(Cf.test(i)||x)&&(l.e=0),this._pt=l,l},Bf=function(e,t,n,i,r,a,o,l,c,u){An(i)&&(i=i(r||0,e,a));var d=e[t],h=n!=="get"?n:An(d)?c?e[t.indexOf("set")||!An(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,f=An(d)?c?tS:rg:Hf,p;if(zn(i)&&(~i.indexOf("random(")&&(i=oo(i)),i.charAt(1)==="="&&(p=Jr(h,i)+(Yn(h)||0),(p||p===0)&&(i=p))),!u||h!==i||Tf)return!isNaN(h*i)&&i!==""?(p=new hi(this._pt,e,t,+h||0,i-(h||0),typeof d=="boolean"?iS:ag,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!d&&!(t in e)&&uh(t,i),J2.call(this,e,t,h,i,f,l||bi.stringFilter,c))},K2=function(e,t,n,i,r){if(An(e)&&(e=El(e,r,t,n,i)),!Fs(e)||e.style&&e.nodeType||jn(e)||N0(e))return zn(e)?El(e,r,t,n,i):e;var a={},o;for(o in e)a[o]=El(e[o],r,t,n,i);return a},zf=function(e,t,n,i,r,a){var o,l,c,u;if(yi[e]&&(o=new yi[e]).init(r,o.rawVars?t[e]:K2(t[e],i,r,a,n),n,i,a)!==!1&&(n._pt=l=new hi(n._pt,r,e,0,1,o.render,o,0,o.priority),n!==no))for(c=n._ptLookup[n._targets.indexOf(r)],u=o._props.length;u--;)c[o._props[u]]=l;return o},yr,Tf,kf=function s(e,t,n){var i=e.vars,r=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,h=i.keyframes,f=i.autoRevert,p=e._dur,g=e._startAt,m=e._targets,x=e.parent,M=x&&x.data==="nested"?x.vars.targets:m,E=e._overwrite==="auto"&&!Af,y=e.timeline,A=i.easeReverse||d,w,_,S,P,C,k,V,U,F,q,$,W,j;if(y&&(!h||!r)&&(r="none"),e._ease=Yr(r,Tl.ease),e._rEase=A&&(Yr(A)||e._ease),e._from=!y&&!!i.runBackwards,e._from&&(e.ratio=1),!y||h&&!i.stagger){if(U=m[0]?Sr(m[0]).harness:0,W=U&&i[U.prop],w=sh(i,If),g&&(g._zTime<0&&g.progress(1),t<0&&u&&o&&!f?g.render(-1,!0):g.revert(u&&p?ju:E2),g._lazy=0),a){if(br(e._startAt=Pn.set(m,zi({data:"isStart",overwrite:!1,parent:x,immediateRender:!0,lazy:!g&&Si(l),startAt:null,delay:0,onUpdate:c&&function(){return Oi(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(qn||!o&&!f)&&e._startAt.revert(ju),o&&p&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&p&&!g){if(t&&(o=!1),S=zi({overwrite:!1,data:"isFromStart",lazy:o&&!g&&Si(l),immediateRender:o,stagger:0,parent:x},w),W&&(S[U.prop]=W),br(e._startAt=Pn.set(m,S)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(qn?e._startAt.revert(ju):e._startAt.render(-1,!0)),e._zTime=t,!o)s(e._startAt,$t,$t);else if(!t)return}for(e._pt=e._ptCache=0,l=p&&Si(l)||l&&!p,_=0;_<m.length;_++){if(C=m[_],V=C._gsap||Df(m)[_]._gsap,e._ptLookup[_]=q={},yf[V.id]&&Mr.length&&ih(),$=M===m?_:M.indexOf(C),U&&(F=new U).init(C,W||w,e,$,M)!==!1&&(e._pt=P=new hi(e._pt,C,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(K){q[K]=P}),F.priority&&(k=1)),!U||W)for(S in w)yi[S]&&(F=zf(S,w,e,$,C,M))?F.priority&&(k=1):q[S]=P=Bf.call(e,C,S,"get",w[S],$,M,0,i.stringFilter);e._op&&e._op[_]&&e.kill(C,e._op[_]),E&&e._pt&&(yr=e,Mn.killTweensOf(C,q,e.globalTime(t)),j=!e.parent,yr=0),e._pt&&l&&(yf[V.id]=1)}k&&Wf(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!j,h&&t<=0&&y.render(ji,!0,!0)},Q2=function(e,t,n,i,r,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,d,h,f;if(!c)for(c=e._ptCache[t]=[],h=e._ptLookup,f=e._targets.length;f--;){if(u=h[f][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Tf=1,e.vars[t]="+=0",kf(e,o),Tf=0,l?Al(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)d=c[f],u=d._pt||d,u.s=(i||i===0)&&!r?i:u.s+(i||0)+a*u.c,u.c=n-u.s,d.e&&(d.e=wn(n)+Yn(d.e)),d.b&&(d.b=u.s+Yn(d.b))},j2=function(e,t){var n=e[0]?Sr(e[0]).harness:0,i=n&&n.aliases,r,a,o,l;if(!i)return t;r=io({},t);for(a in i)if(a in r)for(l=i[a].split(","),o=l.length;o--;)r[l[o]]=r[a];return r},eS=function(e,t,n,i){var r=t.ease||i||"power1.inOut",a,o;if(jn(t))o=n[e]||(n[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:r})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:r})},El=function(e,t,n,i,r){return An(e)?e.call(t,n,i,r):zn(e)&&~e.indexOf("random(")?oo(e):e},oh=Lf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",sg={};ui(oh+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return sg[s]=1});oh=oh.split(",");var Pn=(function(s){L0(e,s);function e(n,i,r,a){var o;typeof i=="number"&&(r.duration=i,i=r,r=null),o=s.call(this,a?i:Sl(i))||this;var l=o.vars,c=l.duration,u=l.delay,d=l.immediateRender,h=l.stagger,f=l.overwrite,p=l.keyframes,g=l.defaults,m=l.scrollTrigger,x=i.parent||Mn,M=(jn(n)||N0(n)?nr(n[0]):"length"in i)?[n]:es(n),E,y,A,w,_,S,P,C;if(o._targets=M.length?Df(M):Al("GSAP target "+n+" not found. https://gsap.com",!bi.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=f,p||h||Qu(c)||Qu(u)){i=o.vars;var k=i.easeReverse||i.yoyoEase;if(E=o.timeline=new Qn({data:"nested",defaults:g||{},targets:x&&x.data==="nested"?x.vars.targets:M}),E.kill(),E.parent=E._dp=er(o),E._start=0,h||Qu(c)||Qu(u)){if(w=M.length,P=h&&$0(h),Fs(h))for(_ in h)~oh.indexOf(_)&&(C||(C={}),C[_]=h[_]);for(y=0;y<w;y++)A=sh(i,sg),A.stagger=0,k&&(A.easeReverse=k),C&&io(A,C),S=M[y],A.duration=+El(c,er(o),y,S,M),A.delay=(+El(u,er(o),y,S,M)||0)-o._delay,!h&&w===1&&A.delay&&(o._delay=u=A.delay,o._start+=u,A.delay=0),E.to(S,A,P?P(y,S,M):0),E._ease=Bt.none;E.duration()?c=u=0:o.timeline=0}else if(p){Sl(zi(E.vars.defaults,{ease:"none"})),E._ease=Yr(p.ease||i.ease||"none");var V=0,U,F,q;if(jn(p))p.forEach(function($){return E.to(M,$,">")}),E.duration();else{A={};for(_ in p)_==="ease"||_==="easeEach"||eS(_,p[_],A,p.easeEach);for(_ in A)for(U=A[_].sort(function($,W){return $.t-W.t}),V=0,y=0;y<U.length;y++)F=U[y],q={ease:F.e,duration:(F.t-(y?U[y-1].t:0))/100*c},q[_]=F.v,E.to(M,q,V),V+=q.duration;E.duration()<c&&E.to({},{duration:c-E.duration()})}}c||o.duration(c=E.duration())}else o.timeline=0;return f===!0&&!Af&&(yr=er(o),Mn.killTweensOf(M),yr=0),Us(x,er(o),r),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(d||!c&&!p&&o._start===yn(x._time)&&Si(d)&&P2(er(o))&&x.data!=="nested")&&(o._tTime=-$t,o.render(Math.max(0,-u)||0)),m&&W0(er(o),m),o}var t=e.prototype;return t.render=function(i,r,a){var o=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-$t&&!u?l:i<$t?0:i,h,f,p,g,m,x,M,E;if(!c)L2(this,i,r,a);else if(d!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=d,E=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+i,r,a);if(h=yn(d%g),d===l?(p=this._repeat,h=c):(m=yn(d/g),p=~~m,p&&p===m?(h=c,p--):h>c&&(h=c)),x=this._yoyo&&p&1,x&&(h=c-h),m=so(this._tTime,g),h===o&&!a&&this._initted&&p===m)return this._tTime=d,this;p!==m&&this.vars.repeatRefresh&&!x&&!this._lock&&h!==g&&this._initted&&(this._lock=a=1,this.render(yn(g*p),!0).invalidate()._lock=0)}if(!this._initted){if(X0(this,u?i:h,a,r,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(i,r,a)}if(this._rEase){var y=h<o;if(y!==this._inv){var A=y?o:c-o;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=A?(y?-1:1)/A:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=M=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=M=this._ease(h/c);if(this._from&&(this.ratio=M=1-M),this._tTime=d,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!r&&!m&&(Oi(this,"onStart"),this._tTime!==d))return this;for(f=this._pt;f;)f.r(M,f.d),f=f._next;E&&E.render(i<0?i:E._dur*E._ease(h/this._dur),r,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(u&&Mf(this,i,r,a),Oi(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!r&&this.parent&&Oi(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&Mf(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&br(this,1),!r&&!(u&&!o)&&(d||o||x)&&(Oi(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,a,o,l){Rl||Mi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||kf(this,c),u=this._ease(c/this._dur),Q2(this,i,r,a,o,u,c,l)?this.resetTo(i,r,a,o,1):(fh(this,0),this.parent||G0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?yl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!qn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,yr&&yr.vars.overwrite!==!0)._first||yl(this),this.parent&&a!==this.timeline.totalDuration()&&ro(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?es(i):o,c=this._ptLookup,u=this._pt,d,h,f,p,g,m,x;if((!r||r==="all")&&R2(o,l))return r==="all"&&(this._pt=0),yl(this);for(d=this._op=this._op||[],r!=="all"&&(zn(r)&&(g={},ui(r,function(M){return g[M]=1}),r=g),r=j2(o,r)),x=o.length;x--;)if(~l.indexOf(o[x])){h=c[x],r==="all"?(d[x]=r,p=h,f={}):(f=d[x]=d[x]||{},p=r);for(g in p)m=h&&h[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&hh(this,m,"_pt"),delete h[g]),f!=="all"&&(f[g]=1)}return this._initted&&!this._pt&&u&&yl(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return bl(1,arguments)},e.delayedCall=function(i,r,a,o){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(i,r,a){return bl(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,a){return Mn.killTweensOf(i,r,a)},e})(Cl);zi(Pn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});ui("staggerTo,staggerFrom,staggerFromTo",function(s){Pn[s]=function(){var e=new Qn,t=Sf.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});var Hf=function(e,t,n){return e[t]=n},rg=function(e,t,n){return e[t](n)},tS=function(e,t,n,i){return e[t](i.fp,n)},nS=function(e,t,n){return e.setAttribute(t,n)},ph=function(e,t){return An(e[t])?rg:ch(e[t])&&e.setAttribute?nS:Hf},ag=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},iS=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Gf=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},Vf=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},sS=function(e,t,n,i){for(var r=this._pt,a;r;)a=r._next,r.p===i&&r.modifier(e,t,n),r=a},rS=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?hh(this,t,"_pt"):t.dep||(n=1),t=i;return!n},aS=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Wf=function(e){for(var t=e._pt,n,i,r,a;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:a)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:a=t,t=n}e._pt=r},hi=(function(){function s(t,n,i,r,a,o,l,c,u){this.t=n,this.s=r,this.c=a,this.p=i,this.r=o||ag,this.d=l||this,this.set=c||Hf,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=aS,this.m=n,this.mt=r,this.tween=i},s})();ui(Lf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return If[s]=1});Bi.TweenMax=Bi.TweenLite=Pn;Bi.TimelineLite=Bi.TimelineMax=Qn;Mn=new Qn({sortChildren:!1,defaults:Tl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});bi.stringFilter=Ff;var $r=[],th={},oS=[],I0=0,lS=0,gf=function(e){return(th[e]||oS).map(function(t){return t()})},Pl=function(){var e=Date.now(),t=[];e-I0>2&&(gf("matchMediaInit"),$r.forEach(function(n){var i=n.queries,r=n.conditions,a,o,l,c;for(o in i)a=Ns.matchMedia(i[o]).matches,a&&(l=1),a!==r[o]&&(r[o]=a,c=1);c&&(n.revert(),l&&t.push(n))}),gf("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),I0=e,gf("matchMedia"))},og=(function(){function s(t,n){this.selector=n&&bf(n),this.data=[],this._r=[],this.isReverted=!1,this.id=lS++,t&&this.add(t)}var e=s.prototype;return e.add=function(n,i,r){An(n)&&(r=i,i=n,n=An);var a=this,o=function(){var c=dn,u=a.selector,d;return c&&c!==a&&c.data.push(a),r&&(a.selector=bf(r)),dn=a,d=i.apply(a,arguments),An(d)&&a._r.push(d),dn=c,a.selector=u,a.isReverted=!1,d};return a.last=o,n===An?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var i=dn;dn=null,n(this),dn=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof Pn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var o=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof Qn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Pn)&&c.revert&&c.revert(n);r._r.forEach(function(u){return u(n,r)}),r.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=$r.length;a--;)$r[a].id===this.id&&$r.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(Pl):o.removeEventListener("change",Pl)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},s})(),cS=(function(){function s(t){this.contexts=[],this.scope=t,dn&&dn.data.push(this)}var e=s.prototype;return e.add=function(n,i,r){Fs(n)||(n={matches:n});var a=new og(0,r||this.scope),o=a.conditions={},l,c,u;dn&&!a.selector&&(a.selector=dn.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?u=1:(l=Ns.matchMedia(n[c]),l&&($r.indexOf(a)<0&&$r.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(Pl):l.addEventListener("change",Pl),(a._mqs||(a._mqs=[])).push(l)));return u&&i(a,function(d){return a.add(null,d)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),lh={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return eg(i)})},timeline:function(e){return new Qn(e)},getTweensOf:function(e,t){return Mn.getTweensOf(e,t)},getProperty:function(e,t,n,i){zn(e)&&(e=es(e)[0]);var r=Sr(e||{}).get,a=n?H0:k0;return n==="native"&&(n=""),e&&(t?a((yi[t]&&yi[t].get||r)(e,t,n,i)):function(o,l,c){return a((yi[o]&&yi[o].get||r)(e,o,l,c))})},quickSetter:function(e,t,n){if(e=es(e),e.length>1){var i=e.map(function(u){return ei.quickSetter(u,t,n)}),r=i.length;return function(u){for(var d=r;d--;)i[d](u)}}e=e[0]||{};var a=yi[t],o=Sr(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var d=new a;no._pt=0,d.init(e,n?u+n:u,no,0,[e]),d.render(1,d),no._pt&&Vf(1,no)}:o.set(e,l);return a?c:function(u){return c(e,l,n?u+n:u,o,1)}},quickTo:function(e,t,n){var i,r=ei.to(e,zi((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,u){return r.resetTo(t,l,c,u)};return a.tween=r,a},isTweening:function(e){return Mn.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Yr(e.ease,Tl.ease)),A0(Tl,e||{})},config:function(e){return A0(bi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,a=e.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!yi[o]&&!Bi[o]&&Al(t+" effect requires "+o+" plugin.")}),df[t]=function(o,l,c){return n(es(o),zi(l||{},r),c)},a&&(Qn.prototype[t]=function(o,l,c){return this.add(df[t](o,Fs(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){Bt[e]=Yr(t)},parseEase:function(e,t){return arguments.length?Yr(e,t):Bt},getById:function(e){return Mn.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Qn(e),i,r;for(n.smoothChildTiming=Si(e.smoothChildTiming),Mn.remove(n),n._dp=0,n._time=n._tTime=Mn._time,i=Mn._first;i;)r=i._next,(t||!(!i._dur&&i instanceof Pn&&i.vars.onComplete===i._targets[0]))&&Us(n,i,i._start-i._delay),i=r;return Us(Mn,n,0),n},context:function(e,t){return e?new og(e,t):dn},matchMedia:function(e){return new cS(e)},matchMediaRefresh:function(){return $r.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Pl()},addEventListener:function(e,t){var n=th[e]||(th[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=th[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:k2,wrapYoyo:H2,distribute:$0,random:J0,snap:Z0,normalize:z2,getUnit:Yn,clamp:U2,splitColor:tg,toArray:es,selector:bf,mapRange:Q0,pipe:O2,unitize:B2,interpolate:G2,shuffle:Y0},install:F0,effects:df,ticker:Mi,updateRoot:Qn.updateRoot,plugins:yi,globalTimeline:Mn,core:{PropTween:hi,globals:O0,Tween:Pn,Timeline:Qn,Animation:Cl,getCache:Sr,_removeLinkedListItem:hh,reverting:function(){return qn},context:function(e){return e&&dn&&(dn.data.push(e),e._ctx=dn),dn},suppressOverwrites:function(e){return Af=e}}};ui("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return lh[s]=Pn[s]});Mi.add(Qn.updateRoot);no=lh.to({},{duration:0});var uS=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},hS=function(e,t){var n=e._targets,i,r,a;for(i in t)for(r=n.length;r--;)a=e._ptLookup[r][i],a&&(a=a.d)&&(a._pt&&(a=uS(a,i)),a&&a.modifier&&a.modifier(t[i],e,n[r],i))},_f=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,a){a._onInit=function(o){var l,c;if(zn(r)&&(l={},ui(r,function(u){return l[u]=1}),r=l),t){l={};for(c in r)l[c]=t(r[c]);r=l}hS(o,r)}}}},ei=lh.registerPlugin({name:"attr",init:function(e,t,n,i,r){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],i,r,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)qn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},_f("roundProps",Ef),_f("modifiers"),_f("snap",Z0))||lh;Pn.version=Qn.version=ei.version="3.15.1";U0=1;wf()&&ao();var dS=Bt.Power0,fS=Bt.Power1,pS=Bt.Power2,mS=Bt.Power3,gS=Bt.Power4,_S=Bt.Linear,xS=Bt.Quad,vS=Bt.Cubic,yS=Bt.Quart,MS=Bt.Quint,SS=Bt.Strong,bS=Bt.Elastic,ES=Bt.Back,TS=Bt.SteppedEase,AS=Bt.Bounce,wS=Bt.Sine,RS=Bt.Expo,CS=Bt.Circ;var lg,Tr,co,Jf,ta,PS,cg,Kf,IS=function(){return typeof window<"u"},sr={},ea=180/Math.PI,uo=Math.PI/180,lo=Math.atan2,ug=1e8,Qf=/([A-Z])/g,LS=/(left|right|width|margin|padding|x)/i,DS=/[\s,\(]\S/,Os={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},qf=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},NS=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},US=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},FS=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},OS=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},xg=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},vg=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},BS=function(e,t,n){return e.style[t]=n},zS=function(e,t,n){return e.style.setProperty(t,n)},kS=function(e,t,n){return e._gsap[t]=n},HS=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},GS=function(e,t,n,i,r){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(r,a)},VS=function(e,t,n,i,r){var a=e._gsap;a[t]=n,a.renderTransform(r,a)},Sn="transform",Ei=Sn+"Origin",WS=function s(e,t){var n=this,i=this.target,r=i.style,a=i._gsap;if(e in sr&&r){if(this.tfm=this.tfm||{},e!=="transform")e=Os[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=ir(i,o)}):this.tfm[e]=a.x?a[e]:ir(i,e),e===Ei&&(this.tfm.zOrigin=a.zOrigin);else return Os.transform.split(",").forEach(function(o){return s.call(n,o,t)});if(this.props.indexOf(Sn)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Ei,t,"")),e=Sn}(r||t)&&this.props.push(e,t,r[e])},yg=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},XS=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,a;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(Qf,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=Kf(),(!r||!r.isStart)&&!n[Sn]&&(yg(n),i.zOrigin&&n[Ei]&&(n[Ei]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Mg=function(e,t){var n={target:e,props:[],revert:XS,save:WS};return e._gsap||ei.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},Sg,Yf=function(e,t){var n=Tr.createElementNS?Tr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Tr.createElement(e);return n&&n.style?n:Tr.createElement(e)},ki=function s(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Qf,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&s(e,ho(t)||t,1)||""},hg="O,Moz,ms,Ms,Webkit".split(","),ho=function(e,t,n){var i=t||ta,r=i.style,a=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(hg[a]+e in r););return a<0?null:(a===3?"ms":a>=0?hg[a]:"")+e},$f=function(){IS()&&window.document&&(lg=window,Tr=lg.document,co=Tr.documentElement,ta=Yf("div")||{style:{}},PS=Yf("div"),Sn=ho(Sn),Ei=Sn+"Origin",ta.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Sg=!!ho("perspective"),Kf=ei.core.reverting,Jf=1)},dg=function(e){var t=e.ownerSVGElement,n=Yf("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),r;i.style.display="block",n.appendChild(i),co.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),co.removeChild(n),r},fg=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},bg=function(e){var t,n;try{t=e.getBBox()}catch{t=dg(e),n=1}return t&&(t.width||t.height)||n||(t=dg(e)),t&&!t.width&&!t.x&&!t.y?{x:+fg(e,["x","cx","x1"])||0,y:+fg(e,["y","cy","y1"])||0,width:0,height:0}:t},Eg=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&bg(e))},wr=function(e,t){if(t){var n=e.style,i;t in sr&&t!==Ei&&(t=Sn),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Qf,"-$1").toLowerCase())):n.removeAttribute(t)}},Ar=function(e,t,n,i,r,a){var o=new hi(e._pt,t,n,0,1,a?vg:xg);return e._pt=o,o.b=i,o.e=r,e._props.push(n),o},pg={deg:1,rad:1,turn:1},qS={grid:1,flex:1},Rr=function s(e,t,n,i){var r=parseFloat(n)||0,a=(n+"").trim().substr((r+"").length)||"px",o=ta.style,l=LS.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,h=i==="px",f=i==="%",p,g,m,x;if(i===a||!r||pg[i]||pg[a])return r;if(a!=="px"&&!h&&(r=s(e,t,n,"px")),x=e.getCTM&&Eg(e),(f||a==="%")&&(sr[t]||~t.indexOf("adius")))return p=x?e.getBBox()[l?"width":"height"]:e[u],wn(f?r/p*d:r/100*p);if(o[l?"width":"height"]=d+(h?a:i),g=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,x&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===Tr||!g.appendChild)&&(g=Tr.body),m=g._gsap,m&&f&&m.width&&l&&m.time===Mi.time&&!m.uncache)return wn(r/m.width*d);if(f&&(t==="height"||t==="width")){var M=e.style[t];e.style[t]=d+i,p=e[u],M?e.style[t]=M:wr(e,t)}else(f||a==="%")&&!qS[ki(g,"display")]&&(o.position=ki(e,"position")),g===e&&(o.position="static"),g.appendChild(ta),p=ta[u],g.removeChild(ta),o.position="absolute";return l&&f&&(m=Sr(g),m.time=Mi.time,m.width=g[u]),wn(h?p*r/d:p&&r?d/p*r:0)},ir=function(e,t,n,i){var r;return Jf||$f(),t in Os&&t!=="transform"&&(t=Os[t],~t.indexOf(",")&&(t=t.split(",")[0])),sr[t]&&t!=="transform"?(r=Nl(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:gh(ki(e,Ei))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=mh[t]&&mh[t](e,t,n)||ki(e,t)||Nf(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Rr(e,t,r,n)+n:r},YS=function(e,t,n,i){if(!n||n==="none"){var r=ho(t,e,1),a=r&&ki(e,r,1);a&&a!==n?(t=r,n=a):t==="borderColor"&&(n=ki(e,"borderTopColor"))}var o=new hi(this._pt,e.style,t,0,1,Gf),l=0,c=0,u,d,h,f,p,g,m,x,M,E,y,A;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=ki(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=e.style[t],e.style[t]=i,i=ki(e,t)||i,g?e.style[t]=g:wr(e,t)),u=[n,i],Ff(u),n=u[0],i=u[1],h=n.match(Zr)||[],A=i.match(Zr)||[],A.length){for(;d=Zr.exec(i);)m=d[0],M=i.substring(l,d.index),p?p=(p+1)%5:(M.substr(-5)==="rgba("||M.substr(-5)==="hsla(")&&(p=1),m!==(g=h[c++]||"")&&(f=parseFloat(g)||0,y=g.substr((f+"").length),m.charAt(1)==="="&&(m=Jr(f,m)+y),x=parseFloat(m),E=m.substr((x+"").length),l=Zr.lastIndex-E.length,E||(E=E||bi.units[t]||y,l===i.length&&(i+=E,o.e+=E)),y!==E&&(f=Rr(e,t,g,E)||0),o._pt={_next:o._pt,p:M||c===1?M:",",s:f,c:x-f,m:p&&p<4||t==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=t==="display"&&i==="none"?vg:xg;return Cf.test(i)&&(o.e=0),this._pt=o,o},mg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},$S=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=mg[n]||n,t[1]=mg[i]||i,t.join(" ")},ZS=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,a=n._gsap,o,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)o=r[c],sr[o]&&(l=1,o=o==="transformOrigin"?Ei:Sn),wr(n,o);l&&(wr(n,Sn),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Nl(n,1),a.uncache=1,yg(i)))}},mh={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var a=e._pt=new hi(e._pt,t,n,0,0,ZS);return a.u=i,a.pr=-10,a.tween=r,e._props.push(n),1}}},Dl=[1,0,0,1,0,0],Tg={},Ag=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},gg=function(e){var t=ki(e,Sn);return Ag(t)?Dl:t.substr(7).match(Rf).map(wn)},jf=function(e,t){var n=e._gsap||Sr(e),i=e.style,r=gg(e),a,o,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Dl:r):(r===Dl&&!e.offsetParent&&e!==co&&!n.svg&&(l=i.display,i.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,co.appendChild(e)),r=gg(e),l?i.display=l:wr(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):co.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Zf=function(e,t,n,i,r,a){var o=e._gsap,l=r||jf(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,d=o.xOffset||0,h=o.yOffset||0,f=l[0],p=l[1],g=l[2],m=l[3],x=l[4],M=l[5],E=t.split(" "),y=parseFloat(E[0])||0,A=parseFloat(E[1])||0,w,_,S,P;n?l!==Dl&&(_=f*m-p*g)&&(S=y*(m/_)+A*(-g/_)+(g*M-m*x)/_,P=y*(-p/_)+A*(f/_)-(f*M-p*x)/_,y=S,A=P):(w=bg(e),y=w.x+(~E[0].indexOf("%")?y/100*w.width:y),A=w.y+(~(E[1]||E[0]).indexOf("%")?A/100*w.height:A)),i||i!==!1&&o.smooth?(x=y-c,M=A-u,o.xOffset=d+(x*f+M*g)-x,o.yOffset=h+(x*p+M*m)-M):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=A,o.smooth=!!i,o.origin=t,o.originIsAbsolute=!!n,e.style[Ei]="0px 0px",a&&(Ar(a,o,"xOrigin",c,y),Ar(a,o,"yOrigin",u,A),Ar(a,o,"xOffset",d,o.xOffset),Ar(a,o,"yOffset",h,o.yOffset)),e.setAttribute("data-svg-origin",y+" "+A)},Nl=function(e,t){var n=e._gsap||new Of(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=ki(e,Ei)||"0",u,d,h,f,p,g,m,x,M,E,y,A,w,_,S,P,C,k,V,U,F,q,$,W,j,K,ie,ge,me,Je,N,ye;return u=d=h=g=m=x=M=E=y=0,f=p=1,n.svg=!!(e.getCTM&&Eg(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Sn]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Sn]!=="none"?l[Sn]:"")),i.scale=i.rotate=i.translate="none"),_=jf(e,n.svg),n.svg&&(n.uncache?(j=e.getBBox(),c=n.xOrigin-j.x+"px "+(n.yOrigin-j.y)+"px",W=""):W=!t&&e.getAttribute("data-svg-origin"),Zf(e,W||c,!!W||n.originIsAbsolute,n.smooth!==!1,_)),A=n.xOrigin||0,w=n.yOrigin||0,_!==Dl&&(k=_[0],V=_[1],U=_[2],F=_[3],u=q=_[4],d=$=_[5],_.length===6?(f=Math.sqrt(k*k+V*V),p=Math.sqrt(F*F+U*U),g=k||V?lo(V,k)*ea:0,M=U||F?lo(U,F)*ea+g:0,M&&(p*=Math.abs(Math.cos(M*uo))),n.svg&&(u-=A-(A*k+w*U),d-=w-(A*V+w*F))):(ye=_[6],Je=_[7],ie=_[8],ge=_[9],me=_[10],N=_[11],u=_[12],d=_[13],h=_[14],S=lo(ye,me),m=S*ea,S&&(P=Math.cos(-S),C=Math.sin(-S),W=q*P+ie*C,j=$*P+ge*C,K=ye*P+me*C,ie=q*-C+ie*P,ge=$*-C+ge*P,me=ye*-C+me*P,N=Je*-C+N*P,q=W,$=j,ye=K),S=lo(-U,me),x=S*ea,S&&(P=Math.cos(-S),C=Math.sin(-S),W=k*P-ie*C,j=V*P-ge*C,K=U*P-me*C,N=F*C+N*P,k=W,V=j,U=K),S=lo(V,k),g=S*ea,S&&(P=Math.cos(S),C=Math.sin(S),W=k*P+V*C,j=q*P+$*C,V=V*P-k*C,$=$*P-q*C,k=W,q=j),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,x=180-x),f=wn(Math.sqrt(k*k+V*V+U*U)),p=wn(Math.sqrt($*$+ye*ye)),S=lo(q,$),M=Math.abs(S)>2e-4?S*ea:0,y=N?1/(N<0?-N:N):0),n.svg&&(W=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!Ag(ki(e,Sn)),W&&e.setAttribute("transform",W))),Math.abs(M)>90&&Math.abs(M)<270&&(r?(f*=-1,M+=g<=0?180:-180,g+=g<=0?180:-180):(p*=-1,M+=M<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=h+a,n.scaleX=wn(f),n.scaleY=wn(p),n.rotation=wn(g)+o,n.rotationX=wn(m)+o,n.rotationY=wn(x)+o,n.skewX=M+o,n.skewY=E+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Ei]=gh(c)),n.xOffset=n.yOffset=0,n.force3D=bi.force3D,n.renderTransform=n.svg?KS:Sg?wg:JS,n.uncache=0,n},gh=function(e){return(e=e.split(" "))[0]+" "+e[1]},Xf=function(e,t,n){var i=Yn(t);return wn(parseFloat(t)+parseFloat(Rr(e,"x",n+"px",i)))+i},JS=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,wg(e,t)},Qr="0deg",Ll="0px",jr=") ",wg=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,h=n.skewX,f=n.skewY,p=n.scaleX,g=n.scaleY,m=n.transformPerspective,x=n.force3D,M=n.target,E=n.zOrigin,y="",A=x==="auto"&&e&&e!==1||x===!0;if(E&&(d!==Qr||u!==Qr)){var w=parseFloat(u)*uo,_=Math.sin(w),S=Math.cos(w),P;w=parseFloat(d)*uo,P=Math.cos(w),a=Xf(M,a,_*P*-E),o=Xf(M,o,-Math.sin(w)*-E),l=Xf(M,l,S*P*-E+E)}m!==Ll&&(y+="perspective("+m+jr),(i||r)&&(y+="translate("+i+"%, "+r+"%) "),(A||a!==Ll||o!==Ll||l!==Ll)&&(y+=l!==Ll||A?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+jr),c!==Qr&&(y+="rotate("+c+jr),u!==Qr&&(y+="rotateY("+u+jr),d!==Qr&&(y+="rotateX("+d+jr),(h!==Qr||f!==Qr)&&(y+="skew("+h+", "+f+jr),(p!==1||g!==1)&&(y+="scale("+p+", "+g+jr),M.style[Sn]=y||"translate(0, 0)"},KS=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,h=n.scaleY,f=n.target,p=n.xOrigin,g=n.yOrigin,m=n.xOffset,x=n.yOffset,M=n.forceCSS,E=parseFloat(a),y=parseFloat(o),A,w,_,S,P;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=uo,c*=uo,A=Math.cos(l)*d,w=Math.sin(l)*d,_=Math.sin(l-c)*-h,S=Math.cos(l-c)*h,c&&(u*=uo,P=Math.tan(c-u),P=Math.sqrt(1+P*P),_*=P,S*=P,u&&(P=Math.tan(u),P=Math.sqrt(1+P*P),A*=P,w*=P)),A=wn(A),w=wn(w),_=wn(_),S=wn(S)):(A=d,S=h,w=_=0),(E&&!~(a+"").indexOf("px")||y&&!~(o+"").indexOf("px"))&&(E=Rr(f,"x",a,"px"),y=Rr(f,"y",o,"px")),(p||g||m||x)&&(E=wn(E+p-(p*A+g*_)+m),y=wn(y+g-(p*w+g*S)+x)),(i||r)&&(P=f.getBBox(),E=wn(E+i/100*P.width),y=wn(y+r/100*P.height)),P="matrix("+A+","+w+","+_+","+S+","+E+","+y+")",f.setAttribute("transform",P),M&&(f.style[Sn]=P)},QS=function(e,t,n,i,r){var a=360,o=zn(r),l=parseFloat(r)*(o&&~r.indexOf("rad")?ea:1),c=l-i,u=i+c+"deg",d,h;return o&&(d=r.split("_")[1],d==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),d==="cw"&&c<0?c=(c+a*ug)%a-~~(c/a)*a:d==="ccw"&&c>0&&(c=(c-a*ug)%a-~~(c/a)*a)),e._pt=h=new hi(e._pt,t,n,i,c,NS),h.e=u,h.u="deg",e._props.push(n),h},_g=function(e,t){for(var n in t)e[n]=t[n];return e},jS=function(e,t,n){var i=_g({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,u,d,h,f,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[Sn]=t,o=Nl(n,1),wr(n,Sn),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Sn],a[Sn]=t,o=Nl(n,1),a[Sn]=c);for(l in sr)c=i[l],u=o[l],c!==u&&r.indexOf(l)<0&&(f=Yn(c),p=Yn(u),d=f!==p?Rr(n,l,c,p):parseFloat(c),h=parseFloat(u),e._pt=new hi(e._pt,o,l,d,h-d,qf),e._pt.u=p||0,e._props.push(l));_g(o,i)};ui("padding,margin,Width,Radius",function(s,e){var t="Top",n="Right",i="Bottom",r="Left",a=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(o){return e<2?s+o:"border"+o+s});mh[e>1?"border"+s:s]=function(o,l,c,u,d){var h,f;if(arguments.length<4)return h=a.map(function(p){return ir(o,p,c)}),f=h.join(" "),f.split(h[0]).length===5?h[0]:f;h=(u+"").split(" "),f={},a.forEach(function(p,g){return f[p]=h[g]=h[g]||h[(g-1)/2|0]}),o.init(l,f,d)}});var ep={name:"css",register:$f,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var a=this._props,o=e.style,l=n.vars.startAt,c,u,d,h,f,p,g,m,x,M,E,y,A,w,_,S,P;Jf||$f(),this.styles=this.styles||Mg(e),S=this.styles.props,this.tween=n;for(g in t)if(g!=="autoRound"&&(u=t[g],!(yi[g]&&zf(g,t,n,i,e,r)))){if(f=typeof u,p=mh[g],f==="function"&&(u=u.call(n,i,e,r),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=oo(u)),p)p(this,e,g,u,n)&&(_=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",tr.lastIndex=0,tr.test(c)||(m=Yn(c),x=Yn(u),x?m!==x&&(c=Rr(e,g,c,x)+x):m&&(u+=m)),this.add(o,"setProperty",c,u,i,r,0,0,g),a.push(g),S.push(g,0,o[g]);else if(f!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,e,r):l[g],zn(c)&&~c.indexOf("random(")&&(c=oo(c)),Yn(c+"")||c==="auto"||(c+=bi.units[g]||Yn(ir(e,g))||""),(c+"").charAt(1)==="="&&(c=ir(e,g))):c=ir(e,g),h=parseFloat(c),M=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),M&&(u=u.substr(2)),d=parseFloat(u),g in Os&&(g==="autoAlpha"&&(h===1&&ir(e,"visibility")==="hidden"&&d&&(h=0),S.push("visibility",0,o.visibility),Ar(this,o,"visibility",h?"inherit":"hidden",d?"inherit":"hidden",!d)),g!=="scale"&&g!=="transform"&&(g=Os[g],~g.indexOf(",")&&(g=g.split(",")[0]))),E=g in sr,E){if(this.styles.save(g),P=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=ki(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var C=e.style.perspective;e.style.perspective=u,u=ki(e,"perspective"),C?e.style.perspective=C:wr(e,"perspective")}d=parseFloat(u)}if(y||(A=e._gsap,A.renderTransform&&!t.parseTransform||Nl(e,t.parseTransform),w=t.smoothOrigin!==!1&&A.smooth,y=this._pt=new hi(this._pt,o,Sn,0,1,A.renderTransform,A,0,-1),y.dep=1),g==="scale")this._pt=new hi(this._pt,A,"scaleY",A.scaleY,(M?Jr(A.scaleY,M+d):d)-A.scaleY||0,qf),this._pt.u=0,a.push("scaleY",g),g+="X";else if(g==="transformOrigin"){S.push(Ei,0,o[Ei]),u=$S(u),A.svg?Zf(e,u,0,w,0,this):(x=parseFloat(u.split(" ")[2])||0,x!==A.zOrigin&&Ar(this,A,"zOrigin",A.zOrigin,x),Ar(this,o,g,gh(c),gh(u)));continue}else if(g==="svgOrigin"){Zf(e,u,1,w,0,this);continue}else if(g in Tg){QS(this,A,g,h,M?Jr(h,M+u):u);continue}else if(g==="smoothOrigin"){Ar(this,A,"smooth",A.smooth,u);continue}else if(g==="force3D"){A[g]=u;continue}else if(g==="transform"){jS(this,u,e);continue}}else g in o||(g=ho(g)||g);if(E||(d||d===0)&&(h||h===0)&&!DS.test(u)&&g in o)m=(c+"").substr((h+"").length),d||(d=0),x=Yn(u)||(g in bi.units?bi.units[g]:m),m!==x&&(h=Rr(e,g,c,x)),this._pt=new hi(this._pt,E?A:o,g,h,(M?Jr(h,M+d):d)-h,!E&&(x==="px"||g==="zIndex")&&t.autoRound!==!1?OS:qf),this._pt.u=x||0,E&&P!==u?(this._pt.b=c,this._pt.e=P,this._pt.r=FS):m!==x&&x!=="%"&&(this._pt.b=c,this._pt.r=US);else if(g in o)YS.call(this,e,g,c,M?M+u:u);else if(g in e)this.add(e,g,c||e[g],M?M+u:u,i,r);else if(g!=="parseTransform"){uh(g,u);continue}E||(g in o?S.push(g,0,o[g]):typeof e[g]=="function"?S.push(g,2,e[g]()):S.push(g,1,c||e[g])),a.push(g)}}_&&Wf(this)},render:function(e,t){if(t.tween._time||!Kf())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:ir,aliases:Os,getSetter:function(e,t,n){var i=Os[t];return i&&i.indexOf(",")<0&&(t=i),t in sr&&t!==Ei&&(e._gsap.x||ir(e,"x"))?n&&cg===n?t==="scale"?HS:kS:(cg=n||{})&&(t==="scale"?GS:VS):e.style&&!ch(e.style[t])?BS:~t.indexOf("-")?zS:ph(e,t)},core:{_removeProperty:wr,_getMatrix:jf}};ei.utils.checkPrefix=ho;ei.core.getStyleSaver=Mg;(function(s,e,t,n){var i=ui(s+","+e+","+t,function(r){sr[r]=1});ui(e,function(r){bi.units[r]="deg",Tg[r]=1}),Os[i[13]]=s+","+e,ui(n,function(r){var a=r.split(":");Os[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");ui("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){bi.units[s]="px"});ei.registerPlugin(ep);var Ul=ei.registerPlugin(ep)||ei,IT=Ul.core.Tween;var Rg={F:{a:.587,d:[["M",.066,0],["L",.066,.745],["L",.576,.745],["L",.576,.61],["L",.221,.61],["L",.221,.421],["L",.526,.421],["L",.526,.286],["L",.221,.286],["L",.221,0]]},Y:{a:.672,d:[["M",.259,0],["L",.259,.325],["L",.011,.745],["L",.188,.745],["L",.368,.429],["L",.305,.429],["L",.484,.745],["L",.661,.745],["L",.414,.326],["L",.414,0]]},P:{a:.649,d:[["M",.066,0],["L",.066,.745],["L",.352,.745],["Q",.429,.745,.4885,.718],["Q",.548,.691,.582,.638],["Q",.616,.585,.616,.507],["Q",.616,.431,.5815,.378],["Q",.547,.325,.4875,.2975],["Q",.428,.27,.352,.27],["L",.221,.27],["L",.221,0],["M",.221,.405],["L",.353,.405],["Q",.386,.405,.41,.418],["Q",.434,.431,.4475,.454],["Q",.461,.477,.461,.507],["Q",.461,.538,.4475,.561],["Q",.434,.584,.41,.597],["Q",.386,.61,.353,.61],["L",.221,.61]]},C:{a:.772,d:[["M",.42,-.012],["Q",.34,-.012,.2715,.017],["Q",.203,.046,.152,.098],["Q",.101,.15,.0725,.22],["Q",.044,.29,.044,.373],["Q",.044,.456,.072,.5265],["Q",.1,.597,.151,.6485],["Q",.202,.7,.2705,.7285],["Q",.339,.757,.42,.757],["Q",.501,.757,.5655,.73],["Q",.63,.703,.675,.658],["Q",.72,.613,.739,.558],["L",.602,.492],["Q",.583,.546,.5355,.5815],["Q",.488,.617,.42,.617],["Q",.354,.617,.304,.586],["Q",.254,.555,.2265,.5005],["Q",.199,.446,.199,.373],["Q",.199,.3,.2265,.245],["Q",.254,.19,.304,.159],["Q",.354,.128,.42,.128],["Q",.488,.128,.5355,.1635],["Q",.583,.199,.602,.253],["L",.739,.187],["Q",.72,.132,.675,.087],["Q",.63,.042,.5655,.015],["Q",.501,-.012,.42,-.012]]},O:{a:.878,d:[["M",.439,-.012],["Q",.355,-.012,.283,.017],["Q",.211,.046,.1575,.0985],["Q",.104,.151,.074,.221],["Q",.044,.291,.044,.373],["Q",.044,.455,.0735,.525],["Q",.103,.595,.1565,.647],["Q",.21,.699,.282,.728],["Q",.354,.757,.439,.757],["Q",.524,.757,.596,.728],["Q",.668,.699,.7215,.647],["Q",.775,.595,.8045,.525],["Q",.834,.455,.834,.373],["Q",.834,.291,.804,.221],["Q",.774,.151,.7205,.0985],["Q",.667,.046,.595,.017],["Q",.523,-.012,.439,-.012],["M",.439,.128],["Q",.49,.128,.5335,.146],["Q",.577,.164,.61,.1965],["Q",.643,.229,.661,.274],["Q",.679,.319,.679,.373],["Q",.679,.427,.661,.4715],["Q",.643,.516,.61,.549],["Q",.577,.582,.5335,.5995],["Q",.49,.617,.439,.617],["Q",.388,.617,.3445,.5995],["Q",.301,.582,.268,.549],["Q",.235,.516,.217,.4715],["Q",.199,.427,.199,.373],["Q",.199,.319,.217,.274],["Q",.235,.229,.268,.1965],["Q",.301,.164,.3445,.146],["Q",.388,.128,.439,.128]]},R:{a:.667,d:[["M",.066,0],["L",.066,.745],["L",.351,.745],["Q",.428,.745,.4875,.718],["Q",.547,.691,.581,.638],["Q",.615,.585,.615,.507],["Q",.615,.431,.58,.3775],["Q",.545,.324,.486,.297],["L",.656,0],["L",.482,0],["L",.298,.329],["L",.398,.27],["L",.221,.27],["L",.221,0],["M",.221,.405],["L",.352,.405],["Q",.385,.405,.409,.418],["Q",.433,.431,.4465,.454],["Q",.46,.477,.46,.507],["Q",.46,.538,.4465,.561],["Q",.433,.584,.409,.597],["Q",.385,.61,.352,.61],["L",.221,.61]]}};var na={r:.27,hex:[[-75.053,-.51,.148],[-74.585,-.51,.18],[-74.819,-.915,.194],[-74.351,-.915,.181],[-75.053,-1.32,.164],[-74.585,-1.32,.194],[-74.118,-1.32,.199],[-73.65,-1.32,.13],[-75.287,-1.725,.156],[-74.819,-1.725,.196],[-74.351,-1.725,.192],[-73.884,-1.725,.122],[-75.988,-2.13,.12],[-75.521,-2.13,.126],[-75.053,-2.13,.128],[-74.585,-2.13,.152],[-74.118,-2.13,.156],[-73.65,-2.13,.193],[-73.182,-2.13,.138],[-76.222,-2.535,.151],[-75.754,-2.535,.139],[-75.287,-2.535,.124],[-74.819,-2.535,.152],[-74.351,-2.535,.175],[-73.884,-2.535,.178],[-73.416,-2.535,.184],[-72.948,-2.535,.136],[-72.481,-2.535,.148],[-72.013,-2.535,.191],[-71.545,-2.535,.129],[-71.078,-2.535,.144],[-70.61,-2.535,.157],[-77.391,-2.94,.164],[-76.923,-2.94,.139],[-76.456,-2.94,.141],[-75.988,-2.94,.148],[-75.521,-2.94,.175],[-75.053,-2.94,.176],[-74.585,-2.94,.167],[-74.118,-2.94,.15],[-73.65,-2.94,.15],[-73.182,-2.94,.139],[-72.715,-2.94,.192],[-72.247,-2.94,.169],[-71.779,-2.94,.187],[-71.312,-2.94,.165],[-70.844,-2.94,.133],[-70.376,-2.94,.192],[-78.093,-3.345,.217],[-77.625,-3.345,.154],[-77.157,-3.345,.164],[-76.69,-3.345,.128],[-76.222,-3.345,.155],[-75.754,-3.345,.149],[-75.287,-3.345,.162],[-74.819,-3.345,.16],[-74.351,-3.345,.134],[-73.884,-3.345,.18],[-73.416,-3.345,.161],[-72.948,-3.345,.169],[-72.481,-3.345,.159],[-72.013,-3.345,.163],[-71.545,-3.345,.188],[-71.078,-3.345,.166],[-70.61,-3.345,.145],[-80.665,-3.75,.176],[-78.326,-3.75,.283],[-77.859,-3.75,.219],[-77.391,-3.75,.169],[-76.923,-3.75,.14],[-76.456,-3.75,.163],[-75.988,-3.75,.176],[-75.521,-3.75,.177],[-75.053,-3.75,.172],[-74.585,-3.75,.172],[-74.118,-3.75,.16],[-73.65,-3.75,.135],[-73.182,-3.75,.198],[-72.715,-3.75,.169],[-72.247,-3.75,.129],[-71.779,-3.75,.127],[-71.312,-3.75,.123],[-70.844,-3.75,.156],[-80.899,-4.155,.244],[-78.56,-4.155,.347],[-78.093,-4.155,.245],[-77.625,-4.155,.158],[-77.157,-4.155,.173],[-76.69,-4.155,.18],[-76.222,-4.155,.197],[-75.754,-4.155,.139],[-75.287,-4.155,.124],[-74.819,-4.155,.19],[-74.351,-4.155,.167],[-73.884,-4.155,.128],[-73.416,-4.155,.192],[-72.948,-4.155,.198],[-72.481,-4.155,.187],[-72.013,-4.155,.145],[-71.545,-4.155,.177],[-71.078,-4.155,.125],[-70.61,-4.155,.137],[-70.142,-4.155,.143],[-81.132,-4.56,.224],[-80.665,-4.56,.236],[-80.197,-4.56,.484],[-79.729,-4.56,.744],[-78.326,-4.56,.498],[-77.859,-4.56,.237],[-77.391,-4.56,.208],[-76.923,-4.56,.178],[-76.456,-4.56,.182],[-75.988,-4.56,.149],[-75.521,-4.56,.193],[-75.053,-4.56,.137],[-74.585,-4.56,.179],[-74.118,-4.56,.177],[-73.65,-4.56,.166],[-73.182,-4.56,.156],[-72.715,-4.56,.192],[-72.247,-4.56,.138],[-80.899,-4.965,.299],[-80.431,-4.965,.392],[-79.963,-4.965,.841],[-79.496,-4.965,1.125],[-78.56,-4.965,.5],[-78.093,-4.965,.347],[-77.625,-4.965,.267],[-77.157,-4.965,.179],[-76.69,-4.965,.156],[-76.222,-4.965,.137],[-75.754,-4.965,.177],[-75.287,-4.965,.192],[-74.819,-4.965,.161],[-74.351,-4.965,.13],[-73.884,-4.965,.175],[-73.416,-4.965,.186],[-72.948,-4.965,.196],[-80.665,-5.37,.226],[-80.197,-5.37,.64],[-79.729,-5.37,.569],[-79.262,-5.37,1.012],[-78.794,-5.37,.821],[-78.326,-5.37,.578],[-77.859,-5.37,.283],[-77.391,-5.37,.209],[-76.923,-5.37,.187],[-76.456,-5.37,.198],[-75.988,-5.37,.177],[-75.521,-5.37,.127],[-75.053,-5.37,.191],[-74.585,-5.37,.16],[-74.118,-5.37,.146],[-73.65,-5.37,.132],[-73.182,-5.37,.132],[-80.431,-5.775,.246],[-79.963,-5.775,.431],[-79.496,-5.775,.904],[-79.028,-5.775,1.002],[-78.56,-5.775,.965],[-78.093,-5.775,.673],[-77.625,-5.775,.316],[-77.157,-5.775,.154],[-76.69,-5.775,.168],[-76.222,-5.775,.141],[-75.754,-5.775,.188],[-75.287,-5.775,.195],[-74.819,-5.775,.192],[-74.351,-5.775,.153],[-73.884,-5.775,.19],[-73.416,-5.775,.198],[-80.665,-6.18,.204],[-80.197,-6.18,.264],[-79.729,-6.18,.601],[-79.262,-6.18,.613],[-78.794,-6.18,1.131],[-78.326,-6.18,.637],[-77.859,-6.18,.449],[-77.391,-6.18,.328],[-76.923,-6.18,.239],[-76.456,-6.18,.188],[-75.988,-6.18,.136],[-75.521,-6.18,.138],[-75.053,-6.18,.166],[-74.585,-6.18,.125],[-74.118,-6.18,.177],[-73.65,-6.18,.177],[-79.963,-6.585,.488],[-79.496,-6.585,.727],[-79.028,-6.585,1.069],[-78.56,-6.585,.953],[-78.093,-6.585,.55],[-77.625,-6.585,.358],[-77.157,-6.585,.28],[-76.69,-6.585,.186],[-76.222,-6.585,.135],[-75.754,-6.585,.181],[-75.287,-6.585,.18],[-74.819,-6.585,.168],[-74.351,-6.585,.142],[-73.884,-6.585,.157],[-73.416,-6.585,.13],[-79.729,-6.99,.473],[-79.262,-6.99,.788],[-78.794,-6.99,.974],[-78.326,-6.99,.688],[-77.859,-6.99,.511],[-77.391,-6.99,.515],[-76.923,-6.99,.267],[-76.456,-6.99,.165],[-75.988,-6.99,.153],[-75.521,-6.99,.184],[-75.053,-6.99,.146],[-74.585,-6.99,.142],[-74.118,-6.99,.191],[-79.496,-7.395,.458],[-79.028,-7.395,.614],[-78.56,-7.395,.737],[-78.093,-7.395,.988],[-77.625,-7.395,.76],[-77.157,-7.395,.459],[-76.69,-7.395,.25],[-76.222,-7.395,.209],[-75.754,-7.395,.203],[-75.287,-7.395,.184],[-74.819,-7.395,.15],[-74.351,-7.395,.146],[-79.262,-7.8,.596],[-78.794,-7.8,.823],[-78.326,-7.8,1.156],[-77.859,-7.8,1.094],[-77.391,-7.8,.548],[-76.923,-7.8,.38],[-76.456,-7.8,.268],[-75.988,-7.8,.136],[-75.521,-7.8,.197],[-75.053,-7.8,.165],[-74.585,-7.8,.166],[-74.118,-7.8,.151],[-78.56,-8.205,.878],[-78.093,-8.205,1.112],[-77.625,-8.205,.633],[-77.157,-8.205,.627],[-76.69,-8.205,.343],[-76.222,-8.205,.203],[-75.754,-8.205,.166],[-75.287,-8.205,.204],[-74.819,-8.205,.197],[-74.351,-8.205,.154],[-73.884,-8.205,.141],[-78.326,-8.61,1.087],[-77.859,-8.61,1.064],[-77.391,-8.61,.955],[-76.923,-8.61,.669],[-76.456,-8.61,.327],[-75.988,-8.61,.272],[-75.521,-8.61,.175],[-75.053,-8.61,.131],[-74.585,-8.61,.184],[-74.118,-8.61,.15],[-73.65,-8.61,.148],[-78.56,-9.015,.694],[-78.093,-9.015,.741],[-77.625,-9.015,1.223],[-77.157,-9.015,.835],[-76.69,-9.015,.572],[-76.222,-9.015,.362],[-75.754,-9.015,.189],[-75.287,-9.015,.141],[-74.819,-9.015,.193],[-74.351,-9.015,.16],[-73.884,-9.015,.132],[-73.416,-9.015,.148],[-78.326,-9.42,.474],[-77.859,-9.42,.765],[-77.391,-9.42,1.01],[-76.923,-9.42,.674],[-76.456,-9.42,.431],[-75.988,-9.42,.288],[-75.521,-9.42,.18],[-75.053,-9.42,.187],[-74.585,-9.42,.195],[-74.118,-9.42,.165],[-73.65,-9.42,.157],[-73.182,-9.42,.147],[-78.093,-9.825,.603],[-77.625,-9.825,1.101],[-77.157,-9.825,1.021],[-76.69,-9.825,.73],[-76.222,-9.825,.445],[-75.754,-9.825,.385],[-75.287,-9.825,.187],[-74.819,-9.825,.153],[-74.351,-9.825,.203],[-73.884,-9.825,.192],[-73.416,-9.825,.128],[-72.948,-9.825,.173],[-72.481,-9.825,.142],[-77.859,-10.23,.488],[-77.391,-10.23,.728],[-76.923,-10.23,.787],[-76.456,-10.23,.967],[-75.988,-10.23,.523],[-75.521,-10.23,.299],[-75.053,-10.23,.239],[-74.585,-10.23,.17],[-74.118,-10.23,.125],[-73.65,-10.23,.161],[-73.182,-10.23,.138],[-72.715,-10.23,.14],[-72.247,-10.23,.181],[-71.779,-10.23,.143],[-71.312,-10.23,.184],[-70.844,-10.23,.178],[-77.625,-10.635,.491],[-77.157,-10.635,.87],[-76.69,-10.635,1.207],[-76.222,-10.635,.801],[-75.754,-10.635,.755],[-75.287,-10.635,.48],[-74.819,-10.635,.295],[-74.351,-10.635,.15],[-73.884,-10.635,.13],[-73.416,-10.635,.165],[-72.948,-10.635,.125],[-72.481,-10.635,.169],[-72.013,-10.635,.177],[-71.545,-10.635,.145],[-71.078,-10.635,.132],[-77.391,-11.04,.728],[-76.923,-11.04,.607],[-76.456,-11.04,1.197],[-75.988,-11.04,1.092],[-75.521,-11.04,.615],[-75.053,-11.04,.459],[-74.585,-11.04,.344],[-74.118,-11.04,.151],[-73.65,-11.04,.18],[-73.182,-11.04,.189],[-72.715,-11.04,.139],[-72.247,-11.04,.158],[-71.779,-11.04,.174],[-71.312,-11.04,.149],[-70.844,-11.04,.182],[-69.909,-11.04,.128],[-77.157,-11.445,.518],[-76.69,-11.445,.777],[-76.222,-11.445,1.192],[-75.754,-11.445,.943],[-75.287,-11.445,.655],[-74.819,-11.445,.617],[-74.351,-11.445,.263],[-73.884,-11.445,.182],[-73.416,-11.445,.216],[-72.948,-11.445,.128],[-72.481,-11.445,.126],[-72.013,-11.445,.142],[-71.545,-11.445,.123],[-71.078,-11.445,.173],[-70.61,-11.445,.133],[-70.142,-11.445,.134],[-69.675,-11.445,.18],[-76.923,-11.85,.535],[-76.456,-11.85,.845],[-75.988,-11.85,.787],[-75.521,-11.85,.714],[-75.053,-11.85,.641],[-74.585,-11.85,.516],[-74.118,-11.85,.415],[-73.65,-11.85,.215],[-73.182,-11.85,.239],[-72.715,-11.85,.171],[-72.247,-11.85,.203],[-71.779,-11.85,.15],[-71.312,-11.85,.14],[-70.844,-11.85,.148],[-70.376,-11.85,.195],[-69.909,-11.85,.178],[-69.441,-11.85,.195],[-76.69,-12.255,.518],[-76.222,-12.255,.701],[-75.754,-12.255,.819],[-75.287,-12.255,1.071],[-74.819,-12.255,.791],[-74.351,-12.255,.467],[-73.884,-12.255,.353],[-73.416,-12.255,.272],[-72.948,-12.255,.227],[-72.481,-12.255,.211],[-72.013,-12.255,.139],[-71.545,-12.255,.178],[-71.078,-12.255,.166],[-70.61,-12.255,.156],[-70.142,-12.255,.161],[-69.675,-12.255,.188],[-69.207,-12.255,.151],[-76.456,-12.66,.474],[-75.988,-12.66,.738],[-75.521,-12.66,1.02],[-75.053,-12.66,1.075],[-74.585,-12.66,1.032],[-74.118,-12.66,.787],[-73.65,-12.66,.638],[-73.182,-12.66,.391],[-72.715,-12.66,.332],[-72.247,-12.66,.204],[-71.779,-12.66,.191],[-71.312,-12.66,.139],[-70.844,-12.66,.138],[-70.376,-12.66,.19],[-69.909,-12.66,.192],[-69.441,-12.66,.173],[-68.973,-12.66,.199],[-76.222,-13.065,.338],[-75.754,-13.065,.727],[-75.287,-13.065,.796],[-74.819,-13.065,.765],[-74.351,-13.065,1.173],[-73.884,-13.065,.669],[-73.416,-13.065,.496],[-72.948,-13.065,.521],[-72.481,-13.065,.362],[-72.013,-13.065,.319],[-71.545,-13.065,.326],[-71.078,-13.065,.175],[-70.61,-13.065,.168],[-70.142,-13.065,.173],[-69.675,-13.065,.155],[-69.207,-13.065,.169],[-75.988,-13.47,.389],[-75.521,-13.47,.483],[-75.053,-13.47,1.009],[-74.585,-13.47,1.009],[-74.118,-13.47,1.194],[-73.65,-13.47,1.123],[-73.182,-13.47,.64],[-72.715,-13.47,.655],[-72.247,-13.47,.461],[-71.779,-13.47,.515],[-71.312,-13.47,.399],[-70.844,-13.47,.255],[-70.376,-13.47,.174],[-69.909,-13.47,.221],[-69.441,-13.47,.14],[-76.222,-13.875,.2],[-75.754,-13.875,.324],[-75.287,-13.875,.637],[-74.819,-13.875,.507],[-74.351,-13.875,.743],[-73.884,-13.875,.698],[-73.416,-13.875,1.005],[-72.948,-13.875,1.18],[-72.481,-13.875,.74],[-72.013,-13.875,.741],[-71.545,-13.875,.674],[-71.078,-13.875,.414],[-70.61,-13.875,.355],[-70.142,-13.875,.209],[-69.675,-13.875,.244],[-69.207,-13.875,.202],[-75.988,-14.28,.215],[-75.521,-14.28,.323],[-75.053,-14.28,.293],[-74.585,-14.28,.53],[-74.118,-14.28,.827],[-73.65,-14.28,.711],[-73.182,-14.28,1.077],[-72.715,-14.28,1.077],[-72.247,-14.28,1.076],[-71.779,-14.28,.727],[-71.312,-14.28,.791],[-70.844,-14.28,.581],[-70.376,-14.28,.386],[-69.909,-14.28,.232],[-69.441,-14.28,.233],[-75.754,-14.685,.164],[-75.287,-14.685,.281],[-74.819,-14.685,.277],[-74.351,-14.685,.349],[-73.884,-14.685,.539],[-73.416,-14.685,.517],[-72.948,-14.685,.642],[-72.481,-14.685,.797],[-72.013,-14.685,.715],[-71.545,-14.685,1.117],[-71.078,-14.685,.615],[-70.61,-14.685,.519],[-70.142,-14.685,.436],[-69.675,-14.685,.408],[-75.053,-15.09,.235],[-74.585,-15.09,.166],[-74.118,-15.09,.323],[-73.65,-15.09,.341],[-73.182,-15.09,.539],[-72.715,-15.09,.671],[-72.247,-15.09,.611],[-71.779,-15.09,.868],[-71.312,-15.09,.984],[-70.844,-15.09,.844],[-70.376,-15.09,.807],[-69.909,-15.09,.675],[-69.441,-15.09,.549],[-74.819,-15.495,.171],[-74.351,-15.495,.197],[-73.884,-15.495,.266],[-73.416,-15.495,.285],[-72.948,-15.495,.299],[-72.481,-15.495,.494],[-72.013,-15.495,.729],[-71.545,-15.495,.799],[-71.078,-15.495,1.088],[-70.61,-15.495,.807],[-70.142,-15.495,.963],[-69.675,-15.495,.64],[-74.118,-15.9,.159],[-73.65,-15.9,.158],[-73.182,-15.9,.154],[-72.715,-15.9,.277],[-72.247,-15.9,.417],[-71.779,-15.9,.358],[-71.312,-15.9,.656],[-70.844,-15.9,.586],[-70.376,-15.9,.767],[-69.909,-15.9,.808],[-69.441,-15.9,.503],[-72.948,-16.305,.202],[-72.481,-16.305,.263],[-72.013,-16.305,.29],[-71.545,-16.305,.273],[-71.078,-16.305,.444],[-70.61,-16.305,.897],[-70.142,-16.305,1.08],[-69.675,-16.305,.951],[-69.207,-16.305,.498],[-72.247,-16.71,.206],[-71.779,-16.71,.198],[-71.312,-16.71,.409],[-70.844,-16.71,.467],[-70.376,-16.71,.71],[-69.909,-16.71,1.159],[-69.441,-16.71,.583],[-71.545,-17.115,.267],[-71.078,-17.115,.406],[-70.61,-17.115,.565],[-70.142,-17.115,1.03],[-69.675,-17.115,1.113],[-71.312,-17.52,.187],[-70.844,-17.52,.297],[-70.376,-17.52,.761],[-69.909,-17.52,.667],[-70.61,-17.925,.344],[-70.142,-17.925,.407]]};var _h={n:7e3,tierra:[26,36,39,44,47,52,57,60,65,73,81,86,91,94,95,96,99,104,107,111,113,115,116,117,128,129,130,141,142,146,149,150,158,162,163,166,167,170,171,172,176,180,183,184,189,192,196,197,200,201,204,205,206,207,210,211,213,214,217,218,221,222,224,227,229,230,232,233,235,236,237,238,240,243,245,246,248,249,251,253,254,256,258,259,261,264,266,267,269,270,272,274,277,279,280,282,285,287,288,290,292,293,295,298,300,301,303,306,308,309,311,313,314,316,319,321,322,324,326,327,329,330,331,332,333,334,335,336,337,338,339,340,341,342,344,346,349,350,351,352,354,355,357,358,359,362,363,364,365,367,368,370,371,372,373,375,376,378,380,381,383,384,386,388,389,391,392,393,394,395,396,397,398,399,400,401,402,404,405,406,407,409,410,412,414,417,418,419,420,422,423,425,426,427,430,431,433,435,438,439,440,441,443,444,446,448,451,452,453,454,455,456,457,459,460,461,464,465,467,469,472,473,477,478,480,481,482,485,486,487,488,490,493,494,495,498,501,503,506,507,508,510,511,512,514,515,516,519,520,522,524,527,528,530,531,532,535,536,537,540,541,544,545,548,549,550,553,555,556,558,561,562,565,566,569,570,571,574,579,582,583,584,585,587,590,591,592,595,596,597,599,600,603,604,605,608,613,616,617,619,620,621,624,625,626,629,630,633,634,635,637,638,639,642,645,646,647,650,651,654,655,658,659,660,663,668,671,672,673,675,676,679,680,681,684,685,686,688,689,692,693,694,697,699,700,701,702,705,706,707,709,710,713,714,715,718,719,720,721,723,726,727,728,730,731,734,735,736,739,740,741,743,744,747,748,749,752,754,755,756,757,760,761,762,764,765,768,769,770,773,775,777,778,781,782,783,785,786,788,789,790,791,794,795,796,798,799,802,803,804,807,809,811,812,815,816,817,820,823,824,825,828,829,830,832,833,836,837,838,841,844,845,846,849,850,851,853,854,857,858,859,862,864,866,867,870,871,872,874,875,878,879,880,883,885,887,888,891,892,893,896,898,899,900,901,904,905,906,909,912,913,914,917,919,921,922,925,926,927,929,930,933,934,935,938,939,940,942,943,946,947,951,953,954,955,956,959,960,961,964,967,968,969,972,974,976,977,980,981,985,987,988,989,993,994,995,997,998,1001,1002,1003,1006,1008,1010,1011,1014,1015,1016,1019,1022,1023,1027,1028,1029,1031,1032,1035,1036,1040,1042,1044,1045,1048,1049,1050,1053,1056,1057,1058,1061,1063,1065,1066,1069,1070,1074,1078,1082,1083,1084,1087,1090,1091,1095,1097,1098,1099,1100,1103,1104,1105,1108,1110,1111,1112,1113,1116,1117,1118,1120,1121,1124,1125,1129,1131,1133,1134,1137,1138,1139,1142,1145,1146,1150,1152,1154,1155,1158,1159,1163,1165,1167,1171,1172,1176,1179,1180,1184,1188,1189,1192,1193,1194,1197,1199,1200,1201,1202,1205,1209,1210,1213,1214,1215,1218,1220,1222,1226,1227,1228,1231,1234,1235,1236,1239,1243,1244,1247,1248,1249,1252,1254,1256,1257,1260,1261,1265,1269,1270,1273,1277,1278,1281,1282,1283,1286,1290,1291,1294,1299,1302,1303,1304,1307,1309,1311,1315,1316,1320,1324,1325,1328,1332,1333,1336,1337,1341,1343,1345,1346,1349,1351,1354,1357,1358,1359,1362,1366,1370,1371,1375,1379,1380,1383,1387,1388,1391,1392,1393,1396,1398,1400,1401,1404,1405,1409,1412,1413,1417,1419,1421,1422,1425,1426,1430,1433,1434,1435,1438,1443,1446,1447,1451,1454,1455,1456,1459,1460,1464,1468,1469,1472,1474,1476,1477,1480,1481,1485,1487,1489,1490,1493,1498,1501,1502,1506,1508,1510,1511,1514,1515,1519,1523,1524,1527,1529,1532,1535,1536,1540,1542,1543,1544,1545,1548,1553,1557,1558,1561,1563,1565,1566,1569,1570,1574,1576,1577,1578,1579,1582,1587,1590,1591,1595,1597,1599,1600,1603,1608,1612,1613,1616,1618,1621,1624,1625,1629,1631,1633,1634,1637,1639,1642,1645,1646,1647,1650,1652,1654,1655,1658,1659,1660,1663,1665,1667,1668,1671,1673,1676,1679,1680,1681,1684,1686,1688,1689,1692,1697,1701,1702,1705,1707,1710,1713,1714,1715,1718,1720,1722,1723,1726,1728,1731,1734,1735,1736,1739,1741,1743,1744,1747,1749,1752,1756,1757,1760,1762,1765,1768,1769,1770,1773,1775,1781,1783,1786,1789,1790,1791,1794,1796,1798,1799,1802,1804,1807,1809,1812,1815,1817,1820,1823,1824,1825,1828,1830,1833,1836,1838,1841,1845,1846,1849,1851,1854,1857,1858,1859,1862,1864,1867,1870,1872,1875,1878,1879,1883,1885,1888,1891,1893,1896,1898,1901,1904,1906,1909,1912,1913,1914,1917,1919,1922,1925,1927,1930,1934,1935,1938,1940,1943,1946,1947,1948,1951,1953,1956,1959,1961,1964,1967,1968,1969,1972,1974,1980,1982,1985,1987,1990,1993,1995,1998,2001,2003,2006,2008,2011,2014,2016,2019,2023,2027,2029,2032,2035,2037,2040,2042,2045,2048,2050,2056,2057,2058,2061,2063,2066,2069,2071,2074,2076,2078,2079,2082,2084,2090,2092,2095,2097,2100,2103,2105,2112,2113,2116,2118,2121,2124,2126,2129,2131,2134,2137,2139,2145,2147,2150,2152,2155,2158,2160,2165,2167,2171,2173,2175,2176,2179,2181,2184,2186,2189,2192,2194,2201,2202,2205,2207,2210,2213,2215,2218,2220,2222,2223,2226,2228,2230,2236,2239,2241,2243,2244,2247,2249,2256,2257,2262,2265,2270,2273,2275,2278,2281,2283,2285,2291,2294,2296,2299,2302,2304,2309,2311,2317,2323,2325,2328,2330,2333,2336,2338,2340,2345,2346,2351,2354,2359,2362,2364,2366,2372,2380,2383,2385,2387,2388,2391,2393,2395,2399,2400,2401,2406,2409,2414,2417,2419,2421,2422,2425,2427,2435,2440,2443,2446,2448,2453,2455,2461,2469,2472,2474,2476,2477,2480,2482,2490,2495,2501,2503,2506,2508,2510,2514,2516,2524,2529,2532,2535,2537,2542,2545,2550,2558,2561,2563,2565,2566,2571,2579,2584,2586,2590,2592,2597,2600,2605,2613,2618,2620,2621,2624,2626,2631,2634,2639,2645,2647,2650,2652,2660,2668,2673,2675,2679,2681,2686,2687,2689,2694,2702,2705,2707,2713,2715,2723,2728,2730,2734,2736,2741,2744,2749,2757,2762,2770,2775,2778,2783,2789,2791,2794,2796,2804,2812,2817,2819,2823,2825,2830,2831,2833,2838,2846,2849,2851,2854,2859,2861,2867,2872,2880,2882,2885,2888,2893,2895,2901,2906,2909,2914,2916,2920,2922,2927,2929,2935,2938,2940,2943,2948,2950,2954,2956,2961,2969,2971,2974,2975,2977,2982,2984,2990,2993,2995,2998,3003,3005,3011,3016,3018,3024,3026,3029,3032,3037,3039,3045,3050,3058,3060,3066,3071,3079,3081,3084,3087,3092,3094,3100,3105,3113,3115,3118,3121,3126,3128,3134,3136,3139,3145,3147,3149,3155,3168,3170,3173,3176,3179,3181,3183,3187,3189,3191,3202,3204,3210,3215,3223,3225,3231,3236,3238,3244,3257,3259,3265,3270,3272,3276,3278,3280,3289,3291,3293,3299,3312,3314,3320,3323,3325,3327,3333,3335,3346,3348,3354,3361,3365,3367,3369,3378,3380,3382,3388,3401,3403,3409,3414,3416,3420,3422,3424,3435,3437,3441,3443,3450,3454,3456,3458,3467,3469,3471,3477,3490,3492,3498,3503,3505,3509,3511,3513,3522,3524,3526,3532,3539,3543,3545,3547,3558,3560,3566,3568,3579,3581,3587,3594,3598,3600,3602,3606,3613,3615,3619,3621,3623,3634,3636,3647,3649,3653,3655,3657,3666,3668,3670,3676,3678,3683,3689,3691,3702,3704,3710,3712,3716,3723,3725,3733,3738,3744,3746,3757,3759,3763,3765,3767,3771,3772,3778,3780,3788,3791,3793,3799,3801,3810,3812,3814,3822,3826,3827,3833,3835,3843,3846,3848,3854,3856,3860,3867,3869,3877,3881,3882,3888,3890,3901,3902,3903,3909,3911,3915,3916,3920,3922,3924,3932,3935,3937,3943,3945,3956,3958,3966,3970,3971,3975,3977,3979,3987,3990,3992,3998,4e3,4004,4011,4013,4021,4026,4032,4034,4045,4047,4053,4055,4060,4066,4068,4076,4079,4081,4085,4087,4089,4100,4102,4110,4115,4121,4123,4134,4136,4142,4144,4155,4156,4157,4165,4170,4176,4178,4189,4191,4197,4199,4204,4210,4212,4216,4223,4225,4231,4233,4244,4246,4254,4259,4265,4267,4271,4278,4280,4286,4288,4292,4299,4301,4305,4309,4312,4314,4320,4322,4333,4335,4343,4348,4354,4356,4360,4362,4367,4369,4375,4377,4388,4390,4398,4403,4409,4411,4422,4424,4430,4432,4436,4443,4445,4449,4451,4456,4458,4464,4466,4477,4479,4483,4487,4498,4500,4504,4511,4513,4519,4521,4525,4532,4534,4538,4540,4542,4545,4553,4555,4559,4566,4568,4572,4575,4576,4580,4587,4589,4593,4595,4600,4602,4608,4610,4614,4621,4623,4627,4631,4642,4644,4648,4655,4657,4661,4665,4669,4676,4678,4682,4684,4689,4697,4699,4703,4710,4712,4716,4720,4724,4731,4733,4737,4744,4746,4750,4754,4758,4765,4767,4771,4773,4784,4786,4788,4792,4799,4801,4805,4809,4813,4820,4822,4826,4828,4833,4835,4839,4841,4843,4847,4854,4856,4860,4864,4868,4873,4875,4877,4881,4888,4890,4894,4898,4902,4909,4911,4915,4917,4923,4928,4930,4932,4936,4943,4945,4949,4957,4964,4966,4970,4977,4979,4983,4987,4991,4998,5e3,5004,5012,5017,5019,5021,5025,5032,5034,5038,5046,5053,5055,5059,5067,5068,5072,5076,5080,5087,5089,5093,5101,5106,5108,5110,5114,5121,5123,5127,5135,5142,5144,5148,5156,5161,5165,5169,5176,5178,5182,5190,5197,5199,5203,5211,5212,5216,5224,5231,5233,5237,5245,5250,5252,5254,5258,5265,5267,5271,5279,5286,5288,5292,5300,5301,5305,5309,5313,5320,5322,5326,5334,5341,5343,5347,5356,5360,5368,5375,5377,5389,5394,5398,5402,5409,5411,5423,5432,5445,5449,5457,5466,5478,5487,5500,5512,5521,5534,5555,5567,5589,5601,5610,5622,5644,5651,5656,5665,5678,5699,5733,5767,5788,5800,5822,5829,5855,5877,5911,5918,5966,6e3,6007,6055,6110,6144,6199,6233,6288,6343]};var ib={globalIntro:[2,7,"fondo"],tendencias:[7,12,"fondo"],productoHero:[13.3,18.9,"producto"],garantiaFormal:[19,24,"fondo"],sedeHuancayo:[29.3,32,"tarjeta"],enviosPeru:[34.9,37,"fondo"],mayoristaB2B:[36.8,41,"fondo"]},sb=6,Cg=s=>/\.(mp4|webm|mov|m4v)$/i.test(s);function Pg(s){let e=s?.REAL_MEDIA||{},t=s?.disponibles,n=u=>{let d=document.createElement("div");return d.className=u,d.setAttribute("aria-hidden","true"),d},i=n("cine-media"),r=n("cine-media cine-media-frente"),a={},o=Object.entries(ib).map(([u,[d,h,f]])=>{let p=e[u]||{};a[u]=0;let g=[p.src,p.fallbackSrc].filter(m=>m&&(!t||t.includes(m)));return{nombre:u,ini:d,fin:h,modo:f,c:p,fuentes:g,caja:null,el:null,lista:!1,pedida:!1}}).filter(u=>u.fuentes.length);function l(u){u.pedida=!0;let d=u.fuentes.shift();if(!d)return;let h=Cg(d),f=document.createElement(h?"video":"img"),p=u.modo==="producto"&&!h&&u.c.isCutoutPng;if(u.caja||(u.caja=n(""),(u.modo==="fondo"?i:r).append(u.caja)),u.caja.className=`cine-medio cine-medio-${u.modo}${p?" es-recorte":""}`,u.caja.replaceChildren(f),!p){let m=n("cine-velo");m.style.opacity=u.c.overlayOpacity??(u.modo==="fondo"?.55:0),u.caja.append(m)}let g=()=>{u.el===f&&(u.lista=!1,u.el=null,l(u))};u.el=f,f.addEventListener("error",g,{once:!0}),h?(f.muted=f.defaultMuted=!0,f.loop=!0,f.playsInline=!0,f.preload="auto",f.addEventListener("loadeddata",()=>{u.lista=!0},{once:!0})):(f.alt="",f.decoding="async",f.addEventListener("load",()=>{u.lista=!0},{once:!0})),f.src=d,h&&f.load()}let c=(u,d,h)=>{let f=Math.min(1,Math.max(0,Math.min((u-d)/.5,(h-u)/.35)));return f*f*(3-2*f)};return{fondo:i,frente:r,pintar(u,d,h=0){for(let f of o){let p=u>=f.ini&&u<f.fin;!f.pedida&&d&&u>=f.ini-sb&&u<f.fin&&l(f);let g=a[f.nombre]=f.lista?c(u,f.ini,f.fin):0;f.caja&&(f.caja.style.opacity=g,f.caja.style.visibility=g>0?"visible":"hidden",f.modo==="producto"?f.caja.style.transform=`translate(${(-h*6).toFixed(2)}cqw, ${(Math.sin(u*1.4)*1.4).toFixed(2)}cqh) rotate(${(Math.sin(u*.9)*1.6).toFixed(2)}deg) scale(${(.86+g*.14).toFixed(3)})`:f.modo==="fondo"&&f.el&&(f.el.style.transform=`scale(${(1.04+Math.max(0,u-f.ini)*.012).toFixed(4)})`),f.el?.tagName==="VIDEO"&&f.lista&&(p&&d?f.el.paused&&!f.negado&&(f.negado=!0,f.el.play().then(()=>{f.negado=!1},m=>{m.name==="NotAllowedError"&&f.fuentes[0]&&!Cg(f.fuentes[0])&&(f.lista=!1,l(f))})):(!f.el.paused||!p&&f.el.currentTime>0)&&(f.el.pause(),f.negado=!1,p||(f.el.currentTime=0))))}return a},pausar(){o.forEach(u=>{u.el?.tagName==="VIDEO"&&u.el.pause(),u.negado=!1})}}}var rb={"zh-TW":"zh-CN",yue:"zh-CN","pt-PT":"pt","fr-CA":"fr",qu:"es",ay:"es",gn:"es"};function Lg(s,e){let t=rb[s]||s||"es";return e[t]?t:e.en&&t!=="es"?"en":"es"}var ab={es:"es-PE",en:"en-US",pt:"pt-BR","zh-CN":"zh-CN",ja:"ja-JP",ko:"ko-KR",fr:"fr-FR",de:"de-DE"},ob={"zh-CN":4.6,ja:7,ko:6.2},Ig=/paulina|sabina|dalia|camila|m[oó]nica|elena|samantha|jenny|aria|zira|luciana|francisca|tingting|ting-ting|xiaoxiao|kyoko|nanami|yuna|sunhi|amelie|amélie|audrey|denise|hortense|anna|katja|hedda|female|google/i;function Dg(){let s=window.speechSynthesis,e=-1;if(!s)return{hablar(){},preparar(){},callar(){}};s.getVoices();let t=n=>{let i=n.slice(0,2),r=s.getVoices().filter(o=>o.lang.replace("_","-").toLowerCase().startsWith(i)),a=r.filter(o=>o.lang.replace("_","-")===n);return a.find(o=>Ig.test(o.name))||r.find(o=>Ig.test(o.name))||a[0]||r[0]||null};return{hablar(n,i,r){let a=i.findLastIndex(p=>n>=p.start);if(a<=e)return;e=a;let{start:o,end:l,text:c,tts:u}=i[a],d=ab[r]||r,h=(u||c).replace(/FYP CORP/g,"F-Y-P Corp").replace(/Corp\.(?=\s)/g,"Corp,").replace(/^(\.{3}|…+)|(\.{3}|…+)$/g,""),f=new SpeechSynthesisUtterance(h);f.lang=d,f.voice=t(d),f.rate=Math.min(1.4,Math.max(1,h.length/(ob[r]||14)/(l-o))),s.speak(f)},preparar(n,i,r){if(s.cancel(),e=i.findLastIndex(a=>n>a.start+.5),r){let a=new SpeechSynthesisUtterance(" ");a.volume=0,s.speak(a)}},callar(){s.cancel()}}}var po=46,fo="#D4AF37",Bs="#F1D27A",ps="#FAF6EC",tp="#0A0A0A",lb='"Plus Jakarta Sans", Arial, sans-serif',{lerp:tn,clamp:Rn,smoothstep:XT}=fs,np=[[0,0],[2,2.1],[7,6.3],[12,10.5],[16,15.25],[19,17.4],[24,22.2],[29,27.75],[32,30.8],[35,33.4],[37,36.41],[41,39.7],[46,44.6]],cb=s=>{let e=Math.max(1,np.findIndex(([a])=>a>=s));if(s>=po)return 44.6+s-po;let[t,n]=np[e-1],[i,r]=np[e];return n+(r-n)*(s-t)/(i-t)},Hi=[{n:"Mango Maracuy\xE1",s:"Popping Jacky",img:"img/lata-mango.webp",c:"#F6B24A"},{n:"Lychee",s:"Popping Jacky",img:"img/lata-lychee.webp",c:"#6FC4EE"},{n:"Fresa Pitahaya",s:"Popping Jacky",img:"img/lata-fresa.webp",c:"#F08A92"},{n:"Durazno",s:"Popping Jacky",img:"img/lata-durazno.webp",c:"#B5DC63"},{n:"Marca secreta",s:"Llega en 2027",secreta:!0},{n:"Caja x 24",s:"Popping Jacky",img:"img/caja-mango.png",c:"#F3C98A",caja:!0}],Ng=4,ip=2,ub=[[139.7,35.7],[100.5,13.7],[77.2,28.6],[28.9,41],[12.5,41.9],[-3.7,40.4],[18.4,-33.9],[-46.6,-23.5],[-74,40.7],[-99.1,19.4],[-118,34]],hb=[["Asia",100,34],["Europa",12,50],["\xC1frica",20,5],["Am\xE9rica",-98,42],["Per\xFA",-75.5,-10]],Ug=[["Huancayo",-75.2,-12.07],["Lima",-76.9,-12],["Trujillo",-78.9,-8.1],["Tarapoto",-76.4,-6.5],["Cusco",-72,-13.5],["Arequipa",-71.5,-16.3]];function ti(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e;let i=n.getContext("2d");t(i,s,e);let r=new Li(n);return r.colorSpace=ln,r.anisotropy=8,r}var ni=(s,e,t)=>{let n=s.createLinearGradient(0,0,e,t);return[[0,"#9C7A23"],[.35,fo],[.55,Bs],[.78,"#C9A13B"],[1,"#9C7A23"]].forEach(([i,r])=>n.addColorStop(i,r)),n},qt=(s,e,t,n,i,r)=>{s.beginPath(),s.roundRect(e,t,n,i,r)},ut=(s,e,t,n,i="left")=>{s.font=`${e} ${t}px ${lb}`,s.fillStyle=n,s.textAlign=i,s.textBaseline="middle"},ts=(s,e,t,n,i,r)=>{let a=Math.min(i/e.width,r/e.height);s.drawImage(e,t+(i-e.width*a)/2,n+(r-e.height*a)/2,e.width*a,e.height*a)},db=()=>{let s="M98 80L42 160Q36 186 58 187";for(let e=0;e<10;e++){let t=80+e*36.4;s+=`Q${t-2} 187 ${t} 172Q${t+3} 188 ${t+18.2} 188Q${t+33} 188 ${t+36.4} 172`}return s+"Q446 187 466 187Q488 186 482 160L426 80"},xh=[{p:[[87,58],[87,41],[437,41],[437,75],[87,75],[87,58]],r:16.9},{d:db()},{p:[[83,186],[83,409],[439,409],[439,186]],r:6},{p:[[182,230],[233,230],[233,323],[132,323],[132,230],[182,230]],r:6},{p:[[291,405],[291,230],[388,230],[388,405]],r:6},{p:[[340,251],[367,251],[367,319],[311,319],[311,251],[340,251]],r:6}];function sp({p:s,r:e,d:t}){let n=(o,l)=>new z((o-262)/100,(225-l)/100,0),i=new Ur;if(t){let o=null;for(let[,l,c]of t.matchAll(/([MLQ])([^MLQ]+)/g)){let u=c.trim().split(/\s+/).map(Number);if(l==="M")o=n(u[0],u[1]);else if(l==="L"){let d=n(u[0],u[1]);i.add(new fr(o,d)),o=d}else{let d=n(u[2],u[3]);i.add(new Js(o,n(u[0],u[1]),d)),o=d}}return i}let r=s.map(([o,l])=>n(o,l)),a=r[0];for(let o=1;o<r.length;o++){if(o===r.length-1){i.add(new fr(a,r[o]));break}let l=r[o].clone().lerp(r[o-1],Math.min(.5,e/100/r[o].distanceTo(r[o-1]))),c=r[o].clone().lerp(r[o+1],Math.min(.5,e/100/r[o].distanceTo(r[o+1])));a.distanceTo(l)>1e-4&&i.add(new fr(a,l)),i.add(new Js(l,r[o],c)),a=c}return i}function Gi(s,e,t,n,i){s.save(),s.translate(e-262*n,t-225*n),s.scale(n,n),s.strokeStyle=i,s.lineWidth=14,s.lineJoin=s.lineCap="round",xh.forEach(r=>{if(r.d){s.stroke(new Path2D(r.d));return}s.beginPath(),s.moveTo(...r.p[0]);for(let a=1;a<r.p.length-1;a++)s.arcTo(...r.p[a],...r.p[a+1],r.r);s.lineTo(...r.p[r.p.length-1]),s.stroke()}),s.beginPath(),s.arc(365,346,9,0,7),s.fillStyle=i,s.fill(),s.restore()}function Fg(s,e,t){let n=new Rs,i=s/2,r=e/2;return n.moveTo(-i+t,-r),n.lineTo(i-t,-r),n.absarc(i-t,-r+t,t,-Math.PI/2,0),n.lineTo(i,r-t),n.absarc(i-t,r-t,t,0,Math.PI/2),n.lineTo(-i+t,r),n.absarc(-i+t,r-t,t,Math.PI/2,Math.PI),n.lineTo(-i,-r+t),n.absarc(-i+t,-r+t,t,Math.PI,Math.PI*1.5),n}function ks(s,e,t){let n=new Br(Fg(s,e,t),10),i=n.attributes.position,r=n.attributes.uv;for(let a=0;a<i.count;a++)r.setXY(a,i.getX(a)/s+.5,i.getY(a)/e+.5);return n}var zs=(s,e,t,n,i=.03)=>new Va(Fg(s-2*i,e-2*i,t-i),{depth:n,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:4,curveSegments:12}).translate(0,0,-n);function rp(s){let e=[],t=0;for(let n of s){if(n===" "){t+=.24;continue}let i=Rg[n],r=new rl;for(let[a,...o]of i.d){let l=o.map((c,u)=>u%2?c:c+t);a==="M"?r.moveTo(...l):a==="L"?r.lineTo(...l):a==="Q"?r.quadraticCurveTo(...l):r.bezierCurveTo(...l)}e.push(...r.toShapes()),t+=i.a-.015}return new Va(e,{depth:.12,bevelEnabled:!0,bevelSize:.012,bevelThickness:.02,bevelSegments:3,curveSegments:10}).translate(0,-.35,-.06)}function ap(s){let e=new cr,t=(r,a,o,l,c)=>{let u=new ke(new Kt(r,a),new vn({color:new Et(l).multiplyScalar(c),side:xi}));u.position.set(...o),u.lookAt(0,0,0),e.add(u)};e.background=new Et("#1a140a"),t(9,3,[0,8,3],"#fff3d6",7),t(2.2,10,[-9,1,4],"#ffd98a",6),t(1.4,10,[9,0,5],"#fff6e2",7),t(8,1.2,[0,-7,5],"#c98f2a",2.4),t(6,6,[2,2,11],"#fff0cf",1.3),t(12,1,[0,3,-9],"#ffd37a",5);let n=new Ka(s),i=n.fromScene(e,.03).texture;return n.dispose(),i}var mo=s=>new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=s});async function Og(s,e={}){let t=e.base||"assets/",[n]=await Promise.all([Promise.all(Hi.map(Y=>Y.img?mo(t+Y.img):null)),Promise.all(["300","500","700","800"].map(Y=>document.fonts.load(`${Y} 40px "Plus Jakarta Sans"`))).catch(()=>{})]),i=new Qa({antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.captura});i.setClearColor(tp,0),i.toneMapping=Gr,i.toneMappingExposure=1.08,i.localClippingEnabled=!0;let r=i.domElement;r.className="cine-lienzo",r.setAttribute("aria-hidden","true");let a=document.createElement("div");a.className="cine-capa notranslate",a.setAttribute("aria-hidden","true");let o=(Y,ne,Oe="")=>`<span class="cine-m"><span class="cine-l ${Oe}" data-l="${Y}">${ne}</span></span>`;a.innerHTML=`<div class="cine-rot cine-rot-a">${o("a1",`<img src="${t}img/banderas/pe.svg" alt="">Empresa peruana`,"cine-fina")}${o("a2","Importamos y distribuimos")}${o("a3","marcas internacionales","cine-oro")}</div>
    <div class="cine-rot cine-rot-b">${o("b1","Lo que es tendencia")}${o("b2","en todo el mundo")}${o("b3","llega hasta ti","cine-oro")}</div>
    <div class="cine-rot cine-rot-c">${o("c1","Popping Jacky","cine-oro")}${o("c2","Perlas de jugo","cine-fina")}${o("c3","que explotan en tu boca","cine-fina")}${o("c4","Pronto, m\xE1s marcas")}</div>
    <div class="cine-rot cine-rot-d">${o("d1","Compra con confianza")}</div>
    <div class="cine-rot cine-rot-e">${o("e1","Comprar es f\xE1cil","cine-oro")}<div class="cine-pasos">${["Elige tus productos","Escr\xEDbenos por WhatsApp","Recibe tu pedido"].map((Y,ne)=>`<span class="cine-paso" data-paso="${ne}"><b>${ne+1}</b>${Y}</span>`).join("")}</div></div>
    <div class="cine-rot cine-rot-f">${o("f1","Sede central")}${o("f2","Huancayo, Jun\xEDn","cine-oro")}</div>
    <div class="cine-rot cine-rot-f">${o("g1","En constante")}${o("g2","expansi\xF3n")}${o("g3","con m\xE1s sedes","cine-oro")}</div>
    <div class="cine-rot cine-rot-f">${o("h1","Enviamos")}${o("h2","a todo el Per\xFA","cine-oro")}</div>
    <div class="cine-noche"></div>
    <div class="cine-duo"><div data-duo="0"><img src="${t}${Hi[5].img}" alt=""><b class="cine-oro">Al por mayor</b><i>para tu negocio</i></div><div data-duo="1"><img src="${t}${Hi[0].img}" alt=""><b class="cine-oro">Por unidad</b><i>para ti</i></div></div>
    <div class="cine-destello"></div><p class="cine-sub"><span></span></p>`;let l=Pg(e.contenido);s.append(l.fondo,r,l.frente,a);let c=Y=>a.querySelector(Y),u=new cr;u.environment=ap(i);let d=new Xn(30,16/9,.1,80),h=new zr("#ffe9b8",1.6);h.position.set(-4,6,8),u.add(h);let f={value:-9},p=new Zi({color:"#E0B63C",metalness:1,roughness:.24}),g=p.clone();g.onBeforeCompile=Y=>{Y.uniforms.uBarrido=f,Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMundo;`).replace("#include <project_vertex>",`#include <project_vertex>
vMundo=(modelMatrix*vec4(transformed,1.)).xyz;`),Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vMundo; uniform float uBarrido;`).replace("#include <emissivemap_fragment>","float bz=(vMundo.x+vMundo.y*.45-uBarrido); totalEmissiveRadiance+=vec3(1.,.8,.42)*(exp(-bz*bz*5.)*.95+.05)+vec3(1.,.95,.8)*exp(-bz*bz*60.)*.9;")};let m=new Zi({color:"#17130c",metalness:.85,roughness:.34}),x=(Y,ne)=>new vn({map:Y,transparent:!0,toneMapped:!1,...ne}),M=ti(128,128,Y=>{let ne=Y.createRadialGradient(64,64,0,64,64,64);ne.addColorStop(0,"rgba(255,240,200,1)"),ne.addColorStop(.18,"rgba(255,205,105,.6)"),ne.addColorStop(.5,"rgba(212,160,50,.14)"),ne.addColorStop(1,"rgba(212,160,50,0)"),Y.fillStyle=ne,Y.fillRect(0,0,128,128)}),E=ti(512,32,Y=>{let ne=Y.createRadialGradient(256,256,0,256,256,256);ne.addColorStop(0,"#fff"),ne.addColorStop(.25,"rgba(255,220,130,.9)"),ne.addColorStop(1,"rgba(212,160,50,0)"),Y.setTransform(1,0,0,1/16,0,0),Y.fillStyle=ne,Y.fillRect(0,0,512,512)}),y=(Y,ne,Oe)=>{let Ne=new ke(new Kt(ne,Oe),new vn({map:Y,transparent:!0,blending:Ji,depthWrite:!1,depthTest:!1,toneMapped:!1}));return Ne.renderOrder=20,Ne},A=new ke(new Kt(40,26),new vn({map:ti(256,256,Y=>{let ne=Y.createRadialGradient(128,128,0,128,128,128);ne.addColorStop(0,"rgba(150,108,30,.55)"),ne.addColorStop(.45,"rgba(90,64,18,.2)"),ne.addColorStop(1,"rgba(10,10,10,0)"),Y.fillStyle=ne,Y.fillRect(0,0,256,256)}),transparent:!0,depthWrite:!1,toneMapped:!1}));A.position.z=-11,A.renderOrder=-5,u.add(A);let w=240,_=new Jt,S=new Float32Array(w*3).map((Y,ne)=>Math.abs(Math.sin(ne*91.7+3)*43758.5)%1);_.setAttribute("position",new Gn(new Float32Array(w*3),3));let P=new Nr(_,new dr({map:M,size:.13,transparent:!0,depthWrite:!1,blending:Ji,opacity:.5,toneMapped:!1}));P.frustumCulled=!1,u.add(P);let C=new Ot,k=new Ot;u.add(C),C.add(k);let V=xh.map(Y=>{let ne=new Cs(sp(Y),Y.d?340:180,.07,8,!1),Oe=new ke(ne,g);return Oe.userData.n=ne.index.count,k.add(Oe),Oe}),U=new ke(new _i(.09,16,12),g);U.position.set(1.03,-1.21,0),k.add(U);let F=rp("FYP CORP");F.computeBoundingBox();let q=F.boundingBox.max.x,$=new ke(F,g);C.add($);let W=new gi(new z(0,-1,0),0),j=new gi(new z(0,1,0),0);g.clippingPlanes=[W,j],g.transparent=!0;let K=y(E,13,.16),ie=y(E,13,.16),ge=y(M,3,3);u.add(K,ie,ge);let me=new Ot;u.add(me),me.add(new ke(zs(2.3,4.7,.36,.2,.05),p),new ke(zs(2.24,4.64,.33,.02,.03).translate(0,0,.065),m));let Je=document.createElement("canvas");Je.width=640,Je.height=1340;let N=Je.getContext("2d"),ye=new Li(Je);ye.colorSpace=ln,ye.anisotropy=8;let Be=new ke(ks(2.14,4.5,.28),x(ye));Be.position.z=.1,me.add(Be);let Xe="Productos en tendencia",Pe="";function Ye(Y,ne,Oe){let Ne=`${Y}|${ne.toFixed(2)}|${Oe}`;if(Ne===Pe)return;Pe=Ne;let ht=N.createLinearGradient(0,0,0,1340);ht.addColorStop(0,"#2a2010"),ht.addColorStop(.4,"#141009"),ht.addColorStop(1,tp),N.fillStyle=ht,N.fillRect(0,0,640,1340),N.fillStyle="#000",qt(N,230,26,180,46,23),N.fill(),Gi(N,92,150,.16,Bs),ut(N,800,38,ps),N.fillText("FYP CORP",150,152),qt(N,40,215,560,96,48),N.fillStyle="rgba(250,246,236,.08)",N.fill(),N.lineWidth=3,N.strokeStyle=fo,N.stroke(),N.lineWidth=6,N.strokeStyle=Bs,N.beginPath(),N.arc(90,260,15,0,7),N.moveTo(101,271),N.lineTo(113,283),N.stroke();let Tt=Xe.slice(0,Y);ut(N,700,35,ps),N.fillText(Tt,134,264),Oe&&(N.fillStyle=Bs,N.fillRect(138+N.measureText(Tt).width,242,4,44)),[0,1,3,5].forEach((ct,pt)=>{let kt=Rn(ne*2.2-pt*.3,0,1);if(kt<=0)return;let an=40+pt%2*290,pn=360+Math.floor(pt/2)*460+(1-kt)*60;N.globalAlpha=kt,N.fillStyle=ps,qt(N,an,pn,270,430,34),N.fill(),N.fillStyle=Hi[ct].c,qt(N,an+14,pn+14,242,310,24),N.fill(),n[ct]&&ts(N,n[ct],an+34,pn+34,202,270),ut(N,800,27,"#1A1A1A"),N.fillText(Hi[ct].n,an+20,pn+362),ut(N,500,22,"#6B5310"),N.fillText(Hi[ct].s,an+20,pn+397),N.globalAlpha=1}),ye.needsUpdate=!0}let Ct=(Y,ne,Oe,Ne,ht,Tt)=>{Y.fillStyle=ht,Y.beginPath(),Y.arc(ne,Oe,Ne,0,7),Y.fill(),Y.strokeStyle=Tt,Y.lineWidth=Ne*.24,Y.lineCap=Y.lineJoin="round",Y.beginPath(),Y.moveTo(ne-Ne*.42,Oe+Ne*.04),Y.lineTo(ne-Ne*.1,Oe+Ne*.36),Y.lineTo(ne+Ne*.46,Oe-Ne*.32),Y.stroke()};function Qe(Y,ne,Oe,Ne){let ht=`p|${Y.toFixed(2)}|${ne.toFixed(2)}|${Oe.toFixed(2)}|${Ne.toFixed(2)}`;if(ht===Pe)return;Pe=ht;let Tt=N.createLinearGradient(0,0,0,1340);if(Tt.addColorStop(0,"#2a2010"),Tt.addColorStop(.4,"#141009"),Tt.addColorStop(1,tp),N.fillStyle=Tt,N.fillRect(0,0,640,1340),N.fillStyle="#000",qt(N,230,26,180,46,23),N.fill(),Gi(N,92,150,.16,Bs),ut(N,800,38,ps),N.fillText("FYP CORP",150,152),Oe<=0)[0,1,2,3].forEach((ct,pt)=>{let kt=40+pt%2*290,an=225+Math.floor(pt/2)*440,pn=Rn(Y-(pt===0?0:pt===3?1:9),0,1);N.fillStyle=ps,qt(N,kt,an,270,415,34),N.fill(),N.fillStyle=Hi[ct].c,qt(N,kt+14,an+14,242,300,24),N.fill(),n[ct]&&ts(N,n[ct],kt+34,an+30,202,268),ut(N,800,27,"#1A1A1A"),N.fillText(Hi[ct].n,kt+20,an+349),ut(N,500,22,"#6B5310"),N.fillText(Hi[ct].s,kt+20,an+384),pn>0&&(N.lineWidth=10,N.strokeStyle=fo,qt(N,kt,an,270,415,34),N.stroke(),Ct(N,kt+222,an+48,36*pn+2,fo,"#1A1A1A"))}),qt(N,40,1140,560,116,58),N.fillStyle=ne>.5?ni(N,640,1256):"#1b160c",N.fill(),N.lineWidth=5,N.strokeStyle=ne>.5?"#FFF1C4":fo,N.stroke(),ut(N,800,34,ne>.5?"#1A1A1A":Bs,"center"),N.fillText("COTIZAR POR WHATSAPP",320,1200);else{let ct=(pt,kt,an,pn)=>{if(pn<=0)return;N.globalAlpha=pn,ut(N,700,33,"#1A1A1A");let la=Math.max(...pt.map(Vt=>N.measureText(Vt).width))+60,tt=42+pt.length*44,st=an?600-la:40;N.fillStyle=an?"#E9CF7D":ps,qt(N,st,kt+(1-pn)*40,la,tt,32),N.fill(),N.fillStyle="#1A1A1A",pt.forEach((Vt,mn)=>N.fillText(Vt,st+30,kt+(1-pn)*40+44+mn*44)),N.globalAlpha=1};if(N.fillStyle="rgba(212,175,55,.5)",N.fillRect(0,214,640,3),ct(["Hola, quiero cotizar","estos productos"],262,!0,Rn(Oe*2,0,1)),ct(["\xA1Claro! Te ayudamos","con tu pedido"],424,!1,Rn(Oe*2-1,0,1)),Ne>0){N.globalAlpha=Rn(Ne*1.5,0,1);let pt=610+(1-Ne)*120;N.fillStyle=ps,qt(N,40,pt,560,640,44),N.fill(),N.fillStyle=Hi[5].c,qt(N,62,pt+22,516,400,30),N.fill(),n[5]&&ts(N,n[5],100,pt+40,440,364),Ct(N,320,pt+440,62*Rn(Ne,.01,1),fo,"#1A1A1A"),ut(N,800,46,"#1A1A1A","center"),N.fillText("Pedido entregado",320,pt+568),N.globalAlpha=1}}ye.needsUpdate=!0}let fe=1.5,se=2.06,X=zs(fe+.05,se+.05,.17,.05,.02),le=ks(fe,se,.15),re=Hi.map((Y,ne)=>{let Oe=new Ot,Ne=720,ht=990,Tt=ti(Ne,ht,pt=>{if(pt.fillStyle=Y.secreta?"#120f09":ps,pt.fillRect(0,0,Ne,ht),Y.secreta){let kt=pt.createRadialGradient(Ne/2,380,10,Ne/2,380,420);kt.addColorStop(0,"rgba(212,175,55,.5)"),kt.addColorStop(1,"rgba(212,175,55,0)"),pt.fillStyle=kt,pt.fillRect(0,0,Ne,790),ut(pt,800,430,ni(pt,Ne,600),"center"),pt.fillText("?",Ne/2,400)}else{let kt=pt.createRadialGradient(Ne/2,330,20,Ne/2,380,560);kt.addColorStop(0,"#fff"),kt.addColorStop(.25,Y.c),kt.addColorStop(1,Y.c),pt.fillStyle=kt,qt(pt,30,30,Ne-60,740,52),pt.fill(),n[ne]&&ne!==ip&&(pt.save(),pt.shadowColor="rgba(60,30,0,.45)",pt.shadowBlur=40,pt.shadowOffsetY=24,ts(pt,n[ne],Y.caja?60:120,70,Y.caja?Ne-120:Ne-240,660),pt.restore())}ut(pt,800,62,Y.secreta?Bs:"#1A1A1A"),pt.fillText(Y.n,46,842,Ne-92),ut(pt,500,44,Y.secreta?ps:"#6B5310"),pt.fillText(Y.s,46,912)}),ct=new ke(le,x(Tt));if(ct.position.z=.025,Oe.add(new ke(X,p),ct),ne===ip&&n[ne]){let pt=new Fn(n[ne]);pt.colorSpace=ln,pt.anisotropy=8,pt.needsUpdate=!0;let kt=1.36,an=new ke(new Kt(kt*n[ne].width/n[ne].height,kt),x(pt));an.position.set(0,.2,.04),an.renderOrder=3,Oe.add(an),Oe.userData.lata=an}return u.add(Oe),Oe}),Ce=Y=>{let ne=document.createElement("canvas").getContext("2d");ut(ne,800,64,"#000");let Oe=Math.ceil(ne.measureText(Y).width)+170,Ne=136,ht=ti(Oe,Ne,ct=>{qt(ct,3,3,Oe-6,Ne-6,65),ct.fillStyle=ni(ct,Oe,Ne),ct.fill(),ct.lineWidth=3,ct.strokeStyle="#FCEBB4",ct.stroke(),ct.fillStyle="#1A1A1A",ct.beginPath(),ct.arc(72,Ne/2,27,0,7),ct.fill(),ct.strokeStyle=Bs,ct.lineWidth=8,ct.lineCap=ct.lineJoin="round",ct.beginPath(),ct.moveTo(60,69),ct.lineTo(69,78),ct.lineTo(85,58),ct.stroke(),ut(ct,800,64,"#1A1A1A"),ct.fillText(Y,118,Ne/2+3)}),Tt=new ke(new Kt(Oe/Ne,1),x(ht));return Tt.userData.w=Oe/Ne,Tt.renderOrder=6,u.add(Tt),Tt},xe=["100% originales","Registro sanitario","Boleta o factura"].map(Ce),Ue=new ke(new ka(.2,40),new vn({color:"#fff",transparent:!0,opacity:.8,depthTest:!1,toneMapped:!1}));Ue.renderOrder=22;let Fe=new ke(new Wa(.965,1,80),new vn({color:Bs,transparent:!0,depthTest:!1,toneMapped:!1,blending:Ji}));Fe.renderOrder=21,u.add(Ue,Fe);let $e=new _i(1,28,20),dt=Array.from({length:13},(Y,ne)=>{let Oe=new ke($e,new Zi({color:["#F2707E","#F6A04A","#F08A92"][ne%3],roughness:.12,metalness:.15,transparent:!0,emissive:"#5a1520",emissiveIntensity:.5})),Ne=new ke(Fe.geometry,Fe.material.clone());Ne.renderOrder=21,u.add(Oe,Ne);let ht=ne/13*Math.PI*2+.4;return{m:Oe,o:Ne,g:ht,r:1.75+ne*7%5*.17,tam:.13+ne*5%4*.035,cuando:ne*5%13/13}}),rt=new Ot,H=new Ot,zt=2.5;rt.add(H),u.add(rt);let yt=(Y,ne,Oe=zt)=>{let Ne=ne*Math.PI/180,ht=Y*Math.PI/180;return new z(Math.cos(Ne)*Math.sin(ht)*Oe,Math.sin(Ne)*Oe,Math.cos(Ne)*Math.cos(ht)*Oe)},Pt=new ke(new _i(zt*.992,64,48),new Ui({vertexShader:"varying float vN; void main(){vec4 p=modelViewMatrix*vec4(position,1.); vN=dot(normalize(normalMatrix*normal),normalize(-p.xyz)); gl_Position=projectionMatrix*p;}",fragmentShader:"varying float vN; void main(){float b=pow(1.-clamp(vN,0.,1.),3.); gl_FragColor=vec4(vec3(.035,.028,.016)+vec3(.95,.68,.22)*b*.75,1.);}"}));H.add(Pt);let we=new ur(new ka(.03,7),new vn({color:"#E3BC4A",toneMapped:!1}),_h.tierra.length),Ht=new Dn;_h.tierra.forEach((Y,ne)=>{let Oe=Math.asin(1-2*(Y+.5)/_h.n)*180/Math.PI,Ne=yt(Y*180*(3-Math.sqrt(5)),Oe);Ht.position.copy(Ne),Ht.lookAt(Ne.multiplyScalar(2)),Ht.updateMatrix(),we.setMatrixAt(ne,Ht.matrix)}),we.frustumCulled=!1,H.add(we);let et=[-75.5,-10],nt=ub.map(([Y,ne],Oe)=>{let Ne=yt(Y,ne,1),ht=yt(...et,1),Tt=Ne.angleTo(ht),ct=Ne.clone().cross(ht).normalize(),pt=.1+Tt*.13,kt=new ws(Array.from({length:41},(la,tt)=>Ne.clone().applyAxisAngle(ct,Tt*tt/40).multiplyScalar(zt*(1.004+Math.sin(Math.PI*tt/40)*pt)))),an={value:0},pn=y(M,.5,.5);return pn.material.depthTest=!0,H.add(pn),{c:kt,u:an,punta:pn,i:Oe}}),I=new $i(new Yi({map:M,blending:Ji,transparent:!0,toneMapped:!1,depthTest:!1}));I.position.copy(yt(...et,zt*1.01)),H.add(I);let b=hb.map(([Y,ne,Oe])=>{let Ne=ti(420,130,(Tt,ct)=>{ut(Tt,800,78,ps,"center"),Tt.shadowColor="#000",Tt.shadowBlur=16,Tt.fillText(Y,ct/2,66),Tt.fillText(Y,ct/2,66)}),ht=new $i(new Yi({map:Ne,transparent:!0,depthTest:!1,toneMapped:!1}));return ht.renderOrder=24,ht.position.copy(yt(ne,Oe,zt*1.03)),Y==="Per\xFA"&&(ht.position.y+=.32),ht.scale.set(1.5,.464,1),H.add(ht),ht}),J=new Ot,_e=new Ot,ae=new Ot;u.add(J),J.add(_e),_e.add(ae);let Ie=.52,Le=(Y,ne,Oe=0)=>new z((Y+75)*Ie,Oe,-(ne+9.4)*Ie),oe=(Y,ne)=>na.hex.reduce((Oe,Ne)=>{let ht=Math.hypot(Ne[0]-Y,Ne[1]-ne);return ht<Oe[0]?[ht,Ne[2]]:Oe},[9,0])[1]*Ie,Q=Ug.map(([,Y,ne])=>Le(Y,ne,oe(Y,ne)+.04)),be=new Ur;Q.slice(1).forEach((Y,ne)=>{let Oe=Q[ne],Ne=Oe.distanceTo(Y),ht=Oe.clone().lerp(Y,.5);ht.y+=.35+Ne*.5,be.add(new Js(Oe,ht,Y))});let Ge=be.getCurveLengths(),O=Ge[Ge.length-1],te=[0,...Ge.map(Y=>Y/O)],he=Array.from({length:221},(Y,ne)=>be.getPointAt(ne/220)),Me={value:0},De={value:1},Ee={value:0},Ke=na.hex.length,ue=new Float32Array(Ke),at=new Float32Array(Ke),Ve=new Float32Array(Ke),ze=new Gt,xt=new oi(na.r*Ie*.95,na.r*Ie*.95,1,6).translate(0,.5,0),Wt=new Zi({color:"#2b2416",metalness:.75,roughness:.42});Wt.onBeforeCompile=Y=>{Y.uniforms.uCabeza=Me,Y.uniforms.uVelo=De,Y.uniforms.uOla=Ee,Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
attribute float aP; attribute float aD; attribute float aH; varying float vH; varying float vP; varying float vD; varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=aP; vD=aD; vH=aH; vL=position;`),Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`#include <common>
uniform float uCabeza; uniform float uVelo; uniform float uOla; varying float vH; varying float vP; varying float vD; varying vec3 vL;`).replace("#include <emissivemap_fragment>",`float an=atan(vL.x,vL.z), ap=${(na.r*Ie*.95*Math.cos(Math.PI/6)).toFixed(4)};
        float bor=cos(mod(an,1.0471976)-.5235988)*length(vL.xz)/ap; float filo=smoothstep(.86,.97,bor)*step(.999,vL.y);
        float ya=smoothstep(vP-.012,vP+.012,uCabeza), chispa=ya*exp(-max(uCabeza-vP,0.)*14.), cerca=exp(-vD*vD*7.);
        totalEmissiveRadiance+=vec3(.83,.6,.17)*(filo*(.1+ya*cerca*.7+chispa*cerca*2.2)+step(.999,vL.y)*cerca*(ya*.09+chispa*.6));
        float ola=smoothstep(0.,.15,uOla)*smoothstep(6.4,5.,uOla), fr=vH-uOla;
        totalEmissiveRadiance+=vec3(.95,.7,.22)*step(.999,vL.y)*ola*(exp(-fr*fr*9.)*(.45+filo*1.4)+step(vH,uOla)*filo*.35);`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb*=uVelo;`)};let nn=new ur(xt,Wt,Ke);na.hex.forEach(([Y,ne,Oe],Ne)=>{let ht=Le(Y,ne);nn.setMatrixAt(Ne,ze.makeScale(1,Oe*Ie,1).setPosition(ht));let Tt=99;he.forEach((ct,pt)=>{let kt=Math.hypot(ct.x-ht.x,ct.z-ht.z);kt<Tt&&(Tt=kt,ue[Ne]=pt/220)}),at[Ne]=Tt,Ve[Ne]=Math.hypot(ht.x-Q[0].x,ht.z-Q[0].z)}),xt.setAttribute("aP",new As(ue,1)),xt.setAttribute("aH",new As(Ve,1)),xt.setAttribute("aD",new As(at,1)),nn.frustumCulled=!1,ae.add(nn);let Re=(Y,ne,Oe=be,Ne=ae,ht=Me,Tt=De)=>{let ct=new ke(new Cs(Oe,260,Y,8,!1),new Ui({uniforms:{uCabeza:ht,f:{value:ne},uVelo:Tt},transparent:!0,blending:Ji,depthWrite:!1,vertexShader:"varying vec2 vU; varying float vN; void main(){vU=uv; vec4 p=modelViewMatrix*vec4(position,1.); vN=abs(dot(normalize(normalMatrix*normal),normalize(-p.xyz))); gl_Position=projectionMatrix*p;}",fragmentShader:"uniform float uCabeza,f,uVelo; varying vec2 vU; varying float vN; void main(){float d=uCabeza-vU.x; if(d<0.)discard; float k=.3+exp(-d*9.)*1.6; gl_FragColor=vec4(mix(vec3(1.,.68,.2),vec3(1.,.95,.78),exp(-d*30.)),k*f*pow(vN,2.)*uVelo);}"}));ct.renderOrder=10,Ne.add(ct)};Re(.028,1),Re(.11,.3);let ot={value:1};nt.forEach(({c:Y,u:ne})=>{Re(.016,1.1,Y,H,ne,ot),Re(.05,.3,Y,H,ne,ot)});let it=new $i(new Yi({map:M,blending:Ji,depthTest:!1,transparent:!0,toneMapped:!1}));it.renderOrder=12,ae.add(it);let Ft=Ug.map(([Y],ne)=>{let Oe=ti(420,110,(Tt,ct)=>{ut(Tt,700,58,ps,"center"),Tt.shadowColor="#000",Tt.shadowBlur=14,Tt.fillText(Y,ct/2,58),Tt.fillText(Y,ct/2,58)}),Ne=new $i(new Yi({map:Oe,transparent:!0,depthTest:!1,toneMapped:!1})),ht=new $i(it.material.clone());return Ne.renderOrder=14,ht.renderOrder=11,Ne.position.copy(Q[ne]).add(new z(0,.32,0)),ht.position.copy(Q[ne]),ae.add(Ne,ht),{s:Ne,p:ht,u:te[ne]}}),Xt=new $i(new Yi({map:ti(256,320,Y=>{Y.beginPath(),Y.moveTo(128,312),Y.lineTo(84,220),Y.lineTo(172,220),Y.closePath(),Y.fillStyle="#C9A13B",Y.fill(),Y.beginPath(),Y.arc(128,122,114,0,7),Y.fillStyle=ni(Y,256,256),Y.fill(),Y.beginPath(),Y.arc(128,122,98,0,7),Y.fillStyle="#14100a",Y.fill(),Gi(Y,128,122,.32,Bs)}),transparent:!0,depthTest:!1,toneMapped:!1}));Xt.center.set(.5,.02),Xt.renderOrder=15,Xt.position.copy(Q[0]),ae.add(Xt);let lt=new Ot,We=.62;ae.add(lt),lt.position.copy(Q[Q.length-1]);let vt=new Ot;vt.position.y=We/2,lt.add(vt);let sn=new Zi({color:"#14110a",metalness:.3,roughness:.45}),rn=new Zi({color:"#D9AE36",metalness:.92,roughness:.36}),Wn=x(ti(1024,1024,Y=>{Gi(Y,512,400,1.12,"#171207"),ut(Y,800,136,"#171207","center"),Y.fillText("FYP CORP",512,790)}),{depthWrite:!1});vt.add(new ke(new to(We*1.15,We,We,4,.022),rn),new ke(new Di(We*1.154,.004,We*.16).translate(0,We/2+.001,0),sn)),[-1,1].forEach(Y=>vt.add(new ke(new Di(.004,We*.3,We*.16).translate(Y*(We*.575+.001),We*.35,0),sn)));let Nn=new ke(new Kt(We*.86,We*.86),Wn);Nn.position.z=We/2+.003,vt.add(Nn);let Un=new ke(new Wa(.975,1,90).rotateX(-Math.PI/2),Fe.material.clone());Un.material.depthTest=!0,Un.position.copy(lt.position).y+=.03,ae.add(Un);let ms=y(E,9,.3),di=y(E,4,.22),fi=y(M,2.6,2.6);di.rotation.z=Math.PI/2;let Ai=new Ot;Ai.add(ms,di,fi),u.add(Ai);let ce={fondo:0,linea:0,lineaA:0,abre:0,trazo:0,letras:0,logoA:0,logoZ:0,barrido:-9,tel:0,telA:1,telGiro:0,letrasBusca:0,mosaicos:0,out:Hi.map(()=>0),sale:0,acerca:0,lata:0,past:[0,0,0],dedo:0,toca:0,vivo:0,onda:0,fin3:0,sube:0,globo:0,rutas:0,perlas:0,pop:0,tel2:0,marcas:0,chat:0,llega:0,mapa:0,sede:0,ola:0,nueva:0,ruta:0,caja:0,aro:0,zoom:0,destello:0,fin:0,finZ:0,flare:0,flareX:0},D=Ul.timeline({paused:!0,defaults:{ease:"power3.out"}}),G=(Y,ne,Oe,Ne,ht)=>D.to(ce,{...Y,duration:Oe,ease:Ne||"power3.out",...ht},ne),v=(Y,ne,Oe,Ne,ht,Tt)=>D.fromTo(c(Y),ne,{...Oe,duration:ht,ease:Tt||"expo.out",immediateRender:!0},Ne),T=(Y,ne,Oe)=>{v(`[data-l="${Y}"]`,{yPercent:125},{yPercent:0},ne,.6),D.to(c(`[data-l="${Y}"]`),{yPercent:-125,duration:.32,ease:"power3.in"},Oe)};G({linea:1},.05,.8,"power4.inOut"),G({lineaA:1},.05,.3),G({fondo:.7},.3,1.2),G({logoA:1},.6,.05,"none"),G({abre:1},.62,.75,"expo.out"),G({trazo:1},.55,.9,"power2.inOut"),G({letras:1},.62,.8),G({lineaA:0},.95,.5,"power2.in"),G({barrido:6},.85,1.2,"power2.inOut"),G({sube:1},2.15,.8,"power3.inOut"),T("a1",2.45,6),T("a2",3.45,6.04),T("a3",4.4,6.08),G({logoZ:1},5.95,.6,"power2.in"),G({logoA:0},6.05,.4,"power1.in"),G({globo:1},6.42,1,"expo.out"),G({rutas:1},6.7,3.3,"sine.inOut"),T("b1",6.6,10.35),T("b2",7.8,10.39),T("b3",9.3,10.43),G({globo:2},10.3,.6,"power3.in"),G({tel:1},10.5,.95,"expo.out"),G({telGiro:1},10.5,2.3,"power1.inOut"),G({fondo:1},10.55,.8),G({letrasBusca:22},10.8,.5,"none"),G({mosaicos:1},11.2,.45,"none"),Hi.forEach((Y,ne)=>D.to(ce.out,{[ne]:1,duration:.9,ease:"back.out(1.25)"},11.25+[0,.1,.22,.06,.16,.28][ne])),G({sale:1},12.3,.7,"power3.in"),G({acerca:1},12.3,.85,"power3.inOut"),G({lata:1},12.8,.7,"back.out(1.8)"),T("c1",12.6,17.2),T("c2",13,17.23),T("c3",14.1,17.26),G({perlas:1},13.1,1,"back.out(1.3)"),G({pop:1},14.2,1.1,"none"),G({nueva:1},15.3,.8,"back.out(1.2)"),T("c4",15.45,17.29),G({nueva:0},17.15,.55,"power3.inOut"),T("d1",17.55,22.05),[18.1,19.35,20.65].forEach((Y,ne)=>D.to(ce.past,{[ne]:1,duration:.6,ease:"back.out(1.5)"},Y)),G({fin3:1},22,.5,"power3.in"),G({tel2:1},22.25,1,"expo.out"),T("e1",22.55,27.6),[0,1,2].forEach(Y=>{let ne=`[data-paso="${Y}"]`,Oe=[23.8,25.15,26.45][Y];v(ne,{opacity:0,xPercent:12},{opacity:1,xPercent:0},Oe,.5,"power3.out"),Y<2&&D.to(c(ne),{opacity:.5,duration:.3},[25.15,26.45][Y]),D.to(c(ne),{opacity:0,duration:.25},27.6)}),G({marcas:1},24,.3,"back.out(2)"),G({marcas:2},24.45,.3,"back.out(2)"),G({dedo:1},24.75,.5,"power2.inOut"),G({toca:1},25.22,.1,"power2.in"),G({toca:0},25.34,.3),G({vivo:1},25.28,.12,"none"),G({onda:1},25.28,.8,"power2.out"),G({dedo:2},25.45,.3,"power2.in"),G({chat:1},25.65,.75,"none"),G({llega:1},26.5,.55,"back.out(1.4)"),G({tel2:2},27.5,.45,"power3.in"),G({destello:.85},27.62,.2,"power2.in"),G({destello:0},27.82,.5),G({mapa:1},27.75,.9,"expo.out"),T("f1",28.2,30.7),T("f2",29.4,30.74),G({sede:1},28.8,.7,"back.out(1.8)"),T("g1",31,33.2),T("g2",31.15,33.24),T("g3",32.2,33.28),G({ola:6.5},30.9,2.7,"sine.inOut"),T("h1",33.55,35.2),T("h2",33.85,35.24),G({ruta:1},33.45,1.75,"sine.inOut"),G({zoom:1},34.95,.9,"power3.inOut"),G({sede:0},34.95,.3,"power2.in"),G({caja:1},35.15,.5,"bounce.out"),G({aro:1},35.32,.8,"power2.out"),G({mapa:2},36.41,.01,"none"),G({zoom:1.35},35.95,.46,"power2.in"),D.fromTo(c(".cine-noche"),{opacity:0},{opacity:1,duration:.32,ease:"power2.inOut"},36.09),D.to(c(".cine-noche"),{opacity:0,duration:.32,ease:"power2.in"},39.4),["0","1"].forEach((Y,ne)=>v(`[data-duo="${Y}"]`,{opacity:0,yPercent:8,scale:.94},{opacity:1,yPercent:0,scale:1},36.12+ne*.1,.4,"power3.out")),D.fromTo(c(".cine-duo"),{scale:1,opacity:1},{scale:1.25,opacity:0,duration:.32,ease:"power2.in"},39.55),G({trazo:0,letras:0,barrido:-9,logoZ:0,sube:0},39.45,.01,"none"),G({fin:1},39.7,.05,"none"),G({trazo:1},39.7,.75,"power2.inOut"),G({letras:1},39.75,.75,"expo.out"),G({finZ:1},39.7,1.5,"expo.out"),G({barrido:6},40.5,1.15,"power2.inOut"),G({barrido:-9},41.75,.01,"none"),G({barrido:6},41.85,1.4,"power2.inOut"),G({flareX:1},41.85,1.1,"power2.inOut"),G({flare:1},42,.6,"power2.out"),G({flare:0},42.7,.7,"power2.inOut"),D.to({},{duration:.01},44);let L=!1,R=!1,B=16/9,ee=0,de=new z,pe=new z,Te=new z,je=new z(0,1,0),Z=(Y,ne)=>R?ne:Y,Ae=3.75,ve=(Y,ne=0)=>Ae*(1-2*Y)*(14-ne)/14,Ze=[[[-3,1.7,-1],[-1.55,2.05,-.4]],[[3,1.6,.3],[1.55,2,.3]],[[-2.95,-1.3,1],[-1.5,-1.55,1]],[[5.3,.1,-.8],[1.7,.2,-.5]],[[-5.1,.1,.2],[-1.75,.25,.2]],[[2.95,-1.35,.8],[1.5,-1.6,.9]]],Mt=c(".cine-sub"),gt=c(".cine-sub span"),bt=c(".cine-destello"),fn=null,qe=e.contenido?.SUBTITLES_I18N||{},jt="",It=[],wi=Y=>{jt=Lg(Y,qe),It=qe[jt]||[],Mt.lang=jt};wi(e.idioma);function cn(Y){ee=Y;let ne=cb(Y);D.time(Math.min(ne,D.duration()),!0);let Oe=l.pintar(Y,L,ce.nueva),Ne=Math.sin(ne*.55);d.position.set(Ne*.35,Math.sin(ne*.4)*.15,14),d.lookAt(0,0,0),A.material.opacity=ce.fondo*(ce.mapa>0&&ce.mapa<2?.55:1)*.85,A.position.set(0,ce.mapa===1?2:-1.5,-11);let ht=_.attributes.position;for(let tt=0;tt<w;tt++){let st=S[tt*3],Vt=S[tt*3+1],mn=S[tt*3+2];ht.setXYZ(tt,(st-.5)*20+Math.sin(ne*.3+tt)*.3,((Vt+ne*(.012+mn*.03))%1-.5)*11,-6+mn*13)}ht.needsUpdate=!0,P.material.opacity=.12+ce.fondo*.4;let Tt=ce.logoA>.01||ce.fin>0;if(C.visible=Tt,Tt){let tt=Z(1,B<.7?.62:.78),st=ce.fin>0,Vt=Z(.62,.72),mn=Z(1.5,1.02),hn=4.5*Vt,In=.55,gn=hn+In+q*mn;k.scale.setScalar(Vt),$.scale.setScalar(mn),R?(k.position.set(0,1.05,0),$.position.set(-q*mn/2,-1.35,0)):(k.position.set(-gn/2+hn/2,0,0),$.position.set(-gn/2+hn+In,0,0)),$.position.y+=(1-ce.letras)*-1.6,V.forEach(($n,gs)=>{let Ri=Rn(ce.trazo*1.5-gs*.1,0,1);$n.geometry.setDrawRange(0,Math.floor($n.userData.n*Ri/48)*48)}),U.scale.setScalar(Rn(ce.trazo*4-3,.001,1));let en=st?1-ce.finZ:0;C.scale.setScalar(tt*(st?1+en*.5:1)),C.scale.multiplyScalar(tn(1,Z(.6,.74),ce.sube)),C.position.set(0,.15+ce.sube*Z(1.75,ve(.3)-.15)+(st?0:ce.logoZ*1.1),st?0:-ce.logoZ*7),C.rotation.set(en*-.25,st?en*-.9+Ne*.05:Math.sin(ne*1.2)*.05,0);let Tn=st?9:ce.abre*3.2+ce.sube*6;W.constant=.15+Tn,j.constant=-.15+Tn,g.opacity=st?1:ce.logoA,f.value=ce.barrido*Z(1,.55)}[K,ie].forEach((tt,st)=>{tt.visible=ce.lineaA>.01,tt.scale.set(Math.max(.001,ce.linea*Z(1,.55)),1+ce.linea*.3,1),tt.position.set(0,.15+(st?-1:1)*ce.abre*2,.6),tt.material.opacity=ce.lineaA}),ge.visible=ce.lineaA>.01&&ne<1.4,ge.position.set(0,.15,.5),ge.scale.set(1+ce.linea,.6,1),ge.material.opacity=ce.lineaA*(1-ce.abre)*.9;let ct=Z(1.16,.8),pt=ce.tel2>.001;if(me.visible=ce.tel>.001&&ce.sale<.999||pt&&ce.tel2<1.999,pt&&me.visible){let tt=Math.min(1,ce.tel2),st=Math.max(0,ce.tel2-1);me.scale.setScalar(Z(1.3,Math.min(.9,Ae*.172))),me.position.set(Z(-3,0)-st*Z(5,0),tn(-8,Z(.05,ve(.41)),tt)+Math.sin(ne*1.3)*.05-st*Z(0,9),0),me.rotation.set(tn(-.6,-.03,tt),tn(-.9,Z(.2,.08),tt)+Ne*.06-st,0),Qe(ce.marcas,ce.vivo,ce.chat,ce.llega)}else me.visible&&(me.scale.setScalar(ct),me.position.set(ce.sale*Z(3,1.5),tn(-8,.2,ce.tel)+Math.sin(ne*1.3)*.06-ce.sale*9,-ce.sale*3),me.rotation.set(tn(-.7,-.04,ce.tel)+ce.sale*.8,tn(-.75,.32,ce.telGiro)*(1-.25*ce.tel),tn(.2,0,ce.tel)),Ye(Math.round(ce.letrasBusca),ce.mosaicos,ce.letrasBusca<22||Math.floor(ne*3)%2===0));re.forEach((tt,st)=>{let Vt=ce.out[st],mn=st===ip;if(tt.visible=Vt>.001&&(mn?ce.fin3<.999:ce.sale<.999||st===Ng&&ce.nueva>.001),!tt.visible)return;let hn=Ze[st][R?1:0],In=Z(1.14,.8),gn=Rn(Vt,0,1);de.set(tn(0,hn[0],Vt),tn(.1,hn[1],Vt)+Math.sin(ne*1.1+st*1.7)*.09*gn,tn(-.3,hn[2],Vt)+Math.sin(Math.PI*gn)*1.6);let en=Math.sin(ne*.9+st)*.06,Tn=tn(1.4*Math.sign(hn[0]),-Math.sign(hn[0])*.3,gn)+Math.sin(ne*.8+st*2)*.08,$n=Math.sin(ne*.7+st*1.3)*.04,gs=tn(.15,1,Vt)*In;if(mn){let Ri=ce.acerca;de.lerp(new z(Z(-2.75-ce.nueva*.95,-ce.nueva*.7),Z(.15,ve(.4,1.2)),1.2),Ri),gs=tn(gs,Z(2,Math.min(1.2,Ae*.285)),Ri),en=tn(en,.02,Ri),Tn=tn(Tn,Z(.3,.16)+Ne*.1,Ri)+Math.sin(Ri*Math.PI)*.5,$n=tn($n,-.03,Ri),de.x-=ce.fin3*Z(7,5),Tn+=ce.fin3*1.2,gs*=Math.max(1e-4,1-Math.max(Oe.productoHero,Oe.garantiaFormal));let vo=tt.userData.lata;vo&&(vo.position.z=.04+ce.lata*.32,vo.scale.setScalar(1+ce.lata*.2),vo.position.y=.2+ce.lata*.1,vo.rotation.z=ce.lata*-.09)}else de.x+=Math.sign(hn[0])*ce.sale*5,de.z+=ce.sale*5,Tn+=ce.sale*Math.sign(hn[0])*-.8;if(st===Ng&&ce.sale>.999){let Ri=ce.nueva;de.set(tn(Z(-3.6,0),Z(-1.95,.85),Ri),Z(.25,ve(.4,0)),-.2+Ne*.05),en=0,Tn=Z(-.22,-.18)+(1-Ri)*.8,$n=-.07*Ri,gs=Z(1.75,Math.min(1.1,Ae*.265))*Rn(Ri,.001,1.1)}tt.position.copy(de),tt.rotation.set(en,Tn,$n),tt.scale.setScalar(gs)});let kt=ce.fin3;if(xe.forEach((tt,st)=>{let Vt=ce.past[st];if(tt.visible=Vt>.001&&kt<.999,!tt.visible)return;let mn=Z(.82,Math.min(.5,Ae*.11)),hn=Z(2.55+[-.35,.3,-.1][st],[-.35,.3,-.15][st]),In=Z([1.3,.25,-.8][st],ve([.645,.725,.805][st],1.6));tt.scale.setScalar(mn*tn(.4,1,Vt)),tt.position.set(hn+(1-Vt)*Z(3,0)+kt*6,In+Math.sin(ne*1.5+st*1.4)*.05-(1-Vt)*Z(0,2),1.4+[.3,.1,.25][st]),tt.rotation.set(0,Z(-.16,-.05)+Math.sin(ne+st)*.04,0),tt.material.opacity=Rn(Vt*1.5,0,1)}),Ue.visible=ce.dedo>.01&&ce.dedo<1.99,Fe.visible=ce.onda>.001&&ce.onda<.999,Ue.visible||Fe.visible){let tt=Math.min(1,ce.dedo),st=Math.max(0,ce.dedo-1),Vt=me.scale.x;de.set(.35,-1.77,.15).multiplyScalar(Vt).applyEuler(me.rotation).add(me.position),Ue.position.set(de.x+(1-tt)*2+st*.8,de.y-(1-tt)*2.2-st,de.z+.1),Ue.scale.setScalar(1.15-ce.toca*.4),Ue.material.opacity=.75*tt*(1-st),Fe.position.copy(de),Fe.scale.setScalar(.2+ce.onda*1.5),Fe.material.opacity=1-ce.onda}if(dt.forEach(({m:tt,o:st,g:Vt,r:mn,tam:hn,cuando:In})=>{let gn=ce.perlas,en=Rn((ce.pop-In*.72)/.28,0,1);if(tt.visible=gn>.01&&en<.999,st.visible=en>.01&&en<.99,!tt.visible&&!st.visible)return;let Tn=Z(1,Math.min(.62,Ae*.14)),$n=Vt+ne*.35;tt.position.set(Z(-2.75,0)+Math.cos($n)*mn*gn*Tn*1.05,Z(.4,ve(.385,2.4))+Math.sin($n)*mn*gn*Tn,2.4+Math.sin(Vt*3)*.4),tt.scale.setScalar(Math.max(.001,hn*gn*Tn*(1.1+en*.9))),tt.material.opacity=1-en*en,st.position.copy(tt.position),st.scale.setScalar(hn*(1+en*3.4)*Tn),st.material.opacity=1-en}),rt.visible=ce.globo>.001&&ce.globo<1.999,rt.visible){let tt=Math.min(1,ce.globo),st=Math.max(0,ce.globo-1),Vt=Rn(ce.rutas,0,1);rt.position.set(Z(3.65,0),Z(.1,ve(.575))-(1-tt)*2,-(1-tt)*8+st*6),rt.scale.setScalar(Z(1.06,Math.min(.8,Ae*.182))*(.5+.5*tt)*(1+st*1.2)),rt.position.x-=st*Z(3.65,0),H.rotation.y=-tn(118,-72,Vt)*Math.PI/180,rt.rotation.x=.12,nt.forEach(({c:hn,u:In,punta:gn,i:en})=>{let Tn=Rn((Vt-en*.035)/.62,0,1);In.value=Tn,gn.visible=Tn>.01&&Tn<.99,hn.getPointAt(Tn,gn.position),gn.quaternion.copy(H.quaternion).invert()});let mn=Rn((Vt-.72)*6,0,1);I.scale.setScalar(.01+mn*(.8+Math.sin(ne*7)*.12)),b.forEach((hn,In)=>{let gn=de.copy(hn.position).normalize().applyAxisAngle(je,H.rotation.y).z,en=In===b.length-1;hn.scale.set(Z(1.5,1.8),Z(.464,.557),1),hn.material.opacity=Rn((gn-.55)*5,0,1)*(1-st)*(en?mn:Rn(tt*2-1,0,1))})}if(J.visible=ce.mapa>.001&&ce.mapa<2,J.visible){let tt=ce.mapa,st=Math.min(1,ce.zoom),Vt=Math.max(0,ce.zoom-1),mn=lt.position;Me.value=ce.ruta,Ee.value=ce.ola,De.value=tn(1,.5,st)*Rn(tt*1.4,0,1),pe.copy(Te).lerp(de.set(mn.x,mn.y+We*.5,mn.z),st),ae.position.copy(pe).negate(),_e.rotation.y=tn(Z(.62,.1),.5,st)+(1-tt)*-.7+(ne-32)*.03,J.rotation.x=tn(Z(.98,.85),.36,st);let hn=tn(Z(.92,Math.min(.7,Ae*.137)),Z(5.6,B<.7?3.9:4.7),st)*(1+Vt*4);J.scale.setScalar(hn),J.position.set(tn(Z(1.75,-.3),0,st),tn(Z(-.1,ve(.545)),.3,st)-(1-tt)*3,0),be.getPointAt(Rn(ce.ruta,0,1),it.position),it.visible=ce.ruta>.001&&ce.ruta<.999,it.scale.setScalar(.95+Math.sin(ne*30)*.06),Ft.forEach(({s:In,p:gn,u:en},Tn)=>{let $n=Rn((ce.ruta-en+.015)*16,0,1)*Rn(1-st*3,0,1)*tt;gn.visible=$n>.01,In.visible=Tn>0&&$n>.01;let gs=Z(1.5,1.9)*(.7+.3*$n);In.scale.set(gs,gs*.262,1),In.material.opacity=$n,In.position.y=Q[Tn].y+Z(.3,.36),gn.scale.setScalar(.42*$n)}),ce.ruta<.001&&ce.ola>0&&Ft.forEach(({p:In},gn)=>{let en=Rn((ce.ola-Math.hypot(Q[gn].x-Q[0].x,Q[gn].z-Q[0].z))*3,0,1);In.visible=en>.01,In.scale.setScalar(.5*en)}),Xt.visible=ce.sede>.001,Xt.scale.set(Z(.95,1.25)*ce.sede,Z(1.19,1.56)*ce.sede,1),lt.visible=ce.caja>.001,vt.position.y=We/2+(1-ce.caja)*2.2,vt.rotation.set(0,-.2+(1-ce.caja)*1.6,(1-ce.caja)*.3),Un.visible=ce.aro>.001&&ce.aro<.999,Un.scale.setScalar(.2+ce.aro*2.2),Un.material.opacity=1-ce.aro}Ai.visible=ce.flare>.004;let an=(ce.flareX-.5)*Z(8.6,4);Ai.position.set(an,Z(.75,-.7)+.1,1),Ai.scale.setScalar(.5+ce.flare*.7),[ms,di,fi].forEach(tt=>{tt.material.opacity=ce.flare}),bt.style.opacity=ce.destello.toFixed(3),c(".cine-noche").classList.toggle("con-video",Oe.mayoristaB2B>0);let pn=It.findIndex(tt=>Y>=tt.start&&Y<tt.end),la=pn<0?"":jt+pn;la!==fn&&(fn=la,pn>=0&&(gt.textContent=It[pn].text),Mt.classList.toggle("is-on",pn>=0)),Mt.classList.toggle("is-limpio",Y<2),i.render(u,d)}let Vi=Math.min(window.devicePixelRatio||1,2);function si(){let Y=s.clientWidth,ne=s.clientHeight;if(!Y||!ne)return;B=Y/ne,R=B<1,a.classList.toggle("is-vertical",R),l.frente.classList.toggle("is-vertical-medios",R);let Oe=Math.max(3.75,(R?4.6:12.4)/2/B);Ae=Oe,d.fov=2*Math.atan(Oe/14)*180/Math.PI,d.aspect=B,d.updateProjectionMatrix(),i.setPixelRatio(e.dpr||Vi),i.setSize(Y,ne,!1),cn(ee)}let Wi=0,Nt=0,En=0,Hn=!1,Lt=0,un=0,pi=null,mi=new Audio;mi.preload="none";let oa=!1;mi.addEventListener("error",()=>{oa=!0});let wh=Dg(),Rh=!1;function cp(){let Y=e.voces?.[jt];Rh=!!Y,oa=!1,mi.src=Y||e.musica||""}cp();let Ch=po+.6;function up(Y){if(!L)return;let ne=Math.min(.1,(Y-Nt)/1e3);if(Nt=Y,Lt+=ne,Hn&&!oa){let Oe=mi.currentTime-Lt;!mi.ended&&Math.abs(Oe)>.12?Lt=mi.currentTime:mi.ended||(Lt+=Oe*.1)}if(Hn&&(!Rh||oa)&&wh.hablar(Lt,It,jt),ne>.03&&ne<.1?++un>40&&Vi>1&&(Vi=Math.max(1,Vi*.75),un=0,si()):un=Math.max(0,un-1),cn(Math.min(Lt,Ch)),Lt>=Ch){L=!1,l.pausar(),pi&&pi(Hn);return}Wi=requestAnimationFrame(up)}let Bl={get tiempo(){return ee},duracion:po,get activo(){return L},get conVoz(){return Hn},set alTerminar(Y){pi=Y},medir:si,irA:Y=>{Lt=Y,cn(Y)},idioma(Y){let ne=jt;if(wi(Y),jt===ne)return;let Oe=L&&Hn;Oe&&Bl.pausar(),cp(),Oe?Bl.reproducir({voz:!0}):cn(ee)},async reproducir({voz:Y=!1,desde:ne}={}){ne!==void 0?Lt=ne:Lt>=Ch&&(Lt=0);let Oe=++En;if(Hn=Y,Y&&wh.preparar(Lt,It,!Rh),Y&&!oa){mi.currentTime=Lt;try{await mi.play()}catch(Ne){Ne.name!=="AbortError"&&(oa=!0)}}else mi.pause();Oe===En&&(cancelAnimationFrame(Wi),L=!0,Nt=performance.now(),Wi=requestAnimationFrame(up))},pausar(){En++,L=!1,cancelAnimationFrame(Wi),mi.pause(),wh.callar(),l.pausar()},destruir(){Bl.pausar(),hp.disconnect(),i.dispose(),i.forceContextLoss(),r.remove(),a.remove(),l.fondo.remove(),l.frente.remove()}},hp=new ResizeObserver(si);return hp.observe(s),si(),await i.compileAsync(u,d).catch(()=>{}),Bl}function zg(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Jt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<s.length;++u){let d=s[u],h=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,d=[];for(let h=0;h<s.length;++h){let f=s[h].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=s[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=Bg(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let g=0;g<a[u].length;++g)f.push(a[u][g][h]);let p=Bg(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Bg(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?ci:u.gpuType;if(i===-1&&(i=d),i!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Gn(a,t,n),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let h=0,f=u.count;h<f;h++)for(let p=0;p<t;p++){let g=u.getComponent(h,p);o.setComponent(h+d,p,g)}}else a.set(u.array,l);l+=u.count*t}return i!==void 0&&(o.gpuType=i),o}var fb=new Float64Array(1),$T=new Int32Array(fb.buffer);var ia="#D4AF37",kn="#F1D27A",is="#FAF6EC",op="#0A0A0A",{clamp:yh}=fs,bn=[{n:"Fresa Pitahaya",id:"fresa",c:"#F08A92",p:["#F2707E","#F08A92","#FFB3B8"]},{n:"Mango Maracuy\xE1",id:"mango",c:"#F6B24A",p:["#F6A04A","#F6B24A","#FFD27A"]},{n:"Lychee",id:"lychee",c:"#6FC4EE",p:["#6FC4EE","#A6DDF7","#4FA9DB"]},{n:"Durazno",id:"durazno",c:"#B5DC63",p:["#B5DC63","#D3EB92","#F3B77A"]}],ns=(s,e=0,t=0,n=0,i=0,r=0,a=0)=>(r&&s.rotateX(r),a&&s.rotateZ(a),i&&s.rotateY(i),s.translate(e,t,n)),ft=(s,e,t,n,i,r,a=.03)=>ns(new to(s,e,t,2,Math.min(a,s/2.1,e/2.1,t/2.1)),n,i,r),Hs=(s,e,t=!1)=>new Cs(new ws(s.map(n=>new z(...n)),t,"catmullrom",.05),s.length*10,e,7,t),vh=(s,e=24)=>new tl(s.map(t=>new Se(...t)),e);function Ti(s){let e=new Ot,t=new Map;return s.forEach(([n,i])=>{let r=i.index?i.toNonIndexed():i;Object.keys(r.attributes).forEach(a=>{a!=="position"&&a!=="normal"&&r.deleteAttribute(a)}),t.has(n)||t.set(n,[]),t.get(n).push(r)}),t.forEach((n,i)=>e.add(new ke(zg(n),i))),e}var Fl={carrito:s=>[[s.oro,Hs([[-.46,.68,0],[-.32,.68,0],[-.2,.22,0],[.3,.22,0]],.03)],...[-.15,.15].flatMap(e=>[[s.oro,Hs([[-.29,.56,e],[.42,.56,e],[.3,.28,e],[-.21,.28,e],[-.29,.56,e]],.022)],[s.oro,Hs([[-.25,.42,e],[.36,.42,e]],.016)]]),...[-.08,.08,.24].flatMap(e=>[-.15,.15].map(t=>[s.oro,Hs([[e,.28,t],[e,.56,t]],.013)])),[s.crema,ft(.2,.24,.2,-.06,.47,0)],[s.oro,ft(.2,.32,.2,.18,.5,0)],...[-.14,.24].flatMap(e=>[-.13,.13].map(t=>[s.crema,ns(new Xa(.055,.026,8,16),e,.08,t)]))],copa:s=>[[s.oro,vh([[0,0],[.2,0],[.2,.03],[.035,.06],[.03,.34],[.06,.38],[.27,.74],[.25,.74],[.05,.41],[0,.4]])],[s.jugo,vh([[0,.43],[.05,.43],[.2,.67],[0,.67]])],[s.crema,Hs([[.02,.5,0],[.24,.95,0]],.016)],[s.jugo,ns(new _i(.07,14,10),-.08,.72,.05)],[s.oro,ns(new _i(.06,14,10),.06,.72,.08)]],bolsa:s=>[[s.crema,ft(.56,.5,.26,0,.25,0,.04)],[s.oro,ft(.58,.07,.28,0,.47,0,.02)],...[-.09,.09].map(e=>[s.oro,Hs([[-.15,.46,e],[-.14,.64,e],[0,.73,e],[.14,.64,e],[.15,.46,e]],.022)]),[s.oro,ns(new oi(.1,.1,.02,24),0,.22,.135,0,Math.PI/2)]],taza:s=>[[s.oro,vh([[0,0],[.32,.02],[.36,.06],[0,.05]])],[s.crema,vh([[0,.06],[.15,.06],[.24,.16],[.28,.42],[.25,.42],[.2,.2],[0,.16]])],[s.oro,ns(new Xa(.1,.03,8,18),.32,.26,0)],[s.cafe,ns(new oi(.25,.25,.01,24),0,.37,0)],...[-.08,.08].map(e=>[s.oro,Hs([[e,.5,0],[e+.05,.59,0],[e-.05,.69,0],[e,.79,0]],.016)])],cajas:s=>[[s.oro,ft(.34,.3,.32,-.2,.15,0)],[s.oro,ft(.34,.3,.32,.19,.15,.02)],[s.oro,ft(.34,.3,.32,0,.455,0)],...[-.2,.19,0].map((e,t)=>[s.cinta,ft(.07,.305,.325,e,t<2?.15:.455,t===1?.02:0,.005)])],mas:s=>[[s.oro,ft(.62,.17,.17,0,.4,0,.05)],[s.oro,ft(.17,.62,.17,0,.4,0,.05)]]};function pb(s,e,t,n){let i=null,r=null,a=null,o,l,c,u=null,d=null,h=null,f=async g=>{let m=await fetch(`${s}cine/${g}.mp3?v=${e}`);if(!m.ok)throw new Error(g);let x=await m.arrayBuffer();return new Promise((M,E)=>i.decodeAudioData(x,M,E))},p=()=>{if(d){try{d.stop()}catch{}d=null}};return{get reloj(){return i&&i.state==="running"?i.currentTime:null},preparar(){i||(i=new(window.AudioContext||window.webkitAudioContext),navigator.audioSession&&(navigator.audioSession.type="playback"),o=i.createGain(),l=i.createGain(),c=i.createGain(),o.gain.value=.32,c.gain.value=.5,[o,l,c].forEach(m=>m.connect(i.destination)));let g=i.resume();return h||(h=Promise.all([f(t),f("red-musica")]).then(([m,x])=>{r=m,a=x}).catch(()=>{h=null})),Promise.all([g,h])},musica(g){!i||!a||(u&&(u.stop(i.currentTime+.3),u=null),g&&(u=i.createBufferSource(),u.buffer=a,u.loop=!0,u.loopStart=1,u.loopEnd=17,u.connect(o),u.start(0,1),o.gain.setTargetAtTime(.32,i.currentTime,.2)))},hablar(g,m=0){if(!r)return;p();let[x,M]=n[g];if(m>=M)return;d=i.createBufferSource(),d.buffer=r,d.connect(l),d.start(0,x+m,M-m+.12);let E=i.currentTime;o.gain.cancelScheduledValues(E),o.gain.setTargetAtTime(.16,E,.08),o.gain.setTargetAtTime(.32,E+M-m,.25)},callar:p,bajar(){i&&o.gain.setTargetAtTime(0,i.currentTime,.35)},nota(g,m=g,x=.14,M=.3){if(!i||i.state!=="running")return;let E=i.createOscillator(),y=i.createGain(),A=i.currentTime;E.frequency.setValueAtTime(g,A),E.frequency.exponentialRampToValueAtTime(m,A+x),y.gain.setValueAtTime(M,A),y.gain.exponentialRampToValueAtTime(.001,A+x),E.connect(y).connect(c),E.start(),E.stop(A+x+.02)},pausar(){i&&i.suspend()},seguir(){return i?i.resume():null}}}var Dt=(s,e,t="")=>`<span class="cine-m"><span class="cine-l ${t}" data-l="${s}">${e}</span></span>`,Cn=(...s)=>`<div class="cine-rot red-rot">${s.join("")}</div>`,Mh=()=>Promise.all(["500","700","800"].map(s=>document.fonts.load(`${s} 40px "Plus Jakarta Sans"`))).catch(()=>{});function Sh(s,e,{textos:t,clase:n="",S:i}){let r=new Qa({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.captura});r.setClearColor(op),r.toneMapping=Gr,r.toneMappingExposure=1.1;let a=r.domElement;a.className="cine-lienzo",a.setAttribute("aria-hidden","true");let o=document.createElement("div");o.className=`cine-capa red-capa notranslate ${n}`,o.setAttribute("aria-hidden","true"),o.innerHTML=t+'<div class="cine-destello"></div><p class="cine-sub"><span></span></p>',s.append(a,o);let l=se=>o.querySelector(se),c=new cr;c.environment=ap(r);let u=new Xn(30,1,.1,80),d=new zr("#ffe9b8",1.7);d.position.set(-4,6,8),c.add(d);let h=(se,X,le,re)=>new Zi({color:se,metalness:X,roughness:le,...re}),f={oro:h("#E0B63C",1,.25),oscuro:h("#1c160d",.75,.38),crema:h("#F3EAD2",.05,.5),cinta:h("#14110a",.3,.45),vidrio:h("#0c0b09",.9,.08),jugo:h("#F2707E",.1,.15,{emissive:"#7a1f2c",emissiveIntensity:.7}),cafe:h("#4a2a12",.1,.3),goma:h("#2b2720",.3,.55)},p=(se,X)=>new vn({map:se,transparent:!0,toneMapped:!1,...X}),g=se=>({transparent:!0,blending:Ji,depthWrite:!1,toneMapped:!1,...se}),m=ti(128,128,se=>{let X=se.createRadialGradient(64,64,0,64,64,64);X.addColorStop(0,"rgba(255,240,200,1)"),X.addColorStop(.18,"rgba(255,205,105,.6)"),X.addColorStop(.5,"rgba(212,160,50,.14)"),X.addColorStop(1,"rgba(212,160,50,0)"),se.fillStyle=X,se.fillRect(0,0,128,128)}),x=(se="#fff")=>new $i(new Yi(g({map:m,color:se}))),M=se=>{let X=new Fn(se);return X.colorSpace=ln,X.anisotropy=8,X.needsUpdate=!0,X},E=()=>{let se=new Ot;return c.add(se),se.visible=!1,se},y=new ke(new Kt(40,26),new vn({map:ti(256,256,se=>{let X=se.createRadialGradient(128,128,0,128,128,128);X.addColorStop(0,"rgba(150,108,30,.55)"),X.addColorStop(.45,"rgba(90,64,18,.2)"),X.addColorStop(1,"rgba(10,10,10,0)"),se.fillStyle=X,se.fillRect(0,0,256,256)}),transparent:!0,depthWrite:!1,toneMapped:!1}));y.position.set(0,-1,-11),y.renderOrder=-5,c.add(y);let A=200,w=new Jt,_=Array.from({length:A*3},(se,X)=>Math.abs(Math.sin(X*91.7+3)*43758.5)%1);w.setAttribute("position",new Gn(new Float32Array(A*3),3));let S=new Nr(w,new dr(g({map:m,size:.13,opacity:.45})));S.frustumCulled=!1,c.add(S);let P=(se,X,le)=>{let re=document.createElement("div");return re.className="red-opciones",re.hidden=!0,re.setAttribute("role","group"),re.setAttribute("aria-label",se),X.forEach((Ce,xe)=>{let Ue=document.createElement("button");Ue.type="button",Ue.className="red-opcion",Ue.setAttribute("aria-label",Ce),Ue.addEventListener("click",()=>le(xe)),re.append(Ue)}),s.append(re),re},C={P:!0,asp:1,U:3.75,X:3,t:0,vivo:0,W:1,H:1,mx:0,my:0},k=new z,V=se=>C.U*(1-2*se),U=(se,X)=>C.P?X:se,F=se=>1-Math.pow(1-yh(se,0,1),3),q=(se,X,le,re)=>{k.copy(X).project(u);let Ce=(k.x*.5+.5)*C.W,xe=(.5-k.y*.5)*C.H,Ue=C.H/2/C.U;se.style.transform=`translate(${(Ce-le*Ue/2).toFixed(1)}px,${(xe-re*Ue/2).toFixed(1)}px)`,se.style.width=(le*Ue).toFixed(1)+"px",se.style.height=(re*Ue).toFixed(1)+"px"},$=Ul.timeline({paused:!0}),W=(se,X,le,re="power3.out")=>$.to(i,{...se,duration:le,ease:re},X),ie={renderer:r,canvas:a,capa:o,$:l,escena:c,camara:u,M:f,met:h,plano:p,suma:g,brillo:x,texDe:M,grupoEn:E,grupo:P,V:C,en:V,L:U,alza:F,poner:q,tl:$,a:W,texto:(se,X,le)=>{let re=l(`[data-l="${se}"]`);$.fromTo(re,{yPercent:125},{yPercent:0,duration:.6,ease:"expo.out",immediateRender:!0},X),le&&$.to(re,{yPercent:-125,duration:.32,ease:"power3.in"},le)},flash:(se,X=.8)=>{W({destello:X},se-.16,.16,"power2.in"),W({destello:0},se,.5)},S:i,sonido:null},ge=90,me=new ur(new _i(1,22,16),h("#fff",.15,.12),ge),Je=Array.from({length:ge},()=>({v:9,d:1,p:new z,q:new z,r:0})),N=new Dn,ye=new Et,Be=0;me.frustumCulled=!1;for(let se=0;se<ge;se++)me.setColorAt(se,ye.set("#fff"));c.add(me);function Xe(se,X,le,re,Ce=16,xe=1){for(let Ue=0;Ue<Ce;Ue++){let Fe=Be++%ge,$e=Je[Fe],dt=Ue/Ce*Math.PI*2+Math.random()*.5,rt=(1.6+Math.random()*2.2)*xe;$e.v=0,$e.d=.8+Math.random()*.6,$e.p.set(se,X,le),$e.q.set(Math.cos(dt)*rt,Math.sin(dt)*rt+1.6*xe,.4+Math.random()*1.4),$e.r=(.09+Math.random()*.1)*Math.sqrt(xe),me.setColorAt(Fe,ye.set(re[Ue%re.length]))}me.instanceColor.needsUpdate=!0;for(let Ue=0;Ue<4;Ue++)setTimeout(()=>ie.sonido.nota(480+Math.random()*380,1100+Math.random()*500,.1,.16),Ue*45)}ie.explotar=Xe,ie.vivas=Je;let Pe="";ie.encima=()=>Pe;let Ye=l(".cine-sub"),Ct=l(".cine-sub span"),Qe=l(".cine-destello"),fe="";return ie.pintar=(se,X,le)=>{let{vivo:re,mx:Ce,my:xe}=C;C.t=se,$.time(Math.min(se,$.duration()),!0),u.position.set(Ce*.9+Math.sin(re*.5)*.14,xe*.5+Math.sin(re*.4)*.1,14),u.lookAt(0,0,0),u.updateMatrixWorld(),y.material.opacity=i.fondo*.85;let Ue=w.attributes.position;for(let $e=0;$e<A;$e++)Ue.setXYZ($e,(_[$e*3]-.5)*20+Math.sin(re*.3+$e)*.3,((_[$e*3+1]+re*(.012+_[$e*3+2]*.03))%1-.5)*11,-6+_[$e*3+2]*13);Ue.needsUpdate=!0,X(se),Je.forEach(($e,dt)=>{let rt=yh($e.v/$e.d,0,1);N.position.copy($e.p),N.scale.setScalar(rt>=1?0:$e.r*Math.min(1,rt*9)*(rt>.86?1+(rt-.86)*6:1)),N.updateMatrix(),me.setMatrixAt(dt,N.matrix)}),me.instanceMatrix.needsUpdate=!0,Qe.style.opacity=i.destello.toFixed(3);let Fe=le(se)||"";Fe!==fe&&(fe=Fe,Fe&&(Ct.textContent=Fe),Ye.classList.toggle("is-on",!!Fe)),r.render(c,u)},ie.sobre=(se,X)=>[...se.children].forEach((le,re)=>{["pointerenter","focus"].forEach(Ce=>le.addEventListener(Ce,()=>{Pe=X+re})),["pointerleave","blur"].forEach(Ce=>le.addEventListener(Ce,()=>{Pe=""}))}),ie}function bh({M:s,plano:e,brillo:t,grupoEn:n},i){let r=n(),a=new Ot;r.add(a),a.add(Ti([[s.oro,ft(2.7,1.55,1.2,-.55,1.3,0,.07)],[s.oscuro,ft(3.95,.16,1.05,.05,.47,0,.03)],[s.oro,ft(1.02,1.12,1.14,1.42,1.06,0,.16)],[s.vidrio,ft(.5,.46,1.18,1.62,1.3,0,.06)],[s.vidrio,ft(.06,.46,.92,1.92,1.3,0,.02)],[s.oscuro,ft(.14,.22,1.16,1.95,.5,0,.04)],[s.crema,ft(.07,.13,.2,1.95,.78,.4,.03)]]));let o=[-1.35,1.35].flatMap(E=>[.5,-.5].map(y=>{let A=Ti([[s.goma,ns(new oi(.38,.38,.24,28),0,0,0,0,Math.PI/2)],[s.oro,ns(new oi(.2,.2,.26,6),0,0,0,0,Math.PI/2)]]);return A.position.set(E,.38,y),a.add(A),A})),l=document.createElement("canvas");l.width=1024,l.height=560;let c=l.getContext("2d"),u=new Li(l);u.colorSpace=ln,u.anisotropy=8;let d=new ke(ks(2.52,1.38,.06),e(u));d.position.set(-.55,1.3,.607),a.add(d);let h=-1;function f(E){if(E===h)return;h=E;let y=c.createLinearGradient(0,0,1024,560);y.addColorStop(0,"#1b150a"),y.addColorStop(1,"#0b0905"),c.fillStyle=y,c.fillRect(0,0,1024,560);let A=c.createRadialGradient(800,290,20,800,290,330);A.addColorStop(0,bn[E].c),A.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=A,c.fillRect(420,0,604,560),Gi(c,300,205,.52,kn),ut(c,800,92,ni(c,600,500),"center"),c.fillText("FYP CORP",300,430),i[E]&&(c.save(),c.translate(800,285),c.rotate(.13),ts(c,i[E],-110,-262,220,524),c.restore()),u.needsUpdate=!0}let p=t();p.scale.set(2.6,1.5,1),p.position.set(2.2,.78,.4),a.add(p);let g=new ke(new Kt(40,3.4).rotateX(-Math.PI/2),new vn({color:"#0d0b07",toneMapped:!1}));r.add(g);let m=Array.from({length:14},()=>{let E=new ke(new Kt(1.1,.09).rotateX(-Math.PI/2),new vn({color:kn,toneMapped:!1}));return E.position.set(0,.01,1.25),r.add(E),E});[-1.68,1.68].forEach(E=>r.add(new ke(new Di(40,.04,.05).translate(0,.01,E),s.oro)));let x=[[-4.5,2.6,"#1d170c",.5,5],[-7,4.2,"#120f08",.22,11]].map(([E,y,A,w,_])=>{let S=new Ot,P=Array.from({length:11},(C,k)=>[k*2,k===10?0:(k%2?y:y*.35)*(.7+.3*Math.abs(Math.sin(k*_)))]);return P[10][1]=P[0][1],[-20,0,20].forEach(C=>{let k=new Rs;k.moveTo(C,-1),P.forEach(([U,F])=>k.lineTo(C+U,F)),k.lineTo(C+20,-1),S.add(new ke(new Br(k),new vn({color:A,toneMapped:!1})));let V=new Jt().setFromPoints(P.map(([U,F])=>new z(C+U,F,.01)));S.add(new Wo(V,new za({color:ia,transparent:!0,opacity:.75,toneMapped:!1})))}),S.position.z=E,r.add(S),{g:S,vel:w}});return{viaje:r,camion:a,rotularCamion:f,avanzarViaje:(E,y,A,w,_,S)=>{a.position.set(fs.lerp(-11,_,A)+w*10,Math.abs(Math.sin(y*3))*.02*S,0),a.rotation.z=Math.sin(E*9)*.004+(1-A)*.03,o.forEach(P=>{P.rotation.z=-(y+A*11+w*10)/.38}),m.forEach((P,C)=>{P.position.x=((C*2.4-y)%33.6+33.6)%33.6-16.8}),x.forEach(({g:P,vel:C})=>{P.position.x=-10-y*C%20})}}}function Eh(s,e,t,{duracion:n,voz:i,frases:r,guion:a,preguntas:o,eleccion:l,vestir:c,dibujar:u,subtitulo:d}){let{V:h,canvas:f,capa:p,camara:g,renderer:m,escena:x,vivas:M,explotar:E}=t,y=t.sonido=pb(e.base||"assets/",e.v||"",i,r),A={},w=Object.values(o).map(fe=>fe.g),_=0,S=0,P=Math.min(window.devicePixelRatio||1,2),C=0,k=0,V=!1,U=!1,F=0,q=0,$=-1,W=null,j=0,K=0,ie=0,ge=null,me=fe=>{t.pintar(fe,u,d),e.alAvanzar&&e.alAvanzar(fe)},Je=()=>w.forEach(fe=>{fe.hidden=!0});function N(fe,se,X){let le=o[fe];if(A[fe]||h.t<le.abre-.01||h.t>le.t+.01)return;A[fe]=!0,l[fe]=se,S=0,le.g.hidden=!0,X&&(y.nota(660,990,.16,.35),U&&y.callar());let{x:re,y:Ce,colores:xe}=le.brota(se);E(re,Ce,1.6,xe,18),c(fe,X),F=Math.max(F,le.t+.02),e.alElegir&&e.alElegir(fe,se,X),V||me(F)}s.addEventListener("pointermove",fe=>{let se=s.getBoundingClientRect();(fe.pointerType==="mouse"||ge)&&(K=yh((fe.clientX-se.left)/se.width*2-1,-1,1),ie=yh(1-(fe.clientY-se.top)/se.height*2,-1,1))}),s.addEventListener("pointerleave",()=>{K=ie=0}),s.addEventListener("pointerdown",fe=>{ge=[fe.clientX,fe.clientY]}),s.addEventListener("pointercancel",()=>{ge=null,K=ie=0});let ye=0;s.addEventListener("pointerup",fe=>{if(ge&&Math.hypot(fe.clientX-ge[0],fe.clientY-ge[1])<9&&V&&!fe.target.closest("button, a")){let se=s.getBoundingClientRect();E(((fe.clientX-se.left)/se.width*2-1)*h.X*.86,(1-(fe.clientY-se.top)/se.height*2)*h.U*.86,2,bn[ye++%4].p,9,.6)}ge=null,fe.pointerType!=="mouse"&&(K=ie=0)});function Be(){if(h.W=s.clientWidth,h.H=s.clientHeight,!h.W||!h.H)return;let fe=h.asp=h.W/h.H;h.P=fe<1.05,p.classList.toggle("is-vertical",h.P),h.U=Math.max(3.75,(h.P?4.6:12.4)/2/fe),h.X=h.U*fe,g.fov=2*Math.atan(h.U/14)*180/Math.PI,g.aspect=fe,g.updateProjectionMatrix(),m.setPixelRatio(e.dpr||P),m.setSize(h.W,h.H,!1),me(h.t)}let Xe=()=>{for(let fe in o)A[fe]=!1;S=0,M.forEach(fe=>{fe.v=9}),Je()};function Pe(fe){h.vivo+=fe,h.mx+=(K-h.mx)*(1-Math.exp(-fe*5)),h.my+=(ie-h.my)*(1-Math.exp(-fe*5));for(let X of M)X.v<X.d&&(X.v+=fe,X.q.y-=5.5*fe,X.p.addScaledVector(X.q,fe));let se=F+fe;for(let X in o){let le=o[X];A[X]||(le.g.hidden=se<le.abre||se>le.t+.5,F<=le.t&&se>=le.t&&(se=le.t,S+=fe,S>(U?12:4.5)&&(F=le.t,N(X,le.auto(_++)),se=F)))}if(F=se,U){let X=a.findLastIndex(([le])=>F>=le);if(X>$){$=X;let[le,re]=a[X],Ce=F-le;y.hablar(typeof re=="function"?re():re,Ce>.4?Ce:0)}}}function Ye(fe){if(!V)return;let se=fe-k,X=Math.min(U?.25:.1,se/1e3);if(k=fe,se>30&&se<100?++q>40&&P>1&&(P=Math.max(1,P*.75),q=0,Be()):q=Math.max(0,q-1),Pe(X),me(F),F>=n){V=!1,U&&y.bajar(),W&&W(U);return}C=requestAnimationFrame(Ye)}let Ct={get tiempo(){return h.t},duracion:n,get activo(){return V},get conVoz(){return U},set alTerminar(fe){W=fe},medir:Be,eleccion:l,responder:N,irA(fe){y.callar(),F=fe,S=0;for(let se in o)fe<=o[se].t&&(A[se]=!1);Je(),$=a.findLastIndex(([se])=>fe>se+.5),me(fe)},avanzar(fe,se=Math.ceil(fe*60)){for(let X=0;X<se;X++)Pe(fe/se);me(F)},async reproducir({voz:fe=!1,desde:se}={}){let X=++j;(se!==void 0||F>=n)&&(F=se||0,Xe()),c();let le=fe!==U;if(U=fe,fe){if(await Promise.race([y.preparar().catch(()=>{}),new Promise(re=>setTimeout(re,8e3))]),X!==j)return;(le||se!==void 0)&&(y.callar(),y.musica(!0),$=a.findLastIndex(([re])=>F>re+.5))}else y.callar(),y.musica(!1);cancelAnimationFrame(C),V=!0,k=performance.now(),C=requestAnimationFrame(Ye)},pausar(){j++,V=!1,cancelAnimationFrame(C),U&&y.pausar()},destruir(){Ct.pausar(),Qe.disconnect(),m.dispose(),m.forceContextLoss(),[f,p,...w].forEach(fe=>fe.remove())}},Qe=new ResizeObserver(Be);return Qe.observe(s),c(),Be(),m.compileAsync(x,g).catch(()=>{}).then(()=>Ct)}var{lerp:Vn,clamp:go,smoothstep:mb}=fs,kg=37,gb=[[.1,4.26],[4.66,4.35],[9.31,2.05],[11.66,3.76],[15.71,3.52],[19.54,3.22],[23.06,3.83],[27.18,3.07],[30.55,3.01],[33.86,1.68],[35.84,3.98],[40.12,3.31],[43.73,3.01],[47.03,2.65]],_b=3,xb=[[.8,0],[5.5,1],[10.2,2],[13.2,null],[17.8,9],[20.9,10],[25.4,11],[29.2,12],[33.1,13]],vb=[[.8,2.05,"\xBFTienes un negocio?"],[2.1,5.1,"S\xFAmate a la red de distribuci\xF3n de FYP CORP"],[5.5,8.1,"Traemos marcas internacionales en tendencia"],[8.15,9.9,"100% originales"],[10.2,12.9,"Cu\xE9ntanos, \xBFqu\xE9 negocio tienes?"],[13.2,17.1,null],[17.8,20.3,"Ahora elige tu sabor"],[20.9,22.75,"Tu pedido sale de Huancayo"],[22.8,24.95,"y llega a tu local, en todo el Per\xFA"],[25.4,27.15,"Accedes a precios de distribuidor"],[27.2,28.8,"y material publicitario"],[29.2,30.6,"D\xE9janos tus datos"],[30.65,32.3,"y un asesor te escribe por WhatsApp"],[33.1,35.9,"Registra tu negocio hoy, sin costo"]],Th={negocio:{abre:11.3,t:12.6},sabor:{abre:18.7,t:20.1}};async function Hg(s,e={}){let t=e.base||"assets/",n=e.negocios,[i,r]=await Promise.all([Promise.all(bn.map(Re=>mo(`${t}img/lata-${Re.id}.webp`))),Promise.all(bn.map(Re=>mo(`${t}img/caja-${Re.id}.png`))),Mh()]),a=Cn(Dt("a1","\xBFTienes un negocio?"),Dt("a2","S\xFAmate a nuestra red","cine-oro"))+Cn(Dt("b1","Marcas internacionales"),Dt("b2","en tendencia","cine-oro"))+Cn(Dt("c1","\xBFQu\xE9 negocio tienes?","cine-oro"),Dt("c2","T\xF3calo para continuar","cine-fina"))+Cn(Dt("d1","","cine-oro"),Dt("d2","","cine-fina"))+Cn(Dt("e1","Elige tu sabor","cine-oro"),Dt("e2","T\xF3calo para continuar","cine-fina"))+Cn(Dt("f1","Sale de Huancayo"),Dt("f2","y llega a todo el Per\xFA","cine-oro"))+Cn(Dt("g1","Lo que recibes","cine-oro"))+Cn(Dt("h1","D\xE9janos tus datos"),Dt("h2","y te escribimos","cine-oro"))+Cn(Dt("i1","Registra tu negocio","cine-oro"),Dt("i2","Hoy y sin costo","cine-fina")),o={fondo:0,a:0,luz:0,abre:0,aZ:0,b:0,orig:0,bs:0,c:0,cs:0,d:0,cor:0,ds:0,e:0,es:0,f:0,avance:0,fs:0,g:0,rec:[0,0,0],gs:0,h:0,llena:0,toca:0,chat:0,hs:0,i:0,trazo:0,letras:0,destello:0},l=Sh(s,e,{textos:a,S:o}),{escena:c,$:u,M:d,met:h,plano:f,brillo:p,texDe:g,grupoEn:m,grupo:x,V:M,en:E,L:y,alza:A,poner:w,a:_,texto:S,flash:P,tl:C,explotar:k}=l,V=i.map(Re=>Re&&g(Re)),U=r.map(Re=>Re&&g(Re)),F=x("\xBFQu\xE9 negocio tienes?",n.map(Re=>Re.nombre),Re=>nn.responder("negocio",Re,!0)),q=x("Elige tu sabor",bn.map(Re=>Re.n),Re=>nn.responder("sabor",Re,!0));l.sobre(F,"n"),l.sobre(q,"s");let $=m(),W=4.4,j=3.1,K=ti(1024,720,(Re,ot,it)=>{let Ft=Re.createLinearGradient(0,0,0,it);Ft.addColorStop(0,"#FFE7AE"),Ft.addColorStop(.5,"#E9B24E"),Ft.addColorStop(1,"#8A5A17"),Re.fillStyle=Ft,Re.fillRect(0,0,ot,it),[.36,.72].forEach((lt,We)=>{for(let vt=0;vt<9;vt++){let sn=i[(vt+We*2)%4];sn&&ts(Re,sn,18+vt*76,it*lt-196,66,194)}Re.fillStyle="#5b3a10",Re.fillRect(0,it*lt,712,13),Re.fillStyle="rgba(255,240,200,.75)",Re.fillRect(0,it*lt,712,3)});let Xt=Re.createRadialGradient(350,0,20,350,0,620);Xt.addColorStop(0,"rgba(255,250,225,.75)"),Xt.addColorStop(1,"rgba(255,240,200,0)"),Re.fillStyle=Xt,Re.fillRect(0,0,ot,it)}),ie=new vn({map:K,toneMapped:!1});$.add(Ti([[d.oscuro,ft(.3,j,.5,-W/2+.15,j/2,0,.04)],[d.oscuro,ft(.3,j,.5,W/2-.15,j/2,0,.04)],[d.oscuro,ft(.22,1.95,.5,.86,.97,0,.03)],[d.oscuro,ft(W,1.2,.5,0,j-.6,0,.05)],[d.oscuro,ft(2.85,.56,.56,-.62,.28,.02,.03)],[d.oro,ft(2.95,.07,.66,-.62,.58,.06,.02)],...[-1.45,-.62,.21].map(Re=>[d.oro,ft(.68,.3,.02,Re,.27,.305,.008)]),...[-1.45,-.62,.21].map(Re=>[d.oscuro,ft(.62,.24,.03,Re,.27,.306,.008)]),[d.oro,ft(W+.16,.09,.66,0,j+.03,0,.03)],[d.oro,ft(W+.3,.08,.95,0,-.04,.1,.02)],[d.oro,ft(.05,1.3,.05,-2,1.25,.24,.01)],[d.oro,ft(.05,1.3,.05,.74,1.25,.24,.01)],[d.oro,ft(.045,1.9,.05,.99,.95,.24,.01)],[d.oro,ft(.045,1.9,.05,1.86,.95,.24,.01)],[d.oro,ft(.05,.34,.07,1.12,.95,.27,.02)]]));let ge=new ke(new Kt(4.1,2.05),ie);ge.position.set(0,.98,-.2),$.add(ge);let me=new Ot;me.add(Ti(Array.from({length:15},(Re,ot)=>[ot%5===4?d.oro:d.oscuro,ft(3.95,.125,.07,0,-.07-ot*.131,0,.03)]))),me.position.set(0,1.97,.17),$.add(me);let Je=[],N=11,ye=(W+.3)/N;for(let Re=0;Re<N;Re++){let ot=-(W+.3)/2+ye*(Re+.5),it=Re%2?d.crema:d.oro;Je.push([it,ns(ft(ye*.985,.045,.95,0,0,0,.015),ot,2.02,.66,0,.5)],[it,ns(new oi(ye*.49,ye*.49,.045,18,1,!1,-Math.PI/2,Math.PI),ot,1.79,1.08,0,Math.PI/2)])}$.add(Ti(Je));let Be=document.createElement("canvas");Be.width=1024,Be.height=190;let Xe=Be.getContext("2d"),Pe=new Li(Be);Pe.colorSpace=ln,Pe.anisotropy=8;let Ye=new ke(ks(3.7,.686,.12),f(Pe));Ye.position.set(0,2.68,.53),$.add(new ke(zs(3.8,.78,.15,.06,.02).translate(0,2.68,.285),d.oro),Ye);let Ct="";function Qe(Re){Re!==Ct&&(Ct=Re,Xe.fillStyle="#0d0a05",Xe.fillRect(0,0,1024,190),ut(Xe,800,104,ni(Xe,1024,190),"center"),Xe.shadowColor="rgba(255,200,90,.8)",Xe.shadowBlur=22,Xe.fillText(Re,512,100,940),Xe.shadowBlur=0,Pe.needsUpdate=!0)}let fe=new Ot;fe.position.set(0,j+.07,0),$.add(fe);let se=p();se.scale.set(8,6,1),se.position.set(0,1.2,-.7),$.add(se);let X=[0,1].map(()=>{let Re=m();return{g:Re,l:bn.map((ot,it)=>{let Ft=new Ot,Xt=i[it],lt=2.6,We=Xt?lt*Xt.width/Xt.height:1,vt=new ke(new Kt(We,lt),f(V[it],{alphaTest:.02})),sn=p(ot.c),rn=new ke(new oi(.62,.66,.12,48),d.oro);return vt.position.y=lt/2+.08,vt.renderOrder=3,sn.scale.set(3.2,4.2,1),sn.position.set(0,1.3,-.3),sn.material.opacity=.4,Ft.add(sn,rn,vt),Re.add(Ft),{o:Ft,lata:vt,luz:sn,base:rn}})}}),le=Re=>{let ot=document.createElement("canvas").getContext("2d");ut(ot,800,64,"#000");let it=Math.ceil(ot.measureText(Re).width)+170,Ft=136,Xt=ti(it,Ft,We=>{qt(We,3,3,it-6,Ft-6,65),We.fillStyle=ni(We,it,Ft),We.fill(),We.lineWidth=3,We.strokeStyle="#FCEBB4",We.stroke(),We.fillStyle="#1A1A1A",We.beginPath(),We.arc(72,Ft/2,27,0,7),We.fill(),We.strokeStyle=kn,We.lineWidth=8,We.lineCap=We.lineJoin="round",We.beginPath(),We.moveTo(60,69),We.lineTo(69,78),We.lineTo(85,58),We.stroke(),ut(We,800,64,"#1A1A1A"),We.fillText(Re,118,Ft/2+3)}),lt=new ke(new Kt(it/Ft,1),f(Xt,{depthTest:!1}));return lt.userData.w=it/Ft,lt.renderOrder=8,c.add(lt),lt.visible=!1,lt},re=le("100% originales"),Ce=["Precios de distribuidor","Material publicitario","Boleta o factura"].map(le),xe=1.5,Ue=1.9,Fe=zs(xe+.06,Ue+.06,.17,.06,.02),$e=ks(xe,Ue,.15),dt=["#F3C98A","#B5DC63","#F0B48A","#F08A92","#8FD0F2","#E9CF7D"],rt=n.map((Re,ot)=>{let it=m(),Ft=ti(600,760,We=>{We.fillStyle=is,We.fillRect(0,0,600,760);let vt=We.createRadialGradient(300,260,10,300,300,430);vt.addColorStop(0,"#fff"),vt.addColorStop(.35,dt[ot]),vt.addColorStop(1,dt[ot]),We.fillStyle=vt,qt(We,26,26,548,560,44),We.fill(),ut(We,800,82,"#1A1A1A","center"),We.fillText(Re.nombre,300,672,540)}),Xt=new ke($e,f(Ft));Xt.position.z=.09;let lt=Ti(Fl[Re.adorno](d));return lt.scale.setScalar(1.25),lt.position.set(0,-.28,.42),lt.rotation.x=.16,it.add(new ke(Fe,d.oro),Xt,lt),it.userData={ico:lt,enc:0},it}),{viaje:H,rotularCamion:zt,avanzarViaje:yt}=bh(l,i),Pt=m(),we=f(U[0],{alphaTest:.02}),Ht=new ke(new Kt(4.2,4.2*.404),we),et=p();Ht.renderOrder=3,et.scale.set(6.5,4.5,1),et.position.z=-.4,Pt.add(et,Ht);let nt=m();nt.add(new ke(zs(2.3,4.7,.36,.2,.05),d.oro),new ke(zs(2.24,4.64,.33,.02,.03).translate(0,0,.065),d.oscuro));let I=document.createElement("canvas");I.width=640,I.height=1340;let b=I.getContext("2d"),J=new Li(I);J.colorSpace=ln,J.anisotropy=8;let _e=new ke(ks(2.14,4.5,.28),f(J));_e.position.z=.1,nt.add(_e);let ae="";function Ie(Re,ot,it){let Ft=n[he.negocio],Xt=Me()||Ft.titulo,lt=[Re.toFixed(2),ot.toFixed(2),it.toFixed(2),Xt].join("|");if(lt===ae)return;ae=lt;let We=b.createLinearGradient(0,0,0,1340);if(We.addColorStop(0,"#2a2010"),We.addColorStop(.4,"#141009"),We.addColorStop(1,op),b.fillStyle=We,b.fillRect(0,0,640,1340),b.fillStyle="#000",qt(b,230,26,180,46,23),b.fill(),Gi(b,92,150,.16,kn),ut(b,800,38,is),b.fillText("FYP CORP",150,152),ut(b,800,50,kn),b.fillText("Registro de negocios",40,270,560),[["Negocio",Xt],["Rubro",Ft.nombre],["WhatsApp","9\u2022\u2022 \u2022\u2022\u2022 \u2022\u2022\u2022"]].forEach(([vt,sn],rn)=>{let Wn=330+rn*165,Nn=go(Re*3-rn,0,1);ut(b,700,28,"#CDBE93"),b.fillText(vt,44,Wn+14),qt(b,40,Wn+40,560,92,26),b.fillStyle="rgba(250,246,236,.08)",b.fill(),b.lineWidth=Nn>0&&Nn<1?5:3,b.strokeStyle=Nn>0?ia:"rgba(212,175,55,.4)",b.stroke(),ut(b,700,38,is),b.fillText(sn.slice(0,Math.round(sn.length*Nn)),70,Wn+88,500)}),qt(b,40,860,560,112,56),b.fillStyle=ot>.5?"#FFF1C4":ni(b,640,970),b.fill(),ut(b,800,38,"#1A1A1A","center"),b.fillText("REGISTRAR",320,918),it>0){b.globalAlpha=go(it*1.6,0,1);let vt=1030+(1-it)*70;b.fillStyle=is,qt(b,40,vt,560,210,36),b.fill(),b.fillStyle="#25A35A",b.beginPath(),b.arc(110,vt+72,36,0,7),b.fill(),b.strokeStyle="#fff",b.lineWidth=8,b.lineCap=b.lineJoin="round",b.beginPath(),b.moveTo(94,vt+73),b.lineTo(106,vt+85),b.lineTo(128,vt+59),b.stroke(),ut(b,800,36,"#1A1A1A"),b.fillText("Asesor de FYP CORP",166,vt+74,410),ut(b,500,34,"#3c3420"),b.fillText("\xA1Hola! Te ayudo a empezar",70,vt+152,500),b.globalAlpha=1}J.needsUpdate=!0}let Le=m(),oe=h("#E8BF48",1,.24,{emissive:"#6b4a0c",emissiveIntensity:.35}),Q=new Ot,be=xh.map(Re=>{let ot=new Cs(sp(Re),Re.d?300:160,.07,8,!1),it=new ke(ot,oe);return it.userData.n=ot.index.count,Q.add(it),it}),Ge=rp("FYP CORP");Ge.computeBoundingBox();let O=Ge.boundingBox.max.x,te=new ke(Ge,oe);Le.add(Q,te);let he={negocio:0,sabor:0},Me=()=>e.nombre?e.nombre():"";function De(){let Re=n[he.negocio];u('[data-l="d1"]').textContent=Me()||Re.titulo,u('[data-l="d2"]').textContent=Re.corta,fe.clear(),fe.add(Ti(Fl[Re.adorno==="mas"?"cajas":Re.adorno](d))),fe.scale.setScalar(1.35),zt(he.sabor),U[he.sabor]&&(we.map=U[he.sabor])}_({fondo:1},.1,1.4),_({a:1},.1,1.5,"expo.out"),_({luz:1},1.7,.5,"none"),_({abre:1},2.1,1.4,"power3.inOut"),S("a1",.7,5),S("a2",2.4,5.05),_({aZ:1},4.7,.65,"power2.in"),P(5.32,.75),_({b:1},5.25,1.3,"expo.out"),S("b1",5.6,9.75),S("b2",6.9,9.8),_({orig:1},8.1,.6,"back.out(1.6)"),_({bs:1},9.6,.5,"power3.in"),_({c:1},10,1.3,"expo.out"),S("c1",10.15,12.7),S("c2",10.7,12.65),_({cs:1},12.65,.75,"power3.inOut"),P(13.32,.85),_({d:1},13.25,1.1,"expo.out"),_({cor:1},13.75,.75,"bounce.out"),S("d1",13.3,17.3),S("d2",14,17.35),_({ds:1},17.2,.5,"power3.in"),_({e:1},17.5,1.1,"expo.out"),S("e1",17.65,20.5),S("e2",18.2,20.45),_({es:1},20.15,.75,"power3.inOut"),P(20.86,.7),_({f:1},20.88,1.1,"expo.out"),_({avance:1},20.8,4.3,"power1.inOut"),S("f1",20.95,25),S("f2",22.7,25.05),_({fs:1},24.9,.45,"power3.in"),_({g:1},25.15,1,"expo.out"),S("g1",25.3,28.8),[25.7,27.2,28].forEach((Re,ot)=>C.to(o.rec,{[ot]:1,duration:.6,ease:"back.out(1.5)"},Re)),_({gs:1},28.75,.45,"power3.in"),_({h:1},29,1,"expo.out"),S("h1",29.15,32.5),S("h2",30.6,32.55),_({llena:1},29.5,1.3,"none"),_({toca:1},30.95,.1,"none"),_({toca:0},31.15,.2,"none"),_({chat:1},31.2,.5,"back.out(1.4)"),_({hs:1},32.45,.45,"power3.in"),_({i:1},32.8,1.2,"expo.out"),_({trazo:1},32.8,1,"power2.inOut"),_({letras:1},33,.8,"expo.out"),S("i1",33.2),S("i2",34.5),C.to({},{duration:.01},kg);let{P:Ee,U:Ke,X:ue}=M,at=new z,Ve=()=>Ee?{x:0,y:E(.555),w:ue*2*.9,h:Ke*2*.55}:{x:ue*.47,y:E(.49),w:ue*.94,h:Ke*2*.7},ze=()=>Ee?{x:0,y:E(.58),w:ue*2*.94,h:Ke*2*.56}:{x:0,y:E(.58),w:ue*2*.9,h:Ke*2*.5};function xt(Re){({P:Ee,U:Ke,X:ue}=M);let{vivo:ot,mx:it}=M,Ft=n[he.negocio],Xt=l.encima(),lt=Ve(),We=ze(),vt=Re<5.35,sn=Re>13.2&&Re<17.75;if($.visible=vt||sn,$.visible){let v=Math.min(lt.w/4.75,lt.h/(sn?4.35:3.5)),T=vt?o.a:o.d,L=vt?o.aZ:0;$.scale.setScalar(v*(vt?Vn(.8,1,T)+L*1.5:Vn(1.5,1,T)));let R=(sn?4.1:3.2)*$.scale.x;$.position.set(Vn(lt.x,0,L)-(sn?o.ds*(ue*2+2):0),lt.y-R/2-L*.6*v,0),$.rotation.set(.05,(vt?Vn(-.75,-.2,T):Vn(.6,.2,T))*(1-L)+it*.16+Math.sin(ot*.6)*.03,0);let B=o.luz<.999&&o.luz>0?Math.sin(o.luz*40)>-.2?1:.25:1,ee=vt?o.luz*B:1;ie.color.setScalar(.04+ee*.96),se.material.opacity=ee*.5,Ye.material.color.setScalar(.18+ee*.82),me.scale.y=vt?Vn(1,.07,o.abre):.07,Qe(vt?"TU NEGOCIO":(Me()||Ft.titulo).toUpperCase()),fe.visible=sn&&o.cor>.001,fe.position.y=j+.07+(1-o.cor)*1.7,fe.rotation.y=Math.sin(ot*1.1)*.35}let[rn,Wn]=X;if(rn.g.visible=o.b>.001&&o.bs<.999,Wn.g.visible=o.e>.001&&o.es<.999,rn.g.visible){let v=Math.min(lt.w/y(5.4,4.9),lt.h/3.4);rn.g.position.set(lt.x,lt.y-1.35*v,0),rn.g.scale.setScalar(v),rn.g.rotation.y=it*.2,rn.l.forEach((T,L)=>{let R=go(o.b*1.45-L*.15,0,1),B=L-1.5;T.o.position.set(B*1.18+(1-R)*9-o.bs*12,[.1,.42,.42,.1][L]*R+Math.sin(ot*1.4+L)*.05,[0,.7,.7,0][L]),T.o.rotation.set(0,(1-R)*2.6-B*.1,(1-R)*-.5-B*.035),T.base.visible=!1,T.luz.material.opacity=.4*R})}if(re.visible=o.orig>.01&&o.bs<.999,re.visible){let v=Math.min(.62,lt.w/re.userData.w*.72);re.scale.setScalar(v*Vn(.5,1,o.orig)),re.position.set(lt.x-o.bs*12,lt.y-lt.h*y(.4,.37),2),re.material.opacity=go(o.orig*1.5,0,1)}if(Wn.g.visible){let v=We.w/4,T=Math.min(v/1.42,We.h/3.5,1.35),L=Math.min(v,1.75*T);Wn.g.position.set(0,We.y-1.45*T,0),Wn.g.scale.setScalar(T),Wn.l.forEach((R,B)=>{let ee=A(o.e*1.5-B*.14),de=he.sabor===B&&Re>Th.sabor.t,pe=o.es,Te=(B-1.5)*L/T;R.enc=Vn(R.enc||0,Xt==="s"+B?1:0,.18),R.base.visible=!0,R.o.position.set(Vn(Te,de?0:Te,pe),-(1-ee)*5-(de?0:pe*7)+(de?Math.sin(pe*Math.PI)*.7:0),de?pe*5:R.enc*.5),R.lata.position.y=1.38+Math.sin(ot*2+B*1.2)*.06*ee+R.enc*.16,R.lata.rotation.set(0,de?pe*Math.PI*2:(1-ee)*2,Math.sin(ot*1.5+B)*.025),R.luz.material.opacity=ee*(.34+R.enc*.35+Math.max(0,Math.sin(ot*2.4-B*.9))*.2),q.hidden||(R.o.updateWorldMatrix(!0,!1),w(q.children[B],at.set(0,1.35,0).applyMatrix4(R.o.matrixWorld),L*.96,3.1*T))})}let Nn=Ee?3:6,Un=n.length/Nn,ms=We.w/Nn,di=We.h/Un,fi=Math.min(ms/(xe+.22),di/(Ue+.26),1.35),Ai=Ee?ms:Math.min(ms,(xe+.3)*fi),ce=Math.min(di,(Ue+.3)*fi);if(rt.forEach((v,T)=>{let L=A(o.c*1.6-T*.1),R=o.cs,B=Re>Th.negocio.t&&he.negocio===T,ee=v.userData;if(v.visible=o.c>.001&&R<.999,!v.visible)return;ee.enc=Vn(ee.enc,Xt==="n"+T?1:0,.18);let de=(T%Nn-(Nn-1)/2)*Ai,pe=We.y+((Un-1)/2-Math.floor(T/Nn))*ce,Te=Math.max(0,Math.sin(ot*2.2-T*.8))*.04;B?(v.position.set(Vn(de,0,R),Vn(pe,E(.5),R),R*7),v.rotation.set(0,R*Math.PI*2,0),v.scale.setScalar(fi*(1+R*.6))):(v.position.set(de+(1-L)*1.5+R*Math.sign(de||.5)*7,pe-(1-L)*8+Math.sin(ot*1.2+T*1.6)*.03,ee.enc*.7-R*2),v.rotation.set(Math.sin(ot*.9+T)*.04-ee.enc*.1,(1-L)*2.2-de/ue*.16+Math.sin(ot*.8+T*2)*.06,R*Math.sign(de||1)*-.6),v.scale.setScalar(fi*(1+Te+ee.enc*.07))),ee.ico.rotation.y=Math.sin(ot*1.1+T)*.4+ee.enc*.5,ee.ico.position.z=.42+ee.enc*.2,F.hidden||w(F.children[T],at.set(v.position.x,pe,0),xe*fi,Ue*fi)}),H.visible=o.f>.001&&o.fs<.999,H.visible){let v=y(1.35,Math.min(1.15,ue*2/4.9)),T=o.avance*26,L=1-mb(o.avance,.8,1);H.scale.setScalar(v),H.position.set(0,E(y(.8,.72)),0),H.rotation.set(.13,y(-.24,-.3)+it*.12,0),yt(ot,T,o.f,o.fs,y(2,0),L)}Pt.visible=o.g>.001&&o.gs<.999;let D=y(-ue*.45,0),G=E(Ee?.42:.5);if(Pt.visible){let v=Math.min(y(ue*.95,ue*1.75)/4.2,1.25);Pt.scale.setScalar(v*Vn(.6,1,o.g)),Pt.position.set(D-(1-o.g)*6-o.gs*12,G+Math.sin(ot*1.3)*.06,0),Pt.rotation.set(0,(1-o.g)*-1.2+.12+it*.25,-.03),et.material.color.set(bn[he.sabor].c),et.material.opacity=.55}if(Ce.forEach((v,T)=>{let L=o.rec[T];if(v.visible=L>.001&&o.gs<.999,!v.visible)return;let R=Math.min(y(.78,.62),y(ue*.92,ue*1.62)/Ce[0].userData.w),B=y(E(.4+T*.155),E(.61+T*.105));v.scale.setScalar(R*Vn(.4,1,L)),v.position.set(y(ue*.46,0)+[-.12,.12,-.05][T]+o.gs*10,B+Math.sin(ot*1.5+T*1.4)*.04-(1-L)*1.2,1.2),v.rotation.y=y(-.14,0),v.material.opacity=go(L*1.5,0,1)}),nt.visible=o.h>.001&&o.hs<.999,nt.visible&&(nt.scale.setScalar(Math.min(lt.h/4.8,1.3)*y(1.08,1.2)),nt.position.set(lt.x,Vn(-9,lt.y,o.h)+Math.sin(ot*1.3)*.05+o.hs*11,0),nt.rotation.set(Vn(-.7,-.03,o.h),Vn(-1.1,y(-.24,.1),o.h)+it*.25+Math.sin(ot*.7)*.04,0),Ie(o.llena,o.toca,o.chat)),Le.visible=o.i>.001,Le.visible){let v=y(.52,.62),T=y(1.25,.95),L=Math.min(1,ue*2*.86/(O*T));if(Le.scale.setScalar(L*Vn(1.5,1,o.i)),Le.position.set(0,E(y(.36,.4)),0),Le.rotation.set((1-o.i)*-.25,(1-o.i)*-.9+it*.3+Math.sin(ot*.7)*.06,0),Q.scale.setScalar(v),te.scale.setScalar(T),Ee)Q.position.set(0,.95,0),te.position.set(-O*T/2,-1.2-(1-o.letras)*1.6,0);else{let R=4.5*v+.5+O*T;Q.position.set(-R/2+2.25*v,0,0),te.position.set(-R/2+4.5*v+.5,-(1-o.letras)*1.6,0)}be.forEach((R,B)=>R.geometry.setDrawRange(0,Math.floor(R.userData.n*go(o.trazo*1.5-B*.1,0,1)/48)*48))}}let Wt=Re=>Re.getWorldPosition(new z),nn=await Eh(s,e,l,{duracion:kg,voz:"red-voz",frases:gb,guion:xb.map(([Re,ot])=>[Re,ot===null?()=>_b+he.negocio:ot]),eleccion:he,vestir:De,dibujar:xt,subtitulo:Re=>{let ot=vb.find(([it,Ft])=>Re>=it&&Re<Ft);return ot&&(ot[2]||n[he.negocio].frase)},preguntas:{negocio:{...Th.negocio,g:F,auto:Re=>(Re>>1)%n.length,brota:Re=>({x:Wt(rt[Re]).x,y:Wt(rt[Re]).y,colores:[ia,kn,dt[Re]]})},sabor:{...Th.sabor,g:q,auto:Re=>(Re>>1)%4,brota:Re=>{let{x:ot,y:it}=Wt(X[1].l[Re].o);return{x:ot,y:it+1,colores:bn[Re].p}}}}});return nn}var{lerp:ii,clamp:_o,smoothstep:Gg}=fs,Vg=50,Xg=[6.05,17.75,37.55],Wg=[[.1,2.37],[2.77,2.88],[5.95,.85],[7.1,1.49],[8.89,.59],[9.79,4.03],[14.12,1.65],[16.06,3.18],[19.55,1.13],[20.97,2.18],[23.45,.9],[24.65,2.61],[27.56,.64],[28.5,1.46],[30.25,.76],[31.31,3.35],[34.96,1.28],[36.54,2.36],[39.2,1.22],[40.72,2.35],[43.37,.64],[44.32,2.36],[46.98,1.12],[48.4,2.79]],yb=[[[0,"Hola, quiero hacer un pedido"],[.68,"\xBFC\xF3mo hago?"]],[[0,"\xA1Es muy f\xE1cil! Son solo 3 pasos"]],[[0,"\xBFCu\xE1l es el primero?"]],[[0,"Elige tu sabor favorito"]],[[0,"\xA1Este!"]],[[0,"\xBFCu\xE1ntas quieres?"],[.3,"Por unidad, por caja o en pack distribuidor"]],[[0,"Listo, ya est\xE1 en mi carrito"]],[[0,"Ahora escr\xEDbenos por WhatsApp"],[.52,"y dinos a d\xF3nde lo enviamos"]],[[0,"\xBFY si estoy cerca?"]],[[0,"La entrega es local, hasta tu puerta"]],[[0,"\xBFY a provincias?"]],[[0,"Te lo enviamos por agencia"],[.55,"con tu clave de recojo"]],[[0,"\xBFC\xF3mo pago?"]],[[0,"Elige c\xF3mo quieres pagar"]],[[0,"\xA1Perfecto!"]],[[0,"Pagas, nos env\xEDas la captura"],[.56,"y confirmamos tu pedido"]],[[0,"\xBFPuedo pagar al recibir?"]],[[0,"Claro, pagas cuando lo recibes en tu puerta"]],[[0,"\xBFMe dan comprobante?"]],[[0,"S\xED, boleta o factura electr\xF3nica"]],[[0,"\xA1Genial!"]],[[0,"Preparamos tu pedido y sale en camino"]],[[0,"\xA1Ya lleg\xF3 mi pedido!"]],[[0,"Ahora te toca a ti"],[.4,"Haz tu pedido por WhatsApp"]]],sa={sabor:{abre:7.2,t:9},cantidad:{abre:11.3,t:14.4},destino:{abre:20.4,t:21.5},pago:{abre:27.2,t:28.6}},ra=[{n:"Por unidad",d:"Las latas que quieras",chat:"unas latas"},{n:"Por caja",d:"24 latas",chat:"1 caja"},{n:"Pack distribuidor",d:"4 cajas para tu negocio",chat:"1 pack distribuidor"}],aa=[{n:"El Tambo",d:"Hasta tu puerta",chat:"Estoy en El Tambo",r:"Entrega local, hasta tu puerta"},{n:"Huancayo",d:"Hasta tu puerta",chat:"Estoy en Huancayo",r:"Entrega local, hasta tu puerta"},{n:"Provincia",d:"Por agencia",chat:"Estoy en provincia",r:"Va por Shalom o Marvisur, con tu clave de recojo"}],Ol=[{n:"Yape",d:"Al instante"},{n:"Plin",d:"Al instante"},{n:"Transferencia",d:"BCP o Interbank"},{n:"Contra entrega",d:"Solo en El Tambo"}],xo=3,lp=0,Ah=2;async function qg(s,e={}){let t=e.base||"assets/",n=D=>mo(`${t}img/${D}`),[i,r,a]=await Promise.all([Promise.all(bn.map(D=>n(`lata-${D.id}.webp`))),Promise.all(bn.map(D=>n(`caja-${D.id}.png`))),Promise.all([n("logo-yape.webp"),n("logo-plin.webp")]),Mh()]),o=Cn(Dt("a1","Tu pedido"),Dt("a2","en 3 pasos","cine-oro"))+Cn(Dt("b0","Paso 1","cine-fina"),Dt("b1","Elige tu sabor","cine-oro"))+Cn(Dt("c0","Paso 1","cine-fina"),Dt("c1","\xBFCu\xE1ntas quieres?","cine-oro"))+Cn(Dt("d1","En tu carrito","cine-oro"))+Cn(Dt("e0","Paso 2","cine-fina"),Dt("e1","\xBFC\xF3mo pagas?","cine-oro"))+Cn(Dt("f1","","cine-oro"))+Cn(Dt("g1","Boleta o factura","cine-oro"),Dt("g2","Llega con tu pedido","cine-fina"))+Cn(Dt("h0","Paso 3","cine-fina"),Dt("h1","Lo preparamos","cine-oro"))+Cn(Dt("i1","Sale en camino"),Dt("i2","","cine-oro"))+Cn(Dt("j1","","cine-oro"))+Cn(Dt("k1","Haz tu pedido","cine-oro"),Dt("k2","Te respondemos por WhatsApp","cine-fina")),l={fondo:0,destello:0,a:0,as:0,nums:0,b:0,bs:0,c:0,cs:0,d:0,cae:0,ds:0,chat:0,m:[0,0,0,0],op:0,mapa:0,chs:0,e:0,es:0,pil:[0,0,0],fs:0,g:0,papel:0,gs:0,h:0,mete:0,tapa:0,hs:0,i:0,km:0,is:0,j:0,llega:0,abre:0,js:0,k:0},c=Sh(s,e,{textos:o,clase:"red-compra",S:l}),{escena:u,$:d,M:h,met:f,plano:p,brillo:g,texDe:m,grupoEn:x,grupo:M,V:E,en:y,alza:A,poner:w,a:_,texto:S,flash:P,tl:C,explotar:k}=c,V=i.map(D=>D&&m(D)),U=r.map(D=>D&&m(D)),F={sabor:0,cantidad:1,destino:0,pago:0},q=M("Elige tu sabor",bn.map(D=>D.n),D=>ce.responder("sabor",D,!0)),$=M("\xBFCu\xE1ntas quieres?",ra.map(D=>`${D.n}: ${D.d}`),D=>ce.responder("cantidad",D,!0)),W=M("\xBFA d\xF3nde lo enviamos?",aa.map(D=>`${D.n}: ${D.d}`),D=>ce.responder("destino",D,!0)),j=M("\xBFC\xF3mo pagas?",Ol.map(D=>`${D.n}: ${D.d}`),D=>ce.responder("pago",D,!0));c.sobre(q,"s"),c.sobre($,"c"),c.sobre(W,"d"),c.sobre(j,"p");let K=(D,G,v,T,L=.15)=>{let R=document.createElement("canvas");R.width=v,R.height=Math.round(v*G/D);let B=R.getContext("2d"),ee=new Li(R);ee.colorSpace=ln,ee.anisotropy=8;let de=new ke(ks(D,G,L),p(ee));return de.pinta=(...pe)=>{B.clearRect(0,0,R.width,R.height),T(B,R.width,R.height,...pe),ee.needsUpdate=!0},de.tex=ee,de},ie=(D,G,v,T)=>{let L=x(),R=K(D,G,v,T,.17);R.position.z=.09;let B=new ke(zs(D+.07,G+.07,.19,.06,.02),h.oro);return L.add(B,R),L.pinta=R.pinta,L.frente=R,L.enc=0,L},ge=(D,G,v,T,L,R,B,ee)=>{D.fillStyle=is,D.fillRect(0,0,G,v);let de=(L+R)/2,pe=(B+ee)/2,Te=D.createRadialGradient(de,pe,8,de,pe,(R-L)*.75);Te.addColorStop(0,"#fff"),Te.addColorStop(.4,T),Te.addColorStop(1,T),D.fillStyle=Te,qt(D,L,B,R-L,ee-B,38),D.fill()},me=(D,G,v)=>{let T=[""];return G.split(" ").forEach(L=>{let R=T[T.length-1],B=R?R+" "+L:L;D.measureText(B).width>v&&R?T.push(L):T[T.length-1]=B}),T},Je=(D,G,v,T,L,R)=>{D.fillStyle=L,D.beginPath(),D.arc(G,v,T,0,7),D.fill(),D.strokeStyle=R,D.lineWidth=T*.28,D.lineCap=D.lineJoin="round",D.beginPath(),D.moveTo(G-T*.42,v+T*.04),D.lineTo(G-T*.1,v+T*.36),D.lineTo(G+T*.46,v-T*.32),D.stroke()},N=x(),ye=(D,G)=>{let v=i[D]?G*i[D].width/i[D].height:G*.38,T=new ke(new Kt(v,G),p(V[D],{alphaTest:.02,side:xi}));return T.renderOrder=3,T},Be=[0,1,2,3].map(D=>{let G=new Ot,v=g(bn[D].c);return v.scale.set(2.6,3.6,1),v.position.z=-.3,v.material.opacity=.42,G.add(v,ye(D,2.5)),N.add(G),G}),Xe=["Elige","Escr\xEDbenos","Recibe"].map((D,G)=>{let v=K(1.32,1.5,420,(T,L,R)=>{T.fillStyle=is,T.fillRect(0,0,L,R),T.fillStyle=ni(T,L,R),T.beginPath(),T.arc(L/2,R*.38,112,0,7),T.fill(),ut(T,800,140,"#1A1A1A","center"),T.fillText(G+1,L/2,R*.39),ut(T,800,66,"#1A1A1A","center"),T.fillText(D,L/2,R*.82,L-34)});return v.pinta(),u.add(v),v.visible=!1,v}),Pe=bn.map((D,G)=>{let v=x(),T=g(D.c),L=new ke(new oi(.62,.66,.12,48),h.oro),R=ye(G,2),B=K(1.9,.36,620,(ee,de,pe)=>{ut(ee,700,66,is,"center"),ee.fillText(D.n,de/2,pe/2,de-10)},.05);return B.pinta(),B.position.set(0,-.3,.4),T.scale.set(2.6,3.2,1),T.position.set(0,1,-.3),v.add(T,L,R,B),{g:v,l:T,m:R,b:L,n:B,enc:0}}),Ye=4,Ct=1.5,Qe=ra.map((D,G)=>ie(Ye,Ct,880,(v,T,L)=>{let R=bn[F.sabor],B=r[F.sabor],ee=i[F.sabor];ge(v,T,L,R.c,22,380,22,L-22),G===0&&ee&&[-1,0,1].forEach(pe=>{v.save(),v.translate(201+pe*82,L/2+Math.abs(pe)*8),v.rotate(pe*.1),ts(v,ee,-60,-128,120,256),v.restore()}),G===1&&B&&ts(v,B,34,30,334,L-60),G===2&&B&&[[96,176],[212,176],[96,92],[212,92]].forEach(([pe,Te])=>ts(v,B,pe-60,Te-20,206,150)),ut(v,800,G===2?54:64,"#1A1A1A");let de=me(v,D.n,440);de.forEach((pe,Te)=>v.fillText(pe,414,L*.42+(Te-(de.length-1)/2)*58)),ut(v,600,37,"#5a4a22"),v.fillText(D.d,414,L*(de.length>1?.78:.68),446)})),fe=()=>{let D=new Ot,G=[-1,0,1].map(T=>{let L=ye(0,1.35);return L.position.set(T*.5,.7,T===0?.1:0),L.rotation.z=-T*.07,D.add(L),L}),v=[[0,0,0],[-.42,0,.06],[.42,0,.12],[-.42,.5,.18],[.42,.5,.24]].map(([T,L,R],B)=>{let ee=B?1.05:1.9,de=new ke(new Kt(ee,ee*.404),p(U[0],{alphaTest:.02}));return de.position.set(T,ee*.202+L,R),de.renderOrder=3,D.add(de),de});return D.viste=()=>{let{sabor:T,cantidad:L}=F;G.forEach(R=>{R.visible=L===0,R.material.map=V[T]}),v.forEach((R,B)=>{R.visible=L===1?B===0:L===2&&B>0,R.material.map=U[T]})},D},se=x(),X=fe(),le=Ti([...Fl.carrito({...h,crema:h.goma}).filter((D,G,v)=>G!==v.length-6&&G!==v.length-5),...[-.13,.13].flatMap(D=>[[h.oro,Hs([[-.21,.28,D],[-.16,.17,D],[.3,.17,D]],.018)],...[-.14,.24].map(G=>[h.oro,Hs([[G,.18,D],[G,.09,D]],.014)])])]),re=g();le.scale.setScalar(4.1),re.scale.set(6,5,1),re.position.set(0,1.5,-1),re.material.opacity=.4,X.scale.setScalar(1.12),se.add(re,X,le);let Ce=K(2.9,.66,760,(D,G,v)=>{qt(D,3,3,G-6,v-6,v/2-3),D.fillStyle=ni(D,G,v),D.fill(),Je(D,88,v/2,40,"#1A1A1A",kn),ut(D,800,58,"#1A1A1A"),D.fillText(ra[F.cantidad].n,156,v/2+3,G-190)},.33);u.add(Ce),Ce.visible=!1;let xe=x(),Ue=K(4.8,1.5,1e3,(D,G,v)=>{D.fillStyle="#0F5C50",D.fillRect(0,0,G,v),D.fillStyle="#0A0A0A",qt(D,70,150,118,118,28),D.fill(),D.strokeStyle=ia,D.lineWidth=4,D.stroke(),Gi(D,129,209,.2,kn),ut(D,800,56,"#fff"),D.fillText("FYP CORP",216,188),ut(D,500,38,"#BFE3DA"),D.fillText("en l\xEDnea",216,242)},.001);Ue.pinta(),Ue.position.z=.5;let Fe=new ke(new Kt(6,12),new vn({color:"#17140d",toneMapped:!1,transparent:!0}));Fe.position.z=-.6,xe.add(Fe,Ue);let $e=D=>{let G=K(3.7,1.7,860,(v,T,L,R)=>{ut(v,600,50,"#1A1A1A");let B=me(v,R,T-90),ee=Math.max(...B.map(Te=>v.measureText(Te).width))+76,de=B.length*62+44,pe=D?T-ee-4:4;G.alto=de/T*3.7,qt(v,pe,4,ee,de,34),v.fillStyle=D?"#DCF5C8":is,v.fill(),v.fillStyle="#1A1A1A",B.forEach((Te,je)=>v.fillText(Te,pe+38,58+je*62))},.001);return xe.add(G),G},dt=[$e(!0),$e(!1),$e(!0),$e(!1)],rt=new Ot;[0,1,2].forEach(D=>{let G=new ke(new _i(.085,16,12),h.oro);G.position.x=D*.28,rt.add(G)}),xe.add(rt);let H=4.1,zt=2.5,yt=[[.14,.7],[.3,.3],[.52,.82],[.66,.24],[.86,.42]],Pt=new ws(yt.map(([D,G])=>new z((D-.5)*H,(.5-G)*zt,.16))),we=ie(H,zt,900,(D,G,v)=>{D.fillStyle="#F3EAD2",D.fillRect(0,0,G,v),D.strokeStyle="#fff",D.lineWidth=20,[[0,.2,1,.12],[0,.62,1,.5],[0,.95,1,.86],[.22,0,.16,1],[.46,0,.42,1],[.74,0,.78,1]].forEach(([de,pe,Te,je])=>{D.beginPath(),D.moveTo(de*G,pe*v),D.lineTo(Te*G,je*v),D.stroke()}),D.strokeStyle="#B48A28",D.lineWidth=13,D.lineCap="round",D.setLineDash([2,26]),D.beginPath(),Pt.getPoints(80).forEach((de,pe)=>D[pe?"lineTo":"moveTo"]((de.x/H+.5)*G,(.5-de.y/zt)*v)),D.stroke(),D.setLineDash([]);let[T,L]=[.14*G,.7*v],[R,B]=[.86*G,.42*v];D.fillStyle="#0A0A0A",qt(D,T-62,L-58,124,116,28),D.fill(),Gi(D,T,L,.22,kn),D.fillStyle="#1A1A1A",D.beginPath(),D.arc(R,B-72,58,0,7),D.fill(),D.beginPath(),D.moveTo(R-48,B-42),D.lineTo(R+48,B-42),D.lineTo(R,B+14),D.fill(),D.fillStyle=kn,D.beginPath(),D.arc(R,B-72,24,0,7),D.fill();let ee=F.destino===Ah?"Tu agencia":"Tu casa";ut(D,800,44,"#1A1A1A","center"),D.fillText("FYP CORP",T+26,L+98),D.fillText(ee,R-14,B+62)}),Ht=new ke(new _i(.13,24,16),h.oro);we.add(Ht);let et=aa.map((D,G)=>{let v=ie(3.7,.8,860,(T,L,R)=>{T.fillStyle=ni(T,L,R),T.fillRect(0,0,L,R),T.fillStyle="#1A1A1A",T.beginPath(),T.arc(92,R*.43,38,0,7),T.fill(),T.beginPath(),T.moveTo(60,R*.56),T.lineTo(124,R*.56),T.lineTo(92,R*.84),T.fill(),T.fillStyle=kn,T.beginPath(),T.arc(92,R*.43,15,0,7),T.fill(),ut(T,800,60,"#1A1A1A"),T.fillText(D.n,166,R/2+3),ut(T,700,38,"#3b2d08","right"),T.fillText(D.d,L-40,R/2+4)});return v.pinta(),v}),nt=1.94,I=2.05,b=(D,G,v)=>{D.fillStyle="#1A1A1A",D.beginPath(),D.moveTo(G-100,v-30),D.lineTo(G,v-92),D.lineTo(G+100,v-30),D.fill(),[-72,-24,24,72].forEach(T=>D.fillRect(G+T-11,v-16,22,78)),D.fillRect(G-100,v+72,200,20)},J=(D,G,v)=>{D.fillStyle="#1A1A1A",qt(D,G-118,v-66,236,132,20),D.fill(),D.strokeStyle=kn,D.lineWidth=7,qt(D,G-100,v-48,200,96,10),D.stroke(),D.beginPath(),D.arc(G,v,28,0,7),D.stroke()},_e=["#D9B8E6","#A9E3EC","#F0D58A","#BFE0A8"],ae=Ol.map((D,G)=>ie(nt,I,560,(T,L,R,B)=>{ge(T,L,R,B?"#cfc8b6":_e[G],24,L-24,24,R*.66);let ee=a[G];B?(ut(T,800,54,"#4a4231","center"),T.fillText("Solo en",L/2,R*.3),T.fillText("El Tambo",L/2,R*.41)):ee?(T.save(),qt(T,L/2-98,R*.35-98,196,196,44),T.clip(),T.drawImage(ee,L/2-98,R*.35-98,196,196),T.restore()):(G===2?b:J)(T,L/2,R*.35),ut(T,800,62,"#1A1A1A","center"),T.fillText(D.n,L/2,R*.765,L-40),ut(T,600,38,"#5a4a22","center"),T.fillText(B?"No disponible":D.d,L/2,R*.89,L-40),B&&(T.fillStyle="rgba(10,10,10,.42)",T.fillRect(0,0,L,R))})),Ie=[0,1,2].map(D=>{let G=K(4,.74,960,(v,T,L,R)=>{qt(v,3,3,T-6,L-6,L/2-3),v.fillStyle=ni(v,T,L),v.fill(),D===2?Je(v,92,L/2,48,"#1A1A1A",kn):(v.fillStyle="#1A1A1A",v.beginPath(),v.arc(92,L/2,48,0,7),v.fill(),ut(v,800,58,kn,"center"),v.fillText(D+1,92,L/2+3)),ut(v,800,58,"#1A1A1A"),v.fillText(R,170,L/2+3,T-215)},.37);return u.add(G),G.visible=!1,G}),Le=()=>[["Sabor",bn[F.sabor].n],["Cantidad",ra[F.cantidad].n],["Destino",aa[F.destino].n],["Pago",Ol[F.pago].n]],oe=D=>(G,v,T)=>{G.fillStyle=is,G.fillRect(0,0,v,T),Gi(G,130,128,.27,"#9C7A23"),ut(G,800,66,"#1A1A1A"),G.fillText("FYP CORP",214,106),ut(G,600,40,"#6d5a26"),G.fillText(D,214,166,v-260),Le().forEach(([L,R],B)=>{let ee=292+B*128;G.strokeStyle="rgba(156,122,35,.45)",G.lineWidth=3,G.setLineDash([12,10]),G.beginPath(),G.moveTo(56,ee-62),G.lineTo(v-56,ee-62),G.stroke(),G.setLineDash([]),ut(G,600,42,"#6d5a26"),G.fillText(L,60,ee),ut(G,800,50,"#1A1A1A","right"),G.fillText(R,v-60,ee,v-330)})},Q=x(),be=K(3.3,3.3,800,oe("Boleta o factura electr\xF3nica"),.02),Ge=Ti([[h.oro,ft(4,.5,.7,0,0,.1,.16)],[h.oscuro,ft(3.5,.08,.5,0,.24,.12,.03)]]),O=be.geometry.attributes.position.array.slice();Q.add(be,Ge);let te=ie(3.7,3.4,850,oe("As\xED queda tu pedido")),he=ye(0,2.1),Me=g();u.add(he,Me),he.renderOrder=6,he.material.depthTest=!1;let De=f("#C2925A",.05,.75),Ee=x(),Ke=fe(),ue=2.5,at=1.5,Ve=1.7;Ee.add(Ti([[De,ft(ue,at,.06,0,at/2,Ve/2,.02)],[De,ft(ue,at,.06,0,at/2,-Ve/2,.02)],[De,ft(.06,at,Ve,-ue/2,at/2,0,.02)],[De,ft(.06,at,Ve,ue/2,at/2,0,.02)],[De,ft(ue,.06,Ve,0,.03,0,.02)]]),Ke);let ze=[1,-1].map(D=>{let G=new Ot;return G.position.set(0,at,D*Ve/2),G.add(new ke(ft(ue,.05,Ve/2,0,0,-D*Ve/4,.02),De)),Ee.add(G),G}),xt=new ke(ft(ue+.03,.03,.26,0,at+.04,0,.01),h.oro);Ee.add(xt);let Wt=K(1.5,1,480,(D,G,v)=>{D.fillStyle="#0d0a05",D.fillRect(0,0,G,v),Gi(D,G/2,118,.36,kn),ut(D,800,66,kn,"center"),D.fillText("FYP CORP",G/2,262)},.08);Wt.pinta(),Wt.position.set(0,at/2,Ve/2+.045),Ee.add(Wt);let{viaje:nn,rotularCamion:Re,avanzarViaje:ot}=bh(c,i),it=x();it.add(Ti([[h.oscuro,ft(4.1,3.6,.4,0,1.8,-.3,.05)],[h.oro,ft(4.4,.14,.8,0,3.66,-.2,.04)],[h.oro,ft(1.62,2.52,.12,-.85,1.26,-.06,.04)],[h.oro,ft(1.5,1.34,.1,1,1.75,-.07,.04)],[h.oro,ft(4.8,.12,2.2,0,-.06,.5,.03)]]));let Ft=new ke(new Kt(1.34,1.18),new vn({color:"#FFDf9a",toneMapped:!1}));Ft.position.set(1,1.75,0),it.add(Ft,new ke(ft(.05,1.18,.04,1,1.75,.02,.01),h.oro),new ke(ft(1.34,.05,.04,1,1.75,.02,.01),h.oro));let Xt=new ke(new Kt(1.42,2.34),Ft.material);Xt.position.set(-.85,1.2,.01);let lt=Ti([[h.crema,ft(1.42,2.34,.08,.71,1.17,.04,.03)],[h.oro,ft(.09,.34,.12,1.24,1.17,.1,.03)]]);lt.position.set(-1.56,.03,.02),it.add(Xt,lt);let We=K(2.7,.6,760,(D,G,v,T)=>{D.fillStyle="#0d0a05",D.fillRect(0,0,G,v),ut(D,800,84,ni(D,G,v),"center"),D.fillText(T,G/2,v/2+4,G-50)},.08);We.position.set(0,3.1,.02),it.add(We);let vt=g();vt.scale.set(7,6,1),vt.position.set(0,1.8,-.9),vt.material.opacity=.45,it.add(vt);function sn(D){let{sabor:G,cantidad:v,destino:T}=F;T!==lp&&F.pago===xo&&(F.pago=0);let L=F.pago,R=L===xo,B=T===Ah;D!=="destino"&&D!=="pago"&&Qe.forEach(ee=>ee.pinta()),ae.forEach((ee,de)=>ee.pinta(de===xo&&T!==lp)),j.children[xo].disabled=T!==lp,X.viste(),Ke.viste(),Ce.pinta(),Re(G),be.pinta(),te.pinta(),he.material.map=V[G],Me.material.color.set(bn[G].c),dt[0].pinta(`Hola FYP CORP, quiero ${ra[v].chat} de ${bn[G].n}`),dt[1].pinta("\xA1Hola! \xBFA d\xF3nde lo enviamos?"),dt[2].pinta(aa[T].chat),dt[3].pinta(aa[T].r),(R?["Recibes tu pedido","Pagas en tu puerta","Efectivo, Yape o Plin"]:["Pagas","Env\xEDas la captura","Confirmamos tu pedido"]).forEach((ee,de)=>Ie[de].pinta(ee)),we.pinta(),We.pinta(B?"TU AGENCIA":"TU CASA"),d('[data-l="f1"]').textContent=R?"Pagas al recibir":"Pago seguro",d('[data-l="i2"]').textContent=B?"hacia tu agencia":"hasta tu puerta",d('[data-l="j1"]').textContent=B?"Listo para recoger":"\xA1Pedido entregado!"}let rn=(D,G,v,T=.6,L="back.out(1.5)")=>C.to(D,{[G]:1,duration:T,ease:L},v);_({fondo:1},.1,1.2),_({a:1},.1,1.5,"expo.out"),S("a1",.4,5.75),S("a2",1,5.8),_({nums:1},3.1,1.5,"none"),_({as:1},5.6,.55,"power3.in"),P(6.1,.7),_({b:1},6.05,1.2,"expo.out"),S("b0",6.2,9.4),S("b1",6.35,9.45),_({bs:1},9.1,.8,"power3.inOut"),P(9.95,.6),_({c:1},9.9,1.2,"expo.out"),S("c0",10.05,14.7),S("c1",10.2,14.75),_({cs:1},14.5,.8,"power3.inOut"),_({d:1},15,.9,"expo.out"),_({cae:1},15.5,.75,"bounce.out"),S("d1",15.3,17.4),_({ds:1},17.2,.55,"power3.in"),P(17.78,.5),_({chat:1},17.75,.7,"expo.out"),rn(l.m,0,18.3,.45),rn(l.m,1,19.9,.45),_({op:1},20.15,.8,"expo.out"),_({op:2},21.55,.35,"power3.in"),rn(l.m,2,21.8,.45),rn(l.m,3,23.15,.45),_({mapa:1},23.5,.7,"back.out(1.3)"),_({chs:1},25.6,.45,"power3.in"),P(26,.5),_({e:1},25.95,1.1,"expo.out"),S("e0",26.05,28.85),S("e1",26.2,28.9),_({es:1},28.65,.8,"power3.inOut"),S("f1",29.3,33.1),[29.8,30.9,32].forEach((D,G)=>rn(l.pil,G,D)),_({fs:1},33.05,.45,"power3.in"),_({g:1},33.4,.9,"expo.out"),S("g1",33.6,37.2),S("g2",35.1,37.15),_({papel:1},34.1,1.7,"steps(14)"),_({gs:1},37.05,.45,"power3.in"),P(37.52,.5),_({h:1},37.5,.8,"expo.out"),S("h0",37.6,39.7),S("h1",37.75,39.75),_({mete:1},37.95,.7,"power2.in"),_({tapa:1},38.7,.55,"power2.inOut"),_({hs:1},39.6,.45,"power3.in"),_({i:1},39.95,1,"expo.out"),_({km:1},39.95,2.5,"none"),S("i1",40,42),S("i2",40.6,42.05),_({is:1},41.95,.45,"power3.in"),P(42.35,.7),_({j:1},42.3,.9,"expo.out"),_({llega:1},42.55,.7,"bounce.out"),_({abre:1},43,.9,"power2.inOut"),S("j1",42.6,45),_({js:1},44.85,.5,"power3.in"),_({k:1},45.2,1.1,"expo.out"),S("k1",45.4),S("k2",46.9),C.to({},{duration:.01},Vg);let Wn=new z,Nn=D=>D.getWorldPosition(new z),Un=!1;function ms(D){let{X:G,vivo:v,mx:T}=E,L=c.encima(),R=G/2.3;N.visible=l.a>.001&&l.as<.999,N.visible&&(N.position.set(0,y(.45),0),N.scale.setScalar(R*ii(.6,1,l.a)*(1+l.as*1.2)),Be.forEach((Z,Ae)=>{let ve=v*.55+(1-l.a)*5+Ae*Math.PI/2,Ze=Math.cos(ve);Z.position.set(Math.sin(ve)*1.25,Math.sin(v*1.3+Ae)*.06,Ze*1.3),Z.children[1].material.color.setScalar(.55+.45*Gg(Ze,-1,.6)),Z.children[1].renderOrder=3+Math.round(Ze*2),Z.rotation.z=Math.sin(v+Ae)*.04})),Xe.forEach((Z,Ae)=>{let ve=A(l.nums*2.2-Ae*.6);Z.visible=ve>.001&&l.as<.999,Z.visible&&(Z.scale.setScalar(R*ii(.3,1,ve)),Z.position.set((Ae-1)*1.42*R,y(.76)-(1-ve)*2+Math.sin(v*1.6+Ae)*.03-l.as*5,0),Z.rotation.y=(1-ve)*2.4+Math.sin(v+Ae)*.08,Z.material.opacity=_o(ve*2,0,1))}),Pe.forEach((Z,Ae)=>{let ve=A(l.b*1.5-Ae*.14),Ze=l.bs,Mt=D>sa.sabor.t&&F.sabor===Ae,gt=(Ae%2?.53:-.53)*G,bt=y(Ae<2?.5:.82);Z.g.visible=l.b>.001&&Ze<.999,Z.g.visible&&(Z.enc=ii(Z.enc,L==="s"+Ae?1:0,.18),Z.g.scale.setScalar(R*(Mt?1+Ze*.35:1)),Z.g.position.set(Mt?ii(gt,0,Ze):gt*(1+Ze*2),Mt?ii(bt,y(.62),Ze):bt-(1-ve)*7-Ze*2,Mt?Ze*2.5:Z.enc*.4),Z.m.position.y=1.1+Math.sin(v*2+Ae*1.2)*.05+Z.enc*.12,Z.m.rotation.set(0,Mt?Ze*Math.PI*2:(1-ve)*2,Math.sin(v*1.5+Ae)*.025),Z.l.material.opacity=ve*(.32+Z.enc*.35+Math.max(0,Math.sin(v*2.4-Ae*.9))*.2),Z.n.material.opacity=_o(ve*2-1,0,1)*(1-Ze),q.hidden||w(q.children[Ae],Wn.set(gt,bt+.75*R,0),2*R,2.75*R))});let B=(Z,Ae,ve,Ze,Mt,gt,bt,fn,qe,jt,It,wi,cn=1)=>{let Vi=A(bt*1.5-Ae*.14);if(Z.visible=bt>.001&&gt<.999,!Z.visible)return;Z.enc=ii(Z.enc,L===ve+Ae?1:0,.18);let si=Math.max(0,Math.sin(v*2.2-Ae*.9))*.025;fn?(Z.position.set(ii(Ze,0,gt),ii(Mt,y(.5),gt),gt*2+Math.sin(gt*Math.PI)),Z.rotation.set(0,qe*gt*Math.PI*2,0),Z.scale.setScalar(R*cn*(1+gt*.2))):(Z.position.set(Ze+(1-Vi)*(Ae%2?6:-6)+gt*(Ae%2?7:-7),Mt+Math.sin(v*1.2+Ae*1.6)*.025,Z.enc*.5-gt),Z.rotation.set(0,(1-Vi)*1.6+Math.sin(v*.8+Ae*2)*.05+T*.1,0),Z.scale.setScalar(R*cn*(1+si+Z.enc*.04))),wi.hidden||w(wi.children[Ae],Wn.set(Ze,Mt,0),jt*R,It*R)};if(Qe.forEach((Z,Ae)=>B(Z,Ae,"c",0,y(.36+Ae*.205),l.cs,l.c,D>sa.cantidad.t&&F.cantidad===Ae,1,Ye,Ct,$)),se.visible=l.d>.001&&l.ds<.999,se.visible){se.position.set((1-l.d)*-7+l.ds*8,y(.76),0),se.scale.setScalar(R),se.rotation.y=.28+Math.sin(v*.9)*.05+T*.2;let Z=F.cantidad;X.visible=l.cae>.001,X.position.set(.2,1.35+(1-l.cae)*4.5,0),X.scale.setScalar(Z===1?1.15:1.25)}if(Ce.visible=l.cae>.5&&l.ds<.999,Ce.visible){let Z=A((l.cae-.5)*2);Ce.scale.setScalar(R*ii(.5,1,Z)),Ce.position.set(l.ds*8,y(.31),1),Ce.material.opacity=Z}xe.visible=l.chat>.001&&l.chs<.999;let ee=0;if(xe.visible){let Z=1-l.chat,Ae=l.chs*9;xe.position.set(0,-Ae,0),Ue.scale.setScalar(R),Ue.position.set(0,E.U-.75*R+Z*2,.5),Fe.material.opacity=l.chat*.85;let ve=E.U-1.75*R;dt.forEach((Mt,gt)=>{let bt=l.m[gt],fn=(Mt.alto+.2)*R;Mt.visible=bt>.001,Mt.scale.setScalar(R*ii(.7,1,bt)),Mt.position.set((gt%2?-1:1)*(G-1.98*R)+(gt%2?-1:1)*(1-bt)*1.2,ve-.85*R,.2+gt*.01),Mt.material.opacity=_o(bt*1.6,0,1),ve-=fn}),ee=ve;let Ze=D>19&&D<19.9||D>22.6&&D<23.15;if(rt.visible=Ze,Ze){let Mt=E.U-1.75*R-dt.slice(0,D<20?1:3).reduce((gt,bt)=>gt+(bt.alto+.2)*R,0);rt.position.set(-G+.5*R,Mt-.3,.3),rt.children.forEach((gt,bt)=>{gt.position.y=Math.max(0,Math.sin(v*9-bt*.9))*.14})}}if(we.visible=l.mapa>.001&&l.chs<.999,we.visible){let Z=l.mapa,Ae=y(.875),ve=ee-.1-Ae,Ze=Math.min(R,ve/zt);we.scale.setScalar(Ze*ii(.6,1,Z)),we.position.set(0,Math.max(y(.7),Ae+zt*Ze/2)-(1-Z)*4-l.chs*9,.4),we.rotation.set(0,(1-Z)*.9+T*.15,0),Ht.position.copy(Pt.getPoint(Gg(D,23.9,25.5)))}let de=_o(l.op,0,1),pe=_o(l.op-1,0,1);if(et.forEach((Z,Ae)=>{B(Z,Ae,"d",0,y(.53+Ae*.125),pe,de,!1,0,3.7,.8,W)}),ae.forEach((Z,Ae)=>{let ve=D>sa.pago.t&&F.pago===Ae,Ze=(Ae%2?.5:-.5)*2.16*R,Mt=y(Ae<2?.41:.71);B(Z,Ae,"p",Ze,Mt,l.es,l.e,ve,1,nt,I,j),ve&&l.fs<.999&&(Z.visible=!0,Z.position.set(ii(Ze,0,l.es)+l.fs*8,ii(Mt,y(.39),l.es),Math.sin(l.es*Math.PI)*3),Z.rotation.y=l.es*Math.PI*2+(l.es>.99?Math.sin(v*1.2)*.12:0),Z.scale.setScalar(R*ii(1,1.12,l.es)))}),Ie.forEach((Z,Ae)=>{let ve=l.pil[Ae];Z.visible=ve>.001&&l.fs<.999,Z.visible&&(Z.scale.setScalar(R*ii(.4,1,ve)),Z.position.set(-l.fs*8,y(.605+Ae*.1)-(1-ve)*1.4,1),Z.material.opacity=_o(ve*1.5,0,1))}),Q.visible=l.g>.001&&l.gs<.999,Q.visible){let Z=Math.max(l.papel,.001),Ae=be.geometry.attributes.position;for(let ve=0;ve<Ae.count;ve++)Ae.setXYZ(ve,O[ve*3],(O[ve*3+1]+1.65)*Z,0);Ae.needsUpdate=!0,be.tex.repeat.y=Z,be.tex.offset.y=1-Z,be.position.set(0,.22,.12),be.visible=l.papel>.01,Q.position.set(l.gs*-8,y(.8)-(1-l.g)*5+(l.papel>0&&l.papel<1?Math.sin(v*60)*.012:0),0),Q.scale.setScalar(R*1.12),Q.rotation.set(-.04,Math.sin(v*.8)*.06+T*.15,0)}let Te=l.h>.001&&l.hs<.999,je=l.j>.001&&l.js<.999;if(Ee.visible=Te||je&&l.llega>.001,Ee.visible){let Z=Te?l.tapa:1;ze.forEach((Ae,ve)=>{Ae.rotation.x=(ve?1:-1)*-(1-Z)*2.1}),xt.visible=Z>.98,Ke.visible=Te&&Z<.9,Ke.position.set(0,.15+(1-l.mete)*3.4,0),Ke.scale.setScalar(F.cantidad===1?.95:.85),Te?(Ee.scale.setScalar(R*1.25),Ee.position.set(l.hs*8,y(.78)-(1-l.h)*5,0),Ee.rotation.set(.32,-.35+Math.sin(v*.9)*.06+T*.2+Z*.2,0)):(Ee.scale.setScalar(R*.62),Ee.position.set((.95+l.js*-9)*R,y(.8)+(1-l.llega)*4,1.6),Ee.rotation.set(.12,-.3,0))}if(nn.visible=l.i>.001&&l.is<.999,nn.visible&&(nn.scale.setScalar(R*.94),nn.position.set(0,y(.72),0),nn.rotation.set(.13,-.3+T*.12,0),ot(v,l.km*17,l.i,l.is,0,1)),it.visible=je,je&&(lt.rotation.y=-l.abre*1.25,it.scale.setScalar(R*.98*ii(1.4,1,l.j)),it.position.set(-l.js*9,y(.8),0),it.rotation.set(.05,.22+(1-l.j)*.5+Math.sin(v*.7)*.03+T*.15,0)),D>42.95&&D<44&&!Un?(Un=!0,k(.6,y(.68),2.2,bn[F.sabor].p,26,1.1)):(D<42||D>45)&&(Un=!1),te.visible=he.visible=Me.visible=l.k>.001,te.visible){let Z=l.k;te.scale.setScalar(R*.98),te.position.set(0,y(.5)-(1-Z)*8,0),te.rotation.set(0,(1-Z)*-1.4+Math.sin(v*.8)*.05+T*.2,0),he.scale.setScalar(R*.62),he.position.set(1.42*R,y(.5)+1.4*R-(1-Z)*8+Math.sin(v*1.7)*.05,1),he.rotation.z=-.14+Math.sin(v*1.3)*.04,Me.position.set(0,y(.485),-1),Me.scale.set(7,7,1),Me.material.opacity=Z*.5}}let di=[[.5,0],[3,1],[6.3,2],[7.25,3],[9.1,4],[10.2,5],[15.6,6],[18.1,7],[21.75,()=>F.destino===Ah?10:8],[23.1,()=>F.destino===Ah?11:9],[26.1,12],[26.95,13],[28.85,()=>F.pago===xo?16:14],[30.2,()=>F.pago===xo?17:15],[33.75,18],[35.1,19],[37.65,20],[38.55,21],[42.6,22],[45.4,23]].sort((D,G)=>D[0]-G[0]),fi=D=>{let G=di.findLastIndex(([B])=>D>=B);if(G<0)return"";let v=di[G][1],T=typeof v=="function"?v():v,L=Wg[T][1],R=D-di[G][0];return R>L+.25?"":yb[T].findLast(([B])=>R>=B*L)[1]},Ai=(D,G)=>v=>{let{x:T,y:L}=Nn(D[v]);return{x:T,y:L,colores:G||[ia,kn,is]}},ce=await Eh(s,e,c,{duracion:Vg,voz:"comprar-voz",frases:Wg,guion:di,eleccion:F,vestir:sn,dibujar:ms,subtitulo:fi,preguntas:{sabor:{...sa.sabor,g:q,auto:D=>(D>>2)%4,brota:D=>{let{x:G,y:v}=Nn(Pe[D].g);return{x:G,y:v+1,colores:bn[D].p}}},cantidad:{...sa.cantidad,g:$,auto:D=>((D>>2)+1)%3,brota:Ai(Qe)},destino:{...sa.destino,g:W,auto:D=>(D>>2)%3,brota:Ai(et)},pago:{...sa.pago,g:j,auto:D=>(D>>2)%3,brota:Ai(ae)}}});return ce}return Qg(Mb);})();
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
