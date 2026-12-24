var FypCine=(()=>{var Sh=Object.defineProperty;var Ng=Object.getOwnPropertyDescriptor;var Ug=Object.getOwnPropertyNames;var Fg=Object.prototype.hasOwnProperty;var Og=(s,e)=>{for(var t in e)Sh(s,t,{get:e[t],enumerable:!0})},Bg=(s,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Ug(e))!Fg.call(s,i)&&i!==t&&Sh(s,i,{get:()=>e[i],enumerable:!(n=Ng(e,i))||n.enumerable});return s};var zg=s=>Bg(Sh({},"__esModule",{value:!0}),s);var nb={};Og(nb,{CANTIDADES:()=>na,DESTINOS:()=>ia,DURACION:()=>lo,PAGOS:()=>Dl,PASOS_COMPRA:()=>Lg,SABORES:()=>En,montar:()=>Eg,montarCompra:()=>Dg,montarRed:()=>Rg});var qp=0,od=1,Yp=2;var nl=1,Zp=2,Ga=3,pr=0,li=1,mi=2,Or=0,Va=1,Yi=2,ld=3,cd=4,$p=5;var Br=100,Jp=101,Kp=102,Qp=103,jp=104,em=200,tm=201,nm=202,im=203,ud=204,hd=205,sm=206,rm=207,am=208,om=209,lm=210,cm=211,um=212,hm=213,dm=214,_c=0,xc=1,vc=2,ba=3,yc=4,Mc=5,Sc=6,bc=7,dd=0,fm=1,pm=2,As=0,fd=1,pd=2,md=3,zr=4,gd=5,_d=6,xd=7;var vd=300,Zs=301,mr=302,il=303,sl=304,Ec=1e3,ms=1001,Tc=1002,vn=1003,eu=1004;var yd=1005;var ai=1006,mm=1007;var kr=1008;var gi=1009,Md=1010,Sd=1011,Wa=1012,tu=1013,ls=1014,ci=1015,cs=1016,nu=1017,iu=1018,Hr=1020,bd=35902,Ed=35899,Td=1021,Ad=1022,us=1023,_s=1026,ws=1027,su=1028,ru=1029,gr=1030,au=1031;var ou=1033,rl=33776,al=33777,ol=33778,ll=33779,lu=35840,cu=35841,uu=35842,hu=35843,du=36196,fu=37492,pu=37496,mu=37488,gu=37489,cl=37490,_u=37491,xu=37808,vu=37809,yu=37810,Mu=37811,Su=37812,bu=37813,Eu=37814,Tu=37815,Au=37816,wu=37817,Ru=37818,Cu=37819,Pu=37820,Iu=37821,Lu=36492,Du=36494,Nu=36495,Uu=36283,Fu=36284,ul=36285,Ou=36286;var Io=2300,Ac=2301,mc=2302,Jh=2303,Kh=2400,Qh=2401,jh=2402;var gm=3200;var Bu=0,_m=1,$s="",un="srgb",Lo="srgb-linear",Do="linear",Yt="srgb";var gc=7680;var xm=519,vm=512,ym=513,Mm=514,wd=515,Sm=516,bm=517,Rd=518,Cd=519,Pd=35044;var Id="300 es",Vi=2e3,Ea=2001;function kg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var Hg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Hg.Float16Array=Float16Array);function Gg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function No(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Em(){let s=No("canvas");return s.style.display="block",s}var ip={},Ta=null;function Uo(...s){let e="THREE."+s.shift();Ta?Ta("log",e,...s):console.log(e,...s)}function Tm(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function gt(...s){s=Tm(s);let e="THREE."+s.shift();if(Ta)Ta("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function _t(...s){s=Tm(s);let e="THREE."+s.shift();if(Ta)Ta("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function gs(...s){let e=s.join(" ");e in ip||(ip[e]=!0,gt(...s))}function Am(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var wm={[_c]:_c,[vc]:Sc,[yc]:yc,[ba]:Mc,[xc]:xc,[Sc]:vc,[bc]:bc,[Mc]:ba},xs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},$n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sp=1234567,wo=Math.PI/180,Aa=180/Math.PI;function Js(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($n[s&255]+$n[s>>8&255]+$n[s>>16&255]+$n[s>>24&255]+"-"+$n[e&255]+$n[e>>8&255]+"-"+$n[e>>16&15|64]+$n[e>>24&255]+"-"+$n[t&63|128]+$n[t>>8&255]+"-"+$n[t>>16&255]+$n[t>>24&255]+$n[n&255]+$n[n>>8&255]+$n[n>>16&255]+$n[n>>24&255]).toLowerCase()}function wt(s,e,t){return Math.max(e,Math.min(t,s))}function Ld(s,e){return(s%e+e)%e}function Vg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Wg(s,e,t){return s!==e?(t-s)/(e-s):0}function Ro(s,e,t){return(1-t)*s+t*e}function Xg(s,e,t,n){return Ro(s,e,1-Math.exp(-t*n))}function qg(s,e=1){return e-Math.abs(Ld(s,e*2)-e)}function Yg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Zg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function $g(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Jg(s,e){return s+Math.random()*(e-s)}function Kg(s){return s*(.5-Math.random())}function Qg(s){s!==void 0&&(sp=s);let e=sp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jg(s){return s*wo}function e1(s){return s*Aa}function t1(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function n1(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function hl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function i1(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":s.set(o*u,l*d,l*h,o*c);break;case"YZY":s.set(l*h,o*u,l*d,o*c);break;case"ZXZ":s.set(l*d,l*h,o*u,o*c);break;case"XZX":s.set(o*u,l*m,l*f,o*c);break;case"YXY":s.set(l*f,o*u,l*m,o*c);break;case"ZYZ":s.set(l*m,l*f,o*u,o*c);break;default:gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function zu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dd(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=zu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Nd(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=zu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var hs={DEG2RAD:wo,RAD2DEG:Aa,generateUUID:Js,clamp:wt,euclideanModulo:Ld,mapLinear:Vg,inverseLerp:Wg,lerp:Ro,damp:Xg,pingpong:qg,smoothstep:Yg,smootherstep:Zg,randInt:$g,randFloat:Jg,randFloatSpread:Kg,seededRandom:Qg,degToRad:jg,radToDeg:e1,isPowerOfTwo:t1,ceilPowerOfTwo:n1,floorPowerOfTwo:hl,setQuaternionFromProperEuler:i1,normalize:Nd,denormalize:Dd},kd=class kd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};kd.prototype.isVector2=!0;var be=kd,vs=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(d!==x||l!==h||c!==f||u!==m){let p=l*h+c*f+u*m+d*x;p<0&&(h=-h,f=-f,m=-m,x=-x,p=-p);let _=1-o;if(p<.9995){let M=Math.acos(p),E=Math.sin(M);_=Math.sin(_*M)/E,o=Math.sin(o*M)/E,l=l*_+h*o,c=c*_+f*o,u=u*_+m*o,d=d*_+x*o}else{l=l*_+h*o,c=c*_+f*o,u=u*_+m*o,d=d*_+x*o;let M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[a],h=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+u*d+l*f-c*h,e[t+1]=l*m+u*h+c*d-o*f,e[t+2]=c*m+u*f+o*h-l*d,e[t+3]=u*m-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),d=o(r/2),h=l(n/2),f=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"YZX":this._x=h*u*d+c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d-h*f*m;break;case"XZY":this._x=h*u*d-c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d+h*f*m;break;default:gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hd=class Hd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=i+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bh.copy(this).projectOnVector(e),this.sub(bh)}reflect(e){return this.sub(bh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hd.prototype.isVector3=!0;var B=Hd,bh=new B,rp=new vs,Gd=class Gd{constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],m=n[8],x=i[0],p=i[3],_=i[6],M=i[1],E=i[4],y=i[7],T=i[2],A=i[5],g=i[8];return r[0]=a*x+o*M+l*T,r[3]=a*p+o*E+l*A,r[6]=a*_+o*y+l*g,r[1]=c*x+u*M+d*T,r[4]=c*p+u*E+d*A,r[7]=c*_+u*y+d*g,r[2]=h*x+f*M+m*T,r[5]=h*p+f*E+m*A,r[8]=h*_+f*y+m*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,m=t*d+n*h+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(i*c-u*n)*x,e[2]=(o*n-i*a)*x,e[3]=h*x,e[4]=(u*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return gs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eh.makeScale(e,t)),this}rotate(e){return gs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eh.makeRotation(-e)),this}translate(e,t){return gs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Gd.prototype.isMatrix3=!0;var yt=Gd,Eh=new yt,ap=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),op=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function s1(){let s={enabled:!0,workingColorSpace:Lo,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Yt&&(i.r=Ws(i.r),i.g=Ws(i.g),i.b=Ws(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Yt&&(i.r=Sa(i.r),i.g=Sa(i.g),i.b=Sa(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$s?Do:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Lo]:{primaries:e,whitePoint:n,transfer:Do,toXYZ:ap,fromXYZ:op,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:n,transfer:Yt,toXYZ:ap,fromXYZ:op,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),s}var Ft=s1();function Ws(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Sa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var sa,wc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{sa===void 0&&(sa=No("canvas")),sa.width=e.width,sa.height=e.height;let i=sa.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=sa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=No("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ws(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ws(t[n]/255)*255):t[n]=Ws(t[n]);return{data:t,width:e.width,height:e.height}}else return gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},r1=0,wa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=Js(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Th(i[a].image)):r.push(Th(i[a]))}else r=Th(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Th(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?wc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(gt("Texture: Unable to serialize Texture."),{})}var a1=0,Ah=new B,Fn=class s extends xs{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ms,i=ms,r=ai,a=kr,o=us,l=gi,c=s.DEFAULT_ANISOTROPY,u=$s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=Js(),this.name="",this.source=new wa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){gt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){gt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ec:e.x=e.x-Math.floor(e.x);break;case ms:e.x=e.x<0?0:1;break;case Tc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ec:e.y=e.y-Math.floor(e.y);break;case ms:e.y=e.y<0?0:1;break;case Tc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=vd;Fn.DEFAULT_ANISOTROPY=1;var Vd=class Vd{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=wt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],m=l[9],x=l[2],p=l[6],_=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,y=(f+1)/2,T=(_+1)/2,A=(u+h)/4,g=(d+x)/4,S=(m+p)/4;return E>y&&E>T?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=A/n,r=g/n):y>T?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=A/i,r=S/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=g/r,i=S/r),this.set(n,i,r,t),this}let M=Math.sqrt((p-m)*(p-m)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(d-x)/M,this.z=(h-u)/M,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vd.prototype.isVector4=!0;var Jt=Vd,Rc=class extends xs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Fn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new wa(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ri=class extends Rc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fo=class extends Fn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cc=class extends Fn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var jc=class jc{constructor(e,t,n,i,r,a,o,l,c,u,d,h,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,u,d,h,f,m,x,p)}set(e,t,n,i,r,a,o,l,c,u,d,h,f,m,x,p){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=u,_[10]=d,_[14]=h,_[3]=f,_[7]=m,_[11]=x,_[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ra.setFromMatrixColumn(e,0).length(),r=1/ra.setFromMatrixColumn(e,1).length(),a=1/ra.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,m=o*u,x=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,m=c*u,x=c*d;t[0]=h+x*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-m,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,m=c*u,x=c*d;t[0]=h-x*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,m=o*u,x=o*d;t[0]=l*u,t[4]=m*c-f,t[8]=h*c+x,t[1]=l*d,t[5]=x*c+h,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,m=o*l,x=o*c;t[0]=l*u,t[4]=x-h*d,t[8]=m*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+m,t[10]=h-x*d}else if(e.order==="XZY"){let h=a*l,f=a*c,m=o*l,x=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+x,t[5]=a*u,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(o1,e,l1)}lookAt(e,t,n){let i=this.elements;return Ai.subVectors(e,t),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),nr.crossVectors(n,Ai),nr.lengthSq()===0&&(Math.abs(n.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),nr.crossVectors(n,Ai)),nr.normalize(),Nl.crossVectors(Ai,nr),i[0]=nr.x,i[4]=Nl.x,i[8]=Ai.x,i[1]=nr.y,i[5]=Nl.y,i[9]=Ai.y,i[2]=nr.z,i[6]=Nl.z,i[10]=Ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],m=n[2],x=n[6],p=n[10],_=n[14],M=n[3],E=n[7],y=n[11],T=n[15],A=i[0],g=i[4],S=i[8],I=i[12],C=i[1],z=i[5],H=i[9],U=i[13],F=i[2],W=i[6],q=i[10],G=i[14],Q=i[3],Z=i[7],te=i[11],pe=i[15];return r[0]=a*A+o*C+l*F+c*Q,r[4]=a*g+o*z+l*W+c*Z,r[8]=a*S+o*H+l*q+c*te,r[12]=a*I+o*U+l*G+c*pe,r[1]=u*A+d*C+h*F+f*Q,r[5]=u*g+d*z+h*W+f*Z,r[9]=u*S+d*H+h*q+f*te,r[13]=u*I+d*U+h*G+f*pe,r[2]=m*A+x*C+p*F+_*Q,r[6]=m*g+x*z+p*W+_*Z,r[10]=m*S+x*H+p*q+_*te,r[14]=m*I+x*U+p*G+_*pe,r[3]=M*A+E*C+y*F+T*Q,r[7]=M*g+E*z+y*W+T*Z,r[11]=M*S+E*H+y*q+T*te,r[15]=M*I+E*U+y*G+T*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],m=e[3],x=e[7],p=e[11],_=e[15],M=l*f-c*h,E=o*f-c*d,y=o*h-l*d,T=a*f-c*u,A=a*h-l*u,g=a*d-o*u;return t*(x*M-p*E+_*y)-n*(m*M-p*T+_*A)+i*(m*E-x*T+_*g)-r*(m*y-x*A+p*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],m=e[12],x=e[13],p=e[14],_=e[15],M=t*o-n*a,E=t*l-i*a,y=t*c-r*a,T=n*l-i*o,A=n*c-r*o,g=i*c-r*l,S=u*x-d*m,I=u*p-h*m,C=u*_-f*m,z=d*p-h*x,H=d*_-f*x,U=h*_-f*p,F=M*U-E*H+y*z+T*C-A*I+g*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/F;return e[0]=(o*U-l*H+c*z)*W,e[1]=(i*H-n*U-r*z)*W,e[2]=(x*g-p*A+_*T)*W,e[3]=(h*A-d*g-f*T)*W,e[4]=(l*C-a*U-c*I)*W,e[5]=(t*U-i*C+r*I)*W,e[6]=(p*y-m*g-_*E)*W,e[7]=(u*g-h*y+f*E)*W,e[8]=(a*H-o*C+c*S)*W,e[9]=(n*C-t*H-r*S)*W,e[10]=(m*A-x*y+_*M)*W,e[11]=(d*y-u*A-f*M)*W,e[12]=(o*I-a*z-l*S)*W,e[13]=(t*z-n*I+i*S)*W,e[14]=(x*E-m*T-p*M)*W,e[15]=(u*T-d*E+h*M)*W,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,m=r*d,x=a*u,p=a*d,_=o*d,M=l*c,E=l*u,y=l*d,T=n.x,A=n.y,g=n.z;return i[0]=(1-(x+_))*T,i[1]=(f+y)*T,i[2]=(m-E)*T,i[3]=0,i[4]=(f-y)*A,i[5]=(1-(h+_))*A,i[6]=(p+M)*A,i[7]=0,i[8]=(m+E)*g,i[9]=(p-M)*g,i[10]=(1-(h+x))*g,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ra.set(i[0],i[1],i[2]).length(),o=ra.set(i[4],i[5],i[6]).length(),l=ra.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ns.copy(this);let c=1/a,u=1/o,d=1/l;return ns.elements[0]*=c,ns.elements[1]*=c,ns.elements[2]*=c,ns.elements[4]*=u,ns.elements[5]*=u,ns.elements[6]*=u,ns.elements[8]*=d,ns.elements[9]*=d,ns.elements[10]*=d,t.setFromRotationMatrix(ns),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=Vi,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Vi)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ea)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Vi,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-i),h=-(t+e)/(t-e),f=-(n+i)/(n-i),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Vi)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ea)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};jc.prototype.isMatrix4=!0;var kt=jc,ra=new B,ns=new kt,o1=new B(0,0,0),l1=new B(1,1,1),nr=new B,Nl=new B,Ai=new B,lp=new kt,cp=new vs,Xs=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-wt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cp.setFromEuler(this),this.setFromQuaternion(cp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xs.DEFAULT_ORDER="XYZ";var Oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},c1=0,up=new B,aa=new vs,zs=new kt,Ul=new B,go=new B,u1=new B,h1=new vs,hp=new B(1,0,0),dp=new B(0,1,0),fp=new B(0,0,1),pp={type:"added"},d1={type:"removed"},oa={type:"childadded",child:null},wh={type:"childremoved",child:null},Rh=!0,Ch=!0,Un=class s extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new B,t=new Xs,n=new vs,i=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new kt},normalMatrix:{value:new yt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=Rh,this.matrixWorldAutoUpdate=Ch,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.multiply(aa),this}rotateOnWorldAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.premultiply(aa),this}rotateX(e){return this.rotateOnAxis(hp,e)}rotateY(e){return this.rotateOnAxis(dp,e)}rotateZ(e){return this.rotateOnAxis(fp,e)}translateOnAxis(e,t){return up.copy(e).applyQuaternion(this.quaternion),this.position.add(up.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hp,e)}translateY(e){return this.translateOnAxis(dp,e)}translateZ(e){return this.translateOnAxis(fp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ul.copy(e):Ul.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zs.lookAt(go,Ul,this.up):zs.lookAt(Ul,go,this.up),this.quaternion.setFromRotationMatrix(zs),i&&(zs.extractRotation(i.matrixWorld),aa.setFromRotationMatrix(zs),this.quaternion.premultiply(aa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pp),oa.child=e,this.dispatchEvent(oa),oa.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(d1),wh.child=e,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zs.multiply(e.parent.matrixWorld)),e.applyMatrix4(zs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pp),oa.child=e,this.dispatchEvent(oa),oa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,e,u1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,h1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){gs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ch}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){gs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ch=e}};Un.DEFAULT_UP=new B(0,1,0);var Ot=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},f1={type:"move"},Ra=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),_=this._getHandJoint(c,x);p!==null&&(_.matrix.fromArray(p.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=p.radius),_.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&h>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(f1)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Ar={h:0,s:0,l:0};function Ph(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var St=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ft.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ft.workingColorSpace){if(e=Ld(e,1),t=wt(t,0,1),n=wt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ph(a,r,e+1/3),this.g=Ph(a,r,e),this.b=Ph(a,r,e-1/3)}return Ft.colorSpaceToWorking(this,i),this}setStyle(e,t=un){function n(r){r!==void 0&&parseFloat(r)<1&&gt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:gt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);gt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let n=Rm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):gt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}copyLinearToSRGB(e){return this.r=Sa(e.r),this.g=Sa(e.g),this.b=Sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return Ft.workingToColorSpace(Jn.copy(this),e),Math.round(wt(Jn.r*255,0,255))*65536+Math.round(wt(Jn.g*255,0,255))*256+Math.round(wt(Jn.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.workingToColorSpace(Jn.copy(this),t);let n=Jn.r,i=Jn.g,r=Jn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ft.workingColorSpace){return Ft.workingToColorSpace(Jn.copy(this),t),e.r=Jn.r,e.g=Jn.g,e.b=Jn.b,e}getStyle(e=un){Ft.workingToColorSpace(Jn.copy(this),e);let t=Jn.r,n=Jn.g,i=Jn.b;return e!==un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(is),this.setHSL(is.h+e,is.s+t,is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(is),e.getHSL(Ar),is.s===0&&(is.h=Ar.h),Ar.s===0&&(Ar.h=is.h);let n=Ro(is.h,Ar.h,t),i=Ro(is.s,Ar.s,t),r=Ro(is.l,Ar.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new St;St.NAMES=Rm;var ar=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xs,this.environmentIntensity=1,this.environmentRotation=new Xs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ss=new B,ks=new B,Ih=new B,Hs=new B,la=new B,ca=new B,mp=new B,Lh=new B,Dh=new B,Nh=new B,Uh=new Jt,Fh=new Jt,Oh=new Jt,Ca=class s{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ss.subVectors(e,t),i.cross(ss);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ss.subVectors(i,t),ks.subVectors(n,t),Ih.subVectors(e,t);let a=ss.dot(ss),o=ss.dot(ks),l=ss.dot(Ih),c=ks.dot(ks),u=ks.dot(Ih),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Hs)===null?!1:Hs.x>=0&&Hs.y>=0&&Hs.x+Hs.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Hs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hs.x),l.addScaledVector(a,Hs.y),l.addScaledVector(o,Hs.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Uh.setScalar(0),Fh.setScalar(0),Oh.setScalar(0),Uh.fromBufferAttribute(e,t),Fh.fromBufferAttribute(e,n),Oh.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Uh,r.x),a.addScaledVector(Fh,r.y),a.addScaledVector(Oh,r.z),a}static isFrontFacing(e,t,n,i){return ss.subVectors(n,t),ks.subVectors(e,t),ss.cross(ks).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ss.subVectors(this.c,this.b),ks.subVectors(this.a,this.b),ss.cross(ks).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;la.subVectors(i,n),ca.subVectors(r,n),Lh.subVectors(e,n);let l=la.dot(Lh),c=ca.dot(Lh);if(l<=0&&c<=0)return t.copy(n);Dh.subVectors(e,i);let u=la.dot(Dh),d=ca.dot(Dh);if(u>=0&&d<=u)return t.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(la,a);Nh.subVectors(e,r);let f=la.dot(Nh),m=ca.dot(Nh);if(m>=0&&f<=m)return t.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(ca,o);let p=u*m-f*d;if(p<=0&&d-u>=0&&f-m>=0)return mp.subVectors(r,i),o=(d-u)/(d-u+(f-m)),t.copy(i).addScaledVector(mp,o);let _=1/(p+x+h);return a=x*_,o=h*_,t.copy(n).addScaledVector(la,a).addScaledVector(ca,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ys=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,rs):rs.fromBufferAttribute(r,a),rs.applyMatrix4(e.matrixWorld),this.expandByPoint(rs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fl.copy(n.boundingBox)),Fl.applyMatrix4(e.matrixWorld),this.union(Fl)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,rs),rs.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_o),Ol.subVectors(this.max,_o),ua.subVectors(e.a,_o),ha.subVectors(e.b,_o),da.subVectors(e.c,_o),!Bh(p1,ua,ha,da,Ol)))return!1;ir.subVectors(ha,ua),sr.subVectors(da,ha),wr.subVectors(ua,da);let t=[0,-ir.z,ir.y,0,-sr.z,sr.y,0,-wr.z,wr.y,ir.z,0,-ir.x,sr.z,0,-sr.x,wr.z,0,-wr.x,-ir.y,ir.x,0,-sr.y,sr.x,0,-wr.y,wr.x,0];return Bh(t,ua,ha,da,Ol)?(Bl.crossVectors(ir,sr),t=[Bl.x,Bl.y,Bl.z],Bh(t,ua,ha,da,Ol)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gs=[new B,new B,new B,new B,new B,new B,new B,new B],rs=new B,Fl=new ys,ua=new B,ha=new B,da=new B,ir=new B,sr=new B,wr=new B,_o=new B,Ol=new B,Bl=new B,Rr=new B,p1=[1,0,0,0,1,0,0,0,1];function Bh(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Rr.fromArray(s,r);let o=i.x*Math.abs(Rr.x)+i.y*Math.abs(Rr.y)+i.z*Math.abs(Rr.z),l=e.dot(Rr),c=t.dot(Rr),u=n.dot(Rr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Nn=new B,zl=new be,m1=0,Gn=class extends xs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:m1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pd,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=e!==void 0?zu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zl.fromBufferAttribute(this,t),zl.applyMatrix3(e),this.setXY(t,zl.x,zl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix3(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nd(e,this.array)}};var Pa=class extends Gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ia=class extends Gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Rt=class extends Gn{constructor(e,t,n){super(new Float32Array(e),t,n)}},g1=new ys,xo=new B,zh=new B,Ms=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):g1.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xo.subVectors(e,this.center);let t=xo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(xo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xo.copy(e.center).add(zh)),this.expandByPoint(xo.copy(e.center).sub(zh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_1=0,Gi=new kt,kh=new Un,fa=new B,wi=new ys,vo=new ys,fs=new B,kl=new B,Hl=new B,Kt=class s extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kg(e)?Ia:Pa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new yt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gi.makeRotationFromQuaternion(e),this.applyMatrix4(Gi),this}rotateX(e){return Gi.makeRotationX(e),this.applyMatrix4(Gi),this}rotateY(e){return Gi.makeRotationY(e),this.applyMatrix4(Gi),this}rotateZ(e){return Gi.makeRotationZ(e),this.applyMatrix4(Gi),this}translate(e,t,n){return Gi.makeTranslation(e,t,n),this.applyMatrix4(Gi),this}scale(e,t,n){return Gi.makeScale(e,t,n),this.applyMatrix4(Gi),this}lookAt(e){return kh.lookAt(e),kh.updateMatrix(),this.applyMatrix4(kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fa).negate(),this.translate(fa.x,fa.y,fa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Rt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];wi.setFromBufferAttribute(r),this.morphTargetsRelative?(kl.addVectors(this.boundingBox.min,wi.min),Hl.addVectors(this.boundingBox.max,wi.max),this.boundingBox.expandByPoint(kl),this.boundingBox.expandByPoint(Hl)):(this.boundingBox.expandByPoint(wi.min),this.boundingBox.expandByPoint(wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(wi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];vo.setFromBufferAttribute(o),this.morphTargetsRelative?(kl.addVectors(wi.min,vo.min),Hl.addVectors(wi.max,vo.max),wi.expandByPoint(kl),wi.expandByPoint(Hl)):(wi.expandByPoint(vo.min),wi.expandByPoint(vo.max))}wi.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)fs.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(fs));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)fs.fromBufferAttribute(o,c),l&&(fa.fromBufferAttribute(e,c),fs.add(fa)),i=Math.max(i,n.distanceToSquared(fs))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new B,l[I]=new B;let u=new B,d=new B,h=new B,f=new be,m=new be,x=new be,p=new B,_=new B;function M(I,C,z){c[I]=c[C]=c[z]=1,u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,C),h.fromBufferAttribute(n,z),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,C),x.fromBufferAttribute(r,z),d.sub(u),h.sub(u),m.sub(f),x.sub(f);let H=1/(m.x*x.y-x.x*m.y);isFinite(H)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(h,-m.y).multiplyScalar(H),_.copy(h).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(H),o[I].add(p),o[C].add(p),o[z].add(p),l[I].add(_),l[C].add(_),l[z].add(_))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let I=0,C=E.length;I<C;++I){let z=E[I],H=z.start,U=z.count;for(let F=H,W=Math.min(e.count,H+U);F<W;F+=3)M(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new B,T=new B,A=new B,g=new B;function S(I){A.fromBufferAttribute(i,I),g.copy(A);let C=o[I];y.copy(C),y.sub(A.multiplyScalar(A.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(g.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(g,y).normalize()),T.crossVectors(g,C);let H=T.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,H)}for(let I=0,C=n.count;I<C;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new B,r=new B,a=new B,o=new B,l=new B,c=new B,u=new B,d=new B;if(e)for(let h=0,f=e.count;h<f;h+=3){let m=e.getX(h+0),x=e.getX(h+1),p=e.getX(h+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fs.fromBufferAttribute(e,t),fs.normalize(),e.setXYZ(t,fs.x,fs.y,fs.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let _=0;_<u;_++)h[m++]=c[f++]}return new Gn(h,u,d)}if(this.index===null)return gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pd,this.updateRanges=[],this.version=0,this.uuid=Js()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function gp(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Js()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var ri=new B,La=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?zu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix4(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyNormalMatrix(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.transformDirection(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Uo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Gn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Uo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nd(e,this.data.array)}},Hh=new B,x1=new B,v1=new yt,fi=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Hh.subVectors(n,t).cross(x1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Hh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||v1.getNormalMatrix(e),i=this.coplanarPoint(Hh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},y1=0,os=class extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=Va,this.side=pr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ud,this.blendDst=hd,this.blendEquation=Br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=ba,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gc,this.stencilZFail=gc,this.stencilZPass=gc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){gt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){gt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new St().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new fi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wi=class extends os{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pa,yo=new B,ma=new B,ga=new B,_a=new be,Mo=new be,Cm=new kt,Gl=new B,So=new B,Vl=new B,_p=new be,Gh=new be,xp=new be,Xi=class extends Un{constructor(e=new Wi){if(super(),this.isSprite=!0,this.type="Sprite",pa===void 0){pa=new Kt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Bo(t,5);pa.setIndex([0,1,2,0,2,3]),pa.setAttribute("position",new La(n,3,0,!1)),pa.setAttribute("uv",new La(n,2,3,!1))}this.geometry=pa,this.material=e,this.center=new be(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&_t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ma.setFromMatrixScale(this.matrixWorld),Cm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ga.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ma.multiplyScalar(-ga.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Wl(Gl.set(-.5,-.5,0),ga,a,ma,i,r),Wl(So.set(.5,-.5,0),ga,a,ma,i,r),Wl(Vl.set(.5,.5,0),ga,a,ma,i,r),_p.set(0,0),Gh.set(1,0),xp.set(1,1);let o=e.ray.intersectTriangle(Gl,So,Vl,!1,yo);if(o===null&&(Wl(So.set(-.5,.5,0),ga,a,ma,i,r),Gh.set(0,1),o=e.ray.intersectTriangle(Gl,Vl,So,!1,yo),o===null))return;let l=e.ray.origin.distanceTo(yo);l<e.near||l>e.far||t.push({distance:l,point:yo.clone(),uv:Ca.getInterpolation(yo,Gl,So,Vl,_p,Gh,xp,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Wl(s,e,t,n,i,r){_a.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Mo.x=r*_a.x-i*_a.y,Mo.y=i*_a.x+r*_a.y):Mo.copy(_a),s.copy(e),s.x+=Mo.x,s.y+=Mo.y,s.applyMatrix4(Cm)}var Vs=new B,Vh=new B,Xl=new B,ql=new B,Da=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vs.copy(this.origin).addScaledVector(this.direction,t),Vs.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Vh.copy(e).add(t).multiplyScalar(.5),Xl.copy(t).sub(e).normalize(),ql.copy(this.origin).sub(Vh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Xl),o=ql.dot(this.direction),l=-ql.dot(Xl),c=ql.lengthSq(),u=Math.abs(1-a*a),d,h,f,m;if(u>0)if(d=a*l-o,h=a*o-l,m=r*u,d>=0)if(h>=-m)if(h<=m){let x=1/u;d*=x,h*=x,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Vh).addScaledVector(Xl,h),f}intersectSphere(e,t){if(e.radius<0)return null;Vs.subVectors(e.center,this.origin);let n=Vs.dot(this.direction),i=Vs.dot(Vs)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Vs)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,m=t.x-a.x,x=t.y-a.y,p=t.z-a.z,_=n.x-a.x,M=n.y-a.y,E=n.z-a.z,y=Math.abs(l),T=Math.abs(c),A=Math.abs(u),g,S,I,C,z,H,U,F,W,q,G,Q;if(y>=T&&y>=A?(I=l,H=d,W=m,Q=_,l>=0?(g=c,S=u,C=h,z=f,U=x,F=p,q=M,G=E):(g=u,S=c,C=f,z=h,U=p,F=x,q=E,G=M)):T>=A?(I=c,H=h,W=x,Q=M,c>=0?(g=u,S=l,C=f,z=d,U=p,F=m,q=E,G=_):(g=l,S=u,C=d,z=f,U=m,F=p,q=_,G=E)):(I=u,H=f,W=p,Q=E,u>=0?(g=l,S=c,C=d,z=h,U=m,F=x,q=_,G=M):(g=c,S=l,C=h,z=d,U=x,F=m,q=M,G=_)),I===0)return null;let Z=g/I,te=S/I,pe=1/I,ye=C-Z*H,J=z-te*H,$=U-Z*W,Se=F-te*W,ze=q-Z*Q,Xe=G-te*Q,Pe=ze*Se-Xe*$,Je=ye*Xe-J*ze,It=$*J-Se*ye;if(i){if(Pe<0||Je<0||It<0)return null}else if((Pe<0||Je<0||It<0)&&(Pe>0||Je>0||It>0))return null;let et=Pe+Je+It;if(et===0)return null;let me=pe*(Pe*H+Je*W+It*Q);return(et>0?me<0:me>0)?null:this.at(me/et,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yn=class extends os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xs,this.combine=dd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vp=new kt,Cr=new Da,Yl=new Ms,yp=new B,Zl=new B,$l=new B,Jl=new B,Mp=new B,Sp=new B,bp=new B,Kl=new be,Ql=new be,jl=new be,Wh=new Jt,ec=new Jt,Ep=new B,tc=new B,Ge=class extends Un{constructor(e=new Kt,t=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){ec.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(Wh.fromBufferAttribute(a[c],t),o?ec.addScaledVector(Wh,d):ec.addScaledVector(Wh.sub(n),d))}n.add(ec)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yl.copy(n.boundingSphere),Yl.applyMatrix4(r),Cr.copy(e.ray).recast(e.near),!(Yl.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(Yl,yp)===null||Cr.origin.distanceToSquared(yp)>(e.far-e.near)**2))&&(vp.copy(r).invert(),Cr.copy(e.ray).applyMatrix4(vp),!(n.boundingBox!==null&&Cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Cr)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let p=h[m],_=a[p.materialIndex],M=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=M,T=E;y<T;y+=3){let A=o.getX(y),g=o.getX(y+1),S=o.getX(y+2);i=nc(this,_,e,n,c,u,d,A,g,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=m,_=x;p<_;p+=3){let M=o.getX(p),E=o.getX(p+1),y=o.getX(p+2);i=nc(this,a,e,n,c,u,d,M,E,y),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let p=h[m],_=a[p.materialIndex],M=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=M,T=E;y<T;y+=3){let A=y,g=y+1,S=y+2;i=nc(this,_,e,n,c,u,d,A,g,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,_=x;p<_;p+=3){let M=p,E=p+1,y=p+2;i=nc(this,a,e,n,c,u,d,M,E,y),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function M1(s,e,t,n,i,r,a,o){let l;if(e.side===li?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===pr,o),l===null)return null;tc.copy(o),tc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(tc);return c<t.near||c>t.far?null:{distance:c,point:tc.clone(),object:s}}function nc(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Zl),s.getVertexAttribute("position",l,$l),s.getVertexAttribute("position",c,Jl);let u=M1(s,e,t,n,Zl,$l,Jl,Ep);if(u){let d=new B;Ca.getBarycoord(Ep,Zl,$l,Jl,d),i&&(s.getVertexAttribute("uv",o,Kl),s.getVertexAttribute("uv",l,Ql),s.getVertexAttribute("uv",c,jl),u.uv=new be().addScaledVector(Kl,d.x).addScaledVector(Ql,d.y).addScaledVector(jl,d.z)),r&&(s.getVertexAttribute("uv1",o,Kl),s.getVertexAttribute("uv1",l,Ql),s.getVertexAttribute("uv1",c,jl),u.uv1=new be().addScaledVector(Kl,d.x).addScaledVector(Ql,d.y).addScaledVector(jl,d.z)),a&&(s.getVertexAttribute("normal",o,Mp),s.getVertexAttribute("normal",l,Sp),s.getVertexAttribute("normal",c,bp),u.normal=new B().addScaledVector(Mp,d.x).addScaledVector(Sp,d.y).addScaledVector(bp,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new B,materialIndex:0};Ca.getNormal(Zl,$l,Jl,h.normal),u.face=h,u.barycoord=d}return u}var zo=class extends Fn{constructor(e=null,t=1,n=1,i,r,a,o,l,c=vn,u=vn,d,h){super(null,a,o,l,c,u,i,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ss=class extends Gn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xa=new kt,Tp=new kt,ic=[],Ap=new ys,S1=new kt,bo=new Ge,Eo=new Ms,or=class extends Ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,S1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ys),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xa),Ap.copy(e.boundingBox).applyMatrix4(xa),this.boundingBox.union(Ap)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ms),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xa),Eo.copy(e.boundingSphere).applyMatrix4(xa),this.boundingSphere.union(Eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(n),e.ray.intersectsSphere(Eo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,xa),Tp.multiplyMatrices(n,xa),bo.matrixWorld=Tp,bo.raycast(e,ic);for(let a=0,o=ic.length;a<o;a++){let l=ic[a];l.instanceId=r,l.object=this,t.push(l)}ic.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new zo(new Float32Array(i*this.count),i,this.count,su,ci));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Pr=new Ms,b1=new be(.5,.5),sc=new B,lr=class{constructor(e=new fi,t=new fi,n=new fi,i=new fi,r=new fi,a=new fi){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vi,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],m=r[8],x=r[9],p=r[10],_=r[11],M=r[12],E=r[13],y=r[14],T=r[15];if(i[0].setComponents(c-a,f-u,_-m,T-M).normalize(),i[1].setComponents(c+a,f+u,_+m,T+M).normalize(),i[2].setComponents(c+o,f+d,_+x,T+E).normalize(),i[3].setComponents(c-o,f-d,_-x,T-E).normalize(),n)i[4].setComponents(l,h,p,y).normalize(),i[5].setComponents(c-l,f-h,_-p,T-y).normalize();else if(i[4].setComponents(c-l,f-h,_-p,T-y).normalize(),t===Vi)i[5].setComponents(c+l,f+h,_+p,T+y).normalize();else if(t===Ea)i[5].setComponents(l,h,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(e){Pr.center.set(0,0,0);let t=b1.distanceTo(e.center);return Pr.radius=.7071067811865476+t,Pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(sc.x=i.normal.x>0?e.max.x:e.min.x,sc.y=i.normal.y>0?e.max.y:e.min.y,sc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wp=new kt,Pc=class s{constructor(){this.coordinateSystem=Vi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];wp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new lr),n[i].setFromProjectionMatrix(wp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new lr),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Na=class extends os{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ic=new B,Lc=new B,Rp=new kt,To=new Da,rc=new Ms,Xh=new B,Cp=new B,ko=class extends Un{constructor(e=new Kt,t=new Na){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ic.fromBufferAttribute(t,i-1),Lc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ic.distanceTo(Lc);e.setAttribute("lineDistance",new Rt(n,1))}else gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rc.copy(n.boundingSphere),rc.applyMatrix4(i),rc.radius+=r,e.ray.intersectsSphere(rc)===!1)return;Rp.copy(i).invert(),To.copy(e.ray).applyMatrix4(Rp);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=f,p=m-1;x<p;x+=c){let _=u.getX(x),M=u.getX(x+1),E=ac(this,e,To,l,_,M,x);E&&t.push(E)}if(this.isLineLoop){let x=u.getX(m-1),p=u.getX(f),_=ac(this,e,To,l,x,p,m-1);_&&t.push(_)}}else{let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,p=m-1;x<p;x+=c){let _=ac(this,e,To,l,x,x+1,x);_&&t.push(_)}if(this.isLineLoop){let x=ac(this,e,To,l,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ac(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Ic.fromBufferAttribute(o,i),Lc.fromBufferAttribute(o,r),t.distanceSqToSegment(Ic,Lc,Xh,Cp)>n)return;Xh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Xh);if(!(c<e.near||c>e.far))return{distance:c,point:Cp.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var cr=class extends os{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pp=new kt,ed=new Da,oc=new Ms,lc=new B,Ir=class extends Un{constructor(e=new Kt,t=new cr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oc.copy(n.boundingSphere),oc.applyMatrix4(i),oc.radius+=r,e.ray.intersectsSphere(oc)===!1)return;Pp.copy(i).invert(),ed.copy(e.ray).applyMatrix4(Pp);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=h,x=f;m<x;m++){let p=c.getX(m);lc.fromBufferAttribute(d,p),Ip(lc,p,l,i,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=h,x=f;m<x;m++)lc.fromBufferAttribute(d,m),Ip(lc,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ip(s,e,t,n,i,r,a){let o=ed.distanceSqToPoint(s);if(o<t){let l=new B;ed.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ho=class extends Fn{constructor(e=[],t=Zs,n,i,r,a,o,l,c,u){super(e,t,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ci=class extends Fn{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qs=class extends Fn{constructor(e,t,n=ls,i,r,a,o=vn,l=vn,c,u=_s,d=1){if(u!==_s&&u!==ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Go=class extends qs{constructor(e,t=ls,n=Zs,i,r,a=vn,o=vn,l,c=_s){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Vo=class extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Pi=class s extends Kt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(d,2));function m(x,p,_,M,E,y,T,A,g,S,I){let C=y/g,z=T/S,H=y/2,U=T/2,F=A/2,W=g+1,q=S+1,G=0,Q=0,Z=new B;for(let te=0;te<q;te++){let pe=te*z-U;for(let ye=0;ye<W;ye++){let J=ye*C-H;Z[x]=J*M,Z[p]=pe*E,Z[_]=F,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[p]=0,Z[_]=A>0?1:-1,u.push(Z.x,Z.y,Z.z),d.push(ye/g),d.push(1-te/S),G+=1}}for(let te=0;te<S;te++)for(let pe=0;pe<g;pe++){let ye=h+pe+W*te,J=h+pe+W*(te+1),$=h+(pe+1)+W*(te+1),Se=h+(pe+1)+W*te;l.push(ye,J,Se),l.push(J,$,Se),Q+=6}o.addGroup(f,Q,I),f+=Q,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ua=class s extends Kt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new B,u=new be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Rt(a,3)),this.setAttribute("normal",new Rt(o,3)),this.setAttribute("uv",new Rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},oi=class s extends Kt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],h=[],f=[],m=0,x=[],p=n/2,_=0;M(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Rt(d,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(f,2));function M(){let y=new B,T=new B,A=0,g=(t-e)/n;for(let S=0;S<=r;S++){let I=[],C=S/r,z=C*(t-e)+e;for(let H=0;H<=i;H++){let U=H/i,F=U*l+o,W=Math.sin(F),q=Math.cos(F);T.x=z*W,T.y=-C*n+p,T.z=z*q,d.push(T.x,T.y,T.z),y.set(W,g,q).normalize(),h.push(y.x,y.y,y.z),f.push(U,1-C),I.push(m++)}x.push(I)}for(let S=0;S<i;S++)for(let I=0;I<r;I++){let C=x[I][S],z=x[I+1][S],H=x[I+1][S+1],U=x[I][S+1];(e>0||I!==0)&&(u.push(C,z,U),A+=3),(t>0||I!==r-1)&&(u.push(z,H,U),A+=3)}c.addGroup(_,A,0),_+=A}function E(y){let T=m,A=new be,g=new B,S=0,I=y===!0?e:t,C=y===!0?1:-1;for(let H=1;H<=i;H++)d.push(0,p*C,0),h.push(0,C,0),f.push(.5,.5),m++;let z=m;for(let H=0;H<=i;H++){let F=H/i*l+o,W=Math.cos(F),q=Math.sin(F);g.x=I*q,g.y=p*C,g.z=I*W,d.push(g.x,g.y,g.z),h.push(0,C,0),A.x=W*.5+.5,A.y=q*.5*C+.5,f.push(A.x,A.y),m++}for(let H=0;H<i;H++){let U=T+H,F=z+H;y===!0?u.push(F,F+1,U):u.push(F+1,F,U),S+=3}c.addGroup(_,S,y===!0?1:2),_+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){gt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let u=n[i],h=n[i+1]-u,f=(a-u)/h;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new be:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,i=[],r=[],a=[],o=new B,l=new kt;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(wt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(wt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Fa=class extends Ii{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new be){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Dc=class extends Fa{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ud(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,i(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Lp=new B,Dp=new B,qh=new Ud,Yh=new Ud,Zh=new Ud,bs=class extends Ii{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new B){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%r]:(Dp.subVectors(i[0],i[1]).add(i[0]),c=Dp);let d=i[o%r],h=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(Lp.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Lp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(u),f);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),qh.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,m,x,p),Yh.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,m,x,p),Zh.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,m,x,p)}else this.curveType==="catmullrom"&&(qh.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Yh.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Zh.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(qh.calc(l),Yh.calc(l),Zh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new B().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Np(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function E1(s,e){let t=1-s;return t*t*e}function T1(s,e){return 2*(1-s)*s*e}function A1(s,e){return s*s*e}function Co(s,e,t,n){return E1(s,e)+T1(s,t)+A1(s,n)}function w1(s,e){let t=1-s;return t*t*t*e}function R1(s,e){let t=1-s;return 3*t*t*s*e}function C1(s,e){return 3*(1-s)*s*s*e}function P1(s,e){return s*s*s*e}function Po(s,e,t,n,i){return w1(s,e)+R1(s,t)+C1(s,n)+P1(s,i)}var Wo=class extends Ii{constructor(e=new be,t=new be,n=new be,i=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new be){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Po(e,i.x,r.x,a.x,o.x),Po(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nc=class extends Ii{constructor(e=new B,t=new B,n=new B,i=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new B){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Po(e,i.x,r.x,a.x,o.x),Po(e,i.y,r.y,a.y,o.y),Po(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xo=class extends Ii{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ur=class extends Ii{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qo=class extends Ii{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Co(e,i.x,r.x,a.x),Co(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ys=class extends Ii{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Co(e,i.x,r.x,a.x),Co(e,i.y,r.y,a.y),Co(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yo=class extends Ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Np(o,l.x,c.x,u.x,d.x),Np(o,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new be().fromArray(i))}return this}},Uc=Object.freeze({__proto__:null,ArcCurve:Dc,CatmullRomCurve3:bs,CubicBezierCurve:Wo,CubicBezierCurve3:Nc,EllipseCurve:Fa,LineCurve:Xo,LineCurve3:ur,QuadraticBezierCurve:qo,QuadraticBezierCurve3:Ys,SplineCurve:Yo}),Lr=class extends Ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Uc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Dr=class extends Lr{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Xo(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new qo(this.currentPoint.clone(),new be(e,t),new be(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new Wo(this.currentPoint.clone(),new be(e,t),new be(n,i),new be(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Yo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new Fa(e,t,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Es=class extends Dr{constructor(e){super(e),this.uuid=Js(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Dr().fromJSON(i))}return this}};function I1(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Pm(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=F1(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let u=o,d=l;for(let h=t;h<i;h+=t){let f=s[h],m=s[h+1];f<o&&(o=f),m<l&&(l=m),f>u&&(u=f),m>d&&(d=m)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Zo(r,a,t,o,l,c,0),a}function Pm(s,e,t,n,i){let r;if(i===Y1(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=Up(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Up(a/n|0,s[a],s[a+1],r);return r&&Oa(r,r.next)&&(Jo(r),r=r.next),r}function Nr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Oa(t,t.next)||xn(t.prev,t,t.next)===0)){if(Jo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Zo(s,e,t,n,i,r,a){if(!s)return;!a&&r&&H1(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?D1(s,n,i,r):L1(s)){e.push(l.i,s.i,c.i),Jo(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=N1(Nr(s),e),Zo(s,e,t,n,i,r,2)):a===2&&U1(s,e,t,n,i,r):Zo(Nr(s),e,t,n,i,r,1);break}}}function L1(s){let e=s.prev,t=s,n=s.next;if(xn(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(i,r,a),d=Math.min(o,l,c),h=Math.max(i,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=d&&m.y<=f&&Ao(i,o,r,l,a,c,m.x,m.y)&&xn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function D1(s,e,t,n){let i=s.prev,r=s,a=s.next;if(xn(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,u=i.y,d=r.y,h=a.y,f=Math.min(o,l,c),m=Math.min(u,d,h),x=Math.max(o,l,c),p=Math.max(u,d,h),_=td(f,m,e,t,n),M=td(x,p,e,t,n),E=s.prevZ,y=s.nextZ;for(;E&&E.z>=_&&y&&y.z<=M;){if(E.x>=f&&E.x<=x&&E.y>=m&&E.y<=p&&E!==i&&E!==a&&Ao(o,u,l,d,c,h,E.x,E.y)&&xn(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=f&&y.x<=x&&y.y>=m&&y.y<=p&&y!==i&&y!==a&&Ao(o,u,l,d,c,h,y.x,y.y)&&xn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=_;){if(E.x>=f&&E.x<=x&&E.y>=m&&E.y<=p&&E!==i&&E!==a&&Ao(o,u,l,d,c,h,E.x,E.y)&&xn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=p&&y!==i&&y!==a&&Ao(o,u,l,d,c,h,y.x,y.y)&&xn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function N1(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Oa(n,i)&&Lm(n,t,t.next,i)&&$o(n,i)&&$o(i,n)&&(e.push(n.i,t.i,i.i),Jo(t),Jo(t.next),t=s=i),t=t.next}while(t!==s);return Nr(t)}function U1(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&W1(a,o)){let l=Dm(a,o);a=Nr(a,a.next),l=Nr(l,l.next),Zo(a,e,t,n,i,r,0),Zo(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function F1(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=Pm(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(V1(c))}i.sort(O1);for(let r=0;r<i.length;r++)t=B1(i[r],t);return t}function O1(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function B1(s,e){let t=z1(s,e);if(!t)return e;let n=Dm(t,s);return Nr(n,n.next),Nr(t,t.next)}function z1(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(Oa(s,t))return t;do{if(Oa(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Im(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let d=Math.abs(i-t.y)/(n-t.x);$o(t,s)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&k1(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function k1(s,e){return xn(s.prev,s,e.prev)<0&&xn(e.next,s,s.next)<0}function H1(s,e,t,n){let i=s;do i.z===0&&(i.z=td(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,G1(i)}function G1(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function td(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function V1(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Im(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Ao(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&Im(s,e,t,n,i,r,a,o)}function W1(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!X1(s,e)&&($o(s,e)&&$o(e,s)&&q1(s,e)&&(xn(s.prev,s,e.prev)||xn(s,e.prev,e))||Oa(s,e)&&xn(s.prev,s,s.next)>0&&xn(e.prev,e,e.next)>0)}function xn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Oa(s,e){return s.x===e.x&&s.y===e.y}function Lm(s,e,t,n){let i=uc(xn(s,e,t)),r=uc(xn(s,e,n)),a=uc(xn(t,n,s)),o=uc(xn(t,n,e));return!!(i!==r&&a!==o||i===0&&cc(s,t,e)||r===0&&cc(s,n,e)||a===0&&cc(t,s,n)||o===0&&cc(t,e,n))}function cc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function uc(s){return s>0?1:s<0?-1:0}function X1(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Lm(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function $o(s,e){return xn(s.prev,s,s.next)<0?xn(s,e,s.next)>=0&&xn(s,s.prev,e)>=0:xn(s,e,s.prev)<0||xn(s,s.next,e)<0}function q1(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Dm(s,e){let t=nd(s.i,s.x,s.y),n=nd(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Up(s,e,t,n){let i=nd(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Jo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function nd(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Y1(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var id=class{static triangulate(e,t,n=2){return I1(e,t,n)}},as=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Fp(e),Op(n,e);let a=e.length;t.forEach(Fp);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Op(n,t[l]);let o=id.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Fp(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Op(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Ba=class s extends Kt{constructor(e=new Es([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Rt(i,3)),this.setAttribute("uv",new Rt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Z1,E,y=!1,T,A,g,S;if(_){E=_.getSpacedPoints(u),y=!0,h=!1;let X=_.isCatmullRomCurve3?_.closed:!1;T=_.computeFrenetFrames(u,X),A=new B,g=new B,S=new B}h||(p=0,f=0,m=0,x=0);let I=o.extractPoints(c),C=I.shape,z=I.holes;!as.isClockWise(C)&&(C=C.reverse());for(let X=0,ce=z.length;X<ce;X++){let ae=z[X];as.isClockWise(ae)&&(z[X]=ae.reverse())}function U(X){let ae=10000000000000001e-36,we=X[0];for(let xe=1;xe<=X.length;xe++){let Fe=xe%X.length,We=X[Fe],Ke=We.x-we.x,ot=We.y-we.y,rt=Ke*Ke+ot*ot,k=Math.max(Math.abs(We.x),Math.abs(We.y),Math.abs(we.x),Math.abs(we.y)),zt=ae*k*k;if(rt<=zt){X.splice(Fe,1),xe--;continue}we=We}}U(C),z.forEach(U);let F=z.length,W=C;for(let X=0;X<F;X++){let ce=z[X];C=C.concat(ce)}function q(X,ce,ae){return ce||_t("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(ce,ae)}let G=C.length;function Q(X,ce,ae){let we,xe,Fe,We=X.x-ce.x,Ke=X.y-ce.y,ot=ae.x-X.x,rt=ae.y-X.y,k=We*We+Ke*Ke,zt=We*rt-Ke*ot;if(Math.abs(zt)>Number.EPSILON){let bt=Math.sqrt(k),At=Math.sqrt(ot*ot+rt*rt),Te=ce.x-Ke/bt,Vt=ce.y+We/bt,nt=ae.x-rt/At,at=ae.y+ot/At,L=((nt-Te)*rt-(at-Vt)*ot)/(We*rt-Ke*ot);we=Te+We*L-X.x,xe=Vt+Ke*L-X.y;let b=we*we+xe*xe;if(b<=2)return new be(we,xe);Fe=Math.sqrt(b/2)}else{let bt=!1;We>Number.EPSILON?ot>Number.EPSILON&&(bt=!0):We<-Number.EPSILON?ot<-Number.EPSILON&&(bt=!0):Math.sign(Ke)===Math.sign(rt)&&(bt=!0),bt?(we=-Ke,xe=We,Fe=Math.sqrt(k)):(we=We,xe=Ke,Fe=Math.sqrt(k/2))}return new be(we/Fe,xe/Fe)}let Z=[];for(let X=0,ce=W.length,ae=ce-1,we=X+1;X<ce;X++,ae++,we++)ae===ce&&(ae=0),we===ce&&(we=0),Z[X]=Q(W[X],W[ae],W[we]);let te=[],pe,ye=Z.concat();for(let X=0,ce=F;X<ce;X++){let ae=z[X];pe=[];for(let we=0,xe=ae.length,Fe=xe-1,We=we+1;we<xe;we++,Fe++,We++)Fe===xe&&(Fe=0),We===xe&&(We=0),pe[we]=Q(ae[we],ae[Fe],ae[We]);te.push(pe),ye=ye.concat(pe)}let J;if(p===0)J=as.triangulateShape(W,z);else{let X=[],ce=[];for(let ae=0;ae<p;ae++){let we=ae/p,xe=f*Math.cos(we*Math.PI/2),Fe=m*Math.sin(we*Math.PI/2)+x;for(let We=0,Ke=W.length;We<Ke;We++){let ot=q(W[We],Z[We],Fe);Je(ot.x,ot.y,-xe),we===0&&X.push(ot)}for(let We=0,Ke=F;We<Ke;We++){let ot=z[We];pe=te[We];let rt=[];for(let k=0,zt=ot.length;k<zt;k++){let bt=q(ot[k],pe[k],Fe);Je(bt.x,bt.y,-xe),we===0&&rt.push(bt)}we===0&&ce.push(rt)}}J=as.triangulateShape(X,ce)}let $=J.length,Se=m+x;for(let X=0;X<G;X++){let ce=h?q(C[X],ye[X],Se):C[X];y?(g.copy(T.normals[0]).multiplyScalar(ce.x),A.copy(T.binormals[0]).multiplyScalar(ce.y),S.copy(E[0]).add(g).add(A),Je(S.x,S.y,S.z)):Je(ce.x,ce.y,0)}for(let X=1;X<=u;X++)for(let ce=0;ce<G;ce++){let ae=h?q(C[ce],ye[ce],Se):C[ce];y?(g.copy(T.normals[X]).multiplyScalar(ae.x),A.copy(T.binormals[X]).multiplyScalar(ae.y),S.copy(E[X]).add(g).add(A),Je(S.x,S.y,S.z)):Je(ae.x,ae.y,d/u*X)}for(let X=p-1;X>=0;X--){let ce=X/p,ae=f*Math.cos(ce*Math.PI/2),we=m*Math.sin(ce*Math.PI/2)+x;for(let xe=0,Fe=W.length;xe<Fe;xe++){let We=q(W[xe],Z[xe],we);Je(We.x,We.y,d+ae)}for(let xe=0,Fe=z.length;xe<Fe;xe++){let We=z[xe];pe=te[xe];for(let Ke=0,ot=We.length;Ke<ot;Ke++){let rt=q(We[Ke],pe[Ke],we);y?Je(rt.x,rt.y+E[u-1].y,E[u-1].x+ae):Je(rt.x,rt.y,d+ae)}}}ze(),Xe();function ze(){let X=i.length/3;if(h){let ce=0,ae=G*ce;for(let we=0;we<$;we++){let xe=J[we];It(xe[2]+ae,xe[1]+ae,xe[0]+ae)}ce=u+p*2,ae=G*ce;for(let we=0;we<$;we++){let xe=J[we];It(xe[0]+ae,xe[1]+ae,xe[2]+ae)}}else{for(let ce=0;ce<$;ce++){let ae=J[ce];It(ae[2],ae[1],ae[0])}for(let ce=0;ce<$;ce++){let ae=J[ce];It(ae[0]+G*u,ae[1]+G*u,ae[2]+G*u)}}n.addGroup(X,i.length/3-X,0)}function Xe(){let X=i.length/3,ce=0;Pe(W,ce),ce+=W.length;for(let ae=0,we=z.length;ae<we;ae++){let xe=z[ae];Pe(xe,ce),ce+=xe.length}n.addGroup(X,i.length/3-X,1)}function Pe(X,ce){let ae=X.length;for(;--ae>=0;){let we=ae,xe=ae-1;xe<0&&(xe=X.length-1);for(let Fe=0,We=u+p*2;Fe<We;Fe++){let Ke=G*Fe,ot=G*(Fe+1),rt=ce+we+Ke,k=ce+xe+Ke,zt=ce+xe+ot,bt=ce+we+ot;et(rt,k,zt,bt)}}}function Je(X,ce,ae){l.push(X),l.push(ce),l.push(ae)}function It(X,ce,ae){me(X),me(ce),me(ae);let we=i.length/3,xe=M.generateTopUV(n,i,we-3,we-2,we-1);re(xe[0]),re(xe[1]),re(xe[2])}function et(X,ce,ae,we){me(X),me(ce),me(we),me(ce),me(ae),me(we);let xe=i.length/3,Fe=M.generateSideWallUV(n,i,xe-6,xe-3,xe-2,xe-1);re(Fe[0]),re(Fe[1]),re(Fe[3]),re(Fe[1]),re(Fe[2]),re(Fe[3])}function me(X){i.push(l[X*3+0]),i.push(l[X*3+1]),i.push(l[X*3+2])}function re(X){r.push(X.x),r.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return $1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Uc[i.type]().fromJSON(i)),new s(n,e.options)}},Z1={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new be(r,a),new be(o,l),new be(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[i*3],f=e[i*3+1],m=e[i*3+2],x=e[r*3],p=e[r*3+1],_=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new be(a,1-l),new be(c,1-d),new be(h,1-m),new be(x,1-_)]:[new be(o,1-l),new be(u,1-d),new be(f,1-m),new be(p,1-_)]}};function $1(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ko=class s extends Kt{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=wt(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,d=new B,h=new be,f=new B,m=new B,x=new B,p=0,_=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:p=e[M+1].x-e[M].x,_=e[M+1].y-e[M].y,f.x=_*1,f.y=-p,f.z=_*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=e[M+1].x-e[M].x,_=e[M+1].y-e[M].y,f.x=_*1,f.y=-p,f.z=_*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let M=0;M<=t;M++){let E=n+M*u*i,y=Math.sin(E),T=Math.cos(E);for(let A=0;A<=e.length-1;A++){d.x=e[A].x*y,d.y=e[A].y,d.z=e[A].x*T,a.push(d.x,d.y,d.z),h.x=M/t,h.y=A/(e.length-1),o.push(h.x,h.y);let g=l[3*A+0]*y,S=l[3*A+1],I=l[3*A+0]*T;c.push(g,S,I)}}for(let M=0;M<t;M++)for(let E=0;E<e.length-1;E++){let y=E+M*e.length,T=y,A=y+e.length,g=y+e.length+1,S=y+1;r.push(T,A,S),r.push(g,S,A)}this.setIndex(r),this.setAttribute("position",new Rt(a,3)),this.setAttribute("uv",new Rt(o,2)),this.setAttribute("normal",new Rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Qt=class s extends Kt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,d=e/o,h=t/l,f=[],m=[],x=[],p=[];for(let _=0;_<u;_++){let M=_*h-a;for(let E=0;E<c;E++){let y=E*d-r;m.push(y,-M,0),x.push(0,0,1),p.push(E/o),p.push(1-_/l)}}for(let _=0;_<l;_++)for(let M=0;M<o;M++){let E=M+c*_,y=M+c*(_+1),T=M+1+c*(_+1),A=M+1+c*_;f.push(E,y,A),f.push(y,T,A)}this.setIndex(f),this.setAttribute("position",new Rt(m,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},za=class s extends Kt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],u=[],d=e,h=(t-e)/i,f=new B,m=new be;for(let x=0;x<=i;x++){for(let p=0;p<=n;p++){let _=r+p/n*a;f.x=d*Math.cos(_),f.y=d*Math.sin(_),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}d+=h}for(let x=0;x<i;x++){let p=x*(n+1);for(let _=0;_<n;_++){let M=_+p,E=M,y=M+n+1,T=M+n+2,A=M+1;o.push(E,y,A),o.push(y,T,A)}}this.setIndex(o),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ur=class s extends Kt{constructor(e=new Es([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Rt(i,3)),this.setAttribute("normal",new Rt(r,3)),this.setAttribute("uv",new Rt(a,2));function c(u){let d=i.length/3,h=u.extractPoints(t),f=h.shape,m=h.holes;as.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,_=m.length;p<_;p++){let M=m[p];as.isClockWise(M)===!0&&(m[p]=M.reverse())}let x=as.triangulateShape(f,m);for(let p=0,_=m.length;p<_;p++){let M=m[p];f=f.concat(M)}for(let p=0,_=f.length;p<_;p++){let M=f[p];i.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let p=0,_=x.length;p<_;p++){let M=x[p],E=M[0]+d,y=M[1]+d,T=M[2]+d;n.push(E,y,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return J1(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function J1(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var pi=class s extends Kt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new B,h=new B,f=[],m=[],x=[],p=[];for(let _=0;_<=n;_++){let M=[],E=_/n,y=a+E*o,T=e*Math.cos(y),A=Math.sqrt(e*e-T*T),g=0;_===0&&a===0?g=.5/t:_===n&&l===Math.PI&&(g=-.5/t);for(let S=0;S<=t;S++){let I=S/t,C=i+I*r;d.x=-A*Math.cos(C),d.y=T,d.z=A*Math.sin(C),m.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),p.push(I+g,1-E),M.push(c++)}u.push(M)}for(let _=0;_<n;_++)for(let M=0;M<t;M++){let E=u[_][M+1],y=u[_][M],T=u[_+1][M],A=u[_+1][M+1];(_!==0||a>0)&&f.push(E,y,A),(_!==n-1||l<Math.PI)&&f.push(y,T,A)}this.setIndex(f),this.setAttribute("position",new Rt(m,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ka=class s extends Kt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],d=[],h=new B,f=new B,m=new B;for(let x=0;x<=n;x++){let p=a+x/n*o;for(let _=0;_<=i;_++){let M=_/i*r;f.x=(e+t*Math.cos(p))*Math.cos(M),f.y=(e+t*Math.cos(p))*Math.sin(M),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),m.subVectors(f,h).normalize(),u.push(m.x,m.y,m.z),d.push(_/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=i;p++){let _=(i+1)*x+p-1,M=(i+1)*(x-1)+p-1,E=(i+1)*(x-1)+p,y=(i+1)*x+p;l.push(_,M,y),l.push(M,E,y)}this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ts=class s extends Kt{constructor(e=new Ys(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,l=new B,c=new be,u=new B,d=[],h=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Rt(d,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(f,2));function x(){for(let E=0;E<t;E++)p(E);p(r===!1?t:0),M(),_()}function p(E){u=e.getPointAt(E/t,u);let y=a.normals[E],T=a.binormals[E];for(let A=0;A<=i;A++){let g=A/i*Math.PI*2,S=Math.sin(g),I=-Math.cos(g);l.x=I*y.x+S*T.x,l.y=I*y.y+S*T.y,l.z=I*y.z+S*T.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,d.push(o.x,o.y,o.z)}}function _(){for(let E=1;E<=t;E++)for(let y=1;y<=i;y++){let T=(i+1)*(E-1)+(y-1),A=(i+1)*E+(y-1),g=(i+1)*E+y,S=(i+1)*(E-1)+y;m.push(T,A,S),m.push(A,g,S)}}function M(){for(let E=0;E<=t;E++)for(let y=0;y<=i;y++)c.x=E/t,c.y=y/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Uc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Gr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Bp(i))i.isRenderTargetTexture?(gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Bp(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Kn(s){let e={};for(let t=0;t<s.length;t++){let n=Gr(s[t]);for(let i in n)e[i]=n[i]}return e}function Bp(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function K1(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Fd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}var Nm={clone:Gr,merge:Kn},Q1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,j1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Li=class extends os{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q1,this.fragmentShader=j1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gr(e.uniforms),this.uniformsGroups=K1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new St().setHex(i.value);break;case"v2":this.uniforms[n].value=new be().fromArray(i.value);break;case"v3":this.uniforms[n].value=new B().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Jt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new yt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new kt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Fc=class extends Li{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qi=class extends os{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bu,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Oc=class extends os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bc=class extends os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function va(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function hc(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var hr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zc=class extends hr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qh:r=e,o=2*t-n;break;case jh:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qh:a=e,l=2*n-t;break;case jh:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),x=m*m,p=x*m,_=-h*p+2*h*x-h*m,M=(1+h)*p+(-1.5-2*h)*x+(-.5+h)*m+1,E=(-1-f)*p+(1.5+f)*x+.5*m,y=f*p-f*x;for(let T=0;T!==o;++T)r[T]=_*a[u+T]+M*a[c+T]+E*a[l+T]+y*a[d+T];return r}},kc=class extends hr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(i-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Hc=class extends hr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Gc=class extends hr{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(n-t)/(i-t),x=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*m;return r}let h=o*2,f=e-1;for(let m=0;m!==o;++m){let x=a[c+m],p=a[l+m],_=f*h+m*2,M=d[_],E=d[_+1],y=e*h+m*2,T=u[y],A=u[y+1],g=t_(n,t,M,T,i);r[m]=Um(g,x,E,A,p)}return r}};function Um(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function e_(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function t_(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=Um(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=e_(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Di=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=va(t,this.TimeBufferType),this.values=va(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:va(e.times,Array),values:va(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),hc(e.settings)&&(n.settings={inTangents:va(e.settings.inTangents,Array),outTangents:va(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Gc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Io:t=this.InterpolantFactoryMethodDiscrete;break;case Ac:t=this.InterpolantFactoryMethodLinear;break;case mc:t=this.InterpolantFactoryMethodSmooth;break;case Jh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return gt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return Ac;case this.InterpolantFactoryMethodSmooth:return mc;case this.InterpolantFactoryMethodBezier:return Jh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;hc(this.settings)&&(zp(this.settings.inTangents,e),zp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;hc(this.settings)&&(kp(this.settings.inTangents,e),kp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(_t("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(_t("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){_t("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){_t("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Gg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){_t("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===mc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(i)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let m=0;m!==n;++m){let x=t[d+m];if(x!==t[h+m]||x!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,hc(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function zp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function kp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=Ac;var dr=class extends Di{constructor(e,t,n){super(e,t,n)}};dr.prototype.ValueTypeName="bool";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=Io;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends Di{constructor(e,t,n,i){super(e,t,n,i)}};Vc.prototype.ValueTypeName="color";var Wc=class extends Di{constructor(e,t,n,i){super(e,t,n,i)}};Wc.prototype.ValueTypeName="number";var Xc=class extends hr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let u=c+o;c!==u;c+=4)vs.slerpFlat(r,0,a,c-o,a,c,l);return r}},Qo=class extends Di{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Xc(this.times,this.values,this.getValueSize(),e)}};Qo.prototype.ValueTypeName="quaternion";Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var fr=class extends Di{constructor(e,t,n){super(e,t,n)}};fr.prototype.ValueTypeName="string";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=Io;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends Di{constructor(e,t,n,i){super(e,t,n,i)}};qc.prototype.ValueTypeName="vector";var Yc=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fm=new Yc,Zc=class{constructor(e){this.manager=e!==void 0?e:Fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Zc.DEFAULT_MATERIAL_NAME="__DEFAULT";var $c=class extends Un{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new St(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var $h=new kt,Hp=new B,Gp=new B,Jc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lr,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hp),Gp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){$h.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix($h,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Ea||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply($h)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},dc=new B,fc=new vs,ps=new B,jo=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(dc,fc,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dc,fc,ps.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(dc,fc,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dc,fc,ps.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},rr=new B,Vp=new be,Wp=new be,Xn=class extends jo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Aa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Aa*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rr.x,rr.y).multiplyScalar(-e/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rr.x,rr.y).multiplyScalar(-e/rr.z)}getViewSize(e,t){return this.getViewBounds(e,Vp,Wp),t.subVectors(Wp,Vp)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var el=class extends jo{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sd=class extends Jc{constructor(){super(new el(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fr=class extends $c{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new sd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ya=-90,Ma=1,Ha=class extends Un{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Xn(ya,Ma,e,t);i.layers=this.layers,this.add(i);let r=new Xn(ya,Ma,e,t);r.layers=this.layers,this.add(r);let a=new Xn(ya,Ma,e,t);a.layers=this.layers,this.add(a);let o=new Xn(ya,Ma,e,t);o.layers=this.layers,this.add(o);let l=new Xn(ya,Ma,e,t);l.layers=this.layers,this.add(l);let c=new Xn(ya,Ma,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Vi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Kc=class extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Od="\\[\\]\\.:\\/",n_=new RegExp("["+Od+"]","g"),Bd="[^"+Od+"]",i_="[^"+Od.replace("\\.","")+"]",s_=/((?:WC+[\/:])*)/.source.replace("WC",Bd),r_=/(WCOD+)?/.source.replace("WCOD",i_),a_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bd),o_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bd),l_=new RegExp("^"+s_+r_+a_+o_+"$"),c_=["material","materials","bones","map"],pc=["__proto__","constructor","prototype"],rd=class{constructor(e,t,n){let i=n||cn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},cn=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(n_,"")}static parseTrackName(e){let t=l_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);c_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(pc.includes(n)||pc.includes(t.objectIndex)||pc.includes(i)||pc.includes(r)){_t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){_t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){_t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){_t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){_t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){_t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;_t("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){_t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cn.Composite=rd;cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};cn.prototype.GetterByBindingType=[cn.prototype._getValue_direct,cn.prototype._getValue_array,cn.prototype._getValue_arrayElement,cn.prototype._getValue_toArray];cn.prototype.SetterByBindingTypeAndVersioning=[[cn.prototype._setValue_direct,cn.prototype._setValue_direct_setNeedsUpdate,cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_array,cn.prototype._setValue_array_setNeedsUpdate,cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_arrayElement,cn.prototype._setValue_arrayElement_setNeedsUpdate,cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_fromArray,cn.prototype._setValue_fromArray_setNeedsUpdate,cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sb=new Float32Array(1);var Wd=class Wd{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};Wd.prototype.isMatrix2=!0;var ad=Wd,Xp=new be,Qc=class{constructor(e=new be(1/0,1/0),t=new be(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xp.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xp).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var tl=class{constructor(){this.type="ShapePath",this.color=new St,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new Dr,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,a){return this.currentPath.bezierCurveTo(e,t,n,i,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let u=!1,d=c.length;for(let h=0,f=d-1;h<d;f=h++){let m=c[h],x=c[f];m.y>l.y!=x.y>l.y&&l.x<(x.x-m.x)*(l.y-m.y)/(x.y-m.y)+m.x&&(u=!u)}return u}function t(l,c){let u=c.getCenter(new be);if(e(u,l))return u;let d=u.y,h=[],f=l.length;for(let m=0;m<f;m++){let x=l[m],p=l[(m+1)%f];if(x.y>d!=p.y>d){let _=x.x+(d-x.y)*(p.x-x.x)/(p.y-x.y);h.push(_)}}return h.length>1&&(h.sort((m,x)=>m-x),u.x=(h[0]+h[1])/2),u}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(gt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let u=as.area(c);if(u===0)continue;let d=new Qc;for(let h=0;h<c.length;h++)d.expandByPoint(c[h]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:t(c,d),absArea:Math.abs(u),winding:u<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],u=0;for(let d=l-1;d>=0;d--){let h=r[d];if(h.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,h.points)){c.container=h.exclude?h.container:h,u=h.winding,c.winding+=u;break}}i(c.winding)===i(u)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Es;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let u=new Dr;u.curves=l.subPath.curves,c.holes.push(u)}return a}};function zd(s,e,t,n){let i=u_(n);switch(t){case Td:return s*e;case su:return s*e/i.components*i.byteLength;case ru:return s*e/i.components*i.byteLength;case gr:return s*e*2/i.components*i.byteLength;case au:return s*e*2/i.components*i.byteLength;case Ad:return s*e*3/i.components*i.byteLength;case us:return s*e*4/i.components*i.byteLength;case ou:return s*e*4/i.components*i.byteLength;case rl:case al:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ol:case ll:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case cu:case hu:return Math.max(s,16)*Math.max(e,8)/4;case lu:case uu:return Math.max(s,8)*Math.max(e,8)/2;case du:case fu:case mu:case gu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case pu:case cl:case _u:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case xu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case vu:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case yu:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Mu:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Su:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case bu:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Eu:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Tu:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Au:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case wu:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ru:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Cu:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Pu:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Iu:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Lu:case Du:case Nu:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Uu:case Fu:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ul:case Ou:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function u_(s){switch(s){case gi:case Md:return{byteLength:1,components:1};case Wa:case Sd:case cs:return{byteLength:2,components:1};case nu:case iu:return{byteLength:2,components:4};case ls:case tu:case ci:return{byteLength:4,components:1};case bd:case Ed:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function s0(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function m_(s){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,u,d),l.onUploadCallback();let m;if(u instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=s.HALF_FLOAT;else if(u instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=s.SHORT;else if(u instanceof Uint32Array)m=s.UNSIGNED_INT;else if(u instanceof Int32Array)m=s.INT;else if(u instanceof Int8Array)m=s.BYTE;else if(u instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(s.bindBuffer(u,l),h.length===0)s.bufferSubData(u,0,d);else{h.sort(i);let f=0;for(let m=1;m<h.length;m++){let x=h[f],p=h[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,h[f]=p)}h.length=f+1;for(let m=0,x=h.length;m<x;m++){let p=h[m];s.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var g_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,__=`#ifdef USE_ALPHAHASH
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
#endif`,x_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S_=`#ifdef USE_AOMAP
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
#endif`,b_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,E_=`#ifdef USE_BATCHING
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
#endif`,T_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C_=`#ifdef USE_IRIDESCENCE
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
#endif`,P_=`#ifdef USE_BUMPMAP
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
#endif`,I_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,F_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,O_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,B_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,z_=`#define PI 3.141592653589793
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
} // validated`,k_=`vec3 transformedNormal = objectNormal;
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
#endif`,H_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,W_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X_="gl_FragColor = linearToOutputTexel( gl_FragColor );",q_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Y_=`#ifdef USE_ENVMAP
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
#endif`,Z_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$_=`#ifdef USE_ENVMAP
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
#endif`,J_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K_=`#ifdef USE_ENVMAP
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
#endif`,Q_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ex=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nx=`#ifdef USE_GRADIENTMAP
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
}`,ix=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ax=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ox=`#ifdef USE_ANISOTROPY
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
#endif`,lx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dx=`PhysicalMaterial material;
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
#endif`,fx=`uniform sampler2D dfgLUT;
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
}`,px=`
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
#endif`,mx=`#if defined( RE_IndirectDiffuse )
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
#endif`,gx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_x=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ex=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tx=`#if defined( USE_POINTS_UV )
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
#endif`,Ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Px=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ix=`#ifdef USE_MORPHTARGETS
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
#endif`,Lx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ox=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bx=`#ifdef USE_NORMALMAP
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
#endif`,zx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$x=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ev=`float getShadowMask() {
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
}`,tv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nv=`#ifdef USE_SKINNING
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
#endif`,iv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sv=`#ifdef USE_SKINNING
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
#endif`,rv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,av=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ov=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cv=`#ifdef USE_TRANSMISSION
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
#endif`,uv=`#ifdef USE_TRANSMISSION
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
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gv=`uniform sampler2D t2D;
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
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xv=`uniform float backgroundBlurriness;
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
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`#include <common>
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
}`,Sv=`#if DEPTH_PACKING == 3200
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
}`,bv=`#define DISTANCE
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
}`,Ev=`#define DISTANCE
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Av=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`uniform float scale;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Cv=`#include <common>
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
}`,Pv=`uniform vec3 diffuse;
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
}`,Iv=`#define LAMBERT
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
}`,Lv=`#define LAMBERT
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
}`,Dv=`#define MATCAP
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
}`,Nv=`#define MATCAP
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
}`,Uv=`#define NORMAL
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
}`,Fv=`#define NORMAL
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
}`,Ov=`#define PHONG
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
}`,Bv=`#define PHONG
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
}`,zv=`#define STANDARD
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
}`,kv=`#define STANDARD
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
}`,Hv=`#define TOON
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
}`,Gv=`#define TOON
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
}`,Vv=`uniform float size;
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
}`,Wv=`uniform vec3 diffuse;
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
}`,Xv=`#include <common>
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
}`,qv=`uniform vec3 color;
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
}`,Yv=`uniform float rotation;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,Ct={alphahash_fragment:g_,alphahash_pars_fragment:__,alphamap_fragment:x_,alphamap_pars_fragment:v_,alphatest_fragment:y_,alphatest_pars_fragment:M_,aomap_fragment:S_,aomap_pars_fragment:b_,batching_pars_vertex:E_,batching_vertex:T_,begin_vertex:A_,beginnormal_vertex:w_,bsdfs:R_,iridescence_fragment:C_,bumpmap_pars_fragment:P_,clipping_planes_fragment:I_,clipping_planes_pars_fragment:L_,clipping_planes_pars_vertex:D_,clipping_planes_vertex:N_,color_fragment:U_,color_pars_fragment:F_,color_pars_vertex:O_,color_vertex:B_,common:z_,defaultnormal_vertex:k_,displacementmap_pars_vertex:H_,displacementmap_vertex:G_,emissivemap_fragment:V_,emissivemap_pars_fragment:W_,colorspace_fragment:X_,colorspace_pars_fragment:q_,envmap_fragment:Y_,envmap_common_pars_fragment:Z_,envmap_pars_fragment:$_,envmap_pars_vertex:J_,envmap_physical_pars_fragment:ox,envmap_vertex:K_,fog_vertex:Q_,fog_pars_vertex:j_,fog_fragment:ex,fog_pars_fragment:tx,gradientmap_pars_fragment:nx,lightmap_pars_fragment:ix,lights_lambert_fragment:sx,lights_lambert_pars_fragment:rx,lights_pars_begin:ax,lights_toon_fragment:lx,lights_toon_pars_fragment:cx,lights_phong_fragment:ux,lights_phong_pars_fragment:hx,lights_physical_fragment:dx,lights_physical_pars_fragment:fx,lights_fragment_begin:px,lights_fragment_maps:mx,lights_fragment_end:gx,lightprobes_pars_fragment:_x,logdepthbuf_fragment:xx,logdepthbuf_pars_fragment:vx,logdepthbuf_pars_vertex:yx,logdepthbuf_vertex:Mx,map_fragment:Sx,map_pars_fragment:bx,map_particle_fragment:Ex,map_particle_pars_fragment:Tx,metalnessmap_fragment:Ax,metalnessmap_pars_fragment:wx,morphinstance_vertex:Rx,morphcolor_vertex:Cx,morphnormal_vertex:Px,morphtarget_pars_vertex:Ix,morphtarget_vertex:Lx,normal_fragment_begin:Dx,normal_fragment_maps:Nx,normal_pars_fragment:Ux,normal_pars_vertex:Fx,normal_vertex:Ox,normalmap_pars_fragment:Bx,clearcoat_normal_fragment_begin:zx,clearcoat_normal_fragment_maps:kx,clearcoat_pars_fragment:Hx,iridescence_pars_fragment:Gx,opaque_fragment:Vx,packing:Wx,premultiplied_alpha_fragment:Xx,project_vertex:qx,dithering_fragment:Yx,dithering_pars_fragment:Zx,roughnessmap_fragment:$x,roughnessmap_pars_fragment:Jx,shadowmap_pars_fragment:Kx,shadowmap_pars_vertex:Qx,shadowmap_vertex:jx,shadowmask_pars_fragment:ev,skinbase_vertex:tv,skinning_pars_vertex:nv,skinning_vertex:iv,skinnormal_vertex:sv,specularmap_fragment:rv,specularmap_pars_fragment:av,tonemapping_fragment:ov,tonemapping_pars_fragment:lv,transmission_fragment:cv,transmission_pars_fragment:uv,uv_pars_fragment:hv,uv_pars_vertex:dv,uv_vertex:fv,worldpos_vertex:pv,background_vert:mv,background_frag:gv,backgroundCube_vert:_v,backgroundCube_frag:xv,cube_vert:vv,cube_frag:yv,depth_vert:Mv,depth_frag:Sv,distance_vert:bv,distance_frag:Ev,equirect_vert:Tv,equirect_frag:Av,linedashed_vert:wv,linedashed_frag:Rv,meshbasic_vert:Cv,meshbasic_frag:Pv,meshlambert_vert:Iv,meshlambert_frag:Lv,meshmatcap_vert:Dv,meshmatcap_frag:Nv,meshnormal_vert:Uv,meshnormal_frag:Fv,meshphong_vert:Ov,meshphong_frag:Bv,meshphysical_vert:zv,meshphysical_frag:kv,meshtoon_vert:Hv,meshtoon_frag:Gv,points_vert:Vv,points_frag:Wv,shadow_vert:Xv,shadow_frag:qv,sprite_vert:Yv,sprite_frag:Zv},pl=class extends Ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ho(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Pi(5,5,5),r=new Li({name:"CubemapFromEquirect",uniforms:Gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:li,blending:Or});r.uniforms.tEquirect.value=t;let a=new Ge(i,r),o=t.minFilter;return t.minFilter===kr&&(t.minFilter=ai),new Ha(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Gu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ha(1,10,null),this._boxMesh=new Ge(new Pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Zs||e.mapping===mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Om(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Om(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vu(s,e,t){return new pl(s,{minFilter:kr,generateMipmaps:e,type:cs,colorSpace:Lo,depthBuffer:t})}function Za(s,e,t){return new Li({name:s,uniforms:e,vertexShader:Ct.cube_vert,fragmentShader:t,side:li,blending:Or,depthTest:!1,depthWrite:!1})}function Om(s){return Za(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bm(s){return Za(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $v=256,zm=256,Jv=512,Yd=class{constructor(e){this._cubeMapGenerator=new Gu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(hl(6/r),16),$v),o=Math.min(2*a,zm),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Vu(a,!1,!1),n.texture.minFilter=ai);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Kv());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Zs||e.mapping===mr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(hl(i),zm),Jv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Kv(){return Za("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ve={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},Cs={basic:{uniforms:Kn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:Kn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:Kn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:Kn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:Kn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new St(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:Kn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:Kn([Ve.points,Ve.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:Kn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:Kn([Ve.common,Ve.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:Kn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:Kn([Ve.sprite,Ve.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distance:{uniforms:Kn([Ve.common,Ve.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distance_vert,fragmentShader:Ct.distance_frag},shadow:{uniforms:Kn([Ve.lights,Ve.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};Cs.physical={uniforms:Kn([Cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};var ku={r:0,b:0,g:0},Qv=new kt,r0=new yt;r0.set(-1,0,0,0,1,0,0,0,1);function jv(s,e,t,n,i,r){let a=new St(0),o=i===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,m=null;function x(T){let A=T.isScene===!0?T.background:null;if(A&&A.isTexture){let g=A.mapping;(g===Zs||g===mr||g===il||g===sl)&&T.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=p(T):A=e.get(A)}return A}function p(T){let A=T.background,g=f.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(T,g));let S=T.backgroundBlurriness;if(g.texture!==A||g.version!==A.pmremVersion||g.blurriness!==S){let I=A.image;if(!(I&&(A.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new Yd(s)),g.renderTarget=m.fromTexture(A,S,g.renderTarget),g.texture!==A&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),A.addEventListener("dispose",g.onTextureDispose),g.texture=A),g.version=A.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function _(T){let A=!1,g=x(T);g===null?E(a,o):g&&g.isColor&&(E(g,1),A=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(T,A){let g=x(A);g&&g.isCubeTexture?(c===void 0&&(c=new Ge(new Pi(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:Gr(Cs.backgroundCube.uniforms),vertexShader:Cs.backgroundCube.vertexShader,fragmentShader:Cs.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(A.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(r0),c.material.toneMapped=Ft.getTransfer(g.colorSpace)!==Yt,(u!==g||d!==g.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=g,d=g.version,h=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Ge(new Qt(2,2),new Li({name:"BackgroundMaterial",uniforms:Gr(Cs.background.uniforms),vertexShader:Cs.background.vertexShader,fragmentShader:Cs.background.fragmentShader,side:pr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Ft.getTransfer(g.colorSpace)!==Yt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||d!==g.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=g,d=g.version,h=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function E(T,A){T.getRGB(ku,Fd(s)),t.buffers.color.setClear(ku.r,ku.g,ku.b,A,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,A=1){a.set(T),o=A,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,E(a,o)},render:_,addToRenderList:M,dispose:y}}function ey(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,a=!1;function o(z,H,U,F,W){let q=!1,G=d(z,F,U,H);r!==G&&(r=G,c(r.object)),q=f(z,F,U,W),q&&m(z,F,U,W),W!==null&&e.update(W,s.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(z,H,U,F),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return s.createVertexArray()}function c(z){return s.bindVertexArray(z)}function u(z){return s.deleteVertexArray(z)}function d(z,H,U,F){let W=F.wireframe===!0,q=n[H.id];q===void 0&&(q={},n[H.id]=q);let G=z.isInstancedMesh===!0?z.id:0,Q=q[G];Q===void 0&&(Q={},q[G]=Q);let Z=Q[U.id];Z===void 0&&(Z={},Q[U.id]=Z);let te=Z[W];return te===void 0&&(te=h(l()),Z[W]=te),te}function h(z){let H=[],U=[],F=[];for(let W=0;W<t;W++)H[W]=0,U[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:U,attributeDivisors:F,object:z,attributes:{},index:null}}function f(z,H,U,F){let W=r.attributes,q=H.attributes,G=0,Q=U.getAttributes();for(let Z in Q)if(Q[Z].location>=0){let pe=W[Z],ye=q[Z];if(ye===void 0&&(Z==="instanceMatrix"&&z.instanceMatrix&&(ye=z.instanceMatrix),Z==="instanceColor"&&z.instanceColor&&(ye=z.instanceColor)),pe===void 0||pe.attribute!==ye||ye&&pe.data!==ye.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function m(z,H,U,F){let W={},q=H.attributes,G=0,Q=U.getAttributes();for(let Z in Q)if(Q[Z].location>=0){let pe=q[Z];pe===void 0&&(Z==="instanceMatrix"&&z.instanceMatrix&&(pe=z.instanceMatrix),Z==="instanceColor"&&z.instanceColor&&(pe=z.instanceColor));let ye={};ye.attribute=pe,pe&&pe.data&&(ye.data=pe.data),W[Z]=ye,G++}r.attributes=W,r.attributesNum=G,r.index=F}function x(){let z=r.newAttributes;for(let H=0,U=z.length;H<U;H++)z[H]=0}function p(z){_(z,0)}function _(z,H){let U=r.newAttributes,F=r.enabledAttributes,W=r.attributeDivisors;U[z]=1,F[z]===0&&(s.enableVertexAttribArray(z),F[z]=1),W[z]!==H&&(s.vertexAttribDivisor(z,H),W[z]=H)}function M(){let z=r.newAttributes,H=r.enabledAttributes;for(let U=0,F=H.length;U<F;U++)H[U]!==z[U]&&(s.disableVertexAttribArray(U),H[U]=0)}function E(z,H,U,F,W,q,G){G===!0?s.vertexAttribIPointer(z,H,U,W,q):s.vertexAttribPointer(z,H,U,F,W,q)}function y(z,H,U,F){x();let W=F.attributes,q=U.getAttributes(),G=H.defaultAttributeValues;for(let Q in q){let Z=q[Q];if(Z.location>=0){let te=W[Q];if(te===void 0&&(Q==="instanceMatrix"&&z.instanceMatrix&&(te=z.instanceMatrix),Q==="instanceColor"&&z.instanceColor&&(te=z.instanceColor)),te!==void 0){let pe=te.normalized,ye=te.itemSize,J=e.get(te);if(J===void 0)continue;let $=J.buffer,Se=J.type,ze=J.bytesPerElement,Xe=Se===s.INT||Se===s.UNSIGNED_INT||te.gpuType===tu;if(te.isInterleavedBufferAttribute){let Pe=te.data,Je=Pe.isInterleavedBuffer===!0?Pe.stride:Pe.itemSize,It=te.offset;if(Pe.isInstancedInterleavedBuffer||Pe.isInstancedBufferAttribute){for(let et=0;et<Z.locationSize;et++)_(Z.location+et,Pe.meshPerAttribute);z.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let et=0;et<Z.locationSize;et++)p(Z.location+et);s.bindBuffer(s.ARRAY_BUFFER,$);for(let et=0;et<Z.locationSize;et++)E(Z.location+et,ye/Z.locationSize,Se,pe,Je*ze,(It+ye/Z.locationSize*et)*ze,Xe)}else{if(te.isInstancedBufferAttribute){for(let Pe=0;Pe<Z.locationSize;Pe++)_(Z.location+Pe,te.meshPerAttribute);z.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Pe=0;Pe<Z.locationSize;Pe++)p(Z.location+Pe);s.bindBuffer(s.ARRAY_BUFFER,$);for(let Pe=0;Pe<Z.locationSize;Pe++)E(Z.location+Pe,ye/Z.locationSize,Se,pe,ye*ze,ye/Z.locationSize*Pe*ze,Xe)}}else if(G!==void 0){let pe=G[Q];if(pe!==void 0)switch(pe.length){case 2:s.vertexAttrib2fv(Z.location,pe);break;case 3:s.vertexAttrib3fv(Z.location,pe);break;case 4:s.vertexAttrib4fv(Z.location,pe);break;default:s.vertexAttrib1fv(Z.location,pe)}}}}M()}function T(){I();for(let z in n){let H=n[z];for(let U in H){let F=H[U];for(let W in F){let q=F[W];for(let G in q)u(q[G].object),delete q[G];delete F[W]}}delete n[z]}}function A(z){if(n[z.id]===void 0)return;let H=n[z.id];for(let U in H){let F=H[U];for(let W in F){let q=F[W];for(let G in q)u(q[G].object),delete q[G];delete F[W]}}delete n[z.id]}function g(z){for(let H in n){let U=n[H];for(let F in U){let W=U[F];if(W[z.id]===void 0)continue;let q=W[z.id];for(let G in q)u(q[G].object),delete q[G];delete W[z.id]}}}function S(z){for(let H in n){let U=n[H],F=z.isInstancedMesh===!0?z.id:0,W=U[F];if(W!==void 0){for(let q in W){let G=W[q];for(let Q in G)u(G[Q].object),delete G[Q];delete W[q]}delete U[F],Object.keys(U).length===0&&delete n[H]}}}function I(){C(),a=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function ty(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ny(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(g){return!(g!==us&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let S=g===cs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==gi&&g!==ci&&!S&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(gt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),A=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:_,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:y,maxSamples:T,samples:A}}function iy(s){let e=this,t=null,n=0,i=!1,r=!1,a=new fi,o=new yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let m=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,_=s.get(d);if(!i||m===null||m.length===0||r&&!p)r?u(null):c();else{let M=r?0:n,E=M*4,y=_.clippingState||null;l.value=y,y=u(m,h,E,f);for(let T=0;T!==E;++T)y[T]=t[T];_.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,m){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let _=f+x*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<_)&&(p=new Float32Array(_));for(let E=0,y=f;E!==x;++E,y+=4)a.copy(d[E]).applyMatrix4(M,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var km=256,sy=3,ry=20,a0=256,o0=16,ay=3,oy=new B,ly=new St,qa=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=oy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(ly));let p=new Ha(n,i,u);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=m,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(km,hl(e))}_fromTexture(e,t){e.mapping===Zs||e.mapping===mr?this._setSize(e.image.length===0?km:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Vu(e,!1,!1),n=Math.log2(e)-sy;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=cy(),this._integrationMaterial=uy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/o0);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-ay)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(a0*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hy());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function cy(){return Za("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${a0}u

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
	`)}function uy(){return Za("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:o0}},`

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
	`)}function hy(){return Za("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ry}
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
	`)}function dy(s){let e=new WeakMap,t=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===il||f===sl)if(e.has(h)){let m=e.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let x=new pl(m.height);return x.fromEquirectangularTexture(s,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,m=f===il||f===sl,x=f===Zs||f===mr;if(m||x){let p=t.get(h),_=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return n===null&&(n=new qa(s)),p=m?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let M=h.image;return m&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new qa(s)),p=m?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,f){return f===il?h.mapping=Zs:f===sl&&(h.mapping=mr),h}function l(h){let f=0,m=6;for(let x=0;x<m;x++)h[x]!==void 0&&f++;return f===m}function c(h){let f=h.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function fy(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&gs("WebGLRenderer: "+n+" extension not supported."),i}}}function py(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(m){let x=m.attributes;for(let p in x)e.update(x[p],s.ARRAY_BUFFER)}function d(m){let x=m.index,p=m.attributes.position,_=0;if(p===void 0)return;let M=x!==null?x.count:p.count-1,E=p.count>=65535?Ia:Pa,y=new E(Math.ceil(M/3)*6,1),T=y.array;if(x!==null){let g=x.array;_=x.version;for(let S=0,I=0;S<M;S+=3){let C=g[S+0],z=g[S+1],H=g[S+2];T[I++]=C,T[I++]=z,T[I++]=z,T[I++]=H,T[I++]=H,T[I++]=C}}else{_=p.version;for(let g=0,S=0;g<M;g+=3){let I=g+0,C=g+1,z=g+2;T[S++]=I,T[S++]=C,T[S++]=C,T[S++]=z,T[S++]=z,T[S++]=I}}y.version=_;let A=r.get(m);A&&e.remove(A),r.set(m,y)}function h(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in i){let x=i[m].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function my(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){s.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(s.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let x=0;for(let p=0;p<f;p++)x+=h[p];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function gy(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:_t("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function _y(s,e,t){let n=new WeakMap,i=new Jt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let I=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],E=0;f===!0&&(E=1),m===!0&&(E=2),x===!0&&(E=3);let y=o.attributes.position.count*E,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*T*4*d),g=new Fo(A,y,T,d);g.type=ci,g.needsUpdate=!0;let S=E*4;for(let C=0;C<d;C++){let z=p[C],H=_[C],U=M[C],F=y*T*4*C;for(let W=0;W<z.count;W++){let q=W*S;f===!0&&(i.fromBufferAttribute(z,W),A[F+q+0]=i.x,A[F+q+1]=i.y,A[F+q+2]=i.z,A[F+q+3]=0),m===!0&&(i.fromBufferAttribute(H,W),A[F+q+4]=i.x,A[F+q+5]=i.y,A[F+q+6]=i.z,A[F+q+7]=0),x===!0&&(i.fromBufferAttribute(U,W),A[F+q+8]=i.x,A[F+q+9]=i.y,A[F+q+10]=i.z,A[F+q+11]=U.itemSize===4?i.w:1)}}h={count:d,texture:g,size:new be(y,T)},n.set(o,h),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function xy(s,e,t,n,i){let r=new WeakMap;function a(c){let u=i.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var vy={[fd]:"LINEAR_TONE_MAPPING",[pd]:"REINHARD_TONE_MAPPING",[md]:"CINEON_TONE_MAPPING",[zr]:"ACES_FILMIC_TONE_MAPPING",[_d]:"AGX_TONE_MAPPING",[xd]:"NEUTRAL_TONE_MAPPING",[gd]:"CUSTOM_TONE_MAPPING"};function yy(s,e,t,n,i,r){let a=new Ri(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Kt;u.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Rt([0,2,0,0,2,0],2));let d=new Fc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ge(u,d),f=new el(-1,1,1,-1,0,1),m=null,x=null,p=!1,_,M=null,E=[],y=!1,T=performance.now();this.setSize=function(A,g){a.setSize(A,g),o!==null&&o.setSize(A,g),l!==null&&l.setSize(A,g);for(let S=0;S<E.length;S++){let I=E[S];I.setSize&&I.setSize(A,g)}},this.setEffects=function(A){E=A,y=E.length>0&&E[0].isRenderPass===!0;let g=a.width,S=a.height;E.length>0&&o===null&&(o=new Ri(g,S,{type:cs,depthBuffer:!1,stencilBuffer:!1}),l=new Ri(g,S,{type:cs,depthBuffer:!1,stencilBuffer:!1}));let I=i===!0&&E.some(C=>C.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new qs(g,S),r===!0&&(c.format=ws,c.type=Hr)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let C=0;C<E.length;C++){let z=E[C];z.setSize&&z.setSize(g,S),I&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(A,g){if(p||A.toneMapping===As&&E.length===0)return!1;if(M=g,g!==null){let S=g.width,I=g.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return y===!1&&A.setRenderTarget(a),_=A.toneMapping,A.toneMapping=As,!0},this.hasRenderPass=function(){return y},this.end=function(A){A.toneMapping=_,p=!0;let g=performance.now(),S=(g-T)/1e3;T=g;let I=a,C=o;for(let z=0;z<E.length;z++){let H=E[z];H.enabled!==!1&&(H.render(A,C,I,S),H.needsSwap!==!1&&(I=C,C=C===o?l:o))}if(m!==A.outputColorSpace||x!==A.toneMapping){m=A.outputColorSpace,x=A.toneMapping,d.defines={},Ft.getTransfer(m)===Yt&&(d.defines.SRGB_TRANSFER="");let z=vy[x];z&&(d.defines[z]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,A.setRenderTarget(M),A.render(h,f),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var l0=new Fn,c0=new qs(1,1),u0=new Go(1),h0=new Fo,d0=new Cc,f0=new Ho,Hm=[],Gm=[],Vm=new Float32Array(16),Wm=new Float32Array(9),Xm=new Float32Array(4);function $a(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Hm[i];if(r===void 0&&(r=new Float32Array(i),Hm[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function On(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Bn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Wu(s,e){let t=Gm[e];t===void 0&&(t=new Int32Array(e),Gm[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function My(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Sy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;s.uniform2fv(this.addr,e),Bn(t,e)}}function by(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(On(t,e))return;s.uniform3fv(this.addr,e),Bn(t,e)}}function Ey(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;s.uniform4fv(this.addr,e),Bn(t,e)}}function Ty(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Bn(t,e)}else{if(On(t,n))return;Xm.set(n),s.uniformMatrix2fv(this.addr,!1,Xm),Bn(t,n)}}function Ay(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Bn(t,e)}else{if(On(t,n))return;Wm.set(n),s.uniformMatrix3fv(this.addr,!1,Wm),Bn(t,n)}}function wy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Bn(t,e)}else{if(On(t,n))return;Vm.set(n),s.uniformMatrix4fv(this.addr,!1,Vm),Bn(t,n)}}function Ry(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Cy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;s.uniform2iv(this.addr,e),Bn(t,e)}}function Py(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;s.uniform3iv(this.addr,e),Bn(t,e)}}function Iy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;s.uniform4iv(this.addr,e),Bn(t,e)}}function Ly(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Dy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;s.uniform2uiv(this.addr,e),Bn(t,e)}}function Ny(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;s.uniform3uiv(this.addr,e),Bn(t,e)}}function Uy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;s.uniform4uiv(this.addr,e),Bn(t,e)}}function Xu(s){return s.version===0&&(s.compareFunction=Cd,s.needsUpdate=!0),s}function Fy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Xu(c0):r=l0,t.setTexture2D(e||r,i)}function Oy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||d0,i)}function By(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Xu(u0):r=f0,t.setTextureCube(e||r,i)}function zy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||h0,i)}function ky(s){switch(s){case 5126:return My;case 35664:return Sy;case 35665:return by;case 35666:return Ey;case 35674:return Ty;case 35675:return Ay;case 35676:return wy;case 5124:case 35670:return Ry;case 35667:case 35671:return Cy;case 35668:case 35672:return Py;case 35669:case 35673:return Iy;case 5125:return Ly;case 36294:return Dy;case 36295:return Ny;case 36296:return Uy;case 35678:case 36198:case 36298:case 36306:case 35682:return Fy;case 35679:case 36299:case 36307:return Oy;case 35680:case 36300:case 36308:case 36293:return By;case 36289:case 36303:case 36311:case 36292:return zy}}function Hy(s,e){s.uniform1fv(this.addr,e)}function Gy(s,e){let t=$a(e,this.size,2);s.uniform2fv(this.addr,t)}function Vy(s,e){let t=$a(e,this.size,3);s.uniform3fv(this.addr,t)}function Wy(s,e){let t=$a(e,this.size,4);s.uniform4fv(this.addr,t)}function Xy(s,e){let t=$a(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function qy(s,e){let t=$a(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Yy(s,e){let t=$a(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Zy(s,e){s.uniform1iv(this.addr,e)}function $y(s,e){s.uniform2iv(this.addr,e)}function Jy(s,e){s.uniform3iv(this.addr,e)}function Ky(s,e){s.uniform4iv(this.addr,e)}function Qy(s,e){s.uniform1uiv(this.addr,e)}function jy(s,e){s.uniform2uiv(this.addr,e)}function e2(s,e){s.uniform3uiv(this.addr,e)}function t2(s,e){s.uniform4uiv(this.addr,e)}function n2(s,e,t){let n=this.cache,i=e.length,r=Wu(t,i);On(n,r)||(s.uniform1iv(this.addr,r),Bn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Xu(c0):a=l0;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function i2(s,e,t){let n=this.cache,i=e.length,r=Wu(t,i);On(n,r)||(s.uniform1iv(this.addr,r),Bn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||d0,r[a])}function s2(s,e,t){let n=this.cache,i=e.length,r=Wu(t,i);On(n,r)||(s.uniform1iv(this.addr,r),Bn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Xu(u0):a=f0;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function r2(s,e,t){let n=this.cache,i=e.length,r=Wu(t,i);On(n,r)||(s.uniform1iv(this.addr,r),Bn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||h0,r[a])}function a2(s){switch(s){case 5126:return Hy;case 35664:return Gy;case 35665:return Vy;case 35666:return Wy;case 35674:return Xy;case 35675:return qy;case 35676:return Yy;case 5124:case 35670:return Zy;case 35667:case 35671:return $y;case 35668:case 35672:return Jy;case 35669:case 35673:return Ky;case 5125:return Qy;case 36294:return jy;case 36295:return e2;case 36296:return t2;case 35678:case 36198:case 36298:case 36306:case 35682:return n2;case 35679:case 36299:case 36307:return i2;case 35680:case 36300:case 36308:case 36293:return s2;case 36289:case 36303:case 36311:case 36292:return r2}}var Zd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ky(t.type)}},$d=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=a2(t.type)}},Jd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Xd=/(\w+)(\])?(\[|\.)?/g;function qm(s,e){s.seq.push(e),s.map[e.id]=e}function o2(s,e,t){let n=s.name,i=n.length;for(Xd.lastIndex=0;;){let r=Xd.exec(n),a=Xd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){qm(t,c===void 0?new Zd(o,s,e):new $d(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new Jd(o),qm(t,d)),t=d}}}var Xa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);o2(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Ym(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var l2=37297,c2=0;function u2(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Zm=new yt;function h2(s){Ft._getMatrix(Zm,Ft.workingColorSpace,s);let e=`mat3( ${Zm.elements.map(t=>t.toFixed(4))} )`;switch(Ft.getTransfer(s)){case Do:return[e,"LinearTransferOETF"];case Yt:return[e,"sRGBTransferOETF"];default:return gt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function $m(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+u2(s.getShaderSource(e),o)}else return r}function d2(s,e){let t=h2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var f2={[fd]:"Linear",[pd]:"Reinhard",[md]:"Cineon",[zr]:"ACESFilmic",[_d]:"AgX",[xd]:"Neutral",[gd]:"Custom"};function p2(s,e){let t=f2[e];return t===void 0?(gt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Hu=new B;function m2(){Ft.getLuminanceCoefficients(Hu);let s=Hu.x.toFixed(4),e=Hu.y.toFixed(4),t=Hu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fl).join(`
`)}function _2(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function x2(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function fl(s){return s!==""}function Jm(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Km(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var v2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kd(s){return s.replace(v2,y2)}function y2(s,e){let t=Ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Kd(t)}var M2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qm(s){return s.replace(M2,S2)}function S2(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function jm(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var b2={[nl]:"SHADOWMAP_TYPE_PCF",[Ga]:"SHADOWMAP_TYPE_VSM"};function E2(s){return b2[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var T2={[mr]:"ENVMAP_MODE_REFRACTION"};function A2(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":T2[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var w2={[dd]:"ENVMAP_BLENDING_MULTIPLY",[fm]:"ENVMAP_BLENDING_MIX",[pm]:"ENVMAP_BLENDING_ADD"};function R2(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":w2[s.combine]||"ENVMAP_BLENDING_NONE"}function C2(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=E2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=A2(t),d=R2(t),h=g2(t),f=_2(r),m=i.createProgram(),x,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(fl).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(fl).join(`
`),p.length>0&&(p+=`
`)):(x=[jm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fl).join(`
`),p=[jm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==As?"#define TONE_MAPPING":"",t.toneMapping!==As?Ct.tonemapping_pars_fragment:"",t.toneMapping!==As?p2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,d2("linearToOutputTexel",t.outputColorSpace),m2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fl).join(`
`)),a=Kd(a),a=Jm(a,t),a=Km(a,t),o=Kd(o),o=Jm(o,t),o=Km(o,t),a=Qm(a),o=Qm(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Id?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=_+x+a,E=_+p+o,y=Ym(i,i.VERTEX_SHADER,M),T=Ym(i,i.FRAGMENT_SHADER,E);i.attachShader(m,y),i.attachShader(m,T),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function A(C){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(m)||"",H=i.getShaderInfoLog(y)||"",U=i.getShaderInfoLog(T)||"",F=z.trim(),W=H.trim(),q=U.trim(),G=!0,Q=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,y,T);else{let Z=$m(i,y,"vertex"),te=$m(i,T,"fragment");_t("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+Z+`
`+te)}else F!==""?gt("WebGLProgram: Program Info Log:",F):(W===""||q==="")&&(Q=!1);Q&&(C.diagnostics={runnable:G,programLog:F,vertexShader:{log:W,prefix:x},fragmentShader:{log:q,prefix:p}})}i.deleteShader(y),i.deleteShader(T),g=new Xa(i,m),S=x2(i,m)}let g;this.getUniforms=function(){return g===void 0&&A(this),g};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(m,l2)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c2++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=T,this}var P2=0,Qd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new jd(e),t.set(e,n)),n}},jd=class{constructor(e){this.id=P2++,this.code=e,this.usedTimes=0}};function I2(s){return s===gr||s===cl||s===ul}function L2(s,e,t,n,i,r){let a=new Oo,o=new Qd,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,S,I,C,z,H){let U=C.fog,F=z.geometry,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,G=e.get(g.envMap||W,q),Q=h[g.type],Z=n.precision;g.precision!==null&&(Z=n.getMaxPrecision(g.precision),Z!==g.precision&&gt("WebGLProgram.getParameters:",g.precision,"not supported, using",Z,"instead."));let te=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,pe=te!==void 0?te.length:0,ye=0;F.morphAttributes.position!==void 0&&(ye=1),F.morphAttributes.normal!==void 0&&(ye=2),F.morphAttributes.color!==void 0&&(ye=3);let J,$,Se,ze;if(Q){let Oe=Cs[Q];J=Oe.vertexShader,$=Oe.fragmentShader}else{J=g.vertexShader,$=g.fragmentShader;let Oe=o.getVertexShaderStage(g),xt=o.getFragmentShaderStage(g);o.update(g,Oe,xt),Se=Oe.id,ze=xt.id}let Xe=s.getRenderTarget(),Pe=s.state.buffers.depth.getReversed(),Je=z.isInstancedMesh===!0,It=z.isBatchedMesh===!0,et=!!g.map,me=!!g.matcap,re=!!G,X=re&&G.isPMREMTexture===!0,ce=!!g.aoMap,ae=!!g.lightMap,we=!!g.bumpMap&&g.wireframe===!1,xe=!!g.normalMap,Fe=!!g.displacementMap,We=!!g.emissiveMap,Ke=!!g.metalnessMap,ot=!!g.roughnessMap,rt=g.anisotropy>0,k=g.clearcoat>0,zt=g.diffuseRoughness>0,bt=g.dispersion>0,At=g.retroreflectivity>0,Te=g.iridescence>0,Vt=g.sheen>0,nt=g.transmission>0,at=rt&&!!g.anisotropyMap,L=k&&!!g.clearcoatMap,b=k&&!!g.clearcoatNormalMap,Y=k&&!!g.clearcoatRoughnessMap,ge=zt&&!!g.diffuseRoughnessMap,le=Te&&!!g.iridescenceMap,Ie=Te&&!!g.iridescenceThicknessMap,Le=Vt&&!!g.sheenColorMap,j=Vt&&!!g.sheenRoughnessMap,ne=!!g.specularMap,Re=!!g.specularColorMap,Ye=!!g.specularIntensityMap,O=nt&&!!g.transmissionMap,ie=nt&&!!g.thicknessMap,de=!!g.gradientMap,Me=!!g.alphaMap,Ne=g.alphaTest>0,Ee=!!g.alphaHash,tt=!!g.extensions,ue=As;g.toneMapped&&(Xe===null||Xe.isXRRenderTarget===!0)&&(ue=s.toneMapping);let ct=X?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,qe={shaderID:Q,shaderType:g.type,shaderName:g.name,vertexShader:J,fragmentShader:$,defines:g.defines,customVertexShaderID:Se,customFragmentShaderID:ze,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Z,batching:It,batchingColor:It&&z._colorsTexture!==null,instancing:Je,instancingColor:Je&&z.instanceColor!==null,instancingMorph:Je&&z.morphTexture!==null,outputColorSpace:Xe===null?s.outputColorSpace:Xe.isXRRenderTarget===!0?Xe.texture.colorSpace:Ft.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:et,matcap:me,envMap:re,envMapMode:re&&G.mapping,envMapPMREM:X,envMapMaxLod:X?ct.length-1:null,envMapSize:X?ct[0].width:null,aoMap:ce,lightMap:ae,bumpMap:we,normalMap:xe,displacementMap:Fe,emissiveMap:We,normalMapObjectSpace:xe&&g.normalMapType===_m,normalMapTangentSpace:xe&&g.normalMapType===Bu,packedNormalMap:xe&&g.normalMapType===Bu&&I2(g.normalMap.format),metalnessMap:Ke,roughnessMap:ot,anisotropy:rt,anisotropyMap:at,clearcoat:k,clearcoatMap:L,clearcoatNormalMap:b,clearcoatRoughnessMap:Y,diffuseRoughness:zt,diffuseRoughnessMap:ge,dispersion:bt,retroreflection:At,iridescence:Te,iridescenceMap:le,iridescenceThicknessMap:Ie,sheen:Vt,sheenColorMap:Le,sheenRoughnessMap:j,specularMap:ne,specularColorMap:Re,specularIntensityMap:Ye,transmission:nt,transmissionMap:O,thicknessMap:ie,gradientMap:de,opaque:g.transparent===!1&&g.blending===Va&&g.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ne,alphaHash:Ee,combine:g.combine,mapUv:et&&f(g.map.channel),aoMapUv:ce&&f(g.aoMap.channel),lightMapUv:ae&&f(g.lightMap.channel),bumpMapUv:we&&f(g.bumpMap.channel),normalMapUv:xe&&f(g.normalMap.channel),displacementMapUv:Fe&&f(g.displacementMap.channel),emissiveMapUv:We&&f(g.emissiveMap.channel),metalnessMapUv:Ke&&f(g.metalnessMap.channel),roughnessMapUv:ot&&f(g.roughnessMap.channel),anisotropyMapUv:at&&f(g.anisotropyMap.channel),clearcoatMapUv:L&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:le&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(g.sheenRoughnessMap.channel),specularMapUv:ne&&f(g.specularMap.channel),specularColorMapUv:Re&&f(g.specularColorMap.channel),specularIntensityMapUv:Ye&&f(g.specularIntensityMap.channel),transmissionMapUv:O&&f(g.transmissionMap.channel),thicknessMapUv:ie&&f(g.thicknessMap.channel),alphaMapUv:Me&&f(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(xe||rt),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!F.attributes.uv&&(et||Me),fog:!!U,useFog:g.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&xe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Pe,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:ye,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:ue,decodeVideoTexture:et&&g.map.isVideoTexture===!0&&Ft.getTransfer(g.map.colorSpace)===Yt,decodeVideoTextureEmissive:We&&g.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(g.emissiveMap.colorSpace)===Yt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===mi,flipSided:g.side===li,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:tt&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&g.extensions.multiDraw===!0||It)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function x(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)S.push(I),S.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(p(S,g),_(S,g)),S.push(g.customProgramCacheKey),S.join()}function p(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function _(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let S=h[g.type],I;if(S){let C=Cs[S];I=Nm.clone(C.uniforms)}else I=g.uniforms;return I}function E(g,S){let I=u.get(S);return I!==void 0?++I.usedTimes:(I=new C2(s,S,g,i),c.push(I),u.set(S,I)),I}function y(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function T(g){o.remove(g)}function A(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:M,acquireProgram:E,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:A}}function D2(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function N2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function e0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function t0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,m,x,p,_){let M=s[e];return M===void 0?(M={id:h.id,object:h,geometry:f,material:m,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:p,group:_},s[e]=M):(M.id=h.id,M.object=h,M.geometry=f,M.material=m,M.materialVariant=a(h),M.groupOrder=x,M.renderOrder=h.renderOrder,M.z=p,M.group=_),e++,M}function l(h,f,m,x,p,_,M){M.reversedDepth===!0&&(p=-p);let E=o(h,f,m,x,p,_);m.transmission>0?n.push(E):m.transparent===!0?i.push(E):t.push(E)}function c(h,f,m,x,p,_){let M=o(h,f,m,x,p,_);m.transmission>0?n.unshift(M):m.transparent===!0?i.unshift(M):t.unshift(M)}function u(h,f){t.length>1&&t.sort(h||N2),n.length>1&&n.sort(f||e0),i.length>1&&i.sort(f||e0)}function d(){for(let h=e,f=s.length;h<f;h++){let m=s[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:u}}function U2(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new t0,s.set(n,[a])):i>=r.length?(a=new t0,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function F2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new St};break;case"SpotLight":t={position:new B,direction:new B,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new St,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new St,groundColor:new St};break;case"RectAreaLight":t={color:new St,position:new B,halfWidth:new B,halfHeight:new B};break}return s[e.id]=t,t}}}function O2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var B2=0;function z2(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function k2(s){let e=new F2,t=O2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,r=new kt,a=new kt;function o(c){let u=0,d=0,h=0,f=0,m=0,x=0,p=0,_=0,M=0,E=0,y=0,T=0,A=0,g=0,S=0,I=0;c.sort(z2);for(let z=0,H=c.length;z<H;z++){let U=c[z],F=U.color,W=U.intensity,q=U.distance,G=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===gr?G=U.shadow.map.texture:G=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=F.r*W,d+=F.g*W,h+=F.b*W;else if(U.isSunLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Z=U.shadow,te=t.get(U);te.shadowIntensity=Z.intensity,te.shadowBias=Z.bias,te.shadowNormalBias=Z.normalBias,te.shadowRadius=Z.radius,te.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[m]=te,n.sunShadowMap[m]=G;let pe=Z.getViewportCount();for(let ye=0;ye<pe;ye++)n.sunShadowMatrix[x+ye]=Z.getMatrix(ye),n.sunShadowCascade[x+ye]=Z._cascadeData[ye];x+=pe,m++}n.sun[f]=Q,f++}else if(U.isDirectionalLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Z=U.shadow,te=t.get(U);te.shadowIntensity=Z.intensity,te.shadowBias=Z.bias,te.shadowNormalBias=Z.normalBias,te.shadowRadius=Z.radius,te.shadowMapSize=Z.mapSize,n.directionalShadow[p]=te,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=U.shadow.matrix,T++}n.directional[p]=Q,p++}else if(U.isSpotLight){let Q=e.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(F).multiplyScalar(W),Q.distance=q,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,n.spot[M]=Q;let Z=U.shadow;if(U.map&&(n.spotLightMap[S]=U.map,S++,Z.updateMatrices(U),U.castShadow&&I++),n.spotLightMatrix[M]=Z.matrix,U.castShadow){let te=t.get(U);te.shadowIntensity=Z.intensity,te.shadowBias=Z.bias,te.shadowNormalBias=Z.normalBias,te.shadowRadius=Z.radius,te.shadowMapSize=Z.mapSize,n.spotShadow[M]=te,n.spotShadowMap[M]=G,g++}M++}else if(U.isRectAreaLight){let Q=e.get(U);Q.color.copy(F).multiplyScalar(W),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),n.rectArea[E]=Q,E++}else if(U.isPointLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){let Z=U.shadow,te=t.get(U);te.shadowIntensity=Z.intensity,te.shadowBias=Z.bias,te.shadowNormalBias=Z.normalBias,te.shadowRadius=Z.radius,te.shadowMapSize=Z.mapSize,te.shadowCameraNear=Z.camera.near,te.shadowCameraFar=Z.camera.far,n.pointShadow[_]=te,n.pointShadowMap[_]=G,n.pointShadowMatrix[_]=U.shadow.matrix,A++}n.point[_]=Q,_++}else if(U.isHemisphereLight){let Q=e.get(U);Q.skyColor.copy(U.color).multiplyScalar(W),Q.groundColor.copy(U.groundColor).multiplyScalar(W),n.hemi[y]=Q,y++}}E>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let C=n.hash;(C.sunLength!==f||C.directionalLength!==p||C.pointLength!==_||C.spotLength!==M||C.rectAreaLength!==E||C.hemiLength!==y||C.numSunShadows!==m||C.numDirectionalShadows!==T||C.numPointShadows!==A||C.numSpotShadows!==g||C.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=p,n.spot.length=M,n.rectArea.length=E,n.point.length=_,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,C.sunLength=f,C.directionalLength=p,C.pointLength=_,C.spotLength=M,C.rectAreaLength=E,C.hemiLength=y,C.numSunShadows=m,C.numDirectionalShadows=T,C.numPointShadows=A,C.numSpotShadows=g,C.numSpotMaps=S,n.version=B2++)}function l(c,u){let d=0,h=0,f=0,m=0,x=0,p=0,_=u.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let y=c[M];if(y.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(_),d++}else if(y.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(_),h++}else if(y.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(_),T.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(_),m++}else if(y.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(_),a.identity(),r.copy(y.matrixWorld),r.premultiply(_),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(_),f++}else if(y.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(_),p++}}}return{setup:o,setupView:l,state:n}}function n0(s){let e=new k2(s),t=[],n=[],i=[];function r(d){u.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function H2(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new n0(s),e.set(i,[o])):r>=a.length?(o=new n0(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var G2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V2=`uniform sampler2D shadow_pass;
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
}`,W2=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],X2=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],i0=new kt,dl=new B,qd=new B;function q2(s,e,t){let n=new lr,i=new be,r=new be,a=new Jt,o=new Oc,l=new Bc,c={},u=t.maxTextureSize,d={[pr]:li,[li]:pr,[mi]:mi},h=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:G2,fragmentShader:V2}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new Kt;m.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ge(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nl;let _=this.type;this.render=function(A,g,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===Zp&&(gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nl);let I=s.getRenderTarget(),C=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),H=s.state;H.setBlending(Or),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let U=_!==this.type;U&&g.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(W=>W.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,W=A.length;F<W;F++){let q=A[F],G=q.shadow;if(G===void 0){gt("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let Q=G.getFrameExtents();i.multiply(Q),r.copy(G.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/Q.x),i.x=r.x*Q.x,G.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/Q.y),i.y=r.y*Q.y,G.mapSize.y=r.y));let Z=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Z,G.map===null||U===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ga){if(q.isPointLight){gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ri(i.x,i.y,{format:gr,type:cs,minFilter:ai,magFilter:ai,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new qs(i.x,i.y,ci),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=_s,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=vn,G.map.depthTexture.magFilter=vn}else q.isPointLight?(G.map=new pl(i.x),G.map.depthTexture=new Go(i.x,ls)):(G.map=new Ri(i.x,i.y),G.map.depthTexture=new qs(i.x,i.y,ls)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=_s,this.type===nl?(G.map.depthTexture.compareFunction=Z?Rd:wd,G.map.depthTexture.minFilter=ai,G.map.depthTexture.magFilter=ai):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=vn,G.map.depthTexture.magFilter=vn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);let te=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,S);let pe=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let ye=0;ye<te;ye++){let J=G.getCamera(ye);if(q.isPointLight){let $=G.camera,Se=G.matrix,ze=q.distance||$.far;ze!==$.far&&($.far=ze,$.updateProjectionMatrix()),dl.setFromMatrixPosition(q.matrixWorld),$.position.copy(dl),qd.copy($.position),qd.add(W2[ye]),$.up.copy(X2[ye]),$.lookAt(qd),$.updateMatrixWorld(),Se.makeTranslation(-dl.x,-dl.y,-dl.z),i0.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),G._frustum.setFromProjectionMatrix(i0,$.coordinateSystem,$.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,ye),s.clear();else{ye===0&&(s.setRenderTarget(G.map),s.clear());let $=G.getViewport(ye);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),H.viewport(a)}n=G.getFrustum(ye),y(g,S,J,q,pe,this.type)}G.isPointLightShadow!==!0&&this.type===Ga&&M(G,S),G.needsUpdate=!1}_=this.type,p.needsUpdate=!1,s.setRenderTarget(I,C,z)};function M(A,g){let S=e.update(x);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new Ri(i.x,i.y,{format:gr,type:cs}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(g,null,S,h,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(g,null,S,f,x,null)}function E(A,g,S,I){let C=null,z=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(z!==void 0)C=z;else if(C=S.isPointLight===!0?l:o,s.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let H=C.uuid,U=g.uuid,F=c[H];F===void 0&&(F={},c[H]=F);let W=F[U];W===void 0&&(W=C.clone(),F[U]=W,g.addEventListener("dispose",T)),C=W}if(C.visible=g.visible,C.wireframe=g.wireframe,I===Ga?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:d[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let H=s.properties.get(C);H.light=S}return C}function y(A,g,S,I,C,z){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&z===Ga)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);let F=e.update(A),W=A.material;if(Array.isArray(W)){let q=F.groups;for(let G=0,Q=q.length;G<Q;G++){let Z=q[G],te=W[Z.materialIndex];if(te&&te.visible){let pe=E(A,te,I,z);A.onBeforeShadow(s,A,g,S,F,pe,Z),s.renderBufferDirect(S,null,F,pe,A,Z),A.onAfterShadow(s,A,g,S,F,pe,Z)}}}else if(W.visible){let q=E(A,W,I,z);A.onBeforeShadow(s,A,g,S,F,q,null),s.renderBufferDirect(S,null,F,q,A,null),A.onAfterShadow(s,A,g,S,F,q,null)}}let U=A.children;for(let F=0,W=U.length;F<W;F++)y(U[F],g,S,I,C,z)}function T(A){A.target.removeEventListener("dispose",T);for(let S in c){let I=c[S],C=A.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function Y2(s,e){function t(){let O=!1,ie=new Jt,de=null,Me=new Jt(0,0,0,0);return{setMask:function(Ne){de!==Ne&&!O&&(s.colorMask(Ne,Ne,Ne,Ne),de=Ne)},setLocked:function(Ne){O=Ne},setClear:function(Ne,Ee,tt,ue,ct){ct===!0&&(Ne*=ue,Ee*=ue,tt*=ue),ie.set(Ne,Ee,tt,ue),Me.equals(ie)===!1&&(s.clearColor(Ne,Ee,tt,ue),Me.copy(ie))},reset:function(){O=!1,de=null,Me.set(-1,0,0,0)}}}function n(){let O=!1,ie=!1,de=null,Me=null,Ne=null;return{setReversed:function(Ee){if(ie!==Ee){let tt=e.get("EXT_clip_control");Ee?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),ie=Ee;let ue=Ne;Ne=null,this.setClear(ue)}},getReversed:function(){return ie},setTest:function(Ee){Ee?Pe(s.DEPTH_TEST):Je(s.DEPTH_TEST)},setMask:function(Ee){de!==Ee&&!O&&(s.depthMask(Ee),de=Ee)},setFunc:function(Ee){if(ie&&(Ee=wm[Ee]),Me!==Ee){switch(Ee){case _c:s.depthFunc(s.NEVER);break;case xc:s.depthFunc(s.ALWAYS);break;case vc:s.depthFunc(s.LESS);break;case ba:s.depthFunc(s.LEQUAL);break;case yc:s.depthFunc(s.EQUAL);break;case Mc:s.depthFunc(s.GEQUAL);break;case Sc:s.depthFunc(s.GREATER);break;case bc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Me=Ee}},setLocked:function(Ee){O=Ee},setClear:function(Ee){Ne!==Ee&&(Ne=Ee,ie&&(Ee=1-Ee),s.clearDepth(Ee))},reset:function(){O=!1,de=null,Me=null,Ne=null,ie=!1}}}function i(){let O=!1,ie=null,de=null,Me=null,Ne=null,Ee=null,tt=null,ue=null,ct=null;return{setTest:function(qe){O||(qe?Pe(s.STENCIL_TEST):Je(s.STENCIL_TEST))},setMask:function(qe){ie!==qe&&!O&&(s.stencilMask(qe),ie=qe)},setFunc:function(qe,Oe,xt){(de!==qe||Me!==Oe||Ne!==xt)&&(s.stencilFunc(qe,Oe,xt),de=qe,Me=Oe,Ne=xt)},setOp:function(qe,Oe,xt){(Ee!==qe||tt!==Oe||ue!==xt)&&(s.stencilOp(qe,Oe,xt),Ee=qe,tt=Oe,ue=xt)},setLocked:function(qe){O=qe},setClear:function(qe){ct!==qe&&(s.clearStencil(qe),ct=qe)},reset:function(){O=!1,ie=null,de=null,Me=null,Ne=null,Ee=null,tt=null,ue=null,ct=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,m=[],x=null,p=!1,_=null,M=null,E=null,y=null,T=null,A=null,g=null,S=new St(0,0,0),I=0,C=!1,z=null,H=null,U=null,F=null,W=null,q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,Z=s.getParameter(s.VERSION);Z.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Z)[1]),G=Q>=1):Z.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),G=Q>=2);let te=null,pe={},ye=s.getParameter(s.SCISSOR_BOX),J=s.getParameter(s.VIEWPORT),$=new Jt().fromArray(ye),Se=new Jt().fromArray(J);function ze(O,ie,de,Me){let Ne=new Uint8Array(4),Ee=s.createTexture();s.bindTexture(O,Ee),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let tt=0;tt<de;tt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(ie,0,s.RGBA,1,1,Me,0,s.RGBA,s.UNSIGNED_BYTE,Ne):s.texImage2D(ie+tt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ne);return Ee}let Xe={};Xe[s.TEXTURE_2D]=ze(s.TEXTURE_2D,s.TEXTURE_2D,1),Xe[s.TEXTURE_CUBE_MAP]=ze(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xe[s.TEXTURE_2D_ARRAY]=ze(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Xe[s.TEXTURE_3D]=ze(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Pe(s.DEPTH_TEST),a.setFunc(ba),xe(!1),Fe(od),Pe(s.CULL_FACE),ae(Or);function Pe(O){u[O]!==!0&&(s.enable(O),u[O]=!0)}function Je(O){u[O]!==!1&&(s.disable(O),u[O]=!1)}function It(O,ie){return O===s.FRAMEBUFFER?h[s.DRAW_FRAMEBUFFER]===ie&&h[s.READ_FRAMEBUFFER]===ie?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ie),h[s.DRAW_FRAMEBUFFER]=ie,h[s.READ_FRAMEBUFFER]=ie,!0):h[O]===ie?!1:(s.bindFramebuffer(O,ie),h[O]=ie,!0)}function et(O){return O===s.FRAMEBUFFER&&(O=s.DRAW_FRAMEBUFFER),h[O]||null}function me(O,ie){let de=m,Me=!1;if(O){de=f.get(ie),de===void 0&&(de=[],f.set(ie,de));let Ne=O.textures;if(de.length!==Ne.length||de[0]!==s.COLOR_ATTACHMENT0){for(let Ee=0,tt=Ne.length;Ee<tt;Ee++)de[Ee]=s.COLOR_ATTACHMENT0+Ee;de.length=Ne.length,Me=!0}}else de[0]!==s.BACK&&(de[0]=s.BACK,Me=!0);Me&&s.drawBuffers(de)}function re(O){return x!==O?(s.useProgram(O),x=O,!0):!1}let X={[Br]:s.FUNC_ADD,[Jp]:s.FUNC_SUBTRACT,[Kp]:s.FUNC_REVERSE_SUBTRACT};X[Qp]=s.MIN,X[jp]=s.MAX;let ce={[em]:s.ZERO,[tm]:s.ONE,[nm]:s.SRC_COLOR,[ud]:s.SRC_ALPHA,[lm]:s.SRC_ALPHA_SATURATE,[am]:s.DST_COLOR,[sm]:s.DST_ALPHA,[im]:s.ONE_MINUS_SRC_COLOR,[hd]:s.ONE_MINUS_SRC_ALPHA,[om]:s.ONE_MINUS_DST_COLOR,[rm]:s.ONE_MINUS_DST_ALPHA,[cm]:s.CONSTANT_COLOR,[um]:s.ONE_MINUS_CONSTANT_COLOR,[hm]:s.CONSTANT_ALPHA,[dm]:s.ONE_MINUS_CONSTANT_ALPHA};function ae(O,ie,de,Me,Ne,Ee,tt,ue,ct,qe){if(O===Or){p===!0&&(Je(s.BLEND),p=!1);return}if(p===!1&&(Pe(s.BLEND),p=!0),O!==$p){if(O!==_||qe!==C){if((M!==Br||T!==Br)&&(s.blendEquation(s.FUNC_ADD),M=Br,T=Br),qe)switch(O){case Va:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yi:s.blendFunc(s.ONE,s.ONE);break;case ld:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case cd:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:_t("WebGLState: Invalid blending: ",O);break}else switch(O){case Va:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ld:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cd:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",O);break}E=null,y=null,A=null,g=null,S.set(0,0,0),I=0,_=O,C=qe}return}Ne=Ne||ie,Ee=Ee||de,tt=tt||Me,(ie!==M||Ne!==T)&&(s.blendEquationSeparate(X[ie],X[Ne]),M=ie,T=Ne),(de!==E||Me!==y||Ee!==A||tt!==g)&&(s.blendFuncSeparate(ce[de],ce[Me],ce[Ee],ce[tt]),E=de,y=Me,A=Ee,g=tt),(ue.equals(S)===!1||ct!==I)&&(s.blendColor(ue.r,ue.g,ue.b,ct),S.copy(ue),I=ct),_=O,C=!1}function we(O,ie){O.side===mi?Je(s.CULL_FACE):Pe(s.CULL_FACE);let de=O.side===li;ie&&(de=!de),xe(de),O.blending===Va&&O.transparent===!1?ae(Or):ae(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Me=O.stencilWrite;o.setTest(Me),Me&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ke(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Pe(s.SAMPLE_ALPHA_TO_COVERAGE):Je(s.SAMPLE_ALPHA_TO_COVERAGE)}function xe(O){z!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),z=O)}function Fe(O){O!==qp?(Pe(s.CULL_FACE),O!==H&&(O===od?s.cullFace(s.BACK):O===Yp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Je(s.CULL_FACE),H=O}function We(O){O!==U&&(G&&s.lineWidth(O),U=O)}function Ke(O,ie,de){O?(Pe(s.POLYGON_OFFSET_FILL),(F!==ie||W!==de)&&(F=ie,W=de,a.getReversed()&&(ie=-ie,de=-de),s.polygonOffset(ie,de))):Je(s.POLYGON_OFFSET_FILL)}function ot(O){O?Pe(s.SCISSOR_TEST):Je(s.SCISSOR_TEST)}function rt(O){O===void 0&&(O=s.TEXTURE0+q-1),te!==O&&(s.activeTexture(O),te=O)}function k(O,ie,de){de===void 0&&(te===null?de=s.TEXTURE0+q-1:de=te);let Me=pe[de];Me===void 0&&(Me={type:void 0,texture:void 0},pe[de]=Me),(Me.type!==O||Me.texture!==ie)&&(te!==de&&(s.activeTexture(de),te=de),s.bindTexture(O,ie||Xe[O]),Me.type=O,Me.texture=ie)}function zt(){let O=pe[te];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function bt(){try{s.compressedTexImage2D(...arguments)}catch(O){_t("WebGLState:",O)}}function At(){try{s.compressedTexImage3D(...arguments)}catch(O){_t("WebGLState:",O)}}function Te(){try{s.texSubImage2D(...arguments)}catch(O){_t("WebGLState:",O)}}function Vt(){try{s.texSubImage3D(...arguments)}catch(O){_t("WebGLState:",O)}}function nt(){try{s.compressedTexSubImage2D(...arguments)}catch(O){_t("WebGLState:",O)}}function at(){try{s.compressedTexSubImage3D(...arguments)}catch(O){_t("WebGLState:",O)}}function L(){try{s.texStorage2D(...arguments)}catch(O){_t("WebGLState:",O)}}function b(){try{s.texStorage3D(...arguments)}catch(O){_t("WebGLState:",O)}}function Y(){try{s.texImage2D(...arguments)}catch(O){_t("WebGLState:",O)}}function ge(){try{s.texImage3D(...arguments)}catch(O){_t("WebGLState:",O)}}function le(O){return d[O]!==void 0?d[O]:s.getParameter(O)}function Ie(O,ie){d[O]!==ie&&(s.pixelStorei(O,ie),d[O]=ie)}function Le(O){$.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),$.copy(O))}function j(O){Se.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),Se.copy(O))}function ne(O,ie){let de=c.get(ie);de===void 0&&(de=new WeakMap,c.set(ie,de));let Me=de.get(O);Me===void 0&&(Me=s.getUniformBlockIndex(ie,O.name),s.uniformBlockBinding(ie,Me,Me),de.set(O,Me))}function Re(O,ie,de){let Ne=c.get(ie).get(O);l[Ne]!==de&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ne,de),l[Ne]=de)}function Ye(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},te=null,pe={},h={},l={},f=new WeakMap,m=[],x=null,p=!1,_=null,M=null,E=null,y=null,T=null,A=null,g=null,S=new St(0,0,0),I=0,C=!1,z=null,H=null,U=null,F=null,W=null,$.set(0,0,s.canvas.width,s.canvas.height),Se.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Pe,disable:Je,bindFramebuffer:It,getBoundFramebuffer:et,drawBuffers:me,useProgram:re,setBlending:ae,setMaterial:we,setFlipSided:xe,setCullFace:Fe,setLineWidth:We,setPolygonOffset:Ke,setScissorTest:ot,activeTexture:rt,bindTexture:k,unbindTexture:zt,compressedTexImage2D:bt,compressedTexImage3D:At,texImage2D:Y,texImage3D:ge,pixelStorei:Ie,getParameter:le,updateUBOMapping:ne,uniformBlockBinding:Re,texStorage2D:L,texStorage3D:b,texSubImage2D:Te,texSubImage3D:Vt,compressedTexSubImage2D:nt,compressedTexSubImage3D:at,scissor:Le,viewport:j,reset:Ye}}function Z2(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,u=new WeakMap,d=new Set,h,f=new WeakMap,m=new Set,x=new FinalizationRegistry(L=>m.delete(L)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,b){return p?new OffscreenCanvas(L,b):No("canvas")}function M(L,b,Y){let ge=1,le=at(L);if((le.width>Y||le.height>Y)&&(ge=Y/Math.max(le.width,le.height)),ge<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Ie=Math.floor(ge*le.width),Le=Math.floor(ge*le.height);h===void 0&&(h=_(Ie,Le));let j=b?_(Ie,Le):h;return j.width=Ie,j.height=Le,j.getContext("2d").drawImage(L,0,0,Ie,Le),gt("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Ie+"x"+Le+")."),j}else return"data"in L&&gt("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),L;return L}function E(L){return L.type===ci&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function y(L){s.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(L,b,Y,ge,le,Ie=!1){if(L!==null){if(s[L]!==void 0)return s[L];gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Le;ge&&(Le=e.get("EXT_texture_norm16"),Le||gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===s.RED&&(Y===s.FLOAT&&(j=s.R32F),Y===s.HALF_FLOAT&&(j=s.R16F),Y===s.UNSIGNED_BYTE&&(j=s.R8),Y===s.UNSIGNED_SHORT&&Le&&(j=Le.R16_EXT),Y===s.SHORT&&Le&&(j=Le.R16_SNORM_EXT)),b===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(j=s.R8UI),Y===s.UNSIGNED_SHORT&&(j=s.R16UI),Y===s.UNSIGNED_INT&&(j=s.R32UI),Y===s.BYTE&&(j=s.R8I),Y===s.SHORT&&(j=s.R16I),Y===s.INT&&(j=s.R32I)),b===s.RG&&(Y===s.FLOAT&&(j=s.RG32F),Y===s.HALF_FLOAT&&(j=s.RG16F),Y===s.UNSIGNED_BYTE&&(j=s.RG8),Y===s.UNSIGNED_SHORT&&Le&&(j=Le.RG16_EXT),Y===s.SHORT&&Le&&(j=Le.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(j=s.RG8UI),Y===s.UNSIGNED_SHORT&&(j=s.RG16UI),Y===s.UNSIGNED_INT&&(j=s.RG32UI),Y===s.BYTE&&(j=s.RG8I),Y===s.SHORT&&(j=s.RG16I),Y===s.INT&&(j=s.RG32I)),b===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(j=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(j=s.RGB16UI),Y===s.UNSIGNED_INT&&(j=s.RGB32UI),Y===s.BYTE&&(j=s.RGB8I),Y===s.SHORT&&(j=s.RGB16I),Y===s.INT&&(j=s.RGB32I)),b===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),Y===s.UNSIGNED_INT&&(j=s.RGBA32UI),Y===s.BYTE&&(j=s.RGBA8I),Y===s.SHORT&&(j=s.RGBA16I),Y===s.INT&&(j=s.RGBA32I)),b===s.RGB&&(Y===s.UNSIGNED_SHORT&&Le&&(j=Le.RGB16_EXT),Y===s.SHORT&&Le&&(j=Le.RGB16_SNORM_EXT),Y===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),b===s.RGBA){let ne=Ie?Do:Ft.getTransfer(le);Y===s.FLOAT&&(j=s.RGBA32F),Y===s.HALF_FLOAT&&(j=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(j=ne===Yt?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT&&Le&&(j=Le.RGBA16_EXT),Y===s.SHORT&&Le&&(j=Le.RGBA16_SNORM_EXT),Y===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function g(L,b){let Y;return L?b===null||b===ls||b===Hr?Y=s.DEPTH24_STENCIL8:b===ci?Y=s.DEPTH32F_STENCIL8:b===Wa&&(Y=s.DEPTH24_STENCIL8,gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ls||b===Hr?Y=s.DEPTH_COMPONENT24:b===ci?Y=s.DEPTH_COMPONENT32F:b===Wa&&(Y=s.DEPTH_COMPONENT16),Y}function S(L,b){return E(L)===!0||L.isFramebufferTexture&&L.minFilter!==vn&&L.minFilter!==ai?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function I(L){let b=new WeakRef(L);n.get(L).__ref=b,m.add(b),x.register(L,b,b)}function C(L){let b=n.get(L).__ref;b!==void 0&&(m.delete(b),x.unregister(b))}function z(L){U(L.target)}function H(L){F(L.target)}function U(L){L.removeEventListener("dispose",z),C(L),q(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&d.delete(L)}function F(L){L.removeEventListener("dispose",H),C(L),Q(L)}function W(){for(let L of m){let b=L.deref();b!==void 0&&(b.isRenderTarget===!0?F(b):U(b))}m.clear(),d.clear()}function q(L){let b=n.get(L);if(b.__webglInit===void 0)return;let Y=L.source,ge=f.get(Y);if(ge){let le=ge[b.__cacheKey];le.usedTimes--,le.usedTimes===0&&G(L),Object.keys(ge).length===0&&f.delete(Y)}n.remove(L)}function G(L){let b=n.get(L);s.deleteTexture(b.__webglTexture);let Y=L.source,ge=f.get(Y);delete ge[b.__cacheKey],a.memory.textures--}function Q(L){let b=n.get(L);b.__depthDisposeCallback&&b.__depthDisposeCallback();let Y=L.depthTexture;if(Y&&Y.renderTarget===L&&U(Y),L.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(b.__webglFramebuffer[le]))for(let Ie=0;Ie<b.__webglFramebuffer[le].length;Ie++)s.deleteFramebuffer(b.__webglFramebuffer[le][Ie]);else s.deleteFramebuffer(b.__webglFramebuffer[le]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[le])}else{if(Array.isArray(b.__webglFramebuffer))for(let le=0;le<b.__webglFramebuffer.length;le++)s.deleteFramebuffer(b.__webglFramebuffer[le]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let le=0;le<b.__webglColorRenderbuffer.length;le++)b.__webglColorRenderbuffer[le]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[le]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ge=L.textures;for(let le=0,Ie=ge.length;le<Ie;le++){let Le=n.get(ge[le]);Le.__webglTexture&&(s.deleteTexture(Le.__webglTexture),a.memory.textures--),n.remove(ge[le])}n.remove(L)}let Z=0;function te(){Z=0}function pe(){return Z}function ye(L){Z=L}function J(){let L=Z;return L>=i.maxTextures&&gt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),Z+=1,L}function $(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.mipmapsAutoUpdate),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function Se(L,b){let Y=n.get(L);if(L.isVideoTexture&&Vt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){let ge=L.image;if(ge===null)gt("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)gt("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(Y,L,b);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+b)}function ze(L,b){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){ae(Y,L,b);return}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+b)}function Xe(L,b){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){ae(Y,L,b);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+b)}function Pe(L,b){let Y=n.get(L);if(L.version>0&&Y.__version!==L.version){we(Y,L,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+b)}let Je={[Ec]:s.REPEAT,[ms]:s.CLAMP_TO_EDGE,[Tc]:s.MIRRORED_REPEAT},It={[vn]:s.NEAREST,[eu]:s.NEAREST_MIPMAP_NEAREST,[yd]:s.NEAREST_MIPMAP_LINEAR,[ai]:s.LINEAR,[mm]:s.LINEAR_MIPMAP_NEAREST,[kr]:s.LINEAR_MIPMAP_LINEAR},et={[vm]:s.NEVER,[Cd]:s.ALWAYS,[ym]:s.LESS,[wd]:s.LEQUAL,[Mm]:s.EQUAL,[Rd]:s.GEQUAL,[Sm]:s.GREATER,[bm]:s.NOTEQUAL};function me(L,b){let Y=b.magFilter,ge=b.minFilter;if(b.type===ci&&b.format!==_s&&b.format!==ws&&e.has("OES_texture_float_linear")===!1&&((Y!==vn||ge!==vn&&ge!==eu)&&gs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=vn,ge=ge!==vn&&ge!==ai&&b.mipmaps.length>0?eu:vn),s.texParameteri(L,s.TEXTURE_WRAP_S,Je[b.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,Je[b.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,Je[b.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,It[Y]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,It[ge]),b.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,et[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===vn||b.minFilter!==yd&&b.minFilter!==kr||b.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function re(L,b){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",z),I(b));let ge=b.source,le=f.get(ge);le===void 0&&(le={},f.set(ge,le));let Ie=$(b);if(Ie!==L.__cacheKey){le[Ie]===void 0&&(le[Ie]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),le[Ie].usedTimes++;let Le=le[L.__cacheKey];Le!==void 0&&(le[L.__cacheKey].usedTimes--,Le.usedTimes===0&&G(b)),L.__cacheKey=Ie,L.__webglTexture=le[Ie].texture}return Y}function X(L,b,Y){return Math.floor(Math.floor(L/Y)/b)}function ce(L,b,Y,ge){let Ie=L.updateRanges;if(Ie.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,Y,ge,b.data);else{Ie.sort((Ye,O)=>Ye.start-O.start);let Le=0;for(let Ye=1;Ye<Ie.length;Ye++){let O=Ie[Le],ie=Ie[Ye],de=O.start+O.count,Me=X(ie.start,b.width,4),Ne=X(O.start,b.width,4);ie.start<=de+1&&Me===Ne&&X(ie.start+ie.count-1,b.width,4)===Me?O.count=Math.max(O.count,ie.start+ie.count-O.start):(++Le,Ie[Le]=ie)}Ie.length=Le+1;let j=t.getParameter(s.UNPACK_ROW_LENGTH),ne=t.getParameter(s.UNPACK_SKIP_PIXELS),Re=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let Ye=0,O=Ie.length;Ye<O;Ye++){let ie=Ie[Ye],de=Math.floor(ie.start/4),Me=Math.ceil(ie.count/4),Ne=de%b.width,Ee=Math.floor(de/b.width),tt=Me,ue=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(s.TEXTURE_2D,0,Ne,Ee,tt,ue,Y,ge,b.data)}L.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,j),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(s.UNPACK_SKIP_ROWS,Re)}}function ae(L,b,Y){let ge=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ge=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ge=s.TEXTURE_3D);let le=re(L,b),Ie=b.source;t.bindTexture(ge,L.__webglTexture,s.TEXTURE0+Y);let Le=n.get(Ie);if(Ie.version!==Le.__version||le===!0){if(t.activeTexture(s.TEXTURE0+Y),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ue=Ft.getPrimaries(Ft.workingColorSpace),ct=b.colorSpace===$s?null:Ft.getPrimaries(b.colorSpace),qe=b.colorSpace===$s||ue===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let ne=M(b.image,!1,i.maxTextureSize);ne=nt(b,ne);let Re=r.convert(b.format,b.colorSpace),Ye=r.convert(b.type),O=A(b.internalFormat,Re,Ye,b.normalized,b.colorSpace,b.isVideoTexture);me(ge,b);let ie,de=b.mipmaps,Me=b.isVideoTexture!==!0,Ne=Le.__version===void 0||le===!0,Ee=Ie.dataReady,tt=S(b,ne);if(b.isDepthTexture)O=g(b.format===ws,b.type),Ne&&(Me?t.texStorage2D(s.TEXTURE_2D,1,O,ne.width,ne.height):t.texImage2D(s.TEXTURE_2D,0,O,ne.width,ne.height,0,Re,Ye,null));else if(b.isDataTexture)if(de.length>0){Me&&Ne&&t.texStorage2D(s.TEXTURE_2D,tt,O,de[0].width,de[0].height);for(let ue=0,ct=de.length;ue<ct;ue++)ie=de[ue],Me?Ee&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,ie.width,ie.height,Re,Ye,ie.data):t.texImage2D(s.TEXTURE_2D,ue,O,ie.width,ie.height,0,Re,Ye,ie.data);b.generateMipmaps=!1}else Me?(Ne&&t.texStorage2D(s.TEXTURE_2D,tt,O,ne.width,ne.height),Ee&&ce(b,ne,Re,Ye)):t.texImage2D(s.TEXTURE_2D,0,O,ne.width,ne.height,0,Re,Ye,ne.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Me&&Ne&&t.texStorage3D(s.TEXTURE_2D_ARRAY,tt,O,de[0].width,de[0].height,ne.depth);for(let ue=0,ct=de.length;ue<ct;ue++)if(ie=de[ue],b.format!==us)if(Re!==null)if(Me){if(Ee)if(b.layerUpdates.size>0){let qe=zd(ie.width,ie.height,b.format,b.type);for(let Oe of b.layerUpdates){let xt=ie.data.subarray(Oe*qe/ie.data.BYTES_PER_ELEMENT,(Oe+1)*qe/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,Oe,ie.width,ie.height,1,Re,xt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,ie.width,ie.height,ne.depth,Re,ie.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ue,O,ie.width,ie.height,ne.depth,0,ie.data,0,0);else gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Ee&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,ie.width,ie.height,ne.depth,Re,Ye,ie.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ue,O,ie.width,ie.height,ne.depth,0,Re,Ye,ie.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Me&&Ne&&t.texStorage2D(s.TEXTURE_2D,tt,O,de[0].width,de[0].height);for(let ue=0,ct=de.length;ue<ct;ue++)ie=de[ue],b.format!==us?Re!==null?Me?Ee&&t.compressedTexSubImage2D(s.TEXTURE_2D,ue,0,0,ie.width,ie.height,Re,ie.data):t.compressedTexImage2D(s.TEXTURE_2D,ue,O,ie.width,ie.height,0,ie.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Ee&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,ie.width,ie.height,Re,Ye,ie.data):t.texImage2D(s.TEXTURE_2D,ue,O,ie.width,ie.height,0,Re,Ye,ie.data)}else if(b.isDataArrayTexture)if(Me){if(Ne&&t.texStorage3D(s.TEXTURE_2D_ARRAY,tt,O,ne.width,ne.height,ne.depth),Ee)if(b.layerUpdates.size>0){let ue=zd(ne.width,ne.height,b.format,b.type);for(let ct of b.layerUpdates){let qe=ne.data.subarray(ct*ue/ne.data.BYTES_PER_ELEMENT,(ct+1)*ue/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ct,ne.width,ne.height,1,Re,Ye,qe)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,Re,Ye,ne.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,O,ne.width,ne.height,ne.depth,0,Re,Ye,ne.data);else if(b.isData3DTexture)Me?(Ne&&t.texStorage3D(s.TEXTURE_3D,tt,O,ne.width,ne.height,ne.depth),Ee&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,Re,Ye,ne.data)):t.texImage3D(s.TEXTURE_3D,0,O,ne.width,ne.height,ne.depth,0,Re,Ye,ne.data);else if(b.isFramebufferTexture){if(Ne)if(Me)t.texStorage2D(s.TEXTURE_2D,tt,O,ne.width,ne.height);else{let ue=ne.width,ct=ne.height;for(let qe=0;qe<tt;qe++)t.texImage2D(s.TEXTURE_2D,qe,O,ue,ct,0,Re,Ye,null),ue>>=1,ct>>=1}}else if(b.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ue=s.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==ue){ue.appendChild(ne),d.add(b),ue.onpaint=xt=>{let Ht=xt.changedElements;for(let en of d)Ht.includes(en.image)&&(en.needsUpdate=!0)},ue.requestPaint();return}let ct;try{ct=ue.getElementImageDefaultSize(ne)}catch(xt){if(xt.name!=="InvalidStateError")throw xt;ue.requestPaint();return}let qe=Math.ceil(ct.width),Oe=Math.ceil(ct.height);if(qe===0||Oe===0)return;(Ne||L.__width!==qe||L.__height!==Oe)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,qe,Oe,0,s.RGBA,s.UNSIGNED_BYTE,null),L.__width=qe,L.__height=Oe),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ne,{width:qe,height:Oe}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(de.length>0){if(Me&&Ne){let ue=at(de[0]);t.texStorage2D(s.TEXTURE_2D,tt,O,ue.width,ue.height)}for(let ue=0,ct=de.length;ue<ct;ue++)ie=de[ue],Me?Ee&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,Re,Ye,ie):t.texImage2D(s.TEXTURE_2D,ue,O,Re,Ye,ie);b.generateMipmaps=!1}else if(Me){if(Ne){let ue=at(ne);t.texStorage2D(s.TEXTURE_2D,tt,O,ue.width,ue.height)}Ee&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Re,Ye,ne)}else t.texImage2D(s.TEXTURE_2D,0,O,Re,Ye,ne);E(b)&&b.mipmapsAutoUpdate===!0&&y(ge),Le.__version=Ie.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function we(L,b,Y){if(b.image.length!==6)return;let ge=re(L,b),le=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+Y);let Ie=n.get(le);if(le.version!==Ie.__version||ge===!0){t.activeTexture(s.TEXTURE0+Y);let Le=Ft.getPrimaries(Ft.workingColorSpace),j=b.colorSpace===$s?null:Ft.getPrimaries(b.colorSpace),ne=b.colorSpace===$s||Le===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let Re=b.isCompressedTexture||b.image[0].isCompressedTexture,Ye=b.image[0]&&b.image[0].isDataTexture,O=[];for(let Oe=0;Oe<6;Oe++)!Re&&!Ye?O[Oe]=M(b.image[Oe],!0,i.maxCubemapSize):O[Oe]=Ye?b.image[Oe].image:b.image[Oe],O[Oe]=nt(b,O[Oe]);let ie=O[0],de=r.convert(b.format,b.colorSpace),Me=r.convert(b.type),Ne=A(b.internalFormat,de,Me,b.normalized,b.colorSpace),Ee=b.isVideoTexture!==!0,tt=Ie.__version===void 0||ge===!0,ue=le.dataReady,ct=S(b,ie);me(s.TEXTURE_CUBE_MAP,b);let qe;if(b.isDepthTexture){if(Ne=g(b.format===ws,b.type),tt)if(Ee)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ne,ie.width,ie.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Ne,ie.width,ie.height,0,de,Me,null)}else if(Re){Ee&&tt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ct,Ne,ie.width,ie.height);for(let Oe=0;Oe<6;Oe++){qe=O[Oe].mipmaps;for(let xt=0;xt<qe.length;xt++){let Ht=qe[xt];b.format!==us?de!==null?Ee?ue&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,xt,0,0,Ht.width,Ht.height,de,Ht.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,xt,Ne,Ht.width,Ht.height,0,Ht.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,xt,0,0,Ht.width,Ht.height,de,Me,Ht.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,xt,Ne,Ht.width,Ht.height,0,de,Me,Ht.data)}}}else{if(qe=b.mipmaps,Ee&&tt){qe.length>0&&ct++;let Oe=at(O[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ct,Ne,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(Ye){Ee?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,O[Oe].width,O[Oe].height,de,Me,O[Oe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Ne,O[Oe].width,O[Oe].height,0,de,Me,O[Oe].data);for(let xt=0;xt<qe.length;xt++){let en=qe[xt].image[Oe].image;Ee?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,xt+1,0,0,en.width,en.height,de,Me,en.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,xt+1,Ne,en.width,en.height,0,de,Me,en.data)}}else{Ee?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,de,Me,O[Oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Ne,de,Me,O[Oe]);for(let xt=0;xt<qe.length;xt++){let Ht=qe[xt];Ee?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,xt+1,0,0,de,Me,Ht.image[Oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,xt+1,Ne,de,Me,Ht.image[Oe])}}}E(b)&&b.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),Ie.__version=le.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function xe(L,b,Y,ge,le,Ie){let Le=r.convert(Y.format,Y.colorSpace),j=r.convert(Y.type),ne=A(Y.internalFormat,Le,j,Y.normalized,Y.colorSpace),Re=n.get(b),Ye=n.get(Y);if(Ye.__renderTarget=b,!Re.__hasExternalTextures){let O=Math.max(1,b.width>>Ie),ie=Math.max(1,b.height>>Ie);le===s.TEXTURE_3D||le===s.TEXTURE_2D_ARRAY?t.texImage3D(le,Ie,ne,O,ie,b.depth,0,Le,j,null):t.texImage2D(le,Ie,ne,O,ie,0,Le,j,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),Te(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ge,le,Ye.__webglTexture,0,At(b)):(le===s.TEXTURE_2D||le>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ge,le,Ye.__webglTexture,Ie),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Fe(L,b,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,L),b.depthBuffer){let ge=b.depthTexture,le=ge&&ge.isDepthTexture?ge.type:null,Ie=g(b.stencilBuffer,le),Le=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Te(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,At(b),Ie,b.width,b.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,At(b),Ie,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Ie,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Le,s.RENDERBUFFER,L)}else{let ge=b.textures;for(let le=0;le<ge.length;le++){let Ie=ge[le],Le=r.convert(Ie.format,Ie.colorSpace),j=r.convert(Ie.type),ne=A(Ie.internalFormat,Le,j,Ie.normalized,Ie.colorSpace);Te(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,At(b),ne,b.width,b.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,At(b),ne,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,ne,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function We(L,b,Y){let ge=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(b.depthTexture);le.__renderTarget=b;let Ie=ge?b.depthTexture.image[0]:b.depthTexture.image;(!le.__webglTexture||Ie.width!==b.width||Ie.height!==b.height)&&(Ie.width=b.width,Ie.height=b.height,b.depthTexture.needsUpdate=!0),ge?Pe(b.depthTexture,0):Se(b.depthTexture,0);let Le=le.__webglTexture,j=At(b),ne=ge?s.TEXTURE_CUBE_MAP_POSITIVE_X+Y:s.TEXTURE_2D,Re=b.depthTexture.format===ws?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===_s)Te(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Re,ne,Le,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,Re,ne,Le,0);else if(b.depthTexture.format===ws)Te(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Re,ne,Le,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,Re,ne,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(L){let b=n.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let ge=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ge){let le=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ge.removeEventListener("dispose",le)};ge.addEventListener("dispose",le),b.__depthDisposeCallback=le}b.__boundDepthTexture=ge}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(Y)for(let ge=0;ge<6;ge++)We(b.__webglFramebuffer[ge],L,ge);else L.texture.mipmaps.length>0?We(b.__webglFramebuffer[0],L,0):We(b.__webglFramebuffer,L,0);else if(Y){b.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[ge]),b.__webglDepthbuffer[ge]===void 0)b.__webglDepthbuffer[ge]=s.createRenderbuffer(),Fe(b.__webglDepthbuffer[ge],L,!1);else{let le=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=b.__webglDepthbuffer[ge];s.bindRenderbuffer(s.RENDERBUFFER,Ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,Ie)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Fe(b.__webglDepthbuffer,L,!1);else{let le=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,Ie)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ot(L,b,Y){let ge=n.get(L);b!==void 0&&xe(ge.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&Ke(L)}function rt(L){let b=L.texture,Y=n.get(L),ge=n.get(b);L.addEventListener("dispose",H),I(L);let le=L.textures,Ie=L.isWebGLCubeRenderTarget===!0,Le=le.length>1;if(Le||(ge.__webglTexture===void 0&&(ge.__webglTexture=s.createTexture()),ge.__version=b.version,a.memory.textures++),Ie){Y.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){Y.__webglFramebuffer[j]=[];for(let ne=0;ne<b.mipmaps.length;ne++)Y.__webglFramebuffer[j][ne]=s.createFramebuffer()}else Y.__webglFramebuffer[j]=s.createFramebuffer()}else{if(b.mipmaps.length>0){Y.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)Y.__webglFramebuffer[j]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(Le)for(let j=0,ne=le.length;j<ne;j++){let Re=n.get(le[j]);Re.__webglTexture===void 0&&(Re.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&Te(L)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let j=0;j<le.length;j++){let ne=le[j];Y.__webglColorRenderbuffer[j]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[j]);let Re=r.convert(ne.format,ne.colorSpace),Ye=r.convert(ne.type),O=A(ne.internalFormat,Re,Ye,ne.normalized,ne.colorSpace,L.isXRRenderTarget===!0),ie=At(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,O,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,Y.__webglColorRenderbuffer[j])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),Fe(Y.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ie){t.bindTexture(s.TEXTURE_CUBE_MAP,ge.__webglTexture),me(s.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let ne=0;ne<b.mipmaps.length;ne++)xe(Y.__webglFramebuffer[j][ne],L,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ne);else xe(Y.__webglFramebuffer[j],L,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);E(b)?y(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let j=0,ne=le.length;j<ne;j++){let Re=le[j],Ye=n.get(Re),O=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(O=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(O,Ye.__webglTexture),me(O,Re),xe(Y.__webglFramebuffer,L,Re,s.COLOR_ATTACHMENT0+j,O,0),E(Re)&&y(O)}t.unbindTexture()}else{let j=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(j=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(j,ge.__webglTexture),me(j,b),b.mipmaps.length>0)for(let ne=0;ne<b.mipmaps.length;ne++)xe(Y.__webglFramebuffer[ne],L,b,s.COLOR_ATTACHMENT0,j,ne);else xe(Y.__webglFramebuffer,L,b,s.COLOR_ATTACHMENT0,j,0);E(b)?y(j):b.mipmaps.length>0&&s.texParameteri(j,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Ke(L)}function k(L){let b=L.textures;for(let Y=0,ge=b.length;Y<ge;Y++){let le=b[Y];if(E(le)&&le.mipmapsAutoUpdate===!0){let Ie=T(L),Le=n.get(le).__webglTexture;t.bindTexture(Ie,Le),y(Ie),t.unbindTexture()}}}let zt=[];function bt(L){if(L.samples>0){if(Te(L)===!1){let b=L.textures,Y=L.width,ge=L.height,le=s.COLOR_BUFFER_BIT,Ie=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=n.get(L),j=b.length>1;if(j)for(let Re=0;Re<b.length;Re++)t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Re=0;Re<b.length;Re++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(le|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(le|=s.STENCIL_BUFFER_BIT)),j){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Le.__webglColorRenderbuffer[Re]);let Ye=n.get(b[Re]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ye,0)}s.blitFramebuffer(0,0,Y,ge,0,0,Y,ge,le,s.NEAREST),l===!0&&(zt.length=0,zt.push(s.COLOR_ATTACHMENT0+Re),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&zt.push(Ie),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),j)for(let Re=0;Re<b.length;Re++){t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,Le.__webglColorRenderbuffer[Re]);let Ye=n.get(b[Re]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,Ye,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let b=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function At(L){return Math.min(i.maxSamples,L.samples)}function Te(L){let b=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Vt(L){let b=a.render.frame;u.get(L)!==b&&(u.set(L,b),L.update())}function nt(L,b){let Y=L.colorSpace,ge=L.format,le=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==Lo&&Y!==$s&&(Ft.getTransfer(Y)===Yt?(ge!==us||le!==gi)&&gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",Y)),b}function at(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=te,this.getTextureUnits=pe,this.setTextureUnits=ye,this.setTexture2D=Se,this.setTexture2DArray=ze,this.setTexture3D=Xe,this.setTextureCube=Pe,this.rebindTextures=ot,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Te,this.dispose=W}function $2(s,e){function t(n,i=$s){let r,a=Ft.getTransfer(i);if(n===gi)return s.UNSIGNED_BYTE;if(n===nu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===iu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===bd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ed)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Md)return s.BYTE;if(n===Sd)return s.SHORT;if(n===Wa)return s.UNSIGNED_SHORT;if(n===tu)return s.INT;if(n===ls)return s.UNSIGNED_INT;if(n===ci)return s.FLOAT;if(n===cs)return s.HALF_FLOAT;if(n===Td)return s.ALPHA;if(n===Ad)return s.RGB;if(n===us)return s.RGBA;if(n===_s)return s.DEPTH_COMPONENT;if(n===ws)return s.DEPTH_STENCIL;if(n===su)return s.RED;if(n===ru)return s.RED_INTEGER;if(n===gr)return s.RG;if(n===au)return s.RG_INTEGER;if(n===ou)return s.RGBA_INTEGER;if(n===rl||n===al||n===ol||n===ll)if(a===Yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===rl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===al)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ol)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ll)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lu||n===cu||n===uu||n===hu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===du||n===fu||n===pu||n===mu||n===gu||n===cl||n===_u)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===du||n===fu)return a===Yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===mu)return r.COMPRESSED_R11_EAC;if(n===gu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===cl)return r.COMPRESSED_RG11_EAC;if(n===_u)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xu||n===vu||n===yu||n===Mu||n===Su||n===bu||n===Eu||n===Tu||n===Au||n===wu||n===Ru||n===Cu||n===Pu||n===Iu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Su)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Eu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Au)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ru)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Iu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lu||n===Du||n===Nu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Lu)return a===Yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Du)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uu||n===Fu||n===ul||n===Ou)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ou)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var J2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K2=`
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

}`,ef=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Vo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Li({vertexShader:J2,fragmentShader:K2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new Qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tf=class extends xs{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,m=null,x=typeof XRWebGLBinding<"u",p=new ef,_={},M=t.getContextAttributes(),E=null,y=null,T=[],A=[],g=new be,S=null,I=null,C=new Xn;C.viewport=new Jt;let z=new Xn;z.viewport=new Jt;let H=[C,z],U=new Kc,F=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Se=T[$];return Se===void 0&&(Se=new Ra,T[$]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function($){let Se=T[$];return Se===void 0&&(Se=new Ra,T[$]=Se),Se.getGripSpace()},this.getHand=function($){let Se=T[$];return Se===void 0&&(Se=new Ra,T[$]=Se),Se.getHandSpace()};function q($){let Se=A.indexOf($.inputSource);if(Se===-1)return;let ze=T[Se];ze!==void 0&&(ze.update($.inputSource,$.frame,c||a),ze.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",Q);for(let $=0;$<T.length;$++){let Se=A[$];Se!==null&&(A[$]=null,T[$].disconnect(Se))}F=null,W=null,p.reset();for(let $ in _)delete _[$];if(e.setRenderTarget(E),f=null,h=null,d=null,i=null,y=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(g.width,g.height,!1),I!==null){let $=I.camera;$.fov=I.fov,$.zoom=I.zoom,$.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(E=e.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",G),i.addEventListener("inputsourceschange",Q),M.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ze=null,Xe=null,Pe=null;M.depth&&(Pe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ze=M.stencil?ws:_s,Xe=M.stencil?Hr:ls);let Je={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Je),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Ri(h.textureWidth,h.textureHeight,{format:us,type:gi,depthTexture:new qs(h.textureWidth,h.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,ze),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ze={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ze),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ri(f.framebufferWidth,f.framebufferHeight,{format:us,type:gi,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),J.setContext(i),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q($){for(let Se=0;Se<$.removed.length;Se++){let ze=$.removed[Se],Xe=A.indexOf(ze);Xe>=0&&(A[Xe]=null,T[Xe].disconnect(ze))}for(let Se=0;Se<$.added.length;Se++){let ze=$.added[Se],Xe=A.indexOf(ze);if(Xe===-1){for(let Je=0;Je<T.length;Je++)if(Je>=A.length){A.push(ze),Xe=Je;break}else if(A[Je]===null){A[Je]=ze,Xe=Je;break}if(Xe===-1)break}let Pe=T[Xe];Pe&&Pe.connect(ze)}}function Z($,Se){Se===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Se.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let Se=$.near,ze=$.far;p.texture!==null&&(p.depthNear>0&&(Se=p.depthNear),p.depthFar>0&&(ze=p.depthFar)),U.near=z.near=C.near=Se,U.far=z.far=C.far=ze,(F!==U.near||W!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),F=U.near,W=U.far),U.layers.mask=$.layers.mask|6,C.layers.mask=U.layers.mask&-5,z.layers.mask=U.layers.mask&-3;let Xe=$.parent,Pe=U.cameras;Z(U,Xe);for(let Je=0;Je<Pe.length;Je++)Z(Pe[Je],Xe);U.projectionMatrix.copy(C.projectionMatrix),U.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&$.isPerspectiveCamera&&(I={camera:$,fov:$.fov,zoom:$.zoom}),te($,U,Xe)};function te($,Se,ze){ze===null?$.matrix.copy(Se.matrixWorld):($.matrix.copy(ze.matrixWorld),$.matrix.invert(),$.matrix.multiply(Se.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Se.projectionMatrix),$.projectionMatrixInverse.copy(Se.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Aa*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function($){l=$,h!==null&&(h.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function($){return _[$]};let pe=null;function ye($,Se){if(u=Se.getViewerPose(c||a),m=Se,u!==null){let ze=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Xe=!1;ze.length!==U.cameras.length&&(U.cameras.length=0,Xe=!0);for(let et=0;et<ze.length;et++){let me=ze[et],re=null;if(f!==null)re=f.getViewport(me);else{let ce=d.getViewSubImage(h,me);re=ce.viewport,et===0&&(e.setRenderTargetTextures(y,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(y))}let X=H[et];X===void 0&&(X=new Xn,X.layers.enable(et),X.viewport=new Jt,H[et]=X),X.matrix.fromArray(me.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(me.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(re.x,re.y,re.width,re.height),et===0&&(U.matrix.copy(X.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Xe===!0&&U.cameras.push(X)}let Pe=i.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let et=d.getDepthInformation(ze[0]);et&&et.isValid&&et.texture&&p.init(et,i.renderState)}if(Pe&&Pe.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let et=0;et<ze.length;et++){let me=ze[et].camera;if(me){let re=_[me];re||(re=new Vo,_[me]=re);let X=d.getCameraImage(me);re.sourceTexture=X}}}}for(let ze=0;ze<T.length;ze++){let Xe=A[ze],Pe=T[ze];Xe!==null&&Pe!==void 0&&Pe.update(Xe,Se,c||a)}pe&&pe($,Se),Se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Se}),m=null}let J=new s0;J.setAnimationLoop(ye),this.setAnimationLoop=function($){pe=$},this.dispose=function(){}}},Q2=new kt,p0=new yt;p0.set(-1,0,0,0,1,0,0,0,1);function j2(s,e){function t(p,_){p.matrixAutoUpdate===!0&&p.updateMatrix(),_.value.copy(p.matrix)}function n(p,_){_.color.getRGB(p.fogColor.value,Fd(s)),_.isFog?(p.fogNear.value=_.near,p.fogFar.value=_.far):_.isFogExp2&&(p.fogDensity.value=_.density)}function i(p,_,M,E,y){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(p,_):_.isMeshLambertMaterial?(r(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(p,_),d(p,_)):_.isMeshPhongMaterial?(r(p,_),u(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(p,_),h(p,_),_.isMeshPhysicalMaterial&&f(p,_,y)):_.isMeshMatcapMaterial?(r(p,_),m(p,_)):_.isMeshDepthMaterial?r(p,_):_.isMeshDistanceMaterial?(r(p,_),x(p,_)):_.isMeshNormalMaterial?r(p,_):_.isLineBasicMaterial?(a(p,_),_.isLineDashedMaterial&&o(p,_)):_.isPointsMaterial?l(p,_,M,E):_.isSpriteMaterial?c(p,_):_.isShadowMaterial?(p.color.value.copy(_.color),p.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(p,_){p.opacity.value=_.opacity,_.color&&p.diffuse.value.copy(_.color),_.emissive&&p.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(p.map.value=_.map,t(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.bumpMap&&(p.bumpMap.value=_.bumpMap,t(_.bumpMap,p.bumpMapTransform),p.bumpScale.value=_.bumpScale,_.side===li&&(p.bumpScale.value*=-1)),_.normalMap&&(p.normalMap.value=_.normalMap,t(_.normalMap,p.normalMapTransform),p.normalScale.value.copy(_.normalScale),_.side===li&&p.normalScale.value.negate()),_.displacementMap&&(p.displacementMap.value=_.displacementMap,t(_.displacementMap,p.displacementMapTransform),p.displacementScale.value=_.displacementScale,p.displacementBias.value=_.displacementBias),_.emissiveMap&&(p.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,p.emissiveMapTransform)),_.specularMap&&(p.specularMap.value=_.specularMap,t(_.specularMap,p.specularMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest);let M=e.get(_),E=M.envMap,y=M.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(Q2.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(p0),p.reflectivity.value=_.reflectivity,p.ior.value=_.ior,p.refractionRatio.value=_.refractionRatio),_.lightMap&&(p.lightMap.value=_.lightMap,p.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,p.lightMapTransform)),_.aoMap&&(p.aoMap.value=_.aoMap,p.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,p.aoMapTransform))}function a(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,_.map&&(p.map.value=_.map,t(_.map,p.mapTransform))}function o(p,_){p.dashSize.value=_.dashSize,p.totalSize.value=_.dashSize+_.gapSize,p.scale.value=_.scale}function l(p,_,M,E){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.size.value=_.size*M,p.scale.value=E*.5,_.map&&(p.map.value=_.map,t(_.map,p.uvTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function c(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.rotation.value=_.rotation,_.map&&(p.map.value=_.map,t(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function u(p,_){p.specular.value.copy(_.specular),p.shininess.value=Math.max(_.shininess,1e-4)}function d(p,_){_.gradientMap&&(p.gradientMap.value=_.gradientMap)}function h(p,_){p.metalness.value=_.metalness,_.metalnessMap&&(p.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,p.metalnessMapTransform)),p.roughness.value=_.roughness,_.roughnessMap&&(p.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,p.roughnessMapTransform)),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)}function f(p,_,M){p.ior.value=_.ior,_.diffuseRoughness>0&&(p.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),_.sheen>0&&(p.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),p.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(p.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,p.sheenColorMapTransform)),_.sheenRoughnessMap&&(p.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,p.sheenRoughnessMapTransform))),_.clearcoat>0&&(p.clearcoat.value=_.clearcoat,p.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(p.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,p.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(p.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===li&&p.clearcoatNormalScale.value.negate())),_.dispersion>0&&(p.dispersion.value=_.dispersion),_.retroreflectivity>0&&(p.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(p.iridescence.value=_.iridescence,p.iridescenceIOR.value=_.iridescenceIOR,p.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(p.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,p.iridescenceMapTransform)),_.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),_.transmission>0&&(p.transmission.value=_.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),_.transmissionMap&&(p.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,p.transmissionMapTransform)),p.thickness.value=_.thickness,_.thicknessMap&&(p.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=_.attenuationDistance,p.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(p.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(p.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=_.specularIntensity,p.specularColor.value.copy(_.specularColor),_.specularColorMap&&(p.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,p.specularColorMapTransform)),_.specularIntensityMap&&(p.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,_){_.matcap&&(p.matcap.value=_.matcap)}function x(p,_){let M=e.get(_).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function eM(s,e,t,n){let i={},r={};function a(M,E){let y=E.program;n.uniformBlockBinding(M,y,i[M.id])}function o(M,E){let y=i[M.id];y===void 0&&(m(M),y=l(M),i[M.id]=y,M.addEventListener("dispose",p));let T=E.program;n.updateUBOMapping(M,T);let A=e.render.frame;r[M.id]!==A&&(c(M),r[M.id]=A)}function l(M){let E=s.createBuffer(),y=M.__size,T=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,y,T),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function c(M){let E=i[M.id],y=M.uniforms,T=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let A=0,g=y.length;A<g;A++){let S=y[A];if(Array.isArray(S))for(let I=0,C=S.length;I<C;I++)u(S[I],A,I,T);else u(S,A,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(M,E,y,T){if(h(M,E,y,T)===!0){let A=M.__offset,g=M.value;if(Array.isArray(g)){let S=0;for(let I=0;I<g.length;I++){let C=g[I],z=x(C,!0);d(C,M.__data,S),S+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,A,M.__data)}}function d(M,E,y){typeof M=="number"||typeof M=="boolean"?E[y]=M:M.isMatrix3?(E[y]=M.elements[0],E[y+1]=M.elements[1],E[y+2]=M.elements[2],E[y+3]=0,E[y+4]=M.elements[3],E[y+5]=M.elements[4],E[y+6]=M.elements[5],E[y+7]=0,E[y+8]=M.elements[6],E[y+9]=M.elements[7],E[y+10]=M.elements[8],E[y+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-y),y):M.toArray(E,y)}function h(M,E,y,T){let A=M.value,g=E+"_"+y;if(Array.isArray(A)){T[g]===void 0&&(T[g]=[]);let S=T[g],I=!1;for(let C=0;C<A.length;C++)f(A[C],S,C)===!0&&(I=!0);return I}return f(A,T,g)}function f(M,E,y){if(E[y]===void 0)return typeof M=="number"||typeof M=="boolean"?E[y]=M:ArrayBuffer.isView(M)?E[y]=M.slice():E[y]=M.clone(),!0;{let T=E[y];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return E[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function m(M){let E=M.uniforms,y=0,T=16;for(let g=0,S=E.length;g<S;g++){let I=Array.isArray(E[g])?E[g]:[E[g]];for(let C=0,z=I.length;C<z;C++){let H=I[C],U=Array.isArray(H.value)?H.value:[H.value],F=Array.isArray(E[g])||Array.isArray(H.value),W=y;for(let G=0,Q=U.length;G<Q;G++){let Z=U[G],te=x(Z,F),pe=y%T,ye=pe%te.boundary,J=pe+ye;y+=ye,J!==0&&T-J<te.storage&&(y+=T-J),G===0&&(W=y),y+=te.storage}let q=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new q((y-W)/Float32Array.BYTES_PER_ELEMENT),H.__offset=W}}let A=y%T;return A>0&&(y+=T-A),M.__size=y,M.__cache={},this}function x(M,E){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):gt("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(M){let E=M.target;E.removeEventListener("dispose",p),s.deleteBuffer(i[E.id]),delete i[E.id],delete r[E.id]}function _(){for(let M in i)s.deleteBuffer(i[M]);i={},r={}}return{bind:a,update:o,dispose:_}}var tM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Rs=null;function nM(){return Rs===null&&(Rs=new zo(tM,16,16,gr,cs),Rs.name="DFG_LUT",Rs.minFilter=ai,Rs.magFilter=ai,Rs.wrapS=ms,Rs.wrapT=ms,Rs.generateMipmaps=!1,Rs.needsUpdate=!0),Rs}var Ya=class{constructor(e={}){let{canvas:t=Em(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=gi}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=f,p=new Set([ou,au,ru]),_=new Set([gi,ls,Wa,Hr,nu,iu]),M=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,A=null,g=[],S=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=As,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,z=!1,H=null,U=null,F=null,W=null;this._outputColorSpace=un;let q=0,G=0,Q=null,Z=-1,te=null,pe=new Jt,ye=new Jt,J=null,$=new St(0),Se=0,ze=t.width,Xe=t.height,Pe=1,Je=null,It=null,et=new Jt(0,0,ze,Xe),me=new Jt(0,0,ze,Xe),re=!1,X=new lr,ce=new Pc,ae=!1,we=!1,xe=new kt,Fe=new B,We=new Jt,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function rt(){return Q===null?Pe:1}let k=n;function zt(v,w){return t.getContext(v,w)}let bt,At,Te,Vt,nt,at,L,b,Y,ge,le,Ie,Le,j,ne,Re,Ye,O,ie,de,Me,Ne,Ee;try{let v={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),k===null){let w="webgl2";if(k=zt(w,v),k===null)throw zt(w)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(v){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),_t("WebGLRenderer: "+v.message),v}function tt(){bt=new fy(k),bt.init(),Me=new $2(k,bt),At=new ny(k,bt,e,Me),Te=new Y2(k,bt),At.reversedDepthBuffer&&h&&Te.buffers.depth.setReversed(!0),U=k.createFramebuffer(),F=k.createFramebuffer(),W=k.createFramebuffer(),Vt=new gy(k),nt=new D2,at=new Z2(k,bt,Te,nt,At,Me,Vt),L=new dy(C),b=new m_(k),Ne=new ey(k,b),Y=new py(k,b,Vt,Ne),ge=new xy(k,Y,b,Ne,Vt),O=new _y(k,At,at),ne=new iy(nt),le=new L2(C,L,bt,At,Ne,ne),Ie=new j2(C,nt),Le=new U2,j=new H2(bt),Ye=new jv(C,L,Te,ge,m,l),Re=new q2(C,ge,At),Ee=new eM(k,Vt,At,Te),ie=new ty(k,bt,Vt),de=new my(k,bt,Vt),Vt.programs=le.programs,C.capabilities=At,C.extensions=bt,C.properties=nt,C.renderLists=Le,C.shadowMap=Re,C.state=Te,C.info=Vt}x!==gi&&(I=new yy(x,t.width,t.height,o,i,r));let ue=new tf(C,k);this.xr=ue,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let v=bt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=bt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Pe},this.setPixelRatio=function(v){v===void 0||v===Pe||(Pe=v,this.setSize(ze,Xe,!1))},this.getSize=function(v){return v.set(ze,Xe)},this.setSize=function(v,w,D=!0){if(ue.isPresenting){gt("WebGLRenderer: Can't change size while VR device is presenting.");return}ze=v,Xe=w,t.width=Math.floor(v*Pe),t.height=Math.floor(w*Pe),D===!0&&(t.style.width=v+"px",t.style.height=w+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,v,w)},this.getDrawingBufferSize=function(v){return v.set(ze*Pe,Xe*Pe).floor()},this.setDrawingBufferSize=function(v,w,D){ze=v,Xe=w,Pe=D,t.width=Math.floor(v*D),t.height=Math.floor(w*D),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,v,w)},this.setEffects=function(v){if(x===gi){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let w=0;w<v.length;w++)if(v[w].isOutputPass===!0){gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(pe)},this.getViewport=function(v){return v.copy(et)},this.setViewport=function(v,w,D,R){v.isVector4?et.set(v.x,v.y,v.z,v.w):et.set(v,w,D,R),Te.viewport(pe.copy(et).multiplyScalar(rt()).round())},this.getScissor=function(v){return v.copy(me)},this.setScissor=function(v,w,D,R){v.isVector4?me.set(v.x,v.y,v.z,v.w):me.set(v,w,D,R),Te.scissor(ye.copy(me).multiplyScalar(rt()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(v){Te.setScissorTest(re=v)},this.setOpaqueSort=function(v){Je=v},this.setTransparentSort=function(v){It=v},this.getClearColor=function(v){return v.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(v=!0,w=!0,D=!0){let R=0;if(v){let N=!1;if(Q!==null){let se=Q.texture.format;N=p.has(se)}if(N){let se=Q.texture.type,ve=_.has(se),_e=Ye.getClearColor(),K=Ye.getClearAlpha(),Ze=_e.r,oe=_e.g,De=_e.b;ve?(M[0]=Ze,M[1]=oe,M[2]=De,M[3]=K,k.clearBufferuiv(k.COLOR,0,M)):(E[0]=Ze,E[1]=oe,E[2]=De,E[3]=K,k.clearBufferiv(k.COLOR,0,E))}else R|=k.COLOR_BUFFER_BIT}w&&(R|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),D&&(R|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R!==0&&k.clear(R)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),H=v},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),I!==null&&I.dispose(),Ye.dispose(),Le.dispose(),j.dispose(),at.dispose(),nt.dispose(),L.dispose(),ge.dispose(),Y.dispose(),Ne.dispose(),Ee.dispose(),le.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Pt),ue.removeEventListener("sessionend",Wt),Qe.stop()};function ct(v){v.preventDefault(),Uo("WebGLRenderer: Context Lost."),z=!0}function qe(){Uo("WebGLRenderer: Context Restored."),z=!1;let v=Vt.autoReset,w=Re.enabled,D=Re.autoUpdate,R=Re.needsUpdate,N=Re.type;tt(),Vt.autoReset=v,Re.enabled=w,Re.autoUpdate=D,Re.needsUpdate=R,Re.type=N}function Oe(v){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function xt(v){let w=v.target;w.removeEventListener("dispose",xt),Ht(w)}function Ht(v){en(v),nt.remove(v)}function en(v){let w=nt.get(v).programs;w!==void 0&&(w.forEach(function(D){le.releaseProgram(D)}),(v.isShaderMaterial||v.isNodeMaterial)&&le.releaseShaderCache(v))}this.renderBufferDirect=function(v,w,D,R,N,se){w===null&&(w=Ke);let ve=N.isMesh&&N.matrixWorld.determinantAffine()<0,_e=fe(v,w,D,R,N);Te.setMaterial(R,ve);let K=D.index,Ze=1;if(R.wireframe===!0){if(K=Y.getWireframeAttribute(D),K===void 0)return;Ze=2}let oe=D.drawRange,De=D.attributes.position,Ae=oe.start*Ze,je=(oe.start+oe.count)*Ze;se!==null&&(Ae=Math.max(Ae,se.start*Ze),je=Math.min(je,(se.start+se.count)*Ze)),K!==null?(Ae=Math.max(Ae,0),je=Math.min(je,K.count)):De!=null&&(Ae=Math.max(Ae,0),je=Math.min(je,De.count));let Mt=je-Ae;if(Mt<0||Mt===1/0)return;Ne.setup(N,R,_e,D,K);let pt,vt=ie;if(K!==null&&(pt=b.get(K),vt=de,vt.setIndex(pt)),N.isMesh)R.wireframe===!0?(Te.setLineWidth(R.wireframeLinewidth*rt()),vt.setMode(k.LINES)):vt.setMode(k.TRIANGLES);else if(N.isLine){let an=R.linewidth;an===void 0&&(an=1),Te.setLineWidth(an*rt()),N.isLineSegments?vt.setMode(k.LINES):N.isLineLoop?vt.setMode(k.LINE_LOOP):vt.setMode(k.LINE_STRIP)}else N.isPoints?vt.setMode(k.POINTS):N.isSprite&&vt.setMode(k.TRIANGLES);if(N.isBatchedMesh)if(bt.get("WEBGL_multi_draw"))vt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let an=N._multiDrawStarts,$e=N._multiDrawCounts,Tn=N._multiDrawCount,Dt=K?b.get(K).bytesPerElement:1,di=nt.get(R).currentProgram.getUniforms();for(let on=0;on<Tn;on++)di.setValue(k,"_gl_DrawID",on),vt.render(an[on]/Dt,$e[on])}else if(N.isInstancedMesh)vt.renderInstances(Ae,Mt,N.count);else if(D.isInstancedBufferGeometry){let an=D._maxInstanceCount!==void 0?D._maxInstanceCount:1/0,$e=Math.min(D.instanceCount,an);vt.renderInstances(Ae,Mt,$e)}else vt.render(Ae,Mt)};function Ce(v,w,D,R){H!==null&&v.isNodeMaterial&&H.setObject(R,v),ae===!0&&ne.setState(v,D,!1),v.transparent===!0&&v.side===mi&&v.forceSinglePass===!1?(v.side=li,v.needsUpdate=!0,si(v,w,R),v.side=pr,v.needsUpdate=!0,si(v,w,R),v.side=mi):si(v,w,R)}this.compile=function(v,w,D=null){D===null&&(D=v),H!==null&&H.renderStart(v,w,D),A=j.get(D),A.init(w),S.push(A),D.traverseVisible(function(N){N.isLight&&N.layers.test(w.layers)&&(A.pushLight(N),N.castShadow&&A.pushShadow(N))}),v!==D&&v.traverseVisible(function(N){N.isLight&&N.layers.test(w.layers)&&(A.pushLight(N),N.castShadow&&A.pushShadow(N))}),A.setupLights(),H!==null&&H.updateLights(A.state.lightsArray),we=this.localClippingEnabled,ae=ne.init(this.clippingPlanes,we),ae===!0&&ne.setGlobalState(this.clippingPlanes,w),H!==null&&Re.render(A.state.shadowsArray,D,w);let R=new Set;return v.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let se=N.material;if(se)if(Array.isArray(se))for(let ve=0;ve<se.length;ve++){let _e=se[ve];Ce(_e,D,w,N),R.add(_e)}else Ce(se,D,w,N),R.add(se)}),A=S.pop(),H!==null&&H.renderEnd(),R},this.compileAsync=function(v,w,D=null){let R=this.compile(v,w,D);return new Promise(N=>{function se(){if(R.forEach(function(ve){let K=nt.get(ve).currentProgram;(K===void 0||K.isReady())&&R.delete(ve)}),R.size===0){N(v);return}setTimeout(se,10)}bt.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let it=null;function ut(v){it&&it(v)}function Pt(){Qe.stop()}function Wt(){Qe.start()}let Qe=new s0;Qe.setAnimationLoop(ut),typeof self<"u"&&Qe.setContext(self),this.setAnimationLoop=function(v){it=v,ue.setAnimationLoop(v),v===null?Qe.stop():Qe.start()},ue.addEventListener("sessionstart",Pt),ue.addEventListener("sessionend",Wt),this.render=function(v,w){if(w!==void 0&&w.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;H!==null&&H.renderStart(v,w);let D=ue.enabled===!0&&ue.isPresenting===!0,R=I!==null&&(Q===null||D)&&I.begin(C,Q);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),w.parent===null&&w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(w),w=ue.getCamera()),v.isScene===!0&&v.onBeforeRender(C,v,w,Q),A=j.get(v,S.length),A.init(w),A.state.textureUnits=at.getTextureUnits(),S.push(A),xe.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),w.isArrayCamera?ce.setFromArrayCamera(w):X.setFromProjectionMatrix(xe,Vi,w.reversedDepth),we=this.localClippingEnabled,ae=ne.init(this.clippingPlanes,we),T=Le.get(v,g.length),T.init(),g.push(T),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let ve=C.xr.getDepthSensingMesh();ve!==null&&st(ve,w,-1/0,C.sortObjects)}st(v,w,0,C.sortObjects),T.finish(),H!==null&&H.updateLights(A.state.lightsArray),C.sortObjects===!0&&T.sort(Je,It),ot=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,ot&&Ye.addToRenderList(T,v),this.info.autoReset===!0&&this.info.reset(),ae===!0&&ne.beginShadows();let N=A.state.shadowsArray;if(Re.render(N,v,w),ae===!0&&ne.endShadows(),(R&&I.hasRenderPass())===!1){let ve=T.opaque,_e=T.transmissive;if(A.setupLights(),w.isArrayCamera){let K=w.cameras;if(_e.length>0)for(let Ze=0,oe=K.length;Ze<oe;Ze++){let De=K[Ze];hn(ve,_e,v,De)}ot&&Ye.render(v);for(let Ze=0,oe=K.length;Ze<oe;Ze++){let De=K[Ze];Et(T,v,De,De.viewport)}}else _e.length>0&&hn(ve,_e,v,w),ot&&Ye.render(v),Et(T,v,w)}Q!==null&&G===0&&(at.updateMultisampleRenderTarget(Q),at.updateRenderTargetMipmap(Q)),R&&I.end(C),v.isScene===!0&&v.onAfterRender(C,v,w),Ne.resetDefaultState(),Z=-1,te=null,S.pop(),S.length>0?(A=S[S.length-1],at.setTextureUnits(A.state.textureUnits),ae===!0&&ne.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,H!==null&&H.renderEnd()};function st(v,w,D,R){if(v.visible===!1)return;if(v.layers.test(w.layers)){if(v.isGroup)D=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(w);else if(v.isLight)A.pushLight(v),v.castShadow&&A.pushShadow(v);else if(v.isSprite){let ve=w.isArrayCamera?ce:X;if(!v.frustumCulled||v.intersectsFrustum(ve)){R&&We.setFromMatrixPosition(v.matrixWorld).applyMatrix4(xe);let _e=ge.update(v),K=v.material;K.visible&&T.push(v,_e,K,D,We.z,null,w)}}else if(v.isMesh||v.isLine||v.isPoints){let ve=w.isArrayCamera?ce:X;if(!v.frustumCulled||v.intersectsFrustum(ve)){let _e=ge.update(v),K=v.material;if(R&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),We.copy(v.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),We.copy(_e.boundingSphere.center)),We.applyMatrix4(v.matrixWorld).applyMatrix4(xe)),Array.isArray(K)){let Ze=_e.groups;for(let oe=0,De=Ze.length;oe<De;oe++){let Ae=Ze[oe],je=K[Ae.materialIndex];je&&je.visible&&T.push(v,_e,je,D,We.z,Ae,w)}}else K.visible&&T.push(v,_e,K,D,We.z,null,w)}}}let se=v.children;for(let ve=0,_e=se.length;ve<_e;ve++)st(se[ve],w,D,R)}function Et(v,w,D,R){let{opaque:N,transmissive:se,transparent:ve}=v;A.setupLightsView(D),ae===!0&&ne.setGlobalState(C.clippingPlanes,D),R&&Te.viewport(pe.copy(R)),N.length>0&&rn(N,w,D),se.length>0&&rn(se,w,D),ve.length>0&&rn(ve,w,D),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function hn(v,w,D,R){if((D.isScene===!0?D.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[R.id]===void 0){let Ae=bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[R.id]=new Ri(1,1,{generateMipmaps:!0,type:Ae?cs:gi,minFilter:kr,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ft.workingColorSpace})}let se=A.state.transmissionRenderTarget[R.id],ve=R.viewport||pe;se.setSize(ve.z*C.transmissionResolutionScale,ve.w*C.transmissionResolutionScale);let _e=C.getRenderTarget(),K=C.getActiveCubeFace(),Ze=C.getActiveMipmapLevel();C.setRenderTarget(se),C.getClearColor($),Se=C.getClearAlpha(),Se<1&&C.setClearColor(16777215,.5),C.clear(),ot&&Ye.render(D);let oe=C.toneMapping;C.toneMapping=As;let De=R.viewport;if(R.viewport!==void 0&&(R.viewport=void 0),A.setupLightsView(R),ae===!0&&ne.setGlobalState(C.clippingPlanes,R),rn(v,D,R),at.updateMultisampleRenderTarget(se),at.updateRenderTargetMipmap(se),bt.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let je=0,Mt=w.length;je<Mt;je++){let pt=w[je],{object:vt,geometry:an,material:$e,group:Tn}=pt;if($e.side===mi&&vt.layers.test(R.layers)){let Dt=$e.side;$e.side=li,$e.needsUpdate=!0,Hn(vt,D,R,an,$e,Tn),$e.side=Dt,$e.needsUpdate=!0,Ae=!0}}Ae===!0&&(at.updateMultisampleRenderTarget(se),at.updateRenderTargetMipmap(se))}C.setRenderTarget(_e,K,Ze),C.setClearColor($,Se),De!==void 0&&(R.viewport=De),C.toneMapping=oe}function rn(v,w,D){let R=w.isScene===!0?w.overrideMaterial:null;for(let N=0,se=v.length;N<se;N++){let ve=v[N],{object:_e,geometry:K,group:Ze}=ve,oe=ve.material;oe.allowOverride===!0&&R!==null&&(oe=R),_e.layers.test(D.layers)&&Hn(_e,w,D,K,oe,Ze)}}function Hn(v,w,D,R,N,se){H!==null&&N.isNodeMaterial&&H.setObject(v,N),v.onBeforeRender(C,w,D,R,N,se),v.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),N.onBeforeRender(C,w,D,R,v,se),N.transparent===!0&&N.side===mi&&N.forceSinglePass===!1?(N.side=li,N.needsUpdate=!0,C.renderBufferDirect(D,w,R,N,v,se),N.side=pr,N.needsUpdate=!0,C.renderBufferDirect(D,w,R,N,v,se),N.side=mi):C.renderBufferDirect(D,w,R,N,v,se),v.onAfterRender(C,w,D,R,N,se)}function mn(v){let w=0;for(let D of v)D.texture!==null&&w++;return w}function si(v,w,D){w.isScene!==!0&&(w=Ke);let R=nt.get(v),N=A.state.lights,se=A.state.shadowsArray,ve=N.state.version,_e=le.getParameters(v,N.state,se,w,D,A.state.lightProbeGridArray),K=le.getProgramCacheKey(_e),Ze=R.programs;R.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?w.environment:null,R.fog=w.fog;let oe=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;R.envMap=L.get(v.envMap||R.environment,oe),R.envMapRotation=R.environment!==null&&v.envMap===null?w.environmentRotation:v.envMapRotation,Ze===void 0&&(v.addEventListener("dispose",xt),Ze=new Map,R.programs=Ze,R.programVariants=new Map);let De=Ze.get(K);if(De!==void 0){if(R.currentProgram===De&&R.lightsStateVersion===ve)return Wn(v,_e),De}else _e.uniforms=le.getUniforms(v),H!==null&&v.isNodeMaterial&&H.build(v,D,_e),v.onBeforeCompile(_e,C),De=le.acquireProgram(_e,K),Ze.set(K,De),R.uniforms=_e.uniforms;let Ae=R.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ae.clippingPlanes=ne.uniform),Wn(v,_e),R.needsLights=P(v),R.lightsStateVersion=ve,R.needsLights&&(Ae.ambientLightColor.value=N.state.ambient,Ae.sunLights.value=N.state.sun,Ae.sunLightShadows.value=N.state.sunShadow,Ae.directionalLights.value=N.state.directional,Ae.directionalLightShadows.value=N.state.directionalShadow,Ae.spotLights.value=N.state.spot,Ae.spotLightShadows.value=N.state.spotShadow,Ae.rectAreaLights.value=N.state.rectArea,Ae.ltc_1.value=N.state.rectAreaLTC1,Ae.ltc_2.value=N.state.rectAreaLTC2,Ae.pointLights.value=N.state.point,Ae.pointLightShadows.value=N.state.pointShadow,Ae.hemisphereLights.value=N.state.hemi,Ae.sunShadowMatrix.value=N.state.sunShadowMatrix,Ae.sunShadowCascade.value=N.state.sunShadowCascade,Ae.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ae.spotLightMatrix.value=N.state.spotLightMatrix,Ae.spotLightMap.value=N.state.spotLightMap,Ae.pointShadowMatrix.value=N.state.pointShadowMatrix),R.numLightProbeGrids=mn(A.state.lightProbeGridArray),R.currentProgram=De,R.uniformsList=null,De}function ts(v,w,D,R,N){let se=nt.get(v),ve=se.currentProgram.id+","+R+","+N,_e=se.programVariants.get(ve);return _e===void 0?(_e=si(v,w,D),se.programVariants.set(ve,_e)):(se.currentProgram=_e,se.uniformsList=null,se.outputColorSpace=R,se.toneMapping=N),_e}function bi(v){if(v.uniformsList===null){let w=v.currentProgram.getUniforms();v.uniformsList=Xa.seqWithValue(w.seq,v.uniforms)}return v.uniformsList}function Wn(v,w){let D=nt.get(v);D.outputColorSpace=w.outputColorSpace,D.batching=w.batching,D.batchingColor=w.batchingColor,D.instancing=w.instancing,D.instancingColor=w.instancingColor,D.instancingMorph=w.instancingMorph,D.skinning=w.skinning,D.morphTargets=w.morphTargets,D.morphNormals=w.morphNormals,D.morphColors=w.morphColors,D.morphTargetsCount=w.morphTargetsCount,D.numClippingPlanes=w.numClippingPlanes,D.numIntersection=w.numClipIntersection,D.vertexAlphas=w.vertexAlphas,D.vertexTangents=w.vertexTangents,D.toneMapping=w.toneMapping}function fe(v,w,D,R,N){w.isScene!==!0&&(w=Ke),at.resetTextureUnits();let se=w.fog,ve=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?w.environment:null,_e=Q===null?C.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ft.workingColorSpace,K=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap,Ze=L.get(R.envMap||ve,K),oe=R.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,De=!!D.attributes.tangent&&(!!R.normalMap||R.anisotropy>0),Ae=!!D.morphAttributes.position,je=!!D.morphAttributes.normal,Mt=!!D.morphAttributes.color,pt=As;R.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(pt=C.toneMapping);let vt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,an=vt!==void 0?vt.length:0,$e=nt.get(R),Tn=A.state.lights;if(ae===!0&&(we===!0||v!==te)){let qt=v===te&&R.id===Z;ne.setState(R,v,qt)}let Dt=!1,di=!1;R.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==Tn.state.version||N.isBatchedMesh&&$e.batching===!1||!N.isBatchedMesh&&$e.batching===!0||N.isBatchedMesh&&$e.batchingColor===!0&&N._colorsTexture===null||N.isBatchedMesh&&$e.batchingColor===!1&&N._colorsTexture!==null||N.isInstancedMesh&&$e.instancing===!1||!N.isInstancedMesh&&$e.instancing===!0||N.isSkinnedMesh&&$e.skinning===!1||!N.isSkinnedMesh&&$e.skinning===!0||N.isInstancedMesh&&$e.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&$e.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&$e.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&$e.instancingMorph===!1&&N.morphTexture!==null||$e.envMap!==Ze||R.fog===!0&&$e.fog!==se||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==ne.numPlanes||$e.numIntersection!==ne.numIntersection)||$e.vertexAlphas!==oe||$e.vertexTangents!==De||$e.morphTargets!==Ae||$e.morphNormals!==je||$e.morphColors!==Mt||$e.morphTargetsCount!==an||$e.numLightProbeGrids!==mn(A.state.lightProbeGridArray)?Dt=!0:($e.outputColorSpace!==_e||$e.toneMapping!==pt)&&(di=!0):(Dt=!0,$e.__version=R.version);let on=$e.currentProgram;(Dt===!0||di===!0)&&(on=di===!0?ts(R,w,N,_e,pt):si(R,w,N),H&&R.isNodeMaterial&&H.onUpdateProgram(R,on,$e));let Ei=!1,dn=!1,ki=!1,Nt=on.getUniforms(),An=$e.uniforms;if(Te.useProgram(on.program)&&(Ei=!0,dn=!0,ki=!0),R.id!==Z&&(Z=R.id,dn=!0),Ei||te!==v){Te.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Nt.setValue(k,"projectionMatrix",v.projectionMatrix),Nt.setValue(k,"viewMatrix",v.matrixWorldInverse);let _n=Nt.map.cameraPosition;_n!==void 0&&_n.setValue(k,Fe.setFromMatrixPosition(v.matrixWorld)),At.logarithmicDepthBuffer&&Nt.setValue(k,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(R.isMeshPhongMaterial||R.isMeshToonMaterial||R.isMeshLambertMaterial||R.isMeshBasicMaterial||R.isMeshStandardMaterial||R.isShaderMaterial)&&Nt.setValue(k,"isOrthographic",v.isOrthographicCamera===!0),te!==v&&(te=v,dn=!0,ki=!0)}if($e.needsLights&&(Tn.state.sunShadowMap.length>0&&Nt.setValue(k,"sunShadowMap",Tn.state.sunShadowMap,at),Tn.state.directionalShadowMap.length>0&&Nt.setValue(k,"directionalShadowMap",Tn.state.directionalShadowMap,at),Tn.state.spotShadowMap.length>0&&Nt.setValue(k,"spotShadowMap",Tn.state.spotShadowMap,at),Tn.state.pointShadowMap.length>0&&Nt.setValue(k,"pointShadowMap",Tn.state.pointShadowMap,at)),N.isSkinnedMesh){Nt.setOptional(k,N,"bindMatrix"),Nt.setOptional(k,N,"bindMatrixInverse");let qt=N.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),Nt.setValue(k,"boneTexture",qt.boneTexture,at))}N.isBatchedMesh&&(Nt.setOptional(k,N,"batchingTexture"),Nt.setValue(k,"batchingTexture",N._matricesTexture,at),Nt.setOptional(k,N,"batchingIdTexture"),Nt.setValue(k,"batchingIdTexture",N._indirectTexture,at),Nt.setOptional(k,N,"batchingColorTexture"),N._colorsTexture!==null&&Nt.setValue(k,"batchingColorTexture",N._colorsTexture,at));let gn=D.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&O.update(N,D,on),(dn||$e.receiveShadow!==N.receiveShadow)&&($e.receiveShadow=N.receiveShadow,Nt.setValue(k,"receiveShadow",N.receiveShadow)),(R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial)&&R.envMap===null&&w.environment!==null&&(An.envMapIntensity.value=w.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=nM()),dn){if(Nt.setValue(k,"toneMappingExposure",C.toneMappingExposure),$e.needsLights&&Dn(An,ki),se&&R.fog===!0&&Ie.refreshFogUniforms(An,se),Ie.refreshMaterialUniforms(An,R,Pe,Xe,A.state.transmissionRenderTarget[v.id]),$e.needsLights&&$e.numLightProbeGrids>0){let qt=y,_n=0;for(let Hi of A.state.lightProbeGridArray)Hi.texture!==null&&(qt.textures[_n]=Hi.texture,qt.min[_n]=Hi.boundingBox.min,qt.max[_n]=Hi.boundingBox.max,qt.resolution[_n]=Hi.resolution,qt.intensity[_n]=Hi.intensity,_n++);for(let Hi in qt)qt[Hi].length=_n;An.probesSH.value=qt.textures,An.probesMin.value=qt.min,An.probesMax.value=qt.max,An.probesResolution.value=qt.resolution,An.probesIntensity.value=qt.intensity}Xa.upload(k,bi($e),An,at)}if(R.isShaderMaterial&&R.uniformsNeedUpdate===!0&&(Xa.upload(k,bi($e),An,at),R.uniformsNeedUpdate=!1),R.isSpriteMaterial&&Nt.setValue(k,"center",N.center),Nt.setValue(k,"modelViewMatrix",N.modelViewMatrix),Nt.setValue(k,"normalMatrix",N.normalMatrix),Nt.setValue(k,"modelMatrix",N.matrixWorld),R.uniformsGroups!==void 0){let qt=R.uniformsGroups;for(let _n=0,Hi=qt.length;_n<Hi;_n++){let po=qt[_n];Ee.update(po,on),Ee.bind(po,on)}}return on}function Dn(v,w){v.ambientLightColor.needsUpdate=w,v.sunLights.needsUpdate=w,v.sunLightShadows.needsUpdate=w,v.directionalLights.needsUpdate=w,v.directionalLightShadows.needsUpdate=w,v.pointLights.needsUpdate=w,v.pointLightShadows.needsUpdate=w,v.spotLights.needsUpdate=w,v.spotLightShadows.needsUpdate=w,v.rectAreaLights.needsUpdate=w,v.hemisphereLights.needsUpdate=w}function P(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(v,w,D){let R=nt.get(v);R.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,R.__autoAllocateDepthBuffer===!1&&(R.__useRenderToTexture=!1),nt.get(v.texture).__webglTexture=w,nt.get(v.depthTexture).__webglTexture=R.__autoAllocateDepthBuffer?void 0:D,R.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,w){let D=nt.get(v);D.__webglFramebuffer=w,D.__useDefaultFramebuffer=w===void 0},this.setRenderTarget=function(v,w=0,D=0){Q=v,q=w,G=D;let R=null,N=!1,se=!1;if(v){let _e=nt.get(v);if(_e.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(k.FRAMEBUFFER,_e.__webglFramebuffer),pe.copy(v.viewport),ye.copy(v.scissor),J=v.scissorTest,Te.viewport(pe),Te.scissor(ye),Te.setScissorTest(J),Z=-1;return}else if(_e.__webglFramebuffer===void 0)at.setupRenderTarget(v);else if(_e.__hasExternalTextures)at.rebindTextures(v,nt.get(v.texture).__webglTexture,nt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let oe=v.depthTexture;if(_e.__boundDepthTexture!==oe){if(oe!==null&&nt.has(oe)&&(v.width!==oe.image.width||v.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(v)}}let K=v.texture;(K.isData3DTexture||K.isDataArrayTexture||K.isCompressedArrayTexture)&&(se=!0);let Ze=nt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ze[w])?R=Ze[w][D]:R=Ze[w],N=!0):v.samples>0&&at.useMultisampledRTT(v)===!1?R=nt.get(v).__webglMultisampledFramebuffer:Array.isArray(Ze)?R=Ze[D]:R=Ze,pe.copy(v.viewport),ye.copy(v.scissor),J=v.scissorTest}else pe.copy(et).multiplyScalar(Pe).round(),ye.copy(me).multiplyScalar(Pe).round(),J=re;if(D!==0&&(R=U),Te.bindFramebuffer(k.FRAMEBUFFER,R)&&Te.drawBuffers(v,R),Te.viewport(pe),Te.scissor(ye),Te.setScissorTest(J),N){let _e=nt.get(v.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+w,_e.__webglTexture,D)}else if(se){let _e=w;for(let K=0;K<v.textures.length;K++){let Ze=nt.get(v.textures[K]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+K,Ze.__webglTexture,D,_e)}}else if(v!==null&&D!==0){let _e=nt.get(v.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_e.__webglTexture,D)}Z=-1};function ee(v){let w=nt.get(v);return(w.__readFormat!==v.format||w.__readType!==v.type)&&(w.__readFormat=v.format,w.__readType=v.type,w.__formatReadable=At.textureFormatReadable(v.format),w.__typeReadable=At.textureTypeReadable(v.type)),w}this.readRenderTargetPixels=function(v,w,D,R,N,se,ve,_e=0){if(!(v&&v.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let K=nt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ve!==void 0&&(K=K[ve]),Array.isArray(K)&&(K=K[0]),K){let Ze=Te.getBoundFramebuffer(k.READ_FRAMEBUFFER);Te.bindFramebuffer(k.READ_FRAMEBUFFER,K);try{let oe=v.textures[_e],De=oe.format,Ae=oe.type;v.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+_e);let je=ee(oe);if(je.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}w>=0&&w<=v.width-R&&D>=0&&D<=v.height-N&&k.readPixels(w,D,R,N,Me.convert(De),Me.convert(Ae),se)}finally{Te.bindFramebuffer(k.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(v,w,D,R,N,se,ve,_e=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let K=nt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ve!==void 0&&(K=K[ve]),Array.isArray(K)&&(K=K[0]),K)if(w>=0&&w<=v.width-R&&D>=0&&D<=v.height-N){let Ze=Te.getBoundFramebuffer(k.READ_FRAMEBUFFER);Te.bindFramebuffer(k.READ_FRAMEBUFFER,K);let oe=v.textures[_e],De=oe.format,Ae=oe.type;v.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+_e);let je=ee(oe);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Mt),k.bufferData(k.PIXEL_PACK_BUFFER,se.byteLength,k.STREAM_READ),k.readPixels(w,D,R,N,Me.convert(De),Me.convert(Ae),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),Te.bindFramebuffer(k.READ_FRAMEBUFFER,Ze);let pt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Am(k,pt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Mt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,se),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Mt),k.deleteSync(pt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,w=null,D=0){let R=Math.pow(2,-D),N=Math.floor(v.image.width*R),se=Math.floor(v.image.height*R),ve=w!==null?w.x:0,_e=w!==null?w.y:0;at.setTexture2D(v,0),Te.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,D,0,0,ve,_e,N,se),Te.unbindTexture()},this.copyTextureToTexture=function(v,w,D=null,R=null,N=0,se=0){let ve,_e,K,Ze,oe,De,Ae,je,Mt,pt=v.isCompressedTexture?v.mipmaps[se]:v.image;if(D!==null)ve=D.max.x-D.min.x,_e=D.max.y-D.min.y,K=D.isBox3?D.max.z-D.min.z:1,Ze=D.min.x,oe=D.min.y,De=D.isBox3?D.min.z:0;else{let Nt=Math.pow(2,-N);ve=Math.floor(v.width*Nt),_e=Math.floor(v.height*Nt),v.isDataArrayTexture?K=pt.depth:v.isData3DTexture?K=Math.floor(pt.depth*Nt):K=1,Ze=0,oe=0,De=0}R!==null?(Ae=R.x,je=R.y,Mt=R.z):(Ae=0,je=0,Mt=0);let vt=Me.convert(w.format),an=Me.convert(w.type),$e;w.isData3DTexture?(at.setTexture3D(w,0),$e=k.TEXTURE_3D):w.isDataArrayTexture||w.isCompressedArrayTexture?(at.setTexture2DArray(w,0),$e=k.TEXTURE_2D_ARRAY):(at.setTexture2D(w,0),$e=k.TEXTURE_2D),Te.activeTexture(k.TEXTURE0),Te.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,w.flipY),Te.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),Te.pixelStorei(k.UNPACK_ALIGNMENT,w.unpackAlignment);let Tn=Te.getParameter(k.UNPACK_ROW_LENGTH),Dt=Te.getParameter(k.UNPACK_IMAGE_HEIGHT),di=Te.getParameter(k.UNPACK_SKIP_PIXELS),on=Te.getParameter(k.UNPACK_SKIP_ROWS),Ei=Te.getParameter(k.UNPACK_SKIP_IMAGES);Te.pixelStorei(k.UNPACK_ROW_LENGTH,pt.width),Te.pixelStorei(k.UNPACK_IMAGE_HEIGHT,pt.height),Te.pixelStorei(k.UNPACK_SKIP_PIXELS,Ze),Te.pixelStorei(k.UNPACK_SKIP_ROWS,oe),Te.pixelStorei(k.UNPACK_SKIP_IMAGES,De);let dn=v.isDataArrayTexture||v.isData3DTexture,ki=w.isDataArrayTexture||w.isData3DTexture;if(v.isDepthTexture){let Nt=nt.get(v),An=nt.get(w),gn=nt.get(Nt.__renderTarget),qt=nt.get(An.__renderTarget);Te.bindFramebuffer(k.READ_FRAMEBUFFER,gn.__webglFramebuffer),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let _n=0;_n<K;_n++)dn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,nt.get(v).__webglTexture,N,De+_n),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,nt.get(w).__webglTexture,se,Mt+_n)),k.blitFramebuffer(Ze,oe,Ze+ve,oe+_e,Ae,je,Ae+ve,je+_e,k.DEPTH_BUFFER_BIT,k.NEAREST);Te.bindFramebuffer(k.READ_FRAMEBUFFER,null),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(N!==0||v.isRenderTargetTexture||nt.has(v)){let Nt=nt.get(v),An=nt.get(w);Te.bindFramebuffer(k.READ_FRAMEBUFFER,F),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,W);for(let gn=0;gn<K;gn++)dn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Nt.__webglTexture,N,De+gn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Nt.__webglTexture,N),ki?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,An.__webglTexture,se,Mt+gn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,An.__webglTexture,se),N!==0?k.blitFramebuffer(Ze,oe,Ze+ve,oe+_e,Ae,je,Ae+ve,je+_e,k.COLOR_BUFFER_BIT,k.NEAREST):ki?k.copyTexSubImage3D($e,se,Ae,je,Mt+gn,Ze,oe,ve,_e):k.copyTexSubImage2D($e,se,Ae,je,Ze,oe,ve,_e);Te.bindFramebuffer(k.READ_FRAMEBUFFER,null),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ki?v.isDataTexture||v.isData3DTexture?k.texSubImage3D($e,se,Ae,je,Mt,ve,_e,K,vt,an,pt.data):w.isCompressedArrayTexture?k.compressedTexSubImage3D($e,se,Ae,je,Mt,pt.width,pt.height,K,vt,pt.data):k.texSubImage3D($e,se,Ae,je,Mt,ve,_e,K,vt,an,pt):v.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,se,Ae,je,ve,_e,vt,an,pt.data):v.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,se,Ae,je,pt.width,pt.height,vt,pt.data):k.texSubImage2D(k.TEXTURE_2D,se,Ae,je,ve,_e,vt,an,pt);Te.pixelStorei(k.UNPACK_ROW_LENGTH,Tn),Te.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Dt),Te.pixelStorei(k.UNPACK_SKIP_PIXELS,di),Te.pixelStorei(k.UNPACK_SKIP_ROWS,on),Te.pixelStorei(k.UNPACK_SKIP_IMAGES,Ei),se===0&&w.generateMipmaps===!0&&w.mipmapsAutoUpdate===!0&&k.generateMipmap($e),Te.unbindTexture()},this.initRenderTarget=function(v){nt.get(v).__webglFramebuffer===void 0&&at.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?at.setTextureCube(v,0):v.isData3DTexture?at.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?at.setTexture2DArray(v,0):at.setTexture2D(v,0),Te.unbindTexture()},this.resetState=function(){q=0,G=0,Q=null,Te.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}};var ml=new B;function Zi(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;ml.copy(e),ml[n]=0,ml.normalize();let c=.5*a/(a+o),u=1-ml.angleTo(s)/l;return Math.sign(ml[t])===1?u*c:o/(a+o)+c+c*(1-u)}var Ja=class s extends Pi{constructor(e=1,t=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new B,c=new B,u=new B(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,x=new B,p=.5/a;for(let _=0,M=0;_<d.length;_+=3,M+=2)switch(l.fromArray(d,_),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),d[_+0]=u.x*Math.sign(l.x)+c.x*r,d[_+1]=u.y*Math.sign(l.y)+c.y*r,d[_+2]=u.z*Math.sign(l.z)+c.z*r,h[_+0]=c.x,h[_+1]=c.y,h[_+2]=c.z,Math.floor(_/m)){case 0:x.set(1,0,0),f[M+0]=Zi(x,c,"z","y",r,n),f[M+1]=1-Zi(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[M+0]=1-Zi(x,c,"z","y",r,n),f[M+1]=1-Zi(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[M+0]=1-Zi(x,c,"x","z",r,e),f[M+1]=Zi(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[M+0]=1-Zi(x,c,"x","z",r,e),f[M+1]=1-Zi(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[M+0]=1-Zi(x,c,"x","y",r,e),f[M+1]=1-Zi(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[M+0]=Zi(x,c,"x","y",r,e),f[M+1]=1-Zi(x,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function Ks(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function b0(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}var yi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ml={duration:.5,overwrite:!1,delay:0},xf,qn,pn,Ji=1e8,Zt=1/Ji,uf=Math.PI*2,iM=uf/4,sM=0,E0=Math.sqrt,rM=Math.cos,aM=Math.sin,zn=function(e){return typeof e=="string"},Rn=function(e){return typeof e=="function"},js=function(e){return typeof e=="number"},sh=function(e){return typeof e>"u"},Ls=function(e){return typeof e=="object"},vi=function(e){return e!==!1},vf=function(){return typeof window<"u"},Yu=function(e){return Rn(e)||zn(e)},T0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},jn=Array.isArray,oM=/random\([^)]+\)/g,lM=/,\s*/g,m0=/(?:-?\.?\d|\.)+/gi,yf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,qr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,nf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Mf=/[+-]=-?[.\d]+/,cM=/[^,'"\[\]\s]+/gi,uM=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Sn,Ps,hf,Sf,Ui={},Ku={},A0,w0=function(e){return(Ku=Qa(e,Ui))&&ei},rh=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Sl=function(e,t){return!t&&console.warn(e)},R0=function(e,t){return e&&(Ui[e]=t)&&Ku&&(Ku[e]=t)||Ui},bl=function(){return 0},hM={suppressEvents:!0,isStart:!0,kill:!1},Zu={suppressEvents:!0,kill:!1},dM={suppressEvents:!0},bf={},xr=[],df={},C0,_i={},sf={},g0=30,$u=[],Ef="",Tf=function(e){var t=e[0],n,i;if(Ls(t)||Rn(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=$u.length;i--&&!$u[i].targetTest(t););n=$u[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Cf(e[i],n)))||e.splice(i,1);return e},vr=function(e){return e._gsap||Tf(Ki(e))[0]._gsap},Af=function(e,t,n){return(n=e[t])&&Rn(n)?e[t]():sh(n)&&e.getAttribute&&e.getAttribute(t)||n},ui=function(e,t){return(e=e.split(",")).forEach(t)||e},Cn=function(e){return Math.round(e*1e5)/1e5||0},Mn=function(e){return Math.round(e*1e7)/1e7||0},Yr=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},fM=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Qu=function(){var e=xr.length,t=xr.slice(0),n,i;for(df={},xr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},wf=function(e){return!!(e._initted||e._startAt||e.add)},P0=function(e,t,n,i){xr.length&&!qn&&Qu(),e.render(t,n,i||!!(qn&&t<0&&wf(e))),xr.length&&!qn&&Qu()},I0=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(cM).length<2?t:zn(e)?e.trim():e},L0=function(e){return e},Fi=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},pM=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},Qa=function(e,t){for(var n in t)e[n]=t[n];return e},_0=function s(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Ls(t[n])?s(e[n]||(e[n]={}),t[n]):t[n]);return e},ju=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},xl=function(e){var t=e.parent||Sn,n=e.keyframes?pM(jn(e.keyframes)):Fi;if(vi(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},mM=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},D0=function(e,t,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var a=e[i],o;if(r)for(o=t[r];a&&a[r]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=a,t.parent=t._dp=e,t},ah=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,a=t._next;r?r._next=a:e[n]===t&&(e[n]=a),a?a._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},yr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Vr=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},gM=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},ff=function(e,t,n,i){return e._startAt&&(qn?e._startAt.revert(Zu):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},_M=function s(e){return!e||e._ts&&s(e.parent)},x0=function(e){return e._repeat?ja(e._tTime,e=e.duration()+e._rDelay)*e:0},ja=function(e,t){var n=Math.floor(e=Mn(e/t));return e&&n===e?n-1:n},eh=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},oh=function(e){return e._end=Mn(e._start+(e._tDur/Math.abs(e._ts||e._rts||Zt)||0))},lh=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Mn(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),oh(e),n._dirty||Vr(n,e)),e},N0=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=eh(e.rawTime(),t),(!t._dur||wl(0,t.totalDuration(),n)-t._tTime>Zt)&&t.render(n,!0)),Vr(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Zt}},Is=function(e,t,n,i){return t.parent&&yr(t),t._start=Mn((js(n)?n:!n&&th(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Sn?$i(e,n,t):e._time)+t._delay),t._end=Mn(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),D0(e,t,"_first","_last",e._sort?"_start":0),th(t)||(e._recent=t),i||N0(e,t),e._ts<0&&lh(e,e._tTime),e},U0=function(e,t){return(Ui.ScrollTrigger||rh("scrollTrigger",t))&&Ui.ScrollTrigger.create(t,e)},F0=function(e,t,n,i,r){if(Lf(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!qn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&C0!==xi.frame)return xr.push(e),e._lazy=[r,i],1},xM=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},th=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},vM=function(e,t,n,i){var r=e.ratio,a=t<0||!t&&(!e._start&&xM(e)&&!(!e._initted&&th(e))||(e._ts<0||e._dp._ts<0)&&!th(e))?0:1,o=e._rDelay,l=0,c,u,d;if(o&&e._repeat&&(l=wl(0,e._tDur,t),u=ja(l,o),e._yoyo&&u&1&&(a=1-a),u!==ja(e._tTime,o)&&(r=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==r||qn||i||e._zTime===Zt||!t&&e._zTime){if(!e._initted&&F0(e,t,i,n,l))return;for(d=e._zTime,e._zTime=t||(n?Zt:0),n||(n=t&&!d),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&ff(e,t,n,!0),e._onUpdate&&!n&&Ni(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&Ni(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&yr(e,1),!n&&!qn&&(Ni(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},yM=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},eo=function(e,t,n,i){var r=e._repeat,a=Mn(t)||0,o=e._tTime/e._tDur;return o&&!i&&(e._time*=a/e._dur),e._dur=a,e._tDur=r?r<0?1e10:Mn(a*(r+1)+e._rDelay*r):a,o>0&&!i&&lh(e,e._tTime=e._tDur*o),e.parent&&oh(e),n||Vr(e.parent,e),e},v0=function(e){return e instanceof Qn?Vr(e):eo(e,e._dur)},MM={_start:0,endTime:bl,totalDuration:bl},$i=function s(e,t,n){var i=e.labels,r=e._recent||MM,a=e.duration()>=Ji?r.endTime(!1):e._dur,o,l,c;return zn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?r:n).totalDuration()/100:1)):o<0?(t in i||(i[t]=a),i[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&n&&(l=l/100*(jn(n)?n[0]:n).totalDuration()),o>1?s(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},vl=function(e,t,n){var i=js(t[1]),r=(i?2:1)+(e<2?0:1),a=t[r],o,l;if(i&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=vi(l.vars.inherit)&&l.parent;a.immediateRender=vi(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[r-1]}return new Ln(t[0],a,t[r+1])},Mr=function(e,t){return e||e===0?t(e):t},wl=function(e,t,n){return n<e?e:n>t?t:n},Yn=function(e,t){return!zn(e)||!(t=uM.exec(e))?"":t[1]},SM=function(e,t,n){return Mr(n,function(i){return wl(e,t,i)})},pf=[].slice,O0=function(e,t){return e&&Ls(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Ls(e[0]))&&!e.nodeType&&e!==Ps},bM=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return zn(i)&&!t||O0(i,1)?(r=n).push.apply(r,Ki(i)):n.push(i)})||n},Ki=function(e,t,n){return pn&&!t&&pn.selector?pn.selector(e):zn(e)&&!n&&(hf||!to())?pf.call((t||Sf).querySelectorAll(e),0):jn(e)?bM(e,n):O0(e)?pf.call(e,0):e?[e]:[]},mf=function(e){return e=Ki(e)[0]||Sl("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Ki(t,n.querySelectorAll?n:n===e?Sl("Invalid scope")||Sf.createElement("div"):e)}},B0=function(e){return e.sort(function(){return .5-Math.random()})},z0=function(e){if(Rn(e))return e;var t=Ls(e)?e:{each:e},n=Wr(t.ease),i=t.from||0,r=parseFloat(t.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=t.axis,u=i,d=i;return zn(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(u=i[0],d=i[1]),function(h,f,m){var x=(m||t).length,p=a[x],_,M,E,y,T,A,g,S,I;if(!p){if(I=t.grid==="auto"?0:(t.grid||[1,Ji])[1],!I){for(g=-Ji;g<(g=m[I++].getBoundingClientRect().left)&&I<x;);I<x&&I--}for(p=a[x]=[],_=l?Math.min(I,x)*u-.5:i%I,M=I===Ji?0:l?x*d/I-.5:i/I|0,g=0,S=Ji,A=0;A<x;A++)E=A%I-_,y=M-(A/I|0),p[A]=T=c?Math.abs(c==="y"?y:E):E0(E*E+y*y),T>g&&(g=T),T<S&&(S=T);i==="random"&&B0(p),p.max=g-S,p.min=S,p.v=x=(parseFloat(t.amount)||parseFloat(t.each)*(I>x?x-1:c?c==="y"?x/I:I:Math.max(I,x/I))||0)*(i==="edges"?-1:1),p.b=x<0?r-x:r,p.u=Yn(t.amount||t.each)||0,n=n&&x<0?FM(n):n}return x=(p[h]-p.min)/p.max||0,Mn(p.b+(n?n(x):x)*p.v)+p.u}},gf=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=Mn(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(js(n)?0:Yn(n))}},k0=function(e,t){var n=jn(e),i,r;return!n&&Ls(e)&&(i=n=e.radius||Ji,e.values?(e=Ki(e.values),(r=!js(e[0]))&&(i*=i)):e=gf(e.increment)),Mr(t,n?Rn(e)?function(a){return r=e(a),Math.abs(r-a)<=i?r:a}:function(a){for(var o=parseFloat(r?a.x:a),l=parseFloat(r?a.y:0),c=Ji,u=0,d=e.length,h,f;d--;)r?(h=e[d].x-o,f=e[d].y-l,h=h*h+f*f):h=Math.abs(e[d]-o),h<c&&(c=h,u=d);return u=!i||c<=i?e[u]:a,r||u===a||js(a)?u:u+Yn(a)}:gf(e))},H0=function(e,t,n,i){return Mr(jn(e)?!t:n===!0?!!(n=0):!i,function(){return jn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},EM=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,a){return a(r)},i)}},TM=function(e,t){return function(n){return e(parseFloat(n))+(t||Yn(n))}},AM=function(e,t,n){return V0(e,t,0,1,n)},G0=function(e,t,n){return Mr(n,function(i){return e[~~t(i)]})},wM=function s(e,t,n){var i=t-e;return jn(e)?G0(e,s(0,e.length),t):Mr(n,function(r){return(i+(r-e)%i)%i+e})},RM=function s(e,t,n){var i=t-e,r=i*2;return jn(e)?G0(e,s(0,e.length-1),t):Mr(n,function(a){return a=(r+(a-e)%r)%r||0,e+(a>i?r-a:a)})},no=function(e){return e.replace(oM,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(lM);return H0(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},V0=function(e,t,n,i,r){var a=t-e,o=i-n;return Mr(r,function(l){return n+((l-e)/a*o||0)})},CM=function s(e,t,n,i){var r=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!r){var a=zn(e),o={},l,c,u,d,h;if(n===!0&&(i=1)&&(n=null),a)e={p:e},t={p:t};else if(jn(e)&&!jn(t)){for(u=[],d=e.length,h=d-2,c=1;c<d;c++)u.push(s(e[c-1],e[c]));d--,r=function(m){m*=d;var x=Math.min(h,~~m);return u[x](m-x)},n=t}else i||(e=Qa(jn(e)?[]:{},e));if(!u){for(l in t)Pf.call(o,e,l,"get",t[l]);r=function(m){return Uf(m,o)||(a?e.p:e)}}}return Mr(n,r)},y0=function(e,t,n){var i=e.labels,r=Ji,a,o,l;for(a in i)o=i[a]-t,o<0==!!n&&o&&r>(o=Math.abs(o))&&(l=a,r=o);return l},Ni=function(e,t,n){var i=e.vars,r=i[t],a=pn,o=e._ctx,l,c,u;if(r)return l=i[t+"Params"],c=i.callbackScope||e,n&&xr.length&&Qu(),o&&(pn=o),u=l?r.apply(c,l):r.call(c),pn=a,u},gl=function(e){return yr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!qn),e.progress()<1&&Ni(e,"onInterrupt"),e},Ka,W0=[],X0=function(e){if(e)if(e=!e.name&&e.default||e,vf()||e.headless){var t=e.name,n=Rn(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:bl,render:Uf,add:Pf,kill:qM,modifier:XM,rawVars:0},a={targetTest:0,get:0,getSetter:ch,aliases:{},register:0};if(to(),e!==i){if(_i[t])return;Fi(i,Fi(ju(e,r),a)),Qa(i.prototype,Qa(r,ju(e,a))),_i[i.prop=t]=i,e.targetTest&&($u.push(i),bf[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}R0(t,i),e.register&&e.register(ei,i,hi)}else W0.push(e)},jt=255,_l={aqua:[0,jt,jt],lime:[0,jt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,jt],navy:[0,0,128],white:[jt,jt,jt],olive:[128,128,0],yellow:[jt,jt,0],orange:[jt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[jt,0,0],pink:[jt,192,203],cyan:[0,jt,jt],transparent:[jt,jt,jt,0]},rf=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*jt+.5|0},q0=function(e,t,n){var i=e?js(e)?[e>>16,e>>8&jt,e&jt]:0:_l.black,r,a,o,l,c,u,d,h,f,m;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),_l[e])i=_l[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+r+r+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&jt,i&jt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&jt,e&jt]}else if(e.substr(0,3)==="hsl"){if(i=m=e.match(m0),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,a=u<=.5?u*(c+1):u+c-u*c,r=u*2-a,i.length>3&&(i[3]*=1),i[0]=rf(l+1/3,r,a),i[1]=rf(l,r,a),i[2]=rf(l-1/3,r,a);else if(~e.indexOf("="))return i=e.match(yf),n&&i.length<4&&(i[3]=1),i}else i=e.match(m0)||_l.transparent;i=i.map(Number)}return t&&!m&&(r=i[0]/jt,a=i[1]/jt,o=i[2]/jt,d=Math.max(r,a,o),h=Math.min(r,a,o),u=(d+h)/2,d===h?l=c=0:(f=d-h,c=u>.5?f/(2-d-h):f/(d+h),l=d===r?(a-o)/f+(a<o?6:0):d===a?(o-r)/f+2:(r-a)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Y0=function(e){var t=[],n=[],i=-1;return e.split(Qs).forEach(function(r){var a=r.match(qr)||[];t.push.apply(t,a),n.push(i+=a.length+1)}),t.c=n,t},M0=function(e,t,n){var i="",r=(e+i).match(Qs),a=t?"hsla(":"rgba(",o=0,l,c,u,d;if(!r)return e;if(r=r.map(function(h){return(h=q0(h,t,1))&&a+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=Y0(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(Qs,"1").split(qr),d=c.length-1;o<d;o++)i+=c[o]+(~l.indexOf(o)?r.shift()||a+"0,0,0,0)":(u.length?u:r.length?r:n).shift());if(!c)for(c=e.split(Qs),d=c.length-1;o<d;o++)i+=c[o]+r[o];return i+c[d]},Qs=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in _l)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),PM=/hsl[a]?\(/,Rf=function(e){var t=e.join(" "),n;if(Qs.lastIndex=0,Qs.test(t))return n=PM.test(t),e[1]=M0(e[1],n),e[0]=M0(e[0],n,Y0(e[1])),!0},El,xi=(function(){var s=Date.now,e=500,t=33,n=s(),i=n,r=1e3/240,a=r,o=[],l,c,u,d,h,f,m=function x(p){var _=s()-i,M=p===!0,E,y,T,A;if((_>e||_<0)&&(n+=_-t),i+=_,T=i-n,E=T-a,(E>0||M)&&(A=++d.frame,h=T-d.time*1e3,d.time=T=T/1e3,a+=E+(E>=r?0:r-E),y=1),M||(l=c(x)),y)for(f=0;f<o.length;f++)o[f](T,h,A,p)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(p){return h/(1e3/(p||60))},wake:function(){A0&&(!hf&&vf()&&(Ps=hf=window,Sf=Ps.document||{},Ui.gsap=ei,(Ps.gsapVersions||(Ps.gsapVersions=[])).push(ei.version),w0(Ku||Ps.GreenSockGlobals||!Ps.gsap&&Ps||{}),W0.forEach(X0)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(p){return setTimeout(p,a-d.time*1e3+1|0)},El=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),El=0,c=bl},lagSmoothing:function(p,_){e=p||1/0,t=Math.min(_||33,e)},fps:function(p){r=1e3/(p||240),a=d.time*1e3+r},add:function(p,_,M){var E=_?function(y,T,A,g){p(y,T,A,g),d.remove(E)}:p;return d.remove(p),o[M?"unshift":"push"](E),to(),E},remove:function(p,_){~(_=o.indexOf(p))&&o.splice(_,1)&&f>=_&&f--},_listeners:o},d})(),to=function(){return!El&&xi.wake()},Bt={},IM=/^[\d.\-M][\d.\-,\s]/,LM=/["']/g,DM=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,a=n.length,o,l,c;r<a;r++)l=n[r],o=r!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[i]=isNaN(c)?c.replace(LM,"").trim():+c,i=l.substr(o+1).trim();return t},NM=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},UM=function(e){var t=(e+"").split("("),n=Bt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[DM(t[1])]:NM(e).split(",").map(I0)):Bt._CE&&IM.test(e)?Bt._CE("",e):n},FM=function(e){return function(t){return 1-e(1-t)}},Wr=function(e,t){return e&&(Rn(e)?e:Bt[e]||UM(e))||t},Zr=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},a;return ui(e,function(o){Bt[o]=Ui[o]=r,Bt[a=o.toLowerCase()]=n;for(var l in r)Bt[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Bt[o+"."+l]=r[l]}),r},Z0=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},af=function s(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),a=r/uf*(Math.asin(1/i)||0),o=function(u){return u===1?1:i*Math.pow(2,-10*u)*aM((u-a)*r)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:Z0(o);return r=uf/r,l.config=function(c,u){return s(e,c,u)},l},of=function s(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:Z0(n);return i.config=function(r){return s(e,r)},i};ui("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;Zr(s+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});Bt.Linear.easeNone=Bt.none=Bt.Linear.easeIn;Zr("Elastic",af("in"),af("out"),af());(function(s,e){var t=1/e,n=2*t,i=2.5*t,r=function(o){return o<t?s*o*o:o<n?s*Math.pow(o-1.5/e,2)+.75:o<i?s*(o-=2.25/e)*o+.9375:s*Math.pow(o-2.625/e,2)+.984375};Zr("Bounce",function(a){return 1-r(1-a)},r)})(7.5625,2.75);Zr("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});Zr("Circ",function(s){return-(E0(1-s*s)-1)});Zr("Sine",function(s){return s===1?1:-rM(s*iM)+1});Zr("Back",of("in"),of("out"),of());Bt.SteppedEase=Bt.steps=Ui.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,a=1-Zt;return function(o){return((i*wl(0,a,o)|0)+r)*n}}};Ml.ease=Bt["quad.out"];ui("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return Ef+=s+","+s+"Params,"});var Cf=function(e,t){this.id=sM++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Af,this.set=t?t.getSetter:ch},Tl=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,eo(this,+t.duration,1,1),this.data=t.data,pn&&(this._ctx=pn,pn.data.push(this)),El||xi.wake()}var e=s.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,eo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(to(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(lh(this,n),!r._dp||r.parent||N0(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Is(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Zt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),P0(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+x0(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+x0(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?ja(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Zt?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?eh(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Zt?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||r>0&&r<o)&&this.totalTime(wl(-Math.abs(this._delay),o,r),i!==!1),oh(this),gM(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{to(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Zt,a;if(r)for(this._tTime-=Zt,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+Zt){r=!1;break}a=a._next}this.totalTime(i,r)}return this},e.startTime=function(n){if(arguments.length){this._start=Mn(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Is(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(vi(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?eh(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=dM);var i=qn;return qn=n,wf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),qn=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,v0(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,v0(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime($i(this,n),vi(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,vi(i)),this._dur||(this._zTime=-Zt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Zt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Zt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-Zt)},e.eventCallback=function(n,i,r){var a=this.vars;return arguments.length>1?(i?(a[n]=i,r&&(a[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},e.then=function(n){var i=this,r=i._prom;return new Promise(function(a){var o=Rn(n)?n:L0,l=function(){var u=i.then;i.then=null,r&&r(),Rn(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=u),a(o),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){gl(this)},s})();Fi(Tl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Zt,_prom:0,_ps:!1,_rts:1});var Qn=(function(s){b0(e,s);function e(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=vi(n.sortChildren),Sn&&Is(n.parent||Sn,Ks(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&U0(Ks(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,a){return vl(0,arguments,this),this},t.from=function(i,r,a){return vl(1,arguments,this),this},t.fromTo=function(i,r,a,o){return vl(2,arguments,this),this},t.set=function(i,r,a){return r.duration=0,r.parent=this,xl(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Ln(i,r,$i(this,a),1),this},t.call=function(i,r,a){return Is(this,Ln.delayedCall(0,i,r),a)},t.staggerTo=function(i,r,a,o,l,c,u){return a.duration=r,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new Ln(i,a,$i(this,l)),this},t.staggerFrom=function(i,r,a,o,l,c,u){return a.runBackwards=1,xl(a).immediateRender=vi(a.immediateRender),this.staggerTo(i,r,a,o,l,c,u)},t.staggerFromTo=function(i,r,a,o,l,c,u,d){return o.startAt=a,xl(o).immediateRender=vi(o.immediateRender),this.staggerTo(i,r,o,l,c,u,d)},t.render=function(i,r,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:Mn(i),d=this._zTime<0!=i<0&&(this._initted||!c),h,f,m,x,p,_,M,E,y,T,A,g;if(this!==Sn&&u>l&&i>=0&&(u=l),u!==this._tTime||a||d){if(o!==this._time&&c&&(u+=this._time-o,i+=this._time-o),h=u,y=this._start,E=this._ts,_=!E,d&&(c||(o=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(A=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,r,a);if(h=Mn(u%p),u===l?(x=this._repeat,h=c):(T=Mn(u/p),x=~~T,x&&x===T&&(h=c,x--),h>c&&(h=c)),T=ja(this._tTime,p),!o&&this._tTime&&T!==x&&this._tTime-T*p-this._dur<=0&&(T=x),A&&x&1&&(h=c-h,g=1),x!==T&&!this._lock){var S=A&&T&1,I=S===(A&&x&1);if(x<T&&(S=!S),o=S?0:u%c?c:u,this._lock=1,this.render(o||(g?0:Mn(x*p)),r,!c)._lock=0,this._tTime=u,!r&&this.parent&&Ni(this,"onRepeat"),this.vars.repeatRefresh&&!g&&(this.invalidate()._lock=1,T=x),o&&o!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,I&&(this._lock=2,o=S?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!g&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(M=yM(this,Mn(o),Mn(h)),M&&(u-=h-(h=M._start))),this._tTime=u,this._time=h,this._act=!!E,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&u&&c&&!r&&!T&&(Ni(this,"onStart"),this._tTime!==u))return this;if(h>=o&&i>=0)for(f=this._first;f;){if(m=f._next,(f._act||h>=f._start)&&f._ts&&M!==f){if(f.parent!==this)return this.render(i,r,a);if(f.render(f._ts>0?(h-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(h-f._start)*f._ts,r,a),h!==this._time||!this._ts&&!_){M=0,m&&(u+=this._zTime=-Zt);break}}f=m}else{f=this._last;for(var C=i<0?i:h;f;){if(m=f._prev,(f._act||C<=f._end)&&f._ts&&M!==f){if(f.parent!==this)return this.render(i,r,a);if(f.render(f._ts>0?(C-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(C-f._start)*f._ts,r,a||qn&&wf(f)),h!==this._time||!this._ts&&!_){M=0,m&&(u+=this._zTime=C?-Zt:Zt);break}}f=m}}if(M&&!r&&(this.pause(),M.render(h>=o?0:-Zt)._zTime=h>=o?1:-1,this._ts))return this._start=y,oh(this),this.render(i,r,a);this._onUpdate&&!r&&Ni(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(y===this._start||Math.abs(E)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&yr(this,1),!r&&!(i<0&&!o)&&(u||o||!l)&&(Ni(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var a=this;if(js(r)||(r=$i(this,r,i)),!(i instanceof Tl)){if(jn(i))return i.forEach(function(o){return a.add(o,r)}),this;if(zn(i))return this.addLabel(i,r);if(Rn(i))i=Ln.delayedCall(0,i);else return this}return this!==i?Is(this,i,r):this},t.getChildren=function(i,r,a,o){i===void 0&&(i=!0),r===void 0&&(r=!0),a===void 0&&(a=!0),o===void 0&&(o=-Ji);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Ln?r&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,a)))),c=c._next;return l},t.getById=function(i){for(var r=this.getChildren(1,1,1),a=r.length;a--;)if(r[a].vars.id===i)return r[a]},t.remove=function(i){return zn(i)?this.removeLabel(i):Rn(i)?this.killTweensOf(i):(i.parent===this&&ah(this,i),i===this._recent&&(this._recent=this._last),Vr(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Mn(xi.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=$i(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,a){var o=Ln.delayedCall(0,r||bl,a);return o.data="isPause",this._hasPause=1,Is(this,o,$i(this,i))},t.removePause=function(i){var r=this._first;for(i=$i(this,i);r;)r._start===i&&r.data==="isPause"&&yr(r),r=r._next},t.killTweensOf=function(i,r,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)_r!==o[l]&&o[l].kill(i,r);return this},t.getTweensOf=function(i,r){for(var a=[],o=Ki(i),l=this._first,c=js(r),u;l;)l instanceof Ln?fM(l._targets,o)&&(c?(!_r||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&a.push(l):(u=l.getTweensOf(o,r)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(i,r){r=r||{};var a=this,o=$i(a,i),l=r,c=l.startAt,u=l.onStart,d=l.onStartParams,h=l.immediateRender,f,m=Ln.to(a,Fi({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||Zt,onStart:function(){if(a.pause(),!f){var p=r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());m._dur!==p&&eo(m,p,0,1).render(m._time,!0,!0),f=1}u&&u.apply(m,d||[])}},r));return h?m.render(0):m},t.tweenFromTo=function(i,r,a){return this.tweenTo(r,Fi({startAt:{time:$i(this,i)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),y0(this,$i(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),y0(this,$i(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Zt)},t.shiftChildren=function(i,r,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=Mn(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(r)for(c in l)l[c]>=a&&(l[c]+=i);return Vr(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,a;r;)a=r._next,this.remove(r),r=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Vr(this)},t.totalDuration=function(i){var r=0,a=this,o=a._last,l=Ji,c,u,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(d=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Is(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(r-=u,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=Mn(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>r&&o._ts&&(r=o._end),o=c;eo(a,a===Sn&&a._time>r?a._time:r,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(i){if(Sn._ts&&(P0(Sn,eh(i,Sn)),C0=xi.frame),xi.frame>=g0){g0+=yi.autoSleep||120;var r=Sn._first;if((!r||!r._ts)&&yi.autoSleep&&xi._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||xi.sleep()}}},e})(Tl);Fi(Qn.prototype,{_lock:0,_hasPause:0,_forcing:0});var OM=function(e,t,n,i,r,a,o){var l=new hi(this._pt,e,t,0,1,Nf,null,r),c=0,u=0,d,h,f,m,x,p,_,M;for(l.b=n,l.e=i,n+="",i+="",(_=~i.indexOf("random("))&&(i=no(i)),a&&(M=[n,i],a(M,e,t),n=M[0],i=M[1]),h=n.match(nf)||[];d=nf.exec(i);)m=d[0],x=i.substring(c,d.index),f?f=(f+1)%5:x.substr(-5)==="rgba("&&(f=1),m!==h[u++]&&(p=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:x||u===1?x:",",s:p,c:m.charAt(1)==="="?Yr(p,m)-p:parseFloat(m)-p,m:f&&f<4?Math.round:0},c=nf.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(Mf.test(i)||_)&&(l.e=0),this._pt=l,l},Pf=function(e,t,n,i,r,a,o,l,c,u){Rn(i)&&(i=i(r||0,e,a));var d=e[t],h=n!=="get"?n:Rn(d)?c?e[t.indexOf("set")||!Rn(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,f=Rn(d)?c?GM:J0:Df,m;if(zn(i)&&(~i.indexOf("random(")&&(i=no(i)),i.charAt(1)==="="&&(m=Yr(h,i)+(Yn(h)||0),(m||m===0)&&(i=m))),!u||h!==i||_f)return!isNaN(h*i)&&i!==""?(m=new hi(this._pt,e,t,+h||0,i-(h||0),typeof d=="boolean"?WM:K0,0,f),c&&(m.fp=c),o&&m.modifier(o,this,e),this._pt=m):(!d&&!(t in e)&&rh(t,i),OM.call(this,e,t,h,i,f,l||yi.stringFilter,c))},BM=function(e,t,n,i,r){if(Rn(e)&&(e=yl(e,r,t,n,i)),!Ls(e)||e.style&&e.nodeType||jn(e)||T0(e))return zn(e)?yl(e,r,t,n,i):e;var a={},o;for(o in e)a[o]=yl(e[o],r,t,n,i);return a},If=function(e,t,n,i,r,a){var o,l,c,u;if(_i[e]&&(o=new _i[e]).init(r,o.rawVars?t[e]:BM(t[e],i,r,a,n),n,i,a)!==!1&&(n._pt=l=new hi(n._pt,r,e,0,1,o.render,o,0,o.priority),n!==Ka))for(c=n._ptLookup[n._targets.indexOf(r)],u=o._props.length;u--;)c[o._props[u]]=l;return o},_r,_f,Lf=function s(e,t,n){var i=e.vars,r=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,h=i.keyframes,f=i.autoRevert,m=e._dur,x=e._startAt,p=e._targets,_=e.parent,M=_&&_.data==="nested"?_.vars.targets:p,E=e._overwrite==="auto"&&!xf,y=e.timeline,T=i.easeReverse||d,A,g,S,I,C,z,H,U,F,W,q,G,Q;if(y&&(!h||!r)&&(r="none"),e._ease=Wr(r,Ml.ease),e._rEase=T&&(Wr(T)||e._ease),e._from=!y&&!!i.runBackwards,e._from&&(e.ratio=1),!y||h&&!i.stagger){if(U=p[0]?vr(p[0]).harness:0,G=U&&i[U.prop],A=ju(i,bf),x&&(x._zTime<0&&x.progress(1),t<0&&u&&o&&!f?x.render(-1,!0):x.revert(u&&m?Zu:hM),x._lazy=0),a){if(yr(e._startAt=Ln.set(p,Fi({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!x&&vi(l),startAt:null,delay:0,onUpdate:c&&function(){return Ni(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(qn||!o&&!f)&&e._startAt.revert(Zu),o&&m&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&m&&!x){if(t&&(o=!1),S=Fi({overwrite:!1,data:"isFromStart",lazy:o&&!x&&vi(l),immediateRender:o,stagger:0,parent:_},A),G&&(S[U.prop]=G),yr(e._startAt=Ln.set(p,S)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(qn?e._startAt.revert(Zu):e._startAt.render(-1,!0)),e._zTime=t,!o)s(e._startAt,Zt,Zt);else if(!t)return}for(e._pt=e._ptCache=0,l=m&&vi(l)||l&&!m,g=0;g<p.length;g++){if(C=p[g],H=C._gsap||Tf(p)[g]._gsap,e._ptLookup[g]=W={},df[H.id]&&xr.length&&Qu(),q=M===p?g:M.indexOf(C),U&&(F=new U).init(C,G||A,e,q,M)!==!1&&(e._pt=I=new hi(e._pt,C,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(Z){W[Z]=I}),F.priority&&(z=1)),!U||G)for(S in A)_i[S]&&(F=If(S,A,e,q,C,M))?F.priority&&(z=1):W[S]=I=Pf.call(e,C,S,"get",A[S],q,M,0,i.stringFilter);e._op&&e._op[g]&&e.kill(C,e._op[g]),E&&e._pt&&(_r=e,Sn.killTweensOf(C,W,e.globalTime(t)),Q=!e.parent,_r=0),e._pt&&l&&(df[H.id]=1)}z&&Ff(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!Q,h&&t<=0&&y.render(Ji,!0,!0)},zM=function(e,t,n,i,r,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,d,h,f;if(!c)for(c=e._ptCache[t]=[],h=e._ptLookup,f=e._targets.length;f--;){if(u=h[f][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return _f=1,e.vars[t]="+=0",Lf(e,o),_f=0,l?Sl(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)d=c[f],u=d._pt||d,u.s=(i||i===0)&&!r?i:u.s+(i||0)+a*u.c,u.c=n-u.s,d.e&&(d.e=Cn(n)+Yn(d.e)),d.b&&(d.b=u.s+Yn(d.b))},kM=function(e,t){var n=e[0]?vr(e[0]).harness:0,i=n&&n.aliases,r,a,o,l;if(!i)return t;r=Qa({},t);for(a in i)if(a in r)for(l=i[a].split(","),o=l.length;o--;)r[l[o]]=r[a];return r},HM=function(e,t,n,i){var r=t.ease||i||"power1.inOut",a,o;if(jn(t))o=n[e]||(n[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:r})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:r})},yl=function(e,t,n,i,r){return Rn(e)?e.call(t,n,i,r):zn(e)&&~e.indexOf("random(")?no(e):e},nh=Ef+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",$0={};ui(nh+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return $0[s]=1});nh=nh.split(",");var Ln=(function(s){b0(e,s);function e(n,i,r,a){var o;typeof i=="number"&&(r.duration=i,i=r,r=null),o=s.call(this,a?i:xl(i))||this;var l=o.vars,c=l.duration,u=l.delay,d=l.immediateRender,h=l.stagger,f=l.overwrite,m=l.keyframes,x=l.defaults,p=l.scrollTrigger,_=i.parent||Sn,M=(jn(n)||T0(n)?js(n[0]):"length"in i)?[n]:Ki(n),E,y,T,A,g,S,I,C;if(o._targets=M.length?Tf(M):Sl("GSAP target "+n+" not found. https://gsap.com",!yi.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=f,m||h||Yu(c)||Yu(u)){i=o.vars;var z=i.easeReverse||i.yoyoEase;if(E=o.timeline=new Qn({data:"nested",defaults:x||{},targets:_&&_.data==="nested"?_.vars.targets:M}),E.kill(),E.parent=E._dp=Ks(o),E._start=0,h||Yu(c)||Yu(u)){if(A=M.length,I=h&&z0(h),Ls(h))for(g in h)~nh.indexOf(g)&&(C||(C={}),C[g]=h[g]);for(y=0;y<A;y++)T=ju(i,$0),T.stagger=0,z&&(T.easeReverse=z),C&&Qa(T,C),S=M[y],T.duration=+yl(c,Ks(o),y,S,M),T.delay=(+yl(u,Ks(o),y,S,M)||0)-o._delay,!h&&A===1&&T.delay&&(o._delay=u=T.delay,o._start+=u,T.delay=0),E.to(S,T,I?I(y,S,M):0),E._ease=Bt.none;E.duration()?c=u=0:o.timeline=0}else if(m){xl(Fi(E.vars.defaults,{ease:"none"})),E._ease=Wr(m.ease||i.ease||"none");var H=0,U,F,W;if(jn(m))m.forEach(function(q){return E.to(M,q,">")}),E.duration();else{T={};for(g in m)g==="ease"||g==="easeEach"||HM(g,m[g],T,m.easeEach);for(g in T)for(U=T[g].sort(function(q,G){return q.t-G.t}),H=0,y=0;y<U.length;y++)F=U[y],W={ease:F.e,duration:(F.t-(y?U[y-1].t:0))/100*c},W[g]=F.v,E.to(M,W,H),H+=W.duration;E.duration()<c&&E.to({},{duration:c-E.duration()})}}c||o.duration(c=E.duration())}else o.timeline=0;return f===!0&&!xf&&(_r=Ks(o),Sn.killTweensOf(M),_r=0),Is(_,Ks(o),r),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(d||!c&&!m&&o._start===Mn(_._time)&&vi(d)&&_M(Ks(o))&&_.data!=="nested")&&(o._tTime=-Zt,o.render(Math.max(0,-u)||0)),p&&U0(Ks(o),p),o}var t=e.prototype;return t.render=function(i,r,a){var o=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-Zt&&!u?l:i<Zt?0:i,h,f,m,x,p,_,M,E;if(!c)vM(this,i,r,a);else if(d!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=d,E=this.timeline,this._repeat){if(x=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(x*100+i,r,a);if(h=Mn(d%x),d===l?(m=this._repeat,h=c):(p=Mn(d/x),m=~~p,m&&m===p?(h=c,m--):h>c&&(h=c)),_=this._yoyo&&m&1,_&&(h=c-h),p=ja(this._tTime,x),h===o&&!a&&this._initted&&m===p)return this._tTime=d,this;m!==p&&this.vars.repeatRefresh&&!_&&!this._lock&&h!==x&&this._initted&&(this._lock=a=1,this.render(Mn(x*m),!0).invalidate()._lock=0)}if(!this._initted){if(F0(this,u?i:h,a,r,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&m!==p))return this;if(c!==this._dur)return this.render(i,r,a)}if(this._rEase){var y=h<o;if(y!==this._inv){var T=y?o:c-o;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=T?(y?-1:1)/T:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=M=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=M=this._ease(h/c);if(this._from&&(this.ratio=M=1-M),this._tTime=d,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!r&&!p&&(Ni(this,"onStart"),this._tTime!==d))return this;for(f=this._pt;f;)f.r(M,f.d),f=f._next;E&&E.render(i<0?i:E._dur*E._ease(h/this._dur),r,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(u&&ff(this,i,r,a),Ni(this,"onUpdate")),this._repeat&&m!==p&&this.vars.onRepeat&&!r&&this.parent&&Ni(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&ff(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&yr(this,1),!r&&!(u&&!o)&&(d||o||_)&&(Ni(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,a,o,l){El||xi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Lf(this,c),u=this._ease(c/this._dur),zM(this,i,r,a,o,u,c,l)?this.resetTo(i,r,a,o,1):(lh(this,0),this.parent||D0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?gl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!qn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,_r&&_r.vars.overwrite!==!0)._first||gl(this),this.parent&&a!==this.timeline.totalDuration()&&eo(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?Ki(i):o,c=this._ptLookup,u=this._pt,d,h,f,m,x,p,_;if((!r||r==="all")&&mM(o,l))return r==="all"&&(this._pt=0),gl(this);for(d=this._op=this._op||[],r!=="all"&&(zn(r)&&(x={},ui(r,function(M){return x[M]=1}),r=x),r=kM(o,r)),_=o.length;_--;)if(~l.indexOf(o[_])){h=c[_],r==="all"?(d[_]=r,m=h,f={}):(f=d[_]=d[_]||{},m=r);for(x in m)p=h&&h[x],p&&((!("kill"in p.d)||p.d.kill(x)===!0)&&ah(this,p,"_pt"),delete h[x]),f!=="all"&&(f[x]=1)}return this._initted&&!this._pt&&u&&gl(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return vl(1,arguments)},e.delayedCall=function(i,r,a,o){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(i,r,a){return vl(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,a){return Sn.killTweensOf(i,r,a)},e})(Tl);Fi(Ln.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});ui("staggerTo,staggerFrom,staggerFromTo",function(s){Ln[s]=function(){var e=new Qn,t=pf.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});var Df=function(e,t,n){return e[t]=n},J0=function(e,t,n){return e[t](n)},GM=function(e,t,n,i){return e[t](i.fp,n)},VM=function(e,t,n){return e.setAttribute(t,n)},ch=function(e,t){return Rn(e[t])?J0:sh(e[t])&&e.setAttribute?VM:Df},K0=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},WM=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Nf=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},Uf=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},XM=function(e,t,n,i){for(var r=this._pt,a;r;)a=r._next,r.p===i&&r.modifier(e,t,n),r=a},qM=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?ah(this,t,"_pt"):t.dep||(n=1),t=i;return!n},YM=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Ff=function(e){for(var t=e._pt,n,i,r,a;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:a)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:a=t,t=n}e._pt=r},hi=(function(){function s(t,n,i,r,a,o,l,c,u){this.t=n,this.s=r,this.c=a,this.p=i,this.r=o||K0,this.d=l||this,this.set=c||Df,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=YM,this.m=n,this.mt=r,this.tween=i},s})();ui(Ef+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return bf[s]=1});Ui.TweenMax=Ui.TweenLite=Ln;Ui.TimelineLite=Ui.TimelineMax=Qn;Sn=new Qn({sortChildren:!1,defaults:Ml,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});yi.stringFilter=Rf;var Xr=[],Ju={},ZM=[],S0=0,$M=0,lf=function(e){return(Ju[e]||ZM).map(function(t){return t()})},Al=function(){var e=Date.now(),t=[];e-S0>2&&(lf("matchMediaInit"),Xr.forEach(function(n){var i=n.queries,r=n.conditions,a,o,l,c;for(o in i)a=Ps.matchMedia(i[o]).matches,a&&(l=1),a!==r[o]&&(r[o]=a,c=1);c&&(n.revert(),l&&t.push(n))}),lf("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),S0=e,lf("matchMedia"))},Q0=(function(){function s(t,n){this.selector=n&&mf(n),this.data=[],this._r=[],this.isReverted=!1,this.id=$M++,t&&this.add(t)}var e=s.prototype;return e.add=function(n,i,r){Rn(n)&&(r=i,i=n,n=Rn);var a=this,o=function(){var c=pn,u=a.selector,d;return c&&c!==a&&c.data.push(a),r&&(a.selector=mf(r)),pn=a,d=i.apply(a,arguments),Rn(d)&&a._r.push(d),pn=c,a.selector=u,a.isReverted=!1,d};return a.last=o,n===Rn?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var i=pn;pn=null,n(this),pn=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof Ln&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var o=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof Qn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Ln)&&c.revert&&c.revert(n);r._r.forEach(function(u){return u(n,r)}),r.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=Xr.length;a--;)Xr[a].id===this.id&&Xr.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(Al):o.removeEventListener("change",Al)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},s})(),JM=(function(){function s(t){this.contexts=[],this.scope=t,pn&&pn.data.push(this)}var e=s.prototype;return e.add=function(n,i,r){Ls(n)||(n={matches:n});var a=new Q0(0,r||this.scope),o=a.conditions={},l,c,u;pn&&!a.selector&&(a.selector=pn.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?u=1:(l=Ps.matchMedia(n[c]),l&&(Xr.indexOf(a)<0&&Xr.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(Al):l.addEventListener("change",Al),(a._mqs||(a._mqs=[])).push(l)));return u&&i(a,function(d){return a.add(null,d)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),ih={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return X0(i)})},timeline:function(e){return new Qn(e)},getTweensOf:function(e,t){return Sn.getTweensOf(e,t)},getProperty:function(e,t,n,i){zn(e)&&(e=Ki(e)[0]);var r=vr(e||{}).get,a=n?L0:I0;return n==="native"&&(n=""),e&&(t?a((_i[t]&&_i[t].get||r)(e,t,n,i)):function(o,l,c){return a((_i[o]&&_i[o].get||r)(e,o,l,c))})},quickSetter:function(e,t,n){if(e=Ki(e),e.length>1){var i=e.map(function(u){return ei.quickSetter(u,t,n)}),r=i.length;return function(u){for(var d=r;d--;)i[d](u)}}e=e[0]||{};var a=_i[t],o=vr(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var d=new a;Ka._pt=0,d.init(e,n?u+n:u,Ka,0,[e]),d.render(1,d),Ka._pt&&Uf(1,Ka)}:o.set(e,l);return a?c:function(u){return c(e,l,n?u+n:u,o,1)}},quickTo:function(e,t,n){var i,r=ei.to(e,Fi((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,u){return r.resetTo(t,l,c,u)};return a.tween=r,a},isTweening:function(e){return Sn.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Wr(e.ease,Ml.ease)),_0(Ml,e||{})},config:function(e){return _0(yi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,a=e.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!_i[o]&&!Ui[o]&&Sl(t+" effect requires "+o+" plugin.")}),sf[t]=function(o,l,c){return n(Ki(o),Fi(l||{},r),c)},a&&(Qn.prototype[t]=function(o,l,c){return this.add(sf[t](o,Ls(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){Bt[e]=Wr(t)},parseEase:function(e,t){return arguments.length?Wr(e,t):Bt},getById:function(e){return Sn.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Qn(e),i,r;for(n.smoothChildTiming=vi(e.smoothChildTiming),Sn.remove(n),n._dp=0,n._time=n._tTime=Sn._time,i=Sn._first;i;)r=i._next,(t||!(!i._dur&&i instanceof Ln&&i.vars.onComplete===i._targets[0]))&&Is(n,i,i._start-i._delay),i=r;return Is(Sn,n,0),n},context:function(e,t){return e?new Q0(e,t):pn},matchMedia:function(e){return new JM(e)},matchMediaRefresh:function(){return Xr.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Al()},addEventListener:function(e,t){var n=Ju[e]||(Ju[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Ju[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:wM,wrapYoyo:RM,distribute:z0,random:H0,snap:k0,normalize:AM,getUnit:Yn,clamp:SM,splitColor:q0,toArray:Ki,selector:mf,mapRange:V0,pipe:EM,unitize:TM,interpolate:CM,shuffle:B0},install:w0,effects:sf,ticker:xi,updateRoot:Qn.updateRoot,plugins:_i,globalTimeline:Sn,core:{PropTween:hi,globals:R0,Tween:Ln,Timeline:Qn,Animation:Tl,getCache:vr,_removeLinkedListItem:ah,reverting:function(){return qn},context:function(e){return e&&pn&&(pn.data.push(e),e._ctx=pn),pn},suppressOverwrites:function(e){return xf=e}}};ui("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return ih[s]=Ln[s]});xi.add(Qn.updateRoot);Ka=ih.to({},{duration:0});var KM=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},QM=function(e,t){var n=e._targets,i,r,a;for(i in t)for(r=n.length;r--;)a=e._ptLookup[r][i],a&&(a=a.d)&&(a._pt&&(a=KM(a,i)),a&&a.modifier&&a.modifier(t[i],e,n[r],i))},cf=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,a){a._onInit=function(o){var l,c;if(zn(r)&&(l={},ui(r,function(u){return l[u]=1}),r=l),t){l={};for(c in r)l[c]=t(r[c]);r=l}QM(o,r)}}}},ei=ih.registerPlugin({name:"attr",init:function(e,t,n,i,r){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],i,r,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)qn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},cf("roundProps",gf),cf("modifiers"),cf("snap",k0))||ih;Ln.version=Qn.version=ei.version="3.15.1";A0=1;vf()&&to();var jM=Bt.Power0,eS=Bt.Power1,tS=Bt.Power2,nS=Bt.Power3,iS=Bt.Power4,sS=Bt.Linear,rS=Bt.Quad,aS=Bt.Cubic,oS=Bt.Quart,lS=Bt.Quint,cS=Bt.Strong,uS=Bt.Elastic,hS=Bt.Back,dS=Bt.SteppedEase,fS=Bt.Bounce,pS=Bt.Sine,mS=Bt.Expo,gS=Bt.Circ;var j0,Sr,so,Gf,Qr,_S,eg,Vf,xS=function(){return typeof window<"u"},tr={},Kr=180/Math.PI,ro=Math.PI/180,io=Math.atan2,tg=1e8,Wf=/([A-Z])/g,vS=/(left|right|width|margin|padding|x)/i,yS=/[\s,\(]\S/,Ds={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Bf=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},MS=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},SS=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},bS=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},ES=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},cg=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},ug=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},TS=function(e,t,n){return e.style[t]=n},AS=function(e,t,n){return e.style.setProperty(t,n)},wS=function(e,t,n){return e._gsap[t]=n},RS=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},CS=function(e,t,n,i,r){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(r,a)},PS=function(e,t,n,i,r){var a=e._gsap;a[t]=n,a.renderTransform(r,a)},bn="transform",Mi=bn+"Origin",IS=function s(e,t){var n=this,i=this.target,r=i.style,a=i._gsap;if(e in tr&&r){if(this.tfm=this.tfm||{},e!=="transform")e=Ds[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=er(i,o)}):this.tfm[e]=a.x?a[e]:er(i,e),e===Mi&&(this.tfm.zOrigin=a.zOrigin);else return Ds.transform.split(",").forEach(function(o){return s.call(n,o,t)});if(this.props.indexOf(bn)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Mi,t,"")),e=bn}(r||t)&&this.props.push(e,t,r[e])},hg=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},LS=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,a;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(Wf,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=Vf(),(!r||!r.isStart)&&!n[bn]&&(hg(n),i.zOrigin&&n[Mi]&&(n[Mi]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},dg=function(e,t){var n={target:e,props:[],revert:LS,save:IS};return e._gsap||ei.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},fg,zf=function(e,t){var n=Sr.createElementNS?Sr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Sr.createElement(e);return n&&n.style?n:Sr.createElement(e)},Oi=function s(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Wf,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&s(e,ao(t)||t,1)||""},ng="O,Moz,ms,Ms,Webkit".split(","),ao=function(e,t,n){var i=t||Qr,r=i.style,a=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(ng[a]+e in r););return a<0?null:(a===3?"ms":a>=0?ng[a]:"")+e},kf=function(){xS()&&window.document&&(j0=window,Sr=j0.document,so=Sr.documentElement,Qr=zf("div")||{style:{}},_S=zf("div"),bn=ao(bn),Mi=bn+"Origin",Qr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",fg=!!ao("perspective"),Vf=ei.core.reverting,Gf=1)},ig=function(e){var t=e.ownerSVGElement,n=zf("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),r;i.style.display="block",n.appendChild(i),so.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),so.removeChild(n),r},sg=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},pg=function(e){var t,n;try{t=e.getBBox()}catch{t=ig(e),n=1}return t&&(t.width||t.height)||n||(t=ig(e)),t&&!t.width&&!t.x&&!t.y?{x:+sg(e,["x","cx","x1"])||0,y:+sg(e,["y","cy","y1"])||0,width:0,height:0}:t},mg=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&pg(e))},Er=function(e,t){if(t){var n=e.style,i;t in tr&&t!==Mi&&(t=bn),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Wf,"-$1").toLowerCase())):n.removeAttribute(t)}},br=function(e,t,n,i,r,a){var o=new hi(e._pt,t,n,0,1,a?ug:cg);return e._pt=o,o.b=i,o.e=r,e._props.push(n),o},rg={deg:1,rad:1,turn:1},DS={grid:1,flex:1},Tr=function s(e,t,n,i){var r=parseFloat(n)||0,a=(n+"").trim().substr((r+"").length)||"px",o=Qr.style,l=vS.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,h=i==="px",f=i==="%",m,x,p,_;if(i===a||!r||rg[i]||rg[a])return r;if(a!=="px"&&!h&&(r=s(e,t,n,"px")),_=e.getCTM&&mg(e),(f||a==="%")&&(tr[t]||~t.indexOf("adius")))return m=_?e.getBBox()[l?"width":"height"]:e[u],Cn(f?r/m*d:r/100*m);if(o[l?"width":"height"]=d+(h?a:i),x=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,_&&(x=(e.ownerSVGElement||{}).parentNode),(!x||x===Sr||!x.appendChild)&&(x=Sr.body),p=x._gsap,p&&f&&p.width&&l&&p.time===xi.time&&!p.uncache)return Cn(r/p.width*d);if(f&&(t==="height"||t==="width")){var M=e.style[t];e.style[t]=d+i,m=e[u],M?e.style[t]=M:Er(e,t)}else(f||a==="%")&&!DS[Oi(x,"display")]&&(o.position=Oi(e,"position")),x===e&&(o.position="static"),x.appendChild(Qr),m=Qr[u],x.removeChild(Qr),o.position="absolute";return l&&f&&(p=vr(x),p.time=xi.time,p.width=x[u]),Cn(h?m*r/d:m&&r?d/m*r:0)},er=function(e,t,n,i){var r;return Gf||kf(),t in Ds&&t!=="transform"&&(t=Ds[t],~t.indexOf(",")&&(t=t.split(",")[0])),tr[t]&&t!=="transform"?(r=Pl(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:hh(Oi(e,Mi))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=uh[t]&&uh[t](e,t,n)||Oi(e,t)||Af(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Tr(e,t,r,n)+n:r},NS=function(e,t,n,i){if(!n||n==="none"){var r=ao(t,e,1),a=r&&Oi(e,r,1);a&&a!==n?(t=r,n=a):t==="borderColor"&&(n=Oi(e,"borderTopColor"))}var o=new hi(this._pt,e.style,t,0,1,Nf),l=0,c=0,u,d,h,f,m,x,p,_,M,E,y,T;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Oi(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(x=e.style[t],e.style[t]=i,i=Oi(e,t)||i,x?e.style[t]=x:Er(e,t)),u=[n,i],Rf(u),n=u[0],i=u[1],h=n.match(qr)||[],T=i.match(qr)||[],T.length){for(;d=qr.exec(i);)p=d[0],M=i.substring(l,d.index),m?m=(m+1)%5:(M.substr(-5)==="rgba("||M.substr(-5)==="hsla(")&&(m=1),p!==(x=h[c++]||"")&&(f=parseFloat(x)||0,y=x.substr((f+"").length),p.charAt(1)==="="&&(p=Yr(f,p)+y),_=parseFloat(p),E=p.substr((_+"").length),l=qr.lastIndex-E.length,E||(E=E||yi.units[t]||y,l===i.length&&(i+=E,o.e+=E)),y!==E&&(f=Tr(e,t,x,E)||0),o._pt={_next:o._pt,p:M||c===1?M:",",s:f,c:_-f,m:m&&m<4||t==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=t==="display"&&i==="none"?ug:cg;return Mf.test(i)&&(o.e=0),this._pt=o,o},ag={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},US=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=ag[n]||n,t[1]=ag[i]||i,t.join(" ")},FS=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,a=n._gsap,o,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)o=r[c],tr[o]&&(l=1,o=o==="transformOrigin"?Mi:bn),Er(n,o);l&&(Er(n,bn),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Pl(n,1),a.uncache=1,hg(i)))}},uh={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var a=e._pt=new hi(e._pt,t,n,0,0,FS);return a.u=i,a.pr=-10,a.tween=r,e._props.push(n),1}}},Cl=[1,0,0,1,0,0],gg={},_g=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},og=function(e){var t=Oi(e,bn);return _g(t)?Cl:t.substr(7).match(yf).map(Cn)},Xf=function(e,t){var n=e._gsap||vr(e),i=e.style,r=og(e),a,o,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Cl:r):(r===Cl&&!e.offsetParent&&e!==so&&!n.svg&&(l=i.display,i.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,so.appendChild(e)),r=og(e),l?i.display=l:Er(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):so.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Hf=function(e,t,n,i,r,a){var o=e._gsap,l=r||Xf(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,d=o.xOffset||0,h=o.yOffset||0,f=l[0],m=l[1],x=l[2],p=l[3],_=l[4],M=l[5],E=t.split(" "),y=parseFloat(E[0])||0,T=parseFloat(E[1])||0,A,g,S,I;n?l!==Cl&&(g=f*p-m*x)&&(S=y*(p/g)+T*(-x/g)+(x*M-p*_)/g,I=y*(-m/g)+T*(f/g)-(f*M-m*_)/g,y=S,T=I):(A=pg(e),y=A.x+(~E[0].indexOf("%")?y/100*A.width:y),T=A.y+(~(E[1]||E[0]).indexOf("%")?T/100*A.height:T)),i||i!==!1&&o.smooth?(_=y-c,M=T-u,o.xOffset=d+(_*f+M*x)-_,o.yOffset=h+(_*m+M*p)-M):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=T,o.smooth=!!i,o.origin=t,o.originIsAbsolute=!!n,e.style[Mi]="0px 0px",a&&(br(a,o,"xOrigin",c,y),br(a,o,"yOrigin",u,T),br(a,o,"xOffset",d,o.xOffset),br(a,o,"yOffset",h,o.yOffset)),e.setAttribute("data-svg-origin",y+" "+T)},Pl=function(e,t){var n=e._gsap||new Cf(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=Oi(e,Mi)||"0",u,d,h,f,m,x,p,_,M,E,y,T,A,g,S,I,C,z,H,U,F,W,q,G,Q,Z,te,pe,ye,J,$,Se;return u=d=h=x=p=_=M=E=y=0,f=m=1,n.svg=!!(e.getCTM&&mg(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[bn]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[bn]!=="none"?l[bn]:"")),i.scale=i.rotate=i.translate="none"),g=Xf(e,n.svg),n.svg&&(n.uncache?(Q=e.getBBox(),c=n.xOrigin-Q.x+"px "+(n.yOrigin-Q.y)+"px",G=""):G=!t&&e.getAttribute("data-svg-origin"),Hf(e,G||c,!!G||n.originIsAbsolute,n.smooth!==!1,g)),T=n.xOrigin||0,A=n.yOrigin||0,g!==Cl&&(z=g[0],H=g[1],U=g[2],F=g[3],u=W=g[4],d=q=g[5],g.length===6?(f=Math.sqrt(z*z+H*H),m=Math.sqrt(F*F+U*U),x=z||H?io(H,z)*Kr:0,M=U||F?io(U,F)*Kr+x:0,M&&(m*=Math.abs(Math.cos(M*ro))),n.svg&&(u-=T-(T*z+A*U),d-=A-(T*H+A*F))):(Se=g[6],J=g[7],te=g[8],pe=g[9],ye=g[10],$=g[11],u=g[12],d=g[13],h=g[14],S=io(Se,ye),p=S*Kr,S&&(I=Math.cos(-S),C=Math.sin(-S),G=W*I+te*C,Q=q*I+pe*C,Z=Se*I+ye*C,te=W*-C+te*I,pe=q*-C+pe*I,ye=Se*-C+ye*I,$=J*-C+$*I,W=G,q=Q,Se=Z),S=io(-U,ye),_=S*Kr,S&&(I=Math.cos(-S),C=Math.sin(-S),G=z*I-te*C,Q=H*I-pe*C,Z=U*I-ye*C,$=F*C+$*I,z=G,H=Q,U=Z),S=io(H,z),x=S*Kr,S&&(I=Math.cos(S),C=Math.sin(S),G=z*I+H*C,Q=W*I+q*C,H=H*I-z*C,q=q*I-W*C,z=G,W=Q),p&&Math.abs(p)+Math.abs(x)>359.9&&(p=x=0,_=180-_),f=Cn(Math.sqrt(z*z+H*H+U*U)),m=Cn(Math.sqrt(q*q+Se*Se)),S=io(W,q),M=Math.abs(S)>2e-4?S*Kr:0,y=$?1/($<0?-$:$):0),n.svg&&(G=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!_g(Oi(e,bn)),G&&e.setAttribute("transform",G))),Math.abs(M)>90&&Math.abs(M)<270&&(r?(f*=-1,M+=x<=0?180:-180,x+=x<=0?180:-180):(m*=-1,M+=M<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=h+a,n.scaleX=Cn(f),n.scaleY=Cn(m),n.rotation=Cn(x)+o,n.rotationX=Cn(p)+o,n.rotationY=Cn(_)+o,n.skewX=M+o,n.skewY=E+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Mi]=hh(c)),n.xOffset=n.yOffset=0,n.force3D=yi.force3D,n.renderTransform=n.svg?BS:fg?xg:OS,n.uncache=0,n},hh=function(e){return(e=e.split(" "))[0]+" "+e[1]},Of=function(e,t,n){var i=Yn(t);return Cn(parseFloat(t)+parseFloat(Tr(e,"x",n+"px",i)))+i},OS=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,xg(e,t)},$r="0deg",Rl="0px",Jr=") ",xg=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,h=n.skewX,f=n.skewY,m=n.scaleX,x=n.scaleY,p=n.transformPerspective,_=n.force3D,M=n.target,E=n.zOrigin,y="",T=_==="auto"&&e&&e!==1||_===!0;if(E&&(d!==$r||u!==$r)){var A=parseFloat(u)*ro,g=Math.sin(A),S=Math.cos(A),I;A=parseFloat(d)*ro,I=Math.cos(A),a=Of(M,a,g*I*-E),o=Of(M,o,-Math.sin(A)*-E),l=Of(M,l,S*I*-E+E)}p!==Rl&&(y+="perspective("+p+Jr),(i||r)&&(y+="translate("+i+"%, "+r+"%) "),(T||a!==Rl||o!==Rl||l!==Rl)&&(y+=l!==Rl||T?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+Jr),c!==$r&&(y+="rotate("+c+Jr),u!==$r&&(y+="rotateY("+u+Jr),d!==$r&&(y+="rotateX("+d+Jr),(h!==$r||f!==$r)&&(y+="skew("+h+", "+f+Jr),(m!==1||x!==1)&&(y+="scale("+m+", "+x+Jr),M.style[bn]=y||"translate(0, 0)"},BS=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,h=n.scaleY,f=n.target,m=n.xOrigin,x=n.yOrigin,p=n.xOffset,_=n.yOffset,M=n.forceCSS,E=parseFloat(a),y=parseFloat(o),T,A,g,S,I;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=ro,c*=ro,T=Math.cos(l)*d,A=Math.sin(l)*d,g=Math.sin(l-c)*-h,S=Math.cos(l-c)*h,c&&(u*=ro,I=Math.tan(c-u),I=Math.sqrt(1+I*I),g*=I,S*=I,u&&(I=Math.tan(u),I=Math.sqrt(1+I*I),T*=I,A*=I)),T=Cn(T),A=Cn(A),g=Cn(g),S=Cn(S)):(T=d,S=h,A=g=0),(E&&!~(a+"").indexOf("px")||y&&!~(o+"").indexOf("px"))&&(E=Tr(f,"x",a,"px"),y=Tr(f,"y",o,"px")),(m||x||p||_)&&(E=Cn(E+m-(m*T+x*g)+p),y=Cn(y+x-(m*A+x*S)+_)),(i||r)&&(I=f.getBBox(),E=Cn(E+i/100*I.width),y=Cn(y+r/100*I.height)),I="matrix("+T+","+A+","+g+","+S+","+E+","+y+")",f.setAttribute("transform",I),M&&(f.style[bn]=I)},zS=function(e,t,n,i,r){var a=360,o=zn(r),l=parseFloat(r)*(o&&~r.indexOf("rad")?Kr:1),c=l-i,u=i+c+"deg",d,h;return o&&(d=r.split("_")[1],d==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),d==="cw"&&c<0?c=(c+a*tg)%a-~~(c/a)*a:d==="ccw"&&c>0&&(c=(c-a*tg)%a-~~(c/a)*a)),e._pt=h=new hi(e._pt,t,n,i,c,MS),h.e=u,h.u="deg",e._props.push(n),h},lg=function(e,t){for(var n in t)e[n]=t[n];return e},kS=function(e,t,n){var i=lg({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,u,d,h,f,m;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[bn]=t,o=Pl(n,1),Er(n,bn),n.setAttribute("transform",c)):(c=getComputedStyle(n)[bn],a[bn]=t,o=Pl(n,1),a[bn]=c);for(l in tr)c=i[l],u=o[l],c!==u&&r.indexOf(l)<0&&(f=Yn(c),m=Yn(u),d=f!==m?Tr(n,l,c,m):parseFloat(c),h=parseFloat(u),e._pt=new hi(e._pt,o,l,d,h-d,Bf),e._pt.u=m||0,e._props.push(l));lg(o,i)};ui("padding,margin,Width,Radius",function(s,e){var t="Top",n="Right",i="Bottom",r="Left",a=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(o){return e<2?s+o:"border"+o+s});uh[e>1?"border"+s:s]=function(o,l,c,u,d){var h,f;if(arguments.length<4)return h=a.map(function(m){return er(o,m,c)}),f=h.join(" "),f.split(h[0]).length===5?h[0]:f;h=(u+"").split(" "),f={},a.forEach(function(m,x){return f[m]=h[x]=h[x]||h[(x-1)/2|0]}),o.init(l,f,d)}});var qf={name:"css",register:kf,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var a=this._props,o=e.style,l=n.vars.startAt,c,u,d,h,f,m,x,p,_,M,E,y,T,A,g,S,I;Gf||kf(),this.styles=this.styles||dg(e),S=this.styles.props,this.tween=n;for(x in t)if(x!=="autoRound"&&(u=t[x],!(_i[x]&&If(x,t,n,i,e,r)))){if(f=typeof u,m=uh[x],f==="function"&&(u=u.call(n,i,e,r),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=no(u)),m)m(this,e,x,u,n)&&(g=1);else if(x.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(x)+"").trim(),u+="",Qs.lastIndex=0,Qs.test(c)||(p=Yn(c),_=Yn(u),_?p!==_&&(c=Tr(e,x,c,_)+_):p&&(u+=p)),this.add(o,"setProperty",c,u,i,r,0,0,x),a.push(x),S.push(x,0,o[x]);else if(f!=="undefined"){if(l&&x in l?(c=typeof l[x]=="function"?l[x].call(n,i,e,r):l[x],zn(c)&&~c.indexOf("random(")&&(c=no(c)),Yn(c+"")||c==="auto"||(c+=yi.units[x]||Yn(er(e,x))||""),(c+"").charAt(1)==="="&&(c=er(e,x))):c=er(e,x),h=parseFloat(c),M=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),M&&(u=u.substr(2)),d=parseFloat(u),x in Ds&&(x==="autoAlpha"&&(h===1&&er(e,"visibility")==="hidden"&&d&&(h=0),S.push("visibility",0,o.visibility),br(this,o,"visibility",h?"inherit":"hidden",d?"inherit":"hidden",!d)),x!=="scale"&&x!=="transform"&&(x=Ds[x],~x.indexOf(",")&&(x=x.split(",")[0]))),E=x in tr,E){if(this.styles.save(x),I=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=Oi(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var C=e.style.perspective;e.style.perspective=u,u=Oi(e,"perspective"),C?e.style.perspective=C:Er(e,"perspective")}d=parseFloat(u)}if(y||(T=e._gsap,T.renderTransform&&!t.parseTransform||Pl(e,t.parseTransform),A=t.smoothOrigin!==!1&&T.smooth,y=this._pt=new hi(this._pt,o,bn,0,1,T.renderTransform,T,0,-1),y.dep=1),x==="scale")this._pt=new hi(this._pt,T,"scaleY",T.scaleY,(M?Yr(T.scaleY,M+d):d)-T.scaleY||0,Bf),this._pt.u=0,a.push("scaleY",x),x+="X";else if(x==="transformOrigin"){S.push(Mi,0,o[Mi]),u=US(u),T.svg?Hf(e,u,0,A,0,this):(_=parseFloat(u.split(" ")[2])||0,_!==T.zOrigin&&br(this,T,"zOrigin",T.zOrigin,_),br(this,o,x,hh(c),hh(u)));continue}else if(x==="svgOrigin"){Hf(e,u,1,A,0,this);continue}else if(x in gg){zS(this,T,x,h,M?Yr(h,M+u):u);continue}else if(x==="smoothOrigin"){br(this,T,"smooth",T.smooth,u);continue}else if(x==="force3D"){T[x]=u;continue}else if(x==="transform"){kS(this,u,e);continue}}else x in o||(x=ao(x)||x);if(E||(d||d===0)&&(h||h===0)&&!yS.test(u)&&x in o)p=(c+"").substr((h+"").length),d||(d=0),_=Yn(u)||(x in yi.units?yi.units[x]:p),p!==_&&(h=Tr(e,x,c,_)),this._pt=new hi(this._pt,E?T:o,x,h,(M?Yr(h,M+d):d)-h,!E&&(_==="px"||x==="zIndex")&&t.autoRound!==!1?ES:Bf),this._pt.u=_||0,E&&I!==u?(this._pt.b=c,this._pt.e=I,this._pt.r=bS):p!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=SS);else if(x in o)NS.call(this,e,x,c,M?M+u:u);else if(x in e)this.add(e,x,c||e[x],M?M+u:u,i,r);else if(x!=="parseTransform"){rh(x,u);continue}E||(x in o?S.push(x,0,o[x]):typeof e[x]=="function"?S.push(x,2,e[x]()):S.push(x,1,c||e[x])),a.push(x)}}g&&Ff(this)},render:function(e,t){if(t.tween._time||!Vf())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:er,aliases:Ds,getSetter:function(e,t,n){var i=Ds[t];return i&&i.indexOf(",")<0&&(t=i),t in tr&&t!==Mi&&(e._gsap.x||er(e,"x"))?n&&eg===n?t==="scale"?RS:wS:(eg=n||{})&&(t==="scale"?CS:PS):e.style&&!sh(e.style[t])?TS:~t.indexOf("-")?AS:ch(e,t)},core:{_removeProperty:Er,_getMatrix:Xf}};ei.utils.checkPrefix=ao;ei.core.getStyleSaver=dg;(function(s,e,t,n){var i=ui(s+","+e+","+t,function(r){tr[r]=1});ui(e,function(r){yi.units[r]="deg",gg[r]=1}),Ds[i[13]]=s+","+e,ui(n,function(r){var a=r.split(":");Ds[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");ui("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){yi.units[s]="px"});ei.registerPlugin(qf);var Il=ei.registerPlugin(qf)||ei,dT=Il.core.Tween;var vg={F:{a:.587,d:[["M",.066,0],["L",.066,.745],["L",.576,.745],["L",.576,.61],["L",.221,.61],["L",.221,.421],["L",.526,.421],["L",.526,.286],["L",.221,.286],["L",.221,0]]},Y:{a:.672,d:[["M",.259,0],["L",.259,.325],["L",.011,.745],["L",.188,.745],["L",.368,.429],["L",.305,.429],["L",.484,.745],["L",.661,.745],["L",.414,.326],["L",.414,0]]},P:{a:.649,d:[["M",.066,0],["L",.066,.745],["L",.352,.745],["Q",.429,.745,.4885,.718],["Q",.548,.691,.582,.638],["Q",.616,.585,.616,.507],["Q",.616,.431,.5815,.378],["Q",.547,.325,.4875,.2975],["Q",.428,.27,.352,.27],["L",.221,.27],["L",.221,0],["M",.221,.405],["L",.353,.405],["Q",.386,.405,.41,.418],["Q",.434,.431,.4475,.454],["Q",.461,.477,.461,.507],["Q",.461,.538,.4475,.561],["Q",.434,.584,.41,.597],["Q",.386,.61,.353,.61],["L",.221,.61]]},C:{a:.772,d:[["M",.42,-.012],["Q",.34,-.012,.2715,.017],["Q",.203,.046,.152,.098],["Q",.101,.15,.0725,.22],["Q",.044,.29,.044,.373],["Q",.044,.456,.072,.5265],["Q",.1,.597,.151,.6485],["Q",.202,.7,.2705,.7285],["Q",.339,.757,.42,.757],["Q",.501,.757,.5655,.73],["Q",.63,.703,.675,.658],["Q",.72,.613,.739,.558],["L",.602,.492],["Q",.583,.546,.5355,.5815],["Q",.488,.617,.42,.617],["Q",.354,.617,.304,.586],["Q",.254,.555,.2265,.5005],["Q",.199,.446,.199,.373],["Q",.199,.3,.2265,.245],["Q",.254,.19,.304,.159],["Q",.354,.128,.42,.128],["Q",.488,.128,.5355,.1635],["Q",.583,.199,.602,.253],["L",.739,.187],["Q",.72,.132,.675,.087],["Q",.63,.042,.5655,.015],["Q",.501,-.012,.42,-.012]]},O:{a:.878,d:[["M",.439,-.012],["Q",.355,-.012,.283,.017],["Q",.211,.046,.1575,.0985],["Q",.104,.151,.074,.221],["Q",.044,.291,.044,.373],["Q",.044,.455,.0735,.525],["Q",.103,.595,.1565,.647],["Q",.21,.699,.282,.728],["Q",.354,.757,.439,.757],["Q",.524,.757,.596,.728],["Q",.668,.699,.7215,.647],["Q",.775,.595,.8045,.525],["Q",.834,.455,.834,.373],["Q",.834,.291,.804,.221],["Q",.774,.151,.7205,.0985],["Q",.667,.046,.595,.017],["Q",.523,-.012,.439,-.012],["M",.439,.128],["Q",.49,.128,.5335,.146],["Q",.577,.164,.61,.1965],["Q",.643,.229,.661,.274],["Q",.679,.319,.679,.373],["Q",.679,.427,.661,.4715],["Q",.643,.516,.61,.549],["Q",.577,.582,.5335,.5995],["Q",.49,.617,.439,.617],["Q",.388,.617,.3445,.5995],["Q",.301,.582,.268,.549],["Q",.235,.516,.217,.4715],["Q",.199,.427,.199,.373],["Q",.199,.319,.217,.274],["Q",.235,.229,.268,.1965],["Q",.301,.164,.3445,.146],["Q",.388,.128,.439,.128]]},R:{a:.667,d:[["M",.066,0],["L",.066,.745],["L",.351,.745],["Q",.428,.745,.4875,.718],["Q",.547,.691,.581,.638],["Q",.615,.585,.615,.507],["Q",.615,.431,.58,.3775],["Q",.545,.324,.486,.297],["L",.656,0],["L",.482,0],["L",.298,.329],["L",.398,.27],["L",.221,.27],["L",.221,0],["M",.221,.405],["L",.352,.405],["Q",.385,.405,.409,.418],["Q",.433,.431,.4465,.454],["Q",.46,.477,.46,.507],["Q",.46,.538,.4465,.561],["Q",.433,.584,.409,.597],["Q",.385,.61,.352,.61],["L",.221,.61]]}};var jr={r:.27,hex:[[-75.053,-.51,.148],[-74.585,-.51,.18],[-74.819,-.915,.194],[-74.351,-.915,.181],[-75.053,-1.32,.164],[-74.585,-1.32,.194],[-74.118,-1.32,.199],[-73.65,-1.32,.13],[-75.287,-1.725,.156],[-74.819,-1.725,.196],[-74.351,-1.725,.192],[-73.884,-1.725,.122],[-75.988,-2.13,.12],[-75.521,-2.13,.126],[-75.053,-2.13,.128],[-74.585,-2.13,.152],[-74.118,-2.13,.156],[-73.65,-2.13,.193],[-73.182,-2.13,.138],[-76.222,-2.535,.151],[-75.754,-2.535,.139],[-75.287,-2.535,.124],[-74.819,-2.535,.152],[-74.351,-2.535,.175],[-73.884,-2.535,.178],[-73.416,-2.535,.184],[-72.948,-2.535,.136],[-72.481,-2.535,.148],[-72.013,-2.535,.191],[-71.545,-2.535,.129],[-71.078,-2.535,.144],[-70.61,-2.535,.157],[-77.391,-2.94,.164],[-76.923,-2.94,.139],[-76.456,-2.94,.141],[-75.988,-2.94,.148],[-75.521,-2.94,.175],[-75.053,-2.94,.176],[-74.585,-2.94,.167],[-74.118,-2.94,.15],[-73.65,-2.94,.15],[-73.182,-2.94,.139],[-72.715,-2.94,.192],[-72.247,-2.94,.169],[-71.779,-2.94,.187],[-71.312,-2.94,.165],[-70.844,-2.94,.133],[-70.376,-2.94,.192],[-78.093,-3.345,.217],[-77.625,-3.345,.154],[-77.157,-3.345,.164],[-76.69,-3.345,.128],[-76.222,-3.345,.155],[-75.754,-3.345,.149],[-75.287,-3.345,.162],[-74.819,-3.345,.16],[-74.351,-3.345,.134],[-73.884,-3.345,.18],[-73.416,-3.345,.161],[-72.948,-3.345,.169],[-72.481,-3.345,.159],[-72.013,-3.345,.163],[-71.545,-3.345,.188],[-71.078,-3.345,.166],[-70.61,-3.345,.145],[-80.665,-3.75,.176],[-78.326,-3.75,.283],[-77.859,-3.75,.219],[-77.391,-3.75,.169],[-76.923,-3.75,.14],[-76.456,-3.75,.163],[-75.988,-3.75,.176],[-75.521,-3.75,.177],[-75.053,-3.75,.172],[-74.585,-3.75,.172],[-74.118,-3.75,.16],[-73.65,-3.75,.135],[-73.182,-3.75,.198],[-72.715,-3.75,.169],[-72.247,-3.75,.129],[-71.779,-3.75,.127],[-71.312,-3.75,.123],[-70.844,-3.75,.156],[-80.899,-4.155,.244],[-78.56,-4.155,.347],[-78.093,-4.155,.245],[-77.625,-4.155,.158],[-77.157,-4.155,.173],[-76.69,-4.155,.18],[-76.222,-4.155,.197],[-75.754,-4.155,.139],[-75.287,-4.155,.124],[-74.819,-4.155,.19],[-74.351,-4.155,.167],[-73.884,-4.155,.128],[-73.416,-4.155,.192],[-72.948,-4.155,.198],[-72.481,-4.155,.187],[-72.013,-4.155,.145],[-71.545,-4.155,.177],[-71.078,-4.155,.125],[-70.61,-4.155,.137],[-70.142,-4.155,.143],[-81.132,-4.56,.224],[-80.665,-4.56,.236],[-80.197,-4.56,.484],[-79.729,-4.56,.744],[-78.326,-4.56,.498],[-77.859,-4.56,.237],[-77.391,-4.56,.208],[-76.923,-4.56,.178],[-76.456,-4.56,.182],[-75.988,-4.56,.149],[-75.521,-4.56,.193],[-75.053,-4.56,.137],[-74.585,-4.56,.179],[-74.118,-4.56,.177],[-73.65,-4.56,.166],[-73.182,-4.56,.156],[-72.715,-4.56,.192],[-72.247,-4.56,.138],[-80.899,-4.965,.299],[-80.431,-4.965,.392],[-79.963,-4.965,.841],[-79.496,-4.965,1.125],[-78.56,-4.965,.5],[-78.093,-4.965,.347],[-77.625,-4.965,.267],[-77.157,-4.965,.179],[-76.69,-4.965,.156],[-76.222,-4.965,.137],[-75.754,-4.965,.177],[-75.287,-4.965,.192],[-74.819,-4.965,.161],[-74.351,-4.965,.13],[-73.884,-4.965,.175],[-73.416,-4.965,.186],[-72.948,-4.965,.196],[-80.665,-5.37,.226],[-80.197,-5.37,.64],[-79.729,-5.37,.569],[-79.262,-5.37,1.012],[-78.794,-5.37,.821],[-78.326,-5.37,.578],[-77.859,-5.37,.283],[-77.391,-5.37,.209],[-76.923,-5.37,.187],[-76.456,-5.37,.198],[-75.988,-5.37,.177],[-75.521,-5.37,.127],[-75.053,-5.37,.191],[-74.585,-5.37,.16],[-74.118,-5.37,.146],[-73.65,-5.37,.132],[-73.182,-5.37,.132],[-80.431,-5.775,.246],[-79.963,-5.775,.431],[-79.496,-5.775,.904],[-79.028,-5.775,1.002],[-78.56,-5.775,.965],[-78.093,-5.775,.673],[-77.625,-5.775,.316],[-77.157,-5.775,.154],[-76.69,-5.775,.168],[-76.222,-5.775,.141],[-75.754,-5.775,.188],[-75.287,-5.775,.195],[-74.819,-5.775,.192],[-74.351,-5.775,.153],[-73.884,-5.775,.19],[-73.416,-5.775,.198],[-80.665,-6.18,.204],[-80.197,-6.18,.264],[-79.729,-6.18,.601],[-79.262,-6.18,.613],[-78.794,-6.18,1.131],[-78.326,-6.18,.637],[-77.859,-6.18,.449],[-77.391,-6.18,.328],[-76.923,-6.18,.239],[-76.456,-6.18,.188],[-75.988,-6.18,.136],[-75.521,-6.18,.138],[-75.053,-6.18,.166],[-74.585,-6.18,.125],[-74.118,-6.18,.177],[-73.65,-6.18,.177],[-79.963,-6.585,.488],[-79.496,-6.585,.727],[-79.028,-6.585,1.069],[-78.56,-6.585,.953],[-78.093,-6.585,.55],[-77.625,-6.585,.358],[-77.157,-6.585,.28],[-76.69,-6.585,.186],[-76.222,-6.585,.135],[-75.754,-6.585,.181],[-75.287,-6.585,.18],[-74.819,-6.585,.168],[-74.351,-6.585,.142],[-73.884,-6.585,.157],[-73.416,-6.585,.13],[-79.729,-6.99,.473],[-79.262,-6.99,.788],[-78.794,-6.99,.974],[-78.326,-6.99,.688],[-77.859,-6.99,.511],[-77.391,-6.99,.515],[-76.923,-6.99,.267],[-76.456,-6.99,.165],[-75.988,-6.99,.153],[-75.521,-6.99,.184],[-75.053,-6.99,.146],[-74.585,-6.99,.142],[-74.118,-6.99,.191],[-79.496,-7.395,.458],[-79.028,-7.395,.614],[-78.56,-7.395,.737],[-78.093,-7.395,.988],[-77.625,-7.395,.76],[-77.157,-7.395,.459],[-76.69,-7.395,.25],[-76.222,-7.395,.209],[-75.754,-7.395,.203],[-75.287,-7.395,.184],[-74.819,-7.395,.15],[-74.351,-7.395,.146],[-79.262,-7.8,.596],[-78.794,-7.8,.823],[-78.326,-7.8,1.156],[-77.859,-7.8,1.094],[-77.391,-7.8,.548],[-76.923,-7.8,.38],[-76.456,-7.8,.268],[-75.988,-7.8,.136],[-75.521,-7.8,.197],[-75.053,-7.8,.165],[-74.585,-7.8,.166],[-74.118,-7.8,.151],[-78.56,-8.205,.878],[-78.093,-8.205,1.112],[-77.625,-8.205,.633],[-77.157,-8.205,.627],[-76.69,-8.205,.343],[-76.222,-8.205,.203],[-75.754,-8.205,.166],[-75.287,-8.205,.204],[-74.819,-8.205,.197],[-74.351,-8.205,.154],[-73.884,-8.205,.141],[-78.326,-8.61,1.087],[-77.859,-8.61,1.064],[-77.391,-8.61,.955],[-76.923,-8.61,.669],[-76.456,-8.61,.327],[-75.988,-8.61,.272],[-75.521,-8.61,.175],[-75.053,-8.61,.131],[-74.585,-8.61,.184],[-74.118,-8.61,.15],[-73.65,-8.61,.148],[-78.56,-9.015,.694],[-78.093,-9.015,.741],[-77.625,-9.015,1.223],[-77.157,-9.015,.835],[-76.69,-9.015,.572],[-76.222,-9.015,.362],[-75.754,-9.015,.189],[-75.287,-9.015,.141],[-74.819,-9.015,.193],[-74.351,-9.015,.16],[-73.884,-9.015,.132],[-73.416,-9.015,.148],[-78.326,-9.42,.474],[-77.859,-9.42,.765],[-77.391,-9.42,1.01],[-76.923,-9.42,.674],[-76.456,-9.42,.431],[-75.988,-9.42,.288],[-75.521,-9.42,.18],[-75.053,-9.42,.187],[-74.585,-9.42,.195],[-74.118,-9.42,.165],[-73.65,-9.42,.157],[-73.182,-9.42,.147],[-78.093,-9.825,.603],[-77.625,-9.825,1.101],[-77.157,-9.825,1.021],[-76.69,-9.825,.73],[-76.222,-9.825,.445],[-75.754,-9.825,.385],[-75.287,-9.825,.187],[-74.819,-9.825,.153],[-74.351,-9.825,.203],[-73.884,-9.825,.192],[-73.416,-9.825,.128],[-72.948,-9.825,.173],[-72.481,-9.825,.142],[-77.859,-10.23,.488],[-77.391,-10.23,.728],[-76.923,-10.23,.787],[-76.456,-10.23,.967],[-75.988,-10.23,.523],[-75.521,-10.23,.299],[-75.053,-10.23,.239],[-74.585,-10.23,.17],[-74.118,-10.23,.125],[-73.65,-10.23,.161],[-73.182,-10.23,.138],[-72.715,-10.23,.14],[-72.247,-10.23,.181],[-71.779,-10.23,.143],[-71.312,-10.23,.184],[-70.844,-10.23,.178],[-77.625,-10.635,.491],[-77.157,-10.635,.87],[-76.69,-10.635,1.207],[-76.222,-10.635,.801],[-75.754,-10.635,.755],[-75.287,-10.635,.48],[-74.819,-10.635,.295],[-74.351,-10.635,.15],[-73.884,-10.635,.13],[-73.416,-10.635,.165],[-72.948,-10.635,.125],[-72.481,-10.635,.169],[-72.013,-10.635,.177],[-71.545,-10.635,.145],[-71.078,-10.635,.132],[-77.391,-11.04,.728],[-76.923,-11.04,.607],[-76.456,-11.04,1.197],[-75.988,-11.04,1.092],[-75.521,-11.04,.615],[-75.053,-11.04,.459],[-74.585,-11.04,.344],[-74.118,-11.04,.151],[-73.65,-11.04,.18],[-73.182,-11.04,.189],[-72.715,-11.04,.139],[-72.247,-11.04,.158],[-71.779,-11.04,.174],[-71.312,-11.04,.149],[-70.844,-11.04,.182],[-69.909,-11.04,.128],[-77.157,-11.445,.518],[-76.69,-11.445,.777],[-76.222,-11.445,1.192],[-75.754,-11.445,.943],[-75.287,-11.445,.655],[-74.819,-11.445,.617],[-74.351,-11.445,.263],[-73.884,-11.445,.182],[-73.416,-11.445,.216],[-72.948,-11.445,.128],[-72.481,-11.445,.126],[-72.013,-11.445,.142],[-71.545,-11.445,.123],[-71.078,-11.445,.173],[-70.61,-11.445,.133],[-70.142,-11.445,.134],[-69.675,-11.445,.18],[-76.923,-11.85,.535],[-76.456,-11.85,.845],[-75.988,-11.85,.787],[-75.521,-11.85,.714],[-75.053,-11.85,.641],[-74.585,-11.85,.516],[-74.118,-11.85,.415],[-73.65,-11.85,.215],[-73.182,-11.85,.239],[-72.715,-11.85,.171],[-72.247,-11.85,.203],[-71.779,-11.85,.15],[-71.312,-11.85,.14],[-70.844,-11.85,.148],[-70.376,-11.85,.195],[-69.909,-11.85,.178],[-69.441,-11.85,.195],[-76.69,-12.255,.518],[-76.222,-12.255,.701],[-75.754,-12.255,.819],[-75.287,-12.255,1.071],[-74.819,-12.255,.791],[-74.351,-12.255,.467],[-73.884,-12.255,.353],[-73.416,-12.255,.272],[-72.948,-12.255,.227],[-72.481,-12.255,.211],[-72.013,-12.255,.139],[-71.545,-12.255,.178],[-71.078,-12.255,.166],[-70.61,-12.255,.156],[-70.142,-12.255,.161],[-69.675,-12.255,.188],[-69.207,-12.255,.151],[-76.456,-12.66,.474],[-75.988,-12.66,.738],[-75.521,-12.66,1.02],[-75.053,-12.66,1.075],[-74.585,-12.66,1.032],[-74.118,-12.66,.787],[-73.65,-12.66,.638],[-73.182,-12.66,.391],[-72.715,-12.66,.332],[-72.247,-12.66,.204],[-71.779,-12.66,.191],[-71.312,-12.66,.139],[-70.844,-12.66,.138],[-70.376,-12.66,.19],[-69.909,-12.66,.192],[-69.441,-12.66,.173],[-68.973,-12.66,.199],[-76.222,-13.065,.338],[-75.754,-13.065,.727],[-75.287,-13.065,.796],[-74.819,-13.065,.765],[-74.351,-13.065,1.173],[-73.884,-13.065,.669],[-73.416,-13.065,.496],[-72.948,-13.065,.521],[-72.481,-13.065,.362],[-72.013,-13.065,.319],[-71.545,-13.065,.326],[-71.078,-13.065,.175],[-70.61,-13.065,.168],[-70.142,-13.065,.173],[-69.675,-13.065,.155],[-69.207,-13.065,.169],[-75.988,-13.47,.389],[-75.521,-13.47,.483],[-75.053,-13.47,1.009],[-74.585,-13.47,1.009],[-74.118,-13.47,1.194],[-73.65,-13.47,1.123],[-73.182,-13.47,.64],[-72.715,-13.47,.655],[-72.247,-13.47,.461],[-71.779,-13.47,.515],[-71.312,-13.47,.399],[-70.844,-13.47,.255],[-70.376,-13.47,.174],[-69.909,-13.47,.221],[-69.441,-13.47,.14],[-76.222,-13.875,.2],[-75.754,-13.875,.324],[-75.287,-13.875,.637],[-74.819,-13.875,.507],[-74.351,-13.875,.743],[-73.884,-13.875,.698],[-73.416,-13.875,1.005],[-72.948,-13.875,1.18],[-72.481,-13.875,.74],[-72.013,-13.875,.741],[-71.545,-13.875,.674],[-71.078,-13.875,.414],[-70.61,-13.875,.355],[-70.142,-13.875,.209],[-69.675,-13.875,.244],[-69.207,-13.875,.202],[-75.988,-14.28,.215],[-75.521,-14.28,.323],[-75.053,-14.28,.293],[-74.585,-14.28,.53],[-74.118,-14.28,.827],[-73.65,-14.28,.711],[-73.182,-14.28,1.077],[-72.715,-14.28,1.077],[-72.247,-14.28,1.076],[-71.779,-14.28,.727],[-71.312,-14.28,.791],[-70.844,-14.28,.581],[-70.376,-14.28,.386],[-69.909,-14.28,.232],[-69.441,-14.28,.233],[-75.754,-14.685,.164],[-75.287,-14.685,.281],[-74.819,-14.685,.277],[-74.351,-14.685,.349],[-73.884,-14.685,.539],[-73.416,-14.685,.517],[-72.948,-14.685,.642],[-72.481,-14.685,.797],[-72.013,-14.685,.715],[-71.545,-14.685,1.117],[-71.078,-14.685,.615],[-70.61,-14.685,.519],[-70.142,-14.685,.436],[-69.675,-14.685,.408],[-75.053,-15.09,.235],[-74.585,-15.09,.166],[-74.118,-15.09,.323],[-73.65,-15.09,.341],[-73.182,-15.09,.539],[-72.715,-15.09,.671],[-72.247,-15.09,.611],[-71.779,-15.09,.868],[-71.312,-15.09,.984],[-70.844,-15.09,.844],[-70.376,-15.09,.807],[-69.909,-15.09,.675],[-69.441,-15.09,.549],[-74.819,-15.495,.171],[-74.351,-15.495,.197],[-73.884,-15.495,.266],[-73.416,-15.495,.285],[-72.948,-15.495,.299],[-72.481,-15.495,.494],[-72.013,-15.495,.729],[-71.545,-15.495,.799],[-71.078,-15.495,1.088],[-70.61,-15.495,.807],[-70.142,-15.495,.963],[-69.675,-15.495,.64],[-74.118,-15.9,.159],[-73.65,-15.9,.158],[-73.182,-15.9,.154],[-72.715,-15.9,.277],[-72.247,-15.9,.417],[-71.779,-15.9,.358],[-71.312,-15.9,.656],[-70.844,-15.9,.586],[-70.376,-15.9,.767],[-69.909,-15.9,.808],[-69.441,-15.9,.503],[-72.948,-16.305,.202],[-72.481,-16.305,.263],[-72.013,-16.305,.29],[-71.545,-16.305,.273],[-71.078,-16.305,.444],[-70.61,-16.305,.897],[-70.142,-16.305,1.08],[-69.675,-16.305,.951],[-69.207,-16.305,.498],[-72.247,-16.71,.206],[-71.779,-16.71,.198],[-71.312,-16.71,.409],[-70.844,-16.71,.467],[-70.376,-16.71,.71],[-69.909,-16.71,1.159],[-69.441,-16.71,.583],[-71.545,-17.115,.267],[-71.078,-17.115,.406],[-70.61,-17.115,.565],[-70.142,-17.115,1.03],[-69.675,-17.115,1.113],[-71.312,-17.52,.187],[-70.844,-17.52,.297],[-70.376,-17.52,.761],[-69.909,-17.52,.667],[-70.61,-17.925,.344],[-70.142,-17.925,.407]]};var dh={n:7e3,tierra:[26,36,39,44,47,52,57,60,65,73,81,86,91,94,95,96,99,104,107,111,113,115,116,117,128,129,130,141,142,146,149,150,158,162,163,166,167,170,171,172,176,180,183,184,189,192,196,197,200,201,204,205,206,207,210,211,213,214,217,218,221,222,224,227,229,230,232,233,235,236,237,238,240,243,245,246,248,249,251,253,254,256,258,259,261,264,266,267,269,270,272,274,277,279,280,282,285,287,288,290,292,293,295,298,300,301,303,306,308,309,311,313,314,316,319,321,322,324,326,327,329,330,331,332,333,334,335,336,337,338,339,340,341,342,344,346,349,350,351,352,354,355,357,358,359,362,363,364,365,367,368,370,371,372,373,375,376,378,380,381,383,384,386,388,389,391,392,393,394,395,396,397,398,399,400,401,402,404,405,406,407,409,410,412,414,417,418,419,420,422,423,425,426,427,430,431,433,435,438,439,440,441,443,444,446,448,451,452,453,454,455,456,457,459,460,461,464,465,467,469,472,473,477,478,480,481,482,485,486,487,488,490,493,494,495,498,501,503,506,507,508,510,511,512,514,515,516,519,520,522,524,527,528,530,531,532,535,536,537,540,541,544,545,548,549,550,553,555,556,558,561,562,565,566,569,570,571,574,579,582,583,584,585,587,590,591,592,595,596,597,599,600,603,604,605,608,613,616,617,619,620,621,624,625,626,629,630,633,634,635,637,638,639,642,645,646,647,650,651,654,655,658,659,660,663,668,671,672,673,675,676,679,680,681,684,685,686,688,689,692,693,694,697,699,700,701,702,705,706,707,709,710,713,714,715,718,719,720,721,723,726,727,728,730,731,734,735,736,739,740,741,743,744,747,748,749,752,754,755,756,757,760,761,762,764,765,768,769,770,773,775,777,778,781,782,783,785,786,788,789,790,791,794,795,796,798,799,802,803,804,807,809,811,812,815,816,817,820,823,824,825,828,829,830,832,833,836,837,838,841,844,845,846,849,850,851,853,854,857,858,859,862,864,866,867,870,871,872,874,875,878,879,880,883,885,887,888,891,892,893,896,898,899,900,901,904,905,906,909,912,913,914,917,919,921,922,925,926,927,929,930,933,934,935,938,939,940,942,943,946,947,951,953,954,955,956,959,960,961,964,967,968,969,972,974,976,977,980,981,985,987,988,989,993,994,995,997,998,1001,1002,1003,1006,1008,1010,1011,1014,1015,1016,1019,1022,1023,1027,1028,1029,1031,1032,1035,1036,1040,1042,1044,1045,1048,1049,1050,1053,1056,1057,1058,1061,1063,1065,1066,1069,1070,1074,1078,1082,1083,1084,1087,1090,1091,1095,1097,1098,1099,1100,1103,1104,1105,1108,1110,1111,1112,1113,1116,1117,1118,1120,1121,1124,1125,1129,1131,1133,1134,1137,1138,1139,1142,1145,1146,1150,1152,1154,1155,1158,1159,1163,1165,1167,1171,1172,1176,1179,1180,1184,1188,1189,1192,1193,1194,1197,1199,1200,1201,1202,1205,1209,1210,1213,1214,1215,1218,1220,1222,1226,1227,1228,1231,1234,1235,1236,1239,1243,1244,1247,1248,1249,1252,1254,1256,1257,1260,1261,1265,1269,1270,1273,1277,1278,1281,1282,1283,1286,1290,1291,1294,1299,1302,1303,1304,1307,1309,1311,1315,1316,1320,1324,1325,1328,1332,1333,1336,1337,1341,1343,1345,1346,1349,1351,1354,1357,1358,1359,1362,1366,1370,1371,1375,1379,1380,1383,1387,1388,1391,1392,1393,1396,1398,1400,1401,1404,1405,1409,1412,1413,1417,1419,1421,1422,1425,1426,1430,1433,1434,1435,1438,1443,1446,1447,1451,1454,1455,1456,1459,1460,1464,1468,1469,1472,1474,1476,1477,1480,1481,1485,1487,1489,1490,1493,1498,1501,1502,1506,1508,1510,1511,1514,1515,1519,1523,1524,1527,1529,1532,1535,1536,1540,1542,1543,1544,1545,1548,1553,1557,1558,1561,1563,1565,1566,1569,1570,1574,1576,1577,1578,1579,1582,1587,1590,1591,1595,1597,1599,1600,1603,1608,1612,1613,1616,1618,1621,1624,1625,1629,1631,1633,1634,1637,1639,1642,1645,1646,1647,1650,1652,1654,1655,1658,1659,1660,1663,1665,1667,1668,1671,1673,1676,1679,1680,1681,1684,1686,1688,1689,1692,1697,1701,1702,1705,1707,1710,1713,1714,1715,1718,1720,1722,1723,1726,1728,1731,1734,1735,1736,1739,1741,1743,1744,1747,1749,1752,1756,1757,1760,1762,1765,1768,1769,1770,1773,1775,1781,1783,1786,1789,1790,1791,1794,1796,1798,1799,1802,1804,1807,1809,1812,1815,1817,1820,1823,1824,1825,1828,1830,1833,1836,1838,1841,1845,1846,1849,1851,1854,1857,1858,1859,1862,1864,1867,1870,1872,1875,1878,1879,1883,1885,1888,1891,1893,1896,1898,1901,1904,1906,1909,1912,1913,1914,1917,1919,1922,1925,1927,1930,1934,1935,1938,1940,1943,1946,1947,1948,1951,1953,1956,1959,1961,1964,1967,1968,1969,1972,1974,1980,1982,1985,1987,1990,1993,1995,1998,2001,2003,2006,2008,2011,2014,2016,2019,2023,2027,2029,2032,2035,2037,2040,2042,2045,2048,2050,2056,2057,2058,2061,2063,2066,2069,2071,2074,2076,2078,2079,2082,2084,2090,2092,2095,2097,2100,2103,2105,2112,2113,2116,2118,2121,2124,2126,2129,2131,2134,2137,2139,2145,2147,2150,2152,2155,2158,2160,2165,2167,2171,2173,2175,2176,2179,2181,2184,2186,2189,2192,2194,2201,2202,2205,2207,2210,2213,2215,2218,2220,2222,2223,2226,2228,2230,2236,2239,2241,2243,2244,2247,2249,2256,2257,2262,2265,2270,2273,2275,2278,2281,2283,2285,2291,2294,2296,2299,2302,2304,2309,2311,2317,2323,2325,2328,2330,2333,2336,2338,2340,2345,2346,2351,2354,2359,2362,2364,2366,2372,2380,2383,2385,2387,2388,2391,2393,2395,2399,2400,2401,2406,2409,2414,2417,2419,2421,2422,2425,2427,2435,2440,2443,2446,2448,2453,2455,2461,2469,2472,2474,2476,2477,2480,2482,2490,2495,2501,2503,2506,2508,2510,2514,2516,2524,2529,2532,2535,2537,2542,2545,2550,2558,2561,2563,2565,2566,2571,2579,2584,2586,2590,2592,2597,2600,2605,2613,2618,2620,2621,2624,2626,2631,2634,2639,2645,2647,2650,2652,2660,2668,2673,2675,2679,2681,2686,2687,2689,2694,2702,2705,2707,2713,2715,2723,2728,2730,2734,2736,2741,2744,2749,2757,2762,2770,2775,2778,2783,2789,2791,2794,2796,2804,2812,2817,2819,2823,2825,2830,2831,2833,2838,2846,2849,2851,2854,2859,2861,2867,2872,2880,2882,2885,2888,2893,2895,2901,2906,2909,2914,2916,2920,2922,2927,2929,2935,2938,2940,2943,2948,2950,2954,2956,2961,2969,2971,2974,2975,2977,2982,2984,2990,2993,2995,2998,3003,3005,3011,3016,3018,3024,3026,3029,3032,3037,3039,3045,3050,3058,3060,3066,3071,3079,3081,3084,3087,3092,3094,3100,3105,3113,3115,3118,3121,3126,3128,3134,3136,3139,3145,3147,3149,3155,3168,3170,3173,3176,3179,3181,3183,3187,3189,3191,3202,3204,3210,3215,3223,3225,3231,3236,3238,3244,3257,3259,3265,3270,3272,3276,3278,3280,3289,3291,3293,3299,3312,3314,3320,3323,3325,3327,3333,3335,3346,3348,3354,3361,3365,3367,3369,3378,3380,3382,3388,3401,3403,3409,3414,3416,3420,3422,3424,3435,3437,3441,3443,3450,3454,3456,3458,3467,3469,3471,3477,3490,3492,3498,3503,3505,3509,3511,3513,3522,3524,3526,3532,3539,3543,3545,3547,3558,3560,3566,3568,3579,3581,3587,3594,3598,3600,3602,3606,3613,3615,3619,3621,3623,3634,3636,3647,3649,3653,3655,3657,3666,3668,3670,3676,3678,3683,3689,3691,3702,3704,3710,3712,3716,3723,3725,3733,3738,3744,3746,3757,3759,3763,3765,3767,3771,3772,3778,3780,3788,3791,3793,3799,3801,3810,3812,3814,3822,3826,3827,3833,3835,3843,3846,3848,3854,3856,3860,3867,3869,3877,3881,3882,3888,3890,3901,3902,3903,3909,3911,3915,3916,3920,3922,3924,3932,3935,3937,3943,3945,3956,3958,3966,3970,3971,3975,3977,3979,3987,3990,3992,3998,4e3,4004,4011,4013,4021,4026,4032,4034,4045,4047,4053,4055,4060,4066,4068,4076,4079,4081,4085,4087,4089,4100,4102,4110,4115,4121,4123,4134,4136,4142,4144,4155,4156,4157,4165,4170,4176,4178,4189,4191,4197,4199,4204,4210,4212,4216,4223,4225,4231,4233,4244,4246,4254,4259,4265,4267,4271,4278,4280,4286,4288,4292,4299,4301,4305,4309,4312,4314,4320,4322,4333,4335,4343,4348,4354,4356,4360,4362,4367,4369,4375,4377,4388,4390,4398,4403,4409,4411,4422,4424,4430,4432,4436,4443,4445,4449,4451,4456,4458,4464,4466,4477,4479,4483,4487,4498,4500,4504,4511,4513,4519,4521,4525,4532,4534,4538,4540,4542,4545,4553,4555,4559,4566,4568,4572,4575,4576,4580,4587,4589,4593,4595,4600,4602,4608,4610,4614,4621,4623,4627,4631,4642,4644,4648,4655,4657,4661,4665,4669,4676,4678,4682,4684,4689,4697,4699,4703,4710,4712,4716,4720,4724,4731,4733,4737,4744,4746,4750,4754,4758,4765,4767,4771,4773,4784,4786,4788,4792,4799,4801,4805,4809,4813,4820,4822,4826,4828,4833,4835,4839,4841,4843,4847,4854,4856,4860,4864,4868,4873,4875,4877,4881,4888,4890,4894,4898,4902,4909,4911,4915,4917,4923,4928,4930,4932,4936,4943,4945,4949,4957,4964,4966,4970,4977,4979,4983,4987,4991,4998,5e3,5004,5012,5017,5019,5021,5025,5032,5034,5038,5046,5053,5055,5059,5067,5068,5072,5076,5080,5087,5089,5093,5101,5106,5108,5110,5114,5121,5123,5127,5135,5142,5144,5148,5156,5161,5165,5169,5176,5178,5182,5190,5197,5199,5203,5211,5212,5216,5224,5231,5233,5237,5245,5250,5252,5254,5258,5265,5267,5271,5279,5286,5288,5292,5300,5301,5305,5309,5313,5320,5322,5326,5334,5341,5343,5347,5356,5360,5368,5375,5377,5389,5394,5398,5402,5409,5411,5423,5432,5445,5449,5457,5466,5478,5487,5500,5512,5521,5534,5555,5567,5589,5601,5610,5622,5644,5651,5656,5665,5678,5699,5733,5767,5788,5800,5822,5829,5855,5877,5911,5918,5966,6e3,6007,6055,6110,6144,6199,6233,6288,6343]};var lo=44,oo="#D4AF37",Ns="#F1D27A",ds="#FAF6EC",Yf="#0A0A0A",WS='"Plus Jakarta Sans", Arial, sans-serif',{lerp:sn,clamp:Pn,smoothstep:ST}=hs,Zf=[[.8,"Somos Efe ye pe Corp, una empresa peruana que importa y distribuye marcas internacionales."],[6.4,"Buscamos lo que es tendencia en cualquier parte del mundo y lo traemos hasta ti."],[11,"Hoy disfrutas Popping Jacky, con perlas de jugo que explotan en tu boca, y pronto llegar\xE1n m\xE1s marcas."],[17.5,"Todo es cien por ciento original, con registro sanitario y boleta o factura."],[22.5,"Comprar es f\xE1cil: elige tus productos, escr\xEDbenos por WhatsApp y recibe tu pedido."],[28.05,"Nuestra sede central est\xE1 en Huancayo, Jun\xEDn, y estamos en constante expansi\xF3n con m\xE1s sedes."],[33.6,"Enviamos a todo el Per\xFA."],[36.6,"Al por mayor para tu negocio, o por unidad para ti."],[39.95,"Efe ye pe Corp. Cotiza hoy por WhatsApp."]],yg=[[.8,3.4,"Somos FYP CORP, una empresa peruana"],[3.45,6.2,"que importa y distribuye marcas internacionales"],[6.4,7.75,"Buscamos lo que es tendencia"],[7.8,9.25,"en cualquier parte del mundo"],[9.3,10.75,"y lo traemos hasta ti"],[11,12.7,"Hoy disfrutas Popping Jacky"],[12.8,15.2,"con perlas de jugo que explotan en tu boca"],[15.35,17.25,"y pronto llegar\xE1n m\xE1s marcas"],[17.5,19.15,"Todo es 100% original"],[19.2,22.25,"con registro sanitario y boleta o factura"],[22.5,23.75,"Comprar es f\xE1cil"],[23.9,25.2,"elige tus productos"],[25.25,26.5,"escr\xEDbenos por WhatsApp"],[26.55,27.8,"y recibe tu pedido"],[28.05,30.75,"Nuestra sede central est\xE1 en Huancayo, Jun\xEDn"],[30.8,33.5,"y estamos en constante expansi\xF3n con m\xE1s sedes"],[33.6,36.3,"Enviamos a todo el Per\xFA"],[36.6,38.25,"Al por mayor para tu negocio"],[38.3,39.75,"o por unidad para ti"],[39.95,41.6,"FYP CORP"],[41.75,44.45,"Cotiza hoy por WhatsApp"]],Bi=[{n:"Mango Maracuy\xE1",s:"Popping Jacky",img:"img/lata-mango.webp",c:"#F6B24A"},{n:"Lychee",s:"Popping Jacky",img:"img/lata-lychee.webp",c:"#6FC4EE"},{n:"Fresa Pitahaya",s:"Popping Jacky",img:"img/lata-fresa.webp",c:"#F08A92"},{n:"Durazno",s:"Popping Jacky",img:"img/lata-durazno.webp",c:"#B5DC63"},{n:"Marca secreta",s:"Llega en 2027",secreta:!0},{n:"Caja x 24",s:"Popping Jacky",img:"img/caja-mango.png",c:"#F3C98A",caja:!0}],Mg=4,$f=2,XS=[[139.7,35.7],[100.5,13.7],[77.2,28.6],[28.9,41],[12.5,41.9],[-3.7,40.4],[18.4,-33.9],[-46.6,-23.5],[-74,40.7],[-99.1,19.4],[-118,34]],qS=[["Asia",100,34],["Europa",12,50],["\xC1frica",20,5],["Am\xE9rica",-98,42],["Per\xFA",-75.5,-10]],Sg=[["Huancayo",-75.2,-12.07],["Lima",-76.9,-12],["Trujillo",-78.9,-8.1],["Tarapoto",-76.4,-6.5],["Cusco",-72,-13.5],["Arequipa",-71.5,-16.3]];function ti(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e;let i=n.getContext("2d");t(i,s,e);let r=new Ci(n);return r.colorSpace=un,r.anisotropy=8,r}var ni=(s,e,t)=>{let n=s.createLinearGradient(0,0,e,t);return[[0,"#9C7A23"],[.35,oo],[.55,Ns],[.78,"#C9A13B"],[1,"#9C7A23"]].forEach(([i,r])=>n.addColorStop(i,r)),n},Xt=(s,e,t,n,i,r)=>{s.beginPath(),s.roundRect(e,t,n,i,r)},dt=(s,e,t,n,i="left")=>{s.font=`${e} ${t}px ${WS}`,s.fillStyle=n,s.textAlign=i,s.textBaseline="middle"},Qi=(s,e,t,n,i,r)=>{let a=Math.min(i/e.width,r/e.height);s.drawImage(e,t+(i-e.width*a)/2,n+(r-e.height*a)/2,e.width*a,e.height*a)},YS=()=>{let s="M98 80L42 160Q36 186 58 187";for(let e=0;e<10;e++){let t=80+e*36.4;s+=`Q${t-2} 187 ${t} 172Q${t+3} 188 ${t+18.2} 188Q${t+33} 188 ${t+36.4} 172`}return s+"Q446 187 466 187Q488 186 482 160L426 80"},fh=[{p:[[87,58],[87,41],[437,41],[437,75],[87,75],[87,58]],r:16.9},{d:YS()},{p:[[83,186],[83,409],[439,409],[439,186]],r:6},{p:[[182,230],[233,230],[233,323],[132,323],[132,230],[182,230]],r:6},{p:[[291,405],[291,230],[388,230],[388,405]],r:6},{p:[[340,251],[367,251],[367,319],[311,319],[311,251],[340,251]],r:6}];function Jf({p:s,r:e,d:t}){let n=(o,l)=>new B((o-262)/100,(225-l)/100,0),i=new Lr;if(t){let o=null;for(let[,l,c]of t.matchAll(/([MLQ])([^MLQ]+)/g)){let u=c.trim().split(/\s+/).map(Number);if(l==="M")o=n(u[0],u[1]);else if(l==="L"){let d=n(u[0],u[1]);i.add(new ur(o,d)),o=d}else{let d=n(u[2],u[3]);i.add(new Ys(o,n(u[0],u[1]),d)),o=d}}return i}let r=s.map(([o,l])=>n(o,l)),a=r[0];for(let o=1;o<r.length;o++){if(o===r.length-1){i.add(new ur(a,r[o]));break}let l=r[o].clone().lerp(r[o-1],Math.min(.5,e/100/r[o].distanceTo(r[o-1]))),c=r[o].clone().lerp(r[o+1],Math.min(.5,e/100/r[o].distanceTo(r[o+1])));a.distanceTo(l)>1e-4&&i.add(new ur(a,l)),i.add(new Ys(l,r[o],c)),a=c}return i}function zi(s,e,t,n,i){s.save(),s.translate(e-262*n,t-225*n),s.scale(n,n),s.strokeStyle=i,s.lineWidth=14,s.lineJoin=s.lineCap="round",fh.forEach(r=>{if(r.d){s.stroke(new Path2D(r.d));return}s.beginPath(),s.moveTo(...r.p[0]);for(let a=1;a<r.p.length-1;a++)s.arcTo(...r.p[a],...r.p[a+1],r.r);s.lineTo(...r.p[r.p.length-1]),s.stroke()}),s.beginPath(),s.arc(365,346,9,0,7),s.fillStyle=i,s.fill(),s.restore()}function bg(s,e,t){let n=new Es,i=s/2,r=e/2;return n.moveTo(-i+t,-r),n.lineTo(i-t,-r),n.absarc(i-t,-r+t,t,-Math.PI/2,0),n.lineTo(i,r-t),n.absarc(i-t,r-t,t,0,Math.PI/2),n.lineTo(-i+t,r),n.absarc(-i+t,r-t,t,Math.PI/2,Math.PI),n.lineTo(-i,-r+t),n.absarc(-i+t,-r+t,t,Math.PI,Math.PI*1.5),n}function Fs(s,e,t){let n=new Ur(bg(s,e,t),10),i=n.attributes.position,r=n.attributes.uv;for(let a=0;a<i.count;a++)r.setXY(a,i.getX(a)/s+.5,i.getY(a)/e+.5);return n}var Us=(s,e,t,n,i=.03)=>new Ba(bg(s-2*i,e-2*i,t-i),{depth:n,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:4,curveSegments:12}).translate(0,0,-n);function Kf(s){let e=[],t=0;for(let n of s){if(n===" "){t+=.24;continue}let i=vg[n],r=new tl;for(let[a,...o]of i.d){let l=o.map((c,u)=>u%2?c:c+t);a==="M"?r.moveTo(...l):a==="L"?r.lineTo(...l):a==="Q"?r.quadraticCurveTo(...l):r.bezierCurveTo(...l)}e.push(...r.toShapes()),t+=i.a-.015}return new Ba(e,{depth:.12,bevelEnabled:!0,bevelSize:.012,bevelThickness:.02,bevelSegments:3,curveSegments:10}).translate(0,-.35,-.06)}function Qf(s){let e=new ar,t=(r,a,o,l,c)=>{let u=new Ge(new Qt(r,a),new yn({color:new St(l).multiplyScalar(c),side:mi}));u.position.set(...o),u.lookAt(0,0,0),e.add(u)};e.background=new St("#1a140a"),t(9,3,[0,8,3],"#fff3d6",7),t(2.2,10,[-9,1,4],"#ffd98a",6),t(1.4,10,[9,0,5],"#fff6e2",7),t(8,1.2,[0,-7,5],"#c98f2a",2.4),t(6,6,[2,2,11],"#fff0cf",1.3),t(12,1,[0,3,-9],"#ffd37a",5);let n=new qa(s),i=n.fromScene(e,.03).texture;return n.dispose(),i}var co=s=>new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=s});async function Eg(s,e={}){let t=e.base||"assets/",[n]=await Promise.all([Promise.all(Bi.map(V=>V.img?co(t+V.img):null)),Promise.all(["300","500","700","800"].map(V=>document.fonts.load(`${V} 40px "Plus Jakarta Sans"`))).catch(()=>{})]),i=new Ya({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.captura});i.setClearColor(Yf),i.toneMapping=zr,i.toneMappingExposure=1.08,i.localClippingEnabled=!0;let r=i.domElement;r.className="cine-lienzo",r.setAttribute("aria-hidden","true");let a=document.createElement("div");a.className="cine-capa notranslate",a.setAttribute("aria-hidden","true");let o=(V,he,Be="")=>`<span class="cine-m"><span class="cine-l ${Be}" data-l="${V}">${he}</span></span>`;a.innerHTML=`<div class="cine-rot cine-rot-a">${o("a1",`<img src="${t}img/banderas/pe.svg" alt="">Empresa peruana`,"cine-fina")}${o("a2","Importamos y distribuimos")}${o("a3","marcas internacionales","cine-oro")}</div>
    <div class="cine-rot cine-rot-b">${o("b1","Lo que es tendencia")}${o("b2","en todo el mundo")}${o("b3","llega hasta ti","cine-oro")}</div>
    <div class="cine-rot cine-rot-c">${o("c1","Popping Jacky","cine-oro")}${o("c2","Perlas de jugo","cine-fina")}${o("c3","que explotan en tu boca","cine-fina")}${o("c4","Pronto, m\xE1s marcas")}</div>
    <div class="cine-rot cine-rot-d">${o("d1","Compra con confianza")}</div>
    <div class="cine-rot cine-rot-e">${o("e1","Comprar es f\xE1cil","cine-oro")}<div class="cine-pasos">${["Elige tus productos","Escr\xEDbenos por WhatsApp","Recibe tu pedido"].map((V,he)=>`<span class="cine-paso" data-paso="${he}"><b>${he+1}</b>${V}</span>`).join("")}</div></div>
    <div class="cine-rot cine-rot-f">${o("f1","Sede central")}${o("f2","Huancayo, Jun\xEDn","cine-oro")}</div>
    <div class="cine-rot cine-rot-f">${o("g1","En constante")}${o("g2","expansi\xF3n")}${o("g3","con m\xE1s sedes","cine-oro")}</div>
    <div class="cine-rot cine-rot-f">${o("h1","Enviamos")}${o("h2","a todo el Per\xFA","cine-oro")}</div>
    <div class="cine-duo"><div data-duo="0"><img src="${t}${Bi[5].img}" alt=""><b class="cine-oro">Al por mayor</b><i>para tu negocio</i></div><div data-duo="1"><img src="${t}${Bi[0].img}" alt=""><b class="cine-oro">Por unidad</b><i>para ti</i></div></div>
    <div class="cine-destello"></div><p class="cine-sub"><span></span></p>`,s.append(r,a);let l=V=>a.querySelector(V),c=new ar;c.environment=Qf(i);let u=new Xn(30,16/9,.1,80),d=new Fr("#ffe9b8",1.6);d.position.set(-4,6,8),c.add(d);let h={value:-9},f=new qi({color:"#E0B63C",metalness:1,roughness:.24}),m=f.clone();m.onBeforeCompile=V=>{V.uniforms.uBarrido=h,V.vertexShader=V.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMundo;`).replace("#include <project_vertex>",`#include <project_vertex>
vMundo=(modelMatrix*vec4(transformed,1.)).xyz;`),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vMundo; uniform float uBarrido;`).replace("#include <emissivemap_fragment>","float bz=(vMundo.x+vMundo.y*.45-uBarrido); totalEmissiveRadiance+=vec3(1.,.8,.42)*(exp(-bz*bz*5.)*.95+.05)+vec3(1.,.95,.8)*exp(-bz*bz*60.)*.9;")};let x=new qi({color:"#17130c",metalness:.85,roughness:.34}),p=(V,he)=>new yn({map:V,transparent:!0,toneMapped:!1,...he}),_=ti(128,128,V=>{let he=V.createRadialGradient(64,64,0,64,64,64);he.addColorStop(0,"rgba(255,240,200,1)"),he.addColorStop(.18,"rgba(255,205,105,.6)"),he.addColorStop(.5,"rgba(212,160,50,.14)"),he.addColorStop(1,"rgba(212,160,50,0)"),V.fillStyle=he,V.fillRect(0,0,128,128)}),M=ti(512,32,V=>{let he=V.createRadialGradient(256,256,0,256,256,256);he.addColorStop(0,"#fff"),he.addColorStop(.25,"rgba(255,220,130,.9)"),he.addColorStop(1,"rgba(212,160,50,0)"),V.setTransform(1,0,0,1/16,0,0),V.fillStyle=he,V.fillRect(0,0,512,512)}),E=(V,he,Be)=>{let Ue=new Ge(new Qt(he,Be),new yn({map:V,transparent:!0,blending:Yi,depthWrite:!1,depthTest:!1,toneMapped:!1}));return Ue.renderOrder=20,Ue},y=new Ge(new Qt(40,26),new yn({map:ti(256,256,V=>{let he=V.createRadialGradient(128,128,0,128,128,128);he.addColorStop(0,"rgba(150,108,30,.55)"),he.addColorStop(.45,"rgba(90,64,18,.2)"),he.addColorStop(1,"rgba(10,10,10,0)"),V.fillStyle=he,V.fillRect(0,0,256,256)}),transparent:!0,depthWrite:!1,toneMapped:!1}));y.position.z=-11,y.renderOrder=-5,c.add(y);let T=240,A=new Kt,g=new Float32Array(T*3).map((V,he)=>Math.abs(Math.sin(he*91.7+3)*43758.5)%1);A.setAttribute("position",new Gn(new Float32Array(T*3),3));let S=new Ir(A,new cr({map:_,size:.13,transparent:!0,depthWrite:!1,blending:Yi,opacity:.5,toneMapped:!1}));S.frustumCulled=!1,c.add(S);let I=new Ot,C=new Ot;c.add(I),I.add(C);let z=fh.map(V=>{let he=new Ts(Jf(V),V.d?340:180,.07,8,!1),Be=new Ge(he,m);return Be.userData.n=he.index.count,C.add(Be),Be}),H=new Ge(new pi(.09,16,12),m);H.position.set(1.03,-1.21,0),C.add(H);let U=Kf("FYP CORP");U.computeBoundingBox();let F=U.boundingBox.max.x,W=new Ge(U,m);I.add(W);let q=new fi(new B(0,-1,0),0),G=new fi(new B(0,1,0),0);m.clippingPlanes=[q,G],m.transparent=!0;let Q=E(M,13,.16),Z=E(M,13,.16),te=E(_,3,3);c.add(Q,Z,te);let pe=new Ot;c.add(pe),pe.add(new Ge(Us(2.3,4.7,.36,.2,.05),f),new Ge(Us(2.24,4.64,.33,.02,.03).translate(0,0,.065),x));let ye=document.createElement("canvas");ye.width=640,ye.height=1340;let J=ye.getContext("2d"),$=new Ci(ye);$.colorSpace=un,$.anisotropy=8;let Se=new Ge(Fs(2.14,4.5,.28),p($));Se.position.z=.1,pe.add(Se);let ze="Productos en tendencia",Xe="";function Pe(V,he,Be){let Ue=`${V}|${he.toFixed(2)}|${Be}`;if(Ue===Xe)return;Xe=Ue;let lt=J.createLinearGradient(0,0,0,1340);lt.addColorStop(0,"#2a2010"),lt.addColorStop(.4,"#141009"),lt.addColorStop(1,Yf),J.fillStyle=lt,J.fillRect(0,0,640,1340),J.fillStyle="#000",Xt(J,230,26,180,46,23),J.fill(),zi(J,92,150,.16,Ns),dt(J,800,38,ds),J.fillText("FYP CORP",150,152),Xt(J,40,215,560,96,48),J.fillStyle="rgba(250,246,236,.08)",J.fill(),J.lineWidth=3,J.strokeStyle=oo,J.stroke(),J.lineWidth=6,J.strokeStyle=Ns,J.beginPath(),J.arc(90,260,15,0,7),J.moveTo(101,271),J.lineTo(113,283),J.stroke();let Tt=ze.slice(0,V);dt(J,700,35,ds),J.fillText(Tt,134,264),Be&&(J.fillStyle=Ns,J.fillRect(138+J.measureText(Tt).width,242,4,44)),[0,1,3,5].forEach((ht,mt)=>{let Ut=Pn(he*2.2-mt*.3,0,1);if(Ut<=0)return;let ke=40+mt%2*290,He=360+Math.floor(mt/2)*460+(1-Ut)*60;J.globalAlpha=Ut,J.fillStyle=ds,Xt(J,ke,He,270,430,34),J.fill(),J.fillStyle=Bi[ht].c,Xt(J,ke+14,He+14,242,310,24),J.fill(),n[ht]&&Qi(J,n[ht],ke+34,He+34,202,270),dt(J,800,27,"#1A1A1A"),J.fillText(Bi[ht].n,ke+20,He+362),dt(J,500,22,"#6B5310"),J.fillText(Bi[ht].s,ke+20,He+397),J.globalAlpha=1}),$.needsUpdate=!0}let Je=(V,he,Be,Ue,lt,Tt)=>{V.fillStyle=lt,V.beginPath(),V.arc(he,Be,Ue,0,7),V.fill(),V.strokeStyle=Tt,V.lineWidth=Ue*.24,V.lineCap=V.lineJoin="round",V.beginPath(),V.moveTo(he-Ue*.42,Be+Ue*.04),V.lineTo(he-Ue*.1,Be+Ue*.36),V.lineTo(he+Ue*.46,Be-Ue*.32),V.stroke()};function It(V,he,Be,Ue){let lt=`p|${V.toFixed(2)}|${he.toFixed(2)}|${Be.toFixed(2)}|${Ue.toFixed(2)}`;if(lt===Xe)return;Xe=lt;let Tt=J.createLinearGradient(0,0,0,1340);if(Tt.addColorStop(0,"#2a2010"),Tt.addColorStop(.4,"#141009"),Tt.addColorStop(1,Yf),J.fillStyle=Tt,J.fillRect(0,0,640,1340),J.fillStyle="#000",Xt(J,230,26,180,46,23),J.fill(),zi(J,92,150,.16,Ns),dt(J,800,38,ds),J.fillText("FYP CORP",150,152),Be<=0)[0,1,2,3].forEach((ht,mt)=>{let Ut=40+mt%2*290,ke=225+Math.floor(mt/2)*440,He=Pn(V-(mt===0?0:mt===3?1:9),0,1);J.fillStyle=ds,Xt(J,Ut,ke,270,415,34),J.fill(),J.fillStyle=Bi[ht].c,Xt(J,Ut+14,ke+14,242,300,24),J.fill(),n[ht]&&Qi(J,n[ht],Ut+34,ke+30,202,268),dt(J,800,27,"#1A1A1A"),J.fillText(Bi[ht].n,Ut+20,ke+349),dt(J,500,22,"#6B5310"),J.fillText(Bi[ht].s,Ut+20,ke+384),He>0&&(J.lineWidth=10,J.strokeStyle=oo,Xt(J,Ut,ke,270,415,34),J.stroke(),Je(J,Ut+222,ke+48,36*He+2,oo,"#1A1A1A"))}),Xt(J,40,1140,560,116,58),J.fillStyle=he>.5?ni(J,640,1256):"#1b160c",J.fill(),J.lineWidth=5,J.strokeStyle=he>.5?"#FFF1C4":oo,J.stroke(),dt(J,800,34,he>.5?"#1A1A1A":Ns,"center"),J.fillText("COTIZAR POR WHATSAPP",320,1200);else{let ht=(mt,Ut,ke,He)=>{if(He<=0)return;J.globalAlpha=He,dt(J,700,33,"#1A1A1A");let Gt=Math.max(...mt.map(fn=>J.measureText(fn).width))+60,tn=42+mt.length*44,$t=ke?600-Gt:40;J.fillStyle=ke?"#E9CF7D":ds,Xt(J,$t,Ut+(1-He)*40,Gt,tn,32),J.fill(),J.fillStyle="#1A1A1A",mt.forEach((fn,ln)=>J.fillText(fn,$t+30,Ut+(1-He)*40+44+ln*44)),J.globalAlpha=1};if(J.fillStyle="rgba(212,175,55,.5)",J.fillRect(0,214,640,3),ht(["Hola, quiero cotizar","estos productos"],262,!0,Pn(Be*2,0,1)),ht(["\xA1Claro! Te ayudamos","con tu pedido"],424,!1,Pn(Be*2-1,0,1)),Ue>0){J.globalAlpha=Pn(Ue*1.5,0,1);let mt=610+(1-Ue)*120;J.fillStyle=ds,Xt(J,40,mt,560,640,44),J.fill(),J.fillStyle=Bi[5].c,Xt(J,62,mt+22,516,400,30),J.fill(),n[5]&&Qi(J,n[5],100,mt+40,440,364),Je(J,320,mt+440,62*Pn(Ue,.01,1),oo,"#1A1A1A"),dt(J,800,46,"#1A1A1A","center"),J.fillText("Pedido entregado",320,mt+568),J.globalAlpha=1}}$.needsUpdate=!0}let et=1.5,me=2.06,re=Us(et+.05,me+.05,.17,.05,.02),X=Fs(et,me,.15),ce=Bi.map((V,he)=>{let Be=new Ot,Ue=720,lt=990,Tt=ti(Ue,lt,mt=>{if(mt.fillStyle=V.secreta?"#120f09":ds,mt.fillRect(0,0,Ue,lt),V.secreta){let Ut=mt.createRadialGradient(Ue/2,380,10,Ue/2,380,420);Ut.addColorStop(0,"rgba(212,175,55,.5)"),Ut.addColorStop(1,"rgba(212,175,55,0)"),mt.fillStyle=Ut,mt.fillRect(0,0,Ue,790),dt(mt,800,430,ni(mt,Ue,600),"center"),mt.fillText("?",Ue/2,400)}else{let Ut=mt.createRadialGradient(Ue/2,330,20,Ue/2,380,560);Ut.addColorStop(0,"#fff"),Ut.addColorStop(.25,V.c),Ut.addColorStop(1,V.c),mt.fillStyle=Ut,Xt(mt,30,30,Ue-60,740,52),mt.fill(),n[he]&&he!==$f&&(mt.save(),mt.shadowColor="rgba(60,30,0,.45)",mt.shadowBlur=40,mt.shadowOffsetY=24,Qi(mt,n[he],V.caja?60:120,70,V.caja?Ue-120:Ue-240,660),mt.restore())}dt(mt,800,62,V.secreta?Ns:"#1A1A1A"),mt.fillText(V.n,46,842,Ue-92),dt(mt,500,44,V.secreta?ds:"#6B5310"),mt.fillText(V.s,46,912)}),ht=new Ge(X,p(Tt));if(ht.position.z=.025,Be.add(new Ge(re,f),ht),he===$f&&n[he]){let mt=new Fn(n[he]);mt.colorSpace=un,mt.anisotropy=8,mt.needsUpdate=!0;let Ut=1.36,ke=new Ge(new Qt(Ut*n[he].width/n[he].height,Ut),p(mt));ke.position.set(0,.2,.04),ke.renderOrder=3,Be.add(ke),Be.userData.lata=ke}return c.add(Be),Be}),ae=V=>{let he=document.createElement("canvas").getContext("2d");dt(he,800,64,"#000");let Be=Math.ceil(he.measureText(V).width)+170,Ue=136,lt=ti(Be,Ue,ht=>{Xt(ht,3,3,Be-6,Ue-6,65),ht.fillStyle=ni(ht,Be,Ue),ht.fill(),ht.lineWidth=3,ht.strokeStyle="#FCEBB4",ht.stroke(),ht.fillStyle="#1A1A1A",ht.beginPath(),ht.arc(72,Ue/2,27,0,7),ht.fill(),ht.strokeStyle=Ns,ht.lineWidth=8,ht.lineCap=ht.lineJoin="round",ht.beginPath(),ht.moveTo(60,69),ht.lineTo(69,78),ht.lineTo(85,58),ht.stroke(),dt(ht,800,64,"#1A1A1A"),ht.fillText(V,118,Ue/2+3)}),Tt=new Ge(new Qt(Be/Ue,1),p(lt));return Tt.userData.w=Be/Ue,Tt.renderOrder=6,c.add(Tt),Tt},we=["100% originales","Registro sanitario","Boleta o factura"].map(ae),xe=new Ge(new Ua(.2,40),new yn({color:"#fff",transparent:!0,opacity:.8,depthTest:!1,toneMapped:!1}));xe.renderOrder=22;let Fe=new Ge(new za(.965,1,80),new yn({color:Ns,transparent:!0,depthTest:!1,toneMapped:!1,blending:Yi}));Fe.renderOrder=21,c.add(xe,Fe);let We=new pi(1,28,20),Ke=Array.from({length:13},(V,he)=>{let Be=new Ge(We,new qi({color:["#F2707E","#F6A04A","#F08A92"][he%3],roughness:.12,metalness:.15,transparent:!0,emissive:"#5a1520",emissiveIntensity:.5})),Ue=new Ge(Fe.geometry,Fe.material.clone());Ue.renderOrder=21,c.add(Be,Ue);let lt=he/13*Math.PI*2+.4;return{m:Be,o:Ue,g:lt,r:1.75+he*7%5*.17,tam:.13+he*5%4*.035,cuando:he*5%13/13}}),ot=new Ot,rt=new Ot,k=2.5;ot.add(rt),c.add(ot);let zt=(V,he,Be=k)=>{let Ue=he*Math.PI/180,lt=V*Math.PI/180;return new B(Math.cos(Ue)*Math.sin(lt)*Be,Math.sin(Ue)*Be,Math.cos(Ue)*Math.cos(lt)*Be)},bt=new Ge(new pi(k*.992,64,48),new Li({vertexShader:"varying float vN; void main(){vec4 p=modelViewMatrix*vec4(position,1.); vN=dot(normalize(normalMatrix*normal),normalize(-p.xyz)); gl_Position=projectionMatrix*p;}",fragmentShader:"varying float vN; void main(){float b=pow(1.-clamp(vN,0.,1.),3.); gl_FragColor=vec4(vec3(.035,.028,.016)+vec3(.95,.68,.22)*b*.75,1.);}"}));rt.add(bt);let At=new or(new Ua(.03,7),new yn({color:"#E3BC4A",toneMapped:!1}),dh.tierra.length),Te=new Un;dh.tierra.forEach((V,he)=>{let Be=Math.asin(1-2*(V+.5)/dh.n)*180/Math.PI,Ue=zt(V*180*(3-Math.sqrt(5)),Be);Te.position.copy(Ue),Te.lookAt(Ue.multiplyScalar(2)),Te.updateMatrix(),At.setMatrixAt(he,Te.matrix)}),At.frustumCulled=!1,rt.add(At);let Vt=[-75.5,-10],nt=XS.map(([V,he],Be)=>{let Ue=zt(V,he,1),lt=zt(...Vt,1),Tt=Ue.angleTo(lt),ht=Ue.clone().cross(lt).normalize(),mt=.1+Tt*.13,Ut=new bs(Array.from({length:41},(Gt,tn)=>Ue.clone().applyAxisAngle(ht,Tt*tn/40).multiplyScalar(k*(1.004+Math.sin(Math.PI*tn/40)*mt)))),ke={value:0},He=E(_,.5,.5);return He.material.depthTest=!0,rt.add(He),{c:Ut,u:ke,punta:He,i:Be}}),at=new Xi(new Wi({map:_,blending:Yi,transparent:!0,toneMapped:!1,depthTest:!1}));at.position.copy(zt(...Vt,k*1.01)),rt.add(at);let L=qS.map(([V,he,Be])=>{let Ue=ti(420,130,(Tt,ht)=>{dt(Tt,800,78,ds,"center"),Tt.shadowColor="#000",Tt.shadowBlur=16,Tt.fillText(V,ht/2,66),Tt.fillText(V,ht/2,66)}),lt=new Xi(new Wi({map:Ue,transparent:!0,depthTest:!1,toneMapped:!1}));return lt.renderOrder=24,lt.position.copy(zt(he,Be,k*1.03)),V==="Per\xFA"&&(lt.position.y+=.32),lt.scale.set(1.5,.464,1),rt.add(lt),lt}),b=new Ot,Y=new Ot,ge=new Ot;c.add(b),b.add(Y),Y.add(ge);let le=.52,Ie=(V,he,Be=0)=>new B((V+75)*le,Be,-(he+9.4)*le),Le=(V,he)=>jr.hex.reduce((Be,Ue)=>{let lt=Math.hypot(Ue[0]-V,Ue[1]-he);return lt<Be[0]?[lt,Ue[2]]:Be},[9,0])[1]*le,j=Sg.map(([,V,he])=>Ie(V,he,Le(V,he)+.04)),ne=new Lr;j.slice(1).forEach((V,he)=>{let Be=j[he],Ue=Be.distanceTo(V),lt=Be.clone().lerp(V,.5);lt.y+=.35+Ue*.5,ne.add(new Ys(Be,lt,V))});let Re=ne.getCurveLengths(),Ye=Re[Re.length-1],O=[0,...Re.map(V=>V/Ye)],ie=Array.from({length:221},(V,he)=>ne.getPointAt(he/220)),de={value:0},Me={value:1},Ne={value:0},Ee=jr.hex.length,tt=new Float32Array(Ee),ue=new Float32Array(Ee),ct=new Float32Array(Ee),qe=new kt,Oe=new oi(jr.r*le*.95,jr.r*le*.95,1,6).translate(0,.5,0),xt=new qi({color:"#2b2416",metalness:.75,roughness:.42});xt.onBeforeCompile=V=>{V.uniforms.uCabeza=de,V.uniforms.uVelo=Me,V.uniforms.uOla=Ne,V.vertexShader=V.vertexShader.replace("#include <common>",`#include <common>
attribute float aP; attribute float aD; attribute float aH; varying float vH; varying float vP; varying float vD; varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=aP; vD=aD; vH=aH; vL=position;`),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
uniform float uCabeza; uniform float uVelo; uniform float uOla; varying float vH; varying float vP; varying float vD; varying vec3 vL;`).replace("#include <emissivemap_fragment>",`float an=atan(vL.x,vL.z), ap=${(jr.r*le*.95*Math.cos(Math.PI/6)).toFixed(4)};
        float bor=cos(mod(an,1.0471976)-.5235988)*length(vL.xz)/ap; float filo=smoothstep(.86,.97,bor)*step(.999,vL.y);
        float ya=smoothstep(vP-.012,vP+.012,uCabeza), chispa=ya*exp(-max(uCabeza-vP,0.)*14.), cerca=exp(-vD*vD*7.);
        totalEmissiveRadiance+=vec3(.83,.6,.17)*(filo*(.1+ya*cerca*.7+chispa*cerca*2.2)+step(.999,vL.y)*cerca*(ya*.09+chispa*.6));
        float ola=smoothstep(0.,.15,uOla)*smoothstep(6.4,5.,uOla), fr=vH-uOla;
        totalEmissiveRadiance+=vec3(.95,.7,.22)*step(.999,vL.y)*ola*(exp(-fr*fr*9.)*(.45+filo*1.4)+step(vH,uOla)*filo*.35);`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb*=uVelo;`)};let Ht=new or(Oe,xt,Ee);jr.hex.forEach(([V,he,Be],Ue)=>{let lt=Ie(V,he);Ht.setMatrixAt(Ue,qe.makeScale(1,Be*le,1).setPosition(lt));let Tt=99;ie.forEach((ht,mt)=>{let Ut=Math.hypot(ht.x-lt.x,ht.z-lt.z);Ut<Tt&&(Tt=Ut,tt[Ue]=mt/220)}),ue[Ue]=Tt,ct[Ue]=Math.hypot(lt.x-j[0].x,lt.z-j[0].z)}),Oe.setAttribute("aP",new Ss(tt,1)),Oe.setAttribute("aH",new Ss(ct,1)),Oe.setAttribute("aD",new Ss(ue,1)),Ht.frustumCulled=!1,ge.add(Ht);let en=(V,he,Be=ne,Ue=ge,lt=de,Tt=Me)=>{let ht=new Ge(new Ts(Be,260,V,8,!1),new Li({uniforms:{uCabeza:lt,f:{value:he},uVelo:Tt},transparent:!0,blending:Yi,depthWrite:!1,vertexShader:"varying vec2 vU; varying float vN; void main(){vU=uv; vec4 p=modelViewMatrix*vec4(position,1.); vN=abs(dot(normalize(normalMatrix*normal),normalize(-p.xyz))); gl_Position=projectionMatrix*p;}",fragmentShader:"uniform float uCabeza,f,uVelo; varying vec2 vU; varying float vN; void main(){float d=uCabeza-vU.x; if(d<0.)discard; float k=.3+exp(-d*9.)*1.6; gl_FragColor=vec4(mix(vec3(1.,.68,.2),vec3(1.,.95,.78),exp(-d*30.)),k*f*pow(vN,2.)*uVelo);}"}));ht.renderOrder=10,Ue.add(ht)};en(.028,1),en(.11,.3);let Ce={value:1};nt.forEach(({c:V,u:he})=>{en(.016,1.1,V,rt,he,Ce),en(.05,.3,V,rt,he,Ce)});let it=new Xi(new Wi({map:_,blending:Yi,depthTest:!1,transparent:!0,toneMapped:!1}));it.renderOrder=12,ge.add(it);let ut=Sg.map(([V],he)=>{let Be=ti(420,110,(Tt,ht)=>{dt(Tt,700,58,ds,"center"),Tt.shadowColor="#000",Tt.shadowBlur=14,Tt.fillText(V,ht/2,58),Tt.fillText(V,ht/2,58)}),Ue=new Xi(new Wi({map:Be,transparent:!0,depthTest:!1,toneMapped:!1})),lt=new Xi(it.material.clone());return Ue.renderOrder=14,lt.renderOrder=11,Ue.position.copy(j[he]).add(new B(0,.32,0)),lt.position.copy(j[he]),ge.add(Ue,lt),{s:Ue,p:lt,u:O[he]}}),Pt=new Xi(new Wi({map:ti(256,320,V=>{V.beginPath(),V.moveTo(128,312),V.lineTo(84,220),V.lineTo(172,220),V.closePath(),V.fillStyle="#C9A13B",V.fill(),V.beginPath(),V.arc(128,122,114,0,7),V.fillStyle=ni(V,256,256),V.fill(),V.beginPath(),V.arc(128,122,98,0,7),V.fillStyle="#14100a",V.fill(),zi(V,128,122,.32,Ns)}),transparent:!0,depthTest:!1,toneMapped:!1}));Pt.center.set(.5,.02),Pt.renderOrder=15,Pt.position.copy(j[0]),ge.add(Pt);let Wt=new Ot,Qe=.62;ge.add(Wt),Wt.position.copy(j[j.length-1]);let st=new Ot;st.position.y=Qe/2,Wt.add(st);let Et=new qi({color:"#14110a",metalness:.3,roughness:.45}),hn=new qi({color:"#D9AE36",metalness:.92,roughness:.36}),rn=p(ti(1024,1024,V=>{zi(V,512,400,1.12,"#171207"),dt(V,800,136,"#171207","center"),V.fillText("FYP CORP",512,790)}),{depthWrite:!1});st.add(new Ge(new Ja(Qe*1.15,Qe,Qe,4,.022),hn),new Ge(new Pi(Qe*1.154,.004,Qe*.16).translate(0,Qe/2+.001,0),Et)),[-1,1].forEach(V=>st.add(new Ge(new Pi(.004,Qe*.3,Qe*.16).translate(V*(Qe*.575+.001),Qe*.35,0),Et)));let Hn=new Ge(new Qt(Qe*.86,Qe*.86),rn);Hn.position.z=Qe/2+.003,st.add(Hn);let mn=new Ge(new za(.975,1,90).rotateX(-Math.PI/2),Fe.material.clone());mn.material.depthTest=!0,mn.position.copy(Wt.position).y+=.03,ge.add(mn);let si=E(M,9,.3),ts=E(M,4,.22),bi=E(_,2.6,2.6);ts.rotation.z=Math.PI/2;let Wn=new Ot;Wn.add(si,ts,bi),c.add(Wn);let fe={fondo:0,linea:0,lineaA:0,abre:0,trazo:0,letras:0,logoA:0,logoZ:0,barrido:-9,tel:0,telA:1,telGiro:0,letrasBusca:0,mosaicos:0,out:Bi.map(()=>0),sale:0,acerca:0,lata:0,past:[0,0,0],dedo:0,toca:0,vivo:0,onda:0,fin3:0,sube:0,globo:0,rutas:0,perlas:0,pop:0,tel2:0,marcas:0,chat:0,llega:0,mapa:0,sede:0,ola:0,nueva:0,ruta:0,caja:0,aro:0,zoom:0,destello:0,fin:0,finZ:0,flare:0,flareX:0},Dn=Il.timeline({paused:!0,defaults:{ease:"power3.out"}}),P=(V,he,Be,Ue,lt)=>Dn.to(fe,{...V,duration:Be,ease:Ue||"power3.out",...lt},he),ee=(V,he,Be,Ue,lt,Tt)=>Dn.fromTo(l(V),he,{...Be,duration:lt,ease:Tt||"expo.out",immediateRender:!0},Ue),v=(V,he,Be)=>{ee(`[data-l="${V}"]`,{yPercent:125},{yPercent:0},he,.6),Dn.to(l(`[data-l="${V}"]`),{yPercent:-125,duration:.32,ease:"power3.in"},Be)};P({linea:1},.05,.8,"power4.inOut"),P({lineaA:1},.05,.3),P({fondo:.7},.3,1.2),P({logoA:1},.6,.05,"none"),P({abre:1},.62,.75,"expo.out"),P({trazo:1},.55,.9,"power2.inOut"),P({letras:1},.62,.8),P({lineaA:0},.95,.5,"power2.in"),P({barrido:6},.85,1.2,"power2.inOut"),P({sube:1},2.15,.8,"power3.inOut"),v("a1",2.45,6),v("a2",3.45,6.04),v("a3",4.4,6.08),P({logoZ:1},5.95,.6,"power2.in"),P({logoA:0},6.05,.4,"power1.in"),P({globo:1},6.42,1,"expo.out"),P({rutas:1},6.7,3.3,"sine.inOut"),v("b1",6.6,10.35),v("b2",7.8,10.39),v("b3",9.3,10.43),P({globo:2},10.3,.6,"power3.in"),P({tel:1},10.5,.95,"expo.out"),P({telGiro:1},10.5,2.3,"power1.inOut"),P({fondo:1},10.55,.8),P({letrasBusca:22},10.8,.5,"none"),P({mosaicos:1},11.2,.45,"none"),Bi.forEach((V,he)=>Dn.to(fe.out,{[he]:1,duration:.9,ease:"back.out(1.25)"},11.25+[0,.1,.22,.06,.16,.28][he])),P({sale:1},12.3,.7,"power3.in"),P({acerca:1},12.3,.85,"power3.inOut"),P({lata:1},12.8,.7,"back.out(1.8)"),v("c1",12.6,17.2),v("c2",13,17.23),v("c3",14.1,17.26),P({perlas:1},13.1,1,"back.out(1.3)"),P({pop:1},14.2,1.1,"none"),P({nueva:1},15.3,.8,"back.out(1.2)"),v("c4",15.45,17.29),P({nueva:0},17.15,.55,"power3.inOut"),v("d1",17.55,22.05),[18.1,19.35,20.65].forEach((V,he)=>Dn.to(fe.past,{[he]:1,duration:.6,ease:"back.out(1.5)"},V)),P({fin3:1},22,.5,"power3.in"),P({tel2:1},22.25,1,"expo.out"),v("e1",22.55,27.6),[0,1,2].forEach(V=>{let he=`[data-paso="${V}"]`,Be=[23.8,25.15,26.45][V];ee(he,{opacity:0,xPercent:12},{opacity:1,xPercent:0},Be,.5,"power3.out"),V<2&&Dn.to(l(he),{opacity:.5,duration:.3},[25.15,26.45][V]),Dn.to(l(he),{opacity:0,duration:.25},27.6)}),P({marcas:1},24,.3,"back.out(2)"),P({marcas:2},24.45,.3,"back.out(2)"),P({dedo:1},24.75,.5,"power2.inOut"),P({toca:1},25.22,.1,"power2.in"),P({toca:0},25.34,.3),P({vivo:1},25.28,.12,"none"),P({onda:1},25.28,.8,"power2.out"),P({dedo:2},25.45,.3,"power2.in"),P({chat:1},25.65,.75,"none"),P({llega:1},26.5,.55,"back.out(1.4)"),P({tel2:2},27.5,.45,"power3.in"),P({destello:.85},27.62,.2,"power2.in"),P({destello:0},27.82,.5),P({mapa:1},27.75,.9,"expo.out"),v("f1",28.2,30.7),v("f2",29.4,30.74),P({sede:1},28.8,.7,"back.out(1.8)"),v("g1",31,33.2),v("g2",31.15,33.24),v("g3",32.2,33.28),P({ola:6.5},30.9,2.7,"sine.inOut"),v("h1",33.55,35.2),v("h2",33.85,35.24),P({ruta:1},33.45,1.75,"sine.inOut"),P({zoom:1},34.95,.9,"power3.inOut"),P({sede:0},34.95,.3,"power2.in"),P({caja:1},35.15,.5,"bounce.out"),P({aro:1},35.32,.8,"power2.out"),P({destello:1},36.25,.16,"power2.in"),P({mapa:2},36.41,.01,"none"),P({destello:0},36.42,.55),P({zoom:1.35},35.95,.46,"power2.in"),ee('[data-duo="0"]',{opacity:0,yPercent:30,scale:.8},{opacity:1,yPercent:0,scale:1},36.5,.7),ee('[data-duo="1"]',{opacity:0,yPercent:30,scale:.8},{opacity:1,yPercent:0,scale:1},38.2,.7),Dn.fromTo(l(".cine-duo"),{scale:1,opacity:1},{scale:1.25,opacity:0,duration:.32,ease:"power2.in"},39.55),P({trazo:0,letras:0,barrido:-9,logoZ:0,sube:0},39.45,.01,"none"),P({fin:1},39.7,.05,"none"),P({trazo:1},39.7,.75,"power2.inOut"),P({letras:1},39.75,.75,"expo.out"),P({finZ:1},39.7,1.5,"expo.out"),P({barrido:6},40.5,1.15,"power2.inOut"),P({barrido:-9},41.75,.01,"none"),P({barrido:6},41.85,1.4,"power2.inOut"),P({flareX:1},41.85,1.1,"power2.inOut"),P({flare:1},42,.6,"power2.out"),P({flare:0},42.7,.7,"power2.inOut"),Dn.to({},{duration:.01},lo);let w=!1,D=16/9,R=0,N=new B,se=new B,ve=new B,_e=new B(0,1,0),K=(V,he)=>w?he:V,Ze=3.75,oe=(V,he=0)=>Ze*(1-2*V)*(14-he)/14,De=[[[-3,1.7,-1],[-1.55,2.05,-.4]],[[3,1.6,.3],[1.55,2,.3]],[[-2.95,-1.3,1],[-1.5,-1.55,1]],[[5.3,.1,-.8],[1.7,.2,-.5]],[[-5.1,.1,.2],[-1.75,.25,.2]],[[2.95,-1.35,.8],[1.5,-1.6,.9]]],Ae=l(".cine-sub"),je=l(".cine-sub span"),Mt=l(".cine-destello"),pt=-2;function vt(V){R=V,Dn.time(Math.min(V,lo),!0);let he=Math.sin(V*.55);u.position.set(he*.35,Math.sin(V*.4)*.15,14),u.lookAt(0,0,0),y.material.opacity=fe.fondo*(fe.mapa>0&&fe.mapa<2?.55:1)*.85,y.position.set(0,fe.mapa===1?2:-1.5,-11);let Be=A.attributes.position;for(let ke=0;ke<T;ke++){let He=g[ke*3],Gt=g[ke*3+1],tn=g[ke*3+2];Be.setXYZ(ke,(He-.5)*20+Math.sin(V*.3+ke)*.3,((Gt+V*(.012+tn*.03))%1-.5)*11,-6+tn*13)}Be.needsUpdate=!0,S.material.opacity=.12+fe.fondo*.4;let Ue=fe.logoA>.01||fe.fin>0;if(I.visible=Ue,Ue){let ke=K(1,D<.7?.62:.78),He=fe.fin>0,Gt=K(.62,.72),tn=K(1.5,1.02),$t=4.5*Gt,fn=.55,ln=$t+fn+F*tn;C.scale.setScalar(Gt),W.scale.setScalar(tn),w?(C.position.set(0,1.05,0),W.position.set(-F*tn/2,-1.35,0)):(C.position.set(-ln/2+$t/2,0,0),W.position.set(-ln/2+$t+fn,0,0)),W.position.y+=(1-fe.letras)*-1.6,z.forEach((Zn,Bs)=>{let Ti=Pn(fe.trazo*1.5-Bs*.1,0,1);Zn.geometry.setDrawRange(0,Math.floor(Zn.userData.n*Ti/48)*48)}),H.scale.setScalar(Pn(fe.trazo*4-3,.001,1));let nn=He?1-fe.finZ:0;I.scale.setScalar(ke*(He?1+nn*.5:1)),I.scale.multiplyScalar(sn(1,K(.6,.74),fe.sube)),I.position.set(0,.15+fe.sube*K(1.75,oe(.3)-.15)+(He?0:fe.logoZ*1.1),He?0:-fe.logoZ*7),I.rotation.set(nn*-.25,He?nn*-.9+he*.05:Math.sin(V*1.2)*.05,0);let wn=He?9:fe.abre*3.2+fe.sube*6;q.constant=.15+wn,G.constant=-.15+wn,m.opacity=He?1:fe.logoA,h.value=fe.barrido*K(1,.55)}[Q,Z].forEach((ke,He)=>{ke.visible=fe.lineaA>.01,ke.scale.set(Math.max(.001,fe.linea*K(1,.55)),1+fe.linea*.3,1),ke.position.set(0,.15+(He?-1:1)*fe.abre*2,.6),ke.material.opacity=fe.lineaA}),te.visible=fe.lineaA>.01&&V<1.4,te.position.set(0,.15,.5),te.scale.set(1+fe.linea,.6,1),te.material.opacity=fe.lineaA*(1-fe.abre)*.9;let lt=K(1.16,.8),Tt=fe.tel2>.001;if(pe.visible=fe.tel>.001&&fe.sale<.999||Tt&&fe.tel2<1.999,Tt&&pe.visible){let ke=Math.min(1,fe.tel2),He=Math.max(0,fe.tel2-1);pe.scale.setScalar(K(1.3,Math.min(.9,Ze*.172))),pe.position.set(K(-3,0)-He*K(5,0),sn(-8,K(.05,oe(.41)),ke)+Math.sin(V*1.3)*.05-He*K(0,9),0),pe.rotation.set(sn(-.6,-.03,ke),sn(-.9,K(.2,.08),ke)+he*.06-He,0),It(fe.marcas,fe.vivo,fe.chat,fe.llega)}else pe.visible&&(pe.scale.setScalar(lt),pe.position.set(fe.sale*K(3,1.5),sn(-8,.2,fe.tel)+Math.sin(V*1.3)*.06-fe.sale*9,-fe.sale*3),pe.rotation.set(sn(-.7,-.04,fe.tel)+fe.sale*.8,sn(-.75,.32,fe.telGiro)*(1-.25*fe.tel),sn(.2,0,fe.tel)),Pe(Math.round(fe.letrasBusca),fe.mosaicos,fe.letrasBusca<22||Math.floor(V*3)%2===0));ce.forEach((ke,He)=>{let Gt=fe.out[He],tn=He===$f;if(ke.visible=Gt>.001&&(tn?fe.fin3<.999:fe.sale<.999||He===Mg&&fe.nueva>.001),!ke.visible)return;let $t=De[He][w?1:0],fn=K(1.14,.8),ln=Pn(Gt,0,1);N.set(sn(0,$t[0],Gt),sn(.1,$t[1],Gt)+Math.sin(V*1.1+He*1.7)*.09*ln,sn(-.3,$t[2],Gt)+Math.sin(Math.PI*ln)*1.6);let nn=Math.sin(V*.9+He)*.06,wn=sn(1.4*Math.sign($t[0]),-Math.sign($t[0])*.3,ln)+Math.sin(V*.8+He*2)*.08,Zn=Math.sin(V*.7+He*1.3)*.04,Bs=sn(.15,1,Gt)*fn;if(tn){let Ti=fe.acerca;N.lerp(new B(K(-2.75-fe.nueva*.95,-fe.nueva*.7),K(.15,oe(.4,1.2)),1.2),Ti),Bs=sn(Bs,K(2,Math.min(1.2,Ze*.285)),Ti),nn=sn(nn,.02,Ti),wn=sn(wn,K(.3,.16)+he*.1,Ti)+Math.sin(Ti*Math.PI)*.5,Zn=sn(Zn,-.03,Ti),N.x-=fe.fin3*K(7,5),wn+=fe.fin3*1.2;let mo=ke.userData.lata;mo&&(mo.position.z=.04+fe.lata*.32,mo.scale.setScalar(1+fe.lata*.2),mo.position.y=.2+fe.lata*.1,mo.rotation.z=fe.lata*-.09)}else N.x+=Math.sign($t[0])*fe.sale*5,N.z+=fe.sale*5,wn+=fe.sale*Math.sign($t[0])*-.8;if(He===Mg&&fe.sale>.999){let Ti=fe.nueva;N.set(sn(K(-3.6,0),K(-1.95,.85),Ti),K(.25,oe(.4,0)),-.2+he*.05),nn=0,wn=K(-.22,-.18)+(1-Ti)*.8,Zn=-.07*Ti,Bs=K(1.75,Math.min(1.1,Ze*.265))*Pn(Ti,.001,1.1)}ke.position.copy(N),ke.rotation.set(nn,wn,Zn),ke.scale.setScalar(Bs)});let ht=fe.fin3;if(we.forEach((ke,He)=>{let Gt=fe.past[He];if(ke.visible=Gt>.001&&ht<.999,!ke.visible)return;let tn=K(.82,Math.min(.5,Ze*.11)),$t=K(2.55+[-.35,.3,-.1][He],[-.35,.3,-.15][He]),fn=K([1.3,.25,-.8][He],oe([.645,.725,.805][He],1.6));ke.scale.setScalar(tn*sn(.4,1,Gt)),ke.position.set($t+(1-Gt)*K(3,0)+ht*6,fn+Math.sin(V*1.5+He*1.4)*.05-(1-Gt)*K(0,2),1.4+[.3,.1,.25][He]),ke.rotation.set(0,K(-.16,-.05)+Math.sin(V+He)*.04,0),ke.material.opacity=Pn(Gt*1.5,0,1)}),xe.visible=fe.dedo>.01&&fe.dedo<1.99,Fe.visible=fe.onda>.001&&fe.onda<.999,xe.visible||Fe.visible){let ke=Math.min(1,fe.dedo),He=Math.max(0,fe.dedo-1),Gt=pe.scale.x;N.set(.35,-1.77,.15).multiplyScalar(Gt).applyEuler(pe.rotation).add(pe.position),xe.position.set(N.x+(1-ke)*2+He*.8,N.y-(1-ke)*2.2-He,N.z+.1),xe.scale.setScalar(1.15-fe.toca*.4),xe.material.opacity=.75*ke*(1-He),Fe.position.copy(N),Fe.scale.setScalar(.2+fe.onda*1.5),Fe.material.opacity=1-fe.onda}if(Ke.forEach(({m:ke,o:He,g:Gt,r:tn,tam:$t,cuando:fn})=>{let ln=fe.perlas,nn=Pn((fe.pop-fn*.72)/.28,0,1);if(ke.visible=ln>.01&&nn<.999,He.visible=nn>.01&&nn<.99,!ke.visible&&!He.visible)return;let wn=K(1,Math.min(.62,Ze*.14)),Zn=Gt+V*.35;ke.position.set(K(-2.75,0)+Math.cos(Zn)*tn*ln*wn*1.05,K(.4,oe(.385,2.4))+Math.sin(Zn)*tn*ln*wn,2.4+Math.sin(Gt*3)*.4),ke.scale.setScalar(Math.max(.001,$t*ln*wn*(1.1+nn*.9))),ke.material.opacity=1-nn*nn,He.position.copy(ke.position),He.scale.setScalar($t*(1+nn*3.4)*wn),He.material.opacity=1-nn}),ot.visible=fe.globo>.001&&fe.globo<1.999,ot.visible){let ke=Math.min(1,fe.globo),He=Math.max(0,fe.globo-1),Gt=Pn(fe.rutas,0,1);ot.position.set(K(3.65,0),K(.1,oe(.575))-(1-ke)*2,-(1-ke)*8+He*6),ot.scale.setScalar(K(1.06,Math.min(.8,Ze*.182))*(.5+.5*ke)*(1+He*1.2)),ot.position.x-=He*K(3.65,0),rt.rotation.y=-sn(118,-72,Gt)*Math.PI/180,ot.rotation.x=.12,nt.forEach(({c:$t,u:fn,punta:ln,i:nn})=>{let wn=Pn((Gt-nn*.035)/.62,0,1);fn.value=wn,ln.visible=wn>.01&&wn<.99,$t.getPointAt(wn,ln.position),ln.quaternion.copy(rt.quaternion).invert()});let tn=Pn((Gt-.72)*6,0,1);at.scale.setScalar(.01+tn*(.8+Math.sin(V*7)*.12)),L.forEach(($t,fn)=>{let ln=N.copy($t.position).normalize().applyAxisAngle(_e,rt.rotation.y).z,nn=fn===L.length-1;$t.scale.set(K(1.5,1.8),K(.464,.557),1),$t.material.opacity=Pn((ln-.55)*5,0,1)*(1-He)*(nn?tn:Pn(ke*2-1,0,1))})}if(b.visible=fe.mapa>.001&&fe.mapa<2,b.visible){let ke=fe.mapa,He=Math.min(1,fe.zoom),Gt=Math.max(0,fe.zoom-1),tn=Wt.position;de.value=fe.ruta,Ne.value=fe.ola,Me.value=sn(1,.5,He)*Pn(ke*1.4,0,1),se.copy(ve).lerp(N.set(tn.x,tn.y+Qe*.5,tn.z),He),ge.position.copy(se).negate(),Y.rotation.y=sn(K(.62,.1),.5,He)+(1-ke)*-.7+(V-32)*.03,b.rotation.x=sn(K(.98,.85),.36,He);let $t=sn(K(.92,Math.min(.7,Ze*.137)),K(5.6,D<.7?3.9:4.7),He)*(1+Gt*4);b.scale.setScalar($t),b.position.set(sn(K(1.75,-.3),0,He),sn(K(-.1,oe(.545)),.3,He)-(1-ke)*3,0),ne.getPointAt(Pn(fe.ruta,0,1),it.position),it.visible=fe.ruta>.001&&fe.ruta<.999,it.scale.setScalar(.95+Math.sin(V*30)*.06),ut.forEach(({s:fn,p:ln,u:nn},wn)=>{let Zn=Pn((fe.ruta-nn+.015)*16,0,1)*Pn(1-He*3,0,1)*ke;ln.visible=Zn>.01,fn.visible=wn>0&&Zn>.01;let Bs=K(1.5,1.9)*(.7+.3*Zn);fn.scale.set(Bs,Bs*.262,1),fn.material.opacity=Zn,fn.position.y=j[wn].y+K(.3,.36),ln.scale.setScalar(.42*Zn)}),fe.ruta<.001&&fe.ola>0&&ut.forEach(({p:fn},ln)=>{let nn=Pn((fe.ola-Math.hypot(j[ln].x-j[0].x,j[ln].z-j[0].z))*3,0,1);fn.visible=nn>.01,fn.scale.setScalar(.5*nn)}),Pt.visible=fe.sede>.001,Pt.scale.set(K(.95,1.25)*fe.sede,K(1.19,1.56)*fe.sede,1),Wt.visible=fe.caja>.001,st.position.y=Qe/2+(1-fe.caja)*2.2,st.rotation.set(0,-.2+(1-fe.caja)*1.6,(1-fe.caja)*.3),mn.visible=fe.aro>.001&&fe.aro<.999,mn.scale.setScalar(.2+fe.aro*2.2),mn.material.opacity=1-fe.aro}Wn.visible=fe.flare>.004;let mt=(fe.flareX-.5)*K(8.6,4);Wn.position.set(mt,K(.75,-.7)+.1,1),Wn.scale.setScalar(.5+fe.flare*.7),[si,ts,bi].forEach(ke=>{ke.material.opacity=fe.flare}),Mt.style.opacity=fe.destello.toFixed(3);let Ut=yg.findIndex(([ke,He])=>V>=ke&&V<He);Ut!==pt&&(pt=Ut,Ut>=0&&(je.textContent=yg[Ut][2]),Ae.classList.toggle("is-on",Ut>=0)),i.render(c,u)}let an=Math.min(window.devicePixelRatio||1,2);function $e(){let V=s.clientWidth,he=s.clientHeight;if(!V||!he)return;D=V/he,w=D<1,a.classList.toggle("is-vertical",w);let Be=Math.max(3.75,(w?4.6:12.4)/2/D);Ze=Be,u.fov=2*Math.atan(Be/14)*180/Math.PI,u.aspect=D,u.updateProjectionMatrix(),i.setPixelRatio(e.dpr||an),i.setSize(V,he,!1),vt(R)}let Tn=0,Dt=0,di=0,on=!1,Ei=!1,dn=0,ki=0,Nt=-1,An=null,gn=new Audio;gn.preload="none";let qt=!1;gn.addEventListener("error",()=>{qt=!0}),gn.src=e.voz||t+"cine/voz.mp3";let _n=lo+.6;function Hi(V){if(!("speechSynthesis"in window))return;let he=Zf.findLastIndex(([lt])=>V>=lt);if(he<=Nt)return;Nt=he;let Be=new SpeechSynthesisUtterance(Zf[he][1]);Be.lang="es-PE",Be.rate=1.2,Be.pitch=1.05;let Ue=speechSynthesis.getVoices().filter(lt=>/^es/i.test(lt.lang));Be.voice=Ue.find(lt=>/paulina|sabina|dalia|camila|monica|mónica|elena|female|google español/i.test(lt.name))||Ue[0]||null,speechSynthesis.speak(Be)}function po(V){if(!on)return;let he=Math.min(.1,(V-Dt)/1e3);if(Dt=V,dn+=he,Ei&&!qt){let Be=gn.currentTime-dn;!gn.ended&&Math.abs(Be)>.12?dn=gn.currentTime:gn.ended||(dn+=Be*.1)}else Ei&&Hi(dn);if(he>.03&&he<.1?++ki>40&&an>1&&(an=Math.max(1,an*.75),ki=0,$e()):ki=Math.max(0,ki-1),vt(Math.min(dn,_n)),dn>=_n){on=!1,An&&An(Ei);return}Tn=requestAnimationFrame(po)}let tp={get tiempo(){return R},duracion:lo,get activo(){return on},get conVoz(){return Ei},set alTerminar(V){An=V},medir:$e,irA:V=>{dn=V,vt(V)},async reproducir({voz:V=!1,desde:he}={}){he!==void 0?dn=he:dn>=_n&&(dn=0);let Be=++di;if(Ei=V,Nt=Zf.findLastIndex(([Ue])=>dn>Ue+.5),V&&!qt){gn.currentTime=dn;try{await gn.play()}catch(Ue){Ue.name!=="AbortError"&&(qt=!0)}}else gn.pause();Be===di&&(cancelAnimationFrame(Tn),on=!0,Dt=performance.now(),Tn=requestAnimationFrame(po))},pausar(){di++,on=!1,cancelAnimationFrame(Tn),gn.pause(),"speechSynthesis"in window&&speechSynthesis.cancel()},destruir(){tp.pausar(),np.disconnect(),i.dispose(),i.forceContextLoss(),r.remove(),a.remove()}},np=new ResizeObserver($e);return np.observe(s),$e(),await i.compileAsync(c,u).catch(()=>{}),tp}function Ag(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Kt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<s.length;++u){let d=s[u],h=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==s[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0,d=[];for(let h=0;h<s.length;++h){let f=s[h].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+u);u+=s[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=Tg(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let x=0;x<a[u].length;++x)f.push(a[u][x][h]);let m=Tg(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function Tg(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?ci:u.gpuType;if(i===-1&&(i=d),i!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Gn(a,t,n),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let h=0,f=u.count;h<f;h++)for(let m=0;m<t;m++){let x=u.getComponent(h,m);o.setComponent(h+d,m,x)}}else a.set(u.array,l);l+=u.count*t}return i!==void 0&&(o.gpuType=i),o}var ZS=new Float64Array(1),TT=new Int32Array(ZS.buffer);var ea="#D4AF37",kn="#F1D27A",es="#FAF6EC",jf="#0A0A0A",{clamp:mh}=hs,En=[{n:"Fresa Pitahaya",id:"fresa",c:"#F08A92",p:["#F2707E","#F08A92","#FFB3B8"]},{n:"Mango Maracuy\xE1",id:"mango",c:"#F6B24A",p:["#F6A04A","#F6B24A","#FFD27A"]},{n:"Lychee",id:"lychee",c:"#6FC4EE",p:["#6FC4EE","#A6DDF7","#4FA9DB"]},{n:"Durazno",id:"durazno",c:"#B5DC63",p:["#B5DC63","#D3EB92","#F3B77A"]}],ji=(s,e=0,t=0,n=0,i=0,r=0,a=0)=>(r&&s.rotateX(r),a&&s.rotateZ(a),i&&s.rotateY(i),s.translate(e,t,n)),ft=(s,e,t,n,i,r,a=.03)=>ji(new Ja(s,e,t,2,Math.min(a,s/2.1,e/2.1,t/2.1)),n,i,r),Os=(s,e,t=!1)=>new Ts(new bs(s.map(n=>new B(...n)),t,"catmullrom",.05),s.length*10,e,7,t),ph=(s,e=24)=>new Ko(s.map(t=>new be(...t)),e);function Si(s){let e=new Ot,t=new Map;return s.forEach(([n,i])=>{let r=i.index?i.toNonIndexed():i;Object.keys(r.attributes).forEach(a=>{a!=="position"&&a!=="normal"&&r.deleteAttribute(a)}),t.has(n)||t.set(n,[]),t.get(n).push(r)}),t.forEach((n,i)=>e.add(new Ge(Ag(n),i))),e}var Ll={carrito:s=>[[s.oro,Os([[-.46,.68,0],[-.32,.68,0],[-.2,.22,0],[.3,.22,0]],.03)],...[-.15,.15].flatMap(e=>[[s.oro,Os([[-.29,.56,e],[.42,.56,e],[.3,.28,e],[-.21,.28,e],[-.29,.56,e]],.022)],[s.oro,Os([[-.25,.42,e],[.36,.42,e]],.016)]]),...[-.08,.08,.24].flatMap(e=>[-.15,.15].map(t=>[s.oro,Os([[e,.28,t],[e,.56,t]],.013)])),[s.crema,ft(.2,.24,.2,-.06,.47,0)],[s.oro,ft(.2,.32,.2,.18,.5,0)],...[-.14,.24].flatMap(e=>[-.13,.13].map(t=>[s.crema,ji(new ka(.055,.026,8,16),e,.08,t)]))],copa:s=>[[s.oro,ph([[0,0],[.2,0],[.2,.03],[.035,.06],[.03,.34],[.06,.38],[.27,.74],[.25,.74],[.05,.41],[0,.4]])],[s.jugo,ph([[0,.43],[.05,.43],[.2,.67],[0,.67]])],[s.crema,Os([[.02,.5,0],[.24,.95,0]],.016)],[s.jugo,ji(new pi(.07,14,10),-.08,.72,.05)],[s.oro,ji(new pi(.06,14,10),.06,.72,.08)]],bolsa:s=>[[s.crema,ft(.56,.5,.26,0,.25,0,.04)],[s.oro,ft(.58,.07,.28,0,.47,0,.02)],...[-.09,.09].map(e=>[s.oro,Os([[-.15,.46,e],[-.14,.64,e],[0,.73,e],[.14,.64,e],[.15,.46,e]],.022)]),[s.oro,ji(new oi(.1,.1,.02,24),0,.22,.135,0,Math.PI/2)]],taza:s=>[[s.oro,ph([[0,0],[.32,.02],[.36,.06],[0,.05]])],[s.crema,ph([[0,.06],[.15,.06],[.24,.16],[.28,.42],[.25,.42],[.2,.2],[0,.16]])],[s.oro,ji(new ka(.1,.03,8,18),.32,.26,0)],[s.cafe,ji(new oi(.25,.25,.01,24),0,.37,0)],...[-.08,.08].map(e=>[s.oro,Os([[e,.5,0],[e+.05,.59,0],[e-.05,.69,0],[e,.79,0]],.016)])],cajas:s=>[[s.oro,ft(.34,.3,.32,-.2,.15,0)],[s.oro,ft(.34,.3,.32,.19,.15,.02)],[s.oro,ft(.34,.3,.32,0,.455,0)],...[-.2,.19,0].map((e,t)=>[s.cinta,ft(.07,.305,.325,e,t<2?.15:.455,t===1?.02:0,.005)])],mas:s=>[[s.oro,ft(.62,.17,.17,0,.4,0,.05)],[s.oro,ft(.17,.62,.17,0,.4,0,.05)]]};function $S(s,e,t,n){let i=null,r=null,a=null,o,l,c,u=null,d=null,h=null,f=async x=>{let p=await fetch(`${s}cine/${x}.mp3?v=${e}`);if(!p.ok)throw new Error(x);let _=await p.arrayBuffer();return new Promise((M,E)=>i.decodeAudioData(_,M,E))},m=()=>{if(d){try{d.stop()}catch{}d=null}};return{get reloj(){return i&&i.state==="running"?i.currentTime:null},preparar(){i||(i=new(window.AudioContext||window.webkitAudioContext),navigator.audioSession&&(navigator.audioSession.type="playback"),o=i.createGain(),l=i.createGain(),c=i.createGain(),o.gain.value=.32,c.gain.value=.5,[o,l,c].forEach(p=>p.connect(i.destination)));let x=i.resume();return h||(h=Promise.all([f(t),f("red-musica")]).then(([p,_])=>{r=p,a=_}).catch(()=>{h=null})),Promise.all([x,h])},musica(x){!i||!a||(u&&(u.stop(i.currentTime+.3),u=null),x&&(u=i.createBufferSource(),u.buffer=a,u.loop=!0,u.loopStart=1,u.loopEnd=17,u.connect(o),u.start(0,1),o.gain.setTargetAtTime(.32,i.currentTime,.2)))},hablar(x,p=0){if(!r)return;m();let[_,M]=n[x];if(p>=M)return;d=i.createBufferSource(),d.buffer=r,d.connect(l),d.start(0,_+p,M-p+.12);let E=i.currentTime;o.gain.cancelScheduledValues(E),o.gain.setTargetAtTime(.16,E,.08),o.gain.setTargetAtTime(.32,E+M-p,.25)},callar:m,bajar(){i&&o.gain.setTargetAtTime(0,i.currentTime,.35)},nota(x,p=x,_=.14,M=.3){if(!i||i.state!=="running")return;let E=i.createOscillator(),y=i.createGain(),T=i.currentTime;E.frequency.setValueAtTime(x,T),E.frequency.exponentialRampToValueAtTime(p,T+_),y.gain.setValueAtTime(M,T),y.gain.exponentialRampToValueAtTime(.001,T+_),E.connect(y).connect(c),E.start(),E.stop(T+_+.02)},pausar(){i&&i.suspend()},seguir(){return i?i.resume():null}}}var Lt=(s,e,t="")=>`<span class="cine-m"><span class="cine-l ${t}" data-l="${s}">${e}</span></span>`,In=(...s)=>`<div class="cine-rot red-rot">${s.join("")}</div>`,gh=()=>Promise.all(["500","700","800"].map(s=>document.fonts.load(`${s} 40px "Plus Jakarta Sans"`))).catch(()=>{});function _h(s,e,{textos:t,clase:n="",S:i}){let r=new Ya({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.captura});r.setClearColor(jf),r.toneMapping=zr,r.toneMappingExposure=1.1;let a=r.domElement;a.className="cine-lienzo",a.setAttribute("aria-hidden","true");let o=document.createElement("div");o.className=`cine-capa red-capa notranslate ${n}`,o.setAttribute("aria-hidden","true"),o.innerHTML=t+'<div class="cine-destello"></div><p class="cine-sub"><span></span></p>',s.append(a,o);let l=re=>o.querySelector(re),c=new ar;c.environment=Qf(r);let u=new Xn(30,1,.1,80),d=new Fr("#ffe9b8",1.7);d.position.set(-4,6,8),c.add(d);let h=(re,X,ce,ae)=>new qi({color:re,metalness:X,roughness:ce,...ae}),f={oro:h("#E0B63C",1,.25),oscuro:h("#1c160d",.75,.38),crema:h("#F3EAD2",.05,.5),cinta:h("#14110a",.3,.45),vidrio:h("#0c0b09",.9,.08),jugo:h("#F2707E",.1,.15,{emissive:"#7a1f2c",emissiveIntensity:.7}),cafe:h("#4a2a12",.1,.3),goma:h("#2b2720",.3,.55)},m=(re,X)=>new yn({map:re,transparent:!0,toneMapped:!1,...X}),x=re=>({transparent:!0,blending:Yi,depthWrite:!1,toneMapped:!1,...re}),p=ti(128,128,re=>{let X=re.createRadialGradient(64,64,0,64,64,64);X.addColorStop(0,"rgba(255,240,200,1)"),X.addColorStop(.18,"rgba(255,205,105,.6)"),X.addColorStop(.5,"rgba(212,160,50,.14)"),X.addColorStop(1,"rgba(212,160,50,0)"),re.fillStyle=X,re.fillRect(0,0,128,128)}),_=(re="#fff")=>new Xi(new Wi(x({map:p,color:re}))),M=re=>{let X=new Fn(re);return X.colorSpace=un,X.anisotropy=8,X.needsUpdate=!0,X},E=()=>{let re=new Ot;return c.add(re),re.visible=!1,re},y=new Ge(new Qt(40,26),new yn({map:ti(256,256,re=>{let X=re.createRadialGradient(128,128,0,128,128,128);X.addColorStop(0,"rgba(150,108,30,.55)"),X.addColorStop(.45,"rgba(90,64,18,.2)"),X.addColorStop(1,"rgba(10,10,10,0)"),re.fillStyle=X,re.fillRect(0,0,256,256)}),transparent:!0,depthWrite:!1,toneMapped:!1}));y.position.set(0,-1,-11),y.renderOrder=-5,c.add(y);let T=200,A=new Kt,g=Array.from({length:T*3},(re,X)=>Math.abs(Math.sin(X*91.7+3)*43758.5)%1);A.setAttribute("position",new Gn(new Float32Array(T*3),3));let S=new Ir(A,new cr(x({map:p,size:.13,opacity:.45})));S.frustumCulled=!1,c.add(S);let I=(re,X,ce)=>{let ae=document.createElement("div");return ae.className="red-opciones",ae.hidden=!0,ae.setAttribute("role","group"),ae.setAttribute("aria-label",re),X.forEach((we,xe)=>{let Fe=document.createElement("button");Fe.type="button",Fe.className="red-opcion",Fe.setAttribute("aria-label",we),Fe.addEventListener("click",()=>ce(xe)),ae.append(Fe)}),s.append(ae),ae},C={P:!0,asp:1,U:3.75,X:3,t:0,vivo:0,W:1,H:1,mx:0,my:0},z=new B,H=re=>C.U*(1-2*re),U=(re,X)=>C.P?X:re,F=re=>1-Math.pow(1-mh(re,0,1),3),W=(re,X,ce,ae)=>{z.copy(X).project(u);let we=(z.x*.5+.5)*C.W,xe=(.5-z.y*.5)*C.H,Fe=C.H/2/C.U;re.style.transform=`translate(${(we-ce*Fe/2).toFixed(1)}px,${(xe-ae*Fe/2).toFixed(1)}px)`,re.style.width=(ce*Fe).toFixed(1)+"px",re.style.height=(ae*Fe).toFixed(1)+"px"},q=Il.timeline({paused:!0}),G=(re,X,ce,ae="power3.out")=>q.to(i,{...re,duration:ce,ease:ae},X),te={renderer:r,canvas:a,capa:o,$:l,escena:c,camara:u,M:f,met:h,plano:m,suma:x,brillo:_,texDe:M,grupoEn:E,grupo:I,V:C,en:H,L:U,alza:F,poner:W,tl:q,a:G,texto:(re,X,ce)=>{let ae=l(`[data-l="${re}"]`);q.fromTo(ae,{yPercent:125},{yPercent:0,duration:.6,ease:"expo.out",immediateRender:!0},X),ce&&q.to(ae,{yPercent:-125,duration:.32,ease:"power3.in"},ce)},flash:(re,X=.8)=>{G({destello:X},re-.16,.16,"power2.in"),G({destello:0},re,.5)},S:i,sonido:null},pe=90,ye=new or(new pi(1,22,16),h("#fff",.15,.12),pe),J=Array.from({length:pe},()=>({v:9,d:1,p:new B,q:new B,r:0})),$=new Un,Se=new St,ze=0;ye.frustumCulled=!1;for(let re=0;re<pe;re++)ye.setColorAt(re,Se.set("#fff"));c.add(ye);function Xe(re,X,ce,ae,we=16,xe=1){for(let Fe=0;Fe<we;Fe++){let We=ze++%pe,Ke=J[We],ot=Fe/we*Math.PI*2+Math.random()*.5,rt=(1.6+Math.random()*2.2)*xe;Ke.v=0,Ke.d=.8+Math.random()*.6,Ke.p.set(re,X,ce),Ke.q.set(Math.cos(ot)*rt,Math.sin(ot)*rt+1.6*xe,.4+Math.random()*1.4),Ke.r=(.09+Math.random()*.1)*Math.sqrt(xe),ye.setColorAt(We,Se.set(ae[Fe%ae.length]))}ye.instanceColor.needsUpdate=!0;for(let Fe=0;Fe<4;Fe++)setTimeout(()=>te.sonido.nota(480+Math.random()*380,1100+Math.random()*500,.1,.16),Fe*45)}te.explotar=Xe,te.vivas=J;let Pe="";te.encima=()=>Pe;let Je=l(".cine-sub"),It=l(".cine-sub span"),et=l(".cine-destello"),me="";return te.pintar=(re,X,ce)=>{let{vivo:ae,mx:we,my:xe}=C;C.t=re,q.time(Math.min(re,q.duration()),!0),u.position.set(we*.9+Math.sin(ae*.5)*.14,xe*.5+Math.sin(ae*.4)*.1,14),u.lookAt(0,0,0),u.updateMatrixWorld(),y.material.opacity=i.fondo*.85;let Fe=A.attributes.position;for(let Ke=0;Ke<T;Ke++)Fe.setXYZ(Ke,(g[Ke*3]-.5)*20+Math.sin(ae*.3+Ke)*.3,((g[Ke*3+1]+ae*(.012+g[Ke*3+2]*.03))%1-.5)*11,-6+g[Ke*3+2]*13);Fe.needsUpdate=!0,X(re),J.forEach((Ke,ot)=>{let rt=mh(Ke.v/Ke.d,0,1);$.position.copy(Ke.p),$.scale.setScalar(rt>=1?0:Ke.r*Math.min(1,rt*9)*(rt>.86?1+(rt-.86)*6:1)),$.updateMatrix(),ye.setMatrixAt(ot,$.matrix)}),ye.instanceMatrix.needsUpdate=!0,et.style.opacity=i.destello.toFixed(3);let We=ce(re)||"";We!==me&&(me=We,We&&(It.textContent=We),Je.classList.toggle("is-on",!!We)),r.render(c,u)},te.sobre=(re,X)=>[...re.children].forEach((ce,ae)=>{["pointerenter","focus"].forEach(we=>ce.addEventListener(we,()=>{Pe=X+ae})),["pointerleave","blur"].forEach(we=>ce.addEventListener(we,()=>{Pe=""}))}),te}function xh({M:s,plano:e,brillo:t,grupoEn:n},i){let r=n(),a=new Ot;r.add(a),a.add(Si([[s.oro,ft(2.7,1.55,1.2,-.55,1.3,0,.07)],[s.oscuro,ft(3.95,.16,1.05,.05,.47,0,.03)],[s.oro,ft(1.02,1.12,1.14,1.42,1.06,0,.16)],[s.vidrio,ft(.5,.46,1.18,1.62,1.3,0,.06)],[s.vidrio,ft(.06,.46,.92,1.92,1.3,0,.02)],[s.oscuro,ft(.14,.22,1.16,1.95,.5,0,.04)],[s.crema,ft(.07,.13,.2,1.95,.78,.4,.03)]]));let o=[-1.35,1.35].flatMap(E=>[.5,-.5].map(y=>{let T=Si([[s.goma,ji(new oi(.38,.38,.24,28),0,0,0,0,Math.PI/2)],[s.oro,ji(new oi(.2,.2,.26,6),0,0,0,0,Math.PI/2)]]);return T.position.set(E,.38,y),a.add(T),T})),l=document.createElement("canvas");l.width=1024,l.height=560;let c=l.getContext("2d"),u=new Ci(l);u.colorSpace=un,u.anisotropy=8;let d=new Ge(Fs(2.52,1.38,.06),e(u));d.position.set(-.55,1.3,.607),a.add(d);let h=-1;function f(E){if(E===h)return;h=E;let y=c.createLinearGradient(0,0,1024,560);y.addColorStop(0,"#1b150a"),y.addColorStop(1,"#0b0905"),c.fillStyle=y,c.fillRect(0,0,1024,560);let T=c.createRadialGradient(800,290,20,800,290,330);T.addColorStop(0,En[E].c),T.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=T,c.fillRect(420,0,604,560),zi(c,300,205,.52,kn),dt(c,800,92,ni(c,600,500),"center"),c.fillText("FYP CORP",300,430),i[E]&&(c.save(),c.translate(800,285),c.rotate(.13),Qi(c,i[E],-110,-262,220,524),c.restore()),u.needsUpdate=!0}let m=t();m.scale.set(2.6,1.5,1),m.position.set(2.2,.78,.4),a.add(m);let x=new Ge(new Qt(40,3.4).rotateX(-Math.PI/2),new yn({color:"#0d0b07",toneMapped:!1}));r.add(x);let p=Array.from({length:14},()=>{let E=new Ge(new Qt(1.1,.09).rotateX(-Math.PI/2),new yn({color:kn,toneMapped:!1}));return E.position.set(0,.01,1.25),r.add(E),E});[-1.68,1.68].forEach(E=>r.add(new Ge(new Pi(40,.04,.05).translate(0,.01,E),s.oro)));let _=[[-4.5,2.6,"#1d170c",.5,5],[-7,4.2,"#120f08",.22,11]].map(([E,y,T,A,g])=>{let S=new Ot,I=Array.from({length:11},(C,z)=>[z*2,z===10?0:(z%2?y:y*.35)*(.7+.3*Math.abs(Math.sin(z*g)))]);return I[10][1]=I[0][1],[-20,0,20].forEach(C=>{let z=new Es;z.moveTo(C,-1),I.forEach(([U,F])=>z.lineTo(C+U,F)),z.lineTo(C+20,-1),S.add(new Ge(new Ur(z),new yn({color:T,toneMapped:!1})));let H=new Kt().setFromPoints(I.map(([U,F])=>new B(C+U,F,.01)));S.add(new ko(H,new Na({color:ea,transparent:!0,opacity:.75,toneMapped:!1})))}),S.position.z=E,r.add(S),{g:S,vel:A}});return{viaje:r,camion:a,rotularCamion:f,avanzarViaje:(E,y,T,A,g,S)=>{a.position.set(hs.lerp(-11,g,T)+A*10,Math.abs(Math.sin(y*3))*.02*S,0),a.rotation.z=Math.sin(E*9)*.004+(1-T)*.03,o.forEach(I=>{I.rotation.z=-(y+T*11+A*10)/.38}),p.forEach((I,C)=>{I.position.x=((C*2.4-y)%33.6+33.6)%33.6-16.8}),_.forEach(({g:I,vel:C})=>{I.position.x=-10-y*C%20})}}}function vh(s,e,t,{duracion:n,voz:i,frases:r,guion:a,preguntas:o,eleccion:l,vestir:c,dibujar:u,subtitulo:d}){let{V:h,canvas:f,capa:m,camara:x,renderer:p,escena:_,vivas:M,explotar:E}=t,y=t.sonido=$S(e.base||"assets/",e.v||"",i,r),T={},A=Object.values(o).map(me=>me.g),g=0,S=0,I=Math.min(window.devicePixelRatio||1,2),C=0,z=0,H=!1,U=!1,F=0,W=0,q=-1,G=null,Q=0,Z=0,te=0,pe=null,ye=me=>{t.pintar(me,u,d),e.alAvanzar&&e.alAvanzar(me)},J=()=>A.forEach(me=>{me.hidden=!0});function $(me,re,X){let ce=o[me];if(T[me]||h.t<ce.abre-.01||h.t>ce.t+.01)return;T[me]=!0,l[me]=re,S=0,ce.g.hidden=!0,X&&(y.nota(660,990,.16,.35),U&&y.callar());let{x:ae,y:we,colores:xe}=ce.brota(re);E(ae,we,1.6,xe,18),c(me,X),F=Math.max(F,ce.t+.02),e.alElegir&&e.alElegir(me,re,X),H||ye(F)}s.addEventListener("pointermove",me=>{let re=s.getBoundingClientRect();(me.pointerType==="mouse"||pe)&&(Z=mh((me.clientX-re.left)/re.width*2-1,-1,1),te=mh(1-(me.clientY-re.top)/re.height*2,-1,1))}),s.addEventListener("pointerleave",()=>{Z=te=0}),s.addEventListener("pointerdown",me=>{pe=[me.clientX,me.clientY]}),s.addEventListener("pointercancel",()=>{pe=null,Z=te=0});let Se=0;s.addEventListener("pointerup",me=>{if(pe&&Math.hypot(me.clientX-pe[0],me.clientY-pe[1])<9&&H&&!me.target.closest("button, a")){let re=s.getBoundingClientRect();E(((me.clientX-re.left)/re.width*2-1)*h.X*.86,(1-(me.clientY-re.top)/re.height*2)*h.U*.86,2,En[Se++%4].p,9,.6)}pe=null,me.pointerType!=="mouse"&&(Z=te=0)});function ze(){if(h.W=s.clientWidth,h.H=s.clientHeight,!h.W||!h.H)return;let me=h.asp=h.W/h.H;h.P=me<1.05,m.classList.toggle("is-vertical",h.P),h.U=Math.max(3.75,(h.P?4.6:12.4)/2/me),h.X=h.U*me,x.fov=2*Math.atan(h.U/14)*180/Math.PI,x.aspect=me,x.updateProjectionMatrix(),p.setPixelRatio(e.dpr||I),p.setSize(h.W,h.H,!1),ye(h.t)}let Xe=()=>{for(let me in o)T[me]=!1;S=0,M.forEach(me=>{me.v=9}),J()};function Pe(me){h.vivo+=me,h.mx+=(Z-h.mx)*(1-Math.exp(-me*5)),h.my+=(te-h.my)*(1-Math.exp(-me*5));for(let X of M)X.v<X.d&&(X.v+=me,X.q.y-=5.5*me,X.p.addScaledVector(X.q,me));let re=F+me;for(let X in o){let ce=o[X];T[X]||(ce.g.hidden=re<ce.abre||re>ce.t+.5,F<=ce.t&&re>=ce.t&&(re=ce.t,S+=me,S>(U?12:4.5)&&(F=ce.t,$(X,ce.auto(g++)),re=F)))}if(F=re,U){let X=a.findLastIndex(([ce])=>F>=ce);if(X>q){q=X;let[ce,ae]=a[X],we=F-ce;y.hablar(typeof ae=="function"?ae():ae,we>.4?we:0)}}}function Je(me){if(!H)return;let re=me-z,X=Math.min(U?.25:.1,re/1e3);if(z=me,re>30&&re<100?++W>40&&I>1&&(I=Math.max(1,I*.75),W=0,ze()):W=Math.max(0,W-1),Pe(X),ye(F),F>=n){H=!1,U&&y.bajar(),G&&G(U);return}C=requestAnimationFrame(Je)}let It={get tiempo(){return h.t},duracion:n,get activo(){return H},get conVoz(){return U},set alTerminar(me){G=me},medir:ze,eleccion:l,responder:$,irA(me){y.callar(),F=me,S=0;for(let re in o)me<=o[re].t&&(T[re]=!1);J(),q=a.findLastIndex(([re])=>me>re+.5),ye(me)},avanzar(me,re=Math.ceil(me*60)){for(let X=0;X<re;X++)Pe(me/re);ye(F)},async reproducir({voz:me=!1,desde:re}={}){let X=++Q;(re!==void 0||F>=n)&&(F=re||0,Xe()),c();let ce=me!==U;if(U=me,me){if(await Promise.race([y.preparar().catch(()=>{}),new Promise(ae=>setTimeout(ae,8e3))]),X!==Q)return;(ce||re!==void 0)&&(y.callar(),y.musica(!0),q=a.findLastIndex(([ae])=>F>ae+.5))}else y.callar(),y.musica(!1);cancelAnimationFrame(C),H=!0,z=performance.now(),C=requestAnimationFrame(Je)},pausar(){Q++,H=!1,cancelAnimationFrame(C),U&&y.pausar()},destruir(){It.pausar(),et.disconnect(),p.dispose(),p.forceContextLoss(),[f,m,...A].forEach(me=>me.remove())}},et=new ResizeObserver(ze);return et.observe(s),c(),ze(),p.compileAsync(_,x).catch(()=>{}).then(()=>It)}var{lerp:Vn,clamp:uo,smoothstep:JS}=hs,wg=37,KS=[[.1,4.26],[4.66,4.35],[9.31,2.05],[11.66,3.76],[15.71,3.52],[19.54,3.22],[23.06,3.83],[27.18,3.07],[30.55,3.01],[33.86,1.68],[35.84,3.98],[40.12,3.31],[43.73,3.01],[47.03,2.65]],QS=3,jS=[[.8,0],[5.5,1],[10.2,2],[13.2,null],[17.8,9],[20.9,10],[25.4,11],[29.2,12],[33.1,13]],eb=[[.8,2.05,"\xBFTienes un negocio?"],[2.1,5.1,"S\xFAmate a la red de distribuci\xF3n de FYP CORP"],[5.5,8.1,"Traemos marcas internacionales en tendencia"],[8.15,9.9,"100% originales"],[10.2,12.9,"Cu\xE9ntanos, \xBFqu\xE9 negocio tienes?"],[13.2,17.1,null],[17.8,20.3,"Ahora elige tu sabor"],[20.9,22.75,"Tu pedido sale de Huancayo"],[22.8,24.95,"y llega a tu local, en todo el Per\xFA"],[25.4,27.15,"Accedes a precios de distribuidor"],[27.2,28.8,"y material publicitario"],[29.2,30.6,"D\xE9janos tus datos"],[30.65,32.3,"y un asesor te escribe por WhatsApp"],[33.1,35.9,"Registra tu negocio hoy, sin costo"]],yh={negocio:{abre:11.3,t:12.6},sabor:{abre:18.7,t:20.1}};async function Rg(s,e={}){let t=e.base||"assets/",n=e.negocios,[i,r]=await Promise.all([Promise.all(En.map(Ce=>co(`${t}img/lata-${Ce.id}.webp`))),Promise.all(En.map(Ce=>co(`${t}img/caja-${Ce.id}.png`))),gh()]),a=In(Lt("a1","\xBFTienes un negocio?"),Lt("a2","S\xFAmate a nuestra red","cine-oro"))+In(Lt("b1","Marcas internacionales"),Lt("b2","en tendencia","cine-oro"))+In(Lt("c1","\xBFQu\xE9 negocio tienes?","cine-oro"),Lt("c2","T\xF3calo para continuar","cine-fina"))+In(Lt("d1","","cine-oro"),Lt("d2","","cine-fina"))+In(Lt("e1","Elige tu sabor","cine-oro"),Lt("e2","T\xF3calo para continuar","cine-fina"))+In(Lt("f1","Sale de Huancayo"),Lt("f2","y llega a todo el Per\xFA","cine-oro"))+In(Lt("g1","Lo que recibes","cine-oro"))+In(Lt("h1","D\xE9janos tus datos"),Lt("h2","y te escribimos","cine-oro"))+In(Lt("i1","Registra tu negocio","cine-oro"),Lt("i2","Hoy y sin costo","cine-fina")),o={fondo:0,a:0,luz:0,abre:0,aZ:0,b:0,orig:0,bs:0,c:0,cs:0,d:0,cor:0,ds:0,e:0,es:0,f:0,avance:0,fs:0,g:0,rec:[0,0,0],gs:0,h:0,llena:0,toca:0,chat:0,hs:0,i:0,trazo:0,letras:0,destello:0},l=_h(s,e,{textos:a,S:o}),{escena:c,$:u,M:d,met:h,plano:f,brillo:m,texDe:x,grupoEn:p,grupo:_,V:M,en:E,L:y,alza:T,poner:A,a:g,texto:S,flash:I,tl:C,explotar:z}=l,H=i.map(Ce=>Ce&&x(Ce)),U=r.map(Ce=>Ce&&x(Ce)),F=_("\xBFQu\xE9 negocio tienes?",n.map(Ce=>Ce.nombre),Ce=>en.responder("negocio",Ce,!0)),W=_("Elige tu sabor",En.map(Ce=>Ce.n),Ce=>en.responder("sabor",Ce,!0));l.sobre(F,"n"),l.sobre(W,"s");let q=p(),G=4.4,Q=3.1,Z=ti(1024,720,(Ce,it,ut)=>{let Pt=Ce.createLinearGradient(0,0,0,ut);Pt.addColorStop(0,"#FFE7AE"),Pt.addColorStop(.5,"#E9B24E"),Pt.addColorStop(1,"#8A5A17"),Ce.fillStyle=Pt,Ce.fillRect(0,0,it,ut),[.36,.72].forEach((Qe,st)=>{for(let Et=0;Et<9;Et++){let hn=i[(Et+st*2)%4];hn&&Qi(Ce,hn,18+Et*76,ut*Qe-196,66,194)}Ce.fillStyle="#5b3a10",Ce.fillRect(0,ut*Qe,712,13),Ce.fillStyle="rgba(255,240,200,.75)",Ce.fillRect(0,ut*Qe,712,3)});let Wt=Ce.createRadialGradient(350,0,20,350,0,620);Wt.addColorStop(0,"rgba(255,250,225,.75)"),Wt.addColorStop(1,"rgba(255,240,200,0)"),Ce.fillStyle=Wt,Ce.fillRect(0,0,it,ut)}),te=new yn({map:Z,toneMapped:!1});q.add(Si([[d.oscuro,ft(.3,Q,.5,-G/2+.15,Q/2,0,.04)],[d.oscuro,ft(.3,Q,.5,G/2-.15,Q/2,0,.04)],[d.oscuro,ft(.22,1.95,.5,.86,.97,0,.03)],[d.oscuro,ft(G,1.2,.5,0,Q-.6,0,.05)],[d.oscuro,ft(2.85,.56,.56,-.62,.28,.02,.03)],[d.oro,ft(2.95,.07,.66,-.62,.58,.06,.02)],...[-1.45,-.62,.21].map(Ce=>[d.oro,ft(.68,.3,.02,Ce,.27,.305,.008)]),...[-1.45,-.62,.21].map(Ce=>[d.oscuro,ft(.62,.24,.03,Ce,.27,.306,.008)]),[d.oro,ft(G+.16,.09,.66,0,Q+.03,0,.03)],[d.oro,ft(G+.3,.08,.95,0,-.04,.1,.02)],[d.oro,ft(.05,1.3,.05,-2,1.25,.24,.01)],[d.oro,ft(.05,1.3,.05,.74,1.25,.24,.01)],[d.oro,ft(.045,1.9,.05,.99,.95,.24,.01)],[d.oro,ft(.045,1.9,.05,1.86,.95,.24,.01)],[d.oro,ft(.05,.34,.07,1.12,.95,.27,.02)]]));let pe=new Ge(new Qt(4.1,2.05),te);pe.position.set(0,.98,-.2),q.add(pe);let ye=new Ot;ye.add(Si(Array.from({length:15},(Ce,it)=>[it%5===4?d.oro:d.oscuro,ft(3.95,.125,.07,0,-.07-it*.131,0,.03)]))),ye.position.set(0,1.97,.17),q.add(ye);let J=[],$=11,Se=(G+.3)/$;for(let Ce=0;Ce<$;Ce++){let it=-(G+.3)/2+Se*(Ce+.5),ut=Ce%2?d.crema:d.oro;J.push([ut,ji(ft(Se*.985,.045,.95,0,0,0,.015),it,2.02,.66,0,.5)],[ut,ji(new oi(Se*.49,Se*.49,.045,18,1,!1,-Math.PI/2,Math.PI),it,1.79,1.08,0,Math.PI/2)])}q.add(Si(J));let ze=document.createElement("canvas");ze.width=1024,ze.height=190;let Xe=ze.getContext("2d"),Pe=new Ci(ze);Pe.colorSpace=un,Pe.anisotropy=8;let Je=new Ge(Fs(3.7,.686,.12),f(Pe));Je.position.set(0,2.68,.53),q.add(new Ge(Us(3.8,.78,.15,.06,.02).translate(0,2.68,.285),d.oro),Je);let It="";function et(Ce){Ce!==It&&(It=Ce,Xe.fillStyle="#0d0a05",Xe.fillRect(0,0,1024,190),dt(Xe,800,104,ni(Xe,1024,190),"center"),Xe.shadowColor="rgba(255,200,90,.8)",Xe.shadowBlur=22,Xe.fillText(Ce,512,100,940),Xe.shadowBlur=0,Pe.needsUpdate=!0)}let me=new Ot;me.position.set(0,Q+.07,0),q.add(me);let re=m();re.scale.set(8,6,1),re.position.set(0,1.2,-.7),q.add(re);let X=[0,1].map(()=>{let Ce=p();return{g:Ce,l:En.map((it,ut)=>{let Pt=new Ot,Wt=i[ut],Qe=2.6,st=Wt?Qe*Wt.width/Wt.height:1,Et=new Ge(new Qt(st,Qe),f(H[ut],{alphaTest:.02})),hn=m(it.c),rn=new Ge(new oi(.62,.66,.12,48),d.oro);return Et.position.y=Qe/2+.08,Et.renderOrder=3,hn.scale.set(3.2,4.2,1),hn.position.set(0,1.3,-.3),hn.material.opacity=.4,Pt.add(hn,rn,Et),Ce.add(Pt),{o:Pt,lata:Et,luz:hn,base:rn}})}}),ce=Ce=>{let it=document.createElement("canvas").getContext("2d");dt(it,800,64,"#000");let ut=Math.ceil(it.measureText(Ce).width)+170,Pt=136,Wt=ti(ut,Pt,st=>{Xt(st,3,3,ut-6,Pt-6,65),st.fillStyle=ni(st,ut,Pt),st.fill(),st.lineWidth=3,st.strokeStyle="#FCEBB4",st.stroke(),st.fillStyle="#1A1A1A",st.beginPath(),st.arc(72,Pt/2,27,0,7),st.fill(),st.strokeStyle=kn,st.lineWidth=8,st.lineCap=st.lineJoin="round",st.beginPath(),st.moveTo(60,69),st.lineTo(69,78),st.lineTo(85,58),st.stroke(),dt(st,800,64,"#1A1A1A"),st.fillText(Ce,118,Pt/2+3)}),Qe=new Ge(new Qt(ut/Pt,1),f(Wt,{depthTest:!1}));return Qe.userData.w=ut/Pt,Qe.renderOrder=8,c.add(Qe),Qe.visible=!1,Qe},ae=ce("100% originales"),we=["Precios de distribuidor","Material publicitario","Boleta o factura"].map(ce),xe=1.5,Fe=1.9,We=Us(xe+.06,Fe+.06,.17,.06,.02),Ke=Fs(xe,Fe,.15),ot=["#F3C98A","#B5DC63","#F0B48A","#F08A92","#8FD0F2","#E9CF7D"],rt=n.map((Ce,it)=>{let ut=p(),Pt=ti(600,760,st=>{st.fillStyle=es,st.fillRect(0,0,600,760);let Et=st.createRadialGradient(300,260,10,300,300,430);Et.addColorStop(0,"#fff"),Et.addColorStop(.35,ot[it]),Et.addColorStop(1,ot[it]),st.fillStyle=Et,Xt(st,26,26,548,560,44),st.fill(),dt(st,800,82,"#1A1A1A","center"),st.fillText(Ce.nombre,300,672,540)}),Wt=new Ge(Ke,f(Pt));Wt.position.z=.09;let Qe=Si(Ll[Ce.adorno](d));return Qe.scale.setScalar(1.25),Qe.position.set(0,-.28,.42),Qe.rotation.x=.16,ut.add(new Ge(We,d.oro),Wt,Qe),ut.userData={ico:Qe,enc:0},ut}),{viaje:k,rotularCamion:zt,avanzarViaje:bt}=xh(l,i),At=p(),Te=f(U[0],{alphaTest:.02}),Vt=new Ge(new Qt(4.2,4.2*.404),Te),nt=m();Vt.renderOrder=3,nt.scale.set(6.5,4.5,1),nt.position.z=-.4,At.add(nt,Vt);let at=p();at.add(new Ge(Us(2.3,4.7,.36,.2,.05),d.oro),new Ge(Us(2.24,4.64,.33,.02,.03).translate(0,0,.065),d.oscuro));let L=document.createElement("canvas");L.width=640,L.height=1340;let b=L.getContext("2d"),Y=new Ci(L);Y.colorSpace=un,Y.anisotropy=8;let ge=new Ge(Fs(2.14,4.5,.28),f(Y));ge.position.z=.1,at.add(ge);let le="";function Ie(Ce,it,ut){let Pt=n[de.negocio],Wt=Me()||Pt.titulo,Qe=[Ce.toFixed(2),it.toFixed(2),ut.toFixed(2),Wt].join("|");if(Qe===le)return;le=Qe;let st=b.createLinearGradient(0,0,0,1340);if(st.addColorStop(0,"#2a2010"),st.addColorStop(.4,"#141009"),st.addColorStop(1,jf),b.fillStyle=st,b.fillRect(0,0,640,1340),b.fillStyle="#000",Xt(b,230,26,180,46,23),b.fill(),zi(b,92,150,.16,kn),dt(b,800,38,es),b.fillText("FYP CORP",150,152),dt(b,800,50,kn),b.fillText("Registro de negocios",40,270,560),[["Negocio",Wt],["Rubro",Pt.nombre],["WhatsApp","9\u2022\u2022 \u2022\u2022\u2022 \u2022\u2022\u2022"]].forEach(([Et,hn],rn)=>{let Hn=330+rn*165,mn=uo(Ce*3-rn,0,1);dt(b,700,28,"#CDBE93"),b.fillText(Et,44,Hn+14),Xt(b,40,Hn+40,560,92,26),b.fillStyle="rgba(250,246,236,.08)",b.fill(),b.lineWidth=mn>0&&mn<1?5:3,b.strokeStyle=mn>0?ea:"rgba(212,175,55,.4)",b.stroke(),dt(b,700,38,es),b.fillText(hn.slice(0,Math.round(hn.length*mn)),70,Hn+88,500)}),Xt(b,40,860,560,112,56),b.fillStyle=it>.5?"#FFF1C4":ni(b,640,970),b.fill(),dt(b,800,38,"#1A1A1A","center"),b.fillText("REGISTRAR",320,918),ut>0){b.globalAlpha=uo(ut*1.6,0,1);let Et=1030+(1-ut)*70;b.fillStyle=es,Xt(b,40,Et,560,210,36),b.fill(),b.fillStyle="#25A35A",b.beginPath(),b.arc(110,Et+72,36,0,7),b.fill(),b.strokeStyle="#fff",b.lineWidth=8,b.lineCap=b.lineJoin="round",b.beginPath(),b.moveTo(94,Et+73),b.lineTo(106,Et+85),b.lineTo(128,Et+59),b.stroke(),dt(b,800,36,"#1A1A1A"),b.fillText("Asesor de FYP CORP",166,Et+74,410),dt(b,500,34,"#3c3420"),b.fillText("\xA1Hola! Te ayudo a empezar",70,Et+152,500),b.globalAlpha=1}Y.needsUpdate=!0}let Le=p(),j=h("#E8BF48",1,.24,{emissive:"#6b4a0c",emissiveIntensity:.35}),ne=new Ot,Re=fh.map(Ce=>{let it=new Ts(Jf(Ce),Ce.d?300:160,.07,8,!1),ut=new Ge(it,j);return ut.userData.n=it.index.count,ne.add(ut),ut}),Ye=Kf("FYP CORP");Ye.computeBoundingBox();let O=Ye.boundingBox.max.x,ie=new Ge(Ye,j);Le.add(ne,ie);let de={negocio:0,sabor:0},Me=()=>e.nombre?e.nombre():"";function Ne(){let Ce=n[de.negocio];u('[data-l="d1"]').textContent=Me()||Ce.titulo,u('[data-l="d2"]').textContent=Ce.corta,me.clear(),me.add(Si(Ll[Ce.adorno==="mas"?"cajas":Ce.adorno](d))),me.scale.setScalar(1.35),zt(de.sabor),U[de.sabor]&&(Te.map=U[de.sabor])}g({fondo:1},.1,1.4),g({a:1},.1,1.5,"expo.out"),g({luz:1},1.7,.5,"none"),g({abre:1},2.1,1.4,"power3.inOut"),S("a1",.7,5),S("a2",2.4,5.05),g({aZ:1},4.7,.65,"power2.in"),I(5.32,.75),g({b:1},5.25,1.3,"expo.out"),S("b1",5.6,9.75),S("b2",6.9,9.8),g({orig:1},8.1,.6,"back.out(1.6)"),g({bs:1},9.6,.5,"power3.in"),g({c:1},10,1.3,"expo.out"),S("c1",10.15,12.7),S("c2",10.7,12.65),g({cs:1},12.65,.75,"power3.inOut"),I(13.32,.85),g({d:1},13.25,1.1,"expo.out"),g({cor:1},13.75,.75,"bounce.out"),S("d1",13.3,17.3),S("d2",14,17.35),g({ds:1},17.2,.5,"power3.in"),g({e:1},17.5,1.1,"expo.out"),S("e1",17.65,20.5),S("e2",18.2,20.45),g({es:1},20.15,.75,"power3.inOut"),I(20.86,.7),g({f:1},20.88,1.1,"expo.out"),g({avance:1},20.8,4.3,"power1.inOut"),S("f1",20.95,25),S("f2",22.7,25.05),g({fs:1},24.9,.45,"power3.in"),g({g:1},25.15,1,"expo.out"),S("g1",25.3,28.8),[25.7,27.2,28].forEach((Ce,it)=>C.to(o.rec,{[it]:1,duration:.6,ease:"back.out(1.5)"},Ce)),g({gs:1},28.75,.45,"power3.in"),g({h:1},29,1,"expo.out"),S("h1",29.15,32.5),S("h2",30.6,32.55),g({llena:1},29.5,1.3,"none"),g({toca:1},30.95,.1,"none"),g({toca:0},31.15,.2,"none"),g({chat:1},31.2,.5,"back.out(1.4)"),g({hs:1},32.45,.45,"power3.in"),g({i:1},32.8,1.2,"expo.out"),g({trazo:1},32.8,1,"power2.inOut"),g({letras:1},33,.8,"expo.out"),S("i1",33.2),S("i2",34.5),C.to({},{duration:.01},wg);let{P:Ee,U:tt,X:ue}=M,ct=new B,qe=()=>Ee?{x:0,y:E(.555),w:ue*2*.9,h:tt*2*.55}:{x:ue*.47,y:E(.49),w:ue*.94,h:tt*2*.7},Oe=()=>Ee?{x:0,y:E(.58),w:ue*2*.94,h:tt*2*.56}:{x:0,y:E(.58),w:ue*2*.9,h:tt*2*.5};function xt(Ce){({P:Ee,U:tt,X:ue}=M);let{vivo:it,mx:ut}=M,Pt=n[de.negocio],Wt=l.encima(),Qe=qe(),st=Oe(),Et=Ce<5.35,hn=Ce>13.2&&Ce<17.75;if(q.visible=Et||hn,q.visible){let v=Math.min(Qe.w/4.75,Qe.h/(hn?4.35:3.5)),w=Et?o.a:o.d,D=Et?o.aZ:0;q.scale.setScalar(v*(Et?Vn(.8,1,w)+D*1.5:Vn(1.5,1,w)));let R=(hn?4.1:3.2)*q.scale.x;q.position.set(Vn(Qe.x,0,D)-(hn?o.ds*(ue*2+2):0),Qe.y-R/2-D*.6*v,0),q.rotation.set(.05,(Et?Vn(-.75,-.2,w):Vn(.6,.2,w))*(1-D)+ut*.16+Math.sin(it*.6)*.03,0);let N=o.luz<.999&&o.luz>0?Math.sin(o.luz*40)>-.2?1:.25:1,se=Et?o.luz*N:1;te.color.setScalar(.04+se*.96),re.material.opacity=se*.5,Je.material.color.setScalar(.18+se*.82),ye.scale.y=Et?Vn(1,.07,o.abre):.07,et(Et?"TU NEGOCIO":(Me()||Pt.titulo).toUpperCase()),me.visible=hn&&o.cor>.001,me.position.y=Q+.07+(1-o.cor)*1.7,me.rotation.y=Math.sin(it*1.1)*.35}let[rn,Hn]=X;if(rn.g.visible=o.b>.001&&o.bs<.999,Hn.g.visible=o.e>.001&&o.es<.999,rn.g.visible){let v=Math.min(Qe.w/y(5.4,4.9),Qe.h/3.4);rn.g.position.set(Qe.x,Qe.y-1.35*v,0),rn.g.scale.setScalar(v),rn.g.rotation.y=ut*.2,rn.l.forEach((w,D)=>{let R=uo(o.b*1.45-D*.15,0,1),N=D-1.5;w.o.position.set(N*1.18+(1-R)*9-o.bs*12,[.1,.42,.42,.1][D]*R+Math.sin(it*1.4+D)*.05,[0,.7,.7,0][D]),w.o.rotation.set(0,(1-R)*2.6-N*.1,(1-R)*-.5-N*.035),w.base.visible=!1,w.luz.material.opacity=.4*R})}if(ae.visible=o.orig>.01&&o.bs<.999,ae.visible){let v=Math.min(.62,Qe.w/ae.userData.w*.72);ae.scale.setScalar(v*Vn(.5,1,o.orig)),ae.position.set(Qe.x-o.bs*12,Qe.y-Qe.h*y(.4,.37),2),ae.material.opacity=uo(o.orig*1.5,0,1)}if(Hn.g.visible){let v=st.w/4,w=Math.min(v/1.42,st.h/3.5,1.35),D=Math.min(v,1.75*w);Hn.g.position.set(0,st.y-1.45*w,0),Hn.g.scale.setScalar(w),Hn.l.forEach((R,N)=>{let se=T(o.e*1.5-N*.14),ve=de.sabor===N&&Ce>yh.sabor.t,_e=o.es,K=(N-1.5)*D/w;R.enc=Vn(R.enc||0,Wt==="s"+N?1:0,.18),R.base.visible=!0,R.o.position.set(Vn(K,ve?0:K,_e),-(1-se)*5-(ve?0:_e*7)+(ve?Math.sin(_e*Math.PI)*.7:0),ve?_e*5:R.enc*.5),R.lata.position.y=1.38+Math.sin(it*2+N*1.2)*.06*se+R.enc*.16,R.lata.rotation.set(0,ve?_e*Math.PI*2:(1-se)*2,Math.sin(it*1.5+N)*.025),R.luz.material.opacity=se*(.34+R.enc*.35+Math.max(0,Math.sin(it*2.4-N*.9))*.2),W.hidden||(R.o.updateWorldMatrix(!0,!1),A(W.children[N],ct.set(0,1.35,0).applyMatrix4(R.o.matrixWorld),D*.96,3.1*w))})}let mn=Ee?3:6,si=n.length/mn,ts=st.w/mn,bi=st.h/si,Wn=Math.min(ts/(xe+.22),bi/(Fe+.26),1.35),fe=Ee?ts:Math.min(ts,(xe+.3)*Wn),Dn=Math.min(bi,(Fe+.3)*Wn);if(rt.forEach((v,w)=>{let D=T(o.c*1.6-w*.1),R=o.cs,N=Ce>yh.negocio.t&&de.negocio===w,se=v.userData;if(v.visible=o.c>.001&&R<.999,!v.visible)return;se.enc=Vn(se.enc,Wt==="n"+w?1:0,.18);let ve=(w%mn-(mn-1)/2)*fe,_e=st.y+((si-1)/2-Math.floor(w/mn))*Dn,K=Math.max(0,Math.sin(it*2.2-w*.8))*.04;N?(v.position.set(Vn(ve,0,R),Vn(_e,E(.5),R),R*7),v.rotation.set(0,R*Math.PI*2,0),v.scale.setScalar(Wn*(1+R*.6))):(v.position.set(ve+(1-D)*1.5+R*Math.sign(ve||.5)*7,_e-(1-D)*8+Math.sin(it*1.2+w*1.6)*.03,se.enc*.7-R*2),v.rotation.set(Math.sin(it*.9+w)*.04-se.enc*.1,(1-D)*2.2-ve/ue*.16+Math.sin(it*.8+w*2)*.06,R*Math.sign(ve||1)*-.6),v.scale.setScalar(Wn*(1+K+se.enc*.07))),se.ico.rotation.y=Math.sin(it*1.1+w)*.4+se.enc*.5,se.ico.position.z=.42+se.enc*.2,F.hidden||A(F.children[w],ct.set(v.position.x,_e,0),xe*Wn,Fe*Wn)}),k.visible=o.f>.001&&o.fs<.999,k.visible){let v=y(1.35,Math.min(1.15,ue*2/4.9)),w=o.avance*26,D=1-JS(o.avance,.8,1);k.scale.setScalar(v),k.position.set(0,E(y(.8,.72)),0),k.rotation.set(.13,y(-.24,-.3)+ut*.12,0),bt(it,w,o.f,o.fs,y(2,0),D)}At.visible=o.g>.001&&o.gs<.999;let P=y(-ue*.45,0),ee=E(Ee?.42:.5);if(At.visible){let v=Math.min(y(ue*.95,ue*1.75)/4.2,1.25);At.scale.setScalar(v*Vn(.6,1,o.g)),At.position.set(P-(1-o.g)*6-o.gs*12,ee+Math.sin(it*1.3)*.06,0),At.rotation.set(0,(1-o.g)*-1.2+.12+ut*.25,-.03),nt.material.color.set(En[de.sabor].c),nt.material.opacity=.55}if(we.forEach((v,w)=>{let D=o.rec[w];if(v.visible=D>.001&&o.gs<.999,!v.visible)return;let R=Math.min(y(.78,.62),y(ue*.92,ue*1.62)/we[0].userData.w),N=y(E(.4+w*.155),E(.61+w*.105));v.scale.setScalar(R*Vn(.4,1,D)),v.position.set(y(ue*.46,0)+[-.12,.12,-.05][w]+o.gs*10,N+Math.sin(it*1.5+w*1.4)*.04-(1-D)*1.2,1.2),v.rotation.y=y(-.14,0),v.material.opacity=uo(D*1.5,0,1)}),at.visible=o.h>.001&&o.hs<.999,at.visible&&(at.scale.setScalar(Math.min(Qe.h/4.8,1.3)*y(1.08,1.2)),at.position.set(Qe.x,Vn(-9,Qe.y,o.h)+Math.sin(it*1.3)*.05+o.hs*11,0),at.rotation.set(Vn(-.7,-.03,o.h),Vn(-1.1,y(-.24,.1),o.h)+ut*.25+Math.sin(it*.7)*.04,0),Ie(o.llena,o.toca,o.chat)),Le.visible=o.i>.001,Le.visible){let v=y(.52,.62),w=y(1.25,.95),D=Math.min(1,ue*2*.86/(O*w));if(Le.scale.setScalar(D*Vn(1.5,1,o.i)),Le.position.set(0,E(y(.36,.4)),0),Le.rotation.set((1-o.i)*-.25,(1-o.i)*-.9+ut*.3+Math.sin(it*.7)*.06,0),ne.scale.setScalar(v),ie.scale.setScalar(w),Ee)ne.position.set(0,.95,0),ie.position.set(-O*w/2,-1.2-(1-o.letras)*1.6,0);else{let R=4.5*v+.5+O*w;ne.position.set(-R/2+2.25*v,0,0),ie.position.set(-R/2+4.5*v+.5,-(1-o.letras)*1.6,0)}Re.forEach((R,N)=>R.geometry.setDrawRange(0,Math.floor(R.userData.n*uo(o.trazo*1.5-N*.1,0,1)/48)*48))}}let Ht=Ce=>Ce.getWorldPosition(new B),en=await vh(s,e,l,{duracion:wg,voz:"red-voz",frases:KS,guion:jS.map(([Ce,it])=>[Ce,it===null?()=>QS+de.negocio:it]),eleccion:de,vestir:Ne,dibujar:xt,subtitulo:Ce=>{let it=eb.find(([ut,Pt])=>Ce>=ut&&Ce<Pt);return it&&(it[2]||n[de.negocio].frase)},preguntas:{negocio:{...yh.negocio,g:F,auto:Ce=>(Ce>>1)%n.length,brota:Ce=>({x:Ht(rt[Ce]).x,y:Ht(rt[Ce]).y,colores:[ea,kn,ot[Ce]]})},sabor:{...yh.sabor,g:W,auto:Ce=>(Ce>>1)%4,brota:Ce=>{let{x:it,y:ut}=Ht(X[1].l[Ce].o);return{x:it,y:ut+1,colores:En[Ce].p}}}}});return en}var{lerp:ii,clamp:ho,smoothstep:Cg}=hs,Pg=50,Lg=[6.05,17.75,37.55],Ig=[[.1,2.37],[2.77,2.88],[5.95,.85],[7.1,1.49],[8.89,.59],[9.79,4.03],[14.12,1.65],[16.06,3.18],[19.55,1.13],[20.97,2.18],[23.45,.9],[24.65,2.61],[27.56,.64],[28.5,1.46],[30.25,.76],[31.31,3.35],[34.96,1.28],[36.54,2.36],[39.2,1.22],[40.72,2.35],[43.37,.64],[44.32,2.36],[46.98,1.12],[48.4,2.79]],tb=[[[0,"Hola, quiero hacer un pedido"],[.68,"\xBFC\xF3mo hago?"]],[[0,"\xA1Es muy f\xE1cil! Son solo 3 pasos"]],[[0,"\xBFCu\xE1l es el primero?"]],[[0,"Elige tu sabor favorito"]],[[0,"\xA1Este!"]],[[0,"\xBFCu\xE1ntas quieres?"],[.3,"Por unidad, por caja o en pack distribuidor"]],[[0,"Listo, ya est\xE1 en mi carrito"]],[[0,"Ahora escr\xEDbenos por WhatsApp"],[.52,"y dinos a d\xF3nde lo enviamos"]],[[0,"\xBFY si estoy cerca?"]],[[0,"La entrega es local, hasta tu puerta"]],[[0,"\xBFY a provincias?"]],[[0,"Te lo enviamos por agencia"],[.55,"con tu clave de recojo"]],[[0,"\xBFC\xF3mo pago?"]],[[0,"Elige c\xF3mo quieres pagar"]],[[0,"\xA1Perfecto!"]],[[0,"Pagas, nos env\xEDas la captura"],[.56,"y confirmamos tu pedido"]],[[0,"\xBFPuedo pagar al recibir?"]],[[0,"Claro, pagas cuando lo recibes en tu puerta"]],[[0,"\xBFMe dan comprobante?"]],[[0,"S\xED, boleta o factura electr\xF3nica"]],[[0,"\xA1Genial!"]],[[0,"Preparamos tu pedido y sale en camino"]],[[0,"\xA1Ya lleg\xF3 mi pedido!"]],[[0,"Ahora te toca a ti"],[.4,"Haz tu pedido por WhatsApp"]]],ta={sabor:{abre:7.2,t:9},cantidad:{abre:11.3,t:14.4},destino:{abre:20.4,t:21.5},pago:{abre:27.2,t:28.6}},na=[{n:"Por unidad",d:"Las latas que quieras",chat:"unas latas"},{n:"Por caja",d:"24 latas",chat:"1 caja"},{n:"Pack distribuidor",d:"4 cajas para tu negocio",chat:"1 pack distribuidor"}],ia=[{n:"El Tambo",d:"Hasta tu puerta",chat:"Estoy en El Tambo",r:"Entrega local, hasta tu puerta"},{n:"Huancayo",d:"Hasta tu puerta",chat:"Estoy en Huancayo",r:"Entrega local, hasta tu puerta"},{n:"Provincia",d:"Por agencia",chat:"Estoy en provincia",r:"Va por Shalom o Marvisur, con tu clave de recojo"}],Dl=[{n:"Yape",d:"Al instante"},{n:"Plin",d:"Al instante"},{n:"Transferencia",d:"BCP o Interbank"},{n:"Contra entrega",d:"Solo en El Tambo"}],fo=3,ep=0,Mh=2;async function Dg(s,e={}){let t=e.base||"assets/",n=P=>co(`${t}img/${P}`),[i,r,a]=await Promise.all([Promise.all(En.map(P=>n(`lata-${P.id}.webp`))),Promise.all(En.map(P=>n(`caja-${P.id}.png`))),Promise.all([n("logo-yape.webp"),n("logo-plin.webp")]),gh()]),o=In(Lt("a1","Tu pedido"),Lt("a2","en 3 pasos","cine-oro"))+In(Lt("b0","Paso 1","cine-fina"),Lt("b1","Elige tu sabor","cine-oro"))+In(Lt("c0","Paso 1","cine-fina"),Lt("c1","\xBFCu\xE1ntas quieres?","cine-oro"))+In(Lt("d1","En tu carrito","cine-oro"))+In(Lt("e0","Paso 2","cine-fina"),Lt("e1","\xBFC\xF3mo pagas?","cine-oro"))+In(Lt("f1","","cine-oro"))+In(Lt("g1","Boleta o factura","cine-oro"),Lt("g2","Llega con tu pedido","cine-fina"))+In(Lt("h0","Paso 3","cine-fina"),Lt("h1","Lo preparamos","cine-oro"))+In(Lt("i1","Sale en camino"),Lt("i2","","cine-oro"))+In(Lt("j1","","cine-oro"))+In(Lt("k1","Haz tu pedido","cine-oro"),Lt("k2","Te respondemos por WhatsApp","cine-fina")),l={fondo:0,destello:0,a:0,as:0,nums:0,b:0,bs:0,c:0,cs:0,d:0,cae:0,ds:0,chat:0,m:[0,0,0,0],op:0,mapa:0,chs:0,e:0,es:0,pil:[0,0,0],fs:0,g:0,papel:0,gs:0,h:0,mete:0,tapa:0,hs:0,i:0,km:0,is:0,j:0,llega:0,abre:0,js:0,k:0},c=_h(s,e,{textos:o,clase:"red-compra",S:l}),{escena:u,$:d,M:h,met:f,plano:m,brillo:x,texDe:p,grupoEn:_,grupo:M,V:E,en:y,alza:T,poner:A,a:g,texto:S,flash:I,tl:C,explotar:z}=c,H=i.map(P=>P&&p(P)),U=r.map(P=>P&&p(P)),F={sabor:0,cantidad:1,destino:0,pago:0},W=M("Elige tu sabor",En.map(P=>P.n),P=>Dn.responder("sabor",P,!0)),q=M("\xBFCu\xE1ntas quieres?",na.map(P=>`${P.n}: ${P.d}`),P=>Dn.responder("cantidad",P,!0)),G=M("\xBFA d\xF3nde lo enviamos?",ia.map(P=>`${P.n}: ${P.d}`),P=>Dn.responder("destino",P,!0)),Q=M("\xBFC\xF3mo pagas?",Dl.map(P=>`${P.n}: ${P.d}`),P=>Dn.responder("pago",P,!0));c.sobre(W,"s"),c.sobre(q,"c"),c.sobre(G,"d"),c.sobre(Q,"p");let Z=(P,ee,v,w,D=.15)=>{let R=document.createElement("canvas");R.width=v,R.height=Math.round(v*ee/P);let N=R.getContext("2d"),se=new Ci(R);se.colorSpace=un,se.anisotropy=8;let ve=new Ge(Fs(P,ee,D),m(se));return ve.pinta=(..._e)=>{N.clearRect(0,0,R.width,R.height),w(N,R.width,R.height,..._e),se.needsUpdate=!0},ve.tex=se,ve},te=(P,ee,v,w)=>{let D=_(),R=Z(P,ee,v,w,.17);R.position.z=.09;let N=new Ge(Us(P+.07,ee+.07,.19,.06,.02),h.oro);return D.add(N,R),D.pinta=R.pinta,D.frente=R,D.enc=0,D},pe=(P,ee,v,w,D,R,N,se)=>{P.fillStyle=es,P.fillRect(0,0,ee,v);let ve=(D+R)/2,_e=(N+se)/2,K=P.createRadialGradient(ve,_e,8,ve,_e,(R-D)*.75);K.addColorStop(0,"#fff"),K.addColorStop(.4,w),K.addColorStop(1,w),P.fillStyle=K,Xt(P,D,N,R-D,se-N,38),P.fill()},ye=(P,ee,v)=>{let w=[""];return ee.split(" ").forEach(D=>{let R=w[w.length-1],N=R?R+" "+D:D;P.measureText(N).width>v&&R?w.push(D):w[w.length-1]=N}),w},J=(P,ee,v,w,D,R)=>{P.fillStyle=D,P.beginPath(),P.arc(ee,v,w,0,7),P.fill(),P.strokeStyle=R,P.lineWidth=w*.28,P.lineCap=P.lineJoin="round",P.beginPath(),P.moveTo(ee-w*.42,v+w*.04),P.lineTo(ee-w*.1,v+w*.36),P.lineTo(ee+w*.46,v-w*.32),P.stroke()},$=_(),Se=(P,ee)=>{let v=i[P]?ee*i[P].width/i[P].height:ee*.38,w=new Ge(new Qt(v,ee),m(H[P],{alphaTest:.02,side:mi}));return w.renderOrder=3,w},ze=[0,1,2,3].map(P=>{let ee=new Ot,v=x(En[P].c);return v.scale.set(2.6,3.6,1),v.position.z=-.3,v.material.opacity=.42,ee.add(v,Se(P,2.5)),$.add(ee),ee}),Xe=["Elige","Escr\xEDbenos","Recibe"].map((P,ee)=>{let v=Z(1.32,1.5,420,(w,D,R)=>{w.fillStyle=es,w.fillRect(0,0,D,R),w.fillStyle=ni(w,D,R),w.beginPath(),w.arc(D/2,R*.38,112,0,7),w.fill(),dt(w,800,140,"#1A1A1A","center"),w.fillText(ee+1,D/2,R*.39),dt(w,800,66,"#1A1A1A","center"),w.fillText(P,D/2,R*.82,D-34)});return v.pinta(),u.add(v),v.visible=!1,v}),Pe=En.map((P,ee)=>{let v=_(),w=x(P.c),D=new Ge(new oi(.62,.66,.12,48),h.oro),R=Se(ee,2),N=Z(1.9,.36,620,(se,ve,_e)=>{dt(se,700,66,es,"center"),se.fillText(P.n,ve/2,_e/2,ve-10)},.05);return N.pinta(),N.position.set(0,-.3,.4),w.scale.set(2.6,3.2,1),w.position.set(0,1,-.3),v.add(w,D,R,N),{g:v,l:w,m:R,b:D,n:N,enc:0}}),Je=4,It=1.5,et=na.map((P,ee)=>te(Je,It,880,(v,w,D)=>{let R=En[F.sabor],N=r[F.sabor],se=i[F.sabor];pe(v,w,D,R.c,22,380,22,D-22),ee===0&&se&&[-1,0,1].forEach(_e=>{v.save(),v.translate(201+_e*82,D/2+Math.abs(_e)*8),v.rotate(_e*.1),Qi(v,se,-60,-128,120,256),v.restore()}),ee===1&&N&&Qi(v,N,34,30,334,D-60),ee===2&&N&&[[96,176],[212,176],[96,92],[212,92]].forEach(([_e,K])=>Qi(v,N,_e-60,K-20,206,150)),dt(v,800,ee===2?54:64,"#1A1A1A");let ve=ye(v,P.n,440);ve.forEach((_e,K)=>v.fillText(_e,414,D*.42+(K-(ve.length-1)/2)*58)),dt(v,600,37,"#5a4a22"),v.fillText(P.d,414,D*(ve.length>1?.78:.68),446)})),me=()=>{let P=new Ot,ee=[-1,0,1].map(w=>{let D=Se(0,1.35);return D.position.set(w*.5,.7,w===0?.1:0),D.rotation.z=-w*.07,P.add(D),D}),v=[[0,0,0],[-.42,0,.06],[.42,0,.12],[-.42,.5,.18],[.42,.5,.24]].map(([w,D,R],N)=>{let se=N?1.05:1.9,ve=new Ge(new Qt(se,se*.404),m(U[0],{alphaTest:.02}));return ve.position.set(w,se*.202+D,R),ve.renderOrder=3,P.add(ve),ve});return P.viste=()=>{let{sabor:w,cantidad:D}=F;ee.forEach(R=>{R.visible=D===0,R.material.map=H[w]}),v.forEach((R,N)=>{R.visible=D===1?N===0:D===2&&N>0,R.material.map=U[w]})},P},re=_(),X=me(),ce=Si([...Ll.carrito({...h,crema:h.goma}).filter((P,ee,v)=>ee!==v.length-6&&ee!==v.length-5),...[-.13,.13].flatMap(P=>[[h.oro,Os([[-.21,.28,P],[-.16,.17,P],[.3,.17,P]],.018)],...[-.14,.24].map(ee=>[h.oro,Os([[ee,.18,P],[ee,.09,P]],.014)])])]),ae=x();ce.scale.setScalar(4.1),ae.scale.set(6,5,1),ae.position.set(0,1.5,-1),ae.material.opacity=.4,X.scale.setScalar(1.12),re.add(ae,X,ce);let we=Z(2.9,.66,760,(P,ee,v)=>{Xt(P,3,3,ee-6,v-6,v/2-3),P.fillStyle=ni(P,ee,v),P.fill(),J(P,88,v/2,40,"#1A1A1A",kn),dt(P,800,58,"#1A1A1A"),P.fillText(na[F.cantidad].n,156,v/2+3,ee-190)},.33);u.add(we),we.visible=!1;let xe=_(),Fe=Z(4.8,1.5,1e3,(P,ee,v)=>{P.fillStyle="#0F5C50",P.fillRect(0,0,ee,v),P.fillStyle="#0A0A0A",Xt(P,70,150,118,118,28),P.fill(),P.strokeStyle=ea,P.lineWidth=4,P.stroke(),zi(P,129,209,.2,kn),dt(P,800,56,"#fff"),P.fillText("FYP CORP",216,188),dt(P,500,38,"#BFE3DA"),P.fillText("en l\xEDnea",216,242)},.001);Fe.pinta(),Fe.position.z=.5;let We=new Ge(new Qt(6,12),new yn({color:"#17140d",toneMapped:!1,transparent:!0}));We.position.z=-.6,xe.add(We,Fe);let Ke=P=>{let ee=Z(3.7,1.7,860,(v,w,D,R)=>{dt(v,600,50,"#1A1A1A");let N=ye(v,R,w-90),se=Math.max(...N.map(K=>v.measureText(K).width))+76,ve=N.length*62+44,_e=P?w-se-4:4;ee.alto=ve/w*3.7,Xt(v,_e,4,se,ve,34),v.fillStyle=P?"#DCF5C8":es,v.fill(),v.fillStyle="#1A1A1A",N.forEach((K,Ze)=>v.fillText(K,_e+38,58+Ze*62))},.001);return xe.add(ee),ee},ot=[Ke(!0),Ke(!1),Ke(!0),Ke(!1)],rt=new Ot;[0,1,2].forEach(P=>{let ee=new Ge(new pi(.085,16,12),h.oro);ee.position.x=P*.28,rt.add(ee)}),xe.add(rt);let k=4.1,zt=2.5,bt=[[.14,.7],[.3,.3],[.52,.82],[.66,.24],[.86,.42]],At=new bs(bt.map(([P,ee])=>new B((P-.5)*k,(.5-ee)*zt,.16))),Te=te(k,zt,900,(P,ee,v)=>{P.fillStyle="#F3EAD2",P.fillRect(0,0,ee,v),P.strokeStyle="#fff",P.lineWidth=20,[[0,.2,1,.12],[0,.62,1,.5],[0,.95,1,.86],[.22,0,.16,1],[.46,0,.42,1],[.74,0,.78,1]].forEach(([ve,_e,K,Ze])=>{P.beginPath(),P.moveTo(ve*ee,_e*v),P.lineTo(K*ee,Ze*v),P.stroke()}),P.strokeStyle="#B48A28",P.lineWidth=13,P.lineCap="round",P.setLineDash([2,26]),P.beginPath(),At.getPoints(80).forEach((ve,_e)=>P[_e?"lineTo":"moveTo"]((ve.x/k+.5)*ee,(.5-ve.y/zt)*v)),P.stroke(),P.setLineDash([]);let[w,D]=[.14*ee,.7*v],[R,N]=[.86*ee,.42*v];P.fillStyle="#0A0A0A",Xt(P,w-62,D-58,124,116,28),P.fill(),zi(P,w,D,.22,kn),P.fillStyle="#1A1A1A",P.beginPath(),P.arc(R,N-72,58,0,7),P.fill(),P.beginPath(),P.moveTo(R-48,N-42),P.lineTo(R+48,N-42),P.lineTo(R,N+14),P.fill(),P.fillStyle=kn,P.beginPath(),P.arc(R,N-72,24,0,7),P.fill();let se=F.destino===Mh?"Tu agencia":"Tu casa";dt(P,800,44,"#1A1A1A","center"),P.fillText("FYP CORP",w+26,D+98),P.fillText(se,R-14,N+62)}),Vt=new Ge(new pi(.13,24,16),h.oro);Te.add(Vt);let nt=ia.map((P,ee)=>{let v=te(3.7,.8,860,(w,D,R)=>{w.fillStyle=ni(w,D,R),w.fillRect(0,0,D,R),w.fillStyle="#1A1A1A",w.beginPath(),w.arc(92,R*.43,38,0,7),w.fill(),w.beginPath(),w.moveTo(60,R*.56),w.lineTo(124,R*.56),w.lineTo(92,R*.84),w.fill(),w.fillStyle=kn,w.beginPath(),w.arc(92,R*.43,15,0,7),w.fill(),dt(w,800,60,"#1A1A1A"),w.fillText(P.n,166,R/2+3),dt(w,700,38,"#3b2d08","right"),w.fillText(P.d,D-40,R/2+4)});return v.pinta(),v}),at=1.94,L=2.05,b=(P,ee,v)=>{P.fillStyle="#1A1A1A",P.beginPath(),P.moveTo(ee-100,v-30),P.lineTo(ee,v-92),P.lineTo(ee+100,v-30),P.fill(),[-72,-24,24,72].forEach(w=>P.fillRect(ee+w-11,v-16,22,78)),P.fillRect(ee-100,v+72,200,20)},Y=(P,ee,v)=>{P.fillStyle="#1A1A1A",Xt(P,ee-118,v-66,236,132,20),P.fill(),P.strokeStyle=kn,P.lineWidth=7,Xt(P,ee-100,v-48,200,96,10),P.stroke(),P.beginPath(),P.arc(ee,v,28,0,7),P.stroke()},ge=["#D9B8E6","#A9E3EC","#F0D58A","#BFE0A8"],le=Dl.map((P,ee)=>te(at,L,560,(w,D,R,N)=>{pe(w,D,R,N?"#cfc8b6":ge[ee],24,D-24,24,R*.66);let se=a[ee];N?(dt(w,800,54,"#4a4231","center"),w.fillText("Solo en",D/2,R*.3),w.fillText("El Tambo",D/2,R*.41)):se?(w.save(),Xt(w,D/2-98,R*.35-98,196,196,44),w.clip(),w.drawImage(se,D/2-98,R*.35-98,196,196),w.restore()):(ee===2?b:Y)(w,D/2,R*.35),dt(w,800,62,"#1A1A1A","center"),w.fillText(P.n,D/2,R*.765,D-40),dt(w,600,38,"#5a4a22","center"),w.fillText(N?"No disponible":P.d,D/2,R*.89,D-40),N&&(w.fillStyle="rgba(10,10,10,.42)",w.fillRect(0,0,D,R))})),Ie=[0,1,2].map(P=>{let ee=Z(4,.74,960,(v,w,D,R)=>{Xt(v,3,3,w-6,D-6,D/2-3),v.fillStyle=ni(v,w,D),v.fill(),P===2?J(v,92,D/2,48,"#1A1A1A",kn):(v.fillStyle="#1A1A1A",v.beginPath(),v.arc(92,D/2,48,0,7),v.fill(),dt(v,800,58,kn,"center"),v.fillText(P+1,92,D/2+3)),dt(v,800,58,"#1A1A1A"),v.fillText(R,170,D/2+3,w-215)},.37);return u.add(ee),ee.visible=!1,ee}),Le=()=>[["Sabor",En[F.sabor].n],["Cantidad",na[F.cantidad].n],["Destino",ia[F.destino].n],["Pago",Dl[F.pago].n]],j=P=>(ee,v,w)=>{ee.fillStyle=es,ee.fillRect(0,0,v,w),zi(ee,130,128,.27,"#9C7A23"),dt(ee,800,66,"#1A1A1A"),ee.fillText("FYP CORP",214,106),dt(ee,600,40,"#6d5a26"),ee.fillText(P,214,166,v-260),Le().forEach(([D,R],N)=>{let se=292+N*128;ee.strokeStyle="rgba(156,122,35,.45)",ee.lineWidth=3,ee.setLineDash([12,10]),ee.beginPath(),ee.moveTo(56,se-62),ee.lineTo(v-56,se-62),ee.stroke(),ee.setLineDash([]),dt(ee,600,42,"#6d5a26"),ee.fillText(D,60,se),dt(ee,800,50,"#1A1A1A","right"),ee.fillText(R,v-60,se,v-330)})},ne=_(),Re=Z(3.3,3.3,800,j("Boleta o factura electr\xF3nica"),.02),Ye=Si([[h.oro,ft(4,.5,.7,0,0,.1,.16)],[h.oscuro,ft(3.5,.08,.5,0,.24,.12,.03)]]),O=Re.geometry.attributes.position.array.slice();ne.add(Re,Ye);let ie=te(3.7,3.4,850,j("As\xED queda tu pedido")),de=Se(0,2.1),Me=x();u.add(de,Me),de.renderOrder=6,de.material.depthTest=!1;let Ne=f("#C2925A",.05,.75),Ee=_(),tt=me(),ue=2.5,ct=1.5,qe=1.7;Ee.add(Si([[Ne,ft(ue,ct,.06,0,ct/2,qe/2,.02)],[Ne,ft(ue,ct,.06,0,ct/2,-qe/2,.02)],[Ne,ft(.06,ct,qe,-ue/2,ct/2,0,.02)],[Ne,ft(.06,ct,qe,ue/2,ct/2,0,.02)],[Ne,ft(ue,.06,qe,0,.03,0,.02)]]),tt);let Oe=[1,-1].map(P=>{let ee=new Ot;return ee.position.set(0,ct,P*qe/2),ee.add(new Ge(ft(ue,.05,qe/2,0,0,-P*qe/4,.02),Ne)),Ee.add(ee),ee}),xt=new Ge(ft(ue+.03,.03,.26,0,ct+.04,0,.01),h.oro);Ee.add(xt);let Ht=Z(1.5,1,480,(P,ee,v)=>{P.fillStyle="#0d0a05",P.fillRect(0,0,ee,v),zi(P,ee/2,118,.36,kn),dt(P,800,66,kn,"center"),P.fillText("FYP CORP",ee/2,262)},.08);Ht.pinta(),Ht.position.set(0,ct/2,qe/2+.045),Ee.add(Ht);let{viaje:en,rotularCamion:Ce,avanzarViaje:it}=xh(c,i),ut=_();ut.add(Si([[h.oscuro,ft(4.1,3.6,.4,0,1.8,-.3,.05)],[h.oro,ft(4.4,.14,.8,0,3.66,-.2,.04)],[h.oro,ft(1.62,2.52,.12,-.85,1.26,-.06,.04)],[h.oro,ft(1.5,1.34,.1,1,1.75,-.07,.04)],[h.oro,ft(4.8,.12,2.2,0,-.06,.5,.03)]]));let Pt=new Ge(new Qt(1.34,1.18),new yn({color:"#FFDf9a",toneMapped:!1}));Pt.position.set(1,1.75,0),ut.add(Pt,new Ge(ft(.05,1.18,.04,1,1.75,.02,.01),h.oro),new Ge(ft(1.34,.05,.04,1,1.75,.02,.01),h.oro));let Wt=new Ge(new Qt(1.42,2.34),Pt.material);Wt.position.set(-.85,1.2,.01);let Qe=Si([[h.crema,ft(1.42,2.34,.08,.71,1.17,.04,.03)],[h.oro,ft(.09,.34,.12,1.24,1.17,.1,.03)]]);Qe.position.set(-1.56,.03,.02),ut.add(Wt,Qe);let st=Z(2.7,.6,760,(P,ee,v,w)=>{P.fillStyle="#0d0a05",P.fillRect(0,0,ee,v),dt(P,800,84,ni(P,ee,v),"center"),P.fillText(w,ee/2,v/2+4,ee-50)},.08);st.position.set(0,3.1,.02),ut.add(st);let Et=x();Et.scale.set(7,6,1),Et.position.set(0,1.8,-.9),Et.material.opacity=.45,ut.add(Et);function hn(P){let{sabor:ee,cantidad:v,destino:w}=F;w!==ep&&F.pago===fo&&(F.pago=0);let D=F.pago,R=D===fo,N=w===Mh;P!=="destino"&&P!=="pago"&&et.forEach(se=>se.pinta()),le.forEach((se,ve)=>se.pinta(ve===fo&&w!==ep)),Q.children[fo].disabled=w!==ep,X.viste(),tt.viste(),we.pinta(),Ce(ee),Re.pinta(),ie.pinta(),de.material.map=H[ee],Me.material.color.set(En[ee].c),ot[0].pinta(`Hola FYP CORP, quiero ${na[v].chat} de ${En[ee].n}`),ot[1].pinta("\xA1Hola! \xBFA d\xF3nde lo enviamos?"),ot[2].pinta(ia[w].chat),ot[3].pinta(ia[w].r),(R?["Recibes tu pedido","Pagas en tu puerta","Efectivo, Yape o Plin"]:["Pagas","Env\xEDas la captura","Confirmamos tu pedido"]).forEach((se,ve)=>Ie[ve].pinta(se)),Te.pinta(),st.pinta(N?"TU AGENCIA":"TU CASA"),d('[data-l="f1"]').textContent=R?"Pagas al recibir":"Pago seguro",d('[data-l="i2"]').textContent=N?"hacia tu agencia":"hasta tu puerta",d('[data-l="j1"]').textContent=N?"Listo para recoger":"\xA1Pedido entregado!"}let rn=(P,ee,v,w=.6,D="back.out(1.5)")=>C.to(P,{[ee]:1,duration:w,ease:D},v);g({fondo:1},.1,1.2),g({a:1},.1,1.5,"expo.out"),S("a1",.4,5.75),S("a2",1,5.8),g({nums:1},3.1,1.5,"none"),g({as:1},5.6,.55,"power3.in"),I(6.1,.7),g({b:1},6.05,1.2,"expo.out"),S("b0",6.2,9.4),S("b1",6.35,9.45),g({bs:1},9.1,.8,"power3.inOut"),I(9.95,.6),g({c:1},9.9,1.2,"expo.out"),S("c0",10.05,14.7),S("c1",10.2,14.75),g({cs:1},14.5,.8,"power3.inOut"),g({d:1},15,.9,"expo.out"),g({cae:1},15.5,.75,"bounce.out"),S("d1",15.3,17.4),g({ds:1},17.2,.55,"power3.in"),I(17.78,.5),g({chat:1},17.75,.7,"expo.out"),rn(l.m,0,18.3,.45),rn(l.m,1,19.9,.45),g({op:1},20.15,.8,"expo.out"),g({op:2},21.55,.35,"power3.in"),rn(l.m,2,21.8,.45),rn(l.m,3,23.15,.45),g({mapa:1},23.5,.7,"back.out(1.3)"),g({chs:1},25.6,.45,"power3.in"),I(26,.5),g({e:1},25.95,1.1,"expo.out"),S("e0",26.05,28.85),S("e1",26.2,28.9),g({es:1},28.65,.8,"power3.inOut"),S("f1",29.3,33.1),[29.8,30.9,32].forEach((P,ee)=>rn(l.pil,ee,P)),g({fs:1},33.05,.45,"power3.in"),g({g:1},33.4,.9,"expo.out"),S("g1",33.6,37.2),S("g2",35.1,37.15),g({papel:1},34.1,1.7,"steps(14)"),g({gs:1},37.05,.45,"power3.in"),I(37.52,.5),g({h:1},37.5,.8,"expo.out"),S("h0",37.6,39.7),S("h1",37.75,39.75),g({mete:1},37.95,.7,"power2.in"),g({tapa:1},38.7,.55,"power2.inOut"),g({hs:1},39.6,.45,"power3.in"),g({i:1},39.95,1,"expo.out"),g({km:1},39.95,2.5,"none"),S("i1",40,42),S("i2",40.6,42.05),g({is:1},41.95,.45,"power3.in"),I(42.35,.7),g({j:1},42.3,.9,"expo.out"),g({llega:1},42.55,.7,"bounce.out"),g({abre:1},43,.9,"power2.inOut"),S("j1",42.6,45),g({js:1},44.85,.5,"power3.in"),g({k:1},45.2,1.1,"expo.out"),S("k1",45.4),S("k2",46.9),C.to({},{duration:.01},Pg);let Hn=new B,mn=P=>P.getWorldPosition(new B),si=!1;function ts(P){let{X:ee,vivo:v,mx:w}=E,D=c.encima(),R=ee/2.3;$.visible=l.a>.001&&l.as<.999,$.visible&&($.position.set(0,y(.45),0),$.scale.setScalar(R*ii(.6,1,l.a)*(1+l.as*1.2)),ze.forEach((oe,De)=>{let Ae=v*.55+(1-l.a)*5+De*Math.PI/2,je=Math.cos(Ae);oe.position.set(Math.sin(Ae)*1.25,Math.sin(v*1.3+De)*.06,je*1.3),oe.children[1].material.color.setScalar(.55+.45*Cg(je,-1,.6)),oe.children[1].renderOrder=3+Math.round(je*2),oe.rotation.z=Math.sin(v+De)*.04})),Xe.forEach((oe,De)=>{let Ae=T(l.nums*2.2-De*.6);oe.visible=Ae>.001&&l.as<.999,oe.visible&&(oe.scale.setScalar(R*ii(.3,1,Ae)),oe.position.set((De-1)*1.42*R,y(.76)-(1-Ae)*2+Math.sin(v*1.6+De)*.03-l.as*5,0),oe.rotation.y=(1-Ae)*2.4+Math.sin(v+De)*.08,oe.material.opacity=ho(Ae*2,0,1))}),Pe.forEach((oe,De)=>{let Ae=T(l.b*1.5-De*.14),je=l.bs,Mt=P>ta.sabor.t&&F.sabor===De,pt=(De%2?.53:-.53)*ee,vt=y(De<2?.5:.82);oe.g.visible=l.b>.001&&je<.999,oe.g.visible&&(oe.enc=ii(oe.enc,D==="s"+De?1:0,.18),oe.g.scale.setScalar(R*(Mt?1+je*.35:1)),oe.g.position.set(Mt?ii(pt,0,je):pt*(1+je*2),Mt?ii(vt,y(.62),je):vt-(1-Ae)*7-je*2,Mt?je*2.5:oe.enc*.4),oe.m.position.y=1.1+Math.sin(v*2+De*1.2)*.05+oe.enc*.12,oe.m.rotation.set(0,Mt?je*Math.PI*2:(1-Ae)*2,Math.sin(v*1.5+De)*.025),oe.l.material.opacity=Ae*(.32+oe.enc*.35+Math.max(0,Math.sin(v*2.4-De*.9))*.2),oe.n.material.opacity=ho(Ae*2-1,0,1)*(1-je),W.hidden||A(W.children[De],Hn.set(pt,vt+.75*R,0),2*R,2.75*R))});let N=(oe,De,Ae,je,Mt,pt,vt,an,$e,Tn,Dt,di,on=1)=>{let Ei=T(vt*1.5-De*.14);if(oe.visible=vt>.001&&pt<.999,!oe.visible)return;oe.enc=ii(oe.enc,D===Ae+De?1:0,.18);let dn=Math.max(0,Math.sin(v*2.2-De*.9))*.025;an?(oe.position.set(ii(je,0,pt),ii(Mt,y(.5),pt),pt*2+Math.sin(pt*Math.PI)),oe.rotation.set(0,$e*pt*Math.PI*2,0),oe.scale.setScalar(R*on*(1+pt*.2))):(oe.position.set(je+(1-Ei)*(De%2?6:-6)+pt*(De%2?7:-7),Mt+Math.sin(v*1.2+De*1.6)*.025,oe.enc*.5-pt),oe.rotation.set(0,(1-Ei)*1.6+Math.sin(v*.8+De*2)*.05+w*.1,0),oe.scale.setScalar(R*on*(1+dn+oe.enc*.04))),di.hidden||A(di.children[De],Hn.set(je,Mt,0),Tn*R,Dt*R)};if(et.forEach((oe,De)=>N(oe,De,"c",0,y(.36+De*.205),l.cs,l.c,P>ta.cantidad.t&&F.cantidad===De,1,Je,It,q)),re.visible=l.d>.001&&l.ds<.999,re.visible){re.position.set((1-l.d)*-7+l.ds*8,y(.76),0),re.scale.setScalar(R),re.rotation.y=.28+Math.sin(v*.9)*.05+w*.2;let oe=F.cantidad;X.visible=l.cae>.001,X.position.set(.2,1.35+(1-l.cae)*4.5,0),X.scale.setScalar(oe===1?1.15:1.25)}if(we.visible=l.cae>.5&&l.ds<.999,we.visible){let oe=T((l.cae-.5)*2);we.scale.setScalar(R*ii(.5,1,oe)),we.position.set(l.ds*8,y(.31),1),we.material.opacity=oe}xe.visible=l.chat>.001&&l.chs<.999;let se=0;if(xe.visible){let oe=1-l.chat,De=l.chs*9;xe.position.set(0,-De,0),Fe.scale.setScalar(R),Fe.position.set(0,E.U-.75*R+oe*2,.5),We.material.opacity=l.chat*.85;let Ae=E.U-1.75*R;ot.forEach((Mt,pt)=>{let vt=l.m[pt],an=(Mt.alto+.2)*R;Mt.visible=vt>.001,Mt.scale.setScalar(R*ii(.7,1,vt)),Mt.position.set((pt%2?-1:1)*(ee-1.98*R)+(pt%2?-1:1)*(1-vt)*1.2,Ae-.85*R,.2+pt*.01),Mt.material.opacity=ho(vt*1.6,0,1),Ae-=an}),se=Ae;let je=P>19&&P<19.9||P>22.6&&P<23.15;if(rt.visible=je,je){let Mt=E.U-1.75*R-ot.slice(0,P<20?1:3).reduce((pt,vt)=>pt+(vt.alto+.2)*R,0);rt.position.set(-ee+.5*R,Mt-.3,.3),rt.children.forEach((pt,vt)=>{pt.position.y=Math.max(0,Math.sin(v*9-vt*.9))*.14})}}if(Te.visible=l.mapa>.001&&l.chs<.999,Te.visible){let oe=l.mapa,De=y(.875),Ae=se-.1-De,je=Math.min(R,Ae/zt);Te.scale.setScalar(je*ii(.6,1,oe)),Te.position.set(0,Math.max(y(.7),De+zt*je/2)-(1-oe)*4-l.chs*9,.4),Te.rotation.set(0,(1-oe)*.9+w*.15,0),Vt.position.copy(At.getPoint(Cg(P,23.9,25.5)))}let ve=ho(l.op,0,1),_e=ho(l.op-1,0,1);if(nt.forEach((oe,De)=>{N(oe,De,"d",0,y(.53+De*.125),_e,ve,!1,0,3.7,.8,G)}),le.forEach((oe,De)=>{let Ae=P>ta.pago.t&&F.pago===De,je=(De%2?.5:-.5)*2.16*R,Mt=y(De<2?.41:.71);N(oe,De,"p",je,Mt,l.es,l.e,Ae,1,at,L,Q),Ae&&l.fs<.999&&(oe.visible=!0,oe.position.set(ii(je,0,l.es)+l.fs*8,ii(Mt,y(.39),l.es),Math.sin(l.es*Math.PI)*3),oe.rotation.y=l.es*Math.PI*2+(l.es>.99?Math.sin(v*1.2)*.12:0),oe.scale.setScalar(R*ii(1,1.12,l.es)))}),Ie.forEach((oe,De)=>{let Ae=l.pil[De];oe.visible=Ae>.001&&l.fs<.999,oe.visible&&(oe.scale.setScalar(R*ii(.4,1,Ae)),oe.position.set(-l.fs*8,y(.605+De*.1)-(1-Ae)*1.4,1),oe.material.opacity=ho(Ae*1.5,0,1))}),ne.visible=l.g>.001&&l.gs<.999,ne.visible){let oe=Math.max(l.papel,.001),De=Re.geometry.attributes.position;for(let Ae=0;Ae<De.count;Ae++)De.setXYZ(Ae,O[Ae*3],(O[Ae*3+1]+1.65)*oe,0);De.needsUpdate=!0,Re.tex.repeat.y=oe,Re.tex.offset.y=1-oe,Re.position.set(0,.22,.12),Re.visible=l.papel>.01,ne.position.set(l.gs*-8,y(.8)-(1-l.g)*5+(l.papel>0&&l.papel<1?Math.sin(v*60)*.012:0),0),ne.scale.setScalar(R*1.12),ne.rotation.set(-.04,Math.sin(v*.8)*.06+w*.15,0)}let K=l.h>.001&&l.hs<.999,Ze=l.j>.001&&l.js<.999;if(Ee.visible=K||Ze&&l.llega>.001,Ee.visible){let oe=K?l.tapa:1;Oe.forEach((De,Ae)=>{De.rotation.x=(Ae?1:-1)*-(1-oe)*2.1}),xt.visible=oe>.98,tt.visible=K&&oe<.9,tt.position.set(0,.15+(1-l.mete)*3.4,0),tt.scale.setScalar(F.cantidad===1?.95:.85),K?(Ee.scale.setScalar(R*1.25),Ee.position.set(l.hs*8,y(.78)-(1-l.h)*5,0),Ee.rotation.set(.32,-.35+Math.sin(v*.9)*.06+w*.2+oe*.2,0)):(Ee.scale.setScalar(R*.62),Ee.position.set((.95+l.js*-9)*R,y(.8)+(1-l.llega)*4,1.6),Ee.rotation.set(.12,-.3,0))}if(en.visible=l.i>.001&&l.is<.999,en.visible&&(en.scale.setScalar(R*.94),en.position.set(0,y(.72),0),en.rotation.set(.13,-.3+w*.12,0),it(v,l.km*17,l.i,l.is,0,1)),ut.visible=Ze,Ze&&(Qe.rotation.y=-l.abre*1.25,ut.scale.setScalar(R*.98*ii(1.4,1,l.j)),ut.position.set(-l.js*9,y(.8),0),ut.rotation.set(.05,.22+(1-l.j)*.5+Math.sin(v*.7)*.03+w*.15,0)),P>42.95&&P<44&&!si?(si=!0,z(.6,y(.68),2.2,En[F.sabor].p,26,1.1)):(P<42||P>45)&&(si=!1),ie.visible=de.visible=Me.visible=l.k>.001,ie.visible){let oe=l.k;ie.scale.setScalar(R*.98),ie.position.set(0,y(.5)-(1-oe)*8,0),ie.rotation.set(0,(1-oe)*-1.4+Math.sin(v*.8)*.05+w*.2,0),de.scale.setScalar(R*.62),de.position.set(1.42*R,y(.5)+1.4*R-(1-oe)*8+Math.sin(v*1.7)*.05,1),de.rotation.z=-.14+Math.sin(v*1.3)*.04,Me.position.set(0,y(.485),-1),Me.scale.set(7,7,1),Me.material.opacity=oe*.5}}let bi=[[.5,0],[3,1],[6.3,2],[7.25,3],[9.1,4],[10.2,5],[15.6,6],[18.1,7],[21.75,()=>F.destino===Mh?10:8],[23.1,()=>F.destino===Mh?11:9],[26.1,12],[26.95,13],[28.85,()=>F.pago===fo?16:14],[30.2,()=>F.pago===fo?17:15],[33.75,18],[35.1,19],[37.65,20],[38.55,21],[42.6,22],[45.4,23]].sort((P,ee)=>P[0]-ee[0]),Wn=P=>{let ee=bi.findLastIndex(([N])=>P>=N);if(ee<0)return"";let v=bi[ee][1],w=typeof v=="function"?v():v,D=Ig[w][1],R=P-bi[ee][0];return R>D+.25?"":tb[w].findLast(([N])=>R>=N*D)[1]},fe=(P,ee)=>v=>{let{x:w,y:D}=mn(P[v]);return{x:w,y:D,colores:ee||[ea,kn,es]}},Dn=await vh(s,e,c,{duracion:Pg,voz:"comprar-voz",frases:Ig,guion:bi,eleccion:F,vestir:hn,dibujar:ts,subtitulo:Wn,preguntas:{sabor:{...ta.sabor,g:W,auto:P=>(P>>2)%4,brota:P=>{let{x:ee,y:v}=mn(Pe[P].g);return{x:ee,y:v+1,colores:En[P].p}}},cantidad:{...ta.cantidad,g:q,auto:P=>((P>>2)+1)%3,brota:fe(et)},destino:{...ta.destino,g:G,auto:P=>(P>>2)%3,brota:fe(nt)},pago:{...ta.pago,g:Q,auto:P=>(P>>2)%3,brota:fe(le)}}});return Dn}return zg(nb);})();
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
