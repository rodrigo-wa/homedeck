const rf=""+new URL("cars/beetle-DkSPwUvg.car",import.meta.url).href,of=""+new URL("cars/camper-CPqU9xY7.car",import.meta.url).href,af=""+new URL("cars/cargo-BYfQAFT1.car",import.meta.url).href,lf=""+new URL("cars/city-bXiq4Wta.car",import.meta.url).href,cf=""+new URL("cars/compact-B6mQ-UB6.car",import.meta.url).href,hf=""+new URL("cars/coupe-VrhvpBoJ.car",import.meta.url).href,df=""+new URL("cars/hatch-C_Qc8EFV.car",import.meta.url).href,ff=""+new URL("cars/hatchnew-B1HCxmXD.car",import.meta.url).href,uf=""+new URL("cars/mini-DqgjNtdM.car",import.meta.url).href,pf=""+new URL("cars/minivan-Bjygbubf.car",import.meta.url).href,mf=""+new URL("cars/offroad-B_4llV-Y.car",import.meta.url).href,gf=""+new URL("cars/pickup-BIghCYU5.car",import.meta.url).href,vf=""+new URL("cars/pickupold-DrX0fuC4.car",import.meta.url).href,xf=""+new URL("cars/sedan-BzcQHHBg.car",import.meta.url).href,_f=""+new URL("cars/sedanlong-DKY51qHL.car",import.meta.url).href,Mf=""+new URL("cars/suv-DmRX-K6b.car",import.meta.url).href,yf=""+new URL("cars/suvlarge-Bq9gld1J.car",import.meta.url).href,Sf=""+new URL("cars/suvsleek-8jfLwIQd.car",import.meta.url).href,bf=""+new URL("cars/suvsmall-BTorbzFr.car",import.meta.url).href,wf=""+new URL("cars/van-Cqm81VAz.car",import.meta.url).href,Ef=""+new URL("cars/wagon-CwOogBJD.car",import.meta.url).href;const h0="187",Tf=0,rc=1,Af=2,Is=1,Rf=2,Ds=3,os=0,gn=1,Ve=2,_n=0,vr=1,Tr=2,oc=3,ac=4,Ar=5,si=100,Cf=101,Pf=102,Df=103,Lf=104,is=200,zo=201,If=202,Nf=203,$o=204,d0=205,fl=206,Uf=207,ul=208,Ff=209,Of=210,zf=211,kf=212,Bf=213,Gf=214,pl=0,ml=1,gl=2,Rr=3,vl=4,xl=5,_l=6,Ml=7,f0=0,Hf=1,Vf=2,bi=0,u0=1,p0=2,m0=3,as=4,g0=5,v0=6,kr=7,Vh=300,zs=301,Cr=302,Ma=303,ya=304,oi=1e3,yi=1001,yl=1002,Je=1003,Wf=1004,$r=1005,mn=1006,Sa=1007,Un=1008,bn=1009,Wh=1010,Xh=1011,ks=1012,x0=1013,ai=1014,qn=1015,Mn=1016,_0=1017,M0=1018,ls=1020,qh=35902,Yh=35899,$h=1021,Zh=1022,Fn=1023,Vi=1026,Si=1027,y0=1028,ha=1029,cs=1030,S0=1031,b0=1033,ko=33776,Bo=33777,Go=33778,Ho=33779,Sl=35840,bl=35841,wl=35842,El=35843,Tl=36196,Al=37492,Rl=37496,Cl=37488,Pl=37489,Zo=37490,Dl=37491,Ll=37808,Il=37809,Nl=37810,Ul=37811,Fl=37812,Ol=37813,zl=37814,kl=37815,Bl=37816,Gl=37817,Hl=37818,Vl=37819,Wl=37820,Xl=37821,ql=36492,Yl=36494,$l=36495,Zl=36283,Jl=36284,Jo=36285,Kl=36286,Xf=3200,Pr=0,qf=1,Bi="",Xe="srgb",Ko="srgb-linear",Qo="linear",Te="srgb",ba=7680,Yf=519,$f=512,Zf=513,Jf=514,Jh=515,Kf=516,Qf=517,Kh=518,Qh=519,jf=35044,lc="300 es",Yn=2e3,Dr=2001;function tu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function jo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function eu(){const n=jo("canvas");return n.style.display="block",n}const cc={};function hc(...n){const t="THREE."+n.shift();console.log(t,...n)}function jh(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ee(...n){n=jh(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Se(...n){n=jh(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ns(...n){const t=n.join(" ");t in cc||(cc[t]=!0,ee(...n))}function nu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const iu={[pl]:pl,[gl]:_l,[vl]:vl,[Rr]:xl,[ml]:ml,[_l]:gl,[Ml]:Ml,[xl]:Rr};class fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let dc=1234567;const xr=Math.PI/180,Bs=180/Math.PI;function us(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function ge(n,t,e){return Math.max(t,Math.min(e,n))}function w0(n,t){return(n%t+t)%t}function su(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function ru(n,t,e){return n!==t?(e-n)/(t-n):0}function _r(n,t,e){return(1-e)*n+e*t}function ou(n,t,e,i){return _r(n,t,1-Math.exp(-e*i))}function au(n,t=1){return t-Math.abs(w0(n,t*2)-t)}function lu(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function cu(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function hu(n,t){return n+Math.floor(Math.random()*(t-n+1))}function du(n,t){return n+Math.random()*(t-n)}function fu(n){return n*(.5-Math.random())}function uu(n){n!==void 0&&(dc=n);let t=dc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pu(n){return n*xr}function mu(n){return n*Bs}function gu(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function vu(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function td(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function xu(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),d=o((t-i)/2),u=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*u,a*h,a*c);break;default:ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function E0(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ed(n,t){if(t.constructor===Float32Array)return n;const e=E0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function nd(n,t){if(t.constructor===Float32Array)return n;const e=E0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}const En={DEG2RAD:xr,RAD2DEG:Bs,generateUUID:us,clamp:ge,euclideanModulo:w0,mapLinear:su,inverseLerp:ru,lerp:_r,damp:ou,pingpong:au,smoothstep:lu,smootherstep:cu,randInt:hu,randFloat:du,randFloatSpread:fu,seededRandom:uu,degToRad:pu,radToDeg:mu,isPowerOfTwo:gu,ceilPowerOfTwo:vu,floorPowerOfTwo:td,setQuaternionFromProperEuler:xu,normalize:nd,denormalize:ed};class Tt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ci{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],d=r[o+0],u=r[o+1],m=r[o+2],S=r[o+3];if(f!==S||l!==d||c!==u||h!==m){let v=l*d+c*u+h*m+f*S;v<0&&(d=-d,u=-u,m=-m,S=-S,v=-v);let p=1-a;if(v<.9995){const _=Math.acos(v),M=Math.sin(_);p=Math.sin(p*_)/M,a=Math.sin(a*_)/M,l=l*p+d*a,c=c*p+u*a,h=h*p+m*a,f=f*p+S*a}else{l=l*p+d*a,c=c*p+u*a,h=h*p+m*a,f=f*p+S*a;const _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],d=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*u-c*d,t[e+1]=l*m+h*d+c*f-a*u,t[e+2]=c*m+h*u+a*d-l*f,t[e+3]=h*m-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),d=l(i/2),u=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"YZX":this._x=d*h*f+c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f-d*u*m;break;case"XZY":this._x=d*h*f-c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f+d*u*m;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>f){const u=2*Math.sqrt(1+i-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){const u=2*Math.sqrt(1+a-i-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return wa.copy(this).projectOnVector(t),this.sub(wa)}reflect(t){return this.sub(wa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wa=new N,fc=new Ci;class he{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],u=i[5],m=i[8],S=s[0],v=s[3],p=s[6],_=s[1],M=s[4],g=s[7],y=s[2],w=s[5],x=s[8];return r[0]=o*S+a*_+l*y,r[3]=o*v+a*M+l*w,r[6]=o*p+a*g+l*x,r[1]=c*S+h*_+f*y,r[4]=c*v+h*M+f*w,r[7]=c*p+h*g+f*x,r[2]=d*S+u*_+m*y,r[5]=d*v+u*M+m*w,r[8]=d*p+u*g+m*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,u=c*r-o*l,m=e*f+i*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/m;return t[0]=f*S,t[1]=(s*c-h*i)*S,t[2]=(a*i-s*o)*S,t[3]=d*S,t[4]=(h*e-s*l)*S,t[5]=(s*r-a*e)*S,t[6]=u*S,t[7]=(i*l-c*e)*S,t[8]=(o*e-i*r)*S,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ns("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ea.makeScale(t,e)),this}rotate(t){return Ns("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ea.makeRotation(-t)),this}translate(t,e){return Ns("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ea.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ea=new he,uc=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pc=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _u(){const n={enabled:!0,workingColorSpace:Ko,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?Qo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ko]:{primaries:t,whitePoint:i,transfer:Qo,toXYZ:uc,fromXYZ:pc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:i,transfer:Te,toXYZ:uc,fromXYZ:pc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),n}const Me=_u();function wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Us(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ps;class Mu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ps===void 0&&(ps=jo("canvas")),ps.width=t.width,ps.height=t.height;const s=ps.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ps}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=jo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(wi(e[i]/255)*255):e[i]=wi(e[i]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let yu=0;class T0{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ta(s[o].image)):r.push(Ta(s[o]))}else r=Ta(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Ta(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}let Su=0;const Aa=new N;class ln extends fs{constructor(t=ln.DEFAULT_IMAGE,e=ln.DEFAULT_MAPPING,i=yi,s=yi,r=mn,o=Un,a=Fn,l=bn,c=ln.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=us(),this.name="",this.source=new T0(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Aa).x}get height(){return this.source.getSize(Aa).y}get depth(){return this.source.getSize(Aa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oi:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case yl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oi:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case yl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Vh;ln.DEFAULT_ANISOTROPY=1;class ze{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],m=l[9],S=l[2],v=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-S)<.01&&Math.abs(m-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+S)<.1&&Math.abs(m+v)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,g=(u+1)/2,y=(p+1)/2,w=(h+d)/4,x=(f+S)/4,b=(m+v)/4;return M>g&&M>y?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=w/i,r=x/i):g>y?g<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),i=w/s,r=b/s):y<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),i=x/r,s=b/r),this.set(i,s,r,e),this}let _=Math.sqrt((v-m)*(v-m)+(f-S)*(f-S)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(v-m)/_,this.y=(f-S)/_,this.z=(d-h)/_,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bu extends fs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new T0(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cn extends bu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class id extends ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class wu extends ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class re{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,f,d,u,m,S,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,d,u,m,S,v)}set(t,e,i,s,r,o,a,l,c,h,f,d,u,m,S,v){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=m,p[11]=S,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/ms.setFromMatrixColumn(t,0).length(),r=1/ms.setFromMatrixColumn(t,1).length(),o=1/ms.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const d=o*h,u=o*f,m=a*h,S=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+m*c,e[5]=d-S*c,e[9]=-a*l,e[2]=S-d*c,e[6]=m+u*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,u=l*f,m=c*h,S=c*f;e[0]=d+S*a,e[4]=m*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=S+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,u=l*f,m=c*h,S=c*f;e[0]=d-S*a,e[4]=-o*f,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=S-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,u=o*f,m=a*h,S=a*f;e[0]=l*h,e[4]=m*c-u,e[8]=d*c+S,e[1]=l*f,e[5]=S*c+d,e[9]=u*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,u=o*c,m=a*l,S=a*c;e[0]=l*h,e[4]=S-d*f,e[8]=m*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+m,e[10]=d-S*f}else if(t.order==="XZY"){const d=o*l,u=o*c,m=a*l,S=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+S,e[5]=o*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=a*h,e[10]=S*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Eu,t,Tu)}lookAt(t,e,i){const s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ii.crossVectors(i,Tn),Ii.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ii.crossVectors(i,Tn)),Ii.normalize(),Zr.crossVectors(Tn,Ii),s[0]=Ii.x,s[4]=Zr.x,s[8]=Tn.x,s[1]=Ii.y,s[5]=Zr.y,s[9]=Tn.y,s[2]=Ii.z,s[6]=Zr.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],u=i[13],m=i[2],S=i[6],v=i[10],p=i[14],_=i[3],M=i[7],g=i[11],y=i[15],w=s[0],x=s[4],b=s[8],A=s[12],R=s[1],P=s[5],I=s[9],z=s[13],L=s[2],O=s[6],G=s[10],H=s[14],et=s[3],U=s[7],F=s[11],k=s[15];return r[0]=o*w+a*R+l*L+c*et,r[4]=o*x+a*P+l*O+c*U,r[8]=o*b+a*I+l*G+c*F,r[12]=o*A+a*z+l*H+c*k,r[1]=h*w+f*R+d*L+u*et,r[5]=h*x+f*P+d*O+u*U,r[9]=h*b+f*I+d*G+u*F,r[13]=h*A+f*z+d*H+u*k,r[2]=m*w+S*R+v*L+p*et,r[6]=m*x+S*P+v*O+p*U,r[10]=m*b+S*I+v*G+p*F,r[14]=m*A+S*z+v*H+p*k,r[3]=_*w+M*R+g*L+y*et,r[7]=_*x+M*P+g*O+y*U,r[11]=_*b+M*I+g*G+y*F,r[15]=_*A+M*z+g*H+y*k,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],S=t[7],v=t[11],p=t[15],_=l*u-c*d,M=a*u-c*f,g=a*d-l*f,y=o*u-c*h,w=o*d-l*h,x=o*f-a*h;return e*(S*_-v*M+p*g)-i*(m*_-v*y+p*w)+s*(m*M-S*y+p*x)-r*(m*g-S*w+v*x)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],S=t[13],v=t[14],p=t[15],_=e*a-i*o,M=e*l-s*o,g=e*c-r*o,y=i*l-s*a,w=i*c-r*a,x=s*c-r*l,b=h*S-f*m,A=h*v-d*m,R=h*p-u*m,P=f*v-d*S,I=f*p-u*S,z=d*p-u*v,L=_*z-M*I+g*P+y*R-w*A+x*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/L;return t[0]=(a*z-l*I+c*P)*O,t[1]=(s*I-i*z-r*P)*O,t[2]=(S*x-v*w+p*y)*O,t[3]=(d*w-f*x-u*y)*O,t[4]=(l*R-o*z-c*A)*O,t[5]=(e*z-s*R+r*A)*O,t[6]=(v*g-m*x-p*M)*O,t[7]=(h*x-d*g+u*M)*O,t[8]=(o*I-a*R+c*b)*O,t[9]=(i*R-e*I-r*b)*O,t[10]=(m*w-S*g+p*_)*O,t[11]=(f*g-h*w-u*_)*O,t[12]=(a*A-o*P-l*b)*O,t[13]=(e*P-i*A+s*b)*O,t[14]=(S*M-m*y-v*_)*O,t[15]=(h*y-f*M+d*_)*O,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,u=r*h,m=r*f,S=o*h,v=o*f,p=a*f,_=l*c,M=l*h,g=l*f,y=i.x,w=i.y,x=i.z;return s[0]=(1-(S+p))*y,s[1]=(u+g)*y,s[2]=(m-M)*y,s[3]=0,s[4]=(u-g)*w,s[5]=(1-(d+p))*w,s[6]=(v+_)*w,s[7]=0,s[8]=(m+M)*x,s[9]=(v-_)*x,s[10]=(1-(d+S))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=ms.set(s[0],s[1],s[2]).length();const a=ms.set(s[4],s[5],s[6]).length(),l=ms.set(s[8],s[9],s[10]).length();r<0&&(o=-o),zn.copy(this);const c=1/o,h=1/a,f=1/l;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=f,zn.elements[9]*=f,zn.elements[10]*=f,e.setFromRotationMatrix(zn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Yn,l=!1){const c=this.elements,h=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s);let m,S;if(l)m=r/(o-r),S=o*r/(o-r);else if(a===Yn)m=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===Dr)m=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Yn,l=!1){const c=this.elements,h=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s);let m,S;if(l)m=1/(o-r),S=o/(o-r);else if(a===Yn)m=-2/(o-r),S=-(o+r)/(o-r);else if(a===Dr)m=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ms=new N,zn=new re,Eu=new N(0,0,0),Tu=new N(1,1,1),Ii=new N,Zr=new N,Tn=new N,mc=new re,gc=new Ci;class Ti{constructor(t=0,e=0,i=0,s=Ti.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return mc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gc.setFromEuler(this),this.setFromQuaternion(gc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ti.DEFAULT_ORDER="XYZ";class A0{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Au=0;const vc=new N,gs=new Ci,ui=new re,Jr=new N,Qs=new N,Ru=new N,Cu=new Ci,xc=new N(1,0,0),_c=new N(0,1,0),Mc=new N(0,0,1),yc={type:"added"},Pu={type:"removed"},vs={type:"childadded",child:null},Ra={type:"childremoved",child:null};class We extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=We.DEFAULT_UP.clone();const t=new N,e=new Ti,i=new Ci,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new he}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=We.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new A0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(xc,t)}rotateY(t){return this.rotateOnAxis(_c,t)}rotateZ(t){return this.rotateOnAxis(Mc,t)}translateOnAxis(t,e){return vc.copy(t).applyQuaternion(this.quaternion),this.position.add(vc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xc,t)}translateY(t){return this.translateOnAxis(_c,t)}translateZ(t){return this.translateOnAxis(Mc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Jr.copy(t):Jr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Qs,Jr,this.up):ui.lookAt(Jr,Qs,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(ui),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yc),vs.child=t,this.dispatchEvent(vs),vs.child=null):Se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pu),Ra.child=t,this.dispatchEvent(Ra),Ra.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yc),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,Ru),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,Cu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}We.DEFAULT_UP=new N(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ut extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Du={type:"move"};class Ca{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const S of t.hand.values()){const v=e.getJointPose(S,i),p=this._getHandJoint(c,S);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Du)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ut;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function Pa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class bt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=i,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Me.workingColorSpace){if(t=w0(t,1),e=ge(e,0,1),i=ge(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Pa(o,r,t+1/3),this.g=Pa(o,r,t),this.b=Pa(o,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function i(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){const i=sd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return Me.workingToColorSpace(pn.copy(this),t),Math.round(ge(pn.r*255,0,255))*65536+Math.round(ge(pn.g*255,0,255))*256+Math.round(ge(pn.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(pn.copy(this),e);const i=pn.r,s=pn.g,r=pn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Xe){Me.workingToColorSpace(pn.copy(this),t);const e=pn.r,i=pn.g,s=pn.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(Kr);const i=_r(Ni.h,Kr.h,e),s=_r(Ni.s,Kr.s,e),r=_r(Ni.l,Kr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new bt;bt.NAMES=sd;class R0{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new bt(t),this.near=e,this.far=i}clone(){return new R0(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Jn extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const kn=new N,pi=new N,Da=new N,mi=new N,xs=new N,_s=new N,Sc=new N,La=new N,Ia=new N,Na=new N,Ua=new ze,Fa=new ze,Oa=new ze;class Xn{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),kn.subVectors(t,e),s.cross(kn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){kn.subVectors(s,e),pi.subVectors(i,e),Da.subVectors(t,e);const o=kn.dot(kn),a=kn.dot(pi),l=kn.dot(Da),c=pi.dot(pi),h=pi.dot(Da),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const d=1/f,u=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(o,mi.y),l.addScaledVector(a,mi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ua.setScalar(0),Fa.setScalar(0),Oa.setScalar(0),Ua.fromBufferAttribute(t,e),Fa.fromBufferAttribute(t,i),Oa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ua,r.x),o.addScaledVector(Fa,r.y),o.addScaledVector(Oa,r.z),o}static isFrontFacing(t,e,i,s){return kn.subVectors(i,e),pi.subVectors(t,e),kn.cross(pi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),kn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Xn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;xs.subVectors(s,i),_s.subVectors(r,i),La.subVectors(t,i);const l=xs.dot(La),c=_s.dot(La);if(l<=0&&c<=0)return e.copy(i);Ia.subVectors(t,s);const h=xs.dot(Ia),f=_s.dot(Ia);if(h>=0&&f<=h)return e.copy(s);const d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(xs,o);Na.subVectors(t,r);const u=xs.dot(Na),m=_s.dot(Na);if(m>=0&&u<=m)return e.copy(r);const S=u*c-l*m;if(S<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(_s,a);const v=h*m-u*f;if(v<=0&&f-h>=0&&u-m>=0)return Sc.subVectors(r,s),a=(f-h)/(f-h+(u-m)),e.copy(s).addScaledVector(Sc,a);const p=1/(v+S+d);return o=S*p,a=d*p,e.copy(i).addScaledVector(xs,o).addScaledVector(_s,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Kn{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qr.copy(i.boundingBox)),Qr.applyMatrix4(t.matrixWorld),this.union(Qr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(js),jr.subVectors(this.max,js),Ms.subVectors(t.a,js),ys.subVectors(t.b,js),Ss.subVectors(t.c,js),Ui.subVectors(ys,Ms),Fi.subVectors(Ss,ys),Zi.subVectors(Ms,Ss);let e=[0,-Ui.z,Ui.y,0,-Fi.z,Fi.y,0,-Zi.z,Zi.y,Ui.z,0,-Ui.x,Fi.z,0,-Fi.x,Zi.z,0,-Zi.x,-Ui.y,Ui.x,0,-Fi.y,Fi.x,0,-Zi.y,Zi.x,0];return!za(e,Ms,ys,Ss,jr)||(e=[1,0,0,0,1,0,0,0,1],!za(e,Ms,ys,Ss,jr))?!1:(to.crossVectors(Ui,Fi),e=[to.x,to.y,to.z],za(e,Ms,ys,Ss,jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const gi=[new N,new N,new N,new N,new N,new N,new N,new N],Bn=new N,Qr=new Kn,Ms=new N,ys=new N,Ss=new N,Ui=new N,Fi=new N,Zi=new N,js=new N,jr=new N,to=new N,Ji=new N;function za(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ji.fromArray(n,r);const a=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),l=t.dot(Ji),c=e.dot(Ji),h=i.dot(Ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const $e=new N,eo=new Tt;let Lu=0;class an extends fs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=jf,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=t!==void 0?E0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)eo.fromBufferAttribute(this,e),eo.applyMatrix3(t),this.setXY(e,eo.x,eo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ed(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):nd(t,this.array)}}class rd extends an{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class od extends an{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Kt extends an{constructor(t,e,i){super(new Float32Array(t),e,i)}}const Iu=new Kn,tr=new N,ka=new N;class Xi{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Iu.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;tr.subVectors(t,this.center);const e=tr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(tr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ka.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(tr.copy(t.center).add(ka)),this.expandByPoint(tr.copy(t.center).sub(ka))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Nu=0;const Dn=new re,Ba=new We,bs=new N,An=new Kn,er=new Kn,on=new N;class Pe extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tu(t)?od:rd)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new he().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,i){return Dn.makeTranslation(t,e,i),this.applyMatrix4(Dn),this}scale(t,e,i){return Dn.makeScale(t,e,i),this.applyMatrix4(Dn),this}lookAt(t){return Ba.lookAt(t),Ba.updateMatrix(),this.applyMatrix4(Ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const i=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];er.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(An.min,er.min),An.expandByPoint(on),on.addVectors(An.max,er.max),An.expandByPoint(on)):(An.expandByPoint(er.min),An.expandByPoint(er.max))}An.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)on.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(on));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)on.fromBufferAttribute(a,c),l&&(bs.fromBufferAttribute(t,c),on.add(bs)),s=Math.max(s,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new an(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)a[A]=new N,l[A]=new N;const h=new N,f=new N,d=new N,u=new Tt,m=new Tt,S=new Tt,v=new N,p=new N;function _(A,R,P){c[A]=c[R]=c[P]=1,h.fromBufferAttribute(i,A),f.fromBufferAttribute(i,R),d.fromBufferAttribute(i,P),u.fromBufferAttribute(r,A),m.fromBufferAttribute(r,R),S.fromBufferAttribute(r,P),f.sub(h),d.sub(h),m.sub(u),S.sub(u);const I=1/(m.x*S.y-S.x*m.y);isFinite(I)&&(v.copy(f).multiplyScalar(S.y).addScaledVector(d,-m.y).multiplyScalar(I),p.copy(d).multiplyScalar(m.x).addScaledVector(f,-S.x).multiplyScalar(I),a[A].add(v),a[R].add(v),a[P].add(v),l[A].add(p),l[R].add(p),l[P].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,R=M.length;A<R;++A){const P=M[A],I=P.start,z=P.count;for(let L=I,O=I+z;L<O;L+=3)_(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const g=new N,y=new N,w=new N,x=new N;function b(A){w.fromBufferAttribute(s,A),x.copy(w);const R=a[A];g.copy(R),g.sub(w.multiplyScalar(w.dot(R))).normalize(),y.crossVectors(x,R);const I=y.dot(l[A])<0?-1:1;o.setXYZW(A,g.x,g.y,g.z,I)}for(let A=0,R=i.count;A<R;++A)c[A]&&b(A);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);const s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,f=new N;if(t)for(let d=0,u=t.count;d<u;d+=3){const m=t.getX(d+0),S=t.getX(d+1),v=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,v),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,v),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h);let u=0,m=0;for(let S=0,v=l.length;S<v;S++){a.isInterleavedBufferAttribute?u=l[S]*a.data.stride+a.offset:u=l[S]*h;for(let p=0;p<h;p++)d[m++]=c[u++]}return new an(d,h,f)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Pe,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){const d=c[h],u=t(d,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){const u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ga=new N,Uu=new N,Fu=new he;class In{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Ga.subVectors(i,e).cross(Uu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(Ga),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Fu.getNormalMatrix(t),s=this.coplanarPoint(Ga).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Ou=0;class ci extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=us(),this.name="",this.type="Material",this.blending=vr,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$o,this.blendDst=d0,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ba,this.stencilZFail=ba,this.stencilZPass=ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new In().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Tt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const vi=new N,Ha=new N,no=new N,io=new N;class da{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ha.copy(t).add(e).multiplyScalar(.5),no.copy(e).sub(t).normalize(),io.copy(this.origin).sub(Ha);const r=t.distanceTo(e)*.5,o=-this.direction.dot(no),a=io.dot(this.direction),l=-io.dot(no),c=io.lengthSq(),h=Math.abs(1-o*o);let f,d,u,m;if(h>0)if(f=o*l-a,d=o*a-l,m=r*h,f>=0)if(d>=-m)if(d<=m){const S=1/h;f*=S,d*=S,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ha).addScaledVector(no,d),u}intersectSphere(t,e){if(t.radius<0)return null;vi.subVectors(t.center,this.origin);const i=vi.dot(this.direction),s=vi.dot(vi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,i,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,d=t.y-o.y,u=t.z-o.z,m=e.x-o.x,S=e.y-o.y,v=e.z-o.z,p=i.x-o.x,_=i.y-o.y,M=i.z-o.z,g=Math.abs(l),y=Math.abs(c),w=Math.abs(h);let x,b,A,R,P,I,z,L,O,G,H,et;if(g>=y&&g>=w?(A=l,I=f,O=m,et=p,l>=0?(x=c,b=h,R=d,P=u,z=S,L=v,G=_,H=M):(x=h,b=c,R=u,P=d,z=v,L=S,G=M,H=_)):y>=w?(A=c,I=d,O=S,et=_,c>=0?(x=h,b=l,R=u,P=f,z=v,L=m,G=M,H=p):(x=l,b=h,R=f,P=u,z=m,L=v,G=p,H=M)):(A=h,I=u,O=v,et=M,h>=0?(x=l,b=c,R=f,P=d,z=m,L=S,G=p,H=_):(x=c,b=l,R=d,P=f,z=S,L=m,G=_,H=p)),A===0)return null;const U=x/A,F=b/A,k=1/A,$=R-U*I,at=P-F*I,V=z-U*O,ot=L-F*O,K=G-U*et,yt=H-F*et,dt=K*ot-yt*V,Pt=$*yt-at*K,te=V*at-ot*$;if(s){if(dt<0||Pt<0||te<0)return null}else if((dt<0||Pt<0||te<0)&&(dt>0||Pt>0||te>0))return null;const Bt=dt+Pt+te;if(Bt===0)return null;const Yt=k*(dt*I+Pt*O+te*et);return(Bt>0?Yt<0:Yt>0)?null:this.at(Yt/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qe extends ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=f0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const bc=new re,Ki=new da,so=new Xi,wc=new N,ro=new N,oo=new N,ao=new N,Va=new N,lo=new N,Ec=new N,co=new N;class pt extends We{constructor(t=new Pe,e=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){lo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],f=r[l];h!==0&&(Va.fromBufferAttribute(f,t),o?lo.addScaledVector(Va,h):lo.addScaledVector(Va.sub(e),h))}e.add(lo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),so.copy(i.boundingSphere),so.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),!(so.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(so,wc)===null||Ki.origin.distanceToSquared(wc)>(t.far-t.near)**2))&&(bc.copy(r).invert(),Ki.copy(t.ray).applyMatrix4(bc),!(i.boundingBox!==null&&Ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,S=d.length;m<S;m++){const v=d[m],p=o[v.materialIndex],_=Math.max(v.start,u.start),M=Math.min(a.count,Math.min(v.start+v.count,u.start+u.count));for(let g=_,y=M;g<y;g+=3){const w=a.getX(g),x=a.getX(g+1),b=a.getX(g+2);s=ho(this,p,t,i,c,h,f,w,x,b),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),S=Math.min(a.count,u.start+u.count);for(let v=m,p=S;v<p;v+=3){const _=a.getX(v),M=a.getX(v+1),g=a.getX(v+2);s=ho(this,o,t,i,c,h,f,_,M,g),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,S=d.length;m<S;m++){const v=d[m],p=o[v.materialIndex],_=Math.max(v.start,u.start),M=Math.min(l.count,Math.min(v.start+v.count,u.start+u.count));for(let g=_,y=M;g<y;g+=3){const w=g,x=g+1,b=g+2;s=ho(this,p,t,i,c,h,f,w,x,b),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),S=Math.min(l.count,u.start+u.count);for(let v=m,p=S;v<p;v+=3){const _=v,M=v+1,g=v+2;s=ho(this,o,t,i,c,h,f,_,M,g),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}}function zu(n,t,e,i,s,r,o,a){let l;if(t.side===gn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===os,a),l===null)return null;co.copy(a),co.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(co);return c<e.near||c>e.far?null:{distance:c,point:co.clone(),object:n}}function ho(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,ro),n.getVertexPosition(l,oo),n.getVertexPosition(c,ao);const h=zu(n,t,e,i,ro,oo,ao,Ec);if(h){const f=new N;Xn.getBarycoord(Ec,ro,oo,ao,f),s&&(h.uv=Xn.getInterpolatedAttribute(s,a,l,c,f,new Tt)),r&&(h.uv1=Xn.getInterpolatedAttribute(r,a,l,c,f,new Tt)),o&&(h.normal=Xn.getInterpolatedAttribute(o,a,l,c,f,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new N,materialIndex:0};Xn.getNormal(ro,oo,ao,d.normal),h.face=d,h.barycoord=f}return h}class Wi extends ln{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Je,h=Je,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Tc extends an{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ws=new re,Ac=new re,fo=[],Rc=new Kn,ku=new re,nr=new pt,ir=new Xi;class Zn extends pt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Tc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ku)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ws),Rc.copy(t.boundingBox).applyMatrix4(ws),this.boundingBox.union(Rc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ws),ir.copy(t.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(i),t.ray.intersectsSphere(ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ws),Ac.multiplyMatrices(i,ws),nr.matrixWorld=Ac,nr.raycast(t,fo);for(let o=0,a=fo.length;o<a;o++){const l=fo[o];l.instanceId=r,l.object=this,e.push(l)}fo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Tc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wi(new Float32Array(s*this.count),s,this.count,y0,qn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Qi=new Xi,Bu=new Tt(.5,.5),uo=new N;class Lr{constructor(t=new In,e=new In,i=new In,s=new In,r=new In,o=new In){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Yn,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],m=r[8],S=r[9],v=r[10],p=r[11],_=r[12],M=r[13],g=r[14],y=r[15];if(s[0].setComponents(c-o,u-h,p-m,y-_).normalize(),s[1].setComponents(c+o,u+h,p+m,y+_).normalize(),s[2].setComponents(c+a,u+f,p+S,y+M).normalize(),s[3].setComponents(c-a,u-f,p-S,y-M).normalize(),i)s[4].setComponents(l,d,v,g).normalize(),s[5].setComponents(c-l,u-d,p-v,y-g).normalize();else if(s[4].setComponents(c-l,u-d,p-v,y-g).normalize(),e===Yn)s[5].setComponents(c+l,u+d,p+v,y+g).normalize();else if(e===Dr)s[5].setComponents(l,d,v,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);const e=Bu.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(uo.x=s.normal.x>0?t.max.x:t.min.x,uo.y=s.normal.y>0?t.max.y:t.min.y,uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(uo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Cc=new re;class C0{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Cc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Lr),i[s].setFromProjectionMatrix(Cc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Lr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new C0().copy(this)}}class Gu extends ci{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ta=new N,ea=new N,Pc=new re,sr=new da,po=new Xi,Wa=new N,Dc=new N;class Hu extends We{constructor(t=new Pe,e=new Gu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ta.fromBufferAttribute(e,s-1),ea.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ta.distanceTo(ea);t.setAttribute("lineDistance",new Kt(i,1))}else ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),po.copy(i.boundingSphere),po.applyMatrix4(s),po.radius+=r,t.ray.intersectsSphere(po)===!1)return;Pc.copy(s).invert(),sr.copy(t.ray).applyMatrix4(Pc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const u=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let S=u,v=m-1;S<v;S+=c){const p=h.getX(S),_=h.getX(S+1),M=mo(this,t,sr,l,p,_,S);M&&e.push(M)}if(this.isLineLoop){const S=h.getX(m-1),v=h.getX(u),p=mo(this,t,sr,l,S,v,m-1);p&&e.push(p)}}else{const u=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let S=u,v=m-1;S<v;S+=c){const p=mo(this,t,sr,l,S,S+1,S);p&&e.push(p)}if(this.isLineLoop){const S=mo(this,t,sr,l,m-1,u,m-1);S&&e.push(S)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function mo(n,t,e,i,s,r,o){const a=n.geometry.attributes.position;if(ta.fromBufferAttribute(a,s),ea.fromBufferAttribute(a,r),e.distanceSqToSegment(ta,ea,Wa,Dc)>i)return;Wa.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Wa);if(!(c<t.near||c>t.far))return{distance:c,point:Dc.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Lc=new N,Ic=new N;class Vu extends Hu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Lc.fromBufferAttribute(e,s),Ic.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Lc.distanceTo(Ic);t.setAttribute("lineDistance",new Kt(i,1))}else ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class P0 extends ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Nc=new re,Ql=new da,go=new Xi,vo=new N;class ad extends We{constructor(t=new Pe,e=new P0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),go.copy(i.boundingSphere),go.applyMatrix4(s),go.radius+=r,t.ray.intersectsSphere(go)===!1)return;Nc.copy(s).invert(),Ql.copy(t.ray).applyMatrix4(Nc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let m=d,S=u;m<S;m++){const v=c.getX(m);vo.fromBufferAttribute(f,v),Uc(vo,v,l,s,t,e,this)}}else{const d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let m=d,S=u;m<S;m++)vo.fromBufferAttribute(f,m),Uc(vo,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Uc(n,t,e,i,s,r,o){const a=Ql.distanceSqToPoint(n);if(a<e){const l=new N;Ql.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ld extends ln{constructor(t=[],e=zs,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Pn extends ln{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class hs extends ln{constructor(t,e,i=ai,s,r,o,a=Je,l=Je,c,h=Vi,f=1){if(h!==Vi&&h!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:f};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new T0(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class cd extends hs{constructor(t,e=ai,i=zs,s,r,o=Je,a=Je,l,c=Vi){const h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class hd extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ne extends Pe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],f=[];let d=0,u=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(f,2));function m(S,v,p,_,M,g,y,w,x,b,A){const R=g/x,P=y/b,I=g/2,z=y/2,L=w/2,O=x+1,G=b+1;let H=0,et=0;const U=new N;for(let F=0;F<G;F++){const k=F*P-z;for(let $=0;$<O;$++){const at=$*R-I;U[S]=at*_,U[v]=k*M,U[p]=L,c.push(U.x,U.y,U.z),U[S]=0,U[v]=0,U[p]=w>0?1:-1,h.push(U.x,U.y,U.z),f.push($/x),f.push(1-F/b),H+=1}}for(let F=0;F<b;F++)for(let k=0;k<x;k++){const $=d+k+O*F,at=d+k+O*(F+1),V=d+(k+1)+O*(F+1),ot=d+(k+1)+O*F;l.push($,at,ot),l.push(at,V,ot),et+=6}a.addGroup(u,et,A),u+=et,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ne(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Pi extends Pe{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,d=e,u=2*f+d,m=i*2+r,S=s+1,v=new N,p=new N;for(let _=0;_<=m;_++){let M=0,g=0,y=0,w=0;if(_<=i){const A=_/i,R=A*Math.PI/2;g=-h-t*Math.cos(R),y=t*Math.sin(R),w=-t*Math.cos(R),M=A*f}else if(_<=i+r){const A=(_-i)/r;g=-h+A*e,y=t,w=0,M=f+A*d}else{const A=(_-i-r)/i,R=A*Math.PI/2;g=h+t*Math.sin(R),y=t*Math.cos(R),w=t*Math.sin(R),M=f+d+A*f}const x=Math.max(0,Math.min(1,M/u));let b=0;_===0?b=.5/s:_===m&&(b=-.5/s);for(let A=0;A<=s;A++){const R=A/s,P=R*Math.PI*2,I=Math.sin(P),z=Math.cos(P);p.x=-y*z,p.y=g,p.z=y*I,a.push(p.x,p.y,p.z),v.set(-y*z,w,y*I),v.normalize(),l.push(v.x,v.y,v.z),c.push(R+b,x)}if(_>0){const A=(_-1)*S;for(let R=0;R<s;R++){const P=A+R,I=A+R+1,z=_*S+R,L=_*S+R+1;o.push(P,I,z),o.push(I,L,z)}}}this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pi(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class D0 extends Pe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new N,h=new Tt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){const u=i+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(a,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new D0(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ue extends Pe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],d=[],u=[];let m=0;const S=[],v=i/2;let p=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(u,2));function _(){const g=new N,y=new N;let w=0;const x=(e-t)/i;for(let b=0;b<=r;b++){const A=[],R=b/r,P=R*(e-t)+t;for(let I=0;I<=s;I++){const z=I/s,L=z*l+a,O=Math.sin(L),G=Math.cos(L);y.x=P*O,y.y=-R*i+v,y.z=P*G,f.push(y.x,y.y,y.z),g.set(O,x,G).normalize(),d.push(g.x,g.y,g.z),u.push(z,1-R),A.push(m++)}S.push(A)}for(let b=0;b<s;b++)for(let A=0;A<r;A++){const R=S[A][b],P=S[A+1][b],I=S[A+1][b+1],z=S[A][b+1];(t>0||A!==0)&&(h.push(R,P,z),w+=3),(e>0||A!==r-1)&&(h.push(P,I,z),w+=3)}c.addGroup(p,w,0),p+=w}function M(g){const y=m,w=new Tt,x=new N;let b=0;const A=g===!0?t:e,R=g===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,v*R,0),d.push(0,R,0),u.push(.5,.5),m++;const P=m;for(let I=0;I<=s;I++){const L=I/s*l+a,O=Math.cos(L),G=Math.sin(L);x.x=A*G,x.y=v*R,x.z=A*O,f.push(x.x,x.y,x.z),d.push(0,R,0),w.x=O*.5+.5,w.y=G*.5*R+.5,u.push(w.x,w.y),m++}for(let I=0;I<s;I++){const z=y+I,L=P+I;g===!0?h.push(L,L+1,z):h.push(L+1,L,z),b+=3}c.addGroup(p,b,g===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class L0 extends Ue{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new L0(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class I0 extends Pe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const M=new N,g=new N,y=new N;for(let w=0;w<e.length;w+=3)u(e[w+0],M),u(e[w+1],g),u(e[w+2],y),l(M,g,y,_)}function l(_,M,g,y){const w=y+1,x=[];for(let b=0;b<=w;b++){x[b]=[];const A=_.clone().lerp(g,b/w),R=M.clone().lerp(g,b/w),P=w-b;for(let I=0;I<=P;I++)I===0&&b===w?x[b][I]=A:x[b][I]=A.clone().lerp(R,I/P)}for(let b=0;b<w;b++)for(let A=0;A<2*(w-b)-1;A++){const R=Math.floor(A/2);A%2===0?(d(x[b][R+1]),d(x[b+1][R]),d(x[b][R])):(d(x[b][R+1]),d(x[b+1][R+1]),d(x[b+1][R]))}}function c(_){const M=new N;for(let g=0;g<r.length;g+=3)M.x=r[g+0],M.y=r[g+1],M.z=r[g+2],M.normalize().multiplyScalar(_),r[g+0]=M.x,r[g+1]=M.y,r[g+2]=M.z}function h(){const _=new N;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];const g=v(_)/2/Math.PI+.5,y=p(_)/Math.PI+.5;o.push(g,1-y)}m(),f()}function f(){for(let _=0;_<o.length;_+=6){const M=o[_+0],g=o[_+2],y=o[_+4],w=Math.max(M,g,y),x=Math.min(M,g,y);w>.9&&x<.1&&(M<.2&&(o[_+0]+=1),g<.2&&(o[_+2]+=1),y<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function u(_,M){const g=_*3;M.x=t[g+0],M.y=t[g+1],M.z=t[g+2]}function m(){const _=new N,M=new N,g=new N,y=new N,w=new Tt,x=new Tt,b=new Tt;for(let A=0,R=0;A<r.length;A+=9,R+=6){_.set(r[A+0],r[A+1],r[A+2]),M.set(r[A+3],r[A+4],r[A+5]),g.set(r[A+6],r[A+7],r[A+8]),w.set(o[R+0],o[R+1]),x.set(o[R+2],o[R+3]),b.set(o[R+4],o[R+5]),y.copy(_).add(M).add(g).divideScalar(3);const P=v(y);S(w,R+0,_,P),S(x,R+2,M,P),S(b,R+4,g,P)}}function S(_,M,g,y){y<0&&_.x===1&&(o[M]=_.x-1),g.x===0&&g.z===0&&(o[M]=y/2/Math.PI+.5)}function v(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new I0(t.vertices,t.indices,t.radius,t.detail)}}class hi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],d=i[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Tt:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new N,s=[],r=[],o=[],a=new N,l=new re;for(let u=0;u<=t;u++){const m=u/t;s[u]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(ge(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ge(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class N0 extends hi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Tt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Wu extends N0{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function U0(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const Fc=new N,Oc=new N,Xa=new U0,qa=new U0,Ya=new U0;class fa extends hi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Oc.subVectors(s[0],s[1]).add(s[0]),c=Oc);const f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Fc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fc),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(f),u),S=Math.pow(f.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(h),u);S<1e-4&&(S=1),m<1e-4&&(m=S),v<1e-4&&(v=S),Xa.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,m,S,v),qa.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,m,S,v),Ya.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,m,S,v)}else this.curveType==="catmullrom"&&(Xa.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),qa.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Ya.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return i.set(Xa.calc(l),qa.calc(l),Ya.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function zc(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Xu(n,t){const e=1-n;return e*e*t}function qu(n,t){return 2*(1-n)*n*t}function Yu(n,t){return n*n*t}function Mr(n,t,e,i){return Xu(n,t)+qu(n,e)+Yu(n,i)}function $u(n,t){const e=1-n;return e*e*e*t}function Zu(n,t){const e=1-n;return 3*e*e*n*t}function Ju(n,t){return 3*(1-n)*n*n*t}function Ku(n,t){return n*n*n*t}function yr(n,t,e,i,s){return $u(n,t)+Zu(n,e)+Ju(n,i)+Ku(n,s)}class dd extends hi{constructor(t=new Tt,e=new Tt,i=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Tt){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(yr(t,s.x,r.x,o.x,a.x),yr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Qu extends hi{constructor(t=new N,e=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new N){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(yr(t,s.x,r.x,o.x,a.x),yr(t,s.y,r.y,o.y,a.y),yr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class fd extends hi{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ju extends hi{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ud extends hi{constructor(t=new Tt,e=new Tt,i=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Tt){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Mr(t,s.x,r.x,o.x),Mr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class F0 extends hi{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Mr(t,s.x,r.x,o.x),Mr(t,s.y,r.y,o.y),Mr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pd extends hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(zc(a,l.x,c.x,h.x,f.x),zc(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}}var na=Object.freeze({__proto__:null,ArcCurve:Wu,CatmullRomCurve3:fa,CubicBezierCurve:dd,CubicBezierCurve3:Qu,EllipseCurve:N0,LineCurve:fd,LineCurve3:ju,QuadraticBezierCurve:ud,QuadraticBezierCurve3:F0,SplineCurve:pd});class tp extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new na[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new na[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class kc extends tp{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new fd(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new ud(this.currentPoint.clone(),new Tt(t,e),new Tt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new dd(this.currentPoint.clone(),new Tt(t,e),new Tt(i,s),new Tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new pd(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const c=new N0(t,e,i,s,r,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ai extends kc{constructor(t){super(t),this.uuid=us(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new kc().fromJSON(s))}return this}}function ep(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=md(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=op(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let d=e;d<s;d+=e){const u=n[d],m=n[d+1];u<a&&(a=u),m<l&&(l=m),u>h&&(h=u),m>f&&(f=m)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Ir(r,o,e,a,l,c,0),o}function md(n,t,e,i,s){let r;if(s===vp(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Bc(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Bc(o/i|0,n[o],n[o+1],r);return r&&Gs(r,r.next)&&(Ur(r),r=r.next),r}function ds(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Gs(e,e.next)||He(e.prev,e,e.next)===0)){if(Ur(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ir(n,t,e,i,s,r,o){if(!n)return;!o&&r&&dp(n,i,s,r);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?ip(n,i,s,r):np(n)){t.push(l.i,n.i,c.i),Ur(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=sp(ds(n),t),Ir(n,t,e,i,s,r,2)):o===2&&rp(n,t,e,i,s,r):Ir(ds(n),t,e,i,s,r,1);break}}}function np(n){const t=n.prev,e=n,i=n.next;if(He(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),d=Math.max(s,r,o),u=Math.max(a,l,c);let m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=u&&pr(s,a,r,l,o,c,m.x,m.y)&&He(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ip(n,t,e,i){const s=n.prev,r=n,o=n.next;if(He(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,d=o.y,u=Math.min(a,l,c),m=Math.min(h,f,d),S=Math.max(a,l,c),v=Math.max(h,f,d),p=jl(u,m,t,e,i),_=jl(S,v,t,e,i);let M=n.prevZ,g=n.nextZ;for(;M&&M.z>=p&&g&&g.z<=_;){if(M.x>=u&&M.x<=S&&M.y>=m&&M.y<=v&&M!==s&&M!==o&&pr(a,h,l,f,c,d,M.x,M.y)&&He(M.prev,M,M.next)>=0||(M=M.prevZ,g.x>=u&&g.x<=S&&g.y>=m&&g.y<=v&&g!==s&&g!==o&&pr(a,h,l,f,c,d,g.x,g.y)&&He(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;M&&M.z>=p;){if(M.x>=u&&M.x<=S&&M.y>=m&&M.y<=v&&M!==s&&M!==o&&pr(a,h,l,f,c,d,M.x,M.y)&&He(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;g&&g.z<=_;){if(g.x>=u&&g.x<=S&&g.y>=m&&g.y<=v&&g!==s&&g!==o&&pr(a,h,l,f,c,d,g.x,g.y)&&He(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function sp(n,t){let e=n;do{const i=e.prev,s=e.next.next;!Gs(i,s)&&vd(i,e,e.next,s)&&Nr(i,s)&&Nr(s,i)&&(t.push(i.i,e.i,s.i),Ur(e),Ur(e.next),e=n=s),e=e.next}while(e!==n);return ds(e)}function rp(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&pp(o,a)){let l=xd(o,a);o=ds(o,o.next),l=ds(l,l.next),Ir(o,t,e,i,s,r,0),Ir(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function op(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=md(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(up(c))}s.sort(ap);for(let r=0;r<s.length;r++)e=lp(s[r],e);return e}function ap(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function lp(n,t){const e=cp(n,t);if(!e)return t;const i=xd(e,n);return ds(i,i.next),ds(e,e.next)}function cp(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(Gs(n,e))return e;do{if(Gs(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&gd(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){const f=Math.abs(s-e.y)/(i-e.x);Nr(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&hp(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function hp(n,t){return He(n.prev,n,t.prev)<0&&He(t.next,n,n.next)<0}function dp(n,t,e,i){let s=n;do s.z===0&&(s.z=jl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,fp(s)}function fp(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function jl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function up(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function gd(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function pr(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&gd(n,t,e,i,s,r,o,a)}function pp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!mp(n,t)&&(Nr(n,t)&&Nr(t,n)&&gp(n,t)&&(He(n.prev,n,t.prev)||He(n,t.prev,t))||Gs(n,t)&&He(n.prev,n,n.next)>0&&He(t.prev,t,t.next)>0)}function He(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Gs(n,t){return n.x===t.x&&n.y===t.y}function vd(n,t,e,i){const s=_o(He(n,t,e)),r=_o(He(n,t,i)),o=_o(He(e,i,n)),a=_o(He(e,i,t));return!!(s!==r&&o!==a||s===0&&xo(n,e,t)||r===0&&xo(n,i,t)||o===0&&xo(e,n,i)||a===0&&xo(e,t,i))}function xo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function _o(n){return n>0?1:n<0?-1:0}function mp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&vd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Nr(n,t){return He(n.prev,n,n.next)<0?He(n,t,n.next)>=0&&He(n,n.prev,t)>=0:He(n,t,n.prev)<0||He(n,n.next,t)<0}function gp(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function xd(n,t){const e=t0(n.i,n.x,n.y),i=t0(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Bc(n,t,e,i){const s=t0(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ur(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function t0(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vp(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class xp{static triangulate(t,e,i=2){return ep(t,e,i)}}class ri{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return ri.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Gc(t),Hc(i,t);let o=t.length;e.forEach(Gc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Hc(i,e[l]);const a=xp.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Gc(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Hc(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Ri extends Pe{constructor(t=new Ai([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:_p;let M,g=!1,y,w,x,b;if(p){M=p.getSpacedPoints(h),g=!0,d=!1;const ft=p.isCatmullRomCurve3?p.closed:!1;y=p.computeFrenetFrames(h,ft),w=new N,x=new N,b=new N}d||(v=0,u=0,m=0,S=0);const A=a.extractPoints(c);let R=A.shape;const P=A.holes;if(!ri.isClockWise(R)){R=R.reverse();for(let ft=0,St=P.length;ft<St;ft++){const At=P[ft];ri.isClockWise(At)&&(P[ft]=At.reverse())}}function z(ft){const At=10000000000000001e-36;let zt=ft[0];for(let Lt=1;Lt<=ft.length;Lt++){const Qt=Lt%ft.length,Gt=ft[Qt],le=Gt.x-zt.x,ce=Gt.y-zt.y,fe=le*le+ce*ce,W=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(zt.x),Math.abs(zt.y)),Le=At*W*W;if(fe<=Le){ft.splice(Qt,1),Lt--;continue}zt=Gt}}z(R),P.forEach(z);const L=P.length,O=R;for(let ft=0;ft<L;ft++){const St=P[ft];R=R.concat(St)}function G(ft,St,At){return St||Se("ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(St,At)}const H=R.length;function et(ft,St,At){let zt,Lt,Qt;const Gt=ft.x-St.x,le=ft.y-St.y,ce=At.x-ft.x,fe=At.y-ft.y,W=Gt*Gt+le*le,Le=Gt*fe-le*ce;if(Math.abs(Le)>Number.EPSILON){const oe=Math.sqrt(W),st=Math.sqrt(ce*ce+fe*fe),Y=St.x-le/oe,Rt=St.y+Gt/oe,vt=At.x-fe/st,ht=At.y+ce/st,D=((vt-Y)*fe-(ht-Rt)*ce)/(Gt*fe-le*ce);zt=Y+Gt*D-ft.x,Lt=Rt+le*D-ft.y;const T=zt*zt+Lt*Lt;if(T<=2)return new Tt(zt,Lt);Qt=Math.sqrt(T/2)}else{let oe=!1;Gt>Number.EPSILON?ce>Number.EPSILON&&(oe=!0):Gt<-Number.EPSILON?ce<-Number.EPSILON&&(oe=!0):Math.sign(le)===Math.sign(fe)&&(oe=!0),oe?(zt=-le,Lt=Gt,Qt=Math.sqrt(W)):(zt=Gt,Lt=le,Qt=Math.sqrt(W/2))}return new Tt(zt/Qt,Lt/Qt)}const U=[];for(let ft=0,St=O.length,At=St-1,zt=ft+1;ft<St;ft++,At++,zt++)At===St&&(At=0),zt===St&&(zt=0),U[ft]=et(O[ft],O[At],O[zt]);const F=[];let k,$=U.concat();for(let ft=0,St=L;ft<St;ft++){const At=P[ft];k=[];for(let zt=0,Lt=At.length,Qt=Lt-1,Gt=zt+1;zt<Lt;zt++,Qt++,Gt++)Qt===Lt&&(Qt=0),Gt===Lt&&(Gt=0),k[zt]=et(At[zt],At[Qt],At[Gt]);F.push(k),$=$.concat(k)}let at;if(v===0)at=ri.triangulateShape(O,P);else{const ft=[],St=[];for(let At=0;At<v;At++){const zt=At/v,Lt=u*Math.cos(zt*Math.PI/2),Qt=m*Math.sin(zt*Math.PI/2)+S;for(let Gt=0,le=O.length;Gt<le;Gt++){const ce=G(O[Gt],U[Gt],Qt);Pt(ce.x,ce.y,-Lt),zt===0&&ft.push(ce)}for(let Gt=0,le=L;Gt<le;Gt++){const ce=P[Gt];k=F[Gt];const fe=[];for(let W=0,Le=ce.length;W<Le;W++){const oe=G(ce[W],k[W],Qt);Pt(oe.x,oe.y,-Lt),zt===0&&fe.push(oe)}zt===0&&St.push(fe)}}at=ri.triangulateShape(ft,St)}const V=at.length,ot=m+S;for(let ft=0;ft<H;ft++){const St=d?G(R[ft],$[ft],ot):R[ft];g?(x.copy(y.normals[0]).multiplyScalar(St.x),w.copy(y.binormals[0]).multiplyScalar(St.y),b.copy(M[0]).add(x).add(w),Pt(b.x,b.y,b.z)):Pt(St.x,St.y,0)}for(let ft=1;ft<=h;ft++)for(let St=0;St<H;St++){const At=d?G(R[St],$[St],ot):R[St];g?(x.copy(y.normals[ft]).multiplyScalar(At.x),w.copy(y.binormals[ft]).multiplyScalar(At.y),b.copy(M[ft]).add(x).add(w),Pt(b.x,b.y,b.z)):Pt(At.x,At.y,f/h*ft)}for(let ft=v-1;ft>=0;ft--){const St=ft/v,At=u*Math.cos(St*Math.PI/2),zt=m*Math.sin(St*Math.PI/2)+S;for(let Lt=0,Qt=O.length;Lt<Qt;Lt++){const Gt=G(O[Lt],U[Lt],zt);Pt(Gt.x,Gt.y,f+At)}for(let Lt=0,Qt=P.length;Lt<Qt;Lt++){const Gt=P[Lt];k=F[Lt];for(let le=0,ce=Gt.length;le<ce;le++){const fe=G(Gt[le],k[le],zt);g?Pt(fe.x,fe.y+M[h-1].y,M[h-1].x+At):Pt(fe.x,fe.y,f+At)}}}K(),yt();function K(){const ft=s.length/3;if(d){let St=0,At=H*St;for(let zt=0;zt<V;zt++){const Lt=at[zt];te(Lt[2]+At,Lt[1]+At,Lt[0]+At)}St=h+v*2,At=H*St;for(let zt=0;zt<V;zt++){const Lt=at[zt];te(Lt[0]+At,Lt[1]+At,Lt[2]+At)}}else{for(let St=0;St<V;St++){const At=at[St];te(At[2],At[1],At[0])}for(let St=0;St<V;St++){const At=at[St];te(At[0]+H*h,At[1]+H*h,At[2]+H*h)}}i.addGroup(ft,s.length/3-ft,0)}function yt(){const ft=s.length/3;let St=0;dt(O,St),St+=O.length;for(let At=0,zt=P.length;At<zt;At++){const Lt=P[At];dt(Lt,St),St+=Lt.length}i.addGroup(ft,s.length/3-ft,1)}function dt(ft,St){let At=ft.length;for(;--At>=0;){const zt=At;let Lt=At-1;Lt<0&&(Lt=ft.length-1);for(let Qt=0,Gt=h+v*2;Qt<Gt;Qt++){const le=H*Qt,ce=H*(Qt+1),fe=St+zt+le,W=St+Lt+le,Le=St+Lt+ce,oe=St+zt+ce;Bt(fe,W,Le,oe)}}}function Pt(ft,St,At){l.push(ft),l.push(St),l.push(At)}function te(ft,St,At){Yt(ft),Yt(St),Yt(At);const zt=s.length/3,Lt=_.generateTopUV(i,s,zt-3,zt-2,zt-1);ie(Lt[0]),ie(Lt[1]),ie(Lt[2])}function Bt(ft,St,At,zt){Yt(ft),Yt(St),Yt(zt),Yt(St),Yt(At),Yt(zt);const Lt=s.length/3,Qt=_.generateSideWallUV(i,s,Lt-6,Lt-3,Lt-2,Lt-1);ie(Qt[0]),ie(Qt[1]),ie(Qt[3]),ie(Qt[1]),ie(Qt[2]),ie(Qt[3])}function Yt(ft){s.push(l[ft*3+0]),s.push(l[ft*3+1]),s.push(l[ft*3+2])}function ie(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Mp(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new na[s.type]().fromJSON(s)),new Ri(i,t.options)}}const _p={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Tt(r,o),new Tt(a,l),new Tt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],d=t[s*3],u=t[s*3+1],m=t[s*3+2],S=t[r*3],v=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Tt(o,1-l),new Tt(c,1-f),new Tt(d,1-m),new Tt(S,1-p)]:[new Tt(a,1-l),new Tt(h,1-f),new Tt(u,1-m),new Tt(v,1-p)]}};function Mp(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ua extends I0{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ua(t.radius,t.detail)}}class je extends Pe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,d=e/l,u=[],m=[],S=[],v=[];for(let p=0;p<h;p++){const _=p*d-o;for(let M=0;M<c;M++){const g=M*f-r;m.push(g,-_,0),S.push(0,0,1),v.push(M/a),v.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){const M=_+c*p,g=_+c*(p+1),y=_+1+c*(p+1),w=_+1+c*p;u.push(M,g,w),u.push(g,y,w)}this.setIndex(u),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(S,3)),this.setAttribute("uv",new Kt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new je(t.width,t.height,t.widthSegments,t.heightSegments)}}class O0 extends Pe{constructor(t=new Ai([new Tt(0,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Kt(s,3)),this.setAttribute("normal",new Kt(r,3)),this.setAttribute("uv",new Kt(o,2));function c(h){const f=s.length/3,d=h.extractPoints(e);let u=d.shape;const m=d.holes;ri.isClockWise(u)===!1&&(u=u.reverse());for(let v=0,p=m.length;v<p;v++){const _=m[v];ri.isClockWise(_)===!0&&(m[v]=_.reverse())}const S=ri.triangulateShape(u,m);for(let v=0,p=m.length;v<p;v++){const _=m[v];u=u.concat(_)}for(let v=0,p=u.length;v<p;v++){const _=u[v];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let v=0,p=S.length;v<p;v++){const _=S[v],M=_[0]+f,g=_[1]+f,y=_[2]+f;i.push(M,g,y),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return yp(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}return new O0(i,t.curveSegments)}}function yp(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class li extends Pe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],f=new N,d=new N,u=[],m=[],S=[],v=[];for(let p=0;p<=i;p++){const _=[],M=p/i,g=o+M*a,y=t*Math.cos(g),w=Math.sqrt(t*t-y*y);let x=0;p===0&&o===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){const A=b/e,R=s+A*r;f.x=-w*Math.cos(R),f.y=y,f.z=w*Math.sin(R),m.push(f.x,f.y,f.z),d.copy(f).normalize(),S.push(d.x,d.y,d.z),v.push(A+x,1-M),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){const M=h[p][_+1],g=h[p][_],y=h[p+1][_],w=h[p+1][_+1];(p!==0||o>0)&&u.push(M,g,w),(p!==i-1||l<Math.PI)&&u.push(g,y,w)}this.setIndex(u),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(S,3)),this.setAttribute("uv",new Kt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new li(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Nn extends Pe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],h=[],f=[],d=new N,u=new N,m=new N;for(let S=0;S<=i;S++){const v=o+S/i*a;for(let p=0;p<=s;p++){const _=p/s*r;u.x=(t+e*Math.cos(v))*Math.cos(_),u.y=(t+e*Math.cos(v))*Math.sin(_),u.z=e*Math.sin(v),c.push(u.x,u.y,u.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),m.subVectors(u,d).normalize(),h.push(m.x,m.y,m.z),f.push(p/s),f.push(S/i)}}for(let S=1;S<=i;S++)for(let v=1;v<=s;v++){const p=(s+1)*S+v-1,_=(s+1)*(S-1)+v-1,M=(s+1)*(S-1)+v,g=(s+1)*S+v;l.push(p,_,g),l.push(_,M,g)}this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Hs extends Pe{constructor(t=new F0(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new N,l=new N,c=new Tt;let h=new N;const f=[],d=[],u=[],m=[];S(),this.setIndex(m),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(u,2));function S(){for(let M=0;M<e;M++)v(M);v(r===!1?e:0),_(),p()}function v(M){h=t.getPointAt(M/e,h);const g=o.normals[M],y=o.binormals[M];for(let w=0;w<=s;w++){const x=w/s*Math.PI*2,b=Math.sin(x),A=-Math.cos(x);l.x=A*g.x+b*y.x,l.y=A*g.y+b*y.y,l.z=A*g.z+b*y.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let g=1;g<=s;g++){const y=(s+1)*(M-1)+(g-1),w=(s+1)*M+(g-1),x=(s+1)*M+g,b=(s+1)*(M-1)+g;m.push(y,w,b),m.push(w,x,b)}}function _(){for(let M=0;M<=e;M++)for(let g=0;g<=s;g++)c.x=M/e,c.y=g/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Hs(new na[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Sp extends ci{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new bt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}function Vs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(Vc(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Vc(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function xn(n){const t={};for(let e=0;e<n.length;e++){const i=Vs(n[e]);for(const s in i)t[s]=i[s]}return t}function Vc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function bp(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function _d(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}const Gi={clone:Vs,merge:xn};var wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ke extends ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wp,this.fragmentShader=Ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=bp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new bt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Tt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ze().fromArray(s.value);break;case"m3":this.uniforms[i].value=new he().fromArray(s.value);break;case"m4":this.uniforms[i].value=new re().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Md extends ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Re extends ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pr,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ia extends Re{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Tp extends ci{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pr,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class Ei extends ci{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pr,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=f0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ap extends ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Rp extends ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Br extends We{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class sa extends Br{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const $a=new re,Wc=new N,Xc=new N;class z0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Wc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wc),Xc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){$a.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix($a,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Dr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply($a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Mo=new N,yo=new Ci,Qn=new N;class yd extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Mo,yo,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,yo,Qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Mo,yo,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,yo,Qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Oi=new N,qc=new Tt,Yc=new Tt;class Qe extends yd{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,qc,Yc),e.subVectors(Yc,qc)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(xr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Cp extends z0{constructor(){super(new Qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=Bs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class Pp extends Br{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Cp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class Dp extends z0{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0}}class k0 extends Br{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Dp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class $s extends yd{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Lp extends z0{constructor(){super(new $s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ws extends Br{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new Lp}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Es=-90,Ts=1;class e0 extends We{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Qe(Es,Ts,t,e);s.layers=this.layers,this.add(s);const r=new Qe(Es,Ts,t,e);r.layers=this.layers,this.add(r);const o=new Qe(Es,Ts,t,e);o.layers=this.layers,this.add(o);const a=new Qe(Es,Ts,t,e);a.layers=this.layers,this.add(a);const l=new Qe(Es,Ts,t,e);l.layers=this.layers,this.add(l);const c=new Qe(Es,Ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Dr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=S,t.setRenderTarget(i,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Ip extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class Np{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Up.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Up(){this._document.hidden===!1&&this.reset()}const $c=new re;class Fp{constructor(t,e,i=0,s=1/0){this.ray=new da(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new A0,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Se("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $c.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($c),this}intersectObject(t,e=!0,i=[]){return n0(t,this,i,e),i.sort(Zc),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)n0(t[s],this,i,e);return i.sort(Zc),i}}function Zc(n,t){return n.distance-t.distance}function n0(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)n0(r[o],t,e,!0)}}function Jc(n,t,e,i){const s=Op(i);switch(e){case $h:return n*t;case y0:return n*t/s.components*s.byteLength;case ha:return n*t/s.components*s.byteLength;case cs:return n*t*2/s.components*s.byteLength;case S0:return n*t*2/s.components*s.byteLength;case Zh:return n*t*3/s.components*s.byteLength;case Fn:return n*t*4/s.components*s.byteLength;case b0:return n*t*4/s.components*s.byteLength;case ko:case Bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Go:case Ho:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bl:case El:return Math.max(n,16)*Math.max(t,8)/4;case Sl:case wl:return Math.max(n,8)*Math.max(t,8)/2;case Tl:case Al:case Cl:case Pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Rl:case Zo:case Dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case zl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case kl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ql:case Yl:case $l:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Zl:case Jl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Jo:case Kl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Op(n){switch(n){case bn:case Wh:return{byteLength:1,components:1};case ks:case Xh:case Mn:return{byteLength:2,components:1};case _0:case M0:return{byteLength:2,components:4};case ai:case x0:case qn:return{byteLength:4,components:1};case qh:case Yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:h0}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=h0);function Sd(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function zp(n){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){const m=f[d],S=f[u];S.start<=m.start+m.count+1?m.count=Math.max(m.count,S.start+S.count-m.start):(++d,f[d]=S)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){const S=f[u];n.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bp=`#ifdef USE_ALPHAHASH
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
#endif`,Gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xp=`#ifdef USE_AOMAP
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
#endif`,qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yp=`#ifdef USE_BATCHING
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
#endif`,$p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qp=`#ifdef USE_IRIDESCENCE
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
#endif`,jp=`#ifdef USE_BUMPMAP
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
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lm=`#define PI 3.141592653589793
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
} // validated`,cm=`vec3 transformedNormal = objectNormal;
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
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gm=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Em=`#ifdef USE_GRADIENTMAP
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
}`,Tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cm=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Pm=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Dm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Um=`PhysicalMaterial material;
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
#endif`,Fm=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Om=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,zm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,km=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ym=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$m=`#if defined( USE_POINTS_UV )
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
#endif`,Zm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qm=`#if defined( USE_MORPHCOLORS )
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
#endif`,jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`#ifdef USE_MORPHTARGETS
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
#endif`,eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ag=`#ifdef USE_NORMALMAP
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
#endif`,lg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ug=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bg=`float getShadowMask() {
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
}`,wg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Eg=`#ifdef USE_SKINNING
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
#endif`,Tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Ig=`#ifdef USE_TRANSMISSION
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kg=`uniform sampler2D t2D;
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`#include <common>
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
}`,Xg=`#if DEPTH_PACKING == 3200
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
}`,qg=`#define DISTANCE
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
}`,Yg=`#define DISTANCE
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`uniform float scale;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,Qg=`#include <common>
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
}`,jg=`uniform vec3 diffuse;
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
}`,t1=`#define LAMBERT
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
}`,e1=`#define LAMBERT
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
}`,n1=`#define MATCAP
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
}`,i1=`#define MATCAP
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
}`,s1=`#define NORMAL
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
}`,r1=`#define NORMAL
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
}`,o1=`#define PHONG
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
}`,a1=`#define PHONG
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
}`,l1=`#define STANDARD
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
}`,c1=`#define STANDARD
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
}`,h1=`#define TOON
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
}`,d1=`#define TOON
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
}`,f1=`uniform float size;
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
}`,u1=`uniform vec3 diffuse;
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
}`,p1=`#include <common>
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
}`,m1=`uniform vec3 color;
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
}`,g1=`uniform float rotation;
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
}`,v1=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:kp,alphahash_pars_fragment:Bp,alphamap_fragment:Gp,alphamap_pars_fragment:Hp,alphatest_fragment:Vp,alphatest_pars_fragment:Wp,aomap_fragment:Xp,aomap_pars_fragment:qp,batching_pars_vertex:Yp,batching_vertex:$p,begin_vertex:Zp,beginnormal_vertex:Jp,bsdfs:Kp,iridescence_fragment:Qp,bumpmap_pars_fragment:jp,clipping_planes_fragment:tm,clipping_planes_pars_fragment:em,clipping_planes_pars_vertex:nm,clipping_planes_vertex:im,color_fragment:sm,color_pars_fragment:rm,color_pars_vertex:om,color_vertex:am,common:lm,defaultnormal_vertex:cm,displacementmap_pars_vertex:hm,displacementmap_vertex:dm,emissivemap_fragment:fm,emissivemap_pars_fragment:um,colorspace_fragment:pm,colorspace_pars_fragment:mm,envmap_fragment:gm,envmap_common_pars_fragment:vm,envmap_pars_fragment:xm,envmap_pars_vertex:_m,envmap_physical_pars_fragment:Pm,envmap_vertex:Mm,fog_vertex:ym,fog_pars_vertex:Sm,fog_fragment:bm,fog_pars_fragment:wm,gradientmap_pars_fragment:Em,lightmap_pars_fragment:Tm,lights_lambert_fragment:Am,lights_lambert_pars_fragment:Rm,lights_pars_begin:Cm,lights_toon_fragment:Dm,lights_toon_pars_fragment:Lm,lights_phong_fragment:Im,lights_phong_pars_fragment:Nm,lights_physical_fragment:Um,lights_physical_pars_fragment:Fm,lights_fragment_begin:Om,lights_fragment_maps:zm,lights_fragment_end:km,lightprobes_pars_fragment:Bm,logdepthbuf_fragment:Gm,logdepthbuf_pars_fragment:Hm,logdepthbuf_pars_vertex:Vm,logdepthbuf_vertex:Wm,map_fragment:Xm,map_pars_fragment:qm,map_particle_fragment:Ym,map_particle_pars_fragment:$m,metalnessmap_fragment:Zm,metalnessmap_pars_fragment:Jm,morphinstance_vertex:Km,morphcolor_vertex:Qm,morphnormal_vertex:jm,morphtarget_pars_vertex:tg,morphtarget_vertex:eg,normal_fragment_begin:ng,normal_fragment_maps:ig,normal_pars_fragment:sg,normal_pars_vertex:rg,normal_vertex:og,normalmap_pars_fragment:ag,clearcoat_normal_fragment_begin:lg,clearcoat_normal_fragment_maps:cg,clearcoat_pars_fragment:hg,iridescence_pars_fragment:dg,opaque_fragment:fg,packing:ug,premultiplied_alpha_fragment:pg,project_vertex:mg,dithering_fragment:gg,dithering_pars_fragment:vg,roughnessmap_fragment:xg,roughnessmap_pars_fragment:_g,shadowmap_pars_fragment:Mg,shadowmap_pars_vertex:yg,shadowmap_vertex:Sg,shadowmask_pars_fragment:bg,skinbase_vertex:wg,skinning_pars_vertex:Eg,skinning_vertex:Tg,skinnormal_vertex:Ag,specularmap_fragment:Rg,specularmap_pars_fragment:Cg,tonemapping_fragment:Pg,tonemapping_pars_fragment:Dg,transmission_fragment:Lg,transmission_pars_fragment:Ig,uv_pars_fragment:Ng,uv_pars_vertex:Ug,uv_vertex:Fg,worldpos_vertex:Og,background_vert:zg,background_frag:kg,backgroundCube_vert:Bg,backgroundCube_frag:Gg,cube_vert:Hg,cube_frag:Vg,depth_vert:Wg,depth_frag:Xg,distance_vert:qg,distance_frag:Yg,equirect_vert:$g,equirect_frag:Zg,linedashed_vert:Jg,linedashed_frag:Kg,meshbasic_vert:Qg,meshbasic_frag:jg,meshlambert_vert:t1,meshlambert_frag:e1,meshmatcap_vert:n1,meshmatcap_frag:i1,meshnormal_vert:s1,meshnormal_frag:r1,meshphong_vert:o1,meshphong_frag:a1,meshphysical_vert:l1,meshphysical_frag:c1,meshtoon_vert:h1,meshtoon_frag:d1,points_vert:f1,points_frag:u1,shadow_vert:p1,shadow_frag:m1,sprite_vert:g1,sprite_frag:v1},Ot={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},ii={basic:{uniforms:xn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:xn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:xn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:xn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:xn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new bt(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:xn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:xn([Ot.points,Ot.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:xn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:xn([Ot.common,Ot.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:xn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:xn([Ot.sprite,Ot.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:xn([Ot.common,Ot.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:xn([Ot.lights,Ot.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};ii.physical={uniforms:xn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new he},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};const So={r:0,b:0,g:0},x1=new re,bd=new he;bd.set(-1,0,0,0,1,0,0,0,1);function _1(n,t,e,i,s,r){const o=new bt(0);let a=s===!0?0:1,l,c,h=null,f=0,d=null;function u(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){const g=_.backgroundBlurriness>0;M=t.get(M,g)}return M}function m(_){let M=!1;const g=u(_);g===null?v(o,a):g&&g.isColor&&(v(g,1),M=!0);const y=n.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(_,M){const g=u(M);g&&g.isCubeTexture?(c===void 0&&(c=new pt(new Ne(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:Vs(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(x1.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bd),c.material.toneMapped=Me.getTransfer(g.colorSpace)!==Te,(h!==g||f!==g.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new pt(new je(2,2),new ke({name:"BackgroundMaterial",uniforms:Vs(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Me.getTransfer(g.colorSpace)!==Te,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function v(_,M){_.getRGB(So,_d(n)),e.buffers.color.setClear(So.r,So.g,So.b,M,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),a=M,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,v(o,a)},render:m,addToRenderList:S,dispose:p}}function M1(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(P,I,z,L,O){let G=!1;const H=f(P,L,z,I);r!==H&&(r=H,c(r.object)),G=u(P,L,z,O),G&&m(P,L,z,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,g(P,I,z,L),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function f(P,I,z,L){const O=L.wireframe===!0;let G=i[I.id];G===void 0&&(G={},i[I.id]=G);const H=P.isInstancedMesh===!0?P.id:0;let et=G[H];et===void 0&&(et={},G[H]=et);let U=et[z.id];U===void 0&&(U={},et[z.id]=U);let F=U[O];return F===void 0&&(F=d(l()),U[O]=F),F}function d(P){const I=[],z=[],L=[];for(let O=0;O<e;O++)I[O]=0,z[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:L,object:P,attributes:{},index:null}}function u(P,I,z,L){const O=r.attributes,G=I.attributes;let H=0;const et=z.getAttributes();for(const U in et)if(et[U].location>=0){const k=O[U];let $=G[U];if($===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),k===void 0||k.attribute!==$||$&&k.data!==$.data)return!0;H++}return r.attributesNum!==H||r.index!==L}function m(P,I,z,L){const O={},G=I.attributes;let H=0;const et=z.getAttributes();for(const U in et)if(et[U].location>=0){let k=G[U];k===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(k=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(k=P.instanceColor));const $={};$.attribute=k,k&&k.data&&($.data=k.data),O[U]=$,H++}r.attributes=O,r.attributesNum=H,r.index=L}function S(){const P=r.newAttributes;for(let I=0,z=P.length;I<z;I++)P[I]=0}function v(P){p(P,0)}function p(P,I){const z=r.newAttributes,L=r.enabledAttributes,O=r.attributeDivisors;z[P]=1,L[P]===0&&(n.enableVertexAttribArray(P),L[P]=1),O[P]!==I&&(n.vertexAttribDivisor(P,I),O[P]=I)}function _(){const P=r.newAttributes,I=r.enabledAttributes;for(let z=0,L=I.length;z<L;z++)I[z]!==P[z]&&(n.disableVertexAttribArray(z),I[z]=0)}function M(P,I,z,L,O,G,H){H===!0?n.vertexAttribIPointer(P,I,z,O,G):n.vertexAttribPointer(P,I,z,L,O,G)}function g(P,I,z,L){S();const O=L.attributes,G=z.getAttributes(),H=I.defaultAttributeValues;for(const et in G){const U=G[et];if(U.location>=0){let F=O[et];if(F===void 0&&(et==="instanceMatrix"&&P.instanceMatrix&&(F=P.instanceMatrix),et==="instanceColor"&&P.instanceColor&&(F=P.instanceColor)),F!==void 0){const k=F.normalized,$=F.itemSize,at=t.get(F);if(at===void 0)continue;const V=at.buffer,ot=at.type,K=at.bytesPerElement,yt=ot===n.INT||ot===n.UNSIGNED_INT||F.gpuType===x0;if(F.isInterleavedBufferAttribute){const dt=F.data,Pt=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,te=F.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Bt=0;Bt<U.locationSize;Bt++)p(U.location+Bt,dt.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Bt=0;Bt<U.locationSize;Bt++)v(U.location+Bt);n.bindBuffer(n.ARRAY_BUFFER,V);for(let Bt=0;Bt<U.locationSize;Bt++)M(U.location+Bt,$/U.locationSize,ot,k,Pt*K,(te+$/U.locationSize*Bt)*K,yt)}else{if(F.isInstancedBufferAttribute){for(let dt=0;dt<U.locationSize;dt++)p(U.location+dt,F.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let dt=0;dt<U.locationSize;dt++)v(U.location+dt);n.bindBuffer(n.ARRAY_BUFFER,V);for(let dt=0;dt<U.locationSize;dt++)M(U.location+dt,$/U.locationSize,ot,k,$*K,$/U.locationSize*dt*K,yt)}}else if(H!==void 0){const k=H[et];if(k!==void 0)switch(k.length){case 2:n.vertexAttrib2fv(U.location,k);break;case 3:n.vertexAttrib3fv(U.location,k);break;case 4:n.vertexAttrib4fv(U.location,k);break;default:n.vertexAttrib1fv(U.location,k)}}}}_()}function y(){A();for(const P in i){const I=i[P];for(const z in I){const L=I[z];for(const O in L){const G=L[O];for(const H in G)h(G[H].object),delete G[H];delete L[O]}}delete i[P]}}function w(P){if(i[P.id]===void 0)return;const I=i[P.id];for(const z in I){const L=I[z];for(const O in L){const G=L[O];for(const H in G)h(G[H].object),delete G[H];delete L[O]}}delete i[P.id]}function x(P){for(const I in i){const z=i[I];for(const L in z){const O=z[L];if(O[P.id]===void 0)continue;const G=O[P.id];for(const H in G)h(G[H].object),delete G[H];delete O[P.id]}}}function b(P){for(const I in i){const z=i[I],L=P.isInstancedMesh===!0?P.id:0,O=z[L];if(O!==void 0){for(const G in O){const H=O[G];for(const et in H)h(H[et].object),delete H[et];delete O[G]}delete z[L],Object.keys(z).length===0&&delete i[I]}}}function A(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:R,dispose:y,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:S,enableAttribute:v,disableUnusedAttributes:_}}function y1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function S1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Fn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const b=x===Mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==bn&&x!==qn&&!b&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:S,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:g,maxSamples:y,samples:w}}function b1(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new In,a=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){const m=f.clippingPlanes,S=f.clipIntersection,v=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!v)r?h(null):c();else{const _=r?0:i,M=_*4;let g=p.clippingState||null;l.value=g,g=h(m,d,M,u);for(let y=0;y!==M;++y)g[y]=e[y];p.clippingState=g,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,m){const S=f!==null?f.length:0;let v=null;if(S!==0){if(v=l.value,m!==!0||v===null){const p=u+S*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(v===null||v.length<p)&&(v=new Float32Array(p));for(let M=0,g=u;M!==S;++M,g+=4)o.copy(f[M]).applyMatrix4(_,a),o.normal.toArray(v,g),v[g+3]=o.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,v}}class B0 extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ld(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ne(5,5,5),r=new ke({name:"CubemapFromEquirect",uniforms:Vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:_n});r.uniforms.tEquirect.value=e;const o=new pt(s,r),a=e.minFilter;return e.minFilter===Un&&(e.minFilter=mn),new e0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const Kc=256,w1=3,E1=20,wd=256,Ed=16,T1=3,A1=new N,R1=new bt;class Xs{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new e0(1,10,null),this._boxMesh=new pt(new Ne(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=A1}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(R1));const v=new e0(i,s,h);return v.position.copy(a),v.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=m,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Kc,td(t))}_fromTexture(t,e){t.mapping===zs||t.mapping===Cr?this._setSize(t.image.length===0?Kc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Qc(t,!1,!1),i=Math.log2(t)-w1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Qc(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===zs||t.mapping===Cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=th()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jc()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=C1(),this._integrationMaterial=P1());const e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ed);for(let o=0;o<=i;o++){const a=Xs.lodToRoughness(o,i);if(o>i-T1)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{const l=a>0?Math.log2(e)+.5*Math.log2(6/(wd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=D1());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}}function Qc(n,t,e){return new B0(n,{minFilter:Un,generateMipmaps:t,type:Mn,colorSpace:Ko,depthBuffer:e})}function Gr(n,t,e){return new ke({name:n,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:gn,blending:_n,depthTest:!1,depthWrite:!1})}function C1(){return Gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wd}u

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
	`)}function P1(){return Gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ed}},`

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
	`)}function D1(){return Gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E1}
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
	`)}function jc(){return Gr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function th(){return Gr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function L1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){const u=d.mapping;if(u===Ma||u===ya)if(t.has(d)){const m=t.get(d).texture;return a(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const S=new B0(m.height);return S.fromEquirectangularTexture(n,d),t.set(d,S),d.addEventListener("dispose",c),a(S.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const u=d.mapping,m=u===Ma||u===ya,S=u===zs||u===Cr;if(m||S){let v=e.get(d);const p=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Xs(n)),v=m?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),v.texture;if(v!==void 0)return v.texture;{const _=d.image;return m&&_&&_.height>0||S&&_&&l(_)?(i===null&&(i=new Xs(n)),v=m?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),d.addEventListener("dispose",h),v.texture):null}}}return d}function a(d,u){return u===Ma?d.mapping=zs:u===ya&&(d.mapping=Cr),d}function l(d){let u=0;const m=6;for(let S=0;S<m;S++)d[S]!==void 0&&u++;return u===m}function c(d){const u=d.target;u.removeEventListener("dispose",c);const m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function h(d){const u=d.target;u.removeEventListener("dispose",h);const m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function I1(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ns("WebGLRenderer: "+i+" extension not supported."),s}}}function N1(n,t,e,i){const s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(const v in m.attributes)t.remove(m.attributes[v]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);const S=r.get(m);S&&(t.remove(S),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),e.memory.geometries++),S}function h(m){const S=m.attributes;for(const v in S)t.update(S[v],n.ARRAY_BUFFER)}function f(m){const S=m.index,v=m.attributes.position;let p=0;if(v===void 0)return;const _=S!==null?S.array.length:v.array.length/3-1,M=v.count>=65535?od:rd,g=new M(Math.ceil(_/3)*6,1),y=g.array;if(S!==null){const x=S.array;p=S.version;for(let b=0,A=0;b<_;b+=3){const R=x[b+0],P=x[b+1],I=x[b+2];y[A++]=R,y[A++]=P,y[A++]=P,y[A++]=I,y[A++]=I,y[A++]=R}}else{p=v.version;for(let x=0,b=0;x<_;x+=3){const A=x+0,R=x+1,P=x+2;y[b++]=A,y[b++]=R,y[b++]=R,y[b++]=P,y[b++]=P,y[b++]=A}}g.version=p;const w=r.get(m);w&&t.remove(w),r.set(m,g)}function d(m){const S=r.get(m);if(S){const v=m.index;v!==null&&S.version<v.version&&f(m)}else f(m);return r.get(m)}function u(){for(const m in s){const S=s[m].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function U1(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,u){u!==0&&(n.drawElementsInstanced(i,d,r,f*o,u),e.update(d,i,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,u);let S=0;for(let v=0;v<u;v++)S+=d[v];e.update(S,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function F1(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Se("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function O1(n,t,e){const i=new WeakMap,s=new ze;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let A=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();const u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let M=0;u===!0&&(M=1),m===!0&&(M=2),S===!0&&(M=3);let g=a.attributes.position.count*M,y=1;g>t.maxTextureSize&&(y=Math.ceil(g/t.maxTextureSize),g=t.maxTextureSize);const w=new Float32Array(g*y*4*f),x=new id(w,g,y,f);x.type=qn,x.needsUpdate=!0;const b=M*4;for(let R=0;R<f;R++){const P=v[R],I=p[R],z=_[R],L=g*y*4*R;for(let O=0;O<P.count;O++){const G=O*b;u===!0&&(s.fromBufferAttribute(P,O),w[L+G+0]=s.x,w[L+G+1]=s.y,w[L+G+2]=s.z,w[L+G+3]=0),m===!0&&(s.fromBufferAttribute(I,O),w[L+G+4]=s.x,w[L+G+5]=s.y,w[L+G+6]=s.z,w[L+G+7]=0),S===!0&&(s.fromBufferAttribute(z,O),w[L+G+8]=s.x,w[L+G+9]=s.y,w[L+G+10]=s.z,w[L+G+11]=z.itemSize===4?s.w:1)}}d={count:f,texture:x,size:new Tt(g,y)},i.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let S=0;S<c.length;S++)u+=c[S];const m=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function z1(n,t,e,i,s){let r=new WeakMap;function o(c){const h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function a(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}const k1={[u0]:"LINEAR_TONE_MAPPING",[p0]:"REINHARD_TONE_MAPPING",[m0]:"CINEON_TONE_MAPPING",[as]:"ACES_FILMIC_TONE_MAPPING",[v0]:"AGX_TONE_MAPPING",[kr]:"NEUTRAL_TONE_MAPPING",[g0]:"CUSTOM_TONE_MAPPING"};function B1(n,t,e,i,s,r){const o=new cn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new Pe;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));const f=new Md({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new pt(h,f),u=new $s(-1,1,1,-1,0,1);let m=null,S=null,v=!1,p,_=null,M=[],g=!1;this.setSize=function(y,w){o.setSize(y,w),a!==null&&a.setSize(y,w),l!==null&&l.setSize(y,w);for(let x=0;x<M.length;x++){const b=M[x];b.setSize&&b.setSize(y,w)}},this.setEffects=function(y){M=y,g=M.length>0&&M[0].isRenderPass===!0;const w=o.width,x=o.height;M.length>0&&a===null&&(a=new cn(w,x,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new cn(w,x,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&M.some(A=>A.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new hs(w,x),r===!0&&(c.format=Si,c.type=ls)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let A=0;A<M.length;A++){const R=M[A];R.setSize&&R.setSize(w,x),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(y,w){if(v||y.toneMapping===bi&&M.length===0)return!1;if(_=w,w!==null){const x=w.width,b=w.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return g===!1&&y.setRenderTarget(o),p=y.toneMapping,y.toneMapping=bi,!0},this.hasRenderPass=function(){return g},this.end=function(y,w){y.toneMapping=p,v=!0;let x=o,b=a;for(let A=0;A<M.length;A++){const R=M[A];R.enabled!==!1&&(R.render(y,b,x,w),R.needsSwap!==!1&&(x=b,b=b===a?l:a))}if(m!==y.outputColorSpace||S!==y.toneMapping){m=y.outputColorSpace,S=y.toneMapping,f.defines={},Me.getTransfer(m)===Te&&(f.defines.SRGB_TRANSFER="");const A=k1[S];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,y.setRenderTarget(_),y.render(d,u),_=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}const Td=new ln,Ad=new hs(1,1),Rd=new cd(1),Cd=new id,Pd=new wu,Dd=new ld,eh=[],nh=[],ih=new Float32Array(16),sh=new Float32Array(9),rh=new Float32Array(4);function Zs(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=eh[s];if(r===void 0&&(r=new Float32Array(s),eh[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function tn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function en(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function pa(n,t){let e=nh[t];e===void 0&&(e=new Int32Array(t),nh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function G1(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function H1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2fv(this.addr,t),en(e,t)}}function V1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;n.uniform3fv(this.addr,t),en(e,t)}}function W1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4fv(this.addr,t),en(e,t)}}function X1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;rh.set(i),n.uniformMatrix2fv(this.addr,!1,rh),en(e,i)}}function q1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;sh.set(i),n.uniformMatrix3fv(this.addr,!1,sh),en(e,i)}}function Y1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;ih.set(i),n.uniformMatrix4fv(this.addr,!1,ih),en(e,i)}}function $1(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Z1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2iv(this.addr,t),en(e,t)}}function J1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3iv(this.addr,t),en(e,t)}}function K1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4iv(this.addr,t),en(e,t)}}function Q1(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function j1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2uiv(this.addr,t),en(e,t)}}function t2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3uiv(this.addr,t),en(e,t)}}function e2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4uiv(this.addr,t),en(e,t)}}function ma(n){return n.version===0&&(n.compareFunction=Qh,n.needsUpdate=!0),n}function n2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ma(Ad):r=Td,e.setTexture2D(t||r,s)}function i2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Pd,s)}function s2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ma(Rd):r=Dd,e.setTextureCube(t||r,s)}function r2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Cd,s)}function o2(n){switch(n){case 5126:return G1;case 35664:return H1;case 35665:return V1;case 35666:return W1;case 35674:return X1;case 35675:return q1;case 35676:return Y1;case 5124:case 35670:return $1;case 35667:case 35671:return Z1;case 35668:case 35672:return J1;case 35669:case 35673:return K1;case 5125:return Q1;case 36294:return j1;case 36295:return t2;case 36296:return e2;case 35678:case 36198:case 36298:case 36306:case 35682:return n2;case 35679:case 36299:case 36307:return i2;case 35680:case 36300:case 36308:case 36293:return s2;case 36289:case 36303:case 36311:case 36292:return r2}}function a2(n,t){n.uniform1fv(this.addr,t)}function l2(n,t){const e=Zs(t,this.size,2);n.uniform2fv(this.addr,e)}function c2(n,t){const e=Zs(t,this.size,3);n.uniform3fv(this.addr,e)}function h2(n,t){const e=Zs(t,this.size,4);n.uniform4fv(this.addr,e)}function d2(n,t){const e=Zs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function f2(n,t){const e=Zs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function u2(n,t){const e=Zs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function p2(n,t){n.uniform1iv(this.addr,t)}function m2(n,t){n.uniform2iv(this.addr,t)}function g2(n,t){n.uniform3iv(this.addr,t)}function v2(n,t){n.uniform4iv(this.addr,t)}function x2(n,t){n.uniform1uiv(this.addr,t)}function _2(n,t){n.uniform2uiv(this.addr,t)}function M2(n,t){n.uniform3uiv(this.addr,t)}function y2(n,t){n.uniform4uiv(this.addr,t)}function S2(n,t,e){const i=this.cache,s=t.length,r=pa(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=ma(Ad):o=Td;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function b2(n,t,e){const i=this.cache,s=t.length,r=pa(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Pd,r[o])}function w2(n,t,e){const i=this.cache,s=t.length,r=pa(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ma(Rd):o=Dd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function E2(n,t,e){const i=this.cache,s=t.length,r=pa(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Cd,r[o])}function T2(n){switch(n){case 5126:return a2;case 35664:return l2;case 35665:return c2;case 35666:return h2;case 35674:return d2;case 35675:return f2;case 35676:return u2;case 5124:case 35670:return p2;case 35667:case 35671:return m2;case 35668:case 35672:return g2;case 35669:case 35673:return v2;case 5125:return x2;case 36294:return _2;case 36295:return M2;case 36296:return y2;case 35678:case 36198:case 36298:case 36306:case 35682:return S2;case 35679:case 36299:case 36307:return b2;case 35680:case 36300:case 36308:case 36293:return w2;case 36289:case 36303:case 36311:case 36292:return E2}}class A2{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=o2(e.type)}}class R2{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=T2(e.type)}}class C2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Za=/(\w+)(\])?(\[|\.)?/g;function oh(n,t){n.seq.push(t),n.map[t.id]=t}function P2(n,t,e){const i=n.name,s=i.length;for(Za.lastIndex=0;;){const r=Za.exec(i),o=Za.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){oh(e,c===void 0?new A2(a,n,t):new R2(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new C2(a),oh(e,f)),e=f}}}class Vo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);P2(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function ah(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const D2=37297;let L2=0;function I2(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const lh=new he;function N2(n){Me._getMatrix(lh,Me.workingColorSpace,n);const t=`mat3( ${lh.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(n)){case Qo:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ch(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+I2(n.getShaderSource(t),a)}else return r}function U2(n,t){const e=N2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const F2={[u0]:"Linear",[p0]:"Reinhard",[m0]:"Cineon",[as]:"ACESFilmic",[v0]:"AgX",[kr]:"Neutral",[g0]:"Custom"};function O2(n,t){const e=F2[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const bo=new N;function z2(){Me.getLuminanceCoefficients(bo);const n=bo.x.toFixed(4),t=bo.y.toFixed(4),e=bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function B2(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function G2(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function mr(n){return n!==""}function hh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const H2=/^[ \t]*#include +<([\w\d./]+)>/gm;function i0(n){return n.replace(H2,V2)}function V2(n,t){const e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return i0(e)}const W2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fh(n){return n.replace(W2,X2)}function X2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uh(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const q2={[Is]:"SHADOWMAP_TYPE_PCF",[Ds]:"SHADOWMAP_TYPE_VSM"};function Y2(n){return q2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const $2={[Cr]:"ENVMAP_MODE_REFRACTION"};function Z2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":$2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const J2={[f0]:"ENVMAP_BLENDING_MULTIPLY",[Hf]:"ENVMAP_BLENDING_MIX",[Vf]:"ENVMAP_BLENDING_ADD"};function K2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":J2[n.combine]||"ENVMAP_BLENDING_NONE"}function Q2(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Y2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Z2(e),f=K2(e),d=k2(e),u=B2(r),m=s.createProgram();let S,v,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(mr).join(`
`),S.length>0&&(S+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(mr).join(`
`),v.length>0&&(v+=`
`)):(S=[uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),v=[uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?me.tonemapping_pars_fragment:"",e.toneMapping!==bi?O2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,U2("linearToOutputTexel",e.outputColorSpace),z2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mr).join(`
`)),o=i0(o),o=hh(o,e),o=dh(o,e),a=i0(a),a=hh(a,e),a=dh(a,e),o=fh(o),a=fh(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,v=["#define varying in",e.glslVersion===lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const _=p+S+o,M=p+v+a,g=ah(s,s.VERTEX_SHADER,_),y=ah(s,s.FRAGMENT_SHADER,M);s.attachShader(m,g),s.attachShader(m,y),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(R){if(n.debug.checkShaderErrors){const P=s.getProgramInfoLog(m)||"",I=s.getShaderInfoLog(g)||"",z=s.getShaderInfoLog(y)||"",L=P.trim(),O=I.trim(),G=z.trim();let H=!0,et=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,g,y);else{const U=ch(s,g,"vertex"),F=ch(s,y,"fragment");Se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+U+`
`+F)}else L!==""?ee("WebGLProgram: Program Info Log:",L):(O===""||G==="")&&(et=!1);et&&(R.diagnostics={runnable:H,programLog:L,vertexShader:{log:O,prefix:S},fragmentShader:{log:G,prefix:v}})}s.deleteShader(g),s.deleteShader(y),x=new Vo(s,m),b=G2(s,m)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(m,D2)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=L2++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=g,this.fragmentShader=y,this}let j2=0;class tv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new ev(t),e.set(t,i)),i}}class ev{constructor(t){this.id=j2++,this.code=t,this.usedTimes=0}}function nv(n){return n===cs||n===Zo||n===Jo}function iv(n,t,e,i,s,r){const o=new A0,a=new tv,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,b,A,R,P,I){const z=R.fog,L=P.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=t.get(x.envMap||O,G),et=d[x.type];let U=i.precision;x.precision!==null&&(U=i.getMaxPrecision(x.precision),U!==x.precision&&ee("WebGLProgram.getParameters:",x.precision,"not supported, using",U,"instead."));const F=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,k=F!==void 0?F.length:0;let $=0;L.morphAttributes.position!==void 0&&($=1),L.morphAttributes.normal!==void 0&&($=2),L.morphAttributes.color!==void 0&&($=3);let at,V,ot,K;if(et){const Ft=ii[et];at=Ft.vertexShader,V=Ft.fragmentShader}else{at=x.vertexShader,V=x.fragmentShader;const Ft=a.getVertexShaderStage(x),Ae=a.getFragmentShaderStage(x);a.update(x,Ft,Ae),ot=Ft.id,K=Ae.id}const yt=n.getRenderTarget(),dt=n.state.buffers.depth.getReversed(),Pt=P.isInstancedMesh===!0,te=P.isBatchedMesh===!0,Bt=!!x.map,Yt=!!x.matcap,ie=!!H,ft=ie&&H.isPMREMTexture===!0,St=!!x.aoMap,At=!!x.lightMap,zt=!!x.bumpMap&&x.wireframe===!1,Lt=!!x.normalMap,Qt=!!x.displacementMap,Gt=!!x.emissiveMap,le=!!x.metalnessMap,ce=!!x.roughnessMap,fe=x.anisotropy>0,W=x.clearcoat>0,Le=x.diffuseRoughness>0,oe=x.dispersion>0,st=x.retroreflectivity>0,Y=x.iridescence>0,Rt=x.sheen>0,vt=x.transmission>0,ht=fe&&!!x.anisotropyMap,D=W&&!!x.clearcoatMap,T=W&&!!x.clearcoatNormalMap,q=W&&!!x.clearcoatRoughnessMap,gt=Le&&!!x.diffuseRoughnessMap,Z=Y&&!!x.iridescenceMap,mt=Y&&!!x.iridescenceThicknessMap,Mt=Rt&&!!x.sheenColorMap,tt=Rt&&!!x.sheenRoughnessMap,nt=!!x.specularMap,_t=!!x.specularColorMap,B=!!x.specularIntensityMap,lt=vt&&!!x.transmissionMap,it=vt&&!!x.thicknessMap,Et=!!x.gradientMap,wt=!!x.alphaMap,Dt=x.alphaTest>0,qt=!!x.alphaHash,se=!!x.extensions;let Ct=bi;x.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(Ct=n.toneMapping);const Jt=ft?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ue={shaderID:et,shaderType:x.type,shaderName:x.name,vertexShader:at,fragmentShader:V,defines:x.defines,customVertexShaderID:ot,customFragmentShaderID:K,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:U,batching:te,batchingColor:te&&P._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&P.instanceColor!==null,instancingMorph:Pt&&P.morphTexture!==null,outputColorSpace:yt===null?n.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Bt,matcap:Yt,envMap:ie,envMapMode:ie&&H.mapping,envMapPMREM:ft,envMapMaxLod:ft?Jt.length-1:null,envMapSize:ft?Jt[0].width:null,aoMap:St,lightMap:At,bumpMap:zt,normalMap:Lt,displacementMap:Qt,emissiveMap:Gt,normalMapObjectSpace:Lt&&x.normalMapType===qf,normalMapTangentSpace:Lt&&x.normalMapType===Pr,packedNormalMap:Lt&&x.normalMapType===Pr&&nv(x.normalMap.format),metalnessMap:le,roughnessMap:ce,anisotropy:fe,anisotropyMap:ht,clearcoat:W,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:Le,diffuseRoughnessMap:gt,dispersion:oe,retroreflection:st,iridescence:Y,iridescenceMap:Z,iridescenceThicknessMap:mt,sheen:Rt,sheenColorMap:Mt,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:_t,specularIntensityMap:B,transmission:vt,transmissionMap:lt,thicknessMap:it,gradientMap:Et,opaque:x.transparent===!1&&x.blending===vr&&x.alphaToCoverage===!1,alphaMap:wt,alphaTest:Dt,alphaHash:qt,combine:x.combine,mapUv:Bt&&u(x.map.channel),aoMapUv:St&&u(x.aoMap.channel),lightMapUv:At&&u(x.lightMap.channel),bumpMapUv:zt&&u(x.bumpMap.channel),normalMapUv:Lt&&u(x.normalMap.channel),displacementMapUv:Qt&&u(x.displacementMap.channel),emissiveMapUv:Gt&&u(x.emissiveMap.channel),metalnessMapUv:le&&u(x.metalnessMap.channel),roughnessMapUv:ce&&u(x.roughnessMap.channel),anisotropyMapUv:ht&&u(x.anisotropyMap.channel),clearcoatMapUv:D&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:tt&&u(x.sheenRoughnessMap.channel),specularMapUv:nt&&u(x.specularMap.channel),specularColorMapUv:_t&&u(x.specularColorMap.channel),specularIntensityMapUv:B&&u(x.specularIntensityMap.channel),transmissionMapUv:lt&&u(x.transmissionMap.channel),thicknessMapUv:it&&u(x.thicknessMap.channel),alphaMapUv:wt&&u(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Lt||fe),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(Bt||wt),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&Lt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:dt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:$,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:I.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ct,decodeVideoTexture:Bt&&x.map.isVideoTexture===!0&&Me.getTransfer(x.map.colorSpace)===Te,decodeVideoTextureEmissive:Gt&&x.emissiveMap.isVideoTexture===!0&&Me.getTransfer(x.emissiveMap.colorSpace)===Te,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ve,flipSided:x.side===gn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:se&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&x.extensions.multiDraw===!0||te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function S(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const A in x.defines)b.push(A),b.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(v(b,x),p(b,x),b.push(n.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function v(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function p(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){const b=d[x.type];let A;if(b){const R=ii[b];A=Gi.clone(R.uniforms)}else A=x.uniforms;return A}function M(x,b){let A=h.get(b);return A!==void 0?++A.usedTimes:(A=new Q2(n,b,x,s),c.push(A),h.set(b,A)),A}function g(x){if(--x.usedTimes===0){const b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function y(x){a.remove(x)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:S,getUniforms:_,acquireProgram:M,releaseProgram:g,releaseShaderCache:y,programs:c,dispose:w}}function sv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function rv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function ph(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function mh(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,m,S,v,p){let _=n[t];return _===void 0?(_={id:d.id,object:d,geometry:u,material:m,materialVariant:o(d),groupOrder:S,renderOrder:d.renderOrder,z:v,group:p},n[t]=_):(_.id=d.id,_.object=d,_.geometry=u,_.material=m,_.materialVariant=o(d),_.groupOrder=S,_.renderOrder=d.renderOrder,_.z=v,_.group=p),t++,_}function l(d,u,m,S,v,p,_){_.reversedDepth===!0&&(v=-v);const M=a(d,u,m,S,v,p);m.transmission>0?i.push(M):m.transparent===!0?s.push(M):e.push(M)}function c(d,u,m,S,v,p){const _=a(d,u,m,S,v,p);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,u){e.length>1&&e.sort(d||rv),i.length>1&&i.sort(u||ph),s.length>1&&s.sort(u||ph)}function f(){for(let d=t,u=n.length;d<u;d++){const m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function ov(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new mh,n.set(i,[o])):s>=r.length?(o=new mh,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function av(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new bt};break;case"SpotLight":e={position:new N,direction:new N,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function lv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let cv=0;function hv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function dv(n){const t=new av,e=lv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);const s=new N,r=new re,o=new re;function a(c){let h=0,f=0,d=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let u=0,m=0,S=0,v=0,p=0,_=0,M=0,g=0,y=0,w=0,x=0,b=0,A=0,R=0;c.sort(hv);for(let I=0,z=c.length;I<z;I++){const L=c[I],O=L.color,G=L.intensity,H=L.distance;let et=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===cs?et=L.shadow.map.texture:et=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=O.r*G,f+=O.g*G,d+=O.b*G;else if(L.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(L.sh.coefficients[U],G);R++}else if(L.isSunLight){const U=t.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const F=L.shadow,k=e.get(L);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),i.sunShadow[m]=k,i.sunShadowMap[m]=et;const $=F.getViewportCount();for(let at=0;at<$;at++)i.sunShadowMatrix[S+at]=F.getMatrix(at),i.sunShadowCascade[S+at]=F._cascadeData[at];S+=$,m++}i.sun[u]=U,u++}else if(L.isDirectionalLight){const U=t.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const F=L.shadow,k=e.get(L);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,i.directionalShadow[v]=k,i.directionalShadowMap[v]=et,i.directionalShadowMatrix[v]=L.shadow.matrix,y++}i.directional[v]=U,v++}else if(L.isSpotLight){const U=t.get(L);U.position.setFromMatrixPosition(L.matrixWorld),U.color.copy(O).multiplyScalar(G),U.distance=H,U.coneCos=Math.cos(L.angle),U.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),U.decay=L.decay,i.spot[_]=U;const F=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,F.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[_]=F.matrix,L.castShadow){const k=e.get(L);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,i.spotShadow[_]=k,i.spotShadowMap[_]=et,x++}_++}else if(L.isRectAreaLight){const U=t.get(L);U.color.copy(O).multiplyScalar(G),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),i.rectArea[M]=U,M++}else if(L.isPointLight){const U=t.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),U.distance=L.distance,U.decay=L.decay,L.castShadow){const F=L.shadow,k=e.get(L);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,k.shadowCameraNear=F.camera.near,k.shadowCameraFar=F.camera.far,i.pointShadow[p]=k,i.pointShadowMap[p]=et,i.pointShadowMatrix[p]=L.shadow.matrix,w++}i.point[p]=U,p++}else if(L.isHemisphereLight){const U=t.get(L);U.skyColor.copy(L.color).multiplyScalar(G),U.groundColor.copy(L.groundColor).multiplyScalar(G),i.hemi[g]=U,g++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ot.LTC_FLOAT_1,i.rectAreaLTC2=Ot.LTC_FLOAT_2):(i.rectAreaLTC1=Ot.LTC_HALF_1,i.rectAreaLTC2=Ot.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;const P=i.hash;(P.sunLength!==u||P.directionalLength!==v||P.pointLength!==p||P.spotLength!==_||P.rectAreaLength!==M||P.hemiLength!==g||P.numSunShadows!==m||P.numDirectionalShadows!==y||P.numPointShadows!==w||P.numSpotShadows!==x||P.numSpotMaps!==b||P.numLightProbes!==R)&&(i.sun.length=u,i.directional.length=v,i.spot.length=_,i.rectArea.length=M,i.point.length=p,i.hemi.length=g,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-A,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,P.sunLength=u,P.directionalLength=v,P.pointLength=p,P.spotLength=_,P.rectAreaLength=M,P.hemiLength=g,P.numSunShadows=m,P.numDirectionalShadows=y,P.numPointShadows=w,P.numSpotShadows=x,P.numSpotMaps=b,P.numLightProbes=R,i.version=cv++)}function l(c,h){let f=0,d=0,u=0,m=0,S=0,v=0;const p=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){const g=c[_];if(g.isSunLight){const y=i.sun[f];y.direction.setFromMatrixPosition(g.matrixWorld),y.direction.transformDirection(p),f++}else if(g.isDirectionalLight){const y=i.directional[d];y.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),d++}else if(g.isSpotLight){const y=i.spot[m];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),m++}else if(g.isRectAreaLight){const y=i.rectArea[S];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(g.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(g.width*.5,0,0),y.halfHeight.set(0,g.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),S++}else if(g.isPointLight){const y=i.point[u];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(p),u++}else if(g.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(g.matrixWorld),y.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:i}}function gh(n){const t=new dv(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function fv(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new gh(n),t.set(s,[a])):r>=o.length?(a=new gh(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,mv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],gv=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],vh=new re,rr=new N,Ja=new N;function vv(n,t,e){let i=new Lr;const s=new Tt,r=new Tt,o=new ze,a=new Ap,l=new Rp,c={},h=e.maxTextureSize,f={[os]:gn,[gn]:os,[Ve]:Ve},d=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:uv,fragmentShader:pv}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const m=new Pe;m.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new pt(m,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Is;let p=this.type;this.render=function(w,x,b){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||w.length===0)return;this.type===Rf&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Is);const A=n.getRenderTarget(),R=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),I=n.state;I.setBlending(_n),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const z=p!==this.type;z&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(O=>O.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,O=w.length;L<O;L++){const G=w[L],H=G.shadow;if(H===void 0){ee("WebGLShadowMap:",G,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const et=H.getFrameExtents();s.multiply(et),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,H.mapSize.y=r.y));const U=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=U,H.map===null||z===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ds){if(G.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new cn(s.x,s.y,{format:cs,type:Mn,minFilter:mn,magFilter:mn,generateMipmaps:!1}),H.map.texture.name=G.name+".shadowMap",H.map.depthTexture=new hs(s.x,s.y,qn),H.map.depthTexture.name=G.name+".shadowMapDepth",H.map.depthTexture.format=Vi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Je,H.map.depthTexture.magFilter=Je}else G.isPointLight?(H.map=new B0(s.x),H.map.depthTexture=new cd(s.x,ai)):(H.map=new cn(s.x,s.y),H.map.depthTexture=new hs(s.x,s.y,ai)),H.map.depthTexture.name=G.name+".shadowMap",H.map.depthTexture.format=Vi,this.type===Is?(H.map.depthTexture.compareFunction=U?Kh:Jh,H.map.depthTexture.minFilter=mn,H.map.depthTexture.magFilter=mn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Je,H.map.depthTexture.magFilter=Je);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);const F=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();G.isPointLight!==!0&&H.updateMatrices(G,b);const k=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let $=0;$<F;$++){const at=H.getCamera($);if(G.isPointLight){const V=H.camera,ot=H.matrix,K=G.distance||V.far;K!==V.far&&(V.far=K,V.updateProjectionMatrix()),rr.setFromMatrixPosition(G.matrixWorld),V.position.copy(rr),Ja.copy(V.position),Ja.add(mv[$]),V.up.copy(gv[$]),V.lookAt(Ja),V.updateMatrixWorld(),ot.makeTranslation(-rr.x,-rr.y,-rr.z),vh.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),H._frustum.setFromProjectionMatrix(vh,V.coordinateSystem,V.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,$),n.clear();else{$===0&&(n.setRenderTarget(H.map),n.clear());const V=H.getViewport($);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),I.viewport(o)}i=H.getFrustum($),g(x,b,at,G,k,this.type)}H.isPointLightShadow!==!0&&this.type===Ds&&_(H,b),H.needsUpdate=!1}p=this.type,v.needsUpdate=!1,n.setRenderTarget(A,R,P)};function _(w,x){const b=t.update(S);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new cn(s.x,s.y,{format:cs,type:Mn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(x,null,b,d,S,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(x,null,b,u,S,null)}function M(w,x,b,A){let R=null;const P=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)R=P;else if(R=b.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const I=R.uuid,z=x.uuid;let L=c[I];L===void 0&&(L={},c[I]=L);let O=L[z];O===void 0&&(O=R.clone(),L[z]=O,x.addEventListener("dispose",y)),R=O}if(R.visible=x.visible,R.wireframe=x.wireframe,A===Ds?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:f[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const I=n.properties.get(R);I.light=b}return R}function g(w,x,b,A,R,P){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===Ds)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);const L=t.update(w),O=w.material;if(Array.isArray(O)){const G=L.groups;for(let H=0,et=G.length;H<et;H++){const U=G[H],F=O[U.materialIndex];if(F&&F.visible){const k=M(w,F,A,P);w.onBeforeShadow(n,w,x,b,L,k,U),n.renderBufferDirect(b,null,L,k,w,U),w.onAfterShadow(n,w,x,b,L,k,U)}}}else if(O.visible){const G=M(w,O,A,P);w.onBeforeShadow(n,w,x,b,L,G,null),n.renderBufferDirect(b,null,L,G,w,null),w.onAfterShadow(n,w,x,b,L,G,null)}}const z=w.children;for(let L=0,O=z.length;L<O;L++)g(z[L],x,b,A,R,P)}function y(w){w.target.removeEventListener("dispose",y);for(const b in c){const A=c[b],R=w.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function xv(n,t){function e(){let B=!1;const lt=new ze;let it=null;const Et=new ze(0,0,0,0);return{setMask:function(wt){it!==wt&&!B&&(n.colorMask(wt,wt,wt,wt),it=wt)},setLocked:function(wt){B=wt},setClear:function(wt,Dt,qt,se,Ct){Ct===!0&&(wt*=se,Dt*=se,qt*=se),lt.set(wt,Dt,qt,se),Et.equals(lt)===!1&&(n.clearColor(wt,Dt,qt,se),Et.copy(lt))},reset:function(){B=!1,it=null,Et.set(-1,0,0,0)}}}function i(){let B=!1,lt=!1,it=null,Et=null,wt=null;return{setReversed:function(Dt){if(lt!==Dt){const qt=t.get("EXT_clip_control");Dt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),lt=Dt;const se=wt;wt=null,this.setClear(se)}},getReversed:function(){return lt},setTest:function(Dt){Dt?dt(n.DEPTH_TEST):Pt(n.DEPTH_TEST)},setMask:function(Dt){it!==Dt&&!B&&(n.depthMask(Dt),it=Dt)},setFunc:function(Dt){if(lt&&(Dt=iu[Dt]),Et!==Dt){switch(Dt){case pl:n.depthFunc(n.NEVER);break;case ml:n.depthFunc(n.ALWAYS);break;case gl:n.depthFunc(n.LESS);break;case Rr:n.depthFunc(n.LEQUAL);break;case vl:n.depthFunc(n.EQUAL);break;case xl:n.depthFunc(n.GEQUAL);break;case _l:n.depthFunc(n.GREATER);break;case Ml:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Et=Dt}},setLocked:function(Dt){B=Dt},setClear:function(Dt){wt!==Dt&&(wt=Dt,lt&&(Dt=1-Dt),n.clearDepth(Dt))},reset:function(){B=!1,it=null,Et=null,wt=null,lt=!1}}}function s(){let B=!1,lt=null,it=null,Et=null,wt=null,Dt=null,qt=null,se=null,Ct=null;return{setTest:function(Jt){B||(Jt?dt(n.STENCIL_TEST):Pt(n.STENCIL_TEST))},setMask:function(Jt){lt!==Jt&&!B&&(n.stencilMask(Jt),lt=Jt)},setFunc:function(Jt,ue,Ft){(it!==Jt||Et!==ue||wt!==Ft)&&(n.stencilFunc(Jt,ue,Ft),it=Jt,Et=ue,wt=Ft)},setOp:function(Jt,ue,Ft){(Dt!==Jt||qt!==ue||se!==Ft)&&(n.stencilOp(Jt,ue,Ft),Dt=Jt,qt=ue,se=Ft)},setLocked:function(Jt){B=Jt},setClear:function(Jt){Ct!==Jt&&(n.clearStencil(Jt),Ct=Jt)},reset:function(){B=!1,lt=null,it=null,Et=null,wt=null,Dt=null,qt=null,se=null,Ct=null}}}const r=new e,o=new i,a=new s;let l={};const c=new WeakMap;let h={},f={},d={},u=new WeakMap,m=[],S=null,v=!1,p=null,_=null,M=null,g=null,y=null,w=null,x=null,b=new bt(0,0,0),A=0,R=!1,P=null,I=null,z=null,L=null,O=null;const G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,et=0;const U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(U)[1]),H=et>=1):U.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),H=et>=2);let F=null,k={};const $=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),V=new ze().fromArray($),ot=new ze().fromArray(at);function K(B,lt,it,Et){const wt=new Uint8Array(4),Dt=n.createTexture();n.bindTexture(B,Dt),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<it;qt++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,Et,0,n.RGBA,n.UNSIGNED_BYTE,wt):n.texImage2D(lt+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,wt);return Dt}const yt={};yt[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),yt[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),yt[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(n.DEPTH_TEST),o.setFunc(Rr),zt(!1),Lt(rc),dt(n.CULL_FACE),St(_n);function dt(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function Pt(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function te(B,lt){return d[B]!==lt?(n.bindFramebuffer(B,lt),d[B]=lt,B===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=lt),B===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function Bt(B,lt){let it=m,Et=!1;if(B){it=u.get(lt),it===void 0&&(it=[],u.set(lt,it));const wt=B.textures;if(it.length!==wt.length||it[0]!==n.COLOR_ATTACHMENT0){for(let Dt=0,qt=wt.length;Dt<qt;Dt++)it[Dt]=n.COLOR_ATTACHMENT0+Dt;it.length=wt.length,Et=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,Et=!0);Et&&n.drawBuffers(it)}function Yt(B){return S!==B?(n.useProgram(B),S=B,!0):!1}const ie={[si]:n.FUNC_ADD,[Cf]:n.FUNC_SUBTRACT,[Pf]:n.FUNC_REVERSE_SUBTRACT};ie[Df]=n.MIN,ie[Lf]=n.MAX;const ft={[is]:n.ZERO,[zo]:n.ONE,[If]:n.SRC_COLOR,[$o]:n.SRC_ALPHA,[Of]:n.SRC_ALPHA_SATURATE,[ul]:n.DST_COLOR,[fl]:n.DST_ALPHA,[Nf]:n.ONE_MINUS_SRC_COLOR,[d0]:n.ONE_MINUS_SRC_ALPHA,[Ff]:n.ONE_MINUS_DST_COLOR,[Uf]:n.ONE_MINUS_DST_ALPHA,[zf]:n.CONSTANT_COLOR,[kf]:n.ONE_MINUS_CONSTANT_COLOR,[Bf]:n.CONSTANT_ALPHA,[Gf]:n.ONE_MINUS_CONSTANT_ALPHA};function St(B,lt,it,Et,wt,Dt,qt,se,Ct,Jt){if(B===_n){v===!0&&(Pt(n.BLEND),v=!1);return}if(v===!1&&(dt(n.BLEND),v=!0),B!==Ar){if(B!==p||Jt!==R){if((_!==si||y!==si)&&(n.blendEquation(n.FUNC_ADD),_=si,y=si),Jt)switch(B){case vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tr:n.blendFunc(n.ONE,n.ONE);break;case oc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ac:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Se("WebGLState: Invalid blending: ",B);break}else switch(B){case vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case oc:Se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ac:Se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Se("WebGLState: Invalid blending: ",B);break}M=null,g=null,w=null,x=null,b.set(0,0,0),A=0,p=B,R=Jt}return}wt=wt||lt,Dt=Dt||it,qt=qt||Et,(lt!==_||wt!==y)&&(n.blendEquationSeparate(ie[lt],ie[wt]),_=lt,y=wt),(it!==M||Et!==g||Dt!==w||qt!==x)&&(n.blendFuncSeparate(ft[it],ft[Et],ft[Dt],ft[qt]),M=it,g=Et,w=Dt,x=qt),(se.equals(b)===!1||Ct!==A)&&(n.blendColor(se.r,se.g,se.b,Ct),b.copy(se),A=Ct),p=B,R=!1}function At(B,lt){B.side===Ve?Pt(n.CULL_FACE):dt(n.CULL_FACE);let it=B.side===gn;lt&&(it=!it),zt(it),B.blending===vr&&B.transparent===!1?St(_n):St(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);const Et=B.stencilWrite;a.setTest(Et),Et&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Gt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?dt(n.SAMPLE_ALPHA_TO_COVERAGE):Pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function zt(B){P!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),P=B)}function Lt(B){B!==Tf?(dt(n.CULL_FACE),B!==I&&(B===rc?n.cullFace(n.BACK):B===Af?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pt(n.CULL_FACE),I=B}function Qt(B){B!==z&&(H&&n.lineWidth(B),z=B)}function Gt(B,lt,it){B?(dt(n.POLYGON_OFFSET_FILL),(L!==lt||O!==it)&&(L=lt,O=it,o.getReversed()&&(lt=-lt,it=-it),n.polygonOffset(lt,it))):Pt(n.POLYGON_OFFSET_FILL)}function le(B){B?dt(n.SCISSOR_TEST):Pt(n.SCISSOR_TEST)}function ce(B){B===void 0&&(B=n.TEXTURE0+G-1),F!==B&&(n.activeTexture(B),F=B)}function fe(B,lt,it){it===void 0&&(F===null?it=n.TEXTURE0+G-1:it=F);let Et=k[it];Et===void 0&&(Et={type:void 0,texture:void 0},k[it]=Et),(Et.type!==B||Et.texture!==lt)&&(F!==it&&(n.activeTexture(it),F=it),n.bindTexture(B,lt||yt[B]),Et.type=B,Et.texture=lt)}function W(){const B=k[F];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Le(){try{n.compressedTexImage2D(...arguments)}catch(B){Se("WebGLState:",B)}}function oe(){try{n.compressedTexImage3D(...arguments)}catch(B){Se("WebGLState:",B)}}function st(){try{n.texSubImage2D(...arguments)}catch(B){Se("WebGLState:",B)}}function Y(){try{n.texSubImage3D(...arguments)}catch(B){Se("WebGLState:",B)}}function Rt(){try{n.compressedTexSubImage2D(...arguments)}catch(B){Se("WebGLState:",B)}}function vt(){try{n.compressedTexSubImage3D(...arguments)}catch(B){Se("WebGLState:",B)}}function ht(){try{n.texStorage2D(...arguments)}catch(B){Se("WebGLState:",B)}}function D(){try{n.texStorage3D(...arguments)}catch(B){Se("WebGLState:",B)}}function T(){try{n.texImage2D(...arguments)}catch(B){Se("WebGLState:",B)}}function q(){try{n.texImage3D(...arguments)}catch(B){Se("WebGLState:",B)}}function gt(B){return f[B]!==void 0?f[B]:n.getParameter(B)}function Z(B,lt){f[B]!==lt&&(n.pixelStorei(B,lt),f[B]=lt)}function mt(B){V.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),V.copy(B))}function Mt(B){ot.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),ot.copy(B))}function tt(B,lt){let it=c.get(lt);it===void 0&&(it=new WeakMap,c.set(lt,it));let Et=it.get(B);Et===void 0&&(Et=n.getUniformBlockIndex(lt,B.name),n.uniformBlockBinding(lt,Et,Et),it.set(B,Et))}function nt(B,lt,it){const wt=c.get(lt).get(B);l[wt]!==it&&(n.bindBufferBase(n.UNIFORM_BUFFER,wt,it),l[wt]=it)}function _t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},F=null,k={},d={},l={},u=new WeakMap,m=[],S=null,v=!1,p=null,_=null,M=null,g=null,y=null,w=null,x=null,b=new bt(0,0,0),A=0,R=!1,P=null,I=null,z=null,L=null,O=null,V.set(0,0,n.canvas.width,n.canvas.height),ot.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:Pt,bindFramebuffer:te,drawBuffers:Bt,useProgram:Yt,setBlending:St,setMaterial:At,setFlipSided:zt,setCullFace:Lt,setLineWidth:Qt,setPolygonOffset:Gt,setScissorTest:le,activeTexture:ce,bindTexture:fe,unbindTexture:W,compressedTexImage2D:Le,compressedTexImage3D:oe,texImage2D:T,texImage3D:q,pixelStorei:Z,getParameter:gt,updateUBOMapping:tt,uniformBlockBinding:nt,texStorage2D:ht,texStorage3D:D,texSubImage2D:st,texSubImage3D:Y,compressedTexSubImage2D:Rt,compressedTexSubImage3D:vt,scissor:mt,viewport:Mt,reset:_t}}function _v(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap,f=new Set;let d;const u=new WeakMap,m=new Set,S=new FinalizationRegistry(D=>m.delete(D));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,T){return v?new OffscreenCanvas(D,T):jo("canvas")}function _(D,T,q){let gt=1;const Z=ht(D);if((Z.width>q||Z.height>q)&&(gt=q/Math.max(Z.width,Z.height)),gt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const mt=Math.floor(gt*Z.width),Mt=Math.floor(gt*Z.height);d===void 0&&(d=p(mt,Mt));const tt=T?p(mt,Mt):d;return tt.width=mt,tt.height=Mt,tt.getContext("2d").drawImage(D,0,0,mt,Mt),ee("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+mt+"x"+Mt+")."),tt}else return"data"in D&&ee("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),D;return D}function M(D){return D.generateMipmaps}function g(D){n.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(D,T,q,gt,Z,mt=!1){if(D!==null){if(n[D]!==void 0)return n[D];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Mt;gt&&(Mt=t.get("EXT_texture_norm16"),Mt||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=T;if(T===n.RED&&(q===n.FLOAT&&(tt=n.R32F),q===n.HALF_FLOAT&&(tt=n.R16F),q===n.UNSIGNED_BYTE&&(tt=n.R8),q===n.UNSIGNED_SHORT&&Mt&&(tt=Mt.R16_EXT),q===n.SHORT&&Mt&&(tt=Mt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(tt=n.R8UI),q===n.UNSIGNED_SHORT&&(tt=n.R16UI),q===n.UNSIGNED_INT&&(tt=n.R32UI),q===n.BYTE&&(tt=n.R8I),q===n.SHORT&&(tt=n.R16I),q===n.INT&&(tt=n.R32I)),T===n.RG&&(q===n.FLOAT&&(tt=n.RG32F),q===n.HALF_FLOAT&&(tt=n.RG16F),q===n.UNSIGNED_BYTE&&(tt=n.RG8),q===n.UNSIGNED_SHORT&&Mt&&(tt=Mt.RG16_EXT),q===n.SHORT&&Mt&&(tt=Mt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(tt=n.RG8UI),q===n.UNSIGNED_SHORT&&(tt=n.RG16UI),q===n.UNSIGNED_INT&&(tt=n.RG32UI),q===n.BYTE&&(tt=n.RG8I),q===n.SHORT&&(tt=n.RG16I),q===n.INT&&(tt=n.RG32I)),T===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),q===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),q===n.UNSIGNED_INT&&(tt=n.RGB32UI),q===n.BYTE&&(tt=n.RGB8I),q===n.SHORT&&(tt=n.RGB16I),q===n.INT&&(tt=n.RGB32I)),T===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),q===n.UNSIGNED_INT&&(tt=n.RGBA32UI),q===n.BYTE&&(tt=n.RGBA8I),q===n.SHORT&&(tt=n.RGBA16I),q===n.INT&&(tt=n.RGBA32I)),T===n.RGB&&(q===n.UNSIGNED_SHORT&&Mt&&(tt=Mt.RGB16_EXT),q===n.SHORT&&Mt&&(tt=Mt.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),T===n.RGBA){const nt=mt?Qo:Me.getTransfer(Z);q===n.FLOAT&&(tt=n.RGBA32F),q===n.HALF_FLOAT&&(tt=n.RGBA16F),q===n.UNSIGNED_BYTE&&(tt=nt===Te?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&Mt&&(tt=Mt.RGBA16_EXT),q===n.SHORT&&Mt&&(tt=Mt.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(D,T){let q;return D?T===null||T===ai||T===ls?q=n.DEPTH24_STENCIL8:T===qn?q=n.DEPTH32F_STENCIL8:T===ks&&(q=n.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ai||T===ls?q=n.DEPTH_COMPONENT24:T===qn?q=n.DEPTH_COMPONENT32F:T===ks&&(q=n.DEPTH_COMPONENT16),q}function b(D,T){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==Je&&D.minFilter!==mn?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function A(D){const T=new WeakRef(D);i.get(D).__ref=T,m.add(T),S.register(D,T,T)}function R(D){const T=i.get(D).__ref;T!==void 0&&(m.delete(T),S.unregister(T))}function P(D){z(D.target)}function I(D){L(D.target)}function z(D){D.removeEventListener("dispose",P),R(D),G(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&f.delete(D)}function L(D){D.removeEventListener("dispose",I),R(D),et(D)}function O(){for(const D of m){const T=D.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):z(T))}m.clear(),f.clear()}function G(D){const T=i.get(D);if(T.__webglInit===void 0)return;const q=D.source,gt=u.get(q);if(gt){const Z=gt[T.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&H(D),Object.keys(gt).length===0&&u.delete(q)}i.remove(D)}function H(D){const T=i.get(D);n.deleteTexture(T.__webglTexture);const q=D.source,gt=u.get(q);delete gt[T.__cacheKey],o.memory.textures--}function et(D){const T=i.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();const q=D.depthTexture;if(q&&q.renderTarget===D&&z(q),D.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(T.__webglFramebuffer[Z]))for(let mt=0;mt<T.__webglFramebuffer[Z].length;mt++)n.deleteFramebuffer(T.__webglFramebuffer[Z][mt]);else n.deleteFramebuffer(T.__webglFramebuffer[Z]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[Z])}else{if(Array.isArray(T.__webglFramebuffer))for(let Z=0;Z<T.__webglFramebuffer.length;Z++)n.deleteFramebuffer(T.__webglFramebuffer[Z]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Z=0;Z<T.__webglColorRenderbuffer.length;Z++)T.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[Z]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const gt=D.textures;for(let Z=0,mt=gt.length;Z<mt;Z++){const Mt=i.get(gt[Z]);Mt.__webglTexture&&(n.deleteTexture(Mt.__webglTexture),o.memory.textures--),i.remove(gt[Z])}i.remove(D)}let U=0;function F(){U=0}function k(){return U}function $(D){U=D}function at(){const D=U;return D>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,D}function V(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function ot(D,T){const q=i.get(D);if(D.isVideoTexture&&Rt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&q.__version!==D.version){const gt=D.image;if(gt===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{At(q,D,T);return}}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+T)}function K(D,T){const q=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){At(q,D,T);return}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+T)}function yt(D,T){const q=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){At(q,D,T);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+T)}function dt(D,T){const q=i.get(D);if(D.version>0&&q.__version!==D.version){zt(q,D,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+T)}const Pt={[oi]:n.REPEAT,[yi]:n.CLAMP_TO_EDGE,[yl]:n.MIRRORED_REPEAT},te={[Je]:n.NEAREST,[Wf]:n.NEAREST_MIPMAP_NEAREST,[$r]:n.NEAREST_MIPMAP_LINEAR,[mn]:n.LINEAR,[Sa]:n.LINEAR_MIPMAP_NEAREST,[Un]:n.LINEAR_MIPMAP_LINEAR},Bt={[$f]:n.NEVER,[Qh]:n.ALWAYS,[Zf]:n.LESS,[Jh]:n.LEQUAL,[Jf]:n.EQUAL,[Kh]:n.GEQUAL,[Kf]:n.GREATER,[Qf]:n.NOTEQUAL};function Yt(D,T){if(T.type===qn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===mn||T.magFilter===Sa||T.magFilter===$r||T.magFilter===Un||T.minFilter===mn||T.minFilter===Sa||T.minFilter===$r||T.minFilter===Un)&&ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,Pt[T.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Pt[T.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Pt[T.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,te[T.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,te[T.minFilter]),T.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,Bt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Je||T.minFilter!==$r&&T.minFilter!==Un||T.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ie(D,T){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",P),A(T));const gt=T.source;let Z=u.get(gt);Z===void 0&&(Z={},u.set(gt,Z));const mt=V(T);if(mt!==D.__cacheKey){Z[mt]===void 0&&(Z[mt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),Z[mt].usedTimes++;const Mt=Z[D.__cacheKey];Mt!==void 0&&(Z[D.__cacheKey].usedTimes--,Mt.usedTimes===0&&H(T)),D.__cacheKey=mt,D.__webglTexture=Z[mt].texture}return q}function ft(D,T,q){return Math.floor(Math.floor(D/q)/T)}function St(D,T,q,gt){const mt=D.updateRanges;if(mt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,q,gt,T.data);else{mt.sort((B,lt)=>B.start-lt.start);let Mt=0;for(let B=1;B<mt.length;B++){const lt=mt[Mt],it=mt[B],Et=lt.start+lt.count,wt=ft(it.start,T.width,4),Dt=ft(lt.start,T.width,4);it.start<=Et+1&&wt===Dt&&ft(it.start+it.count-1,T.width,4)===wt?lt.count=Math.max(lt.count,it.start+it.count-lt.start):(++Mt,mt[Mt]=it)}mt.length=Mt+1;const tt=e.getParameter(n.UNPACK_ROW_LENGTH),nt=e.getParameter(n.UNPACK_SKIP_PIXELS),_t=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let B=0,lt=mt.length;B<lt;B++){const it=mt[B],Et=Math.floor(it.start/4),wt=Math.ceil(it.count/4),Dt=Et%T.width,qt=Math.floor(Et/T.width),se=wt,Ct=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Dt),e.pixelStorei(n.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(n.TEXTURE_2D,0,Dt,qt,se,Ct,q,gt,T.data)}D.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,tt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t)}}function At(D,T,q){let gt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(gt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(gt=n.TEXTURE_3D);const Z=ie(D,T),mt=T.source;e.bindTexture(gt,D.__webglTexture,n.TEXTURE0+q);const Mt=i.get(mt);if(mt.version!==Mt.__version||Z===!0){if(e.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Ct=Me.getPrimaries(Me.workingColorSpace),Jt=T.colorSpace===Bi?null:Me.getPrimaries(T.colorSpace),ue=T.colorSpace===Bi||Ct===Jt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let nt=_(T.image,!1,s.maxTextureSize);nt=vt(T,nt);const _t=r.convert(T.format,T.colorSpace),B=r.convert(T.type);let lt=w(T.internalFormat,_t,B,T.normalized,T.colorSpace,T.isVideoTexture);Yt(gt,T);let it;const Et=T.mipmaps,wt=T.isVideoTexture!==!0,Dt=Mt.__version===void 0||Z===!0,qt=mt.dataReady,se=b(T,nt);if(T.isDepthTexture)lt=x(T.format===Si,T.type),Dt&&(wt?e.texStorage2D(n.TEXTURE_2D,1,lt,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,lt,nt.width,nt.height,0,_t,B,null));else if(T.isDataTexture)if(Et.length>0){wt&&Dt&&e.texStorage2D(n.TEXTURE_2D,se,lt,Et[0].width,Et[0].height);for(let Ct=0,Jt=Et.length;Ct<Jt;Ct++)it=Et[Ct],wt?qt&&e.texSubImage2D(n.TEXTURE_2D,Ct,0,0,it.width,it.height,_t,B,it.data):e.texImage2D(n.TEXTURE_2D,Ct,lt,it.width,it.height,0,_t,B,it.data);T.generateMipmaps=!1}else wt?(Dt&&e.texStorage2D(n.TEXTURE_2D,se,lt,nt.width,nt.height),qt&&St(T,nt,_t,B)):e.texImage2D(n.TEXTURE_2D,0,lt,nt.width,nt.height,0,_t,B,nt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){wt&&Dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,se,lt,Et[0].width,Et[0].height,nt.depth);for(let Ct=0,Jt=Et.length;Ct<Jt;Ct++)if(it=Et[Ct],T.format!==Fn)if(_t!==null)if(wt){if(qt)if(T.layerUpdates.size>0){const ue=Jc(it.width,it.height,T.format,T.type);for(const Ft of T.layerUpdates){const Ae=it.data.subarray(Ft*ue/it.data.BYTES_PER_ELEMENT,(Ft+1)*ue/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ct,0,0,Ft,it.width,it.height,1,_t,Ae)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ct,0,0,0,it.width,it.height,nt.depth,_t,it.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ct,lt,it.width,it.height,nt.depth,0,it.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?qt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Ct,0,0,0,it.width,it.height,nt.depth,_t,B,it.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Ct,lt,it.width,it.height,nt.depth,0,_t,B,it.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{wt&&Dt&&e.texStorage2D(n.TEXTURE_2D,se,lt,Et[0].width,Et[0].height);for(let Ct=0,Jt=Et.length;Ct<Jt;Ct++)it=Et[Ct],T.format!==Fn?_t!==null?wt?qt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Ct,0,0,it.width,it.height,_t,it.data):e.compressedTexImage2D(n.TEXTURE_2D,Ct,lt,it.width,it.height,0,it.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?qt&&e.texSubImage2D(n.TEXTURE_2D,Ct,0,0,it.width,it.height,_t,B,it.data):e.texImage2D(n.TEXTURE_2D,Ct,lt,it.width,it.height,0,_t,B,it.data)}else if(T.isDataArrayTexture)if(wt){if(Dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,se,lt,nt.width,nt.height,nt.depth),qt)if(T.layerUpdates.size>0){const Ct=Jc(nt.width,nt.height,T.format,T.type);for(const Jt of T.layerUpdates){const ue=nt.data.subarray(Jt*Ct/nt.data.BYTES_PER_ELEMENT,(Jt+1)*Ct/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Jt,nt.width,nt.height,1,_t,B,ue)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,_t,B,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,lt,nt.width,nt.height,nt.depth,0,_t,B,nt.data);else if(T.isData3DTexture)wt?(Dt&&e.texStorage3D(n.TEXTURE_3D,se,lt,nt.width,nt.height,nt.depth),qt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,_t,B,nt.data)):e.texImage3D(n.TEXTURE_3D,0,lt,nt.width,nt.height,nt.depth,0,_t,B,nt.data);else if(T.isFramebufferTexture){if(Dt)if(wt)e.texStorage2D(n.TEXTURE_2D,se,lt,nt.width,nt.height);else{let Ct=nt.width,Jt=nt.height;for(let ue=0;ue<se;ue++)e.texImage2D(n.TEXTURE_2D,ue,lt,Ct,Jt,0,_t,B,null),Ct>>=1,Jt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const Ct=n.canvas;if(Ct.hasAttribute("layoutsubtree")||Ct.setAttribute("layoutsubtree","true"),nt.parentNode!==Ct){Ct.appendChild(nt),f.add(T),Ct.onpaint=Jt=>{const ue=Jt.changedElements;for(const Ft of f)ue.includes(Ft.image)&&(Ft.needsUpdate=!0)},Ct.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,nt);else{const ue=n.RGBA,Ft=n.RGBA,Ae=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ue,Ft,Ae,nt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Et.length>0){if(wt&&Dt){const Ct=ht(Et[0]);e.texStorage2D(n.TEXTURE_2D,se,lt,Ct.width,Ct.height)}for(let Ct=0,Jt=Et.length;Ct<Jt;Ct++)it=Et[Ct],wt?qt&&e.texSubImage2D(n.TEXTURE_2D,Ct,0,0,_t,B,it):e.texImage2D(n.TEXTURE_2D,Ct,lt,_t,B,it);T.generateMipmaps=!1}else if(wt){if(Dt){const Ct=ht(nt);e.texStorage2D(n.TEXTURE_2D,se,lt,Ct.width,Ct.height)}qt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,B,nt)}else e.texImage2D(n.TEXTURE_2D,0,lt,_t,B,nt);M(T)&&T.mipmapsAutoUpdate===!0&&g(gt),Mt.__version=mt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function zt(D,T,q){if(T.image.length!==6)return;const gt=ie(D,T),Z=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+q);const mt=i.get(Z);if(Z.version!==mt.__version||gt===!0){e.activeTexture(n.TEXTURE0+q);const Mt=Me.getPrimaries(Me.workingColorSpace),tt=T.colorSpace===Bi?null:Me.getPrimaries(T.colorSpace),nt=T.colorSpace===Bi||Mt===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);const _t=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,lt=[];for(let Ft=0;Ft<6;Ft++)!_t&&!B?lt[Ft]=_(T.image[Ft],!0,s.maxCubemapSize):lt[Ft]=B?T.image[Ft].image:T.image[Ft],lt[Ft]=vt(T,lt[Ft]);const it=lt[0],Et=r.convert(T.format,T.colorSpace),wt=r.convert(T.type);let Dt=w(T.internalFormat,Et,wt,T.normalized,T.colorSpace);const qt=T.isVideoTexture!==!0,se=mt.__version===void 0||gt===!0,Ct=Z.dataReady;let Jt=b(T,it);Yt(n.TEXTURE_CUBE_MAP,T);let ue;if(T.isDepthTexture){if(Dt=x(T.format===Si,T.type),se)if(qt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Dt,it.width,it.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Dt,it.width,it.height,0,Et,wt,null)}else if(_t){qt&&se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Jt,Dt,it.width,it.height);for(let Ft=0;Ft<6;Ft++){ue=lt[Ft].mipmaps;for(let Ae=0;Ae<ue.length;Ae++){const sn=ue[Ae];T.format!==Fn?Et!==null?qt?Ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ae,0,0,sn.width,sn.height,Et,sn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ae,Dt,sn.width,sn.height,0,sn.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ae,0,0,sn.width,sn.height,Et,wt,sn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ae,Dt,sn.width,sn.height,0,Et,wt,sn.data)}}}else{if(ue=T.mipmaps,qt&&se){ue.length>0&&Jt++;const Ft=ht(lt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Jt,Dt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(B){qt?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,lt[Ft].width,lt[Ft].height,Et,wt,lt[Ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Dt,lt[Ft].width,lt[Ft].height,0,Et,wt,lt[Ft].data);for(let Ae=0;Ae<ue.length;Ae++){const Di=ue[Ae].image[Ft].image;qt?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ae+1,0,0,Di.width,Di.height,Et,wt,Di.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ae+1,Dt,Di.width,Di.height,0,Et,wt,Di.data)}}else{qt?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,Et,wt,lt[Ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Dt,Et,wt,lt[Ft]);for(let Ae=0;Ae<ue.length;Ae++){const sn=ue[Ae];qt?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ae+1,0,0,Et,wt,sn.image[Ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ae+1,Dt,Et,wt,sn.image[Ft])}}}M(T)&&T.mipmapsAutoUpdate===!0&&g(n.TEXTURE_CUBE_MAP),mt.__version=Z.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Lt(D,T,q,gt,Z,mt){const Mt=r.convert(q.format,q.colorSpace),tt=r.convert(q.type),nt=w(q.internalFormat,Mt,tt,q.normalized,q.colorSpace),_t=i.get(T),B=i.get(q);if(B.__renderTarget=T,!_t.__hasExternalTextures){const lt=Math.max(1,T.width>>mt),it=Math.max(1,T.height>>mt);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?e.texImage3D(Z,mt,nt,lt,it,T.depth,0,Mt,tt,null):e.texImage2D(Z,mt,nt,lt,it,0,Mt,tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),Y(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,Z,B.__webglTexture,0,st(T)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,gt,Z,B.__webglTexture,mt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Qt(D,T,q){if(n.bindRenderbuffer(n.RENDERBUFFER,D),T.depthBuffer){const gt=T.depthTexture,Z=gt&&gt.isDepthTexture?gt.type:null,mt=x(T.stencilBuffer,Z),Mt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Y(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st(T),mt,T.width,T.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,st(T),mt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,mt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,D)}else{const gt=T.textures;for(let Z=0;Z<gt.length;Z++){const mt=gt[Z],Mt=r.convert(mt.format,mt.colorSpace),tt=r.convert(mt.type),nt=w(mt.internalFormat,Mt,tt,mt.normalized,mt.colorSpace);Y(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st(T),nt,T.width,T.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,st(T),nt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,nt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Gt(D,T,q){const gt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Z=i.get(T.depthTexture);Z.__renderTarget=T;const mt=gt?T.depthTexture.image[0]:T.depthTexture.image;(!Z.__webglTexture||mt.width!==T.width||mt.height!==T.height)&&(mt.width=T.width,mt.height=T.height,T.depthTexture.needsUpdate=!0),gt?dt(T.depthTexture,0):ot(T.depthTexture,0);const Mt=Z.__webglTexture,tt=st(T),nt=gt?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,_t=T.depthTexture.format===Si?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Vi)Y(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,nt,Mt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,_t,nt,Mt,0);else if(T.depthTexture.format===Si)Y(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,nt,Mt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,_t,nt,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(D){const T=i.get(D),q=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const gt=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),gt){const Z=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,gt.removeEventListener("dispose",Z)};gt.addEventListener("dispose",Z),T.__depthDisposeCallback=Z}T.__boundDepthTexture=gt}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let gt=0;gt<6;gt++)Gt(T.__webglFramebuffer[gt],D,gt);else D.texture.mipmaps.length>0?Gt(T.__webglFramebuffer[0],D,0):Gt(T.__webglFramebuffer,D,0);else if(q){T.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[gt]),T.__webglDepthbuffer[gt]===void 0)T.__webglDepthbuffer[gt]=n.createRenderbuffer(),Qt(T.__webglDepthbuffer[gt],D,!1);else{const Z=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer[gt];n.bindRenderbuffer(n.RENDERBUFFER,mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,mt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Qt(T.__webglDepthbuffer,D,!1);else{const Z=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,mt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(D,T,q){const gt=i.get(D);T!==void 0&&Lt(gt.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&le(D)}function fe(D){const T=D.texture,q=i.get(D),gt=i.get(T);D.addEventListener("dispose",I),A(D);const Z=D.textures,mt=D.isWebGLCubeRenderTarget===!0,Mt=Z.length>1;if(Mt||(gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture()),gt.__version=T.version,o.memory.textures++),mt){q.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(T.mipmaps.length>0){q.__webglFramebuffer[tt]=[];for(let nt=0;nt<T.mipmaps.length;nt++)q.__webglFramebuffer[tt][nt]=n.createFramebuffer()}else q.__webglFramebuffer[tt]=n.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let tt=0;tt<T.mipmaps.length;tt++)q.__webglFramebuffer[tt]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Mt)for(let tt=0,nt=Z.length;tt<nt;tt++){const _t=i.get(Z[tt]);_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&Y(D)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let tt=0;tt<Z.length;tt++){const nt=Z[tt];q.__webglColorRenderbuffer[tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[tt]);const _t=r.convert(nt.format,nt.colorSpace),B=r.convert(nt.type),lt=w(nt.internalFormat,_t,B,nt.normalized,nt.colorSpace,D.isXRRenderTarget===!0),it=st(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,it,lt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,q.__webglColorRenderbuffer[tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Qt(q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(mt){e.bindTexture(n.TEXTURE_CUBE_MAP,gt.__webglTexture),Yt(n.TEXTURE_CUBE_MAP,T);for(let tt=0;tt<6;tt++)if(T.mipmaps.length>0)for(let nt=0;nt<T.mipmaps.length;nt++)Lt(q.__webglFramebuffer[tt][nt],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,nt);else Lt(q.__webglFramebuffer[tt],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);M(T)?g(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let tt=0,nt=Z.length;tt<nt;tt++){const _t=Z[tt],B=i.get(_t);let lt=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(lt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,B.__webglTexture),Yt(lt,_t),Lt(q.__webglFramebuffer,D,_t,n.COLOR_ATTACHMENT0+tt,lt,0),M(_t)&&g(lt)}e.unbindTexture()}else{let tt=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(tt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,gt.__webglTexture),Yt(tt,T),T.mipmaps.length>0)for(let nt=0;nt<T.mipmaps.length;nt++)Lt(q.__webglFramebuffer[nt],D,T,n.COLOR_ATTACHMENT0,tt,nt);else Lt(q.__webglFramebuffer,D,T,n.COLOR_ATTACHMENT0,tt,0);M(T)?g(tt):T.mipmaps.length>0&&n.texParameteri(tt,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&le(D)}function W(D){const T=D.textures;for(let q=0,gt=T.length;q<gt;q++){const Z=T[q];if(M(Z)&&Z.mipmapsAutoUpdate===!0){const mt=y(D),Mt=i.get(Z).__webglTexture;e.bindTexture(mt,Mt),g(mt),e.unbindTexture()}}}const Le=[];function oe(D){if(D.samples>0){if(Y(D)===!1){const T=D.textures,q=D.width,gt=D.height;let Z=n.COLOR_BUFFER_BIT;const mt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=i.get(D),tt=T.length>1;if(tt)for(let _t=0;_t<T.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let _t=0;_t<T.length;_t++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[_t]);const B=i.get(T[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,B,0)}n.blitFramebuffer(0,0,q,gt,0,0,q,gt,Z,n.NEAREST),l===!0&&(Le.length=0,Le.push(n.COLOR_ATTACHMENT0+_t),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Le.push(mt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),tt)for(let _t=0;_t<T.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[_t]);const B=i.get(T[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,B,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){const T=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function st(D){return Math.min(s.maxSamples,D.samples)}function Y(D){const T=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Rt(D){const T=o.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function vt(D,T){const q=D.colorSpace,gt=D.format,Z=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==Ko&&q!==Bi&&(Me.getTransfer(q)===Te?(gt!==Fn||Z!==bn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Se("WebGLTextures: Unsupported texture color space:",q)),T}function ht(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=at,this.resetTextureUnits=F,this.getTextureUnits=k,this.setTextureUnits=$,this.setTexture2D=ot,this.setTexture2DArray=K,this.setTexture3D=yt,this.setTextureCube=dt,this.rebindTextures=ce,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=Y,this.dispose=O}function Mv(n,t){function e(i,s=Bi){let r;const o=Me.getTransfer(s);if(i===bn)return n.UNSIGNED_BYTE;if(i===_0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===M0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Yh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wh)return n.BYTE;if(i===Xh)return n.SHORT;if(i===ks)return n.UNSIGNED_SHORT;if(i===x0)return n.INT;if(i===ai)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===Mn)return n.HALF_FLOAT;if(i===$h)return n.ALPHA;if(i===Zh)return n.RGB;if(i===Fn)return n.RGBA;if(i===Vi)return n.DEPTH_COMPONENT;if(i===Si)return n.DEPTH_STENCIL;if(i===y0)return n.RED;if(i===ha)return n.RED_INTEGER;if(i===cs)return n.RG;if(i===S0)return n.RG_INTEGER;if(i===b0)return n.RGBA_INTEGER;if(i===ko||i===Bo||i===Go||i===Ho)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sl||i===bl||i===wl||i===El)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===El)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tl||i===Al||i===Rl||i===Cl||i===Pl||i===Zo||i===Dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Tl||i===Al)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Rl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Cl)return r.COMPRESSED_R11_EAC;if(i===Pl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Zo)return r.COMPRESSED_RG11_EAC;if(i===Dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ll||i===Il||i===Nl||i===Ul||i===Fl||i===Ol||i===zl||i===kl||i===Bl||i===Gl||i===Hl||i===Vl||i===Wl||i===Xl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ll)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Il)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ul)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ol)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ql||i===Yl||i===$l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ql)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zl||i===Jl||i===Jo||i===Kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Zl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ls?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sv=`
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

}`;class bv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new hd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ke({vertexShader:yv,fragmentShader:Sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pt(new je(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wv extends fs{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,m=null;const S=typeof XRWebGLBinding<"u",v=new bv,p={},_=e.getContextAttributes();let M=null,g=null;const y=[],w=[],x=new Tt;let b=null,A=null;const R=new Qe;R.viewport=new ze;const P=new Qe;P.viewport=new ze;const I=[R,P],z=new Ip;let L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ot=y[V];return ot===void 0&&(ot=new Ca,y[V]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(V){let ot=y[V];return ot===void 0&&(ot=new Ca,y[V]=ot),ot.getGripSpace()},this.getHand=function(V){let ot=y[V];return ot===void 0&&(ot=new Ca,y[V]=ot),ot.getHandSpace()};function G(V){const ot=w.indexOf(V.inputSource);if(ot===-1)return;const K=y[ot];K!==void 0&&(K.update(V.inputSource,V.frame,c||o),K.dispatchEvent({type:V.type,data:V.inputSource}))}function H(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",et);for(let V=0;V<y.length;V++){const ot=w[V];ot!==null&&(w[V]=null,y[V].disconnect(ot))}L=null,O=null,v.reset();for(const V in p)delete p[V];if(t.setRenderTarget(M),u=null,d=null,f=null,s=null,g=null,at.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),A!==null){const V=A.camera;V.fov=A.fov,V.zoom=A.zoom,V.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",H),s.addEventListener("inputsourceschange",et),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,yt=null,dt=null;_.depth&&(dt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=_.stencil?Si:Vi,yt=_.stencil?ls:ai);const Pt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Pt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),g=new cn(d.textureWidth,d.textureHeight,{format:Fn,type:bn,depthTexture:new hs(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const K={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),g=new cn(u.framebufferWidth,u.framebufferHeight,{format:Fn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),at.setContext(s),at.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function et(V){for(let ot=0;ot<V.removed.length;ot++){const K=V.removed[ot],yt=w.indexOf(K);yt>=0&&(w[yt]=null,y[yt].disconnect(K))}for(let ot=0;ot<V.added.length;ot++){const K=V.added[ot];let yt=w.indexOf(K);if(yt===-1){for(let Pt=0;Pt<y.length;Pt++)if(Pt>=w.length){w.push(K),yt=Pt;break}else if(w[Pt]===null){w[Pt]=K,yt=Pt;break}if(yt===-1)break}const dt=y[yt];dt&&dt.connect(K)}}function U(V,ot){ot===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ot.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let ot=V.near,K=V.far;v.texture!==null&&(v.depthNear>0&&(ot=v.depthNear),v.depthFar>0&&(K=v.depthFar)),z.near=P.near=R.near=ot,z.far=P.far=R.far=K,(L!==z.near||O!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),L=z.near,O=z.far),z.layers.mask=V.layers.mask|6,R.layers.mask=z.layers.mask&-5,P.layers.mask=z.layers.mask&-3;const yt=V.parent,dt=z.cameras;U(z,yt);for(let Pt=0;Pt<dt.length;Pt++)U(dt[Pt],yt);z.projectionMatrix.copy(R.projectionMatrix),z.projectionMatrixInverse.copy(R.projectionMatrixInverse),A===null&&V.isPerspectiveCamera&&(A={camera:V,fov:V.fov,zoom:V.zoom}),F(V,z,yt)};function F(V,ot,K){K===null?V.matrix.copy(ot.matrixWorld):(V.matrix.copy(K.matrixWorld),V.matrix.invert(),V.matrix.multiply(ot.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ot.projectionMatrix),V.projectionMatrixInverse.copy(ot.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Bs*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=V)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(z)},this.getCameraTexture=function(V){return p[V]};let k=null;function $(V,ot){if(h=ot.getViewerPose(c||o),m=ot,h!==null){const K=h.views;u!==null&&(t.setRenderTargetFramebuffer(g,u.framebuffer),t.setRenderTarget(g));let yt=!1;K.length!==z.cameras.length&&(z.cameras.length=0,yt=!0);for(let Bt=0;Bt<K.length;Bt++){const Yt=K[Bt];let ie=null;if(u!==null)ie=u.getViewport(Yt);else{const St=f.getViewSubImage(d,Yt);ie=St.viewport,Bt===0&&(t.setRenderTargetTextures(g,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(g))}let ft=I[Bt];ft===void 0&&(ft=new Qe,ft.layers.enable(Bt),ft.viewport=new ze,I[Bt]=ft),ft.matrix.fromArray(Yt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(Yt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(ie.x,ie.y,ie.width,ie.height),Bt===0&&(z.matrix.copy(ft.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),yt===!0&&z.cameras.push(ft)}const dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=i.getBinding();const Bt=f.getDepthInformation(K[0]);Bt&&Bt.isValid&&Bt.texture&&v.init(Bt,s.renderState)}if(dt&&dt.includes("camera-access")&&S){t.state.unbindTexture(),f=i.getBinding();for(let Bt=0;Bt<K.length;Bt++){const Yt=K[Bt].camera;if(Yt){let ie=p[Yt];ie||(ie=new hd,p[Yt]=ie);const ft=f.getCameraImage(Yt);ie.sourceTexture=ft}}}}for(let K=0;K<y.length;K++){const yt=w[K],dt=y[K];yt!==null&&dt!==void 0&&dt.update(yt,ot,c||o)}k&&k(V,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),m=null}const at=new Sd;at.setAnimationLoop($),this.setAnimationLoop=function(V){k=V},this.dispose=function(){}}}const Ev=new re,Ld=new he;Ld.set(-1,0,0,0,1,0,0,0,1);function Tv(n,t){function e(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function i(v,p){p.color.getRGB(v.fogColor.value,_d(n)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function s(v,p,_,M,g){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(v,p):p.isMeshLambertMaterial?(r(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(v,p),f(v,p)):p.isMeshPhongMaterial?(r(v,p),h(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(v,p),d(v,p),p.isMeshPhysicalMaterial&&u(v,p,g)):p.isMeshMatcapMaterial?(r(v,p),m(v,p)):p.isMeshDepthMaterial?r(v,p):p.isMeshDistanceMaterial?(r(v,p),S(v,p)):p.isMeshNormalMaterial?r(v,p):p.isLineBasicMaterial?(o(v,p),p.isLineDashedMaterial&&a(v,p)):p.isPointsMaterial?l(v,p,_,M):p.isSpriteMaterial?c(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,e(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,e(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===gn&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,e(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===gn&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,e(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,e(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);const _=t.get(p),M=_.envMap,g=_.envMapRotation;M&&(v.envMap.value=M,v.envMapRotation.value.setFromMatrix4(Ev.makeRotationFromEuler(g)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Ld),v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,v.aoMapTransform))}function o(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,e(p.map,v.mapTransform))}function a(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function l(v,p,_,M){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*_,v.scale.value=M*.5,p.map&&(v.map.value=p.map,e(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function c(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,e(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function h(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function f(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function d(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function u(v,p,_){v.ior.value=p.ior,p.diffuseRoughness>0&&(v.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.retroreflectivity>0&&(v.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=_.texture,v.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,p){p.matcap&&(v.matcap.value=p.matcap)}function S(v,p){const _=t.get(p).light;v.referencePosition.value.setFromMatrixPosition(_.matrixWorld),v.nearDistance.value=_.shadow.camera.near,v.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Av(n,t,e,i){let s={},r={};function o(_,M){const g=M.program;i.uniformBlockBinding(_,g,s[_.id])}function a(_,M){let g=s[_.id];g===void 0&&(m(_),g=l(_),s[_.id]=g,_.addEventListener("dispose",v));const y=M.program;i.updateUBOMapping(_,y);const w=t.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){const M=n.createBuffer(),g=_.__size,y=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,g,y),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(_){const M=s[_.id],g=_.uniforms,y=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,x=g.length;w<x;w++){const b=g[w];if(Array.isArray(b))for(let A=0,R=b.length;A<R;A++)h(b[A],w,A,y);else h(b,w,0,y)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,M,g,y){if(d(_,M,g,y)===!0){const w=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let A=0;A<x.length;A++){const R=x[A],P=S(R,!0);f(R,_.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,_.__data)}}function f(_,M,g){typeof _=="number"||typeof _=="boolean"?M[g]=_:_.isMatrix3?(M[g]=_.elements[0],M[g+1]=_.elements[1],M[g+2]=_.elements[2],M[g+3]=0,M[g+4]=_.elements[3],M[g+5]=_.elements[4],M[g+6]=_.elements[5],M[g+7]=0,M[g+8]=_.elements[6],M[g+9]=_.elements[7],M[g+10]=_.elements[8],M[g+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-g),g):_.toArray(M,g)}function d(_,M,g,y){const w=_.value,x=M+"_"+g;if(Array.isArray(w)){y[x]===void 0&&(y[x]=[]);const b=y[x];let A=!1;for(let R=0;R<w.length;R++)u(w[R],b,R)===!0&&(A=!0);return A}return u(w,y,x)}function u(_,M,g){if(M[g]===void 0)return typeof _=="number"||typeof _=="boolean"?M[g]=_:ArrayBuffer.isView(_)?M[g]=_.slice():M[g]=_.clone(),!0;{const y=M[g];if(typeof _=="number"||typeof _=="boolean"){if(y!==_)return M[g]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(y.equals(_)===!1)return y.copy(_),!0}}return!1}function m(_){const M=_.uniforms;let g=0;const y=16;for(let x=0,b=M.length;x<b;x++){const A=Array.isArray(M[x])?M[x]:[M[x]];for(let R=0,P=A.length;R<P;R++){const I=A[R],z=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(M[x])||Array.isArray(I.value);let O=g;for(let H=0,et=z.length;H<et;H++){const U=z[H],F=S(U,L),k=g%y,$=k%F.boundary,at=k+$;g+=$,at!==0&&y-at<F.storage&&(g+=y-at),H===0&&(O=g),g+=F.storage}const G=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new G((g-O)/Float32Array.BYTES_PER_ELEMENT),I.__offset=O}}const w=g%y;return w>0&&(g+=y-w),_.__size=g,_.__cache={},this}function S(_,M){const g={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(g.boundary=4,g.storage=4):_.isVector2?(g.boundary=8,g.storage=8):_.isVector3||_.isColor?(g.boundary=16,g.storage=12):_.isVector4?(g.boundary=16,g.storage=16):_.isMatrix3?(g.boundary=16,g.storage=48):_.isMatrix4?(g.boundary=16,g.storage=64):_.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(g.boundary=16,g.storage=_.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(g.boundary=16,g.storage=Math.ceil(g.storage/16)*16),g}function v(_){const M=_.target;M.removeEventListener("dispose",v),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:p}}const Rv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let jn=null;function Cv(){return jn===null&&(jn=new Wi(Rv,16,16,cs,Mn),jn.name="DFG_LUT",jn.minFilter=mn,jn.magFilter=mn,jn.wrapS=yi,jn.wrapT=yi,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}class ga{constructor(t={}){const{canvas:e=eu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=bn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const S=u,v=new Set([b0,S0,ha]),p=new Set([bn,ai,ks,ls,_0,M0]),_=new Uint32Array(4),M=new Int32Array(4),g={textures:[],min:[],max:[],resolution:[]};let y=null,w=null;const x=[],b=[];let A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let P=!1,I=null,z=null,L=null,O=null;this._outputColorSpace=Xe;let G=0,H=0,et=null,U=-1,F=null;const k=new ze,$=new ze;let at=null;const V=new bt(0);let ot=0,K=e.width,yt=e.height,dt=1,Pt=null,te=null;const Bt=new ze(0,0,K,yt),Yt=new ze(0,0,K,yt);let ie=!1;const ft=new Lr,St=new C0;let At=!1,zt=!1;const Lt=new re,Qt=new N,Gt=new ze,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ce=!1;function fe(){return et===null?dt:1}let W=i;function Le(C,X){return e.getContext(C,X)}let oe,st,Y,Rt,vt,ht,D,T,q,gt,Z,mt,Mt,tt,nt,_t,B,lt,it,Et,wt,Dt,qt;try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${h0}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",ue,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),W===null){const X="webgl2";if(W=Le(X,C),W===null)throw Le(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(C){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),Se("WebGLRenderer: "+C.message),C}function se(){oe=new I1(W),oe.init(),wt=new Mv(W,oe),st=new S1(W,oe,t,wt),Y=new xv(W,oe),st.reversedDepthBuffer&&d&&Y.buffers.depth.setReversed(!0),z=W.createFramebuffer(),L=W.createFramebuffer(),O=W.createFramebuffer(),Rt=new F1(W),vt=new sv,ht=new _v(W,oe,Y,vt,st,wt,Rt),D=new L1(R),T=new zp(W),Dt=new M1(W,T),q=new N1(W,T,Rt,Dt),gt=new z1(W,q,T,Dt,Rt),lt=new O1(W,st,ht),nt=new b1(vt),Z=new iv(R,D,oe,st,Dt,nt),mt=new Tv(R,vt),Mt=new ov,tt=new fv(oe),B=new _1(R,D,Y,gt,m,l),_t=new vv(R,gt,st),qt=new Av(W,Rt,st,Y),it=new y1(W,oe,Rt),Et=new U1(W,oe,Rt),Rt.programs=Z.programs,R.capabilities=st,R.extensions=oe,R.properties=vt,R.renderLists=Mt,R.shadowMap=_t,R.state=Y,R.info=Rt}S!==bn&&(A=new B1(S,e.width,e.height,a,s,r));const Ct=new wv(R,W);this.xr=Ct,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const C=oe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=oe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(C){C!==void 0&&(dt=C,this.setSize(K,yt,!1))},this.getSize=function(C){return C.set(K,yt)},this.setSize=function(C,X,rt=!0){if(Ct.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}K=C,yt=X,e.width=Math.floor(C*dt),e.height=Math.floor(X*dt),rt===!0&&(e.style.width=C+"px",e.style.height=X+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(K*dt,yt*dt).floor()},this.setDrawingBufferSize=function(C,X,rt){K=C,yt=X,dt=rt,e.width=Math.floor(C*rt),e.height=Math.floor(X*rt),this.setViewport(0,0,C,X)},this.setEffects=function(C){if(S===bn){Se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let X=0;X<C.length;X++)if(C[X].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(k)},this.getViewport=function(C){return C.copy(Bt)},this.setViewport=function(C,X,rt,J){C.isVector4?Bt.set(C.x,C.y,C.z,C.w):Bt.set(C,X,rt,J),Y.viewport(k.copy(Bt).multiplyScalar(fe()).round())},this.getScissor=function(C){return C.copy(Yt)},this.setScissor=function(C,X,rt,J){C.isVector4?Yt.set(C.x,C.y,C.z,C.w):Yt.set(C,X,rt,J),Y.scissor($.copy(Yt).multiplyScalar(fe()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(C){Y.setScissorTest(ie=C)},this.setOpaqueSort=function(C){Pt=C},this.setTransparentSort=function(C){te=C},this.getClearColor=function(C){return C.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,rt=!0){let J=0;if(C){let Q=!1;if(et!==null){const Nt=et.texture.format;Q=v.has(Nt)}if(Q){const Nt=et.texture.type,Ht=p.has(Nt),It=B.getClearColor(),kt=B.getClearAlpha(),$t=It.r,ae=It.g,xe=It.b;Ht?(_[0]=$t,_[1]=ae,_[2]=xe,_[3]=kt,W.clearBufferuiv(W.COLOR,0,_)):(M[0]=$t,M[1]=ae,M[2]=xe,M[3]=kt,W.clearBufferiv(W.COLOR,0,M))}else J|=W.COLOR_BUFFER_BIT}X&&(J|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(J|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&W.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),I=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),B.dispose(),Mt.dispose(),tt.dispose(),ht.dispose(),vt.dispose(),D.dispose(),gt.dispose(),q.dispose(),Dt.dispose(),qt.dispose(),Z.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",Z0),Ct.removeEventListener("sessionend",J0),qi.stop()};function Jt(C){C.preventDefault(),hc("WebGLRenderer: Context Lost."),P=!0}function ue(){hc("WebGLRenderer: Context Restored."),P=!1;const C=Rt.autoReset,X=_t.enabled,rt=_t.autoUpdate,J=_t.needsUpdate,Q=_t.type;se(),Rt.autoReset=C,_t.enabled=X,_t.autoUpdate=rt,_t.needsUpdate=J,_t.type=Q}function Ft(C){Se("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ae(C){const X=C.target;X.removeEventListener("dispose",Ae),sn(X)}function sn(C){Di(C),vt.remove(C)}function Di(C){const X=vt.get(C).programs;X!==void 0&&(X.forEach(function(rt){Z.releaseProgram(rt)}),C.isShaderMaterial&&Z.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,rt,J,Q,Nt){X===null&&(X=le);const Ht=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,It=ef(C,X,rt,J,Q);Y.setMaterial(J,Ht);let kt=rt.index,$t=1;if(J.wireframe===!0){if(kt=q.getWireframeAttribute(rt),kt===void 0)return;$t=2}const ae=rt.drawRange,xe=rt.attributes.position;let Wt=ae.start*$t,_e=(ae.start+ae.count)*$t;Nt!==null&&(Wt=Math.max(Wt,Nt.start*$t),_e=Math.min(_e,(Nt.start+Nt.count)*$t)),kt!==null?(Wt=Math.max(Wt,0),_e=Math.min(_e,kt.count)):xe!=null&&(Wt=Math.max(Wt,0),_e=Math.min(_e,xe.count));const Ye=_e-Wt;if(Ye<0||Ye===1/0)return;Dt.setup(Q,J,It,rt,kt);let Ie,De=it;if(kt!==null&&(Ie=T.get(kt),De=Et,De.setIndex(Ie)),Q.isMesh)J.wireframe===!0?(Y.setLineWidth(J.wireframeLinewidth*fe()),De.setMode(W.LINES)):De.setMode(W.TRIANGLES);else if(Q.isLine){let dn=J.linewidth;dn===void 0&&(dn=1),Y.setLineWidth(dn*fe()),Q.isLineSegments?De.setMode(W.LINES):Q.isLineLoop?De.setMode(W.LINE_LOOP):De.setMode(W.LINE_STRIP)}else Q.isPoints?De.setMode(W.POINTS):Q.isSprite&&De.setMode(W.TRIANGLES);if(Q.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))De.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const dn=Q._multiDrawStarts,Xt=Q._multiDrawCounts,vn=Q._multiDrawCount,we=kt?T.get(kt).bytesPerElement:1,Yi=vt.get(J).currentProgram.getUniforms();for(let fn=0;fn<vn;fn++)Yi.setValue(W,"_gl_DrawID",fn),De.render(dn[fn]/we,Xt[fn])}else if(Q.isInstancedMesh)De.renderInstances(Wt,Ye,Q.count);else if(rt.isInstancedBufferGeometry){const dn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Xt=Math.min(rt.instanceCount,dn);De.renderInstances(Wt,Ye,Xt)}else De.render(Wt,Ye)};function $0(C,X,rt,J){I!==null&&C.isNodeMaterial&&I.setObject(J,C),At===!0&&nt.setState(C,rt,!1),C.transparent===!0&&C.side===Ve&&C.forceSinglePass===!1?(C.side=gn,C.needsUpdate=!0,Ks(C,X,J),C.side=os,C.needsUpdate=!0,Ks(C,X,J),C.side=Ve):Ks(C,X,J)}this.compile=function(C,X,rt=null){rt===null&&(rt=C),I!==null&&I.renderStart(C,X,rt),w=tt.get(rt),w.init(X),b.push(w),rt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(X.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),C!==rt&&C.traverseVisible(function(Q){Q.isLight&&Q.layers.test(X.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),w.setupLights(),I!==null&&I.updateLights(w.state.lightsArray),zt=this.localClippingEnabled,At=nt.init(this.clippingPlanes,zt),At===!0&&nt.setGlobalState(this.clippingPlanes,X),I!==null&&_t.render(w.state.shadowsArray,rt,X);const J=new Set;return C.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Nt=Q.material;if(Nt)if(Array.isArray(Nt))for(let Ht=0;Ht<Nt.length;Ht++){const It=Nt[Ht];$0(It,rt,X,Q),J.add(It)}else $0(Nt,rt,X,Q),J.add(Nt)}),w=b.pop(),I!==null&&I.renderEnd(),J},this.compileAsync=function(C,X,rt=null){const J=this.compile(C,X,rt);return new Promise(Q=>{function Nt(){if(J.forEach(function(Ht){const kt=vt.get(Ht).currentProgram;(kt===void 0||kt.isReady())&&J.delete(Ht)}),J.size===0){Q(C);return}setTimeout(Nt,10)}oe.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let xa=null;function jd(C){xa&&xa(C)}function Z0(){qi.stop()}function J0(){qi.start()}const qi=new Sd;qi.setAnimationLoop(jd),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(C){xa=C,Ct.setAnimationLoop(C),C===null?qi.stop():qi.start()},Ct.addEventListener("sessionstart",Z0),Ct.addEventListener("sessionend",J0),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){Se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(C,X);const rt=Ct.enabled===!0&&Ct.isPresenting===!0,J=A!==null&&(et===null||rt)&&A.begin(R,et);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(X),X=Ct.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,X,et),w=tt.get(C,b.length),w.init(X),w.state.textureUnits=ht.getTextureUnits(),b.push(w),Lt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?St.setFromArrayCamera(X):ft.setFromProjectionMatrix(Lt,Yn,X.reversedDepth),zt=this.localClippingEnabled,At=nt.init(this.clippingPlanes,zt),y=Mt.get(C,x.length),y.init(),x.push(y),this.info.render.frame++,Ct.enabled===!0&&Ct.isPresenting===!0){const Ht=R.xr.getDepthSensingMesh();Ht!==null&&_a(Ht,X,-1/0,R.sortObjects)}_a(C,X,0,R.sortObjects),y.finish(),I!==null&&I.updateLights(w.state.lightsArray),R.sortObjects===!0&&y.sort(Pt,te),ce=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,ce&&B.addToRenderList(y,C),this.info.autoReset===!0&&this.info.reset(),At===!0&&nt.beginShadows();const Q=w.state.shadowsArray;if(_t.render(Q,C,X),At===!0&&nt.endShadows(),(J&&A.hasRenderPass())===!1){const Ht=y.opaque,It=y.transmissive;if(w.setupLights(),X.isArrayCamera){const kt=X.cameras;if(It.length>0)for(let $t=0,ae=kt.length;$t<ae;$t++){const xe=kt[$t];Q0(Ht,It,C,xe)}ce&&B.render(C);for(let $t=0,ae=kt.length;$t<ae;$t++){const xe=kt[$t];K0(y,C,xe,xe.viewport)}}else It.length>0&&Q0(Ht,It,C,X),ce&&B.render(C),K0(y,C,X)}et!==null&&H===0&&(ht.updateMultisampleRenderTarget(et),ht.updateRenderTargetMipmap(et)),J&&A.end(R),C.isScene===!0&&C.onAfterRender(R,C,X),Dt.resetDefaultState(),U=-1,F=null,b.pop(),b.length>0?(w=b[b.length-1],ht.setTextureUnits(w.state.textureUnits),At===!0&&nt.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?y=x[x.length-1]:y=null,I!==null&&I.renderEnd()};function _a(C,X,rt,J){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)rt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){const Ht=X.isArrayCamera?St:ft;if(!C.frustumCulled||C.intersectsFrustum(Ht)){J&&Gt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Lt);const It=gt.update(C),kt=C.material;kt.visible&&y.push(C,It,kt,rt,Gt.z,null,X)}}else if(C.isMesh||C.isLine||C.isPoints){const Ht=X.isArrayCamera?St:ft;if(!C.frustumCulled||C.intersectsFrustum(Ht)){const It=gt.update(C),kt=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Gt.copy(C.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Gt.copy(It.boundingSphere.center)),Gt.applyMatrix4(C.matrixWorld).applyMatrix4(Lt)),Array.isArray(kt)){const $t=It.groups;for(let ae=0,xe=$t.length;ae<xe;ae++){const Wt=$t[ae],_e=kt[Wt.materialIndex];_e&&_e.visible&&y.push(C,It,_e,rt,Gt.z,Wt,X)}}else kt.visible&&y.push(C,It,kt,rt,Gt.z,null,X)}}}const Nt=C.children;for(let Ht=0,It=Nt.length;Ht<It;Ht++)_a(Nt[Ht],X,rt,J)}function K0(C,X,rt,J){const{opaque:Q,transmissive:Nt,transparent:Ht}=C;w.setupLightsView(rt),At===!0&&nt.setGlobalState(R.clippingPlanes,rt),J&&Y.viewport(k.copy(J)),Q.length>0&&qr(Q,X,rt),Nt.length>0&&qr(Nt,X,rt),Ht.length>0&&qr(Ht,X,rt),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function Q0(C,X,rt,J){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[J.id]===void 0){const Wt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[J.id]=new cn(1,1,{generateMipmaps:!0,type:Wt?Mn:bn,minFilter:Un,samples:Math.max(4,st.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}const Nt=w.state.transmissionRenderTarget[J.id],Ht=J.viewport||k;Nt.setSize(Ht.z*R.transmissionResolutionScale,Ht.w*R.transmissionResolutionScale);const It=R.getRenderTarget(),kt=R.getActiveCubeFace(),$t=R.getActiveMipmapLevel();R.setRenderTarget(Nt),R.getClearColor(V),ot=R.getClearAlpha(),ot<1&&R.setClearColor(16777215,.5),R.clear(),ce&&B.render(rt);const ae=R.toneMapping;R.toneMapping=bi;const xe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),w.setupLightsView(J),At===!0&&nt.setGlobalState(R.clippingPlanes,J),qr(C,rt,J),ht.updateMultisampleRenderTarget(Nt),ht.updateRenderTargetMipmap(Nt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let _e=0,Ye=X.length;_e<Ye;_e++){const Ie=X[_e],{object:De,geometry:dn,material:Xt,group:vn}=Ie;if(Xt.side===Ve&&De.layers.test(J.layers)){const we=Xt.side;Xt.side=gn,Xt.needsUpdate=!0,j0(De,rt,J,dn,Xt,vn),Xt.side=we,Xt.needsUpdate=!0,Wt=!0}}Wt===!0&&(ht.updateMultisampleRenderTarget(Nt),ht.updateRenderTargetMipmap(Nt))}R.setRenderTarget(It,kt,$t),R.setClearColor(V,ot),xe!==void 0&&(J.viewport=xe),R.toneMapping=ae}function qr(C,X,rt){const J=X.isScene===!0?X.overrideMaterial:null;for(let Q=0,Nt=C.length;Q<Nt;Q++){const Ht=C[Q],{object:It,geometry:kt,group:$t}=Ht;let ae=Ht.material;ae.allowOverride===!0&&J!==null&&(ae=J),It.layers.test(rt.layers)&&j0(It,X,rt,kt,ae,$t)}}function j0(C,X,rt,J,Q,Nt){I!==null&&Q.isNodeMaterial&&I.setObject(C,Q),C.onBeforeRender(R,X,rt,J,Q,Nt),C.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Q.onBeforeRender(R,X,rt,J,C,Nt),Q.transparent===!0&&Q.side===Ve&&Q.forceSinglePass===!1?(Q.side=gn,Q.needsUpdate=!0,R.renderBufferDirect(rt,X,J,Q,C,Nt),Q.side=os,Q.needsUpdate=!0,R.renderBufferDirect(rt,X,J,Q,C,Nt),Q.side=Ve):R.renderBufferDirect(rt,X,J,Q,C,Nt),C.onAfterRender(R,X,rt,J,Q,Nt)}function tc(C){let X=0;for(const rt of C)rt.texture!==null&&X++;return X}function Ks(C,X,rt){X.isScene!==!0&&(X=le);const J=vt.get(C),Q=w.state.lights,Nt=w.state.shadowsArray,Ht=Q.state.version,It=Z.getParameters(C,Q.state,Nt,X,rt,w.state.lightProbeGridArray),kt=Z.getProgramCacheKey(It);let $t=J.programs;J.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?X.environment:null,J.fog=X.fog;const ae=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;J.envMap=D.get(C.envMap||J.environment,ae),J.envMapRotation=J.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,$t===void 0&&(C.addEventListener("dispose",Ae),$t=new Map,J.programs=$t,J.programVariants=new Map);let xe=$t.get(kt);if(xe!==void 0){if(J.currentProgram===xe&&J.lightsStateVersion===Ht)return nc(C,It),xe}else It.uniforms=Z.getUniforms(C),I!==null&&C.isNodeMaterial&&I.build(C,rt,It),C.onBeforeCompile(It,R),xe=Z.acquireProgram(It,kt),$t.set(kt,xe),J.uniforms=It.uniforms;const Wt=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Wt.clippingPlanes=nt.uniform),nc(C,It),J.needsLights=sf(C),J.lightsStateVersion=Ht,J.needsLights&&(Wt.ambientLightColor.value=Q.state.ambient,Wt.lightProbe.value=Q.state.probe,Wt.sunLights.value=Q.state.sun,Wt.sunLightShadows.value=Q.state.sunShadow,Wt.directionalLights.value=Q.state.directional,Wt.directionalLightShadows.value=Q.state.directionalShadow,Wt.spotLights.value=Q.state.spot,Wt.spotLightShadows.value=Q.state.spotShadow,Wt.rectAreaLights.value=Q.state.rectArea,Wt.ltc_1.value=Q.state.rectAreaLTC1,Wt.ltc_2.value=Q.state.rectAreaLTC2,Wt.pointLights.value=Q.state.point,Wt.pointLightShadows.value=Q.state.pointShadow,Wt.hemisphereLights.value=Q.state.hemi,Wt.sunShadowMatrix.value=Q.state.sunShadowMatrix,Wt.sunShadowCascade.value=Q.state.sunShadowCascade,Wt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Wt.spotLightMatrix.value=Q.state.spotLightMatrix,Wt.spotLightMap.value=Q.state.spotLightMap,Wt.pointShadowMatrix.value=Q.state.pointShadowMatrix),J.numLightProbeGrids=tc(w.state.lightProbeGridArray),J.currentProgram=xe,J.uniformsList=null,xe}function tf(C,X,rt,J,Q){const Nt=vt.get(C),Ht=Nt.currentProgram.id+","+J+","+Q;let It=Nt.programVariants.get(Ht);return It===void 0?(It=Ks(C,X,rt),Nt.programVariants.set(Ht,It)):(Nt.currentProgram=It,Nt.uniformsList=null,Nt.outputColorSpace=J,Nt.toneMapping=Q),It}function ec(C){if(C.uniformsList===null){const X=C.currentProgram.getUniforms();C.uniformsList=Vo.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function nc(C,X){const rt=vt.get(C);rt.outputColorSpace=X.outputColorSpace,rt.batching=X.batching,rt.batchingColor=X.batchingColor,rt.instancing=X.instancing,rt.instancingColor=X.instancingColor,rt.instancingMorph=X.instancingMorph,rt.skinning=X.skinning,rt.morphTargets=X.morphTargets,rt.morphNormals=X.morphNormals,rt.morphColors=X.morphColors,rt.morphTargetsCount=X.morphTargetsCount,rt.numClippingPlanes=X.numClippingPlanes,rt.numIntersection=X.numClipIntersection,rt.vertexAlphas=X.vertexAlphas,rt.vertexTangents=X.vertexTangents,rt.toneMapping=X.toneMapping}function ef(C,X,rt,J,Q){X.isScene!==!0&&(X=le),ht.resetTextureUnits();const Nt=X.fog,Ht=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?X.environment:null,It=et===null?R.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Me.workingColorSpace,kt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,$t=D.get(J.envMap||Ht,kt),ae=J.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,xe=!!rt.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Wt=!!rt.morphAttributes.position,_e=!!rt.morphAttributes.normal,Ye=!!rt.morphAttributes.color;let Ie=bi;J.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Ie=R.toneMapping);const De=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,dn=De!==void 0?De.length:0,Xt=vt.get(J),vn=w.state.lights;if(At===!0&&(zt===!0||C!==F)){const Be=C===F&&J.id===U;nt.setState(J,C,Be)}let we=!1,Yi=!1;J.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==vn.state.version||Q.isBatchedMesh&&Xt.batching===!1||!Q.isBatchedMesh&&Xt.batching===!0||Q.isBatchedMesh&&Xt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Xt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Xt.instancing===!1||!Q.isInstancedMesh&&Xt.instancing===!0||Q.isSkinnedMesh&&Xt.skinning===!1||!Q.isSkinnedMesh&&Xt.skinning===!0||Q.isInstancedMesh&&Xt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Xt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Xt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Xt.instancingMorph===!1&&Q.morphTexture!==null||Xt.envMap!==$t||J.fog===!0&&Xt.fog!==Nt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==nt.numPlanes||Xt.numIntersection!==nt.numIntersection)||Xt.vertexAlphas!==ae||Xt.vertexTangents!==xe||Xt.morphTargets!==Wt||Xt.morphNormals!==_e||Xt.morphColors!==Ye||Xt.morphTargetsCount!==dn||Xt.numLightProbeGrids!==tc(w.state.lightProbeGridArray)?we=!0:(Xt.outputColorSpace!==It||Xt.toneMapping!==Ie)&&(Yi=!0):(we=!0,Xt.__version=J.version);let fn=Xt.currentProgram;(we===!0||Yi===!0)&&(fn=Yi===!0?tf(J,X,Q,It,Ie):Ks(J,X,Q),I&&J.isNodeMaterial&&I.onUpdateProgram(J,fn,Xt));let Yr=!1,Li=!1,$i=!1;const ye=fn.getUniforms(),hn=Xt.uniforms;if(Y.useProgram(fn.program)&&(Yr=!0,Li=!0,$i=!0),J.id!==U&&(U=J.id,Li=!0),Yr||F!==C){Y.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ye.setValue(W,"projectionMatrix",C.projectionMatrix),ye.setValue(W,"viewMatrix",C.matrixWorldInverse);const rn=ye.map.cameraPosition;rn!==void 0&&rn.setValue(W,Qt.setFromMatrixPosition(C.matrixWorld)),st.logarithmicDepthBuffer&&ye.setValue(W,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ye.setValue(W,"isOrthographic",C.isOrthographicCamera===!0),F!==C&&(F=C,Li=!0,$i=!0)}if(Xt.needsLights&&(vn.state.sunShadowMap.length>0&&ye.setValue(W,"sunShadowMap",vn.state.sunShadowMap,ht),vn.state.directionalShadowMap.length>0&&ye.setValue(W,"directionalShadowMap",vn.state.directionalShadowMap,ht),vn.state.spotShadowMap.length>0&&ye.setValue(W,"spotShadowMap",vn.state.spotShadowMap,ht),vn.state.pointShadowMap.length>0&&ye.setValue(W,"pointShadowMap",vn.state.pointShadowMap,ht)),Q.isSkinnedMesh){ye.setOptional(W,Q,"bindMatrix"),ye.setOptional(W,Q,"bindMatrixInverse");const Be=Q.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),ye.setValue(W,"boneTexture",Be.boneTexture,ht))}Q.isBatchedMesh&&(ye.setOptional(W,Q,"batchingTexture"),ye.setValue(W,"batchingTexture",Q._matricesTexture,ht),ye.setOptional(W,Q,"batchingIdTexture"),ye.setValue(W,"batchingIdTexture",Q._indirectTexture,ht),ye.setOptional(W,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ye.setValue(W,"batchingColorTexture",Q._colorsTexture,ht));const On=rt.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&lt.update(Q,rt,fn),(Li||Xt.receiveShadow!==Q.receiveShadow)&&(Xt.receiveShadow=Q.receiveShadow,ye.setValue(W,"receiveShadow",Q.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&X.environment!==null&&(hn.envMapIntensity.value=X.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=Cv()),Li){if(ye.setValue(W,"toneMappingExposure",R.toneMappingExposure),Xt.needsLights&&nf(hn,$i),Nt&&J.fog===!0&&mt.refreshFogUniforms(hn,Nt),mt.refreshMaterialUniforms(hn,J,dt,yt,w.state.transmissionRenderTarget[C.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){const Be=g;let rn=0;for(const fi of w.state.lightProbeGridArray)fi.texture!==null&&(Be.textures[rn]=fi.texture,Be.min[rn]=fi.boundingBox.min,Be.max[rn]=fi.boundingBox.max,Be.resolution[rn]=fi.resolution,rn++);for(const fi in Be)Be[fi].length=rn;hn.probesSH.value=Be.textures,hn.probesMin.value=Be.min,hn.probesMax.value=Be.max,hn.probesResolution.value=Be.resolution}Vo.upload(W,ec(Xt),hn,ht)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Vo.upload(W,ec(Xt),hn,ht),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ye.setValue(W,"center",Q.center),ye.setValue(W,"modelViewMatrix",Q.modelViewMatrix),ye.setValue(W,"normalMatrix",Q.normalMatrix),ye.setValue(W,"modelMatrix",Q.matrixWorld),J.uniformsGroups!==void 0){const Be=J.uniformsGroups;for(let rn=0,fi=Be.length;rn<fi;rn++){const sc=Be[rn];qt.update(sc,fn),qt.bind(sc,fn)}}return fn}function nf(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.sunLights.needsUpdate=X,C.sunLightShadows.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function sf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(C,X,rt){const J=vt.get(C);J.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),vt.get(C.texture).__webglTexture=X,vt.get(C.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:rt,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){const rt=vt.get(C);rt.__webglFramebuffer=X,rt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(C,X=0,rt=0){et=C,G=X,H=rt;let J=null,Q=!1,Nt=!1;if(C){const It=vt.get(C);if(It.__useDefaultFramebuffer!==void 0){Y.bindFramebuffer(W.FRAMEBUFFER,It.__webglFramebuffer),k.copy(C.viewport),$.copy(C.scissor),at=C.scissorTest,Y.viewport(k),Y.scissor($),Y.setScissorTest(at),U=-1;return}else if(It.__webglFramebuffer===void 0)ht.setupRenderTarget(C);else if(It.__hasExternalTextures)ht.rebindTextures(C,vt.get(C.texture).__webglTexture,vt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ae=C.depthTexture;if(It.__boundDepthTexture!==ae){if(ae!==null&&vt.has(ae)&&(C.width!==ae.image.width||C.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(C)}}const kt=C.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Nt=!0);const $t=vt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($t[X])?J=$t[X][rt]:J=$t[X],Q=!0):C.samples>0&&ht.useMultisampledRTT(C)===!1?J=vt.get(C).__webglMultisampledFramebuffer:Array.isArray($t)?J=$t[rt]:J=$t,k.copy(C.viewport),$.copy(C.scissor),at=C.scissorTest}else k.copy(Bt).multiplyScalar(dt).floor(),$.copy(Yt).multiplyScalar(dt).floor(),at=ie;if(rt!==0&&(J=z),Y.bindFramebuffer(W.FRAMEBUFFER,J)&&Y.drawBuffers(C,J),Y.viewport(k),Y.scissor($),Y.setScissorTest(at),Q){const It=vt.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+X,It.__webglTexture,rt)}else if(Nt){const It=X;for(let kt=0;kt<C.textures.length;kt++){const $t=vt.get(C.textures[kt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+kt,$t.__webglTexture,rt,It)}}else if(C!==null&&rt!==0){const It=vt.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,It.__webglTexture,rt)}U=-1};function ic(C){const X=vt.get(C);return(X.__readFormat!==C.format||X.__readType!==C.type)&&(X.__readFormat=C.format,X.__readType=C.type,X.__formatReadable=st.textureFormatReadable(C.format),X.__typeReadable=st.textureTypeReadable(C.type)),X}this.readRenderTargetPixels=function(C,X,rt,J,Q,Nt,Ht,It=0){if(!(C&&C.isWebGLRenderTarget)){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=vt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ht!==void 0&&(kt=kt[Ht],Array.isArray(kt)&&(kt=kt[0])),kt){Y.bindFramebuffer(W.FRAMEBUFFER,kt);try{const $t=C.textures[It],ae=$t.format,xe=$t.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+It);const Wt=ic($t);if(Wt.__formatReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-J&&rt>=0&&rt<=C.height-Q&&W.readPixels(X,rt,J,Q,wt.convert(ae),wt.convert(xe),Nt)}finally{const $t=et!==null?vt.get(et).__webglFramebuffer:null;Y.bindFramebuffer(W.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(C,X,rt,J,Q,Nt,Ht,It=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=vt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ht!==void 0&&(kt=kt[Ht],Array.isArray(kt)&&(kt=kt[0])),kt)if(X>=0&&X<=C.width-J&&rt>=0&&rt<=C.height-Q){Y.bindFramebuffer(W.FRAMEBUFFER,kt);const $t=C.textures[It],ae=$t.format,xe=$t.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+It);const Wt=ic($t);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _e=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,_e),W.bufferData(W.PIXEL_PACK_BUFFER,Nt.byteLength,W.STREAM_READ),W.readPixels(X,rt,J,Q,wt.convert(ae),wt.convert(xe),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);const Ye=et!==null?vt.get(et).__webglFramebuffer:null;Y.bindFramebuffer(W.FRAMEBUFFER,Ye);const Ie=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await nu(W,Ie,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,_e),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Nt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(_e),W.deleteSync(Ie),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,rt=0){const J=Math.pow(2,-rt),Q=Math.floor(C.image.width*J),Nt=Math.floor(C.image.height*J),Ht=X!==null?X.x:0,It=X!==null?X.y:0;ht.setTexture2D(C,0),W.copyTexSubImage2D(W.TEXTURE_2D,rt,0,0,Ht,It,Q,Nt),Y.unbindTexture()},this.copyTextureToTexture=function(C,X,rt=null,J=null,Q=0,Nt=0){let Ht,It,kt,$t,ae,xe,Wt,_e,Ye;const Ie=C.isCompressedTexture?C.mipmaps[Nt]:C.image;if(rt!==null)Ht=rt.max.x-rt.min.x,It=rt.max.y-rt.min.y,kt=rt.isBox3?rt.max.z-rt.min.z:1,$t=rt.min.x,ae=rt.min.y,xe=rt.isBox3?rt.min.z:0;else{const ye=Math.pow(2,-Q);Ht=Math.floor(Ie.width*ye),It=Math.floor(Ie.height*ye),C.isDataArrayTexture?kt=Ie.depth:C.isData3DTexture?kt=Math.floor(Ie.depth*ye):kt=1,$t=0,ae=0,xe=0}J!==null?(Wt=J.x,_e=J.y,Ye=J.z):(Wt=0,_e=0,Ye=0);const De=wt.convert(X.format),dn=wt.convert(X.type);let Xt;X.isData3DTexture?(ht.setTexture3D(X,0),Xt=W.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(ht.setTexture2DArray(X,0),Xt=W.TEXTURE_2D_ARRAY):(ht.setTexture2D(X,0),Xt=W.TEXTURE_2D),Y.activeTexture(W.TEXTURE0),Y.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,X.flipY),Y.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Y.pixelStorei(W.UNPACK_ALIGNMENT,X.unpackAlignment);const vn=Y.getParameter(W.UNPACK_ROW_LENGTH),we=Y.getParameter(W.UNPACK_IMAGE_HEIGHT),Yi=Y.getParameter(W.UNPACK_SKIP_PIXELS),fn=Y.getParameter(W.UNPACK_SKIP_ROWS),Yr=Y.getParameter(W.UNPACK_SKIP_IMAGES);Y.pixelStorei(W.UNPACK_ROW_LENGTH,Ie.width),Y.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ie.height),Y.pixelStorei(W.UNPACK_SKIP_PIXELS,$t),Y.pixelStorei(W.UNPACK_SKIP_ROWS,ae),Y.pixelStorei(W.UNPACK_SKIP_IMAGES,xe);const Li=C.isDataArrayTexture||C.isData3DTexture,$i=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){const ye=vt.get(C),hn=vt.get(X),On=vt.get(ye.__renderTarget),Be=vt.get(hn.__renderTarget);Y.bindFramebuffer(W.READ_FRAMEBUFFER,On.__webglFramebuffer),Y.bindFramebuffer(W.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let rn=0;rn<kt;rn++)Li&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,vt.get(C).__webglTexture,Q,xe+rn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,vt.get(X).__webglTexture,Nt,Ye+rn)),W.blitFramebuffer($t,ae,$t+Ht,ae+It,Wt,_e,Wt+Ht,_e+It,W.DEPTH_BUFFER_BIT,W.NEAREST);Y.bindFramebuffer(W.READ_FRAMEBUFFER,null),Y.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Q!==0||C.isRenderTargetTexture||vt.has(C)){const ye=vt.get(C),hn=vt.get(X);Y.bindFramebuffer(W.READ_FRAMEBUFFER,L),Y.bindFramebuffer(W.DRAW_FRAMEBUFFER,O);for(let On=0;On<kt;On++)Li?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ye.__webglTexture,Q,xe+On):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ye.__webglTexture,Q),$i?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,hn.__webglTexture,Nt,Ye+On):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,hn.__webglTexture,Nt),Q!==0?W.blitFramebuffer($t,ae,$t+Ht,ae+It,Wt,_e,Wt+Ht,_e+It,W.COLOR_BUFFER_BIT,W.NEAREST):$i?W.copyTexSubImage3D(Xt,Nt,Wt,_e,Ye+On,$t,ae,Ht,It):W.copyTexSubImage2D(Xt,Nt,Wt,_e,$t,ae,Ht,It);Y.bindFramebuffer(W.READ_FRAMEBUFFER,null),Y.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else $i?C.isDataTexture||C.isData3DTexture?W.texSubImage3D(Xt,Nt,Wt,_e,Ye,Ht,It,kt,De,dn,Ie.data):X.isCompressedArrayTexture?W.compressedTexSubImage3D(Xt,Nt,Wt,_e,Ye,Ht,It,kt,De,Ie.data):W.texSubImage3D(Xt,Nt,Wt,_e,Ye,Ht,It,kt,De,dn,Ie):C.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Nt,Wt,_e,Ht,It,De,dn,Ie.data):C.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Nt,Wt,_e,Ie.width,Ie.height,De,Ie.data):W.texSubImage2D(W.TEXTURE_2D,Nt,Wt,_e,Ht,It,De,dn,Ie);Y.pixelStorei(W.UNPACK_ROW_LENGTH,vn),Y.pixelStorei(W.UNPACK_IMAGE_HEIGHT,we),Y.pixelStorei(W.UNPACK_SKIP_PIXELS,Yi),Y.pixelStorei(W.UNPACK_SKIP_ROWS,fn),Y.pixelStorei(W.UNPACK_SKIP_IMAGES,Yr),Nt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&W.generateMipmap(Xt),Y.unbindTexture()},this.initRenderTarget=function(C){vt.get(C).__webglFramebuffer===void 0&&ht.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ht.setTextureCube(C,0):C.isData3DTexture?ht.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ht.setTexture2DArray(C,0):ht.setTexture2D(C,0),Y.unbindTexture()},this.resetState=function(){G=0,H=0,et=null,Y.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}}class Id extends Jn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const t=new Ne;t.deleteAttribute("uv");const e=new Re({side:gn}),i=new Re,s=new k0(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new pt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Zn(t,i,6),a=new We;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const l=new pt(t,As(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new pt(t,As(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const h=new pt(t,As(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const f=new pt(t,As(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const d=new pt(t,As(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const u=new pt(t,As(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function As(n){return new Ei({color:0,emissive:16777215,emissiveIntensity:n})}const Wo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Js{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Pv=new $s(-1,1,1,-1,0,1);class Dv extends Pe{constructor(){super(),this.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Kt([0,2,0,0,2,0],2))}}const Lv=new Dv;class G0{constructor(t){this._mesh=new pt(Lv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Pv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Iv extends Js{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ke?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Gi.clone(t.uniforms),this.material=new ke({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new G0(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class xh extends Js{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Nv extends Js{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Uv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new Tt);this._width=i.width,this._height=i.height,e=new cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Mn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Iv(Wo),this.copyPass.material.blending=_n,this.timer=new Np}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}xh!==void 0&&(o instanceof xh?i=!0:o instanceof Nv&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const wo={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Tt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new re},cameraProjectionMatrixInverse:{value:new re},cameraWorldMatrix:{value:new re},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new N(-1,-1,-1)},sceneBoxMax:{value:new N(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Eo={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Ka={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Fv(n=5){const t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=Ov(t),i=e.length,s=new Uint8Array(i*4);for(let o=0;o<i;++o){const a=e[o],l=2*Math.PI*a/i,c=new N(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}const r=new Wi(s,t,t);return r.wrapS=oi,r.wrapT=oi,r.needsUpdate=!0,r}function Ov(n){const t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=t*t,i=Array(e).fill(0);let s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),i[s*t+r]!==0){r-=2,s++;continue}else i[s*t+r]=o++;r++,s--}return i}const To={defines:{SAMPLES:16,SAMPLE_VECTORS:Nd(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Tt},cameraProjectionMatrixInverse:{value:new re},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Nd(n,t,e){const i=zv(n,t,e);let s="vec3[SAMPLES](";for(let r=0;r<n;r++){const o=i[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<n-1?",":")"}`}return s}function zv(n,t,e){const i=[];for(let s=0;s<n;s++){const r=2*Math.PI*t*s/n,o=Math.pow(s/(n-1),e);i.push(new N(Math.cos(r),Math.sin(r),o))}return i}class kv{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let i,s,r;const o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,f=(l+c)*h,d=l-f,u=c-f,m=t-d,S=e-u;let v,p;m>S?(v=1,p=0):(v=0,p=1);const _=m-v+h,M=S-p+h,g=m-1+2*h,y=S-1+2*h,w=l&255,x=c&255,b=this.perm[w+this.perm[x]]%12,A=this.perm[w+v+this.perm[x+p]]%12,R=this.perm[w+1+this.perm[x+1]]%12;let P=.5-m*m-S*S;P<0?i=0:(P*=P,i=P*P*this._dot(this.grad3[b],m,S));let I=.5-_*_-M*M;I<0?s=0:(I*=I,s=I*I*this._dot(this.grad3[A],_,M));let z=.5-g*g-y*y;return z<0?r=0:(z*=z,r=z*z*this._dot(this.grad3[R],g,y)),70*(i+s+r)}noise3d(t,e,i){let s,r,o,a;const c=(t+e+i)*.3333333333333333,h=Math.floor(t+c),f=Math.floor(e+c),d=Math.floor(i+c),u=1/6,m=(h+f+d)*u,S=h-m,v=f-m,p=d-m,_=t-S,M=e-v,g=i-p;let y,w,x,b,A,R;_>=M?M>=g?(y=1,w=0,x=0,b=1,A=1,R=0):_>=g?(y=1,w=0,x=0,b=1,A=0,R=1):(y=0,w=0,x=1,b=1,A=0,R=1):M<g?(y=0,w=0,x=1,b=0,A=1,R=1):_<g?(y=0,w=1,x=0,b=0,A=1,R=1):(y=0,w=1,x=0,b=1,A=1,R=0);const P=_-y+u,I=M-w+u,z=g-x+u,L=_-b+2*u,O=M-A+2*u,G=g-R+2*u,H=_-1+3*u,et=M-1+3*u,U=g-1+3*u,F=h&255,k=f&255,$=d&255,at=this.perm[F+this.perm[k+this.perm[$]]]%12,V=this.perm[F+y+this.perm[k+w+this.perm[$+x]]]%12,ot=this.perm[F+b+this.perm[k+A+this.perm[$+R]]]%12,K=this.perm[F+1+this.perm[k+1+this.perm[$+1]]]%12;let yt=.6-_*_-M*M-g*g;yt<0?s=0:(yt*=yt,s=yt*yt*this._dot3(this.grad3[at],_,M,g));let dt=.6-P*P-I*I-z*z;dt<0?r=0:(dt*=dt,r=dt*dt*this._dot3(this.grad3[V],P,I,z));let Pt=.6-L*L-O*O-G*G;Pt<0?o=0:(Pt*=Pt,o=Pt*Pt*this._dot3(this.grad3[ot],L,O,G));let te=.6-H*H-et*et-U*U;return te<0?a=0:(te*=te,a=te*te*this._dot3(this.grad3[K],H,et,U)),32*(s+r+o+a)}noise4d(t,e,i,s){const r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,f,d,u,m;const S=(t+e+i+s)*l,v=Math.floor(t+S),p=Math.floor(e+S),_=Math.floor(i+S),M=Math.floor(s+S),g=(v+p+_+M)*c,y=v-g,w=p-g,x=_-g,b=M-g,A=t-y,R=e-w,P=i-x,I=s-b,z=A>R?32:0,L=A>P?16:0,O=R>P?8:0,G=A>I?4:0,H=R>I?2:0,et=P>I?1:0,U=z+L+O+G+H+et,F=o[U][0]>=3?1:0,k=o[U][1]>=3?1:0,$=o[U][2]>=3?1:0,at=o[U][3]>=3?1:0,V=o[U][0]>=2?1:0,ot=o[U][1]>=2?1:0,K=o[U][2]>=2?1:0,yt=o[U][3]>=2?1:0,dt=o[U][0]>=1?1:0,Pt=o[U][1]>=1?1:0,te=o[U][2]>=1?1:0,Bt=o[U][3]>=1?1:0,Yt=A-F+c,ie=R-k+c,ft=P-$+c,St=I-at+c,At=A-V+2*c,zt=R-ot+2*c,Lt=P-K+2*c,Qt=I-yt+2*c,Gt=A-dt+3*c,le=R-Pt+3*c,ce=P-te+3*c,fe=I-Bt+3*c,W=A-1+4*c,Le=R-1+4*c,oe=P-1+4*c,st=I-1+4*c,Y=v&255,Rt=p&255,vt=_&255,ht=M&255,D=a[Y+a[Rt+a[vt+a[ht]]]]%32,T=a[Y+F+a[Rt+k+a[vt+$+a[ht+at]]]]%32,q=a[Y+V+a[Rt+ot+a[vt+K+a[ht+yt]]]]%32,gt=a[Y+dt+a[Rt+Pt+a[vt+te+a[ht+Bt]]]]%32,Z=a[Y+1+a[Rt+1+a[vt+1+a[ht+1]]]]%32;let mt=.6-A*A-R*R-P*P-I*I;mt<0?h=0:(mt*=mt,h=mt*mt*this._dot4(r[D],A,R,P,I));let Mt=.6-Yt*Yt-ie*ie-ft*ft-St*St;Mt<0?f=0:(Mt*=Mt,f=Mt*Mt*this._dot4(r[T],Yt,ie,ft,St));let tt=.6-At*At-zt*zt-Lt*Lt-Qt*Qt;tt<0?d=0:(tt*=tt,d=tt*tt*this._dot4(r[q],At,zt,Lt,Qt));let nt=.6-Gt*Gt-le*le-ce*ce-fe*fe;nt<0?u=0:(nt*=nt,u=nt*nt*this._dot4(r[gt],Gt,le,ce,fe));let _t=.6-W*W-Le*Le-oe*oe-st*st;return _t<0?m=0:(_t*=_t,m=_t*_t*this._dot4(r[Z],W,Le,oe,st)),27*(h+f+d+u+m)}_dot(t,e,i){return t[0]*e+t[1]*i}_dot3(t,e,i,s){return t[0]*e+t[1]*i+t[2]*s}_dot4(t,e,i,s,r){return t[0]*e+t[1]*i+t[2]*s+t[3]*r}}class ni extends Js{constructor(t,e,i=512,s=512,r,o,a){super(),this.width=i,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Fv(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new cn(this.width,this.height,{type:Mn,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new ke({defines:Object.assign({},wo.defines),uniforms:Gi.clone(wo.uniforms),vertexShader:wo.vertexShader,fragmentShader:wo.fragmentShader,blending:_n,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Tp,this.normalMaterial.blending=_n,this.pdMaterial=new ke({defines:Object.assign({},To.defines),uniforms:Gi.clone(To.uniforms),vertexShader:To.vertexShader,fragmentShader:To.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new ke({defines:Object.assign({},Eo.defines),uniforms:Gi.clone(Eo.uniforms),vertexShader:Eo.vertexShader,fragmentShader:Eo.fragmentShader,blending:_n}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new ke({uniforms:Gi.clone(Wo.uniforms),vertexShader:Wo.vertexShader,fragmentShader:Wo.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ul,blendDst:is,blendEquation:si,blendSrcAlpha:fl,blendDstAlpha:is,blendEquationAlpha:si}),this.blendMaterial=new ke({uniforms:Gi.clone(Ka.uniforms),vertexShader:Ka.vertexShader,fragmentShader:Ka.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ar,blendSrc:ul,blendDst:is,blendEquation:si,blendSrcAlpha:fl,blendDstAlpha:is,blendEquationAlpha:si}),this._fsQuad=new G0(null),this._originalClearColor=new bt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){const s=new hs;s.format=Si,s.type=ls,this.normalRenderTarget=new cn(this.width,this.height,{minFilter:Je,magFilter:Je,type:Mn,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}const i=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Nd(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case ni.OUTPUT.Off:break;case ni.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=_n,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case ni.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=_n,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case ni.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=_n,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case ni.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case ni.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=_n,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case ni.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=_n,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,i,s,r){t.getClearColor(this._originalClearColor);const o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,i,s,r){t.getClearColor(this._originalClearColor);const o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,e.push(i))})}_restoreVisibility(){const t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){const e=new kv,i=t*t*4,s=new Uint8Array(i);for(let o=0;o<t;o++)for(let a=0;a<t;a++){const l=o,c=a;s[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}const r=new Wi(s,t,t,Fn,bn);return r.wrapS=oi,r.wrapT=oi,r.needsUpdate=!0,r}}ni.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const Ao={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Bv extends Js{constructor(){super(),this.isOutputPass=!0,this.uniforms=Gi.clone(Ao.uniforms),this.material=new Md({name:Ao.name,uniforms:this.uniforms,vertexShader:Ao.vertexShader,fragmentShader:Ao.fragmentShader}),this._fsQuad=new G0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Me.getTransfer(this._outputColorSpace)===Te&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===u0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===p0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===m0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===as?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===v0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===kr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===g0&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Gv extends Js{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new bt}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}function Ud(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Pe;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){const f=n[h];let d=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0;const f=[];for(let d=0;d<n.length;++d){const u=n[d].index;for(let m=0;m<u.count;++m)f.push(u.getX(m)+h);h+=n[d].attributes.position.count}l.setIndex(f)}for(const h in r){const f=_h(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in o){const f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){const u=[];for(let S=0;S<o[h].length;++S)u.push(o[h][S][d]);const m=_h(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function _h(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new an(o,e,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const f=l/e;for(let d=0,u=h.count;d<u;d++)for(let m=0;m<e;m++){const S=h.getComponent(d,m);a.setComponent(d+f,m,S)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}class H0{p=[];c=[];k=new bt;tri(t,e,i,s,r=-99){this.k.set(s),this.p.push(...t,...e,...i);for(const o of[t,e,i]){const a=o[1]<=r?.7:1;this.c.push(this.k.r*a,this.k.g*a,this.k.b*a)}}quad(t,e,i,s,r,o=-99){this.tri(t,e,i,r,o),this.tri(t,i,s,r,o)}flat(t,e,i,s,r,o){const a=t-s/2,l=t+s/2,c=i-r/2,h=i+r/2;this.quad([a,e,h],[l,e,h],[l,e,c],[a,e,c],o)}box(t,e,i,s,r,o,a,l=a){const c=t-s/2,h=t+s/2,f=i-o/2,d=i+o/2,u=e+r,m=e<.05&&r>.7?e:-99;this.quad([c,e,d],[h,e,d],[h,u,d],[c,u,d],a,m),this.quad([h,e,f],[c,e,f],[c,u,f],[h,u,f],a,m),this.quad([h,e,d],[h,e,f],[h,u,f],[h,u,d],a,m),this.quad([c,e,f],[c,e,d],[c,u,d],[c,u,f],a,m),this.quad([c,u,d],[h,u,d],[h,u,f],[c,u,f],l)}roof(t,e,i,s,r,o,a,l=!1,c=a){const h=s>=r,f=l?0:Math.min(s,r)/2,d=t-s/2,u=t+s/2,m=i-r/2,S=i+r/2,v=e+o,p=.14;for(const[_,M]of[[[d,S],[u,S]],[[u,S],[u,m]],[[u,m],[d,m]],[[d,m],[d,S]]])this.quad([_[0],e-p,_[1]],[M[0],e-p,M[1]],[M[0],e,M[1]],[_[0],e,_[1]],c);if(h){const _=[d+f,v,i],M=[u-f,v,i];this.quad([d,e,S],[u,e,S],M,_,a),this.quad([u,e,m],[d,e,m],_,M,a),this.tri([u,e,S],[u,e,m],M,l?c:a),this.tri([d,e,m],[d,e,S],_,l?c:a)}else{const _=[t,v,m+f],M=[t,v,S-f];this.quad([u,e,S],[u,e,m],_,M,a),this.quad([d,e,m],[d,e,S],M,_,a),this.tri([d,e,S],[u,e,S],M,l?c:a),this.tri([u,e,m],[d,e,m],_,l?c:a)}}geometry(){const t=new Pe;return t.setAttribute("position",new Kt(this.p,3)),t.setAttribute("color",new Kt(this.c,3)),t.computeVertexNormals(),t}}const Hr=n=>()=>(n=n*1664525+1013904223>>>0,n/4294967296),Fe=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),ne=(n,t,e)=>{const i=Fe((e-n)/(t-n));return i*i*(3-2*i)},de=(n,t,e)=>n+(t-n)*e,Mh=new Set(["bars","rails","glass","wire"]),Hv={bars:.055,rails:.055,glass:.05},ti=(n,t,e,i,s,r=0)=>new Ne(n,t,e).translate(i,s+t/2,r),Ro=(n,t,e)=>{const i=Math.max(1,Math.round(n/t));return Array.from({length:i},(s,r)=>e(-n/2+n/i*(r+.5),n/i))},or=(n,t,e,i=e,s=1)=>{const r=Math.max(1,Math.round(n/t));return Array.from({length:r+1},(o,a)=>ti(e,s,i,-n/2+e/2+(n-e)*a/r,0))};function Vv(n,t,e){const i=r=>r/e,s=(r,o)=>{const a=Ud(o.map(l=>l.index?l.toNonIndexed():l));return o.forEach(l=>l.dispose()),{shape:a,stuff:r}};switch(n){case"bars":return[s("metal",[...or(t,1.6,.055),ti(t,i(.035),.035,0,i(.07)),...Ro(t,.14,r=>ti(.022,1-i(.07),.022,r,i(.07)))])];case"rails":{const r=Math.max(2,Math.round(e/.17));return[s("metal",[...or(t,1.4,.055),...Array.from({length:r},(o,a)=>ti(t,i(.026),.026,0,(a+.55)/r-i(.013)))])]}case"picket":return[s("light",[...Ro(t,.17,(o,a)=>{const l=a*.64,c=Math.max(.7,1-i(.07)),h=new Ai([[-l/2,0],[l/2,0],[l/2,c],[0,1],[-l/2,c]].map(([f,d])=>new Tt(f,d)));return new Ri(h,{depth:.03,bevelEnabled:!1}).translate(o,0,.012)}),...[.2,.68].map(o=>ti(t,i(.06),.03,0,o,-.005))])];case"boards":{const r=Math.max(2,Math.round(e/.15));return[s("wood",[...or(t,1.8,.07,.05),...Array.from({length:r},(o,a)=>ti(t,.8/r,.03,0,(a+.16)/r,.03))])]}case"glass":return[s("metal",or(t,1.5,.045)),s("glass",Ro(t,1.5,(r,o)=>ti(o-.1,1-i(.1),.02,r,i(.06))))];case"wire":{const r=new je(t,1).translate(0,.5,0),o=r.attributes.uv;for(let a=0;a<o.count;a+=1)o.setXY(a,o.getX(a)*t/.42,o.getY(a)*e/.42);return[s("metal",[...or(t,1.9,.05),ti(t,i(.028),.028,0,1-i(.028)),ti(t,i(.02),.02,0,i(.03))]),{shape:r,stuff:"wire"}]}case"hedge":{const r=Hr(Math.round(t*100)+7),o=Ro(t,.2,(a,l)=>[.3,.72].map(c=>new ua(1,1).scale(l*.8,.27+r()*.03,.17+r()*.04).rotateY(r()*.5).translate(a+(r()-.5)*.06,c+(r()-.5)*.05,(r()-.5)*.05))).flat();return[s("green",[ti(t,.86,.26,0,0).toNonIndexed(),...o])]}default:return[]}}function Wv(){const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,128,128),t.strokeStyle="#fff",t.lineWidth=5;for(let i=-128;i<=256;i+=32)t.beginPath(),t.moveTo(i,0),t.lineTo(i+128,128),t.moveTo(i,128),t.lineTo(i+128,0),t.stroke();const e=new Pn(n);return e.wrapS=e.wrapT=oi,e.anisotropy=8,e}const V0={},Co=new Map,qs=new Map,ji=new Map,Xv=async n=>new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());async function yh(n){const t=new Blob([n],{type:"image/webp"});if(typeof Image>"u"){const i=await createImageBitmap(t),s=new OffscreenCanvas(i.width,i.height).getContext("2d",{willReadFrequently:!0});return s.drawImage(i,0,0),s.getImageData(0,0,i.width,i.height)}const e=URL.createObjectURL(t);try{const i=new Image;i.src=e,await i.decode();const s=document.createElement("canvas");s.width=i.naturalWidth,s.height=i.naturalHeight;const r=s.getContext("2d",{willReadFrequently:!0});return r.drawImage(i,0,0),r.getImageData(0,0,s.width,s.height)}finally{URL.revokeObjectURL(e)}}async function qv(n){const t=await fetch(V0[n]);if(!t.ok)throw new Error(`${n}: ${t.status}`);const e=new Uint8Array(await t.arrayBuffer()),i=new DataView(e.buffer).getUint32(0,!0),{i:s,n:r,p:o}=JSON.parse(new TextDecoder().decode(e.subarray(4,4+i))),a=4+i,[l,c,h]=await Promise.all([Xv(e.slice(a,a+o[0])),yh(e.slice(a+o[0],a+o[0]+o[1])),yh(e.slice(a+o[0]+o[1],a+o[0]+o[1]+o[2]))]);let f=0;const d=g=>{const y=f;return f+=g*2,w=>l[y+w]|l[y+g+w]<<8},u=(g,y,w,x,b)=>{const A=d(r);let R=0;for(let P=0;P<r;P+=1){const I=A(P);R+=I>>1^-(I&1),g[P*y+w]=R*x+b}},m=new Float32Array(r*3),S=new Float32Array(r*2),v=new Float32Array(r*3);for(let g=0;g<3;g+=1)u(m,3,g,1/2047,-1);for(let g=0;g<2;g+=1)u(S,2,g,1/4095,0);for(let g=0;g<3;g+=1)u(v,3,g,1/60,0);const p=new Uint16Array(s),_=d(s);let M=0;for(let g=0;g<s;g+=1)p[g]=M-_(g),p[g]===M&&(M+=1);qs.set(n,{at:m,face:v,uv:S,index:p,rest:c,mask:h})}async function Fd(n){return V0[n]?(Co.has(n)||Co.set(n,qv(n).catch(()=>{})),await Co.get(n),qs.has(n)||Co.delete(n),qs.has(n)):!1}const Sh=n=>qs.has(n);function Yv({h:n,l:t,shape:e,w:i}){const s=qs.get(e);if(!s)return null;const r=new Pe;r.setAttribute("position",new an(s.at.slice(),3)),r.setAttribute("normal",new an(s.face.slice(),3)),r.setAttribute("uv",new an(s.uv,2)),r.setIndex(new an(s.index,1));const o=r.getAttribute("position");for(let a=0;a<o.count;a+=1)o.setXYZ(a,o.getX(a)*i*.56,(o.getY(a)+1)*n*.5,o.getZ(a)*t*.5);return r.computeBoundingBox(),r}function $v({color:n,shape:t}){const e=`${t}|${n}`,i=ji.get(e);if(i)return ji.delete(e),ji.set(e,i),i;const s=qs.get(t);if(!s)return null;const{mask:r,rest:o}=s,{height:a,width:l}=r,c=new ImageData(l,a),h=new ImageData(l,a),{r:f,g:d,b:u}=new bt(n).convertLinearToSRGB(),m=[f,d,u],S=[.035,.042,.05];for(let M=0;M<r.data.length;M+=4){const g=r.data[M]/255,y=Math.min(1-g,r.data[M+1]/255),w=1-g-y,x=Math.min(1.04,Math.max(.72,.45+.55*r.data[M+2]/160));for(let A=0;A<3;A+=1){const R=o.data[M+A]/255;c.data[M+A]=255*(g*Math.min(1,m[A]*x)+y*S[A]+w*Math.max(0,(R-.04)*(R<.4?.8:1.02)))}const b=(o.data[M]+o.data[M+1]+o.data[M+2])/765;h.data[M+1]=255*(g*.32+y*.1+w*(b>.55?.2:.55)),h.data[M+2]=255*(w*(b>.5?.35:0)),c.data[M+3]=h.data[M+3]=255}const v=(M,g)=>{const y=document.createElement("canvas");y.width=l,y.height=a,y.getContext("2d").putImageData(M,0,0);const w=new Pn(y);return w.flipY=!1,w.anisotropy=4,g&&(w.colorSpace=Xe),w},p=v(h,!1),_=new Re({map:v(c,!0),roughnessMap:p,metalnessMap:p,roughness:1,metalness:1});if(ji.set(e,_),ji.size>8){const[M,g]=ji.entries().next().value;ji.delete(M),g.map?.dispose(),g.roughnessMap?.dispose(),g.dispose()}return _}const Zv=["fabric","seat","frame","sheet","blanket","pillows","cushions","rug","pattern","top","doors","body","legs","shade","pot","main","details"],Vr=["wood","metal","fabric","boucle","leather","stone","glass","gloss","matte"],Od={wood:"#c39a6b",metal:"#c9cbcd",fabric:"#d5c8b5",boucle:"#efe8dc",leather:"#5a3521",stone:"#f1eeea",glass:"#dfecee"},Sr=["wood","tile","stone","concrete","carpet","grass","deck","rock"],s0={wood:"#9c8164",tile:"#e9e5dd",stone:"#f1eeea",concrete:"#a9a6a0",carpet:"#b9aea0",grass:"#6f8f42",deck:"#a9825c",rock:"#9c978e"},zd=(n,t)=>t!=="shade"&&!n.endsWith("rug"),di=n=>new Set(n.split(" ")),Jv=di("car suv motorbike tvwall tvstand soundbar projscreen monitor laptop whiteboard aircon tree bush hedge pine flowers"),Kv=di("sofa loveseat corner chaise usofa chester armchair wing recliner egg beanbag divan bench pouf"),Qv=di("bed single canopy lowbed bunk crib loftbed"),jv=di("chair stool barchair padchair officechair gamerchair"),tx=di("padchair officechair gamerchair"),kd=di("coffee roundcoffee sidetable console table roundtable ovaltable bartable desk plaindesk cornerdesk standdesk dualdesk gamingdesk"),Bd=di("counter lcounter island basin uppers pantry oventower doublesink vanity"),ex=di("drawers dresser wardrobe shelf tallshelf cabinet sideboard nightstand cubby toybox wallshelf tvpanel closet slidedoors clothesrack filecab trunk barcart changing"),nx=di("floorlamp arclamp tablelamp pendant chandelier"),ix=di("plant tallplant palm cactus planter");function sx(n,t,e,i,s,r){if(t==="leaf"||t==="water"||Jv.has(n))return null;const o=Math.max(e,s),a=Math.min(e,s);return n.endsWith("rug")?t==="dark"?"pattern":"rug":nx.has(n)?t==="soft"||t==="light"&&a>.05?"shade":t==="deep"?null:"legs":ix.has(n)?t==="light"||t==="body"||t==="soft"?"pot":null:t==="deep"&&n!=="sofa"?null:Qv.has(n)||n==="sofabed"?t==="soft"?s<.6&&i>.09?"pillows":a>.3?"sheet":"frame":t==="light"?a>.5&&i<.3?"blanket":"frame":t==="body"&&i<.35&&s<.3&&r>.4&&e<1?"cushions":t==="dark"?"legs":n==="sofabed"?"fabric":"frame":n==="lounge"||n==="rocker"?t==="soft"?"cushions":n==="lounge"&&t==="light"?"fabric":o<.1||n==="lounge"&&r<.3?"legs":"frame":Kv.has(n)?t==="soft"?"cushions":t==="dark"||t==="mid"&&a<.1?"legs":"fabric":jv.has(n)?t==="light"||t==="soft"||t==="body"?tx.has(n)?"fabric":"seat":"legs":kd.has(n)?t==="soft"?i<.12?"top":null:r>.34&&(o<.8||i<.03)?null:"legs":Bd.has(n)?t==="soft"?"top":(t==="mid"||t==="body")&&Math.max(i,o)>.3&&i>.05?"doors":null:ex.has(n)?n==="nightstand"&&r>.45?t==="soft"?"shade":null:t==="dark"?r<.02&&i>.04&&i<.35&&o<.1?"legs":null:/shelf|cubby|barcart/.test(n)&&i>.05&&i<.42&&o<.6&&s<.3&&a>.02&&s!==.34?null:t==="soft"?i<.1?"top":null:s<.05&&i>.1&&t!=="mid"?"doors":"body":t==="mid"||t==="dark"?"details":"main"}function rx(n,t){return t==="fabric"?"fabric":t==="frame"||t==="top"&&!Bd.has(n)||t==="doors"||t==="body"||t==="legs"&&kd.has(n)||t==="seat"&&n==="chair"||t==="legs"&&n==="chair"?"wood":null}const W0=({kind:n,p:t,room:e},i)=>{if(!i)return;const s=rx(n,i);return t?.[i]??(s?e?.[s]:void 0)},ox=n=>[1,3,5].map(t=>Number.parseInt(n.slice(t,t+2),16)),ax=(n,t)=>`#${ox(n).map(e=>Math.round(t>0?e+(255-e)*t:e*(1+t)).toString(16).padStart(2,"0")).join("")}`,lx={light:.07,soft:.05,body:0,mid:-.12,dark:-.2,deep:-.3},cx=(n,t)=>ax(n,lx[t]??0),hx=new Set("sofa loveseat corner chaise usofa sofabed chester armchair wing lounge recliner egg rocker beanbag divan pouf bench padchair officechair gamerchair bed single bunk crib canopy lowbed loftbed petbed cattree lounger hammock swing teepee throw changing highchair".split(" ")),dx=(n,t,e,i,s)=>hx.has(n)&&t>=.045&&Math.min(e,i,s)>.05,bh=["rust","navy","cream","sage","white","red","blue","yellow","blackwood"],nn=n=>{const t=new Set(n.split(" "));return e=>t.has(e)},fx=nn("chester lounge recliner"),ux=nn("bed single canopy lowbed divan sofabed"),Qa=nn("bunk crib loftbed"),px=nn("counter lcounter island uppers pantry basin"),mx=nn("fridge widefridge minibar oventower stove cooktop hood dishwasher microwave coffeemaker washer dryer washtower"),gx=nn("toilet bidet tub freetub sink pedestal shower cornershower hottub"),vx=nn("doublesink vanity"),xx=nn("tvwall tvstand tvpanel monitor laptop dualdesk gamingdesk desk plaindesk cornerdesk standdesk projscreen arcade pctower soundbar speaker"),_x=nn("shelf tallshelf wallshelf cubby books toybox bar barcart"),Mx=nn("plant tallplant palm cactus flowers planter bush hedge pine tree"),yx=nn("floorlamp arclamp tablelamp pendant chandelier nightstand"),Sx=nn("picture gallery"),bx=nn("wallmirror floormirror mirrorcab"),wx=nn("car suv motorbike"),Ex=nn("parasol lounger swing gardenbench grill barbecue firepit pergola doghouse trampoline hammock"),Tx=nn("fireplace column roundcolumn firepit"),Ax=nn("sofa loveseat corner chaise usofa chester sofabed armchair wing lounge recliner egg rocker beanbag divan bench pouf"),Rx=nn("crib bunk loftbed changing toybox kidtable highchair teepee cubby horse slide"),Cx=nn("simracing gamingdesk arcade pooltable pingpong foosball treadmill spinbike elliptical weightbench dumbbells punchbag yogarug piano grandpiano drums guitar aquarium petbed cattree");function Px(n,t,e,i,s){const{tone:r,w:o=0,h:a=0,d:l=0,padded:c,form:h}=e;return r==="leaf"&&(t==="pooltable"||t==="foosball")?n.felt:t==="pingpong"&&r==="dark"&&o>1?n.court:r==="water"&&/mirror|slidedoors|vanity/.test(t)?n.mirror:r==="water"&&t==="railing"?n.pane:r==="leaf"?n.leaf:r==="water"?/shower/.test(t)?n.pane:n.water:/shower/.test(t)&&r!=="soft"&&Math.min(o,l)<.03&&a>.8&&Math.max(o,l)>.3?n.pane:t.endsWith("rug")?n.boucle:t==="projscreen"||t==="whiteboard"?r==="soft"?n.white:r==="deep"||r==="dark"?n.black:r==="light"?n.white:n.steel:t==="drape"?r==="dark"||r==="deep"||h==="rod"?n.brass:n.linen:t==="parasol"?r==="light"?n.linen:r==="dark"?n.stone:n.oak:["aircon","acportable","condenser","boiler","radiator","robot","watertank","printer","tank","coffeemaker","waterer","trampoline","fan"].includes(t)?r==="soft"||r==="body"?n.white:r==="light"?n.steel:r==="mid"?n.dark:n.black:["towelrail","dryrack"].includes(t)?h==="rod"||r==="light"?n.chrome:r==="soft"?n.linen:r==="body"?n.sage:n.rust:t==="hamper"?n.boucle:t==="guitar"||t==="drums"?r==="light"?n.brass:r==="soft"?n.white:r==="body"?n.red:r==="mid"?n.walnut:n.black:t==="hammock"?h==="rod"?n.oak:n.linen:t==="doublesink"&&r==="mid"?h==="ball"?n.dark:n.oak:fx(t)?r==="dark"||r==="deep"?n.dark:r==="soft"?n.rust:n.leather:ux(t)||Qa(t)?c?r==="soft"?n.sheet:r==="light"?Qa(t)?n.duvetKid:n.duvet:r==="body"?a>.5?n.sofaDark:n.rust:n.oak:r==="dark"||r==="deep"?n.blackwood:r==="soft"?n.sheet:r==="light"||Qa(t)?n.pale:n.oak:t==="teepee"?r==="dark"||h==="rod"?n.pale:n.linen:t==="horse"?r==="light"||r==="soft"?n.pale:n.oak:t==="gamerchair"||t==="officechair"?c?n.grey:r==="dark"||r==="deep"?n.black:n.steel:t==="egg"?c||r==="soft"?n.boucle:r==="dark"||r==="deep"?n.dark:n.sofa:Ax(t)?r==="dark"||r==="deep"?n.blackwood:r==="soft"?i%2?n.rust:n.sage:s?n.grey:c?r==="mid"?n.sofaDark:n.sofa:r==="mid"?n.oak:n.sofa:px(t)?r==="soft"?n.marble:r==="deep"?a<.03?n.glass:n.black:r==="dark"?a<.03&&o>.3&&l>.3?n.steel:n.brass:r==="light"?n.brass:t==="island"?n.oak:n.front:mx(t)?r==="deep"?n.glass:r==="dark"?n.black:r==="mid"?n.steel:/wash|dryer/.test(t)?n.white:t==="oventower"&&r==="body"?n.front:n.steel:gx(t)?r==="soft"||r==="body"?n.ceramic:r==="mid"?h==="ball"||/tub/.test(t)?n.ceramic:n.stone:r==="light"?n.chrome:n.dark:vx(t)?r==="soft"?n.ceramic:r==="light"?n.chrome:r==="deep"?n.mirror:n.oak:bx(t)?r==="soft"||r==="light"?n.mirror:n.oak:Sx(t)?r==="dark"||r==="deep"?n.blackwood:r==="soft"?n.cream:r==="light"?n.sage:n.rust:t==="nightstand"?h!=="box"&&r!=="mid"&&r!=="dark"?n.shade:r==="mid"||r==="dark"?n.brass:n.oak:yx(t)?r==="soft"||r==="light"&&h!=="rod"?n.shade:t==="nightstand"?r==="mid"?n.brass:n.oak:n.brass:_x(t)?h==="box"&&(r==="dark"||r==="mid")&&o<.6&&a>.03&&a<.4&&l<.35?n[bh[(i*5+2)%bh.length]]:r==="light"||r==="body"?n.pale:r==="soft"?n.white:n.oak:xx(t)?r==="deep"?n.glass:r==="dark"?n.black:r==="mid"?n.dark:r==="soft"?n.oak:n.white:Mx(t)?r==="mid"&&t!=="planter"?n.walnut:r==="dark"||r==="deep"?n.soil:n.terracotta:wx(t)?r==="deep"?h==="disc"||h==="other"?n.rubber:n.glass:r==="soft"?n.white:r==="mid"||r==="dark"?n.dark:n.paint:Tx(t)?r==="deep"?n.black:n.stone:t==="pool"?r==="soft"||r==="light"?n.stone:n.deck:Ex(t)?c?n.linen:r==="deep"||r==="dark"?n.black:r==="soft"?n.linen:n.deck:t==="charger"?r==="light"||r==="soft"?n.white:n.black:t==="vase"?n.ceramic:Rx(t)?n[{light:"pale",body:"white",mid:"blue",dark:"yellow",deep:"green",soft:"pink"}[r]]:Cx(t)?r==="light"||r==="soft"?n.white:r==="body"?n.oak:r==="mid"?n.dark:n.black:n[{light:"pale",body:"oak",mid:"walnut",dark:"black",deep:"black",soft:"oak"}[r]]}const wh={oak:["#c39a6b","wood"],walnut:["#6f4a33","wood"],pale:["#d9bd94","wood"],blackwood:["#2b2623","wood"],deck:["#a9825c","wood"],sofa:["#d5c8b5","fabric"],sofaDark:["#c3b5a1","fabric"],linen:["#f1ece2","fabric"],sheet:["#f6f3ee","fabric"],duvet:["#8d9a90","fabric"],duvetKid:["#7fa0b8","fabric"],boucle:["#efe8dc","boucle"],rust:["#b06a45","fabric"],sage:["#6f7c68","fabric"],navy:["#3c4a5e","fabric"],grey:["#8b8a88","fabric"],leather:["#5a3521","leather"],marble:["#f1eeea","stone"],front:["#5c6a5f",null],white:["#efede8",null],ceramic:["#f5f4f1","gloss"],black:["#17181b",null],glass:["#0b0d10","gloss"],pane:["#dfecee","glass"],steel:["#c9cbcd","metal"],chrome:["#dcdee0","metal"],brass:["#c79a56","metal"],dark:["#2a2a2d","metal"],mirror:["#dfe6ea","metal"],paint:["#39475a","gloss"],rubber:["#141414","matte"],stone:["#9c978e","matte"],terracotta:["#b5633f","matte"],leaf:["#5d7a3f",null],water:["#2f9db0","gloss"],soil:["#5b5142","matte"],shade:["#fff2df",null],felt:["#2f6b4c","matte"],court:["#2c5a7d",null],pink:["#d8a19a",null],blue:["#7f9fb5",null],yellow:["#d9b25f",null],green:["#8aa488",null],red:["#a94e3f",null],cream:["#e5dccb",null]},Dx={tallplant:{pot:["#a86a47","matte"]},plant:{pot:["#ae6e4a","matte"]},padchair:{fabric:["#2b1d16","leather"],legs:["#35261b","wood"]},stool:{seat:["#63442b","wood"],legs:["#483425","wood"]},vase:{main:["#d6d2cd","gloss"]},coffee:{top:["#816a53","wood"],legs:["#a17244","wood"]},drawers:{body:["#372112","wood"],top:["#331e0e","wood"],legs:["#100c07","wood"],doors:["#614b2d","wood"]},sideboard:{body:["#382213","wood"],top:["#331e0e","wood"],legs:["#100c07","wood"],doors:["#614b2d","wood"]},roundtable:{top:["#411c0e","wood"],legs:["#31170e","wood"]},sidetable:{top:["#926239","wood"],legs:["#8e5e36","wood"]},armchair:{fabric:["#1d1d1b","leather"],cushions:["#1d1d1b","leather"],legs:["#815e3e","wood"]}},Lx=new Proxy({},{get:(n,t)=>t}),Ix=(n,t,e,i)=>Px(Lx,n,t,e,i),Nx={kitchen:["tile","#b7b8b6"],bath:["tile","#f2efe9"],laundry:["tile","#f2efe9"],garage:["concrete","#a9a6a0"],outdoor:["grass","#6f8f42"]};function Eh(n,t){const[e,i]=Nx[n]??["wood",s0.wood],s=t?.made;return{made:s??e,color:t?.floor??(s?s0[s]:i)}}function Gd(n,t,e){const i=n.kind.endsWith("rug")?[t==="pattern"?"#8d8172":n.kind==="roundrug"?"#b9a48a":"#e3d9c8","boucle"]:null,[s,r]=i??(t&&Dx[n.kind]?.[t])??wh[e]??wh.white,o=t?n.t?.[t]:void 0;return{color:W0(n,t)??(o?Od[o]:void 0)??s,finish:o??r}}const X0=new Re({vertexColors:!0,roughness:.62,metalness:.02}),Fr=X0.clone(),Ux=(n,t)=>(n?Vr.indexOf(n)+1:0)*4+(n?t:0);function Fx(n,t,e,i,s,r){const o=new Ne(n,.04,t).translate(e,-.02,i),a=o.getAttribute("position").count,{b:l,g:c,r:h}=new bt(r);return o.setAttribute("color",new an(Float32Array.from({length:a*3},(f,d)=>[h,c,l][d%3]),3)),o.setAttribute("finish",new an(new Float32Array(a).fill((Vr.length+1+Sr.indexOf(s))*4),1)),o}const Gn=(...n)=>n.map(t=>`kind == ${Vr.length+1+Sr.indexOf(t)}`).join(" || "),yn=(...n)=>n.map(t=>`kind == ${Vr.indexOf(t)+1}`).join(" || ");Fr.customProgramCacheKey=()=>"homedeck-finish";Fr.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float finish; varying float vFinish; varying vec3 vSpot;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFinish = finish; vSpot = position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vFinish; varying vec3 vSpot;
float dots( vec3 p ) { return fract( sin( dot( p, vec3( 12.9898, 78.233, 37.719 ) ) ) * 43758.5453 ); }
float cloud( vec3 p ) {
  vec3 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); vec2 o = vec2( 0.0, 1.0 );
  return mix( mix( mix( dots( i ), dots( i + o.yxx ), f.x ), mix( dots( i + o.xyx ), dots( i + o.yyx ), f.x ), f.y ), mix( mix( dots( i + o.xxy ), dots( i + o.yxy ), f.x ), mix( dots( i + o.xyy ), dots( i + o.yyy ), f.x ), f.y ), f.z );
}
// How much of a joint, half as wide as \`wide\`, is seen at \`v\`, where one step on the screen is \`far\`.
float joint( float v, float wide, float far ) { return ( 1.0 - smoothstep( wide, wide + far, abs( fract( v + 0.5 ) - 0.5 ) ) ) * min( 1.0, 2.5 * wide / far ); }`).replace("#include <color_fragment>",`#include <color_fragment>
int mark = int( vFinish + 0.5 ), kind = mark / 4, along = mark - kind * 4; float fine = length( fwidth( vSpot ) ); vec2 at = vSpot.xz, step1 = fwidth( at ) + 1e-5;
if ( ${yn("wood")} ) {
  vec3 q = along == 0 ? vSpot : along == 1 ? vSpot.yxz : vSpot.zyx; q += 0.018 * cloud( q * vec3( 2.2, 7.0, 7.0 ) );
  float grain = cloud( q * vec3( 1.6, 26.0, 26.0 ) ) * 0.62 + cloud( q * vec3( 5.0, 90.0, 90.0 ) ) * 0.38 * ( 1.0 - smoothstep( 0.004, 0.014, fine ) );
  diffuseColor.rgb *= 0.7 + 0.5 * grain;
} else if ( ${yn("fabric")} ) {
  vec3 w = sin( vSpot * 420.0 ); diffuseColor.rgb *= 0.93 + 0.14 * cloud( vSpot * 38.0 ) + 0.09 * ( w.x + w.y + w.z ) * ( 1.0 - smoothstep( 0.002, 0.007, fine ) );
} else if ( ${yn("boucle")} ) {
  diffuseColor.rgb *= 0.74 + 0.4 * cloud( vSpot * 62.0 ) * ( 1.0 - smoothstep( 0.008, 0.02, fine ) ) + 0.2 * smoothstep( 0.008, 0.02, fine );
} else if ( ${yn("leather")} ) {
  diffuseColor.rgb *= 0.84 + 0.2 * cloud( vSpot * 9.0 ) + 0.12 * cloud( vSpot * 120.0 ) * ( 1.0 - smoothstep( 0.004, 0.01, fine ) );
} else if ( ${yn("stone")} ) {
  float vein = 1.0 - abs( 2.0 * ( cloud( vSpot * 3.1 ) * 0.62 + cloud( vSpot * 8.0 + 4.0 ) * 0.38 ) - 1.0 );
  diffuseColor.rgb *= 1.0 - 0.36 * pow( vein, 14.0 ) - 0.07 * cloud( vSpot * 5.0 );
} else if ( ${Gn("wood","deck")} ) {
  bool deck = ${Gn("deck")}; float wide = deck ? 0.13 : 0.17, row = floor( at.y / wide ), along = at.x / 1.7 + dots( vec3( row, 3.0, 7.0 ) ), board = floor( along );
  float grain = cloud( vec3( at.x * 1.7 + board * 9.0, at.y * 24.0, row ) ) * 0.6 + cloud( vec3( at.x * 6.0, at.y * 85.0, row ) ) * 0.4 * ( 1.0 - smoothstep( 0.004, 0.014, fine ) );
  diffuseColor.rgb *= ( 0.8 + 0.2 * dots( vec3( row, board, 1.0 ) ) + 0.3 * ( grain - 0.4 ) ) * ( 1.0 - ( deck ? 0.75 : 0.4 ) * joint( at.y / wide, deck ? 0.035 : 0.012, step1.y / wide ) ) * ( 1.0 - 0.4 * joint( along, 0.0014, step1.x / 1.7 ) );
} else if ( ${Gn("tile")} ) {
  vec2 t = at / 0.6, one = floor( t ); diffuseColor.rgb *= ( 0.86 + 0.07 * dots( vec3( one, 2.0 ) ) ) * ( 1.0 - 0.45 * max( joint( t.x, 0.006, step1.x / 0.6 ), joint( t.y, 0.006, step1.y / 0.6 ) ) );
} else if ( ${Gn("stone")} ) {
  vec3 q = vSpot * 0.9; float vein = 1.0 - abs( 2.0 * ( cloud( q * 1.6 ) * 0.62 + cloud( q * 4.4 + 4.0 ) * 0.38 ) - 1.0 );
  diffuseColor.rgb *= ( 1.0 - 0.34 * pow( vein, 16.0 ) - 0.07 * cloud( q * 3.0 ) ) * ( 1.0 - 0.16 * max( joint( at.x / 1.2, 0.002, step1.x / 1.2 ), joint( at.y / 1.2, 0.002, step1.y / 1.2 ) ) );
} else if ( ${Gn("concrete")} ) {
  diffuseColor.rgb *= 0.82 + 0.22 * cloud( vSpot * 1.3 ) + 0.12 * cloud( vSpot * 5.0 ) + 0.05 * cloud( vSpot * 40.0 ) * ( 1.0 - smoothstep( 0.01, 0.03, fine ) );
} else if ( ${Gn("carpet")} ) {
  diffuseColor.rgb *= 0.86 + 0.08 * cloud( vSpot * 4.0 ) + 0.24 * ( cloud( vSpot * 75.0 ) - 0.5 ) * ( 1.0 - smoothstep( 0.008, 0.024, fine ) );
} else if ( ${Gn("grass")} ) {
  diffuseColor.rgb *= 0.56 + 0.2 * cloud( vSpot * 2.2 ) + 0.5 * ( cloud( vSpot * vec3( 46.0 ) ) - 0.5 ) * ( 1.0 - smoothstep( 0.012, 0.04, fine ) );
} else if ( ${Gn("rock")} ) {
  float row = floor( at.y / 0.42 ); vec2 t = vec2( at.x / 0.64 + 0.5 * mod( row, 2.0 ) + 0.16 * dots( vec3( row, 1.0, 1.0 ) ), at.y / 0.42 ); t += 0.05 * ( cloud( vSpot * 7.0 ) - 0.5 );
  diffuseColor.rgb *= ( 0.74 + 0.3 * dots( vec3( floor( t ), 5.0 ) ) + 0.14 * cloud( vSpot * 16.0 ) ) * ( 1.0 - 0.5 * max( joint( t.x, 0.02, step1.x / 0.64 ), joint( t.y, 0.03, step1.y / 0.42 ) ) );
}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = ${yn("metal")} ? 0.3 : ${yn("glass","gloss")} ? 0.12 : ${yn("leather","stone")} ? 0.36 : ${yn("fabric","boucle","matte")} || ${Gn("carpet","grass","rock")} ? 1.0 : ${Gn("tile","stone")} ? 0.62 : ${Gn("concrete")} ? 0.55 : roughnessFactor;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
if ( ${yn("metal")} ) metalnessFactor = 0.35;`).replace("#include <opaque_fragment>",`
if ( ${yn("metal","glass","gloss","stone","leather")} ) {
  vec3 eye = normalize( vViewPosition ), back = inverseTransformDirection( reflect( - eye, normal ), viewMatrix ); float rim = pow( 1.0 - clamp( dot( eye, normal ), 0.0, 1.0 ), 3.0 );
  float band = smoothstep( 0.35, 0.95, sin( back.y * 3.4 + back.x * 2.3 + vSpot.x * 1.4 + vSpot.y * 1.9 ) );
  if ( ${yn("metal")} ) outgoingLight *= 0.84 + 0.62 * band; else if ( ${yn("glass")} ) outgoingLight = mix( outgoingLight, vec3( 1.0 ), 0.34 * band + 0.3 * rim ); else outgoingLight += ( ${yn("gloss")} ? 0.13 : 0.045 ) * ( band + rim );
}
#include <opaque_fragment>`)};const ar=new N;function Ln(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ar.copy(t),ar[i]=0,ar.normalize();const c=.5*o/(o+a),h=1-ar.angleTo(n)/l;return Math.sign(ar[e])===1?h*c:a/(o+a)+c+c*(1-h)}class Ze extends Ne{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new N,c=new N,h=new N(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,m=f.length/6,S=new N,v=.5/o;for(let p=0,_=0;p<f.length;p+=3,_+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),f[p+0]=h.x*Math.sign(l.x)+c.x*r,f[p+1]=h.y*Math.sign(l.y)+c.y*r,f[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:S.set(1,0,0),u[_+0]=Ln(S,c,"z","y",r,i),u[_+1]=1-Ln(S,c,"y","z",r,e);break;case 1:S.set(-1,0,0),u[_+0]=1-Ln(S,c,"z","y",r,i),u[_+1]=1-Ln(S,c,"y","z",r,e);break;case 2:S.set(0,1,0),u[_+0]=1-Ln(S,c,"x","z",r,t),u[_+1]=Ln(S,c,"z","x",r,i);break;case 3:S.set(0,-1,0),u[_+0]=1-Ln(S,c,"x","z",r,t),u[_+1]=1-Ln(S,c,"z","x",r,i);break;case 4:S.set(0,0,1),u[_+0]=1-Ln(S,c,"x","y",r,t),u[_+1]=1-Ln(S,c,"y","x",r,e);break;case 5:S.set(0,0,-1),u[_+0]=Ln(S,c,"x","y",r,t),u[_+1]=1-Ln(S,c,"y","x",r,e);break}}static fromJSON(t){return new Ze(t.width,t.height,t.depth,t.segments,t.radius)}}const ss={light:"#c9c4dc",body:"#a19bc0",mid:"#807a9f",dark:"#504a70",deep:"#2c2748",soft:"#e4e0ee",leaf:"#7c93a0",water:"#6f9fc4"};function Cn(n,t,e,i,s,r){const o=n.index?n.toNonIndexed():n,a=new bt(ss[t]),l=o.attributes.position.count,c=new Float32Array(l*3);for(let d=0;d<l;d+=1)a.toArray(c,d*3);o.setAttribute("color",new an(c,3)),o.deleteAttribute("uv"),o.computeBoundingBox();const{max:h,min:f}=o.boundingBox;return o.userData={tone:t,form:"other",w:h.x-f.x,h:h.y-f.y,d:h.z-f.z,...r},o.translate(e,i,s),o}const E=(n,t,e,i,s,r,o="body",a=.03)=>Cn(new Ze(n,t,e,2,Math.min(a,n/2.1,t/2.1,e/2.1)),o,i,s+t/2,r,{form:"box",w:n,h:t,d:e,r:a}),j=(n,t,e,i,s,r,o="body")=>Cn(new Ne(n,t,e),o,i,s+t/2,r,{form:"box",w:n,h:t,d:e,r:0}),ct=(n,t,e,i,s,r="body",o=n)=>Cn(new Ue(o,n,t,28),r,e,i+t/2,s,{form:"tube"}),Zt=(n,t,e,i,s,r=1,o=1,a=1)=>Cn(new li(n,24,16).scale(r,o,a),s,t,e,i,{form:"ball"}),wn=(n,t,e,i="dark")=>[-1,1].flatMap(s=>[-1,1].map(r=>E(.05,e,.05,s*(n/2-.06),0,r*(t/2-.06),i,.01))),Ee=(n,t,e,i,s,r)=>Cn(new Ue(n,n,t,28).rotateX(Math.PI/2),r,e,i,s,{form:"disc"}),Ge=(n,t,e,i,s,r="deep")=>Cn(new Ue(n,n,t,24).rotateZ(Math.PI/2),r,e,i,s,{form:"disc"}),Ke=(n,t,e,i,s,r,o="y")=>{const a=new Nn(n,t,8,28);return o==="y"?a.rotateX(Math.PI/2):o==="x"&&a.rotateY(Math.PI/2),Cn(a,r,e,i,s,{form:"ring"})},xt=(n,t,e=.015,i="mid")=>{const s=new N(...n),r=new N(...t),o=r.clone().sub(s),a=new Ue(e,e,o.length(),10).applyQuaternion(new Ci().setFromUnitVectors(new N(0,1,0),o.clone().normalize())),l=s.add(r).multiplyScalar(.5);return Cn(a,i,l.x,l.y,l.z,{form:"rod"})},Vt=(n,t,e,i=0,s=0)=>{const r=Math.PI/180;return n.translate(-e[0],-e[1],-e[2]).rotateX(-t*r).rotateZ(i*r).rotateY(s*r).translate(...e)},ve=(n,t,e)=>Array.from({length:n},(i,s)=>e(-t/2+t/n*(s+.5),t/n,s)),ut=n=>[n(-1),n(1)],ja=(n,t,e,i=.68,s=.32)=>E(n-.02,.2,i,t,s,e,"light",.08),br=(n,t,e,i)=>[E(n,n*.58,.035,t,e,i,"deep",.012),j(n-.04,n*.58-.04,.004,t,e+.02,i+.0185,"dark")],Ox=(n,t,e,i,s=6)=>Array.from({length:s},(r,o)=>{const a=o*Math.PI*2/s;return Zt(n*.62,t+Math.cos(a)*n*.5,e+o%3*n*.32,i+Math.sin(a)*n*.5,"leaf",1,1.05,1)}),Ys=(n,t,e,i,s=Math.max(1,Math.round(n/.55)))=>ve(s,n,(r,o,a)=>[E(o-.025,t,.025,r,e,i,"body",.01),j(.018,Math.min(.3,t*.3),.02,r+(a%2?-1:1)*(o/2-.07),e+t*.4,i+.02,"dark")]).flat(),va=(n,t,e,i,s,r=0)=>Array.from({length:t},(o,a)=>[E(n-.04,e/t-.025,.02,r,i+e/t*a+.012,s,"light",.01),j(Math.min(.16,n*.3),.016,.02,r,i+e/t*(a+.62),s+.016,"dark")]).flat(),Hd=n=>[...Array.from({length:5},(t,e)=>{const i=e*Math.PI*2/5;return xt([0,.09,0],[Math.cos(i)*n,.05,Math.sin(i)*n],.02,"dark")}),ct(.03,.34,0,.07,0,"mid")],tl=(n,t,e=0)=>[ct(n*.78,t,0,e,0,"light",n),ct(n*.9,.02,0,e+t-.015,0,"deep")],zx={loveseat:({w:n=1.6})=>[E(n,.24,.88,0,.1,0,"mid",.06),E(n,.52,.22,0,.3,-.34,"body",.1),...ut(t=>E(.18,.44,.88,t*(n/2-.09),.14,0,"body",.08)),...ve(2,n-.36,(t,e)=>[ja(e,t,.1),E(e-.05,.4,.18,t,.46,-.19,"light",.09)]).flat(),...wn(n,.86,.1)],chaise:({w:n=2.6,d:t=1.6})=>{const e=-t/2,i=.95;return[E(n,.26,.92,0,.08,e+.46,"mid",.06),E(i,.26,t,-n/2+i/2,.08,0,"mid",.06),E(n,.5,.22,0,.3,e+.11,"body",.09),E(.2,.48,.92,n/2-.1,.1,e+.46,"body",.08),E(.2,.48,.92,-n/2+.1,.1,e+.46,"body",.08),E(i-.22,.2,t-.26,-n/2+.2+(i-.2)/2,.32,.12,"light",.08),...ve(2,n-i-.2,(s,r)=>[ja(r,s+(i-.2)/2,e+.57)]).flat(),...ve(3,n-.4,(s,r)=>E(r-.05,.4,.18,s,.46,e+.28,"light",.08))]},usofa:({w:n=3.2,d:t=2})=>{const e=-t/2;return[E(n,.26,.92,0,.08,e+.46,"mid",.06),E(n,.5,.22,0,.3,e+.11,"body",.09),...ve(2,n-1.84,(i,s)=>[ja(s,i,e+.57),E(s-.05,.4,.18,i,.46,e+.28,"light",.08)]).flat(),...ut(i=>[E(.92,.26,t,i*(n/2-.46),.08,0,"mid",.06),E(.22,.5,t,i*(n/2-.11),.3,0,"body",.09),E(.68,.2,t-.24,i*(n/2-.56),.32,.1,"light",.08),E(.16,.34,.4,i*(n/2-.3),.5,.1,"soft",.07)]).flat()]},sofabed:({w:n=1.9})=>[E(n,.26,1.95,0,.06,0,"mid",.05),E(n,.5,.22,0,.26,-.87,"body",.1),...ut(t=>E(.14,.36,.9,t*(n/2-.07),.16,-.52,"body",.06)),E(n-.3,.14,1.68,0,.31,.12,"soft",.06),E(n-.28,.08,1,0,.4,.45,"light",.04),...ve(2,n-.4,(t,e)=>E(e-.08,.15,.36,t,.44,-.52,"soft",.07))],chester:({w:n=2.1})=>[E(n,.3,.9,0,.08,0,"mid",.05),E(n-.1,.34,.2,0,.36,-.34,"body",.06),Th(.13,n-.04,0,.7,-.34),...ut(t=>[E(.18,.36,.84,t*(n/2-.12),.3,0,"body",.05),Ee(.13,.86,t*(n/2-.12),.7,0,"body")]).flat(),...ve(3,n-.5,(t,e)=>E(e-.015,.16,.64,t,.36,.1,"light",.06)),...ve(9,n-.5,(t,e,i)=>Zt(.016,t,.5+i%2*.1,-.235,"dark")),...wn(n,.86,.08)],wing:()=>[E(.7,.2,.7,0,.22,.03,"mid",.06),Vt(E(.72,.82,.16,0,.3,-.3,"body",.08),6,[0,.3,-.3]),...ut(n=>[E(.13,.36,.66,n*.35,.26,.02,"body",.06),E(.1,.46,.26,n*.35,.6,-.24,"body",.05)]).flat(),E(.56,.16,.6,0,.36,.08,"light",.06),...wn(.7,.72,.24)],lounge:()=>[...Hd(.32).map(n=>n.translate(0,0,-.35)),Vt(E(.72,.1,.62,0,.36,-.3,"dark",.05),-8,[0,.36,-.3]),Vt(E(.66,.12,.56,0,.42,-.28,"light",.06),-8,[0,.42,-.28]),Vt(E(.72,.5,.1,0,.44,-.6,"dark",.05),24,[0,.44,-.6]),Vt(E(.64,.46,.12,0,.46,-.54,"light",.06),24,[0,.46,-.54]),Vt(E(.6,.24,.13,0,.94,-.56,"light",.06),24,[0,.46,-.54]),...ut(n=>E(.1,.06,.4,n*.37,.58,-.32,"mid",.03)),ct(.24,.03,0,0,.5,"dark",.2),ct(.03,.26,0,.02,.5,"mid"),E(.6,.14,.46,0,.28,.5,"light",.07)],recliner:()=>[E(.9,.28,.82,0,.06,-.25,"mid",.07),Vt(E(.66,.78,.22,0,.36,-.56,"body",.1),22,[0,.36,-.56]),...ut(n=>E(.18,.5,.84,n*.38,.08,-.24,"body",.08)),E(.56,.2,.62,0,.32,-.18,"light",.08),Vt(E(.56,.14,.56,0,.36,.42,"light",.06),8,[0,.36,.2]),xt([0,.15,.1],[0,.4,.5],.02,"dark")],egg:()=>[ct(.28,.03,0,0,0,"dark",.24),ct(.035,.3,0,.02,0,"mid"),Zt(.44,0,.66,-.08,"body",1,1.05,.85),Zt(.36,0,.7,.07,"deep",.98,1.05,.75),E(.56,.16,.5,0,.36,.12,"light",.08),E(.4,.3,.14,0,.5,-.02+.12,"light",.07)],rocker:()=>[...ut(n=>[xt([n*.25,.04,-.42],[n*.25,0,0],.02,"dark"),xt([n*.25,0,0],[n*.25,.04,.42],.02,"dark"),xt([n*.25,0,-.2],[n*.25,1.05,-.36],.02),xt([n*.25,0,.2],[n*.25,.62,.22],.02),xt([n*.27,.62,.28],[n*.27,.62,-.3],.025,"light")]).flat(),E(.52,.06,.48,0,.38,0,"light",.03),E(.46,.08,.42,0,.43,0,"soft",.04),...[-.15,-.05,.05,.15].map(n=>xt([n,.44,-.24],[n,1,-.35],.012,"light")),E(.54,.08,.04,0,.98,-.355,"light",.02)],beanbag:()=>[Zt(.43,0,.24,.02,"body",1,.57,1),Vt(Zt(.4,0,.4,-.15,"body",1,1.02,.6),18,[0,.3,-.15]),Zt(.31,0,.36,.09,"light",1,.42,.9),ct(.03,.06,0,.78,-.27,"mid",.05)],bench:({w:n=1.2})=>[E(n,.1,.4,0,.38,0,"light",.04),E(n-.06,.05,.36,0,.34,0,"mid",.01),...wn(n,.38,.35)],divan:()=>[E(.74,.22,1.75,0,.12,0,"mid",.06),E(.68,.14,1.66,0,.32,.02,"light",.06),Vt(E(.7,.56,.16,0,.36,-.68,"body",.08),28,[0,.36,-.68]),Th(.09,.56,0,.56,-.56),...wn(.74,1.74,.13)]};function Th(n,t,e,i,s){return Ge(n,t,0,0,0,"body").translate(e,i,s)}const kx={roundcoffee:()=>[ct(.42,.05,0,.36,0,"soft"),ct(.28,.34,0,.02,0,"body",.3),ct(.07,.1,.1,.41,.08,"mid",.1),E(.24,.03,.18,-.12,.41,-.05,"dark",.01)],sidetable:()=>[ct(.23,.03,0,.5,0,"soft"),ct(.02,.48,0,.02,0,"mid"),ct(.16,.02,0,0,0,"dark"),ct(.035,.09,.06,.53,.03,"mid")],console:({w:n=1.2})=>[E(n,.05,.34,0,.8,0,"soft",.02),...wn(n,.34,.8,"body"),j(n-.12,.03,.26,0,.2,0,"mid"),ct(.06,.2,-n*.3,.85,0,"mid",.04),Zt(.1,-n*.3,1.13,0,"leaf"),E(.24,.05,.18,n*.2,.85,0,"dark",.01)],sideboard:({w:n=1.7})=>[...wn(n,.42,.16),E(n,.62,.44,0,.15,0,"mid",.02),...Ys(n,.54,.19,.22),E(n+.02,.03,.46,0,.77,0,"soft",.01),ct(.09,.06,n*.28,.8,0,"light",.15)],tvpanel:({w:n=2.4})=>[E(n,1.7,.06,0,.1,-.17,"mid",.01),...ve(Math.round(n/.16),n,t=>j(.07,1.68,.02,t,.11,-.13,"body")),E(n,.28,.4,0,.12,0,"light",.02),...ve(3,n,(t,e)=>j(e-.03,.23,.01,t,.145,.205,"body")),...br(Math.min(1.5,n*.62),0,.68,-.09),E(Math.min(.9,n*.4),.06,.08,0,.42,0,"deep",.02)],tvstand:({w:n=1.3})=>[...br(n,0,.5,0),ct(.025,.8,0,.03,-.05,"dark"),ct(.24,.025,0,0,-.03,"dark",.22)],tallshelf:({w:n=.9})=>[j(n,1.9,.02,0,0,-.15,"mid"),...ut(e=>E(.04,1.9,.32,e*(n/2-.02),0,0,"light",.008)),...[.04,.4,.77,1.14,1.51,1.86].map(e=>j(n-.08,.035,.31,0,e,0,"light")),...[.075,.435,.805,1.175,1.545].flatMap((e,i)=>ve(Math.max(3,Math.round(n/.1)),n-.16,(s,r,o)=>(o+i)%5===4?null:j(r*.78,.2+(o*7+i*3)%4*.025,.19,s,e,-.02,["dark","body","mid","soft"][(o*3+i)%4]))).filter(e=>!!e)],wallshelf:({w:n=1})=>[E(n,.04,.22,0,0,0,"soft",.01),...ve(5,n*.42,(t,e,i)=>j(e*.8,.17+i%3*.025,.14,t-n*.2,.04,0,["dark","body","mid"][i%3])),ct(.045,.1,n*.22,.04,0,"light",.06),Zt(.075,n*.22,.19,0,"leaf"),E(.12,.15,.02,n*.38,.04,0,"mid",.005)],cabinet:({w:n=1})=>[E(n,1.8,.03,0,.06,-.18,"mid",.01),...ut(t=>E(.04,1.8,.38,t*(n/2-.02),.06,0,"body",.01)),E(n,.05,.4,0,1.84,0,"body",.01),E(n-.06,.55,.36,0,.06,0,"body",.01),...Ys(n-.04,.5,.08,.19,2),...[.62,1.02,1.42].flatMap((t,e)=>[j(n-.08,.025,.34,0,t,0,"light"),...ve(4,n-.2,(i,s,r)=>ct(.035+(r+e)%2*.015,.12+(r*2+e)%3*.04,i,t+.025,0,r%2?"soft":"light",.05))]),...ut(t=>[j(.03,1.2,.02,t*(n/2-.03),.62,.19,"light"),j(.03,1.2,.02,t*.02,.62,.19,"light")]).flat(),...wn(n,.38,.06)],barcart:()=>[...[.28,.76].map(n=>E(.72,.03,.42,0,n,0,"soft",.01)),...ut(n=>ut(t=>xt([n*.34,.06,t*.19],[n*.34,.9,t*.19],.012,"mid"))).flat(),...ut(n=>xt([n*.34,.9,-.19],[n*.34,.9,.19],.012,"mid")),...ut(n=>ut(t=>Ge(.04,.025,n*.34,.04,t*.19))).flat(),...[-.24,-.14,-.04].map((n,t)=>ct(.035,.22+t*.03,n,.79,-.06,["dark","body","mid"][t],.018)),...[.12,.22].map(n=>ct(.03,.1,n,.79,.05,"light",.045)),E(.4,.14,.26,0,.31,0,"mid",.02)],fireplace:({w:n=1.4})=>[E(n,.1,.5,0,0,.02,"light",.02),...ut(t=>E((n-.7)/2,.95,.4,t*(n/2-(n-.7)/4),.08,0,"body",.02)),E(n,.2,.42,0,.85,0,"body",.02),E(n+.08,.07,.48,0,1.04,0,"soft",.02),E(n*.7,.9,.32,0,1.1,-.03,"body",.02),j(.72,.78,.04,0,.09,-.16,"deep"),xt([-.22,.16,0],[.22,.16,.02],.045,"dark"),xt([-.18,.17,.1],[.2,.24,-.04],.04,"mid"),Zt(.1,-.05,.32,0,"soft",.7,1.4,.6),Zt(.08,.09,.28,.02,"light",.7,1.3,.6)],speaker:()=>[E(.26,.98,.3,0,.02,0,"dark",.02),Ee(.09,.02,0,.3,.152,"deep"),Ee(.09,.02,0,.53,.152,"deep"),Ee(.045,.025,0,.3,.154,"mid"),Ee(.045,.025,0,.53,.154,"mid"),Ee(.04,.02,0,.76,.152,"light")],soundbar:({w:n=1})=>[E(n,.07,.1,0,0,0,"deep",.03),j(n*.96,.04,.004,0,.015,.051,"dark")],projscreen:({w:n=2.2})=>[E(n+.1,.08,.09,0,n*.56+.06,0,"light",.03),j(n,n*.56+.06,.012,0,.02,.01,"deep"),j(n-.1,n*.56-.04,.006,0,.07,.018,"soft"),E(n,.03,.03,0,0,.01,"mid",.01)]},Bx={ovaltable:({w:n=2,d:t=1})=>[ct(.5,.05,0,.71,0,"soft").scale(n,1,t),...ut(e=>[E(.1,.68,t*.34,e*n*.26,.02,0,"body",.03),E(.14,.03,t*.56,e*n*.26,0,0,"dark",.01)]).flat(),ct(.1,.1,0,.76,0,"mid",.15)],bartable:()=>[ct(.33,.04,0,1.02,0,"soft"),ct(.035,1,0,.02,0,"mid"),ct(.24,.03,0,0,0,"dark",.2)],padchair:()=>[E(.5,.12,.48,0,.38,.02,"light",.05),Vt(E(.5,.46,.1,0,.46,-.2,"light",.05),8,[0,.46,-.2]),...ut(n=>E(.06,.22,.36,n*.24,.44,-.04,"body",.03)),...ut(n=>ut(t=>xt([n*.2,0,t*.21],[n*.16,.4,t*.15],.016,"dark"))).flat()],barchair:()=>[E(.42,.07,.38,0,.66,0,"light",.03),Vt(E(.42,.28,.05,0,.74,-.17,"light",.025),8,[0,.74,-.17]),...ut(n=>ut(t=>xt([n*.2,0,t*.19],[n*.15,.67,t*.13],.014,"dark"))).flat(),...ut(n=>j(.36,.02,.02,0,.24,n*.17,"mid"))],lcounter:({w:n=2.4,d:t=1.8})=>{const e=-t/2,i=-n/2,s=t-.64;return[E(n,.76,.62,0,.1,e+.32,"mid",.015),j(n,.1,.54,0,0,e+.29,"deep"),E(n,.05,.66,0,.86,e+.33,"soft",.015),E(.62,.76,s,i+.32,.1,e+.64+s/2,"mid",.015),j(.54,.1,s,i+.29,0,e+.64+s/2,"deep"),E(.66,.05,s+.02,i+.33,.86,e+.65+s/2,"soft",.015),...ve(Math.max(1,Math.round((n-.66)/.6)),n-.66,(r,o)=>j(o-.025,.7,.02,r+.33,.13,e+.635,"body")),...ve(Math.max(1,Math.round(s/.6)),s,(r,o)=>j(.02,.7,o-.025,i+.635,.13,e+.64+s/2+r,"body")),j(.5,.012,.36,n*.15,.91,e+.34,"dark"),xt([n*.15,.91,e+.1],[n*.15,1.15,e+.1],.014,"light"),xt([n*.15,1.15,e+.1],[n*.15,1.13,e+.28],.014,"light")]},cooktop:()=>[E(.6,.02,.5,0,0,0,"deep",.008),...ut(n=>ut(t=>Ke(.075,.008,n*.15,.024,t*.11,"mid"))).flat()],hood:({w:n=.8})=>[E(n,.1,.48,0,0,0,"light",.02),ct(.26,.16,0,.1,-.04,"body",.14).scale(n/.6,1,.9),E(.26,.5,.24,0,.24,-.1,"light",.02),j(n*.8,.01,.34,0,-.004,0,"dark")],oventower:()=>[E(.66,1.95,.6,0,0,0,"mid",.015),j(.61,.5,.02,0,.08,.305,"body"),...[.64,1.12].flatMap((n,t)=>[E(.6,t?.36:.44,.025,0,n,.305,"deep",.015),j(.46,.02,.03,0,n+(t?.29:.37),.335,"light"),j(.4,.17,.004,0,n+.08,.319,"dark")]),j(.61,.36,.02,0,1.54,.305,"body")],widefridge:()=>[E(.94,1.82,.7,0,0,0,"mid",.03),...ut(n=>[E(.455,1.72,.03,n*.232,.06,.355,"light",.012),j(.022,.7,.03,n*.045,.7,.385,"dark")]).flat(),E(.2,.32,.01,-.25,.95,.372,"deep",.01)],minibar:()=>[E(.5,.82,.5,0,0,0,"body",.02),E(.46,.74,.025,0,.05,.25,"deep",.012),j(.018,.3,.025,.18,.3,.275,"light"),...[.2,.36,.52].map(n=>j(.38,.012,.004,0,n,.264,"mid"))],dishwasher:()=>[E(.6,.84,.6,0,0,0,"light",.02),j(.56,.09,.02,0,.73,.302,"dark"),E(.56,.6,.02,0,.1,.302,"soft",.01),j(.4,.02,.03,0,.64,.325,"mid")],microwave:()=>[E(.48,.28,.36,0,0,0,"light",.02),j(.32,.2,.01,-.06,.04,.18,"deep"),j(.08,.2,.01,.18,.04,.18,"mid"),j(.014,.17,.02,.115,.055,.19,"soft")],coffeemaker:()=>[E(.22,.34,.1,0,0,-.09,"dark",.02),E(.22,.09,.28,0,.26,0,"dark",.02),E(.22,.03,.28,0,0,0,"dark",.01),ct(.05,.1,0,.03,.05,"light",.06)],pantry:({w:n=.9})=>[E(n,1.95,.56,0,0,0,"mid",.015),...Ys(n,1.2,.72,.285),...Ys(n,.6,.08,.285)],bin:()=>[ct(.14,.5,0,.02,0,"light",.155),ct(.16,.04,0,.52,0,"dark",.15),E(.1,.02,.06,0,.02,.16,"dark",.01)],waterer:()=>[E(.32,.92,.32,0,0,0,"soft",.03),j(.22,.2,.01,0,.6,.162,"deep"),...ut(n=>j(.025,.04,.05,n*.05,.72,.18,"light")),ct(.13,.3,0,.98,0,"water"),ct(.06,.07,0,.91,0,"light",.12),ct(.13,.04,0,1.28,0,"water",.08)]},Gx={canopy:({w:n=1.94})=>{const t=n-.14;return[E(t+.1,.28,2.15,0,.1,0,"mid",.03),E(t,.22,2.02,0,.36,.02,"soft",.08),E(t+.04,.14,1.36,0,.47,.36,"light",.07),E(t+.1,.6,.07,0,.3,-1.05,"body",.03),...ve(2,t-.1,(e,i)=>E(i-.1,.18,.42,e,.54,-.74,"soft",.08)),...ut(e=>ut(i=>E(.06,2,.06,e*(t/2+.04),0,i*1.06,"body",.01))).flat(),...ut(e=>E(t+.14,.05,.05,0,1.96,e*1.06,"body",.01)),...ut(e=>E(.05,.05,2.1,e*(t/2+.04),1.96,0,"body",.01)),...ut(e=>[E(.03,1.6,.26,e*(t/2+.04),.36,-.88,"light",.014),E(.03,1.6,.16,e*(t/2+.04),.36,.94,"light",.014)]).flat()]},lowbed:({w:n=2.3})=>{const t=n-.5;return[E(t+.5,.12,2.35,0,.04,0,"body",.02),E(t,.2,2,0,.15,.05,"soft",.08),E(t+.04,.12,1.36,0,.26,.38,"light",.06),E(t+.5,.5,.06,0,.14,-1.12,"body",.02),...ve(2,t-.1,(e,i)=>E(i-.1,.16,.42,e,.34,-.7,"soft",.07))]},vanity:({w:n=1.1})=>[E(n,.05,.44,0,.72,0,"soft",.015),E(n-.04,.14,.4,0,.58,0,"body",.015),...wn(n,.42,.6,"body"),...ve(2,n-.08,(t,e)=>j(e-.03,.1,.015,t,.6,.205,"light")),Ee(.32,.03,0,1.12,-.17,"body"),Ee(.29,.035,0,1.12,-.167,"water"),ct(.03,.1,n*.34,.77,0,"mid",.02),ct(.025,.07,n*.26,.77,.05,"light"),ct(.17,.4,0,0,.36,"light"),ct(.18,.06,0,.4,.36,"soft")],closet:({w:n=1.8})=>{const t=Math.max(2,Math.round(n/.8)),e=n/t;return[j(n,1.9,.025,0,0,-.26,"mid"),...Array.from({length:t+1},(i,s)=>E(.035,1.9,.54,-n/2+e*s+(s===0?.0175:s===t?-.0175:0),0,0,"light",.008)),...[.02,1.62,1.87].map(i=>j(n,.03,.54,0,i,0,"light")),...ve(t,n,(i,s,r)=>r%2?[...[.36,.68,1,1.3].flatMap((o,a)=>[j(s-.05,.025,.5,i,o,0,"light"),E(s*.5,.12,.34,i+(a%2?.06:-.06),o+.025,0,a%2?"mid":"soft",.03)])]:[Ge(.014,s-.05,i,1.5,0,"dark"),...ve(7,s-.16,(o,a,l)=>E(a*.6,.8+l%3*.1,.36,i+o,.66-l%3*.1,0,["dark","body","soft","mid"][l%4],.015)),...va(s-.05,2,.4,.06,.24,i)]).flat(),...ve(t,n,(i,s)=>E(s*.55,.16,.36,i,1.65,0,"body",.02))]},slidedoors:({w:n=2})=>[E(n,1.95,.6,0,0,0,"mid",.015),E(n/2+.02,1.86,.025,-n/4+.01,.04,.305,"body",.008),E(n/2,1.86,.025,n/4,.04,.335,"light",.008),j(n/2-.08,1.76,.004,n/4,.09,.349,"water"),j(.02,.5,.02,.04,.7,.355,"dark"),j(.02,.5,.02,-n/2+.06,.7,.325,"dark")],trunk:({w:n=1.1})=>[E(n,.34,.46,0,.03,0,"body",.02),E(n+.03,.09,.49,0,.37,0,"light",.035),...ut(t=>j(.05,.36,.475,t*n*.3,.03,0,"dark")),E(.08,.07,.02,0,.31,.235,"dark",.008)],floormirror:()=>[Vt(E(.6,1.65,.04,0,.02,0,"body",.015),6,[0,0,0]),Vt(j(.52,1.57,.006,0,.06,.022,"water"),6,[0,0,0]),xt([0,.95,-.1],[0,0,-.32],.015,"dark")],clothesrack:({w:n=1.1})=>[...ut(t=>[xt([t*n/2,.05,0],[t*n/2,1.5,0],.016,"dark"),xt([t*n/2,.05,-.22],[t*n/2,.05,.22],.016,"dark")]).flat(),Ge(.016,n,0,1.5,0,"dark"),j(n,.02,.3,0,.14,0,"light"),...ve(9,n-.2,(t,e,i)=>E(e*.5,.7+i*5%4*.09,.38,t,.74-i*5%4*.09,0,["soft","body","dark","mid"][i*3%4],.012)),...ut(t=>E(.2,.09,.24,t*.16,.16,0,t<0?"dark":"body",.04))]},Hx={loftbed:({w:n=1.1})=>[...ut(t=>ut(e=>E(.07,1.75,.07,t*(n/2-.035),0,e*1.03,"body",.012))).flat(),E(n,.12,2.1,0,1.2,0,"mid",.02),E(n-.1,.14,2,0,1.3,0,"soft",.05),E(n-.06,.1,1.3,0,1.38,.28,"light",.04),E(.64,.14,.34,0,1.43,-.78,"soft",.06),...[1.5,1.68].map(t=>j(.035,.05,2.06,n/2-.03,t,0,"body")),...ut(t=>xt([t*.18,0,1.18],[t*.18,1.55,1.05],.018,"light")),...[.3,.6,.9,1.2].map(t=>j(.36,.03,.04,0,t,1.155-t*.08,"light")),j(n-.14,.04,.55,0,.68,-.7,"soft"),E(.3,.2,.02,0,.74,-.84,"deep",.01)],changing:()=>[E(.86,.8,.5,0,.06,0,"body",.02),...va(.84,3,.72,.1,.255),E(.9,.12,.54,0,.86,0,"light",.02),E(.74,.07,.44,0,.95,0,"soft",.03),...wn(.84,.48,.07)],toybox:()=>[E(.8,.42,.42,0,0,0,"body",.02),Zt(.11,-.22,.47,0,"soft"),E(.16,.16,.16,0,.36,.05,"mid",.01),Zt(.1,.22,.44,-.04,"light"),E(.14,.2,.14,.12,.36,-.1,"dark",.02),...ve(3,.78,(n,t)=>j(t-.03,.34,.01,n,.04,.212,"light"))],kidtable:()=>[ct(.36,.04,0,.44,0,"soft"),...Array.from({length:4},(n,t)=>{const e=t*Math.PI/2+Math.PI/4;return xt([Math.cos(e)*.28,0,Math.sin(e)*.28],[Math.cos(e)*.22,.45,Math.sin(e)*.22],.02,"body")}),...ut(n=>[E(.28,.04,.28,n*.52,.25,0,"light",.02),E(.04,.26,.28,n*.65,.28,0,"light",.02),...ut(t=>j(.03,.26,.03,n*.42,0,t*.11,"body")),...ut(t=>j(.03,.26,.03,n*.63,0,t*.11,"body"))]).flat(),E(.2,.01,.15,.05,.48,.05,"mid",.004),ct(.03,.08,-.14,.48,-.06,"dark")],teepee:()=>[Vx(),...Array.from({length:4},(n,t)=>{const e=t*Math.PI/2+Math.PI/4;return xt([Math.cos(e)*.68,0,Math.sin(e)*.68],[-Math.cos(e)*.08,1.62,-Math.sin(e)*.08],.016,"dark")}),Vt(ct(.24,.8,0,0,.72,"deep",.03).scale(1,1,1),25,[0,0,.72]),Vt(ct(.28,.9,0,0,.7,"body",.03),25,[0,0,.7]),E(.8,.05,.8,0,0,0,"soft",.02)],highchair:()=>[...ut(n=>ut(t=>xt([n*.26,0,t*.26],[n*.14,.56,t*.12],.018,"light"))).flat(),E(.36,.06,.32,0,.54,0,"soft",.03),Vt(E(.36,.4,.06,0,.58,-.15,"soft",.03),8,[0,.58,-.15]),...ut(n=>E(.04,.16,.28,n*.18,.58,.02,"body",.02)),E(.46,.03,.26,0,.74,.22,"light",.02),j(.34,.02,.1,0,.26,.22,"body")],cubby:({w:n=1.1})=>{const t=Math.max(2,Math.round(n/.37));return[j(n,.76,.02,0,0,-.17,"mid"),...Array.from({length:t+1},(e,i)=>j(.025,.76,.36,-n/2+.0125+(n-.025)/t*i,0,0,"soft")),...[0,.365,.735].map(e=>j(n,.025,.36,0,e,0,"soft")),...ve(t,n,(e,i,s)=>[.03,.395].map((r,o)=>(s+o)%3===2?Zt(.11,e,r+.11,0,"light"):E(i-.06,.27,.32,e,r,.01,(s+o)%3?"body":"dark",.02))).flat()]},horse:()=>[...ut(n=>[xt([n*.14,.05,-.4],[n*.14,.015,0],.02,"dark"),xt([n*.14,.015,0],[n*.14,.05,.4],.02,"dark"),xt([n*.14,.02,-.24],[n*.09,.36,-.16],.024,"body"),xt([n*.14,.02,.24],[n*.09,.36,.16],.024,"body")]).flat(),Zt(.15,0,.42,0,"light",.85,.85,1.7),Vt(E(.1,.34,.13,0,.46,.2,"light",.05),-24,[0,.46,.2]),E(.1,.12,.24,0,.7,.4,"light",.05),E(.2,.04,.22,0,.53,-.02,"dark",.02),xt([-.12,.7,.3],[.12,.7,.3],.014,"dark"),Zt(.05,0,.45,-.28,"mid",.7,1.6,.8)],slide:()=>[Vt(E(.4,.04,1.35,0,.82,.36,"light",.015),-36,[0,.82,-.3]),...ut(n=>Vt(E(.035,.13,1.35,n*.2,.82,.36,"body",.015),-36,[0,.82,-.3])),E(.42,.04,.34,0,.8,-.46,"light",.015),...ut(n=>[xt([n*.19,0,-.78],[n*.19,1.16,-.56],.02,"dark"),xt([n*.19,1.16,-.56],[n*.19,.84,-.3],.02,"dark"),xt([n*.19,0,-.34],[n*.19,.82,-.34],.02,"dark")]).flat(),...[.2,.42,.64].map(n=>j(.38,.03,.06,0,n,-.78+n*.19,"body"))]};function Vx(){return ct(.72,1.4,0,0,0,"light",.06)}const Wx={cornerdesk:({w:n=1.6,d:t=1.5})=>[E(n,.05,.62,0,.7,-t/2+.31,"soft",.02),E(.62,.05,t-.6,-n/2+.31,.7,.3,"soft",.02),...[[-1,-1],[1,-1],[-1,1]].map(([e,i])=>j(.05,.7,.05,e*(n/2-.05),0,i*(t/2-.05),"body")),j(.05,.7,.05,n/2-.05,0,-t/2+.56,"body"),j(.05,.7,.05,-n/2+.56,0,t/2-.05,"body"),...br(.62,.1,.84,-t/2+.16),j(.05,.1,.05,.1,.75,-t/2+.14,"mid"),E(.42,.016,.14,.1,.75,-t/2+.42,"mid",.006),E(.22,.04,.3,-n/2+.3,.75,t*.25,"dark",.01)],standdesk:({w:n=1.4})=>[E(n,.04,.7,0,1.02,0,"soft",.015),...ut(t=>[E(.08,1,.06,t*n*.34,.03,0,"mid",.01),E(.07,.03,.6,t*n*.34,0,0,"dark",.01)]).flat(),...br(.66,0,1.16,-.2),j(.05,.12,.05,0,1.06,-.22,"mid"),E(.42,.016,.14,0,1.06,.12,"mid",.006)],dualdesk:({w:n=1.8})=>[E(n,.05,.76,0,.7,0,"soft",.02),...ut(t=>E(.05,.7,.66,t*(n/2-.05),0,0,"body",.01)),...ut(t=>Vt(E(.62,.36,.03,t*.32,.86,-.22,"deep",.01),0,[t*.32,.86,-.22],0,-t*14)),...ut(t=>j(.04,.14,.04,t*.3,.75,-.24,"mid")),E(.44,.016,.14,0,.75,.1,"mid",.006),E(.06,.02,.09,.34,.75,.1,"dark",.01),ct(.035,.09,-n/2+.2,.75,.12,"mid")],gamerchair:()=>[...Hd(.32),E(.5,.11,.5,0,.4,.02,"dark",.04),...ut(n=>E(.1,.14,.5,n*.23,.42,.02,"light",.04)),Vt(E(.48,.82,.1,0,.5,-.24,"dark",.05),8,[0,.5,-.24]),...ut(n=>Vt(E(.09,.62,.14,n*.22,.54,-.22,"light",.04),8,[0,.5,-.24])),Vt(E(.28,.14,.08,0,1.08,-.18,"light",.04),8,[0,.5,-.24]),Vt(E(.32,.16,.08,0,.56,-.18,"light",.04),8,[0,.5,-.24]),...ut(n=>[E(.08,.04,.26,n*.32,.66,0,"mid",.015),j(.03,.2,.05,n*.32,.47,-.04,"mid")]).flat()],filecab:()=>[E(.44,.98,.52,0,.02,0,"body",.015),...va(.44,3,.94,.04,.265)],printer:()=>[E(.44,.2,.36,0,0,0,"soft",.03),E(.38,.05,.3,0,.2,-.01,"light",.02),j(.34,.05,.01,0,.06,.18,"deep"),j(.24,.008,.12,0,.06,.22,"soft"),j(.1,.02,.05,.13,.2,.15,"dark")],serverrack:()=>[E(.6,1.5,.6,0,.04,0,"deep",.015),...Array.from({length:9},(n,t)=>[j(.5,.11,.02,0,.12+t*.152,.3,t%3===1?"mid":"dark"),...[.17,.2].map(e=>j(.014,.014,.006,e,.17+t*.152,.313,"soft"))]).flat(),...ut(n=>ut(t=>Ge(.025,.03,n*.24,.025,t*.24))).flat()],whiteboard:({w:n=1.4})=>[E(n,.9,.03,0,0,0,"mid",.01),j(n-.06,.84,.01,0,.03,.015,"soft"),j(n*.5,.02,.06,0,-.01,.04,"mid"),j(n*.3,.012,.004,-n*.2,.66,.022,"dark"),j(n*.4,.012,.004,-n*.15,.54,.022,"mid"),j(.2,.2,.004,n*.25,.35,.022,"body")],laptop:()=>[E(.34,.016,.24,0,0,.02,"light",.006),j(.28,.002,.1,0,.0165,-.01,"dark"),Vt(E(.34,.23,.012,0,.012,-.1,"light",.005),14,[0,.012,-.1]),Vt(j(.31,.2,.003,0,.027,-.0925,"deep"),14,[0,.012,-.1])],monitor:()=>[...br(.6,0,.13,-.02),j(.05,.16,.03,0,.01,-.05,"mid"),E(.22,.015,.16,0,0,-.03,"mid",.006)],pctower:()=>[E(.21,.44,.44,0,.015,0,"deep",.015),j(.004,.34,.34,.106,.065,0,"dark"),Ee(.07,.01,0,.32,.222,"body"),Ee(.07,.01,0,.15,.222,"body")]},Xx={simracing:()=>[...ut(n=>[E(.05,.07,1.5,n*.27,.03,.1,"dark",.01),E(.05,.6,.05,n*.27,.08,-.22,"dark",.01)]).flat(),...[-.6,.1,.8].map(n=>E(.58,.05,.06,0,.03,n,"dark",.01)),E(.6,.05,.07,0,.66,-.22,"dark",.01),E(.46,.12,.5,0,.2,.42,"mid",.05),...ut(n=>E(.09,.2,.5,n*.23,.2,.42,"light",.04)),Vt(E(.46,.78,.12,0,.3,.66,"mid",.06),-20,[0,.3,.66]),...ut(n=>Vt(E(.09,.56,.2,n*.23,.34,.63,"light",.04),-20,[0,.3,.66])),Vt(E(.26,.2,.1,0,1.02,.65,"light",.04),-20,[0,.3,.66]),Vt(Ke(.15,.022,0,.78,-.02,"deep","z"),14,[0,.78,-.02]),Vt(E(.1,.09,.03,0,.735,-.02,"dark",.02),14,[0,.78,-.02]),E(.2,.17,.2,0,.69,-.16,"deep",.03),Vt(E(.46,.03,.26,0,.12,-.56,"dark",.01),-26,[0,.12,-.56]),...[-.13,0,.13].map(n=>Vt(E(.07,.16,.02,n,.16,-.56,"light",.008),22,[n,.16,-.56])),xt([.35,.5,.14],[.35,.72,.1],.014,"light"),Zt(.03,.35,.74,.1,"deep"),E(.1,.06,.2,.33,.46,.14,"dark",.02),E(.76,.44,.035,0,.92,-.62,"deep",.012),j(.72,.4,.004,0,.94,-.6,"dark"),...ut(n=>[Vt(E(.76,.44,.035,n*.7,.92,-.4,"deep",.012),0,[n*.7,.92,-.4],0,-n*36),Vt(j(.72,.4,.004,n*.7,.94,-.38,"dark"),0,[n*.7,.92,-.4],0,-n*36)]).flat(),E(1.3,.05,.05,0,1.1,-.68,"dark",.01),...ut(n=>[E(.05,1.1,.05,n*.4,.02,-.7,"dark",.01),E(.05,.04,.5,n*.4,0,-.6,"dark",.01)]).flat()],gamingdesk:({w:n=1.6})=>[E(n,.04,.7,0,.72,0,"dark",.012),...ut(t=>[Vt(j(.06,.72,.06,t*(n/2-.14),0,0,"deep"),0,[0,0,0]),E(.06,.04,.62,t*(n/2-.14),0,0,"deep",.01)]).flat(),E(.9,.4,.04,0,.88,-.2,"deep",.015),j(.86,.36,.004,0,.9,-.179,"mid"),j(.06,.14,.05,0,.76,-.24,"mid"),E(.8,.006,.32,0,.76,.14,"deep",.002),E(.4,.02,.14,-.08,.765,.12,"light",.006),E(.06,.03,.1,.24,.765,.12,"light",.02),E(.2,.42,.42,n/2-.18,.76,-.1,"deep",.015),...[.1,.27].map(t=>Ee(.065,.01,n/2-.18,.78+t,.112,"soft")),...ut(t=>E(.1,.18,.12,t*.56-.02,.76,-.18,"dark",.02))],arcade:()=>[E(.64,.9,.7,0,0,0,"body",.02),E(.64,.95,.36,0,.85,-.17,"body",.02),...ut(n=>E(.04,1.72,.6,n*.32,.06,-.04,"dark",.02)),Vt(E(.56,.44,.03,0,1,.04,"deep",.01),16,[0,1,.04]),Vt(E(.6,.04,.3,0,.9,.2,"light",.015),-10,[0,.9,.2]),E(.6,.18,.1,0,1.58,.06,"soft",.02),xt([-.14,.93,.2],[-.14,1.03,.2],.012,"dark"),Zt(.03,-.14,1.04,.2,"soft"),...[.02,.1,.18].flatMap(n=>[.15,.23].map(t=>ct(.022,.02,n,.945,t,"dark"))),j(.16,.22,.01,0,.3,.352,"deep")],pooltable:({w:n=2.4})=>[...ut(t=>ut(e=>ct(.07,.6,t*(n/2-.24),0,e*.46,"mid",.1))).flat(),E(n-.14,.2,1.2,0,.56,0,"mid",.03),E(n,.1,1.34,0,.74,0,"body",.03),j(n-.24,.012,1.1,0,.838,0,"leaf"),...[-1,0,1].flatMap(t=>ut(e=>ct(.055,.016,t*(n/2-.13),.84,e*.55,"deep"))),...[[.4,0],[.5,.06],[.5,-.06],[.6,0],[.6,.12],[.6,-.12],[-.5,.05]].map(([t,e],i)=>Zt(.032,t*(n/2.4),.882,e,["soft","dark","light","deep","mid","soft","soft"][i])),xt([-.7,.87,.14],[.5,.9,.42],.011,"light")],pingpong:()=>[E(2.74,.04,1.5,0,.72,0,"dark",.008),j(2.74,.004,.025,0,.761,0,"soft"),...ut(n=>j(2.74,.004,.02,0,.761,n*.74,"soft")),...ut(n=>j(.02,.004,1.5,n*1.36,.761,0,"soft")),j(.014,.15,1.7,0,.76,0,"light"),...ut(n=>ut(t=>j(.05,.72,.05,n*.95,0,t*.6,"mid"))).flat(),...ut(n=>[Ee(.08,.014,0,0,0,"deep").rotateX(Math.PI/2).translate(n*1,.772,n*.3)]).flat(),Zt(.022,.7,.785,-.2,"soft")],foosball:()=>[E(1.35,.26,.72,0,.6,0,"body",.02),j(1.2,.01,.58,0,.855,0,"leaf"),...ut(n=>E(1.35,.1,.06,0,.82,n*.33,"light",.02)),...ut(n=>E(.06,.1,.72,n*.645,.82,0,"light",.02)),...Array.from({length:8},(n,t)=>{const e=-.5+t*.143;return[xt([e,.93,-.5],[e,.93,.5],.009,"soft"),xt([e,.93,t%2?.46:-.6],[e,.93,t%2?.6:-.46],.018,"deep"),...[-.16,0,.16].map(i=>E(.03,.12,.05,e,.87,i,t%2?"deep":"soft",.01))]}).flat(),...ut(n=>ut(t=>E(.09,.62,.09,n*.58,0,t*.28,"dark",.015))).flat()],treadmill:()=>[E(.74,.14,1.65,0,.04,.05,"dark",.03),j(.5,.012,1.4,0,.176,.12,"deep"),E(.74,.1,.3,0,.14,-.68,"mid",.04),...ut(n=>[xt([n*.35,.1,-.62],[n*.35,1.22,-.78],.028,"mid"),xt([n*.35,1.02,-.74],[n*.35,.94,-.2],.024,"light")]).flat(),Vt(E(.74,.3,.06,0,1.14,-.76,"dark",.02),24,[0,1.14,-.76]),Vt(E(.4,.2,.01,0,1.2,-.725,"deep",.004),24,[0,1.14,-.76])],spinbike:()=>[...ut(n=>E(.5,.05,.07,0,0,n*.5,"dark",.02)),xt([0,.04,-.5],[0,.04,.5],.03,"dark"),Ge(.25,.05,0,.36,-.3,"mid"),Ke(.25,.022,0,.36,-.3,"deep","x"),xt([0,.05,.3],[0,.9,.36],.03,"light"),xt([0,.3,-.1],[0,.4,.3],.035,"light"),xt([0,.4,-.28],[0,1.02,-.34],.03,"light"),E(.17,.06,.27,0,.9,.36,"deep",.03),xt([-.22,1.04,-.36],[.22,1.04,-.36],.018,"dark"),...ut(n=>xt([n*.2,1.04,-.36],[n*.2,1.1,-.56],.016,"dark")),E(.16,.12,.02,0,1.08,-.42,"deep",.01),Ge(.09,.03,.05,.32,.06,"dark"),...ut(n=>E(.1,.03,.09,n*.16,.32+n*.14,.06,"dark",.01))],elliptical:()=>[E(.56,.07,.1,0,0,.72,"dark",.02),E(.56,.07,.1,0,0,-.72,"dark",.02),E(.12,.07,1.45,0,.02,0,"mid",.02),Ge(.3,.16,0,.36,-.52,"body"),xt([0,.3,-.36],[0,1.45,-.46],.035,"mid"),E(.26,.18,.04,0,1.4,-.44,"deep",.015),...ut(n=>[xt([n*.2,.2+n*.08,-.5],[n*.2,.22,.6],.025,"mid"),E(.15,.04,.36,n*.2,.25+n*.03,.18,"dark",.015),xt([n*.24,.3,-.36],[n*.26,1.62,-.28+n*.14],.02,"light")]).flat()],weightbench:()=>[E(.3,.09,1.2,0,.4,.15,"dark",.04),xt([0,.04,.6],[0,.4,.6],.03,"mid"),xt([0,.04,-.35],[0,.4,-.35],.03,"mid"),E(.5,.05,.06,0,0,.6,"mid",.01),...ut(n=>[j(.06,1,.06,n*.46,0,-.55,"mid"),E(.06,.05,.5,n*.46,0,-.5,"mid",.01),Ge(.2,.05,n*.74,1.05,-.52,"deep"),Ge(.15,.04,n*.79,1.05,-.52,"dark")]).flat(),E(.98,.05,.05,0,.1,-.55,"mid",.01),Ge(.014,1.75,0,1.05,-.52,"light")],dumbbells:({w:n=1.1})=>[...ut(t=>Vt(j(.05,.85,.06,t*(n/2-.04),0,0,"dark"),14,[0,0,0])),...ut(t=>E(.05,.04,.46,t*(n/2-.04),0,0,"dark",.01)),...[.3,.68].flatMap((t,e)=>[Vt(j(n,.03,.2,0,t,.04-t*.2,"mid"),-14,[0,t,0]),...ve(Math.max(3,Math.round(n/.22)),n-.1,i=>[Ee(.06-e*.012,.07,i,t+.1,.1-t*.2,"deep"),Ee(.06-e*.012,.07,i,t+.1,-.06-t*.2,"deep"),Ee(.016,.2,i,t+.1,.02-t*.2,"light")]).flat()])],punchbag:()=>[E(.7,.06,.9,0,0,0,"dark",.02),xt([0,.05,-.38],[0,1.95,-.38],.035,"mid"),xt([0,1.94,-.38],[0,1.94,.08],.03,"mid"),xt([0,1.94,.06],[0,1.72,.06],.008,"light"),ct(.17,1.05,0,.66,.06,"deep"),ct(.172,.1,0,1.3,.06,"light")],yogarug:()=>[E(.64,.014,1.6,0,0,.08,"body",.005),Ge(.05,.64,0,.05,-.76,"body"),E(.2,.1,.13,.5,0,.3,"dark",.02)],piano:()=>[E(1.48,1.15,.36,0,.02,-.12,"deep",.02),E(1.48,.1,.62,0,.62,0,"deep",.02),j(1.3,.02,.15,0,.72,.2,"soft"),...ve(26,1.26,(n,t,e)=>e%7===2||e%7===6?null:j(.022,.016,.09,n+.02,.735,.17,"deep")).filter(n=>!!n),...ut(n=>j(.07,.64,.07,n*.68,0,.24,"deep")),Vt(E(.5,.24,.015,0,.82,.07,"light",.004),12,[0,.82,.07]),E(.66,.07,.3,0,.42,.62,"mid",.03),...ut(n=>ut(t=>j(.04,.42,.04,n*.29,0,.62+t*.11,"deep"))).flat()],grandpiano:()=>[E(1.48,.28,.6,0,.6,.5,"deep",.03),E(1.2,.28,.7,-.14,.6,-.05,"deep",.12),E(.8,.28,.6,-.34,.6,-.55,"deep",.2),j(1.28,.02,.16,0,.81,.72,"soft"),...ve(26,1.24,(n,t,e)=>e%7===2||e%7===6?null:j(.022,.016,.09,n+.02,.825,.69,"dark")).filter(n=>!!n),Vt(E(1.1,.02,1.25,-.16,.9,-.2,"dark",.008),0,[-.72,.9,-.2],34),xt([.2,.88,0],[.16,1.42,0],.012,"light"),...[[-.62,.55],[.62,.55],[-.35,-.6]].map(([n,t])=>ct(.04,.6,n,0,t,"deep",.06)),E(.7,.08,.32,0,.4,1.02,"mid",.03),...ut(n=>j(.05,.4,.26,n*.28,0,1.02,"deep"))],drums:()=>[Ge(.28,.4,0,.3,.1,"body").rotateY(Math.PI/2).translate(-.1,0,.1),Ee(.25,.01,-0,.3,.312,"soft"),...[[-.2,.68,.05,.15,.16],[.2,.68,.05,.16,.18],[.5,.34,-.2,.2,.34],[-.5,.46,-.25,.18,.14]].flatMap(([n,t,e,i,s])=>[ct(i,s,n,t,e,"body"),ct(i-.008,.01,n,t+s,e,"soft"),...t<.6?[ct(.02,t,n,0,e,"dark")]:[]]),...[[-.68,.92,.12,.19],[.66,1.05,.14,.22],[-.42,1.12,.3,.2]].flatMap(([n,t,e,i])=>[ct(i,.012,n,t,e,"light",.03),xt([n,0,e],[n,t,e],.012,"mid")]),ct(.16,.08,0,.42,-.55,"deep"),ct(.025,.42,0,0,-.55,"mid")],guitar:()=>[Vt(E(.02,.02,.3,0,.02,0,"dark",.005),0,[0,0,0]),xt([0,.02,-.12],[0,.6,-.1],.012,"dark"),...ut(n=>xt([0,.1,-.1],[n*.16,0,.12],.012,"dark")),Vt(Zt(.19,0,.3,.02,"body",1,.95,.22),10,[0,.1,0]),Vt(Zt(.145,0,.5,.02,"body",1,.95,.27),10,[0,.1,0]),Vt(Ee(.05,.02,0,.44,.052,"deep"),10,[0,.1,0]),Vt(j(.05,.5,.025,0,.56,.045,"dark"),10,[0,.1,0]),Vt(E(.07,.13,.02,0,1.05,.04,"body",.01),10,[0,.1,0])],aquarium:({w:n=1})=>[E(n,.6,.42,0,.03,0,"dark",.015),...Ys(n,.52,.07,.215,2),E(n-.02,.4,.4,0,.64,0,"water",.01),E(n,.05,.42,0,1.03,0,"deep",.01),j(n,.05,.42,0,.62,0,"light"),...ve(4,n*.8,(t,e,i)=>Zt(.05,t,.72+i%2*.05,.19,"leaf",.6,1.8,.4)),...ve(3,n*.7,(t,e,i)=>Zt(.03,t,.86+i%2*.07,.2,"soft",1.6,.8,.4))],petbed:()=>[ct(.36,.06,0,0,0,"mid"),Ke(.3,.08,0,.1,0,"body"),ct(.25,.05,0,.06,0,"soft")],cattree:()=>[E(.55,.05,.5,0,0,0,"body",.02),ct(.05,1.25,-.14,.04,.06,"light"),ct(.05,.62,.16,.04,-.06,"light"),E(.42,.28,.36,.04,.6,-.04,"body",.04),Ee(.09,.02,.06,.74,.15,"deep"),E(.34,.04,.32,-.12,1.28,.02,"body",.02),Ke(.14,.035,-.12,1.34,.02,"soft"),xt([.02,1.28,.14],[.04,1.06,.16],.004,"dark"),Zt(.03,.04,1.04,.16,"soft")]},qx={bidet:()=>[ct(.13,.32,0,0,0,"light",.18),Zt(.23,0,.34,.03,"soft",.9,.4,1.25),Zt(.16,0,.4,.05,"mid",.85,.28,1.2),j(.03,.1,.03,0,.4,-.2,"light"),j(.025,.02,.1,0,.49,-.16,"light")],doublesink:({w:n=1.5})=>[E(n,.62,.48,0,.14,0,"body",.02),...Ys(n,.55,.18,.245),E(n+.02,.07,.52,0,.76,.01,"soft",.02),...ut(t=>[Zt(.18,t*n*.25,.84,.03,"mid",1.2,.12,.8),xt([t*n*.25,.83,-.19],[t*n*.25,1,-.19],.014,"light"),xt([t*n*.25,1,-.19],[t*n*.25,.98,-.07],.014,"light")]).flat()],pedestal:()=>[ct(.11,.7,0,0,-.04,"light",.08),E(.54,.16,.42,0,.68,0,"soft",.07),Zt(.17,0,.84,.03,"mid",1.1,.12,.8),xt([0,.83,-.16],[0,.95,-.16],.014,"light"),xt([0,.95,-.16],[0,.94,-.06],.014,"light")],cornershower:({w:n=.95,d:t=.95})=>[E(n,.07,t,0,0,0,"soft",.02),j(n-.14,.01,t-.14,0,.066,0,"mid"),...[.07,1.82].flatMap(e=>[j(n-.04,.03,.03,0,e,t/2-.02,"light"),j(.03,.03,t-.04,n/2-.02,e,0,"light")]),j(n-.04,.6,.012,0,.4,t/2-.02,"water"),j(.012,.6,t-.04,n/2-.02,.4,0,"water"),...[[-1,1],[1,1],[1,-1]].map(([e,i])=>j(.03,1.8,.03,e*(n/2-.02),.05,i*(t/2-.02),"light")),xt([-n/2+.08,.07,-t/2+.05],[-n/2+.08,1.8,-t/2+.05],.013,"light"),ct(.1,.02,-n/2+.2,1.78,-t/2+.18,"light")],freetub:({w:n=1.7})=>[Zt(.5,0,.36,0,"soft",n,.72,.8),E(n*.5,.06,.36,0,0,0,"light",.02),ct(.5,.06,0,.56,0,"soft",.5).scale(n*.8,1,.64),ct(.44,.012,0,.615,0,"water").scale(n*.8,1,.64),xt([n*.16,0,-.36],[n*.16,.95,-.36],.016,"light"),xt([n*.16,.95,-.36],[n*.16,.9,-.16],.016,"light")],mirrorcab:({w:n=.8})=>[E(n,.66,.14,0,0,0,"light",.01),...ve(2,n,(t,e)=>j(e-.02,.62,.01,t,.02,.072,"water"))],towelrail:()=>[...ut(n=>xt([n*.24,0,0],[n*.24,1,0],.014,"light")),...Array.from({length:8},(n,t)=>xt([-.24,.06+t*.125,0],[.24,.06+t*.125,0],.011,"light")),E(.38,.44,.05,0,.36,.02,"soft",.02)],hamper:()=>[ct(.19,.56,0,0,0,"body",.22),ct(.23,.04,0,.56,0,"light",.22),Ke(.2,.008,0,.2,0,"mid"),Ke(.212,.008,0,.4,0,"mid")]},Yx={dryer:()=>[E(.62,.86,.6,0,0,0,"light",.03),j(.56,.12,.02,0,.71,.302,"dark"),Ee(.22,.03,0,.36,.305,"soft"),Ee(.16,.04,0,.36,.308,"dark"),Ee(.035,.03,.16,.77,.31,"light")],washtower:()=>[0,.87].flatMap(n=>[E(.62,.85,.6,0,n,0,"soft",.03),j(.56,.11,.02,0,n+(n?.03:.71),.302,"light"),Ee(.21,.04,0,n+(n?.48:.37),.305,"mid"),Ee(.15,.05,0,n+(n?.48:.37),.308,"deep")]),ironing:()=>[E(.36,.05,.95,0,.84,.1,"light",.02),Zt(.18,0,.865,-.38,"light",1,.14,1.2),...ut(n=>[xt([n*.16,0,-.42],[n*.04,.84,.34],.014,"dark"),xt([n*.16,0,.5],[n*.04,.84,-.26],.014,"dark")]).flat(),E(.12,.07,.22,0,.9,.36,"dark",.03),xt([0,1,.3],[0,1,.44],.016,"mid")],dryrack:()=>[...ut(n=>[xt([n*.5,0,-.26],[n*.5,.92,.26],.014,"light"),xt([n*.5,0,.26],[n*.5,.92,-.26],.014,"light")]).flat(),...Array.from({length:7},(n,t)=>xt([-.5,.92,-.26+t*.087],[.5,.92,-.26+t*.087],.007,"light")),E(.34,.46,.02,-.24,.47,.26,"soft",.008),E(.26,.36,.02,.2,.57,.09,"body",.008),E(.4,.5,.02,.12,.43,-.26,"mid",.008)],boiler:()=>[E(.42,.72,.28,0,0,0,"soft",.03),j(.2,.08,.01,0,.12,.142,"deep"),...[-.12,0,.12].map(n=>xt([n,-.12,0],[n,.02,0],.013,"mid")),ct(.06,.24,0,.72,0,"light")],robot:()=>[E(.28,.4,.2,0,0,-.12,"soft",.04),j(.2,.1,.01,0,.04,-.018,"deep"),ct(.17,.09,0,.01,.14,"dark"),ct(.05,.02,0,.1,.14,"mid")]},$x={tallplant:()=>[...tl(.18,.36),...Array.from({length:9},(n,t)=>{const e=t*2.4,i=.8+t%5*.16;return[xt([0,.34,0],[Math.cos(e)*.16,i,Math.sin(e)*.16],.01,"mid"),Zt(.16,Math.cos(e)*.24,i+.04,Math.sin(e)*.24,"leaf",1,.35,.75)]}).flat()],palm:()=>[...tl(.17,.32),ct(.035,.55,0,.3,0,"mid",.025),...Array.from({length:9},(n,t)=>{const e=t*Math.PI*2/9;return Vt(Zt(.26,.24,.92+t%2*.12,0,"leaf",1,.1,.26),0,[0,.86,0],t%2?26:-8,e*180/Math.PI)})],cactus:()=>[...tl(.14,.2),Zt(.11,0,.5,0,"leaf",1,2.9,1),...ut(n=>[Zt(.06,n*.16,.5+n*.07,0,"leaf",1,2,1),Zt(.055,n*.1,.42+n*.07,0,"leaf",1.6,.9,.9)]).flat()],vase:()=>[ct(.05,.1,0,0,0,"light",.09),ct(.09,.12,0,.1,0,"light",.035),ct(.035,.05,0,.22,0,"light",.05)],flowers:()=>[ct(.05,.18,0,0,0,"water",.06),...Array.from({length:7},(n,t)=>{const e=t*.9,i=t?.1:0;return[xt([0,.1,0],[Math.cos(e)*i,.34+t%3*.04,Math.sin(e)*i],.006,"leaf"),Zt(.042,Math.cos(e)*i,.36+t%3*.04,Math.sin(e)*i,t%2?"soft":"light",1,.75,1)]}).flat()],arclamp:()=>[ct(.19,.05,-.5,0,0,"dark"),...Array.from({length:8},(n,t)=>{const e=i=>{const s=Math.PI-i/8*Math.PI*.9;return[.02+Math.cos(s)*.52,1.1+Math.sin(s)*.62,0]};return xt(e(t),e(t+1),.014,"mid")}),xt([-.5,.04,0],[-.5,1.1,0],.014,"mid"),ct(.2,.16,.5,1.12,0,"soft",.08)],tablelamp:()=>[ct(.07,.02,0,0,0,"dark"),Zt(.075,0,.1,0,"mid",1,1.1,1),ct(.012,.1,0,.17,0,"light"),ct(.14,.18,0,.24,0,"soft",.09)],pendant:()=>[ct(.17,.16,0,0,0,"soft",.05),xt([0,.15,0],[0,.65,0],.005,"dark"),ct(.05,.03,0,.64,0,"mid")],chandelier:()=>[ct(.03,.2,0,.1,0,"mid"),...Array.from({length:6},(n,t)=>{const e=t*Math.PI/3,i=Math.cos(e)*.3,s=Math.sin(e)*.3;return[xt([0,.14,0],[i,.06,s],.01,"mid"),ct(.03,.02,i,.06,s,"mid",.045),ct(.05,.09,i,.1,s,"soft",.03)]}).flat(),xt([0,.28,0],[0,.62,0],.007,"dark"),ct(.06,.03,0,.61,0,"mid")],picture:({w:n=.8})=>[E(n,n*.7,.03,0,0,0,"dark",.006),j(n-.06,n*.7-.06,.006,0,.03,.014,"soft"),j(n*.62,n*.24,.004,0,n*.15,.019,"body"),Ee(n*.08,.004,n*.16,n*.47,.019,"mid")],gallery:({w:n=1.3})=>[[-.34,0,.3,.42],[-.02,.1,.24,.24],[-.02,.4,.24,.2],[.3,.02,.32,.24],[.26,.32,.24,.34],[-.34,.48,.24,.18]].flatMap(([t,e,i,s],r)=>[E(i*n,s,.025,t*n,e,0,r%2?"light":"dark",.005),j(i*n-.06,s-.06,.006,t*n,e+.03,.012,r%3?"body":"soft")]),wallmirror:()=>[Ke(.36,.02,0,.38,0,"mid","z"),Ee(.355,.015,0,.38,0,"water")],clock:()=>[Ee(.18,.04,0,.18,0,"dark"),Ee(.16,.044,0,.18,0,"soft"),j(.012,.1,.006,0,.18,.024,"deep"),j(.075,.012,.006,.035,.174,.024,"deep")],books:()=>[E(.26,.035,.19,0,0,0,"dark",.006),E(.23,.03,.17,.005,.035,.003,"body",.006),E(.2,.035,.16,-.005,.065,0,"soft",.006)],sculpture:()=>[E(.3,.75,.3,0,0,0,"light",.01),Ke(.13,.04,0,.94,0,"dark","z"),Zt(.055,.02,.94,0,"soft"),E(.12,.04,.12,0,.75,0,"deep",.01)],longrug:({w:n=.7,d:t=2.4})=>[E(n,.015,t,0,0,0,"mid",.005),j(n-.14,.018,t-.14,0,0,0,"body"),j(n-.2,.021,t-.2,0,0,0,"mid"),...ut(e=>j(n*.96,.008,.05,0,0,e*(t/2+.02),"light"))],drape:({w:n=1.78})=>{const t=n-.18,e=Math.max(.16,t*.18);return[Ge(.016,t+.12,0,1.96,0,"dark"),...ut(i=>Zt(.032,i*(t/2+.06),1.96,0,"dark")),...ut(i=>ve(Math.max(3,Math.round(e/.055)),e,(s,r,o)=>E(r*1.15,1.92,.05,i*(t/2-e/2)+s,.02,(o%2?1:-1)*.014,"light",.02))).flat(),j(t-e*1.6,1.86,.006,0,.08,-.03,"soft")]},divider:({w:n=1.5})=>ve(3,n,(t,e,i)=>[Vt(E(e*1.05,1.6,.025,t,.04,0,"body",.008),0,[t,0,0],0,i%2?24:-24),Vt(j(e*.9,1.46,.03,t,.11,0,"soft"),0,[t,0,0],0,i%2?24:-24)]).flat(),coatrack:()=>[ct(.19,.03,0,0,0,"dark"),ct(.02,1.65,0,.02,0,"body"),...Array.from({length:5},(n,t)=>{const e=t*Math.PI*2/5;return xt([0,1.48,0],[Math.cos(e)*.18,1.62,Math.sin(e)*.18],.012,"body")}),E(.26,.7,.16,.14,.82,.04,"mid",.07),ct(.1,.07,-.1,1.62,.1,"light",.07)]},Zx={pine:()=>[ct(.07,.4,0,0,0,"mid"),...[[.55,.75,.3],[.44,.65,.75],[.32,.6,1.15]].map(([n,t,e])=>ct(n,t,0,e,0,"leaf",.02))],bush:()=>Ox(.4,0,.24,0,7),hedge:({w:n=1.6})=>[E(n,.8,.42,0,0,0,"leaf",.12),...ve(Math.round(n/.28),n-.2,(t,e,i)=>Zt(.17,t,.74+i%2*.05,(i%3-1)*.07,"leaf"))],planter:({w:n=1.2})=>[E(n,.38,.4,0,0,0,"body",.02),j(n-.08,.02,.32,0,.365,0,"deep"),...ve(Math.max(3,Math.round(n/.2)),n-.16,(t,e,i)=>[Zt(.11,t,.46+i%2*.06,(i%3-1)*.05,"leaf"),Zt(.04,t+.03,.58+i%2*.06,(i%3-1)*.06+.04,i%2?"soft":"light")]).flat()],parasol:()=>[ct(.55,.04,0,.68,0,"soft"),ct(.024,2,0,0,0,"mid"),ct(.28,.05,0,0,0,"dark",.24),ct(1.25,.34,0,1.78,0,"light",.04),Zt(.035,0,2.14,0,"dark")],lounger:()=>[E(.66,.06,1.28,0,.26,.32,"body",.02),E(.6,.09,1.24,0,.31,.32,"soft",.04),Vt(E(.66,.06,.74,0,.26,-.66,"body",.02),-34,[0,.28,-.32]),Vt(E(.6,.09,.72,0,.31,-.66,"soft",.04),-34,[0,.28,-.32]),...[-.4,.8].flatMap(n=>ut(t=>j(.05,.28,.05,t*.29,0,n,"dark"))),E(.36,.1,.16,0,.72,-.9,"light",.05)],hammock:()=>[...ut(n=>[xt([n*1.35,1.15,0],[n*.75,.04,0],.035,"mid"),xt([n*.95,.04,-.4],[n*.95,.04,.4],.03,"mid"),xt([n*1.34,1.14,0],[n*.9,.78,0],.01,"soft")]).flat(),xt([-.95,.04,0],[.95,.04,0],.035,"mid"),...Array.from({length:9},(n,t)=>{const e=-.8+t*.2;return E(.3,.05,.62-Math.abs(e)*.36,e,.4+e*e*.56,0,t%2?"soft":"light",.02)})],swing:()=>[...ut(n=>[xt([n*.95,0,-.5],[n*.85,1.75,0],.03,"mid"),xt([n*.95,0,.5],[n*.85,1.75,0],.03,"mid"),...ut(t=>xt([n*.62,1.74,0],[n*.62,.5,t*.2],.008,"light"))]).flat(),Ge(.035,1.8,0,1.75,0,"mid"),E(1.36,.07,.5,0,.44,0,"light",.03),Vt(E(1.36,.46,.06,0,.5,-.24,"light",.03),12,[0,.5,-.24]),Vt(E(2,.03,1,0,1.82,0,"body",.012),0,[0,1.82,0])],gardenbench:({w:n=1.4})=>[...[-.14,0,.14].map(t=>j(n,.035,.11,0,.42,t,"light")),...[.56,.72].map(t=>Vt(j(n,.11,.03,0,t,-.22,"light"),10,[0,.45,-.22])),...ut(t=>[j(.05,.44,.4,t*(n/2-.12),0,0,"dark"),Vt(j(.05,.46,.04,t*(n/2-.12),.42,-.24,"dark"),10,[0,.45,-.22]),j(.05,.03,.42,t*(n/2-.03),.62,0,"dark")]).flat()],grill:()=>[E(.62,.62,.48,0,.14,0,"dark",.02),...ve(2,.6,(n,t)=>j(t-.03,.5,.01,n,.18,.242,"mid")),E(.7,.14,.54,0,.76,0,"deep",.03),Zt(.35,0,.9,-.02,"dark",1,.62,.74),xt([-.2,1,.27],[.2,1,.27],.014,"light"),...ut(n=>E(.34,.04,.42,n*.52,.83,0,"light",.01)),...ut(n=>ut(t=>Ge(.06,.04,n*.26,.06,t*.18))).flat(),...[-.18,0,.18].map(n=>Ee(.025,.03,n,.83,.28,"soft"))],barbecue:({w:n=1.5})=>[E(n,.82,.7,0,0,0,"body",.015),E(n+.06,.06,.76,0,.82,0,"soft",.015),j(n*.34,.5,.02,n*.28,.14,.345,"deep"),...ut(t=>E(.1,.6,.64,-n*.2+t*n*.24,.88,-.02,"light",.01)),E(n*.54,.6,.08,-n*.2,.88,-.3,"light",.01),E(n*.56,.18,.66,-n*.2,1.46,-.02,"light",.02),E(.36,.55,.34,-n*.2,1.62,-.12,"body",.015),...Array.from({length:6},(t,e)=>j(n*.42,.012,.012,-n*.2,1.06,-.2+e*.09,"mid")),j(n*.4,.05,.4,-n*.2,.885,0,"deep")],pool:({w:n=4,d:t=2.4})=>[j(n-.3,.05,t-.3,0,0,0,"water"),...ut(e=>[E(n,.08,.2,0,0,e*(t/2-.1),"soft",.02),E(.2,.08,t-.36,e*(n/2-.1),0,0,"soft",.02)]).flat(),...ut(e=>[xt([n/2-.08,.06,e*.2],[n/2-.08,.5,e*.2],.016,"light"),xt([n/2-.08,.5,e*.2],[n/2-.36,.48,e*.2],.016,"light"),xt([n/2-.36,.48,e*.2],[n/2-.36,.05,e*.2],.016,"light")]).flat()],hottub:()=>[E(1.9,.72,1.9,0,0,0,"mid",.1),...ve(11,1.7,n=>ut(t=>j(.02,.6,1.915,n,.05,t*0,"dark")).slice(0,1)).flat(),E(1.96,.08,1.96,0,.68,0,"soft",.04),E(1.56,.02,1.56,0,.75,0,"water",.2),...ut(n=>E(.34,.06,.12,n*.4,.77,-.82,"dark",.03))],firepit:()=>[ct(.42,.24,0,0,0,"mid",.5),Ke(.46,.04,0,.25,0,"light"),ct(.4,.02,0,.23,0,"deep"),...Array.from({length:4},(n,t)=>{const e=t*Math.PI/2+.4;return xt([Math.cos(e)*.3,.26,Math.sin(e)*.3],[0,.46,0],.04,"dark")}),Zt(.13,0,.46,0,"soft",.8,1.6,.8)],trampoline:()=>[Ke(1.15,.05,0,.5,0,"body"),ct(1.06,.02,0,.5,0,"deep"),...Array.from({length:6},(n,t)=>{const e=t*Math.PI/3,i=Math.cos(e)*1.17,s=Math.sin(e)*1.17;return[xt([i,0,s],[i,1.9,s],.022,"light")]}).flat(),Ke(1.17,.014,0,1.9,0,"light"),Ke(1.17,.006,0,1.4,0,"mid"),Ke(1.17,.006,0,.95,0,"mid")],doghouse:()=>[E(.74,.5,.84,0,.04,0,"light",.015),...ut(n=>Vt(E(.62,.05,.98,n*.24,.68,0,"dark",.015),0,[n*.24,.7,0],-n*36)),j(.5,.2,.8,0,.5,0,"light"),j(.3,.26,.02,0,.05,.42,"deep"),Ee(.15,.02,0,.31,.42,"deep")],pergola:({w:n=3,d:t=2.6})=>[...ut(e=>ut(i=>E(.1,1.95,.1,e*(n/2-.12),0,i*(t/2-.12),"body",.01))).flat(),...ut(e=>E(n,.12,.06,0,1.9,e*(t/2-.12),"body",.01)),...ve(Math.max(4,Math.round(n/.36)),n-.1,e=>j(.05,.1,t,e,2.02,0,"light"))],suv:()=>[E(1.86,.62,4.3,0,.34,0,"body",.18),E(1.64,.6,2.7,0,.9,-.5,"deep",.18),E(1.5,.08,2.2,0,1.45,-.5,"body",.04),...ut(n=>j(.04,.04,2,n*.68,1.53,-.5,"dark")),...ut(n=>[-1.35,1.35].map(t=>[Ge(.38,.24,n*.82,.38,t),Ge(.2,.25,n*.825,.38,t,"light")]).flat()).flat(),...ut(n=>E(.4,.12,.04,n*.6,.66,2.14,"soft",.02)),E(.7,.16,.04,0,.62,2.14,"deep",.02)],motorbike:()=>[...[-.66,.68].flatMap(n=>[Ge(.3,.11,0,.3,n),Ge(.17,.12,0,.3,n,"light")]),xt([0,.3,.68],[0,.94,.42],.035,"mid"),E(.26,.34,.5,0,.28,0,"mid",.06),Zt(.2,0,.74,.16,"body",.8,.7,1.35),E(.24,.1,.62,0,.7,-.36,"deep",.05),xt([0,.3,-.66],[0,.5,-.1],.03,"dark"),xt([-.34,.98,.34],[.34,.98,.34],.016,"dark"),Ee(.09,.1,0,.84,.56,"soft"),xt([.13,.28,.1],[.15,.36,-.8],.04,"light"),E(.16,.06,.24,0,.74,-.74,"body",.02)],bicycle:()=>[...[-.5,.52].flatMap(n=>[Ke(.32,.018,0,.34,n,"deep","x"),Ge(.03,.06,0,.34,n,"light"),...[0,1,2].map(t=>{const e=t*Math.PI/3;return xt([0,.34+Math.sin(e)*.3,n+Math.cos(e)*.3],[0,.34-Math.sin(e)*.3,n-Math.cos(e)*.3],.003,"light")})]),xt([0,.34,.52],[0,.9,.36],.016,"body"),xt([0,.76,.4],[0,.32,0],.018,"body"),xt([0,.74,.4],[0,.74,-.16],.018,"body"),xt([0,.32,0],[0,.88,-.2],.018,"body"),xt([0,.34,-.5],[0,.32,0],.012,"body"),xt([0,.34,-.5],[0,.72,-.15],.012,"body"),E(.13,.05,.24,0,.88,-.22,"deep",.025),xt([-.26,.94,.32],[.26,.94,.32],.013,"dark"),Ge(.08,.02,.03,.32,0,"mid"),xt([-.12,.2,.04],[.12,.44,-.04],.01,"dark")],charger:()=>[E(.28,.42,.13,0,0,0,"soft",.04),j(.16,.06,.01,0,.28,.066,"deep"),Ke(.11,.018,0,.06,.085,"dark","z"),E(.05,.1,.06,.08,.08,.1,"dark",.02)],workbench:({w:n=1.6})=>[E(n,.07,.6,0,.84,0,"light",.01),...wn(n,.58,.85,"mid"),j(n-.14,.03,.5,0,.22,0,"mid"),...va(.5,3,.5,.3,.28,n/2-.34),E(.5,.52,.5,n/2-.34,.29,.02,"body",.01),j(n,.7,.03,0,.91,-.28,"body"),...ve(6,n-.3,(t,e,i)=>j(.035,.22+i%3*.08,.025,t,1.16-i%3*.03,-.255,i%2?"dark":"soft")),E(.14,.14,.2,-n/2+.2,.91,.16,"dark",.02),E(.36,.2,.22,-n*.12,.25,0,"dark",.02)]},Jx={spiral:()=>[ct(.05,1.95,0,0,0,"mid"),...Array.from({length:13},(n,t)=>{const e=-t*27,i=.12+t*.14,s=e*Math.PI/180;return[Vt(E(.68,.035,.26,.36,i,0,"light",.01),0,[0,i,0],0,e),xt([Math.cos(-s)*.68,i,Math.sin(-s)*.68],[Math.cos(-s)*.68,i+.62,Math.sin(-s)*.68],.01,"dark"),...t<12?[xt([Math.cos(-s)*.68,i+.62,Math.sin(-s)*.68],[Math.cos(-s+.471)*.68,i+.76,Math.sin(-s+.471)*.68],.014,"dark")]:[]]}).flat()],column:({w:n=.3,d:t=.3})=>[E(n,2.04,t,0,0,0,"light",.008)],roundcolumn:()=>[ct(.16,2.04,0,0,0,"light"),ct(.21,.08,0,0,0,"body"),ct(.21,.08,0,1.96,0,"body")],halfwall:({w:n=1.2})=>[E(n,.95,.14,0,0,0,"body",.006),E(n+.04,.05,.2,0,.95,0,"soft",.01)],railing:({w:n=1.4})=>[E(n,.04,.06,0,.94,0,"dark",.015),j(n,.03,.03,0,.08,0,"dark"),...ut(t=>j(.04,.95,.04,t*(n/2-.02),0,0,"dark")),j(n-.12,.8,.012,0,.12,0,"water")],acportable:()=>[E(.42,.74,.36,0,.04,0,"soft",.05),j(.34,.12,.01,0,.58,.181,"dark"),...[.16,.22,.28].map(n=>j(.34,.014,.006,0,n,.182,"mid")),xt([0,.5,-.18],[0,.95,-.28],.06,"light"),...ut(n=>ut(t=>Ge(.025,.03,n*.16,.025,t*.13))).flat()],radiator:({w:n=1})=>[...ve(Math.max(4,Math.round(n/.09)),n,(t,e)=>E(e*.72,.56,.1,t,.1,0,"soft",.02)),j(n,.03,.05,0,.16,0,"light"),j(n,.03,.05,0,.58,0,"light"),...ut(t=>j(.03,.12,.06,t*(n/2-.12),0,0,"mid"))],fan:()=>[ct(.19,.03,0,0,0,"dark"),ct(.018,1.05,0,.02,0,"mid"),Ke(.22,.012,0,1.18,.05,"light","z"),Ke(.13,.006,0,1.18,.09,"light","z"),...Array.from({length:8},(n,t)=>{const e=t*Math.PI/4;return xt([0,1.18,.1],[Math.cos(e)*.22,1.18+Math.sin(e)*.22,.05],.004,"light")}),...Array.from({length:3},(n,t)=>Vt(Zt(.09,0,1.28,.05,"body",.8,1,.12),0,[0,1.18,.05],t*120)),Ee(.045,.14,0,1.18,.02,"dark")],ceilingfan:()=>[ct(.09,.09,0,0,0,"mid"),Zt(.07,0,-.01,0,"soft",1,.6,1),xt([0,.08,0],[0,.36,0],.015,"mid"),ct(.06,.03,0,.35,0,"mid"),...Array.from({length:4},(n,t)=>Vt(E(.5,.012,.13,.35,.04,0,"light",.005),0,[0,.04,0],0,t*90))],watertank:()=>[ct(.5,.9,0,0,0,"body",.58),ct(.6,.06,0,.9,0,"light",.58),ct(.46,.08,0,.96,0,"light",.2),...[.25,.5,.72].map(n=>Ke(.5+n*.09,.012,0,n,0,"mid"))]},Kx={...zx,...kx,...Bx,...Gx,...Hx,...Wx,...Xx,...qx,...Yx,...$x,...Zx,...Jx},Qx={...Kx,rug:({w:n=2,d:t=2})=>[E(n,.015,t,0,0,0,"mid",.005),E(n-.2,.02,t-.2,0,0,0,"dark",.005),E(n-.32,.024,t-.32,0,0,0,"mid",.005)],sofa:({w:n=2.4})=>{const t=(n-.44)/2;return[E(n,.26,.92,0,.08,0,"mid",.06),E(n,.5,.24,0,.3,-.36,"body",.1),...[-1,1].flatMap(e=>[E(.22,.5,.94,e*(n/2-.11),.1,0,"body",.09),E(t-.02,.2,.7,e*(t/2),.32,.1,"light",.08),E(t-.06,.42,.2,e*(t/2),.46,-.2,"light",.09)]),E(.42,.36,.14,-n/2+.48,.52,-.04,"soft",.07)]},coffee:({w:n=.8,d:t=1.3})=>[E(n,.07,t,0,.36,0,"soft",.03),E(n-.12,.3,t-.12,0,.04,0,"body",.04),ct(.07,.12,.1,.43,.2,"mid"),E(.22,.03,.3,-.08,.43,-.2,"dark",.01)],table:({w:n=2,d:t=.9})=>[E(n,.07,t,0,.7,0,"soft",.03),...wn(n-.1,t-.1,.7),ct(.1,.13,0,.77,0,"mid",.14)],chair:()=>[E(.44,.07,.44,0,.42,0,"light",.03),E(.44,.48,.06,0,.48,-.2,"light",.03),...wn(.42,.42,.42,"mid")],counter:({w:n=3})=>{const t=Math.max(1,Math.round(n/.68)),e=n/t;return[E(n,.1,.56,0,0,-.02,"deep",.01),E(n,.76,.62,0,.1,0,"mid",.015),E(n+.02,.05,.68,0,.86,.01,"soft",.015),...Array.from({length:t},(i,s)=>E(e-.025,.71,.03,-n/2+e*(s+.5),.12,.315,"body",.01)),...Array.from({length:t},(i,s)=>E(e*.4,.016,.02,-n/2+e*(s+.5),.75,.34,"dark",.005)),...n>4?[E(.62,.012,.42,-.5,.91,.02,"deep",.004),E(.6,.012,.4,1.35,.91,.02,"dark",.004),E(.03,.24,.03,1.35,.91,-.22,"light",.01),E(.03,.03,.18,1.35,1.13,-.14,"light",.01)]:[E(.3,.2,.22,.4,.91,-.05,"mid",.04)]]},uppers:({w:n=3})=>{const t=Math.max(1,Math.round(n/.75)),e=n/t;return[E(n,.62,.34,0,0,0,"mid",.015),...Array.from({length:t},(i,s)=>E(e-.025,.58,.03,-n/2+e*(s+.5),.02,.18,"body",.01))]},fridge:()=>[E(.82,1.95,.7,0,0,0,"body",.03),E(.78,1.2,.03,0,.7,.355,"light",.015),E(.78,.6,.03,0,.06,.355,"light",.015),E(.025,.5,.03,-.3,1,.385,"dark",.008)],bed:({w:n=1.8})=>[E(n+.1,.28,2.15,0,.06,0,"mid",.04),E(n+.16,.85,.12,0,.05,-1.08,"body",.05),E(n,.22,2.02,0,.32,.02,"soft",.09),E(n+.06,.16,1.38,0,.42,.37,"light",.08),E(n+.08,.06,.34,0,.55,-.26,"soft",.03),...[-1,1].flatMap(t=>[E(n/2-.16,.18,.44,t*(n/4),.5,-.72,"soft",.08),E(n/2-.34,.26,.16,t*(n/4),.54,-.5,"body",.07)])],nightstand:()=>[E(.5,.42,.44,0,.05,0,"body",.03),E(.44,.15,.02,0,.27,.225,"light",.01),ct(.035,.14,0,.47,0,"mid"),Zt(.15,0,.7,0,"soft",1,.85,1)],drawers:({w:n=1.2})=>[E(n,.6,.42,0,.08,0,"body",.02),...[-1,1].flatMap(t=>[.12,.4].map(e=>E(n/2-.05,.24,.02,t*(n/4),e,.215,"light",.01))),E(n*.45,.26,.05,0,.7,-.05,"deep",.02)],shelf:({w:n=1.5})=>{const t=Math.max(1,Math.round(n/.72)),e=n/t,i=1.35;return[E(n,i,.04,0,0,-.15,"mid",.01),...Array.from({length:t+1},(s,r)=>E(.05,i,.34,-n/2+e*r,0,0,"light",.01)),...[0,.33,.66,.99,1.31].map(s=>E(n,.04,.34,0,s,0,"light",.01)),...Array.from({length:t},(s,r)=>[.04,.37,.7,1.03].map((o,a)=>{const l=.22+(r*3+a*5)%4*.07;return E(l,.2+(r+a)%3*.03,.2,-n/2+e*r+.07+l/2,o,.01,(r+a)%2?"dark":"mid",.015)})).flat()]},desk:({w:n=1.8})=>[E(n,.06,.8,0,.7,0,"soft",.03),E(.06,.7,.72,-n/2+.06,0,0,"body",.02),E(.42,.66,.68,n/2-.25,.02,0,"body",.02),E(.74,.42,.035,0,.86,.16,"deep",.015),E(.06,.12,.06,0,.76,.2,"mid",.01),E(.5,.02,.17,0,.76,-.18,"mid",.008),E(.3,.04,.22,-n/2+.34,.76,.05,"dark",.01)],officechair:()=>[ct(.26,.04,0,.04,0,"dark",.2),ct(.035,.36,0,.06,0,"mid"),E(.5,.1,.5,0,.42,0,"light",.05),E(.48,.56,.08,0,.56,-.23,"light",.04),E(.05,.05,.34,-.27,.64,0,"mid",.02),E(.05,.05,.34,.27,.64,0,"mid",.02)],toilet:()=>[E(.44,.42,.2,0,.36,-.26,"soft",.05),ct(.14,.34,0,0,.02,"light",.2),Zt(.24,0,.36,.06,"soft",.95,.4,1.25),Zt(.16,0,.43,.08,"mid",.95,.25,1.3)],sink:()=>[E(.72,.7,.44,0,.06,0,"body",.03),E(.78,.09,.5,0,.76,.01,"soft",.04),Zt(.18,0,.85,.04,"mid",1.2,.15,.85),E(.03,.16,.03,0,.84,-.17,"light",.01),E(.03,.03,.12,0,.98,-.12,"light",.01)],tub:({w:n=1.7})=>[E(n,.5,.8,0,0,0,"soft",.12),E(n-.22,.02,.56,0,.495,0,"mid",.009),E(.03,.26,.03,n/2-.1,.5,0,"light",.01)],plant:()=>[ct(.15,.32,0,0,0,"light",.2),...Array.from({length:7},(n,t)=>{const e=t*.9;return Zt(.17,Math.cos(e)*.14,.52+t%3*.14,Math.sin(e)*.14,"leaf",.8,1.25,.8)})],wardrobe:({w:n=1.6})=>{const t=Math.max(2,Math.round(n/.55)),e=n/t;return[E(n,1.85,.56,0,0,0,"mid",.02),...Array.from({length:t},(i,s)=>E(e-.025,1.74,.03,-n/2+e*(s+.5),.06,.285,"body",.01)),...Array.from({length:t},(i,s)=>E(.02,.34,.03,-n/2+e*(s+.5)+(s%2?-1:1)*(e/2-.07),.8,.305,"dark",.006))]},washer:()=>[E(.62,.86,.6,0,0,0,"soft",.03),E(.56,.13,.02,0,.7,.305,"light",.008),Cn(new Ue(.21,.21,.04,28).rotateX(Math.PI/2),"mid",0,.38,.31),Cn(new Ue(.15,.15,.05,28).rotateX(Math.PI/2),"deep",0,.38,.315)],car:()=>[E(1.76,.5,4.1,0,.26,0,"light",.2),E(1.5,.48,2.1,0,.7,-.2,"deep",.2),E(1.36,.08,1.5,0,1.13,-.2,"light",.04),...[-1,1].flatMap(n=>[-1.25,1.25].map(t=>Cn(new Ue(.31,.31,.2,24).rotateZ(Math.PI/2),"deep",n*.8,.31,t))),...[-1,1].map(n=>E(.36,.1,.04,n*.58,.52,2.04,"soft",.02))],tree:()=>[ct(.08,.9,0,0,0,"mid",.06),Zt(.5,0,1.25,0,"leaf",1,.95,1),Zt(.34,.26,1.02,.16,"leaf"),Zt(.32,-.26,1.08,-.1,"leaf")],corner:({w:n=2.6,d:t=1.7})=>[E(n,.26,.92,0,.08,-t/2+.46,"mid",.06),E(.92,.26,t,n/2-.46,.08,0,"mid",.06),E(n,.5,.22,0,.3,-t/2+.11,"body",.09),E(.22,.5,t,n/2-.11,.3,0,"body",.09),E(.2,.46,.92,-n/2+.1,.1,-t/2+.46,"body",.08),...[0,1].map(e=>E((n-1.14)/2-.02,.2,.68,-n/2+.21+(n-1.14)/2*(e+.5),.32,-t/2+.57,"light",.08)),E(.68,.2,t-.26,n/2-.57,.32,.11,"light",.08),...[0,1].map(e=>E((n-1.14)/2-.06,.4,.18,-n/2+.21+(n-1.14)/2*(e+.5),.46,-t/2+.28,"light",.08)),E(.4,.34,.14,n/2-.62,.52,-t/2+.34,"soft",.07)],armchair:()=>[E(.86,.24,.8,0,.1,0,"mid",.08),E(.84,.62,.2,0,.2,-.31,"body",.1),E(.18,.46,.78,-.35,.12,0,"body",.08),E(.18,.46,.78,.35,.12,0,"body",.08),E(.5,.18,.56,0,.32,.09,"light",.07)],pouf:()=>[ct(.27,.36,0,0,0,"body",.26),ct(.26,.06,0,.35,0,"light",.2)],tvwall:({w:n=1.4})=>[E(n,n*.56,.05,0,0,0,"deep",.015),E(n*.5,n*.3,.03,0,.1,-.03,"mid",.01)],roundrug:()=>[ct(.9,.018,0,0,0,"mid"),ct(.78,.022,0,0,0,"dark"),ct(.72,.026,0,0,0,"mid")],floorlamp:()=>[ct(.16,.03,0,0,0,"dark"),ct(.015,1.3,0,0,0,"mid"),ct(.2,.26,0,1.24,0,"soft",.13)],roundtable:()=>[ct(.55,.06,0,.7,0,"soft"),ct(.05,.68,0,.02,0,"mid"),ct(.3,.04,0,0,0,"dark",.24),ct(.1,.12,0,.76,0,"mid",.14)],stool:()=>[ct(.17,.06,0,.62,0,"light"),ct(.025,.6,0,.02,0,"mid"),ct(.16,.03,0,0,0,"dark"),ct(.12,.02,0,.24,0,"mid")],stove:()=>[E(.6,.86,.62,0,0,0,"body",.02),E(.62,.04,.64,0,.86,0,"deep",.01),...[-1,1].flatMap(n=>[-1,1].map(t=>ct(.09,.02,n*.15,.9,t*.15,"mid"))),E(.48,.4,.02,0,.18,.31,"deep",.02),E(.46,.03,.04,0,.64,.33,"light",.01)],basin:({w:n=1})=>[E(n,.1,.56,0,0,-.02,"deep",.01),E(n,.76,.62,0,.1,0,"mid",.015),...[-1,1].map(t=>E(n/2-.025,.71,.03,t*n/4,.12,.315,"body",.01)),E(n+.02,.05,.68,0,.86,.01,"soft",.015),E(.56,.012,.4,0,.91,.04,"dark",.004),E(.03,.26,.03,0,.91,-.22,"light",.01),E(.03,.03,.2,0,1.15,-.13,"light",.01)],island:({w:n=2,d:t=.9})=>[E(n-.12,.1,t-.16,0,0,0,"deep",.01),E(n-.06,.78,t-.1,0,.1,0,"mid",.015),E(n,.06,t,0,.88,0,"soft",.02),E(.6,.012,Math.min(.52,t-.2),n*.12,.94,0,"deep",.004),...[-1,1].flatMap(e=>[-1,1].map(i=>ct(.075,.012,n*.12+e*.15,.95,i*.12,"mid")))],single:({w:n=1})=>[E(n+.06,.28,2.1,0,.06,0,"mid",.04),E(n+.1,.75,.1,0,.05,-1.05,"body",.04),E(n-.02,.2,1.98,0,.32,.02,"soft",.08),E(n+.02,.15,1.36,0,.41,.35,"light",.07),E(n-.28,.17,.4,0,.5,-.72,"soft",.08)],bunk:()=>[...[-1,1].flatMap(n=>[-1,1].map(t=>E(.07,1.5,.07,n*.5,0,t*1.04,"body",.015))),...[.22,1.05].flatMap(n=>[E(1.06,.12,2.12,0,n,0,"mid",.02),E(.96,.15,2.02,0,n+.1,0,"soft",.06),E(1,.1,1.35,0,n+.18,.3,"light",.05),E(.7,.14,.36,0,n+.22,-.78,"soft",.06)]),E(.04,.2,1.4,.52,1.3,-.3,"body",.01),...[.25,.55,.85].map(n=>E(.04,.04,.4,.55,n,.75,"light",.01)),E(.04,1.45,.04,.55,0,.55,"light",.01),E(.04,1.45,.04,.55,0,.95,"light",.01)],crib:()=>[E(1.3,.08,.7,0,.26,0,"mid",.02),E(1.2,.14,.62,0,.32,0,"soft",.05),E(.6,.07,.6,.25,.42,0,"light",.03),E(.26,.1,.42,-.42,.43,0,"soft",.04),...[-1,1].flatMap(n=>[E(1.34,.05,.05,0,.84,n*.35,"light",.02),...Array.from({length:10},(t,e)=>E(.022,.6,.022,-.59+e*.131,.26,n*.35,"light",.006))]),...[-1,1].map(n=>E(.05,.89,.74,n*.65,0,0,"body",.03))],dresser:({w:n=1.2})=>[E(n,.86,.46,0,.04,0,"body",.02),...[-1,1].flatMap(t=>[.08,.35,.62].map(e=>E(n/2-.045,.24,.02,t*n/4,e,.235,"light",.01))),ct(.07,.18,-n*.3,.9,0,"mid",.05),E(.26,.05,.2,n*.2,.9,0,"dark",.01)],plaindesk:({w:n=1.4,d:t=.6})=>[E(n,.05,t,0,.7,0,"soft",.02),...wn(n,t,.7,"body"),E(.34,.015,.24,0,.75,.02,"dark",.006),E(.34,.22,.015,0,.76,-.1,"deep",.006)],shower:({w:n=1,d:t=1})=>[E(n,.07,t,0,0,0,"soft",.02),E(n-.16,.012,t-.16,0,.066,0,"mid",.005),...[-1,1].map(e=>E(.03,1.3,.03,e*(n/2-.02),.05,t/2-.02,"light",.008)),E(n,.03,.03,0,1.33,t/2-.02,"light",.008),E(.03,1.45,.03,0,.05,-t/2+.05,"light",.008),E(.03,.03,.26,0,1.47,-t/2+.17,"light",.008),ct(.11,.03,0,1.42,-t/2+.3,"light")],tank:()=>[E(.58,.5,.52,0,0,-.02,"body",.02),E(.62,.36,.58,0,.5,0,"soft",.04),E(.48,.012,.4,0,.855,.03,"mid",.005),E(.03,.2,.03,0,.86,-.24,"light",.01),E(.03,.03,.14,0,1.04,-.18,"light",.01)],condenser:()=>[E(.8,.58,.32,0,.06,0,"soft",.03),Cn(new Ue(.23,.23,.02,28).rotateX(Math.PI/2),"dark",-.12,.35,.165),Cn(new Ue(.06,.06,.03,20).rotateX(Math.PI/2),"light",-.12,.35,.17),E(.08,.06,.3,-.3,0,0,"dark",.01),E(.08,.06,.3,.3,0,0,"dark",.01)],stairs:({w:n=.95,d:t=2.6})=>{const e=Math.max(3,Math.round(t/.28)),i=t/e;return Array.from({length:e},(s,r)=>E(n,(r+1)/e*1.5,i-.01,0,0,t/2-i*(r+.5),r%2?"body":"light",.01))},block:({w:n=.8,d:t=.6})=>[E(n,.75,t,0,0,0,"body",.03),E(n,.04,t,0,.75,0,"light",.015)],aircon:()=>[E(.95,.28,.22,0,0,0,"soft",.06),E(.8,.03,.02,0,.05,.11,"mid",.008)]};function jx(n,t){return t.map(e=>{e.computeBoundingBox();const{max:i,min:s}=e.boundingBox;return sx(n,e.userData.tone??"body",i.x-s.x,i.y-s.y,i.z-s.z,s.y)})}function Xo(n,t,e=!1){const i=n.geometry.getAttribute("color");if(!i)return;const s=n.geometry.userData,r=Object.values(ss),o=Object.keys(ss);s.tones??=(()=>{const u=r.map(m=>new bt(m).r);return Uint8Array.from({length:i.count},(m,S)=>{const v=i.getX(S);return u.reduce((p,_,M)=>Math.abs(_-v)<Math.abs(u[p]-v)?M:p,0)})})();const a=s.tones,l=r.map(u=>new bt(u===ss.water?u:u===ss.leaf&&t(u)!==u?"#7d9678":t(u))),c=n.userData.piece,h=s.bits;if(!c||!h){a.forEach((u,m)=>{const S=l[u];i.setXYZ(m,S.r,S.g,S.b)}),i.needsUpdate=!0;return}const f=new Float32Array(i.count);let d=!1;for(const{along:u,from:m,material:S,slot:v,to:p}of h){const _=v&&zd(c.kind,v)?c.t?.[v]:void 0,M=e?Gd(_?c:{...c,t:void 0},v,S):null,g=M?.color??W0(c,v)??(_&&Od[_]),y=g?new bt(e?g:cx(g,o[a[m]])):l[a[m]],w=Ux(M?M.finish:_??null,u);d||=w>0;for(let x=m;x<p;x+=1)i.setXYZ(x,y.r,y.g,y.b);f.fill(w,m,p)}d?n.geometry.setAttribute("finish",new an(f,1)):n.geometry.deleteAttribute("finish"),i.needsUpdate=!0}const el=n=>{n.geometry.getAttribute("color")&&(n.material=n.geometry.getAttribute("finish")?Fr:X0)};class ra{made=new Map;car(t){const e=["car",t.shape,t.l,t.w,t.h].join(),i=this.made.get(e)??Yv(t);return i&&this.made.set(e,i),i}get({kind:t,w:e,d:i,p:s,room:r,t:o},a=!1){const l=[t,e,i,s||r||o?JSON.stringify([s,r,o]):"",a].join(),c=this.made.get(l);if(c)return c;const h=Qx[t]?.({w:e,d:i});if(!h)return null;const f=Ud(h),d=jx(t,h);let u=0;const m=h.map((S,v)=>{const p=S.userData;S.computeBoundingBox();const{max:_,min:M}=S.boundingBox,g=[_.x-M.x,_.y-M.y,_.z-M.z],{d:y=0,h:w=0,r:x=0,w:b=0}=p;return{slot:d[v],material:Ix(t,{...p,padded:dx(t,x,b,w,y)},v,a),along:g.indexOf(Math.max(...g)),from:u,to:u+=S.getAttribute("position").count}});return f.userData={bits:m},h.forEach(S=>S.dispose()),f.computeBoundingBox(),this.made.set(l,f),f}trim(t){for(const[e,i]of this.made)t.has(i)||(i.dispose(),this.made.delete(e))}}function t_(n,t,e){const i=t.get({...n,car:void 0},e)?.userData.bits??[],s=new Map;for(const{from:r,material:o,slot:a,to:l}of i)s.set(`${a}|${o}`,(s.get(`${a}|${o}`)??0)+l-r);return Zv.flatMap(r=>{const o=i.filter(l=>l.slot===r);if(o.length===0)return[];const a=o.reduce((l,c)=>s.get(`${r}|${c.material}`)>s.get(`${r}|${l.material}`)?c:l);return[{slot:r,color:W0(n,r),hue:Gd({kind:n.kind,t:n.t},r,a.material).color}]})}function qo(n,t,e=!1){const i=n.car?t.car(n.car):null,s=i??t.get(n,e);if(!s)return null;const r=new pt(s,i&&$v(n.car)||X0);return r.userData.piece=n,r.position.set(n.x,n.y??0,n.z),r.rotation.y=n.turn??0,r.castShadow=!n.kind.endsWith("rug"),r.receiveShadow=!0,r}const ki=.03,Ah=(n,t,e)=>n>t+ki&&n<e-ki;function e_(n,t,e){const i=n.map(a=>{const l=Math.abs(a.x2-a.x1)>Math.abs(a.z2-a.z1)?"x":"z",c=l==="x"?[a.x1,a.x2]:[a.z1,a.z2];return{wall:a,along:l,at:l==="x"?a.z1:a.x1,from:Math.min(...c),to:Math.max(...c),cut:[0,0]}}),s=[];for(const a of i){const l=a.wall.door||a.wall.window?[]:i.filter(h=>!h.wall.door&&!h.wall.look&&h.along!==a.along&&Ah(h.at,a.from,a.to)&&a.at>h.from-ki&&a.at<h.to+ki).map(h=>h.at).sort((h,f)=>h-f);let c=a.from;for(const h of[...l,a.to])h-c<ki||(s.push({...a,from:c,to:h,cut:[0,0]}),c=h)}const r=[],o=[];for(const a of s)for(const l of[0,1]){const c=l?a.to:a.from,h=a.along==="x"?c:a.at,f=a.along==="x"?a.at:c;let d=o.find(u=>Math.abs(u.x-h)<ki&&Math.abs(u.z-f)<ki);d||(d={x:h,z:f,ends:[]},o.push(d)),d.ends.push({run:a,end:l})}for(const{ends:a,x:l,z:c}of o){const h=a.filter(({run:m})=>!m.wall.door&&!m.wall.look);if(a.every(({run:m})=>m.wall.door))continue;const f=s.find(m=>m.wall.window&&Math.abs((m.along==="x"?c:l)-m.at)<ki&&Ah(m.along==="x"?l:c,m.from,m.to));if(f){for(const{end:m,run:S}of a)S.along!==f.along&&(S.cut[m]=t/2);continue}if(!h.some(({run:m})=>m.along==="x")||!h.some(({run:m})=>m.along==="z")){for(const{end:m,run:S}of a)S.wall.look&&h.some(v=>v.run.along!==S.along)&&(S.cut[m]=t/2);continue}const d=h.every(({run:m})=>m.wall.fence),u=d?e:t;for(const{end:m,run:S}of a)S.cut[m]=u/2;r.push({x:l,z:c,size:u,fence:d,runs:h.map(({run:m})=>m)})}return{runs:s,posts:r}}const xi=2.12,Hn=2.6,Vn=.3,n_="#f3ebdd",ts="#fffaf1",nl="#e6dac6",i_="#b77a60";class zi extends H0{tri(t,e,i,s){super.tri(t,e,i,s)}}function s_(n,t=[]){const e=p=>Math.round(p*100)/100,i=(p,_)=>[...new Set([...n,...t].flatMap(M=>[e(M[p]),e(M[p]+M[_])]))].sort((M,g)=>M-g),s=i("x","w"),r=i("z","d"),o=s.length-1,a=r.length-1;if(o<1||a<1)return[];const l=(p,_,M)=>p.some(g=>_>g.x&&_<g.x+g.w&&M>g.z&&M<g.z+g.d),c=(p,_)=>(p[_]+p[_+1])/2,h=Array.from({length:o*a},(p,_)=>l(n,c(s,_%o),c(r,Math.floor(_/o)))),f=new Set,d=[],u=(p,_)=>{const M=_*o+p;p>=0&&_>=0&&p<o&&_<a&&!h[M]&&!f.has(M)&&(f.add(M),d.push(M))};for(let p=0;p<o;p+=1)u(p,0),u(p,a-1);for(let p=0;p<a;p+=1)u(0,p),u(o-1,p);for(;d.length>0;){const p=d.pop(),_=p%o,M=(p-_)/o;u(_-1,M),u(_+1,M),u(_,M-1),u(_,M+1)}const m=h.map((p,_)=>!f.has(_)&&!l(t,c(s,_%o),c(r,Math.floor(_/o)))),S=[...m],v=[];for(;v.length<8;){let p={gain:.8,x:0,z:0,x2:0,z2:0};for(let _=0;_<a;_+=1)for(let M=0;M<o;M+=1){if(!m[_*o+M])continue;let g=o;const y=new Float64Array(o+1);for(let w=_;w<a;w+=1){let x=M;for(;x<g&&m[w*o+x];)x+=1;if(g=x,g===M)break;let b=0;for(let A=M;A<g;A+=1){S[w*o+A]&&(y[A]+=(s[A+1]-s[A])*(r[w+1]-r[w])),b+=y[A];const R=b+.05*(s[A+1]-s[M])*(r[w+1]-r[_]);b>.6&&R>p.gain&&(p={gain:R,x:M,z:_,x2:A,z2:w})}}}if(p.gain===.8)break;v.push({x:s[p.x],z:r[p.z],w:s[p.x2+1]-s[p.x],d:r[p.z2+1]-r[p.z]});for(let _=p.z;_<=p.z2;_+=1)for(let M=p.x;M<=p.x2;M+=1)S[_*o+M]=!1}return v}const r_=n=>{const t=Math.min(...n.map(i=>i.x)),e=Math.min(...n.map(i=>i.z));return{x:t,z:e,w:Math.max(...n.map(i=>i.x+i.w))-t,d:Math.max(...n.map(i=>i.z+i.d))-e}},Rh=n=>n.rooms.filter(t=>t.kind!=="outdoor");class o_{group=new Ut;drop=0;top=Hn;x;z;w;d;door;tall;spots={solar:new N,house:new N,battery:new N,grid:new N};own=new Ut;over=new Ut;things=new Ut;panes=[];wall=new Ei({vertexColors:!0});low=new Ei({vertexColors:!0,side:Ve});high=new Ei({vertexColors:!0,side:Ve,transparent:!0});panels=new Re({color:"#1c3357",roughness:.25,metalness:.35,transparent:!0});dark=new qe({transparent:!0});lit=new qe({vertexColors:!0,transparent:!0});mark=new qe({color:"#ffb03a",transparent:!0});constructor(t,{flat:e,others:i,solar:s},r){this.tall=Math.max(1,t.height);const o=U=>U.paint?.outside??n_,a=o(t),l=Rh(t),c=l.length>0?l:t.rooms,h=(U,F=1)=>Rh(U).flatMap(k=>k.floor.map($=>({x:$.x*F,z:$.z*F,w:$.w*F,d:$.d*F}))),f=e?Array.from({length:e.floors+1},(U,F)=>({house:t,at:F-e.mine,grow:1})).filter(U=>U.at!==0):i.map(U=>({...U,grow:t.cell.x/U.house.cell.x})),d=r_([...c.flatMap(U=>U.floor),...e?[]:f.flatMap(U=>h(U.house,U.grow))]);this.x=d.x+d.w/2,this.z=d.z+d.d/2,this.w=d.w+Vn,this.d=d.d+Vn;const u=Math.max(0,...f.map(U=>U.at)),m=Math.min(0,...f.map(U=>U.at));this.drop=-m*Hn,this.top=(u+1)*Hn;const S=Hr(97+f.length),v=new zi,p=new zi,_=new zi,M=new zi,g=new zi,y=new zi,w=new zi,x=(U,F)=>U.walls.map(k=>{const $=k.z1===k.z2;return{...k,along:$,x:(k.x1+k.x2)/2*F,z:(k.z1+k.z2)/2*F,long:Math.abs($?k.x2-k.x1:k.z2-k.z1)*F}}),b=(U,F,k,$,at,V=Vn,ot=F.long,K=0,yt=0)=>{const[dt,Pt]=F.out??[0,0];U.box(F.x+(F.along?yt:dt*K),k,F.z+(F.along?Pt*K:yt),F.along?ot:V,$,F.along?V:ot,at)},A=(U,F,k)=>{const{long:$,look:at}=F,V=(F.high??.62)*.76,ot=(dt,Pt)=>{const te=Math.max(1,Math.round($/dt));for(let Bt=0;Bt<=te;Bt+=1)Pt(-$/2+$*Bt/te)},K=(dt,Pt,te,Bt=.04)=>b(U,F,k+dt,Pt,te,Bt,$+.04);if(!at){b(U,F,k-.05,V,ts,.12,$+.12);return}const yt="#3c4046";if(at==="hedge")K(-.05,V+.05,"#6d8a4c",.3);else if(at==="glass")K(.05,V-.05,"#a9c4d2"),K(V,.04,yt,.06);else if(at==="boards"){const dt=Math.max(2,Math.round(V/.22));for(let Pt=0;Pt<dt;Pt+=1)K(V*(Pt+.15)/dt,V*.78/dt,"#a67c52")}else if(at==="picket")ot(.2,dt=>b(U,F,k-.05,V+.05,ts,.04,.12,0,dt)),K(V*.65,.06,ts,.06);else if(at==="rails"){ot(1.4,dt=>b(U,F,k-.05,V+.05,yt,.06,.06,0,dt));for(let dt=1;dt<=4;dt+=1)K(V*dt/4-.03,.03,yt)}else ot(at==="wire"?1.9:.24,dt=>b(U,F,k-.05,V+.05,yt,.04,.035,0,dt)),K(V-.02,.05,yt,.06),K(.08,.04,yt),at==="wire"&&K(V/2,.02,yt)},R=(U,F,k,$,at="#cdb08c")=>{for(const V of h(F,k))U.box(V.x+V.w/2,$+xi-Hn,V.z+V.d/2,V.w,Hn-xi-.045,V.d,o(F));for(const V of x(F,k))V.out&&(b(U,V,$+xi-Hn,Hn-xi-.2,o(F),Vn,V.long+Vn),b(U,V,$-.2,.155,nl,Vn+.14,V.long+Vn+.14));for(const V of F.rooms)if(V.kind==="outdoor")for(const ot of V.floor)U.box((ot.x+ot.w/2)*k,$-.2,(ot.z+ot.d/2)*k,ot.w*k+.12,.155,ot.d*k+.12,nl,at)},P=(U,F,k,$,at)=>{const V=x(F,k).filter(K=>K.out);for(const K of V){if(K.door){b(U,K,$+1.95,xi-1.95,o(F)),b(U,K,$,1.95,F.paint?.door??"#8a5a3c",.2);continue}if(K.look){U!==w&&A(U,K,$);continue}if(!K.window){b(U,K,$,xi*Math.min(1,(K.high??2.1)/2.1),o(F),Vn,K.long+.02);continue}b(U,K,$,.62,o(F)),b(U,K,$+1.74,xi-1.74,o(F)),b(U,K,$+.6,.06,ts,.4),b(U,K,$+1.72,.06,ts,.36),at(K,F.roomAt(K.x/k-K.out[0]*.5,K.z/k-K.out[1]*.5)?.id??"");for(const yt of K.long>2?[-1/6,1/6]:[0])b(U,K,$+.66,1.08,ts,.18,.05,0,yt*K.long)}const ot=new Map;for(const K of V)for(const[yt,dt]of[[K.x1*k,K.z1*k],[K.x2*k,K.z2*k]]){const Pt=`${yt.toFixed(2)},${dt.toFixed(2)}`,te=ot.get(Pt)??[yt,dt,!1,!1];te[K.along?2:3]=!0,ot.set(Pt,te)}for(const[K,yt,dt,Pt]of ot.values())dt&&Pt&&U.box(K,$,yt,Vn,xi,Vn,o(F))},I=(U,F)=>(k,$)=>{const at=new pt(new Ne(k.along?k.long:.12,1.08,k.along?.12:k.long),new qe({transparent:!0}));at.position.set(k.x,F+1.2,k.z),U.add(at),this.panes.push({mesh:at,room:$})};P(w,t,1,0,I(this.own,0));for(const{at:U,grow:F,house:k}of f){const $=U>0,at=U*Hn,V=$?M:v;R(V,k,F,at,!e&&U===m?"#92a179":void 0);const ot=new Map(k.rooms.map(K=>[K.id,S()<.5?["#ffce78","#ffc166","#ffdc9c","#ffe7bd"][Math.floor(S()*4)]:""]));if(P(V,k,F,at,e?(K,yt)=>{const dt=ot.get(yt);b(dt?$?y:_:$?g:p,K,at+.66,1.08,dt||"#ffffff",.12)}:I($?this.over:this.group,at)),e||U!==m)for(const K of x(k,F))K.fence&&!K.door&&A(V,K,at)}m<0&&R(v,t,1,0);const z=f.find(U=>U.at===m)??{house:t,grow:1},O=x(z.house,z.grow).filter(U=>U.out&&U.out[1]>0),G=O.filter(U=>!U.window&&!U.door&&U.long>.95&&!z.house.rooms.some(F=>F.kind==="outdoor"&&F.floor.some(k=>U.x>k.x*z.grow-.3&&U.x<(k.x+k.w)*z.grow+.3))).sort((U,F)=>F.long-U.long)[0],H=O.find(U=>U.door)??G;if(this.door=H?.x??this.x,H&&!H.door&&m<0){const U=-this.drop;v.box(H.x,U,H.z+.17,Math.min(1.3,H.long-.1),1.95,.08,"#4d5a66"),v.box(H.x,U,H.z+.2,.06,1.95,.08,ts),v.box(H.x,U+2.05,H.z+.7,2.2,.12,1.3,nl)}if(e){R(M,t,1,this.top);for(const F of x(t,1))F.out&&b(M,F,this.top-.05,.75,a,.24,F.long+.24);const U=[...h(t)].sort((F,k)=>k.w*k.d-F.w*F.d)[0];if(U){const F=U.x+U.w/2,k=U.z+U.d/2;M.box(F,this.top-.05,k,Math.min(3.6,U.w*.8),2,Math.min(2.6,U.d*.8),a,"#cfc6b8"),M.box(F,this.top+1.95,k,1.5,.9,1.5,"#8fa9b8")}this.spots.solar.set(this.x,this.top+.8,this.z)}else this.roofs([{house:t,at:0,grow:1},...f],h,v,M,s);const et=(U,F,k=!1)=>{const $=new pt(U.geometry(),F);return $.castShadow=$.receiveShadow=k,$};if(this.own.add(et(w,this.wall,!0)),this.group.add(this.own,et(v,this.low,!0),et(p,this.dark),et(_,this.lit),this.over),this.over.add(et(M,this.high,!0),et(g,this.dark),et(y,this.lit)),this.spots.house.set(this.x,1.3-this.drop/this.tall,this.z+this.d/2),this.spots.battery.set(this.x+this.w/2,.9-this.drop/this.tall,this.z),e){const U=new re,F=(V,ot,K)=>{if(!(K<1))for(const yt of r){yt.updateMatrix();const dt=new Zn(yt.geometry,yt.material,K);for(let Pt=0;Pt<K;Pt+=1)dt.setMatrixAt(Pt,U.makeTranslation(0,(ot+Pt)*Hn,0).multiply(yt.matrix));dt.frustumCulled=!1,V.add(dt)}},k=Math.min(e.mine,12),$=Math.min(e.floors-e.mine,24-k);F(this.group,-k,k),F(this.things,1,$),this.over.add(this.things);const at=V=>{const ot=new zi;for(const K of x(t,1))K.out&&b(ot,K,V,.14,"#ffffff",.1,K.long+Vn+.36,.27);return et(ot,this.mark)};this.group.add(at(-.19)),this.over.add(at(Hn-.19))}this.group.scale.y=this.tall,this.drop*=this.tall,this.top*=this.tall;for(const U of Object.values(this.spots))U.y*=this.tall}roofs(t,e,i,s,r){let o=null;for(const{at:y,grow:w,house:x}of t){const b=t.find(I=>I.at===y+1),A=y*Hn+xi,R=y<0?i:s,P=b?b.house.rooms.flatMap(I=>I.floor).map(I=>({x:I.x*b.grow,z:I.z*b.grow,w:I.w*b.grow,d:I.d*b.grow})):[];for(const I of s_(e(x,w),P)){const z=I.w+.9,L=I.d+.9,O=Math.min(2.2,Math.min(z,L)*.21),G=I.x+I.w/2,H=I.z+I.d/2;R.roof(G,A,H,z,L,O,x.paint?.roof??i_,!1,"#fff7ea"),R.flat(G,A-.1,H,z,L,"#efe6d8"),y>=0&&(!o||I.w*I.d>o.w*o.d||A>o.y+1)&&(o={x:G,z:H,w:z,d:L,y:A,h:O})}}if(!o){this.spots.solar.set(this.x,this.top,this.z);return}const{d:a,h:l,w:c,x:h,y:f,z:d}=o,u=c>=a,m=Math.max(c,a),S=Math.min(c,a)/2,v=Math.atan2(l,S),p=new Ut,_=new Ut;p.position.set(h,0,d),p.rotation.y=u?0:-Math.PI/2,_.position.set(0,f+l*.47+.07,S*.53),_.rotation.x=v,p.add(_),this.spots.solar.set(h-(u?0:S*.53),f+l*.5+.4,d+(u?S*.53:0));const M=Math.min(8,Math.floor(m-S*1.3)),g=Math.hypot(S,l)>3.4?2:1;if(!(!r||M<1)){for(let y=0;y<M;y+=1)for(let w=0;w<g;w+=1){const x=new pt(new Ne(.96,.05,1.36),this.panels);x.position.set(y-(M-1)/2,0,(w-(g-1)/2)*1.42),_.add(x)}this.over.add(p)}}update(t,e,i){const s=ne(1.14,1.55,t),r=ne(1.3,1.9,t),{over:o}=this;this.own.visible=s>.001,this.own.scale.y=de(.34,1,s),o.visible=r>.001,o.position.y=(1-r)*6,this.things.visible=r>.75;for(const a of[this.high,this.panels])a.opacity=r,a.transparent=r<.995,a.depthWrite=r>.4;this.mark.opacity=ne(1.5,1.95,t),this.mark.visible=this.mark.opacity>.01,this.dark.color.setRGB(de(.42,.06,e),de(.55,.08,e),de(.65,.14,e)),this.lit.color.setRGB(de(.5,1,e),de(.72,1,e),de(1.3,1,e));for(const{mesh:a,room:l}of this.panes)i.has(l)?a.material.color.setRGB(de(.75,1,e),de(.72,.8,e),de(.62,.46,e)):a.material.color.copy(this.dark.color),a.parent===o&&(a.material.opacity=r);for(const a of[this.high,this.low,this.wall])a.emissive.set("#5a4a36").multiplyScalar(de(1.05,.06,e));return`${s.toFixed(1)},${r.toFixed(1)}`}dispose(){const t=new Set;this.group.traverse(e=>{e instanceof Zn&&(t.add(e.geometry),e.dispose())}),this.group.traverse(e=>{e instanceof pt&&!(e instanceof Zn)&&!t.has(e.geometry)&&e.geometry.dispose()});for(const{mesh:e}of this.panes)e.material.dispose();for(const e of[this.wall,this.low,this.high,this.panels,this.dark,this.lit,this.mark])e.dispose()}}const a_=40075016686e-3,oa=(n,t)=>[(t+180)/360,(1-Math.asinh(Math.tan(n*Math.PI/180))/Math.PI)/2],Ch=(n,t)=>({lat:Math.atan(Math.sinh(Math.PI*(1-2*t)))*180/Math.PI,lon:n*360-180}),r0=n=>a_*Math.cos(n*Math.PI/180),Ph=(n,t)=>(n%t+t)%t;function l_(n){const t=new TextDecoder,e=new DataView(n.buffer,n.byteOffset,n.byteLength),i=c=>{let h=0,f=1,d;do d=n[c.p++],h+=(d&127)*f,f*=128;while(d>127);return h},s=(c,h)=>{for(;c.p<c.e;){const f=i(c),d=f>>3,u=f&7,m={p:0,e:0};if(u===0)h(d,i(c),m);else if(u===2){const S=i(c);h(d,0,{p:c.p,e:c.p+S}),c.p+=S}else u===5?(h(d,e.getFloat32(c.p,!0),m),c.p+=4):(h(d,e.getFloat64(c.p,!0),m),c.p+=8)}},r=c=>t.decode(n.subarray(c.p,c.e)),o=c=>{const h=[],f={...c};for(;f.p<f.e;)h.push(i(f));return h},a=c=>c%2?-(c+1)/2:c/2,l={};return s({p:0,e:n.length},(c,h,f)=>{if(c!==3)return;let d="",u=4096;const m=[],S=[],v=[];s({...f},(p,_,M)=>{if(p===1)d=r(M);else if(p===3)m.push(r(M));else if(p===5)u=_;else if(p===4){let g="";s({...M},(y,w,x)=>{g=y===1?r(x):y===6?a(w):y===7?!!w:w}),S.push(g)}else if(p===2){const g={tags:[],type:0,geo:[]};s({...M},(y,w,x)=>{y===2?g.tags=o(x):y===3?g.type=w:y===4&&(g.geo=o(x))}),v.push(g)}}),l[d]=v.map(p=>{const _={};for(let b=0;b<p.tags.length;b+=2)_[m[p.tags[b]]]=S[p.tags[b+1]];const M=[];let g=0,y=0,w=0,x=[];for(;w<p.geo.length;){const b=p.geo[w++],A=b&7;if(A!==7)for(let R=b>>3;R>0;R-=1)g+=a(p.geo[w++]),y+=a(p.geo[w++]),A===1&&M.push(x=[]),x.push([g/u,y/u])}return{type:p.type,props:_,rings:M}})}),l}class o0{constructor(t,e){this.maps=t,this.tiles=new Map(e?.tiles)}maps;line=[];going=0;tiles;gone=!1;next(){for(;this.going<12&&this.line.length>0;)this.going+=1,this.line.shift()()}get(t,e=!1){return new Promise((i,s)=>{this.line[e?"unshift":"push"](async()=>{try{if(this.gone)throw new Error("gone");try{i(await this.maps(t))}catch(r){if(this.gone)throw r;await new Promise(o=>{setTimeout(o,700)}),i(await this.maps(t))}}catch(r){s(r)}finally{this.going-=1,this.next()}}),this.next()})}async image(t,e=!1){try{const i=await this.get(t,e);return i&&await createImageBitmap(i)}catch{return null}}tile(t,e,i){const s=`${t}/14/${Ph(e,16384)}/${i}`;return this.tiles.has(s)||this.tiles.set(s,this.get(s,!0).then(async r=>r?l_(new Uint8Array(await r.arrayBuffer())):{}).catch(r=>{throw this.tiles.delete(s),r})),this.tiles.get(s)}async around(t,e,i,s,r){const[o,a]=oa(t,e),l=16384,c=r0(t),h=i/c,f=Object.fromEntries(r.map(u=>[u,[]])),d=[];for(let u=Math.floor((o-h)*l);u<=Math.floor((o+h)*l);u+=1)for(let m=Math.floor((a-h)*l);m<=Math.floor((a+h)*l);m+=1)d.push(this.tile(s,u,m).then(S=>{const v=[];for(const p of r)for(const _ of S[p]??[]){let M=!1;const g=_.rings.map(y=>{let w=1e9,x=1e9,b=-1e9,A=-1e9;const R=y.map(([P,I])=>{const z=((u+P)/l-o)*c,L=((m+I)/l-a)*c;return w=Math.min(w,z),b=Math.max(b,z),x=Math.min(x,L),A=Math.max(A,L),[z,L]});return w<i&&b>-i&&x<i&&A>-i&&(M=!0),R});M&&v.push([p,{type:_.type,props:_.props,rings:g}])}return v}));for(const u of await Promise.all(d))for(const[m,S]of u)f[m].push(S);return f}async mosaic(t,e,i,s,r="photo"){const[o,a]=oa(t,e),l=2**i,c=o*l-s/2,h=a*l-s/2,f=document.createElement("canvas");f.width=f.height=s*256;const d=f.getContext("2d",{willReadFrequently:!0}),u=[];for(let S=Math.floor(c);S<=Math.floor(c+s);S+=1)for(let v=Math.floor(h);v<=Math.floor(h+s);v+=1)v>=0&&v<l&&u.push(this.image(`${r}/${i}/${Ph(S,l)}/${v}`,i===14).then(p=>(p&&(d.drawImage(p,Math.round((S-c)*256),Math.round((v-h)*256),256,256),p.close()),!!p)));const m=await Promise.all(u);return{canvas:f,size:s/l*r0(t),ok:m.some(Boolean)}}}function c_(n,t,e){const i=Math.PI/180,s=n/864e5-10957.5,r=(357.529+.98560028*s)*i,o=(280.459+.98564736*s+1.915*Math.sin(r)+.02*Math.sin(2*r))*i,a=23.439*i,l=Math.asin(Math.sin(a)*Math.sin(o)),c=((Math.atan2(Math.cos(a)*Math.sin(o),Math.cos(o))/i-(280.46062+360.98564737*s))%360+540)%360-180,h=(e-c)*i,f=t*i;return{lat:l/i,lon:c,up:Math.sin(f)*Math.sin(l)+Math.cos(f)*Math.cos(l)*Math.cos(h),east:-Math.cos(l)*Math.sin(h),south:Math.sin(f)*Math.cos(l)*Math.cos(h)-Math.cos(f)*Math.sin(l)}}const Dh={motorway:15,trunk:13,primary:12,secondary:10.5,tertiary:9,minor:7,busway:6,service:4,track:3,path:1.8},lr=(n,t)=>n[Math.floor(t*n.length)%n.length],h_=n=>{let t=0;for(let e=0;e<n.length;e+=1){const i=n[e],s=n[(e+1)%n.length];t+=i[0]*s[1]-s[0]*i[1]}return t/2},il=n=>{let t=0,e=0;for(const i of n)t+=i[0],e+=i[1];return[t/n.length,e/n.length]},cr=(n,t,e)=>{let i=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){const[o,a]=e[s],[l,c]=e[r];a>t!=c>t&&n<(l-o)*(t-a)/(c-a)+o&&(i=!i)}return i};function Lh(n){let t={a:1e12,x:0,y:0,w:1,d:1,c:1,s:0};for(let e=0;e<n.length;e+=1){const i=n[e],s=n[(e+1)%n.length],r=Math.hypot(s[0]-i[0],s[1]-i[1]);if(r<1)continue;const o=(s[0]-i[0])/r,a=(s[1]-i[1])/r;let l=1e9,c=-1e9,h=1e9,f=-1e9;for(const[u,m]of n){const S=u*o+m*a,v=-u*a+m*o;l=Math.min(l,S),c=Math.max(c,S),h=Math.min(h,v),f=Math.max(f,v)}const d=(c-l)*(f-h);if(d<t.a){const u=(l+c)/2,m=(h+f)/2;t={a:d,x:u*o-m*a,y:u*a+m*o,w:c-l,d:f-h,c:o,s:a}}}return t}const d_=(n,t,e)=>{let i={far:1e9,x:0,y:0};for(let s=1;s<e.length;s+=1){const[r,o]=e[s-1],[a,l]=e[s],c=a-r,h=l-o,f=Fe(((n-r)*c+(t-o)*h)/(c*c+h*h||1)),d=r+c*f,u=o+h*f,m=Math.hypot(d-n,u-t);m<i.far&&(i={far:m,x:d,y:u})}return i};class sl extends H0{x=0;z=0;cos=1;sin=0;at(t,e,i=1,s=0){return this.x=t,this.z=e,this.cos=i,this.sin=s,this}tri(t,e,i,s,r=-99){const o=([a,l,c])=>[this.x+a*this.cos-c*this.sin,l,this.z+a*this.sin+c*this.cos];super.tri(o(t),o(e),o(i),s,r)}}function a0(n){const t=n.getContext("2d",{willReadFrequently:!0}),e=Uint8ClampedArray.from({length:256},(r,o)=>255*Math.min(1,1.34*(o/255)**.88)),i=t.getImageData(0,0,n.width,n.height),s=i.data;for(let r=0;r<s.length;r+=4){const o=e[s[r]],a=e[s[r+1]],l=e[s[r+2]],c=(o*.3+a*.55+l*.15)*.3;s[r]=o*.7+c,s[r+1]=a*.7+c,s[r+2]=l*.7+c}return t.putImageData(i,0,0),i}const f_="attribute vec2 spot;varying vec2 u,g;varying float far;void main(){u=uv;g=spot;vec4 w=modelViewMatrix*vec4(position,1.);far=-w.z;gl_Position=projectionMatrix*w;}",u_=`uniform sampler2D map,city,land;uniform vec2 wide;uniform float own,up,show,night,fine,near0,near1;uniform vec3 light,haze;varying vec2 u,g;varying float far;
float hs(vec2 p){return fract(sin(dot(p,vec2(12.7,78.2)))*4375.5);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1.,0.)),f.x),mix(hs(i+vec2(0.,1.)),hs(i+1.),f.x),f.y);}
void main(){vec4 c=texture2D(map,u);vec2 e=min(u,1.-u);float a=smoothstep(0.,.13,min(e.x,e.y))*c.a;
vec3 k=c.rgb;if(fine>0.)k*=.88+.13*vn(g*.35)+.11*vn(g*2.1);
vec2 q=g/wide.x+.5,r=g/wide.y+.5;vec2 qe=min(q,1.-q);vec3 l=mix(texture2D(land,r).rgb,texture2D(city,q).rgb,smoothstep(0.,.15,min(qe.x,qe.y)));float shine=max(0.,dot(l,vec3(.45,.4,.15))-.035);
float bright=dot(c.rgb,vec3(.3,.5,.2));vec3 o=k*light+vec3(1.,.68,.34)*shine*night*(fine>0.?.01:mix(.035+min(.7,2.4*max(0.,bright-dot(texture2D(map,u,4.).rgb,vec3(.3,.5,.2)))),.04+1.15*pow(smoothstep(.03,.34,bright),1.5),up));
o=mix(o,haze,smoothstep(near0,near1,far));gl_FragColor=vec4(o,a*show*own);
#include <colorspace_fragment>
}`;class p_{hx=0;hz=0;pole=new N;scene=new Jn;things=new Ut;front=[0,1];unit=.95;beyond=()=>{};post;near={value:1};wash="rgba(158,155,140,.62)";c=[0,0];look;made=[];movers=[];shade=new Sp({opacity:.34,color:"#101428"});constructor(){const t=new ln;this.look={city:{value:t},land:{value:t},wide:{value:new Tt(1,1)},show:{value:1},up:{value:0},night:{value:0},near0:{value:1},near1:{value:2},light:{value:new bt},haze:{value:new bt}}}spot(t,e){const i=t-this.c[0],s=e-this.c[1],[r,o]=this.front;return[this.hx+this.unit*(i*o-s*r),this.hz+this.unit*(i*r+s*o)]}get north(){return Math.atan2(-this.front[0],this.front[1])}sheet(t,e,i,s,r){const o=new Pn(t);o.colorSpace=Xe,o.anisotropy=r,o.generateMipmaps=!0,o.minFilter=Un;const a=e/2,l=new Pe,c=[],h=[];for(const[u,m]of[[-a,a],[a,a],[a,-a],[-a,-a]]){const[S,v]=this.spot(u,m);c.push(S,-.06,v),h.push(u,m)}l.setAttribute("position",new Kt(c,3)),l.setAttribute("spot",new Kt(h,2)),l.setAttribute("uv",new Kt([0,0,1,0,1,1,0,1],2)),l.setIndex([0,1,2,0,2,3]);const f=new ke({uniforms:{...this.look,map:{value:o},fine:{value:s?1:0},own:s?this.near:{value:1}},vertexShader:f_,fragmentShader:u_,transparent:!0,depthTest:!1,depthWrite:!1}),d=new pt(l,f);d.frustumCulled=!1,d.renderOrder=i,this.scene.add(d),this.made.push(o,l,f)}async load(t,{lat:e,lon:i},s,r,o,a,l,c){const h=l?340:480,[f,d,u]=await Promise.all([t.around(e,i,900,"streets",["transportation","water","waterway","landcover","landuse","park"]),t.around(e,i,h,"houses",["building"]).catch(()=>({building:[]})),t.mosaic(e,i,14,l?4:5)]);if(!u.ok)throw new Error("no pictures");if(t.gone)return;const m=a0(u.canvas),S=(st,Y)=>{const Rt=m.width,vt=Fe(Math.floor((st/u.size+.5)*Rt),0,Rt-1),ht=Fe(Math.floor((Y/u.size+.5)*Rt),0,Rt-1),D=(ht*Rt+vt)*4;return[m.data[D],m.data[D+1],m.data[D+2]]},v=new Map;let p=0;for(const st of d.building)st.props.is_underground||st.rings.forEach((Y,Rt)=>{const vt=h_(Y);if(vt<9)return;const ht=`${st.props.id??p++}-${Rt}`,D=v.get(ht);(!D||D.size<vt)&&v.set(ht,{ring:Y,size:vt,props:st.props})});const _=f.transportation.filter(st=>st.type===2&&Dh[String(st.props.class)]&&st.props.brunnel!=="tunnel").map(st=>({kind:String(st.props.class),wide:Dh[String(st.props.class)],lines:st.rings}));let M=null,g=22;for(const[st,Y]of v){const[Rt,vt]=il(Y.ring),ht=cr(0,0,Y.ring)?0:Math.hypot(Rt,vt);ht<g&&Y.size<(a?7e3:1500)&&(g=ht,M=st)}const y=M?Lh(v.get(M).ring):null;this.c=y?[y.x,y.y]:[0,0],M&&v.delete(M);let w={far:1e9,x:0,y:1,wide:7};for(const st of _)if(!["path","service","track"].includes(st.kind))for(const Y of st.lines){const Rt=d_(this.c[0],this.c[1],Y);Rt.far<w.far&&(w={...Rt,wide:st.wide})}if(w.far<400&&w.far>.5?this.front=[(w.x-this.c[0])/w.far,(w.y-this.c[1])/w.far]:(this.front=[0,1],w.far=18),y){const st=this.front[0]*y.c+this.front[1]*y.s,Y=-this.front[0]*y.s+this.front[1]*y.c;this.unit=Fe(Math.max(r.w,r.d)/Math.max(y.w,y.d),.85,1.2),this.front=Math.abs(st)>Math.abs(Y)?[y.c*Math.sign(st),y.s*Math.sign(st)]:[-y.s*Math.sign(Y),y.c*Math.sign(Y)]}this.hx=r.x,this.hz=r.z,this.scene.position.y=this.things.position.y=-r.drop;const x=Math.min(o.x,r.x-r.w/2)-1,b=Math.max(o.x+o.w,r.x+r.w/2)+1,A=Math.min(o.z,r.z-r.d/2)-1,R=Math.max(o.z+o.d,r.z+r.d/2)+(a?3.4:1.2),P=[[x,A],[b,A],[b,R],[x,R]],I=st=>{const Y=st.map(([Rt,vt])=>this.spot(Rt,vt));return Y.some(([Rt,vt])=>cr(Rt,vt,P))||P.some(([Rt,vt])=>cr(Rt,vt,Y))||cr(this.hx,this.hz,Y)};for(const[st,Y]of v){const[Rt,vt]=il(Y.ring);(Math.hypot(Rt-this.c[0],vt-this.c[1])<110||cr(this.c[0],this.c[1],Y.ring))&&I(Y.ring)&&v.delete(st)}const z=(st,Y,Rt)=>{const vt=document.createElement("canvas");vt.width=vt.height=st;const ht=vt.getContext("2d"),D=st/Y;ht.imageSmoothingQuality="high";const T=u.canvas.width/u.size;ht.drawImage(u.canvas,u.canvas.width/2-Y/2*T,u.canvas.width/2-Y/2*T,Y*T,Y*T,0,0,st,st),ht.setTransform(D,0,0,D,st/2,st/2),ht.lineJoin=ht.lineCap="round";const q=(Z,mt)=>{ht.beginPath();for(const Mt of Z)Mt.forEach(([tt,nt],_t)=>_t?ht.lineTo(tt,nt):ht.moveTo(tt,nt)),mt&&ht.closePath()};Rt&&(ht.fillStyle=this.wash,ht.fillRect(-Y,-Y,Y*2,Y*2));for(const Z of[...f.landcover,...f.landuse,...f.park]){const mt=Z.props.class,Mt=mt==="grass"||mt==="park"||Z.props.class==="nature_reserve"?"rgba(126,150,92,.5)":mt==="wood"?"rgba(88,116,70,.5)":mt==="pitch"?"rgba(112,154,84,.8)":mt==="sand"?"rgba(222,205,160,.8)":mt==="playground"?"rgba(205,170,120,.6)":null;!Mt||Z.type!==3||(q(Z.rings,!0),ht.fillStyle=Mt,ht.fill("evenodd"))}for(const Z of f.water)q(Z.rings,!0),ht.fillStyle=Z.props.class==="swimming_pool"?"#6fbdd0":"rgba(74,112,124,.92)",ht.fill("evenodd");for(const Z of f.waterway)q(Z.rings,!1),ht.strokeStyle="rgba(74,112,124,.9)",ht.lineWidth=Z.props.class==="river"?12:3,ht.stroke();if(Rt)for(const Z of v.values())q([Z.ring],!0),ht.strokeStyle="rgba(196,186,168,.5)",ht.lineWidth=5,ht.stroke(),ht.strokeStyle="rgba(40,38,40,.22)",ht.lineWidth=1.6,ht.stroke();const gt=[..._].sort((Z,mt)=>Z.wide-mt.wide);for(const Z of gt)Z.wide>5&&(q(Z.lines,!1),ht.strokeStyle="#bdb6aa",ht.lineWidth=Z.wide+4,ht.stroke());for(const Z of gt)q(Z.lines,!1),ht.strokeStyle=Z.wide<3?"rgba(200,190,170,.75)":Z.wide<5?"#85827f":"#66656a",ht.lineWidth=Z.wide,ht.stroke();if(Rt)for(const Z of gt)Z.wide>6&&(q(Z.lines,!1),ht.lineCap="butt",ht.strokeStyle=Z.wide>8.5?"rgba(240,214,130,.85)":"rgba(235,232,222,.5)",ht.lineWidth=.16,ht.setLineDash(Z.wide>8.5?[]:[2.5,4]),ht.stroke(),ht.setLineDash([]),ht.lineCap="round");return vt};this.sheet(u.canvas,u.size,10,!1,c),this.sheet(z(l?1024:2048,1700,!1),1700,11,!0,c),this.sheet(z(l?1536:3072,420,!0),420,12,!0,c);const L=new sl,O=new sl,G=Hr(23),H=["#efe6d8","#e6d8c4","#f4efe6","#d9cbb8","#e9ddd0","#cfd3cf","#dcc7ab","#f1ece2","#c9b7a0"],et=new bt,U=new bt,F={h:0,s:0,l:0},k=(st,Y,Rt)=>{const[vt,ht,D]=S(st,Y);et.setRGB(vt/255,ht/255,D/255,Xe);const T=vt>ht*1.1;return U.set(lr(T?["#b7694a","#a85f45","#c27a58","#9c5a44"]:Rt?["#c9c8c4","#b5b6b6","#d8d4cc"]:["#a39d95","#8d8a86","#b08069","#9b8f84","#bcb5aa"],G())),et.lerp(U,.55),et.getHSL(F),et.setHSL(F.h,F.s*1.05,Fe(F.l,.12,.72)),`#${et.getHexString()}`},$=(st,Y,Rt,vt,ht)=>{const D=Math.hypot(Y[0]-st[0],Y[1]-st[1]);if(D<3.4)return;const T=(Y[0]-st[0])/D,q=(Y[1]-st[1])/D;let gt=-q,Z=T;(st[0]-Rt[0])*gt+(st[1]-Rt[1])*Z<0&&(gt=-gt,Z=-Z);const mt=Math.min(9,Math.floor(D/3.3));O.at(0,0);for(let Mt=0;Mt<Math.min(vt,16);Mt+=1)for(let tt=0;tt<mt;tt+=1){if(G()<.2)continue;const nt=(tt+.5)/mt*D,_t=.6,B=Mt*ht+.95,lt=st[0]+T*nt+gt*.05,it=st[1]+q*nt+Z*.05,Et=(wt,Dt)=>[lt+T*_t*wt,B+Dt,it+q*_t*wt];O.quad(Et(-1,0),Et(1,0),Et(1,1.05),Et(-1,1.05),G()<.42?lr(["#ffd896","#ffc673","#ffe6b8","#fff0d2"],G()):"#48525f")}},at=this.unit;for(const st of v.values()){const Y=Lh(st.ring),Rt=Math.hypot(Y.x-this.c[0],Y.y-this.c[1]),vt=Number(st.props.num_floors)||0,ht=st.size>420,D=vt||(st.props.height?Math.max(1,Math.round(st.props.height/3)):ht?G()<.3?3:2:G()<.27&&st.size>60?2:1),T=(Number(st.props.height)||D*2.85+(D>1?.2:0))*at,q=lr(H,G()),gt=k(Y.x,Y.y,ht),Z=st.ring.map(([tt,nt])=>this.spot(tt,nt)),[mt,Mt]=this.spot(Y.x,Y.y);if(st.size/Y.a>.76&&st.size<420&&D<4){const[tt,nt]=this.spot(Y.x+Y.c,Y.y+Y.s),_t=(tt-mt)/at,B=(nt-Mt)/at,lt=Y.w*at,it=Y.d*at;L.at(mt,Mt,_t,B),L.box(0,-.08,0,lt,T,it,q);const Et=Math.min(lt,it);if(G()<.14?L.box(0,T-.02,0,lt,.5,it,q,gt):L.roof(0,T,0,lt+.7,it+.7,Fe(Et*.2,.5,2.1),gt,G()<.42,q),G()<.3&&L.box((G()-.5)*lt*.5,T+.1,(G()-.5)*it*.3,1.1,1.3,1.1,"#5b86a6"),Rt<210){const wt=(qt,se)=>[mt+qt*lt*_t/2-se*it*B/2,Mt+qt*lt*B/2+se*it*_t/2],Dt=[wt(-1,-1),wt(1,-1),wt(1,1),wt(-1,1)];Dt.forEach((qt,se)=>$(qt,Dt[(se+1)%4],[mt,Mt],D,2.85*at))}}else{L.at(0,0),Z.forEach((tt,nt)=>{const _t=Z[(nt+1)%Z.length];L.quad([tt[0],-.08,tt[1]],[_t[0],-.08,_t[1]],[_t[0],T,_t[1]],[tt[0],T,tt[1]],q,-.05)});for(const tt of ri.triangulateShape(Z.map(([nt,_t])=>new Tt(nt,_t)),[])){const[nt,_t,B]=tt.map(lt=>[Z[lt][0],T,Z[lt][1]]);L.tri(nt,B,_t,gt)}ht&&(L.at(mt,Mt),L.box(0,T,0,3.2,1.4,2.4,"#c9c6c0")),Rt<260&&Z.forEach((tt,nt)=>$(tt,Z[(nt+1)%Z.length],[mt,Mt],D,T/D))}}L.at(0,0);const V=r.z+r.d/2,ot=Fe((w.far-w.wide/2+.3)*at+this.hz,R+.5,this.hz+46);L.flat(r.door,-.04,(V+ot)/2,a?1.8:1.3,ot-V,"#d3cbbd");const K=Math.min(ot-1,R+5);this.pole.set(x-1,6.1-r.drop,K);const yt=new sl;a||(yt.box(x-1,-.08,K,.24,6.6,.24,"#8b8780"),yt.box(x-1,5.9,K,.16,.14,2.2,"#77736c"));const dt=new Ei({vertexColors:!0,side:Ve}),Pt=new pt(L.geometry(),dt);Pt.castShadow=Pt.receiveShadow=!0;const te=new pt(O.geometry(),s.glow),Bt=new pt(new je(900,900).rotateX(-Math.PI/2).translate(this.hx,-.055,this.hz),this.shade);Bt.receiveShadow=!0,this.post=a?void 0:new pt(yt.geometry(),dt),this.post&&(this.post.castShadow=!0,this.things.add(this.post)),this.things.add(Pt,te,Bt),this.made.push(Pt.geometry,te.geometry,dt,Bt.geometry);const Yt=1024,ie=800,ft=document.createElement("canvas");ft.width=ft.height=Yt;const St=ft.getContext("2d",{willReadFrequently:!0});St.setTransform(Yt/ie,0,0,Yt/ie,Yt/2,Yt/2),St.strokeStyle=St.fillStyle="#fff",St.lineCap="round";const At=(st,Y)=>{St.beginPath(),st.forEach(([Rt,vt],ht)=>ht?St.lineTo(Rt,vt):St.moveTo(Rt,vt)),Y&&(St.closePath(),St.fill()),St.stroke()};St.lineWidth=2.6;for(const st of v.values())At(st.ring,!0);for(const st of f.water)st.rings.forEach(Y=>At(Y,!0));for(const st of f.landuse)st.props.class==="pitch"&&st.rings.forEach(Y=>At(Y,!0));for(const st of _)St.lineWidth=st.wide+1.6,st.lines.forEach(Y=>At(Y,!1));const zt=St.getImageData(0,0,Yt,Yt).data,Lt=(st,Y)=>{const Rt=Math.floor((st/ie+.5)*Yt),vt=Math.floor((Y/ie+.5)*Yt);return Rt>=0&&vt>=0&&Rt<Yt&&vt<Yt&&zt[(vt*Yt+Rt)*4+3]<20},Qt=[],Gt=(st,Y,Rt)=>st>x-Rt&&st<b+Rt&&Y>A-Rt&&Y<R+Rt,le=l?700:1700,ce=(st,Y)=>Y>V-3&&Y<Math.max(ot+4,R+20)&&st>x-9&&st<b+9;for(let st=0;st<26e3&&Qt.length<le;st+=1){const Y=Math.sqrt(G())*(st%3?390:150),Rt=G()*6.283,vt=this.c[0]+Math.cos(Rt)*Y,ht=this.c[1]+Math.sin(Rt)*Y;if(!Lt(vt,ht))continue;const[D,T,q]=S(vt,ht),gt=Fe((T/Math.max(1,D)-.93)*5)*Fe((T/Math.max(1,q)-.98)*6)*ne(165,95,T);if(G()>.03+gt*.9)continue;const[Z,mt]=this.spot(vt,ht);Gt(Z,mt,2.2)||ce(Z,mt)||Qt.push([Z,mt,(.75+G()*.85+gt*.5)*at])}const fe=[];for(const st of _)if(st.wide>6)for(const Y of st.lines){let Rt=G()*20,vt=1;for(let ht=1;ht<Y.length;ht+=1){const[D,T]=Y[ht-1],[q,gt]=Y[ht],Z=Math.hypot(q-D,gt-T);for(;Rt<Z;Rt+=17){const mt=Rt/Z,Mt=-(gt-T)/Z,tt=(q-D)/Z;vt=-vt;const nt=st.wide/2+1.1,_t=D+(q-D)*mt+Mt*nt*vt,B=T+(gt-T)*mt+tt*nt*vt,lt=Math.hypot(_t-this.c[0],B-this.c[1]);if(lt>330)continue;const[it,Et]=this.spot(_t,B);Gt(it,Et,3)||(vt>0&&fe.length<(l?90:220)&&lt<260?fe.push([it,Et]):G()<.3&&!ce(it,Et)&&Qt.push([it,Et,(.55+G()*.35)*at]))}Rt-=Z}}fe.sort((st,Y)=>Math.hypot(st[0]-this.hx,st[1]-this.hz)-Math.hypot(Y[0]-this.hx,Y[1]-this.hz)),Qt.length&&s.addTrees(Qt,G,this.things),s.addLamps(fe,this.things);const W=_.filter(st=>st.wide>6).flatMap(st=>st.lines).map(st=>{const Y=[0];for(let ht=1;ht<st.length;ht+=1)Y.push(Y[ht-1]+Math.hypot(st[ht][0]-st[ht-1][0],st[ht][1]-st[ht-1][1]));const[Rt,vt]=il(st);return{line:st,len:Y,far:Math.hypot(Rt-this.c[0],vt-this.c[1])}}).filter(st=>st.len.at(-1)>70&&st.far<420).sort((st,Y)=>st.far-Y.far).slice(0,26);for(let st=0;st<Math.min(l?8:18,W.length);st+=1){const Y=W[st],Rt=st%2===1,vt=Rt?[...Y.line].reverse():Y.line,ht=Y.len.at(-1),D=Rt?[...Y.len].reverse().map(q=>ht-q):Y.len,T=s.car(G);T.scale.setScalar(at),this.things.add(T),this.movers.push({mesh:T,line:vt,len:D,at:G()*ht,pace:6+G()*5})}const Le=[[12,1],[10,2],[8,3],[6,4]],oe=l?4:5;this.beyond=()=>{this.beyond=()=>{},Promise.all([...Le.map(async([st,Y])=>{const Rt=await t.mosaic(e,i,st,oe);!Rt.ok||t.gone||(a0(Rt.canvas),this.sheet(Rt.canvas,Rt.size,10-Y,!1,c))}),...[[8,"city","x"],[6,"land","y"]].map(async([st,Y,Rt])=>{const vt=await t.mosaic(e,i,st,4,"lights");if(!vt.ok||t.gone)return;const ht=new Pn(vt.canvas);ht.flipY=!1,ht.colorSpace=Xe,this.look[Y].value=ht,this.look.wide.value[Rt]=vt.size,this.made.push(ht)})]).catch(()=>{})}}update(t){const{look:e}=this;this.near.value=1-ne(2600,6500,t.metres),e.night.value=t.night,e.up.value=ne(6e4,5e5,t.metres),e.show.value=t.show,e.haze.value.copy(t.fog.color),e.near0.value=t.fog.near,e.near1.value=t.fog.far;const i=e.light.value;i.copy(t.sun).lerp(new bt("#ffffff"),.55).multiplyScalar(de(1.02,.8,t.grey)).lerp(new bt("#3a4475"),t.night);const s=.05+1.25*t.day;i.lerp(new bt(s,s,s),t.high),this.shade.opacity=de(.36,.2,t.night)*de(1,.4,t.grey);for(const r of this.movers){const o=r.len.at(-1);r.at=(r.at+r.pace*t.dt)%o;let a=1;for(;a<r.len.length-1&&r.len[a]<r.at;)a+=1;const[l,c]=r.line[a-1],[h,f]=r.line[a],d=r.len[a]-r.len[a-1]||1,u=(r.at-r.len[a-1])/d,m=(h-l)/d,S=(f-c)/d,[v,p]=this.spot(l+(h-l)*u-S*1.7,c+(f-c)*u+m*1.7),[_,M]=this.spot(l+(h-l)*u-S*1.7+m,c+(f-c)*u+m*1.7+S);r.mesh.position.set(v,-.05,p),r.mesh.rotation.y=-Math.atan2(M-p,_-v),r.mesh.scale.setScalar(this.unit*Math.max(.01,ne(0,6,Math.min(r.at,o-r.at))))}}dispose(){for(const t of this.made)t.dispose();this.shade.dispose(),this.things.traverse(t=>{const e=t;e.geometry?.dispose(),t instanceof Zn&&t.dispose();const i=e.material;i?.map?.dispose(),i?.dispose()})}}const ns=Math.PI/180,Po=(n,t,e=1)=>new N(e*Math.cos(n*ns)*Math.sin(t*ns),e*Math.sin(n*ns),e*Math.cos(n*ns)*Math.cos(t*ns));function m_(n){const t=Hr(77),e=new Uint8Array(n*n*4),i=[4,8,16,32,64].map(r=>({cells:r,grid:[0,1].map(()=>Float32Array.from({length:r*r},t))}));for(let r=0;r<n;r+=1)for(let o=0;o<n;o+=1)for(let a=0;a<2;a+=1){let l=0,c=.5,h=0;for(const{cells:f,grid:d}of i){const u=d[a],m=o/n*f,S=r/n*f,v=Math.floor(m),p=Math.floor(S),_=m-v,M=S-p,g=_*_*(3-2*_),y=M*M*(3-2*M),w=(v+1)%f,x=(p+1)%f;l+=c*de(de(u[p*f+v],u[p*f+w],g),de(u[x*f+v],u[x*f+w],g),y),h+=c,c*=.55}e[(r*n+o)*4+a]=Fe((l/h-.2)/.6)*255}for(let r=3;r<e.length;r+=4)e[r]=255;const s=new Wi(e,n,n);return s.wrapS=s.wrapT=oi,s.magFilter=mn,s.minFilter=Un,s.generateMipmaps=!0,s.needsUpdate=!0,s}const g_="vec2 tri(sampler2D n,vec3 p,float s){vec3 w=pow(abs(p),vec3(4.));w/=w.x+w.y+w.z;return texture2D(n,p.zy*s).rg*w.x+texture2D(n,p.xz*s+.37).rg*w.y+texture2D(n,p.xy*s+.71).rg*w.z;}";class v_{constructor(t){this.home=t;const e=new Wi(new Uint8Array([18,38,66,255]),1,1);e.needsUpdate=!0,e.colorSpace=Xe;const i=new Wi(new Uint8Array([0,0,0,255]),1,1);i.needsUpdate=!0,this.uniforms={noise:{value:this.noise},sun:{value:new N(1,0,0)},time:{value:0},real:{value:e},lamps:{value:i},thin:{value:1}};const s="varying vec3 p,v;varying vec2 u;void main(){p=normalize(position);u=uv;vec4 w=modelViewMatrix*vec4(position,1.);v=normalize(-(transpose(mat3(modelViewMatrix))*w.xyz));gl_Position=projectionMatrix*w;}",r=new ke({uniforms:this.uniforms,vertexShader:s,fragmentShader:`uniform sampler2D noise,real,lamps;uniform vec3 sun;uniform float time,thin;varying vec3 p,v;varying vec2 u;${g_}
      void main(){vec3 n=normalize(p);vec3 c=texture2D(real,u).rgb;float land=smoothstep(-.012,.012,max(c.r,c.g*.92)-c.b*.9);
      float glow=max(0.,dot(texture2D(lamps,u).rgb,vec3(.45,.4,.15))-.035)*1.5;float d=dot(n,sun);float day=smoothstep(-.12,.28,d);vec3 h=normalize(sun+v);float shine=pow(max(dot(n,h),0.),60.)*(1.-land)*.55;
      vec3 q=n+vec3(time*.0011,0.,time*.0007);vec2 c1=tri(noise,q,.85),c2=tri(noise,q+vec3(c1*.22,.1),2.3);float cl=smoothstep(.5,.86,c1.x*.62+c2.x*.42+.06*c2.y);cl*=.88*thin;
      vec3 q2=q-sun*.014;vec2 s1=tri(noise,q2,.85);float sh=smoothstep(.5,.86,s1.x*.62+c2.x*.42);
      vec3 lit=c*(.05+1.25*day)*(1.-.35*sh*day)+shine*day;lit=mix(lit,vec3(1.)*(.05+1.02*day),cl*(.05+.95*day));
      float dusk=smoothstep(.3,.02,abs(d-.02));lit+=vec3(.32,.12,.02)*dusk*.35*day;float dark=1.-smoothstep(-.16,.06,d);lit+=vec3(1.,.72,.36)*glow*1.5*dark*(1.-cl*.6);lit+=vec3(.012,.02,.045)*dark;
      float rim=pow(1.-max(dot(n,v),0.),2.6);lit=mix(lit,vec3(.36,.62,1.)*(.12+.95*day),rim*.72);gl_FragColor=vec4(lit,1.);
      #include <colorspace_fragment>
      }`});this.world.add(new pt(new li(1,128,72).rotateY(-Math.PI/2),r)),this.halo=new pt(new li(1.14,96,56),new ke({uniforms:this.uniforms,side:gn,transparent:!0,depthWrite:!1,blending:Tr,vertexShader:s.replace("p=normalize(position)","p=position"),fragmentShader:"uniform vec3 sun;varying vec3 p,v;void main(){vec3 r=normalize(v);float b=length(cross(p,r));float t=clamp((1.14-b)/.14,0.,1.);float day=smoothstep(-.45,.5,dot(normalize(p-r*dot(p,r)),sun));gl_FragColor=vec4(vec3(.3,.58,1.)*pow(t,3.2)*(.1+1.1*day),1.);}"})),this.world.add(this.halo),this.scene.add(this.world);const o=Hr(5),a=[],l=[];for(let u=0;u<1500;u+=1){const m=o()*6.283,S=o()*2-1,v=Math.sqrt(1-S*S);a.push(Math.cos(m)*v*40,S*40,Math.sin(m)*v*40);const p=.15+o()**4*.85;l.push(p,p,p*1.08)}const c=new Pe;c.setAttribute("position",new Kt(a,3)),c.setAttribute("color",new Kt(l,3)),this.stars=new ad(c,new P0({size:1.7,sizeAttenuation:!1,vertexColors:!0})),this.scene.add(this.stars);const h=new ke({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{noise:this.uniforms.noise,time:this.uniforms.time,cover:{value:0},zoom:{value:1},aspect:{value:1.6},tone:{value:new bt("#fff")},under:{value:new bt("#aac")}},vertexShader:"varying vec2 u;void main(){u=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D noise;uniform float time,cover,zoom,aspect;uniform vec3 tone,under;varying vec2 u;mat2 turn(float r){float c=cos(r),k=sin(r);return mat2(c,k,-k,c);}void main(){vec2 p=u*vec2(aspect,1.);float a=0.,s=0.;for(int i=0;i<3;i++){float f=float(i);float z=zoom*(1.+f*.65);vec2 q=turn(.55+f*1.1)*p*z*.11+vec2(.31*f+time*.004*(1.+f),.17*f);q+=(texture2D(noise,turn(.8)*q*1.7+.4).rg-.5)*.16;float n=(texture2D(noise,q).r+texture2D(noise,turn(.79)*q*1.13+.37).g)*.29+texture2D(noise,turn(1.9)*q*2.7+.2).g*.28+texture2D(noise,turn(2.6)*q*6.3).r*.14;float k=smoothstep(1.02-cover*1.12,1.3-cover*1.05,n+.06*f);s=mix(s,.35+.65*smoothstep(.36,.64,n),k);a=a+(1.-a)*k;}gl_FragColor=vec4(mix(under,tone,s),a);
#include <colorspace_fragment>
}`}),f=new pt(new je(2,2),h);f.frustumCulled=!1;const d=new Jn;d.add(f),this.veil={scene:d,camera:new $s,look:h}}home;scene=new Jn;camera=new Qe(31,1,.01,60);turn=0;lean=0;veil;world=new Ut;uniforms;halo;stars;noise=m_(512);spin=0;tip=0;gone=!1;async photo(t,e,i,s){const r=async(a,l)=>{const c=2**(l+1),h=2**l,f=document.createElement("canvas");f.width=c*256,f.height=h*256;const d=f.getContext("2d",{willReadFrequently:!0});let u=0;return await Promise.all(Array.from({length:c*h},async(m,S)=>{const v=S%c,p=Math.floor(S/c),_=await t.image(`${a}/${l}/${v}/${p}`,l===1);_&&(u+=1,d.drawImage(_,v*256,p*256),_.close())})),u>c*h*.9&&!this.gone?f:null},o=(a,l)=>{const c=new Pn(l);c.colorSpace=Xe,c.anisotropy=i,c.wrapS=oi,this.uniforms[a].value.dispose(),this.uniforms[a].value=c};for(const a of e?[1,2,3]:[1,2]){const[l,c]=await Promise.all([r("earth",a),a<3?r("earthlights",a):null]);if(l&&(a0(l),o("real",l)),c&&o("lamps",c),this.gone)return;s()}}get day(){return ne(-.12,.28,Po(this.home.lat,this.home.lon).dot(this.uniforms.sun.value))}sunOver(t,e){this.uniforms.sun.value.copy(Po(t,e))}update(t,e,i,s,r){this.uniforms.time.value+=i;const{lat:o,lon:a}=this.home,l=ne(.62,1,t);this.uniforms.thin.value=ne(.6,.85,t),this.spin+=(this.turn-this.spin)*Math.min(1,i*5),this.tip+=(this.lean-this.tip)*Math.min(1,i*5);const c=Po(Fe(o*de(1,.62,l)+this.tip/ns*l,-80,80),a+(this.spin+s*l)/ns*l-14*l),h=1+r/6371e3,{camera:f}=this;f.near=Math.max(.001,(h-1)*.3),f.aspect=e,f.position.copy(c.multiplyScalar(h)),f.up.set(0,1,0),f.lookAt(0,0,0),f.updateProjectionMatrix(),f.updateMatrixWorld()}pin(){const t=Po(this.home.lat,this.home.lon,1.004),e=t.dot(this.camera.position)>1.05;return t.project(this.camera),{x:t.x,y:t.y,seen:e}}dispose(){this.gone=!0;for(const t of[this.uniforms.real,this.uniforms.lamps,this.uniforms.noise])t.value.dispose();for(const t of[this.scene,this.veil.scene])t.traverse(e=>{const i=e;i.geometry?.dispose(),i.material?.dispose()})}}const x_=(n,t)=>n[Math.floor(t*n.length)%n.length];class __{scene=new Jn;sun=new Ws("#fff",2);sky=new sa("#fff","#888",1);fog=new R0("#cfe0ee",100,400);glow=new qe({vertexColors:!0,side:Ve});wind={value:.25};time={value:0};bulbs;carLamp=new qe({color:"#fff3d0"});carTail=new qe({color:"#ff4433"});rain;shadowKey="";constructor(t){const{scene:e,sun:i,sky:s}=this;e.add(s,i,i.target),e.fog=this.fog,i.castShadow=!0,i.shadow.mapSize.setScalar(t?1024:2048),i.shadow.radius=3,i.shadow.bias=-8e-4,i.shadow.normalBias=.06;const r=[],o=[];for(let l=0;l<(t?900:1800);l+=1){const c=[Math.random(),Math.random(),Math.random()];r.push(...c,...c),o.push(0,1)}const a=new Pe;a.setAttribute("position",new Kt(r,3)),a.setAttribute("end",new Kt(o,1)),this.rain=new Vu(a,new ke({transparent:!0,depthWrite:!1,uniforms:{time:this.time,wind:this.wind,size:{value:40},mid:{value:new N},amount:{value:0},tone:{value:new bt("#dfe8f5")}},vertexShader:"attribute float end;uniform float time,wind,size;uniform vec3 mid;varying float e;void main(){e=end;vec3 p=position;float fall=fract(p.y-time*(1.1+.3*p.x)*14./size);float y=fall*size*.7;vec3 q=vec3((p.x-.5)*size,y,(p.z-.5)*size)+vec3(mid.x,mid.y-1.,mid.z);float lean=.12+wind*.55;q.x+=lean*y*.5;q+=end*vec3(lean,1.,0.)*size*.022;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",fragmentShader:"uniform float amount;uniform vec3 tone;varying float e;void main(){gl_FragColor=vec4(tone,amount*(.2+.5*(1.-e)));}"})),this.rain.frustumCulled=!1,e.add(this.rain)}addLamps(t,e){if(this.bulbs=void 0,t.length===0)return;const i=new Zn(new Ue(.05,.08,4.4,5).translate(0,2.2,0),new Ei({color:"#77747a"}),t.length),s=document.createElement("canvas");s.width=s.height=64;const r=s.getContext("2d");r.fillStyle="#000",r.fillRect(0,0,64,64);const o=r.createRadialGradient(32,32,0,32,32,32);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(.3,"rgba(255,255,255,.45)"),o.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=o,r.fillRect(0,0,64,64);const a=new Pn(s),l=new Zn(new je(11,11).rotateX(-Math.PI/2),new qe({map:a,color:"#ffc27a",transparent:!0,blending:Tr,depthWrite:!1}),t.length),c=new re;t.forEach(([f,d],u)=>{i.setMatrixAt(u,c.makeTranslation(f,0,d)),l.setMatrixAt(u,c.makeTranslation(f,.02,d))});const h=new ad(new Pe().setAttribute("position",new Kt(t.flatMap(([f,d])=>[f,4.4,d]),3)),new P0({map:a,color:"#ffd9a0",size:2.6,transparent:!0,blending:Tr,depthWrite:!1}));l.frustumCulled=i.frustumCulled=!1,e.add(i,l,h),this.bulbs={halo:h,pools:l}}addTrees(t,e,i){const s=new Ei({vertexColors:!0});s.onBeforeCompile=h=>{h.uniforms.time=this.time,h.uniforms.wind=this.wind,h.vertexShader=`uniform float time,wind;
`+h.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position;float ph=instanceMatrix[3][0]*.7+instanceMatrix[3][2]*.4;float high=max(0.,position.y-.5);transformed.x+=high*wind*(.16*sin(time*1.9+ph)+.05*sin(time*5.3+ph*2.)+.12*wind);transformed.z+=high*wind*.07*sin(time*2.3+ph);")};const r=[0,1,2].map(h=>{const f=[[new Ue(.09,.15,1.7,5).translate(0,.85,0),"#7a5f48"]],d=(_,M,g,y,w,x=1)=>f.push([new ua(_,1).scale(1,x,1).translate(M,g,y),w]);if(h===0&&(d(1.25,0,2.6,0,"#728a5c"),d(.85,.75,2.2,.35,"#7d9566"),d(.8,-.6,2.3,-.5,"#697f55")),h===1&&(d(1.1,0,2.9,0,"#8b9a63",1.35),d(.7,.4,2,.4,"#7e8f5b")),h===2)for(const[_,M]of[[1.15,1.7],[.9,2.6],[.6,3.4]])f.push([new L0(_,1.4,7).translate(0,M,0),"#5f7a62"]);const u=[],m=[],S=[],v=new bt;for(const[_,M]of f){const g=_.index?_.toNonIndexed():_;v.set(M),u.push(...g.attributes.position.array),m.push(...g.attributes.normal.array);for(let y=0;y<g.attributes.position.count;y+=1){const w=.82+.3*Fe((g.attributes.position.getY(y)-1)/2.6);S.push(v.r*w,v.g*w,v.b*w)}_.dispose(),g!==_&&g.dispose()}const p=new Pe;return p.setAttribute("position",new Kt(u,3)),p.setAttribute("normal",new Kt(m,3)),p.setAttribute("color",new Kt(S,3)),p}),o=[[],[],[]];for(const h of t)o[e()<.5?0:e()<.65?1:2].push(h);const a=new re,l=new Ci,c=new N(0,1,0);o.forEach((h,f)=>{const d=new Zn(r[f],s,h.length);h.forEach(([u,m,S],v)=>d.setMatrixAt(v,a.compose(new N(u,-.08,m),l.setFromAxisAngle(c,e()*6.3),new N(S,S*(.9+e()*.25),S)))),d.castShadow=!0,d.frustumCulled=!1,i.add(d)})}car(t){const e=new Ut,i=new H0,s=x_(["#d9534a","#f1f0ec","#3d6f9e","#33363d","#e0b34c","#9aa3aa"],t());i.box(0,.28,0,4.1,.55,1.75,s),i.box(-.2,.83,0,2.2,.5,1.5,"#2c3640",s);for(const o of[-1.3,1.3])i.box(o,0,0,.62,.45,1.8,"#1d1d21");const r=new pt(i.geometry(),new Ei({vertexColors:!0}));r.castShadow=!0,e.add(r);for(const[o,a]of[[2.07,this.carLamp],[-2.07,this.carTail]])for(const l of[-.6,.6]){const c=new pt(new Ne(.05,.16,.34),a);c.position.set(o,.58,l),e.add(c)}return e}update({dir:t,dist:e,dt:i,grey:s,level:r,mid:o,night:a,rain:l,shape:c,under:h},f,d){const{fog:u,sky:m,sun:S}=this;this.time.value+=i;const v=ne(.15,.75,a);if(this.glow.color.setRGB(de(.62,1,v),de(.66,.96,v),de(.72,.9,v)),this.bulbs){const{halo:w,pools:x}=this.bulbs;x.visible=w.visible=v>.01,x.material.opacity=v*.3,w.material.opacity=v,w.material.size=2.4+e*.012}S.color.copy(f),S.intensity=de(2.35,.8,a)*de(1,.22,s),m.color.set("#dbe9ff").lerp(new bt("#6f7bab"),a),m.groundColor.set("#a89b82").lerp(new bt("#2b2e44"),a),m.intensity=de(1.45,1.25,a)*de(1,1.1,s),u.color.set("#cfdfea").lerp(new bt("#a7b0ba"),s).lerp(new bt("#171c36"),a),u.near=e*.92+22-s*e*.35+h,u.far=e*2.1+130-s*e*.4+h*2.2;const p=l*ne(1.35,1.9,r)*(1-ne(3.3,3.8,r)),{uniforms:_}=this.rain.material;this.rain.visible=p>.01,_.amount.value=p,_.size.value=Fe(e*.95,24,150),_.mid.value.copy(o);const M=Math.round(Math.log(Fe(e*.62,19,130))*6),g=Math.exp((M+.5)/6),y=[M,Math.round(o.y/3),t.x.toFixed(2),t.y.toFixed(2),c].join();S.position.copy(o).addScaledVector(t,220),S.target.position.copy(o),S.target.updateMatrixWorld(),y!==this.shadowKey&&(this.shadowKey=y,Object.assign(S.shadow.camera,{left:-g,right:g,top:g,bottom:-g,near:20,far:460}),S.shadow.camera.updateProjectionMatrix(),d.shadowMap.needsUpdate=!0)}stir(){this.shadowKey=""}dispose(){this.sun.shadow.dispose()}}const l0=[1,2,3,5],gr=n=>l0.reduce((t,e)=>Math.abs(e-n)<Math.abs(t-n)?e:t),M_=9e3,y_=6371e3,S_=.554,b_=45e3,w_=15e4,E_=.8,Ih=6e4;function T_(n,t){if(n.userData.seen)return;n.userData.seen=!0;const e=n.onBeforeCompile,i=String(e);n.onBeforeCompile=(s,r)=>{e.call(n,s,r),Object.assign(s.uniforms,t),s.vertexShader=`varying vec3 seen;
`+s.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vec4 seen4=vec4(transformed,1.);
#ifdef USE_INSTANCING
seen4=instanceMatrix*seen4;
#endif
seen=(modelMatrix*seen4).xyz;`),s.fragmentShader=`varying vec3 seen;uniform vec4 hole;uniform float open;uniform vec3 eye;
`+s.fragmentShader.replace("void main() {",`void main() {
if(open>0.&&seen.y>.2&&seen.y<eye.y){vec2 q=eye.xz+(seen.xz-eye.xz)*eye.y/(eye.y-seen.y);vec2 m=max(hole.xy-q,q-hole.zw);if(smoothstep(0.,.5,max(m.x,m.y))+1.-open<fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)+.001)discard;}`)},n.customProgramCacheKey=()=>`seen|${i}`,n.needsUpdate=!0}const Vd=(n,t)=>{const e=Math.min(n.length-2,Math.max(0,Math.floor(t)));return de(n[e],n[e+1],Fe(t-e))},A_=(n,t)=>{if(t<=2)return Vd(n,t);const e=t<3?2:3,i=Math.min(1,t-e),s=(n[4]-n[2])/2,[r,o]=e===2?[Math.min(n[2]-n[1],s),s]:[s,n[4]-n[3]],a=i*i,l=a*i;return n[e]*(2*l-3*a+1)+r*(l-2*a+i)+n[e+1]*(3*a-2*l)+o*(l-a)},R_=new Set(["rainy","pouring","lightning-rainy","hail","snowy-rainy"]),C_=new Set(["cloudy","fog","lightning","snowy","exceptional"]);class Wd{constructor(t,e){this.spec=t,this.host=e,this.fade.frustumCulled=!1}spec;host;level=1;goal=1;beam=new N(.4,.8,.4);sunColor=new bt("#fff");night=0;grey=0;wet=0;gust=.25;started=!1;speed=0;held=!1;from=1;settling=0;touched=0;vigor=1;sway=0;lastIn=0;told=1;near=0;since=0;stale=!1;retry=0;said=!1;pictures;hole={hole:{value:new ze},open:{value:0},eye:{value:new N}};wash="";scenes;desk;wanted=0;clock=0;dist=30;mid=new N;high=0;sky={condition:"",lit:new Set};fade=new pt(new je(2,2),new ke({transparent:!0,depthTest:!1,depthWrite:!1,blending:Ar,blendSrc:is,blendDst:$o,blendSrcAlpha:is,blendDstAlpha:$o,uniforms:{share:{value:1}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform float share;void main(){gl_FragColor=vec4(0.,0.,0.,share);}"}));flat=new $s;get on(){return!!this.scenes&&(this.level>1.0005||this.goal>1)}get day(){return this.there?de(this.near*E_,1,ne(1,1.35,this.level)):0}get there(){return this.on||!!this.scenes&&this.near>0}get age(){return this.there?(performance.now()-this.since)/1e3:0}get share(){return Math.max(this.near*this.near*(3-2*this.near),this.on?ne(1,1.14,this.level):0)}get covered(){return this.on&&this.level>1.98}get closed(){return this.on&&this.level>3.75}get ground(){return this.there?1-this.share:1}setSky(t){const e=t.condition!==this.sky.condition||t.lit.size!==this.sky.lit.size||[...t.lit].some(i=>!this.sky.lit.has(i));this.sky=t,e&&this.there&&this.host.wake()}touch(){this.touched=performance.now()}pull(t){if(this.touch(),!this.scenes){t>0&&this.go(2);return}this.held||(this.held=!0,this.from=gr(this.goal)),this.goal=Fe(this.goal+t*(this.goal>3||this.goal===3&&t>0?2:1.15),1,5),this.beyond(),t<0&&this.goal<=1&&(this.back=performance.now()),window.clearTimeout(this.settling),this.settling=window.setTimeout(this.settle,260),this.tell()}back=0;landing(t){const e=performance.now();return t>=0||!(this.on&&this.goal<=1)&&e-this.back>450?!1:(this.back=e,!0)}busyHands=!1;settle=()=>{if(!this.held)return;if(this.busyHands){this.settling=window.setTimeout(this.settle,120);return}this.held=!1;const t=this.goal-this.from;if(Math.abs(t)<.12)this.goal=this.from;else{const e=l0.filter(i=>t>0?i>=this.goal-.35&&i>this.from:i<=this.goal+.35&&i<this.from);this.goal=e.length>0?t>0?Math.min(...e):Math.max(...e):gr(this.goal)}this.tell(),this.host.wake()};get closer(){return Math.max(1,...l0.filter(t=>t<gr(this.goal)))}go(t){if(this.touch(),this.held=!1,t>1&&!this.scenes){this.wanted=t,this.host.onGoing("loading"),this.load();return}this.wanted=0,t===5&&this.scenes&&(this.scenes.globe.turn=this.scenes.globe.lean=0),this.goal=t,this.beyond(),this.tell(),this.host.wake()}turn(t,e){if(this.touch(),!this.on||this.level<4.6)return!1;const{globe:i}=this.scenes;return i.turn-=t*.0045,i.lean=Fe(i.lean+e*.0035,-.9,.9),!0}tell(){const t=gr(this.goal);t!==this.told&&(this.told=t,this.host.onStop(t))}get loading(){return!!this.desk&&this.desk!==this.scenes?.desk}renew(t=this.spec){if(this.spec=t,!this.there){this.unload();return}this.loading&&(this.desk.gone=!0,this.desk=this.scenes?.desk),this.stale=!0,this.retry=0,this.host.wake()}beyond(){const{scenes:t}=this;!t||t.far||this.goal<=1||(t.far=!0,t.place.beyond(),!this.pictures&&(this.pictures=new o0(this.spec.maps),t.globe.photo(this.pictures,!this.host.light,this.host.sharp,()=>{this.on&&this.host.wake()})))}async load(){if(this.loading)return;const t=this.host.house();if(!t)return;const{host:e,spec:i}=this,s=this.scenes,r=new o0(i.maps,s?.desk);this.desk=r,this.stale=!1;const o=new __(e.light),a=new p_;this.wash&&(a.wash=this.wash);const l=new o_(t,i,e.outdoors()),c=s?.globe??new v_(i),h=t.bounds,f=()=>{o.dispose(),a.dispose(),l.dispose(),s||c.dispose()};try{if(await a.load(r,i,o,l,h,!!i.flat,e.light,e.sharp),r.gone){f();return}o.scene.add(l.group,a.things),l.spots.grid.copy(a.pole),i.flat&&l.spots.grid.set(l.x+l.w/2+6,1-l.drop,l.z+l.d/2+5),this.hole.hole.value.set(h.x-1.2,h.z-1.2,h.x+h.w+1.2,h.z+h.d+1.2),a.things.traverse(d=>{const u=d.material;(u instanceof Ei||u instanceof qe)&&T_(u,this.hole)}),this.scenes={town:o,building:l,place:a,globe:c,home:h,desk:r},s?this.drop(s):(this.started=!1,this.touch(),this.since=performance.now()),this.beyond(),window.clearInterval(this.clock),this.clock=window.setInterval(this.minute,2e4),e.onGoing(""),this.wanted?this.go(this.wanted):e.wake()}catch(d){if(console.warn("HomeDeck: the map didn't come",d),f(),r.gone=!0,this.desk!==r)return;this.desk=s?.desk,this.stale=!!s,this.retry=performance.now()+Ih,window.setTimeout(e.wake,Ih+100),this.wanted&&(this.wanted=0,e.onGoing("failed"))}}minute=()=>{if(this.there){document.hidden||this.host.wake();return}performance.now()-this.lastIn>w_&&this.unload()};unload(){window.clearInterval(this.clock),window.clearTimeout(this.settling),this.desk&&(this.desk.gone=!0,this.scenes||this.host.onGoing("")),this.desk=void 0,this.wanted=0,this.held=!1;const{scenes:t}=this;this.scenes=void 0,this.level=this.goal=1,this.speed=0,this.near=0,this.stale=!1,this.tell(),this.say(),this.pictures&&(this.pictures.gone=!0,this.pictures=void 0),t&&(this.drop(t),t.globe.dispose())}say(){this.said!==this.near>0&&(this.said=!this.said,this.host.onAround(this.said))}drop(t){t.desk.gone=!0,t.town.scene.remove(t.building.group),t.town.dispose(),t.building.dispose(),t.place.dispose(),t.town.scene.traverse(e=>{const i=e;i.geometry?.dispose(),i.material&&!Array.isArray(i.material)&&i.material.dispose()})}dispose(){this.unload(),this.fade.geometry.dispose(),this.fade.material.dispose()}step(t){const e=this.host.around(),i=this.host.still();if((e||this.on)&&(this.stale||e&&!this.scenes)&&!this.loading&&performance.now()>this.retry&&this.load(),!this.there&&!(e&&this.scenes))return(this.lastIn===0||this.level>1)&&(this.lastIn=performance.now()),!1;this.lastIn=performance.now();const s=e?1:0,r=this.near!==s;this.near=i?s:Fe(this.near+Math.sign(s-this.near)*Math.min(Math.abs(s-this.near),t*.8)),this.say();const o=this.follow(t,i),a=this.air(t,i);return o||r||this.vigor>0||a}follow(t,e){if(e)this.level=this.goal,this.speed=0;else{const s=de(1.25,.5,ne(2.9,3.2,this.level)),r=Fe((this.goal-this.level)*3.4,-s,s);this.speed+=(r-this.speed)*Math.min(1,t*(this.held?14:5)),this.level=Fe(this.level+this.speed*t,1,5),Math.abs(this.goal-this.level)<.002&&Math.abs(this.speed)<.01&&(this.level=this.goal,this.speed=0)}const i=this.level!==this.goal||this.speed!==0;return this.vigor=e?0:Fe(this.vigor+(performance.now()-this.touched<b_?t*1.5:-t*.4)),this.held||(this.sway+=t*this.vigor),i}air(t,e){const{condition:i}=this.sky,s=R_.has(i)?1:0,r=i.startsWith("windy"),o=[s||C_.has(i)?i==="cloudy"||i==="windy-variant"?.8:1:i==="partlycloudy"?.3:r?.25:0,s,r?1:s?.6:.22],a=e||!this.started?1:1-Math.exp(-t*1.8);this.started=!0,this.grey+=(o[0]-this.grey)*a,this.wet+=(o[1]-this.wet)*a,this.gust+=(o[2]-this.gust)*a;const{lat:l,lon:c}=this.spec,h=c_(Date.now(),l,c),{front:f}=this.scenes.place;return this.scenes.globe.sunOver(h.lat,h.lon),this.night=1-ne(-.1,.24,h.up),this.night<.96?this.beam.set(h.east*f[1]-h.south*f[0],Math.max(.16,h.up),h.east*f[0]+h.south*f[1]).normalize():this.beam.set(.45,.8,.4).normalize(),this.sunColor.set("#fff3e0").lerp(new bt("#ff9a52"),ne(.62,.12,h.up)*(1-this.night)*.85).lerp(new bt("#8ea2ff"),this.night),Math.abs(o[0]-this.grey)>.01}place(t,e,i,s,r){const{building:o,home:a,place:l}=this.scenes,c=this.level,h=!!this.spec.flat,f={w:Math.max(.4,1-2*Math.abs(s.x)),h:Math.max(.4,1-2*Math.abs(s.y))},d=i.w*f.w/(i.h*f.h),u=S_*f.h,m=d<.95,S=o.top+o.drop,v=S>4,p=Math.max(a.w,o.w),_=Math.max(a.d,o.d),M=m?Math.max(_/(u*d*.74),p/u):Math.max(p/(u*d),(_*.8+2.2)/u)*1.27,g=v?Math.max((S+6)/u,(p+8)/(u*d*(m?.72:1)))*1.3:0,y=v?Math.max(M*1.35,g):M*1.5,w=Math.max(M*5,g*1.9),x=(4.9/Math.min(1,i.w/i.h*1.02)-1)*y_;this.dist=Math.exp(A_([e.dist,y,w,M_*l.unit,x*l.unit].map(Math.log),c-1));const b=ne(1.1,2,c),{mid:A}=this;A.set(de(e.x,o.x,b),de(.3,v?(o.top-o.drop)/2-ne(2,3,c)*S*.12:1,b),de(e.z,o.z,b));const R=ne(3.1,4,c),P=e.az-r*ne(h?1.1:2.1,h?2:3,c),{north:I}=l,z=P+Math.atan2(Math.sin(I-P),Math.cos(I-P))*R,L=R>=1?4e-4:Fe(de(Vd([.8,v?1.12:.98,v?.9:.86,.12],c-1)+(e.pol-.8)*(1-ne(3,4,c)),.02,R),4e-4,1.28),{dist:O}=this;t.position.set(A.x+O*Math.sin(L)*Math.sin(z),A.y+O*Math.cos(L),A.z+O*Math.sin(L)*Math.cos(z)),t.lookAt(A),t.near=Math.max(.8,O*.08),t.far=O*4+900;const G=1-ne(3.2,4,c);t.setViewOffset(i.w,i.h,s.x*i.w*G,s.y*i.h*G,i.w,i.h),t.updateMatrixWorld()}draw(t,e,i,s,r){const{building:o,globe:a,place:l,town:c}=this.scenes,{renderer:h}=this.host,{dist:f,grey:d,level:u,mid:m,night:S}=this,v=s*this.vigor,p=e.w/e.h,_=this.high=f/l.unit,M=ne(7e5,21e5,_);c.wind.value=this.gust,l.post&&(l.post.visible=u>1.3),this.hole.open.value=1-ne(1.05,1.5,u),this.hole.eye.value.copy(t.position);const g=o.update(u,S,this.sky.lit);if(c.update({level:u,night:S,dir:this.beam,grey:d,rain:this.wet,dist:f,mid:m,under:o.drop*(1-ne(1.2,2.4,u)),dt:v,shape:g},this.sunColor,h),h.autoClear=!1,h.setRenderTarget(null),h.setClearColor(M>0?"#04060f":c.fog.color,1),h.clear(),M>0){const x=ne(4.62,5,u);a.update(u-4,p,s,Math.sin(this.sway*.16)*.3,_),a.camera.setViewOffset(e.w,e.h,i.x*e.w*x,(i.y+.03)*e.h*x,e.w,e.h),a.camera.updateMatrixWorld(),h.render(a.scene,a.camera)}l.update({dt:v,night:S,grey:d,sun:this.sunColor,fog:c.fog,show:1-M,high:ne(2e4,3e5,_),day:a.day,metres:_}),M<1&&h.render(l.scene,t),u<3.9&&h.render(c.scene,t);const{share:y}=this;y<1&&(this.fade.material.uniforms.share.value=y,h.render(this.fade,this.flat)),this.closed||r();const w=ne(3.3,3.75,u)*(1-ne(3.8,4,u))*de(.36,.75,d);if(w>.002){const{uniforms:x}=a.veil.look;x.cover.value=w*1.25,x.zoom.value=Math.exp((u-3)*1.6)*1.15,x.aspect.value=p,x.time.value+=v,x.tone.value.set("#ffffff").lerp(new bt("#ffcfa6"),ne(.62,.12,this.beam.y)*(1-S)*.6).lerp(new bt("#3a4470"),S),x.under.value.set("#a9bdd2").lerp(new bt("#161b36"),S),h.render(a.veil.scene,a.veil.camera)}h.autoClear=!0,h.setClearColor(0,0)}stir(){this.scenes?.town.stir()}marks(t,e){if(!this.on)return null;const{building:i,globe:s}=this.scenes,{level:r}=this,o=d=>({x:(d.x*.5+.5)*e.w,y:(.5-d.y*.5)*e.h}),a=d=>o(d.clone().project(t)),l=i.spots,c=i.top+i.drop>6,h=a(c?new N(i.x,1.3,i.z+i.d/2):new N(i.x,i.top+2.6,i.z)),f=r>4.7?s.pin():null;return{closed:r>1.12,here:{...h,show:(c?ne(1.75,2,r):ne(2.6,2.95,r))*(1-ne(4.3,4.5,r))},pin:f?.seen?{...o(f),show:ne(4.72,4.9,r)}:{x:0,y:0,show:0},energy:c?0:ne(1.75,2,r)*(1-ne(2.25,2.6,r)),spots:{solar:a(l.solar),house:a(l.house),battery:a(l.battery),grid:a(l.grid)}}}get height(){return this.high}}const P_={motorway:14,trunk:13,primary:12,secondary:10,tertiary:9,minor:7},D_=3,L_=19.4;class oM{constructor(t,e,i,s,r){this.canvas=t,this.onState=r,this.ink=t.getContext("2d"),this.desk=new o0(e),[this.x,this.y]=oa(i.lat,i.lon),this.zoom=s?18:4,t.addEventListener("pointerdown",this.down),t.addEventListener("pointermove",this.move),t.addEventListener("pointerup",this.up),t.addEventListener("pointercancel",this.up),t.addEventListener("wheel",this.wheel,{passive:!1}),this.watcher=new ResizeObserver(this.wake),this.watcher.observe(t),this.wake()}canvas;onState;ink;desk;x;y;zoom;asked=!1;pictures=new Map;streets=new Map;homes=new Map;hands=new Map;state={ready:!1,failed:!1,floors:0};watcher;dispose(){this.desk.gone=!0,this.watcher.disconnect();const{canvas:t}=this;t.removeEventListener("pointerdown",this.down),t.removeEventListener("pointermove",this.move),t.removeEventListener("pointerup",this.up),t.removeEventListener("pointercancel",this.up),t.removeEventListener("wheel",this.wheel);for(const e of this.pictures.values())e?.close();this.pictures.clear()}get spot(){return Ch(this.x,this.y)}get close(){return this.zoom>14.5}jump(t,e){[this.x,this.y]=oa(t,e),this.zoom=17.6,this.wake()}retry(){this.pictures.clear(),this.streets.clear(),this.homes.clear(),this.tell({failed:!1}),this.wake()}near(t,e=this.canvas.clientWidth/2,i=this.canvas.clientHeight/2){const s=256*2**this.zoom;this.zoom=Math.min(L_,Math.max(D_,this.zoom+t));const r=256*2**this.zoom,o=e-this.canvas.clientWidth/2,a=i-this.canvas.clientHeight/2;this.go(this.x+o/s-o/r,this.y+a/s-a/r)}go(t,e){this.x=(t%1+1)%1,this.y=Math.min(.97,Math.max(.03,e)),this.wake()}tell(t){const e={...this.state,...t};JSON.stringify(e)!==JSON.stringify(this.state)&&(this.state=e,this.onState(e))}wake=()=>{this.asked||this.desk.gone||(this.asked=!0,requestAnimationFrame(this.draw))};at(t){const e=this.canvas.getBoundingClientRect();return{x:t.clientX-e.left,y:t.clientY-e.top}}down=t=>{try{this.canvas.setPointerCapture(t.pointerId)}catch{}this.hands.set(t.pointerId,this.at(t))};move=t=>{const e=this.hands.get(t.pointerId);if(!e)return;const i=this.at(t),s=256*2**this.zoom*this.hands.size;if(this.hands.size===2){const r=[...this.hands.entries()].find(([l])=>l!==t.pointerId)[1],o=Math.hypot(e.x-r.x,e.y-r.y),a=Math.hypot(i.x-r.x,i.y-r.y);o>5&&a>5&&this.near(Math.log2(a/o),(i.x+r.x)/2,(i.y+r.y)/2)}this.hands.set(t.pointerId,i),this.go(this.x-(i.x-e.x)/s,this.y-(i.y-e.y)/s)};up=t=>{this.hands.delete(t.pointerId)};wheel=t=>{t.preventDefault();const{x:e,y:i}=this.at(t);this.near(-t.deltaY*.004,e,i)};tile(t,e,i,s){const r=`${i},${s}`;return t.has(r)||(t.set(r,void 0),this.desk.tile(e,i,s).then(o=>{t.set(r,o),this.wake()},()=>{!this.desk.gone&&!this.state.ready&&this.tell({failed:!0})})),t.get(r)}draw=()=>{if(this.asked=!1,this.desk.gone)return;const{canvas:t,ink:e,zoom:i}=this,s=t.clientWidth,r=t.clientHeight,o=Math.min(2,window.devicePixelRatio||1);if(!s||!r)return;(t.width!==Math.round(s*o)||t.height!==Math.round(r*o))&&(t.width=Math.round(s*o),t.height=Math.round(r*o)),e.setTransform(o,0,0,o,0,0),e.fillStyle="#3d463c",e.fillRect(0,0,s,r);const a=256*2**i,l=p=>(p-this.x)*a+s/2,c=p=>(p-this.y)*a+r/2,h=(p,_)=>{const M=2**p,g=a/M;for(let y=Math.floor((this.x-s/2/a)*M);y<=(this.x+s/2/a)*M;y+=1)for(let w=Math.max(0,Math.floor((this.y-r/2/a)*M));w<=Math.min(M-1,(this.y+r/2/a)*M);w+=1)_(y,w,l(y/M),c(w/M),g)},f=Math.min(14,Math.max(2,Math.round(i)));if(h(f,(p,_,M,g,y)=>{const w=2**f,x=`photo/${f}/${(p%w+w)%w}/${_}`;this.pictures.has(x)||(this.pictures.set(x,void 0),this.desk.image(x,!0).then(A=>{if(this.desk.gone){A?.close();return}this.pictures.set(x,A),A?this.tell({ready:!0,failed:!1}):this.state.ready||this.tell({failed:!0}),this.wake()}));const b=this.pictures.get(x);b&&e.drawImage(b,M,g,y+.6,y+.6)}),e.fillStyle="rgba(255,255,255,.16)",e.fillRect(0,0,s,r),i<13.4){this.tell({floors:0});return}const d=a/r0(Ch(0,this.y).lat),u=(p,_,M,g)=>{e.beginPath();for(const y of p)y.forEach(([w,x],b)=>{const A=l((_+w)/16384),R=c((M+x)/16384);b?e.lineTo(A,R):e.moveTo(A,R)}),g&&e.closePath()};e.lineCap=e.lineJoin="round";let m=0;i>15.4&&h(14,(p,_)=>{for(const M of this.tile(this.homes,"houses",p,_)?.building??[]){const[g,y]=M.rings[0][0],w=l((p+g)/16384),x=c((_+y)/16384);if(w<-90||x<-90||w>s+90||x>r+90)continue;u(M.rings,p,_,!0);const b=e.isPointInPath(s/2*o,r/2*o);b&&(m=Number(M.props.num_floors)||Math.round((Number(M.props.height)||0)/3)),e.fillStyle=b?"#ffb23f":"rgba(255,250,240,.72)",e.fill(),e.strokeStyle=b?"#8a4b00":"rgba(60,50,40,.55)",e.lineWidth=b?2.5:1,e.stroke()}}),this.tell({floors:m});const S=[];for(const p of[0,1])h(14,(_,M)=>{const g=this.tile(this.streets,"streets",_,M);for(const y of g?.transportation??[])y.type!==2||y.props.class==="path"||y.props.class==="rail"||(u(y.rings,_,M,!1),e.strokeStyle=p?"#fff":"rgba(50,46,50,.4)",e.lineWidth=Math.max(1.5,(P_[String(y.props.class)]??4)*d*.8)+(p?0:2),e.stroke());if(p&&i>15.6)for(const y of g?.transportation_name??[]){const w=y.rings[0],x=Math.max(1,w.length>>1);if(!y.props.name||w.length<2)continue;const[b,A]=[w[x-1],w[x]];let R=Math.atan2(A[1]-b[1],A[0]-b[0]);R>Math.PI/2&&(R-=Math.PI),R<-Math.PI/2&&(R+=Math.PI),S.push([String(y.props.name),l((_+(b[0]+A[0])/2)/16384),c((M+(b[1]+A[1])/2)/16384),R])}});e.font=`600 14px ${getComputedStyle(t).fontFamily}`,e.textAlign="center",e.textBaseline="middle";const v=[];for(const[p,_,M,g]of S)_<0||M<0||_>s||M>r||v.some(([y,w])=>Math.hypot(y-_,w-M)<95)||(v.push([_,M]),e.save(),e.translate(_,M),e.rotate(g),e.lineWidth=4,e.strokeStyle="#fff",e.strokeText(p,0,0),e.fillStyle="#2b2f3a",e.fillText(p,0,0),e.restore())}}const ei={soft:"#efe6d8",light:"#d8c3a5",body:"#b08d68",mid:"#8a6a4d",dark:"#4a3d35",deep:"#25211f",leaf:"#6f8f63",water:"#8fb3c4"},Yo=(n,t,e)=>`#${new bt(n).lerp(new bt(t),e).getHexString()}`,aa=n=>({...ei,body:n,light:Yo(n,"#ffffff",.24),mid:Yo(n,"#000000",.24),soft:Yo(n,"#fff6e8",.62)}),I_={wood:ei,cloth:aa("#8b979c"),clay:aa("#b5674a"),grey:{...ei,mid:"#c9d0cd",dark:"#b7c0bc",body:"#d8dedb",light:"#e3e8e5"},green:{...ei,body:"#7d8b76",light:"#e9dfcf",mid:"#66745f"},steel:{...ei,body:"#c2c7c8",light:"#dfe3e3",mid:"#8d9496",soft:"#e9ecec",dark:"#4c565b",deep:"#23282b"},cream:{...ei,mid:"#dfd5c5",dark:"#cfc2ae",body:"#eae1d3",light:"#f2ebdf"},white:{...ei,body:"#eceae4",light:"#f7f5f0",mid:"#c9c8c2",soft:"#faf8f4"},gold:{...ei,mid:"#e7c98f",dark:"#d9b877",body:"#f0dbb0",light:"#f6e8c8"},lamp:{...ei,soft:"#fff0d2"}},N_=25.6,Mi={az:.78,pitch:.6},rl=.16,Do=(n,t,e,i,s,r)=>({sky:new bt(n),ground:new bt(t),air:e,sun:new bt(i),shine:s,lamps:r}),Nh={night:[Do("#8ea6c4","#2a2730",.62,"#9db8da",.75,0),Do("#cdb8a6","#4a352a",1.05,"#9db8da",.35,1.5)],day:[Do("#eef3fa","#c3b8aa",1.32,"#fff4e4",2.25,0),Do("#fff3e2","#d8bf9d",1.4,"#fff1dc",2.1,.95)]},U_=.62,F_=1.15;class Xd{constructor(t,e){this.model=t;const{scene:i}=this,{accent:s,floor:r,height:o,lamps:a,lines:l,onWall:c,pieces:h}=t,f=g=>new Re({color:g,roughness:.9}),d=(g,y,w,x,b,A,R)=>{const P=new pt(new Ne(g,y,w),R);return P.position.set(x,b,A),P.castShadow=P.receiveShadow=!0,i.add(P),P},u=f(t.ground),m=f(Yo(t.ground,"#3a2a1c",.42)),S=f(t.wall);for(const g of r){const y=g.x+g.w/2,w=g.z+g.d/2;if(d(g.w,.16,g.d,y,-.08,w,u),l==="none")continue;const x=l==="planks"?.49:.62;for(let b=g.x+x;b<g.x+g.w-.05;b+=x)d(.012,.004,g.d,b,.001,w,m).castShadow=!1;if(l==="tiles")for(let b=g.z+x;b<g.z+g.d-.05;b+=x)d(g.w,.004,.012,y,.001,b,m).castShadow=!1;this.corners.push(...[0,1].flatMap(b=>[0,1].map(A=>new N(g.x+g.w*b,-.16,g.z+g.d*A))))}if(l==="none")for(const g of r)this.corners.push(...[0,1].flatMap(y=>[0,1].map(w=>new N(g.x+g.w*y,-.16,g.z+g.d*w))));if(o>0)for(const{from:g,line:y,to:w,wall:x}of t.walls){const b=w-g,A=o/2-.16;x==="N"?d(b+.12,o,.12,g+b/2-.06,A,y-.06,S):d(.12,o,b,y-.06,A,g+b/2,S);for(const R of[g-.12,w])this.corners.push(x==="N"?new N(R,o-.16,y-.12):new N(y-.12,o-.16,R))}for(const{at:g,h:y,line:w,type:x,w:b,wall:A,y:R}of c){const P=(z,L,O,G)=>A==="N"?d(z,L,O,g,R+y/2,w+.01,G):d(O,L,z,w+.01,R+y/2,g,G);if(P(b,y,.03,f(x==="window"?"#f3eee6":x==="art"?"#c9a27e":"#d9cbb8")),x==="door"){P(b-.12,y-.08,.05,f("#a98259"));continue}const I=f(x==="art"?s[0]:"#2d3e50");x==="window"&&(this.panes.push(I),I.roughness=.4),P(b-.12,y-.12,.036,I),x==="window"?P(.04,y-.1,.05,f("#f3eee6")):P(b*.42,y*.42,.042,f(s[1]))}const v={...I_,accent:aa(s[0]),accent2:aa(s[1]),bed:{...ei,light:s[0],soft:"#f3eee6"}};for(const g of h){const y=qo({...g,car:void 0},e);if(!y)continue;y.scale.set(g.sx??1,g.sy??1,g.sz??1),y.geometry=y.geometry.clone(),y.geometry.userData={};const w=v[g.paint];Xo(y,b=>{const A=Object.keys(ss).find(R=>ss[R]===b);return w[A]??b}),i.add(y),y.updateMatrixWorld();const x=new Kn().setFromObject(y);for(const b of[x.min.x,x.max.x])for(const A of[x.min.z,x.max.z])this.corners.push(new N(b,x.max.y,A));if(g.kind==="floorlamp"){const b=new pt(new Ue(.132,.204,.264,32),this.glow);b.position.set(g.x,(g.y??0)+1.37,g.z),this.bulbs.add(b)}}i.add(this.bulbs);const p=new Kn().setFromPoints(this.corners);p.getCenter(this.middle),this.far=p.getSize(new N).length()*2.1;const _=Math.max(3.2,this.far/4),{sun:M}=this;M.position.set(this.middle.x+4.5*(_/4),6.5*(_/4),this.middle.z+4*(_/4)),M.target.position.copy(this.middle).setY(0),M.castShadow=!0,M.shadow.mapSize.set(1024,1024),M.shadow.radius=3,M.shadow.bias=-5e-4,M.shadow.normalBias=.03,Object.assign(M.shadow.camera,{left:-_,right:_,top:_,bottom:-_,far:_*5}),i.add(this.air,M,M.target),a.forEach(([g,y,w,x],b)=>{const A=9*Math.max(1,_/4),R=new k0("#ffbf7a",0,A,1.7);if(R.position.set(g,y,w),i.add(R),this.lamps.push({light:R,power:b<2?x*U_:x}),b>1)return;const P=new Pp("#ffbf7a",0,A,1.12,.7,1.7);P.position.set(g+(this.middle.x-g)*.12,Math.max(y,Math.min(2.45,y+.9)),w+(this.middle.z-w)*.12),P.target.position.set(g+(this.middle.x-g)*.55,0,w+(this.middle.z-w)*.55),P.castShadow=!0,P.shadow.mapSize.set(1024,1024),P.shadow.radius=3,P.shadow.bias=-8e-4,P.shadow.normalBias=.03,P.shadow.camera.near=.1,i.add(P,P.target),this.lamps.push({light:P,power:x*F_})})}model;scene=new Jn;camera=new Qe(N_,1,.5,200);air=new sa;sun=new Ws;lamps=[];panes=[];glow=new qe({color:"#ffe2ae",transparent:!0});bulbs=new Ut;corners=[];middle=new N;far=10;light(t,e,i="#ffbf7a"){const s=(f,d,u,m)=>(f+(d-f)*e)*(1-t)+(u+(m-u)*e)*t,[r,o]=Nh.night,[a,l]=Nh.day,c=f=>r[f].clone().lerp(o[f],e).lerp(a[f].clone().lerp(l[f],e),t);this.air.color.copy(c("sky")),this.air.groundColor.copy(c("ground")),this.air.intensity=s(r.air,o.air,a.air,l.air),this.sun.color.copy(c("sun")),this.sun.intensity=s(r.shine,o.shine,a.shine,l.shine);const h=s(r.lamps,o.lamps,a.lamps,l.lamps);for(const f of this.lamps)f.light.color.set(i),f.light.intensity=f.power*h;this.glow.color.set(i).lerp(new bt("#fff6e4"),.62),this.glow.opacity=Math.min(1,e*1.4),this.bulbs.visible=e>.02;for(const f of this.panes)f.color.set("#24344a").lerp(new bt("#cfe2ea"),t)}look(t,e){const{camera:i,far:s,middle:r}=this;i.position.set(r.x+Math.sin(t)*Math.cos(e)*s,r.y+Math.sin(e)*s,r.z+Math.cos(t)*Math.cos(e)*s),i.lookAt(r),i.updateMatrixWorld()}frame(){this.camera.clearViewOffset(),this.camera.aspect=1,this.camera.updateProjectionMatrix(),this.look(Mi.az,Mi.pitch);let t=9,e=-9,i=9,s=-9;const r=new N;for(const f of this.corners)r.copy(f).project(this.camera),t=Math.min(t,r.x),e=Math.max(e,r.x),i=Math.min(i,r.y),s=Math.max(s,r.y);const o=.006,a={x:(t+1)/2-o,y:(1-s)/2-o,w:(e-t)/2+o*2,h:(s-i)/2+o*2},[l,c,h]=this.model.lamps[0];return r.set(l,c,h).project(this.camera),{...a,spot:[((r.x+1)/2-a.x)/a.w,((1-r.y)/2-a.y)/a.h]}}dispose(){this.scene.traverse(t=>{t instanceof pt&&(t.geometry.dispose(),t.material.vertexColors||t.material.dispose()),t instanceof Br&&t.dispose()})}}function qd(n){const t=new ga({canvas:n,antialias:!0,alpha:!0});return t.shadowMap.enabled=!0,t.shadowMap.type=Ds,t.shadowMap.autoUpdate=!1,t.toneMapping=as,t.toneMappingExposure=1.03,t.setClearColor(0,0),t.setPixelRatio(1),t}class aM{canvas=document.createElement("canvas");renderer=qd(this.canvas);shapes=new ra;lost=!1;constructor(){this.canvas.addEventListener("webglcontextlost",()=>{this.lost=!0})}async photograph(t,e,i){const s=new Xd(t,this.shapes);try{const r=s.frame(),o=r.w/r.h,a=Math.round(o>=1.1?i:i*o/1.1),l=Math.round(a/o);this.renderer.setSize(a,l,!1),s.camera.setViewOffset(a/r.w,a/r.w,r.x*a/r.w,r.y*a/r.w,a,l),this.renderer.shadowMap.needsUpdate=!0;const c=async f=>{s.light(e?1:0,f),this.renderer.render(s.scene,s.camera);const d=await new Promise(u=>this.canvas.toBlob(u,"image/webp",.9));if(this.lost||!d)throw new Error("no picture");return d},h=await c(1);return{w:a,h:l,spot:r.spot,off:await c(0),on:h}}finally{s.dispose()}}dispose(){this.renderer.dispose(),this.renderer.forceContextLoss()}}class lM{constructor(t,e,i,s){this.canvas=t,this.hooks=i,this.renderer=qd(t),t.addEventListener("webglcontextlost",()=>{this.gone||i.onGiveUp()}),this.room=new Xd(e,new ra),this.box=this.room.frame(),this.shape=this.box.w/this.box.h,this.now={sun:s.sun,lit:s.lit,az:s.az??Mi.az,pitch:Mi.pitch},this.goal={...this.now,az:Mi.az},s.color&&(this.color.set(s.color),this.hue.set(s.color)),this.room.light(s.sun,1),this.renderer.shadowMap.needsUpdate=!0,this.size(),this.renderer.render(this.room.scene,this.room.camera),this.draw(),i.onFirst(),this.wake()}canvas;hooks;renderer;room;box;now={sun:0,lit:0,az:Mi.az,pitch:Mi.pitch};goal={...this.now};color=new bt("#ffbf7a");hue=new bt("#ffbf7a");raf=0;last=0;slow=0;gone=!1;shape;size(){const{box:t,canvas:e}=this,i=Math.min(2,Math.max(1.6,window.devicePixelRatio||1)),s=Math.min(1700,Math.round(e.clientWidth*i)),r=Math.round(s*e.clientHeight/(e.clientWidth||1));if(!s||!r||this.gone)return;this.renderer.setSize(s,r,!1);const o=s/(1+rl*2),a=o/t.w;this.room.camera.setViewOffset(a,a,t.x*a-o*rl,t.y*a-o/this.shape*rl,s,r),this.draw()}light(t,e,i){this.goal.sun=t,this.goal.lit=e,i&&this.hue.set(i),this.wake()}turn(t){this.goal.az=Mi.az+(t?Math.max(-.62,Math.min(.62,t.az)):0),this.goal.pitch=Mi.pitch+(t?Math.max(-.3,Math.min(.38,t.pitch)):0),this.wake()}wake(){!this.raf&&!this.gone&&(this.last=0,this.raf=requestAnimationFrame(this.step))}step=t=>{if(this.raf=0,this.gone)return;const e=this.last?t-this.last:16;if(this.last&&(this.slow=e>90?this.slow+1:0,this.slow>9)){this.hooks.onGiveUp();return}this.last=t;const i=1-Math.exp(-Math.min(e,60)/130);let s=!1;for(const r of["sun","lit","az","pitch"]){const o=this.goal[r]-this.now[r];Math.abs(o)<.0012?this.now[r]=this.goal[r]:(this.now[r]+=o*i,s=!0)}Math.abs(this.hue.r-this.color.r)+Math.abs(this.hue.g-this.color.g)+Math.abs(this.hue.b-this.color.b)>.01&&(this.color.lerp(this.hue,i),s=!0),this.draw(),s&&(this.raf=requestAnimationFrame(this.step))};draw(){this.room.light(this.now.sun,this.now.lit,`#${this.color.getHexString()}`),this.room.look(this.now.az,this.now.pitch),this.renderer.render(this.room.scene,this.room.camera)}dispose(){this.gone=!0,cancelAnimationFrame(this.raf),this.room.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}}const c0=27,Yd=30.5,la=1.6,Lo=Math.tan(c0*Math.PI/360),Ls=Math.tan(Yd*Math.PI/360),Uh=2.162,Fh=(n,t,e)=>n+(t-n)*e;function $d(n){const t=new re().fromArray(n).invert(),e=(c,h,f)=>new N(c,h,f).applyMatrix4(t),i=e(0,0,-1),s=e(0,0,.9).sub(i).normalize(),r=e(1,1,-1),o=e(1,1,.9).sub(r).normalize(),a=i.clone().sub(r),l=s.dot(o);return{dir:s,eye:i.addScaledVector(s,(l*o.dot(a)-s.dot(a))/(1-l*l))}}function O_(n,t){const{dir:e,eye:i}=$d(n),s=(.4-i.y)/e.y,r=i.clone().addScaledVector(e,s),o=Math.atan2(i.x-r.x,i.z-r.z),a=(Math.round((o+.42)/(Math.PI/2))%4+4)%4,{drop:l,lot:c,top:h,x:f,z:d}=t,u=(c.x0+c.x1)/2,m=(c.z0+c.z1)/2,S=h+l,v=S>4,p=[new N(f,0,c.z1-1),new N(c.x1-1,0,d),new N(f,0,c.z0+1),new N(c.x0+1,0,d)][a],_=v?Math.max(s*1.42,(S+7)/2/Ls*1.08,(Math.hypot(t.w,t.d)+6)/2/Ls/la*1.2):s*1.42,M=v?Math.max(s*4.1,_*1.75):s*4.1;p.y=v?(h-l)/2-S*.12:-l;const g=[{aim:r,dist:s,pol:Math.acos(-e.y)},{aim:new N(f*.62+u*.38,v?(h-l)/2:1.1,d*.62+m*.38),dist:_,pol:S>6?1.1:.98},{aim:p,dist:M,pol:.9}];return{az:o,eye:i,pose:w=>{const x=w<1?0:1,b=Math.min(1,w-x),A=g[x],R=g[x+1],P=A.aim.clone().lerp(R.aim,b),I=Math.exp(Fh(Math.log(A.dist),Math.log(R.dist),b)),z=Fh(A.pol,R.pol,b);return{aim:P,az:o,dist:I,pol:z,eye:new N(P.x+I*Math.sin(z)*Math.sin(o),P.y+I*Math.cos(z),P.z+I*Math.sin(z)*Math.cos(o))}},side:a}}function z_(n,t=la,e=Yd){const i=new Qe(e,t,n.dist*.2,n.dist*5);return i.position.copy(n.eye),i.lookAt(n.aim),i.updateMatrixWorld(),i}const k_=(n,t,e,i,s)=>{const r=Math.hypot(t[0]-n[0],t[1]-n[1]),o=(t[0]-n[0])/r,a=(t[1]-n[1])/r,l=a,c=-o;return{l:r,run:e,rise:i,hip:s,long:Math.hypot(e,i),at:(h,f,d,u=0)=>{const m=u/Math.hypot(e,i);return[n[0]+o*h+l*f-l*i*m,d+f/e*i+e*m,n[1]+a*h+c*f-c*i*m]}}};function B_({d:n,w:t,x:e,z:i},s,r,o){const a=e-s,l=e+t+s,c=i-s,h=i+n+s,f=Math.min(l-a,h-c)/2,d=f*r,u=l-a>=h-c,m=[a,h],S=[l,h],v=[l,c],p=[a,c];return{rise:d,run:f,wide:u,l:a,r:l,n:c,s:h,faces:[[m,S,u],[S,v,!u],[v,p,u],[p,m,!u]].filter(([,,_])=>_||!0).map(([_,M])=>k_([..._],[...M],f,d,!0))}}const Oh=3,ol="varying vec2 s;void main(){s=position.xy;gl_Position=vec4(position.xy,0.,1.);}",q0=`uniform highp usampler2D d;uniform vec2 q;
float inv(ivec2 i,ivec2 m){uint v=texelFetch(d,clamp(i,ivec2(0),m),0).r;return v==0u?1e-4:q.x+float(v-1u)*q.y;}
float far(vec2 u){ivec2 z=textureSize(d,0);vec2 p=clamp(u,0.,1.)*vec2(z)-.5;ivec2 i=ivec2(floor(p)),m=z-1;vec2 f=p-vec2(i);vec4 w=vec4(inv(i,m),inv(i+ivec2(1,0),m),inv(i+ivec2(0,1),m),inv(i+ivec2(1,1),m));
float lo=min(min(w.x,w.y),min(w.z,w.w)),hi=max(max(w.x,w.y),max(w.z,w.w));if(hi-lo>.006*hi){vec2 r=mix(w.xz,w.yw,step(.5,f.x));return 1./mix(r.x,r.y,step(.5,f.y));}return 1./mix(mix(w.x,w.y,f.x),mix(w.z,w.w,f.x),f.y);}
`,G_=`varying vec2 s;uniform sampler2D t;uniform mat4 vp,back,now;uniform vec3 eye;uniform float a,strict,top,ground,bare,ahead,below;uniform vec4 keep;${q0}
float over(vec3 p,out vec2 u){vec4 c=vp*vec4(p,1.);u=c.xy/c.w*.5+.5;return c.w-far(u);}
void main(){vec4 f=back*vec4(s,1.,1.);vec3 dir=normalize(f.xyz/f.w-eye);float a0=max((top-eye.y)/dir.y,0.),a1=dir.y<-.001?(ground-.05-eye.y)/dir.y:5000.;vec2 u;float prev=a0,best=-1.;bool behind=false;
for(int i=1;i<=STEPS;i++){float k=mix(a0,a1,float(i)/float(STEPS));float o=over(eye+dir*k,u);if(o>0.){if(!behind){float lo=prev,hi=k;for(int j=0;j<9;j++){float m=.5*(lo+hi);if(over(eye+dir*m,u)>0.)hi=m;else lo=m;}if(over(eye+dir*hi,u)<.3){best=hi;break;}behind=true;}}else behind=false;prev=k;}
bool lost=best<0.;vec3 p=eye+dir*(lost?a1:best);over(p,u);vec2 e=min(u,1.-u);float good=p.y>below?0.:strict>.5?smoothstep(0.,.03,min(e.x,e.y)):1.;if(strict>.5&&lost&&!(p.x>keep.x&&p.x<keep.y&&p.z>keep.z&&p.z<keep.w))good=0.;
if(bare>.5&&p.y<ground+.05)good=0.;float out_=strict>.5?0.:clamp(max(max(-u.x,u.x-1.),max(-u.y,u.y-1.)),0.,1.);
vec4 c=out_>0.?textureLod(t,clamp(u,.01,.99),min(9.,4.+out_*60.)):textureGrad(t,u,dFdx(s)*.5,dFdy(s)*.5);float k=a*good;if(k*c.a<.002)discard;gl_FragColor=c*k;vec4 n=now*vec4(p-dir*ahead,1.);gl_FragDepth=clamp(n.z/n.w*.5+.5,0.,1.);}`,H_=`varying vec3 w;uniform sampler2D t;uniform mat4 vp;uniform float a,low;uniform vec3 plain;${q0}
void main(){vec3 p=w;p.y=min(p.y,low);vec4 c=vp*vec4(p,1.);vec2 u=c.xy/c.w*.5+.5;gl_FragColor=vec4(mix(texture2D(t,u).rgb,plain,smoothstep(.12,.35,c.w-far(u))),a);}`,V_=`varying vec2 s;uniform sampler2D t;uniform vec3 k,eye,ahead;uniform mat4 back;uniform vec4 win[24];uniform int many;${q0}
void main(){vec2 u=s*.5+.5;float g=1.;if(many>0){vec4 f=back*vec4(s,1.,1.);vec3 dir=normalize(f.xyz/f.w-eye);vec3 p=eye+dir*far(u)/dot(dir,ahead);float n=0.,m=1e-9;for(int i=0;i<24;i++){if(i>=many)break;vec3 r=p-win[i].xyz;float w=1./(dot(r,r)+.05);w*=w;n+=w*win[i].w;m+=w;}g=n/m;}
gl_FragColor=vec4(pow(texture2D(t,u).rgb,vec3(2.6))*k*g,1.);}`;class cM extends Wd{constructor(t,e,i){const s={light:!0,sharp:4,renderer:void 0,still:i.still,around:()=>!0,house:i.house,outdoors:()=>[],wake:()=>this.wake(),onGoing:i.onGoing,onStop:i.onStop,onAround:()=>{}};super(i.spec,s),this.stage=t,this.render=e,this.options=i;const{block:r,shell:o,shots:a}=e,{canvas:l}=this,c=new ga({canvas:l,alpha:!0,antialias:!0,powerPreference:"high-performance"});this.gl=s.renderer=c,c.toneMapping=as,c.toneMappingExposure=1.05,c.shadowMap.enabled=!0,c.shadowMap.type=Is,c.shadowMap.autoUpdate=!1,c.setClearColor(0,0),Object.assign(l.style,{position:"absolute",left:"0",top:"0",width:"100%",height:"100%",pointerEvents:"none",opacity:"0",transition:i.still()?"":"opacity .5s"}),l.addEventListener("webglcontextlost",this.lost),this.way=O_(a.open.matrix,r),this.quad.frustumCulled=!1;const h=e.wide,f=Math.round(h*e.h/e.w);this.sum=new cn(h,f,{type:Mn,depthBuffer:!1});const d={depthTest:!1,depthWrite:!1,toneMapped:!1};this.add=new ke({...d,transparent:!0,blending:Ar,blendSrc:zo,blendDst:zo,uniforms:{t:{value:null},d:{value:null},q:{value:null},k:{value:new N},eye:{value:null},ahead:{value:null},back:{value:null},win:{value:Array.from({length:24},()=>new ze)},many:{value:0}},vertexShader:ol,fragmentShader:V_}),this.end=new ke({...d,uniforms:{t:{value:this.sum.texture},ex:{value:1}},vertexShader:ol,fragmentShader:`varying vec2 s;uniform sampler2D t;uniform float ex;${i.agx}
void main(){vec3 c=agx(texture2D(t,s*.5+.5).rgb*ex);c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)-.5)/255.;gl_FragColor=vec4(clamp(c,0.,1.),1.);}`}),this.open=new Pn(i.open()),this.open.premultiplyAlpha=!0,this.open.minFilter=Un,this.open.anisotropy=8;const u={open:3,roof:Math.max(14-r.drop,r.top+5),street:Math.max(14-r.drop,r.top+5),empty:Math.max(14-r.drop,1)};for(const _ of["empty","open","roof","street"]){const M=a[_],g=new re().fromArray(M.matrix),{dir:y,eye:w}=$d(M.matrix),x=new Wi(e.far.get(_),M.w,M.h,ha,ks);x.internalFormat="R16UI",x.minFilter=x.magFilter=Je,x.unpackAlignment=2,x.needsUpdate=!0;const b=_==="open"?void 0:new cn(h,f,{depthBuffer:!1,generateMipmaps:!0,minFilter:Un,anisotropy:8}),A=new Tt(M.low,M.step),R=new ke({transparent:!0,toneMapped:!1,premultipliedAlpha:!0,blending:Ar,blendSrc:zo,blendDst:d0,defines:{STEPS:Math.round(64+Math.min(48,(r.top+r.drop)*1.6))},uniforms:{t:{value:b?b.texture:this.open},d:{value:x},q:{value:A},vp:{value:g},back:{value:new re},now:{value:new re},eye:{value:new N},a:{value:1},strict:{value:_==="street"?0:1},top:{value:u[_]},ground:{value:_==="open"&&!r.drop?-.3:e.ground},bare:{value:0},below:{value:1e4},ahead:{value:_==="open"?.05:0},keep:{value:new ze}},vertexShader:ol,fragmentShader:G_}),P=e.layers.filter(I=>I.name.startsWith(`${_}.`)&&e.images.has(I.name)).map(I=>{const z=new ln(e.images.get(I.name));return z.flipY=!1,z.generateMipmaps=!1,z.minFilter=mn,z.format=Fn,z.needsUpdate=!0,{name:I.name.split(".")[1],top:I.top,map:z}});this.shots[_]={vp:g,far:x,q:A,look:R,eye:w,ahead:y,back:g.clone().invert(),out:b,layers:P}}r.drop||this.shots.empty.look.uniforms.keep.value.set(r.lot.x0-3,r.lot.x1+3,r.lot.z0-4,r.lot.z1+1);const{roof:m}=this.shots,S=(_,M)=>new ke({side:Ve,transparent:!0,toneMapped:!1,uniforms:{t:{value:m.out.texture},d:{value:m.far},q:{value:m.q},vp:{value:m.vp},by:{value:1},a:{value:1},low:{value:_},plain:{value:new bt}},vertexShader:`varying vec3 w;uniform float by;void main(){w=position;vec3 p=position;${M}gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:H_});this.walls=S(1.8,"p.y*=by;"),this.lid=S(1e3,"p.y+=by;");const v=(_,M,g,y,w,x,b,A)=>{const R=new Ne(y-g,x-w,A-b);R.translate((g+y)/2,(w+x)/2,(b+A)/2),_.add(new pt(R,M))},p=[Math.sin(this.way.az),Math.cos(this.way.az)];for(const[_,M,g,y,w,x]of o.walls)w*p[0]+x*p[1]>.12&&v(this.rising,this.walls,Math.min(_,g)-.08,Math.max(_,g)+.08,0,Uh,Math.min(M,y)-.08,Math.max(M,y)+.08);if(o.garage){const[_,M,g]=o.garage;v(this.rising,this.walls,_-g-.3,_+g+.3,0,Uh,M-.14,M+.04)}for(const[_,M,g,y,w,x]of o.boxes)v(this.falling,this.lid,_,M,g,y,w,x);for(const _ of o.roofs){const M=B_(_,o.over,o.pitch),g=[];for(const w of M.faces){const x=[[0,0],[w.l,0],[w.l-w.run,w.run],[w.run,w.run]].map(([b,A])=>w.at(b,A,_.y,.04));g.push(...x[0],...x[1],...x[2],...x[0],...x[2],...x[3])}const y=new Pe;y.setAttribute("position",new Kt(g,3)),this.falling.add(new pt(y,this.lid)),v(this.falling,this.lid,M.l-.1,M.r+.1,_.y-.09,_.y+.03,M.n-.1,M.s+.1)}for(const _ of[this.rising,this.falling])_.traverse(M=>{M.frustumCulled=!1});t.insertBefore(l,t.firstElementChild?.nextSibling??null),this.watcher=new ResizeObserver(()=>{this.fresh=!0,this.wake()}),this.watcher.observe(t),this.since=performance.now(),this.touch(),this.wake()}stage;render;options;canvas=document.createElement("canvas");gl;camera=new Qe(c0,1,1,160);way;shots={};sum;open;quad=new pt(new je(2,2));all=new $s(-1,1,1,-1,-1,1);add;end;walls;lid;rising=new Jn;falling=new Jn;size={w:1,h:1};free={x:0,y:0,w:1,h:1};aimed={...this.free};shift={x:0,y:0};hour={ex:1,day:1,tones:{}};lit=new Set;dim=!0;fresh=!0;raf=0;last=0;gone=!1;coarse=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches;crisp=!0;watcher;away=!1;lost=t=>{t.preventDefault(),this.options.onLost()};setHour(t,e){this.hour=t,this.lit=e,this.dim=!0,this.wake()}setFree(t,e){const i={x:e.left,y:e.top,w:Math.max(40,t.w-e.left-e.right),h:Math.max(40,t.h-e.top-e.bottom)};(this.free.w===1||!this.on)&&(this.free={...i}),this.aimed=i,this.wake()}setAway(t){this.away=t,t||this.wake()}wake(){!this.raf&&!this.gone&&!this.away&&(this.last=0,this.raf=requestAnimationFrame(this.tick))}get on(){return this.level>1.0005||this.goal>1}get there(){return!0}go(t){this.touch(),this.held=!1,this.goal=Math.min(t,Oh),this.tell(),this.wake()}pull(t){this.touch(),this.held||(this.held=!0,this.from=gr(this.goal)),this.goal=Fe(this.goal+t*1.15,1,Oh),t<0&&this.goal<=1&&(this.back=performance.now()),window.clearTimeout(this.settling),this.settling=window.setTimeout(this.settle,260),this.tell(),this.wake()}tick=t=>{if(this.raf=0,this.gone||this.away)return;const e=this.last?Math.min(.06,(t-this.last)/1e3):.016;this.last=t;const i=this.step(e);this.fit(i),this.stand(),this.paint(),this.options.onFrame(),this.canvas.style.opacity!=="1"&&(this.canvas.style.opacity="1"),i?this.raf=requestAnimationFrame(this.tick):this.crisp||(this.raf=requestAnimationFrame(this.tick))};step(t){const e=this.options.still(),i=this.free,s=this.aimed,r=e?1:1-Math.exp(-t*6);let o=!1;for(const l of["x","y","w","h"]){const c=s[l]-i[l];Math.abs(c)<.5?i[l]=s[l]:(i[l]+=c*r,o=!0)}return this.follow(t,e)||o&&this.on}fit(t){const e=this.stage.clientWidth||1,i=this.stage.clientHeight||1,s=t&&this.coarse?11e5:this.coarse?22e5:34e5,r=Math.min(window.devicePixelRatio||1,2,Math.sqrt(s/(e*i)));this.crisp=!t||!this.coarse,!(!this.fresh&&this.size.w===e&&this.size.h===i&&Math.abs(this.gl.getPixelRatio()-r)<.01)&&(this.fresh=!1,this.size={w:e,h:i},this.gl.setPixelRatio(r),this.gl.setSize(e,i,!1))}stand(){const{free:t,level:e,size:i,way:s}=this,{block:r}=this.render,{h:o,w:a}=i,l=t.x+t.w/2,c=t.y+t.h/2;this.shift={x:.5-l/a,y:.5-c/o};const h=s.pose(Math.min(2,e-1)),f=this.options.view(),d=z_(s.pose(1),1,c0);let u=9,m=-9,S=9,v=-9;for(const O of[-.5,.5])for(const G of[-.5,.5])for(const H of[-r.drop,r.top+1]){const et=new N(r.x+O*(r.w+1),H,r.z+G*(r.d+1)).project(d);u=Math.min(u,et.x*Lo),m=Math.max(m,et.x*Lo),S=Math.min(S,et.y*Lo),v=Math.max(v,et.y*Lo)}const p=Math.min(t.w/(m-u),t.h/(v-S)),_=Math.max(Math.max(l,a-l)/(Ls*la),Math.max(c,o-c)/Ls)*1.04,M=Math.min(Math.max(p*.74,_),p*.96),g=Math.max(Math.max(l,a-l)/(Ls*la),Math.max(c,o-c)/Ls)*1.01,y=[{f:f.f,x:f.x,y:f.y},{f:M,x:l-M*(u+m)/2,y:c+M*(S+v)/2},{f:g,x:l,y:c}],w=e<2?0:1,x=Fe(e-1-w),b=y[w],A=y[w+1];let R=Math.exp(de(Math.log(b.f),Math.log(A.f),x)),P=de(b.x,A.x,x),I=de(b.y,A.y,x);const z=h;this.mid.copy(h.aim),this.dist=h.dist;const{camera:L}=this;L.fov=Math.atan(o/2/R)*360/Math.PI,L.position.copy(z.eye),L.lookAt(this.mid),L.near=Math.max(.8,this.dist*.2),L.far=this.dist*5+900,L.setViewOffset(a,o,a/2-P,o/2-I,a,o),L.updateMatrixWorld()}light(){if(!this.dim)return;this.dim=!1,this.open.needsUpdate=!0;const{add:t,all:e,end:i,gl:s,hour:r,quad:o,render:a,sum:l}=this,{windows:c}=a,h=t.uniforms.win.value;c.slice(0,24).forEach(([d,u,m,S],v)=>h[v].set(d,u,m,this.lit.has(S)?1:0));const f=s.autoClear;s.autoClear=!1;for(const d of["empty","roof","street"]){const{ahead:u,back:m,eye:S,far:v,layers:p,out:_,q:M}=this.shots[d];s.setRenderTarget(l),s.setClearColor(0,1),s.clear(),o.material=t,Object.assign(t.uniforms.eye,{value:S}),t.uniforms.ahead.value=u,t.uniforms.back.value=m,t.uniforms.d.value=v,t.uniforms.q.value=M;for(const g of p){const y=r.tones[g.name];!y||Math.max(...y)*g.top<1e-6||(t.uniforms.t.value=g.map,t.uniforms.k.value.set(y[0],y[1],y[2]).multiplyScalar(g.top),t.uniforms.many.value=g.name==="inside"?Math.min(24,c.length):0,s.render(o,e))}o.material=i,i.uniforms.ex.value=r.ex,s.setRenderTarget(_),s.render(o,e)}s.setRenderTarget(null),s.setClearColor(0,0),s.autoClear=f}paint(){this.light();const{gl:t}=this;t.autoClear=!1,t.setRenderTarget(null),t.setClearColor(0,0),t.clear(),this.pictures_(),t.autoClear=!0}pictures_(){const{all:t,camera:e,falling:i,gl:s,hour:r,lid:o,quad:a,rising:l,shots:c,walls:h}=this,f=this.level-1,d=new re().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),u=d.clone().invert(),m=(M,g)=>{if(g<.002)return;const{uniforms:y}=M.look;y.back.value.copy(u),y.now.value.copy(d),y.eye.value.copy(e.position),y.a.value=g,a.material=M.look,s.render(a,t)};if(m(c.street,1),s.clearDepth(),f>1){m(c.roof,1-ne(1.12,1.9,f));return}const S=ne(.12,.6,f),v=ne(.3,.9,f),p=ne(.86,1,f),_=.12+.63*r.day;if(m(c.empty,1),this.render.block.drop){const{below:M}=c.roof.look.uniforms;M.value=-.35,m(c.roof,ne(.08,.5,f)),M.value=1e4}m(c.open,1),h.uniforms.plain.value.setRGB(_,_*.97,_*.92),o.uniforms.plain.value.setRGB(_*.6,_*.58,_*.55),S>.001&&(h.uniforms.by.value=de(.1,1,S),s.render(l,e)),v>.001&&p<1&&(o.uniforms.by.value=(1-v)*5.5,o.uniforms.a.value=ne(0,.55,v),s.render(i,e)),p>0&&(s.clearDepth(),m(c.roof,p))}project(t,e,i){const s=new N(t,e,i).project(this.camera);return{x:(s.x*.5+.5)*this.size.w,y:(.5-s.y*.5)*this.size.h}}marksHere(){if(!this.on)return null;const{level:t,render:e,size:i}=this,{block:s,spots:r}=e,o=c=>this.project(c[0],c[1],c[2]),a=s.top+s.drop>6,l=o(a?[s.x,1.3,s.z+s.d/2]:[s.x,s.top+2.4,s.z]);return{closed:t>1.12,here:{...l,show:a?ne(1.75,2,t):ne(2.6,2.95,t)},pin:{x:0,y:0,show:0},energy:a?0:ne(1.75,2,t)*(1-ne(2.25,2.6,t)),spots:{solar:o(r.solar),house:o(r.house),battery:o(r.battery),grid:o(r.grid)}}}dispose(){this.gone=!0,cancelAnimationFrame(this.raf),window.clearTimeout(this.settling),this.watcher.disconnect(),this.fade.geometry.dispose(),this.fade.material.dispose(),this.canvas.removeEventListener("webglcontextlost",this.lost);for(const{far:t,layers:e,look:i,out:s}of Object.values(this.shots)){t.dispose(),i.dispose(),s?.dispose();for(const{map:r}of e)r.dispose()}for(const t of this.render.images.values())t.close();for(const t of[this.rising,this.falling])t.traverse(e=>{e.geometry?.dispose()});for(const t of[this.sum,this.open,this.add,this.end,this.walls,this.lid,this.quad.geometry])t.dispose();this.gl.dispose(),this.gl.forceContextLoss(),this.canvas.remove()}}function W_(n,t){const{sin:e,PI:i}=Math,s={},r=(p,_,M,g,y,w,x,b=.05)=>{const A=new pt(new Ze(y,w,x,5,Math.min(b,y/2.05,w/2.05,x/2.05)),p);return A.position.set(_,M,g),A},o=(p,_,M,g,y,w,x,b=40)=>{const A=new pt(new Ue(y,w,x,b),p);return A.position.set(_,M,g),A},a=(p,_,M,g,y,w,x=i*2)=>{const b=new pt(new Nn(y,w,14,48,x),p);return b.position.set(_,M,g),b},l=(p,_={})=>new qe({color:p,..._}),c=(p,_,M)=>{const g=document.createElement("canvas");g.width=p,g.height=_,M(g.getContext("2d"),p,_);const y=new Pn(g);return y.colorSpace=Xe,y.anisotropy=4,new Re({map:y,roughness:.8})},h=(p,_,M,g,y,w)=>{const x=new pt(new je(y,w),p);return x.position.set(_,M,g),x},f=(p,_,M,g,...y)=>{const w=new Ut;return w.add(...y),w.position.set(_,0,M),w.rotation.y=g,w.userData.move=()=>{},s[p]=w,w},d=n("#f6ecdd"),u=n("#e27d60"),m=n("#4a3d3a"),S=n("#f2bd5c",{roughness:.3,metalness:.2}),v=n("#aeb4c0",{roughness:.35,metalness:.35});{const p=new Re({color:"#ffd98a",emissive:"#ffb347",emissiveIntensity:1,roughness:.7,side:Ve}),_=l("#ffffff",{transparent:!0,depthWrite:!1});{const w=document.createElement("canvas");w.width=w.height=128;const x=w.getContext("2d"),b=x.createRadialGradient(64,64,8,64,64,64);b.addColorStop(0,"rgba(255,214,130,.75)"),b.addColorStop(.45,"rgba(255,200,105,.28)"),b.addColorStop(1,"rgba(255,200,105,0)"),x.fillStyle=b,x.fillRect(0,0,128,128),_.map=new Pn(w)}const M=new pt(new Ue(.3,.56,.62,48,1,!0),p);M.position.y=1.36;const g=h(_,0,1.3,-.4,2.1,2.1),y=f("light",1.35,0,0,o(u,0,.06,0,.36,.4,.12),o(d,0,.6,0,.055,.055,1),t(d,0,.3,0,.17),M,t(l("#fff2c8"),0,1.3,0,.17),g);y.userData.move=(w,x)=>{const b=Math.min(1,x/.45);p.emissiveIntensity=b*(.95+e(w*2.4)*.08),_.opacity=b*(.9+e(w*2.4)*.1),y.children[4].visible=b>.1}}{const p=l("#9fd0ee"),_=new ia({color:"#dff1fb",transparent:!0,opacity:.45,roughness:.08}),M=n("#fff6ea",{side:Ve,roughness:.95,clearcoat:0}),g=new Ut;g.position.set(.52,1,.06),g.add(h(_,-.5,0,0,.86,1.1),r(d,-.5,.6,0,1.02,.1,.08),r(d,-.5,-.6,0,1.02,.1,.08),r(d,-.96,0,0,.1,1.3,.08),r(d,-.04,0,0,.1,1.3,.08));const y=new pt(new je(.42,1.18,6,18),M),w=y.geometry.attributes.position.array.slice();y.position.set(-.3,1,.1);const x=f("window",1.42,-.25,-.25,h(p,0,1,-.06,1.1,1.26),t(l("#fff"),-.2,1.2,-.05,.16,.1,.01),t(l("#fff"),0,1.16,-.05,.2,.12,.01),r(d,0,1.68,0,1.3,.14,.24),r(d,0,.33,.04,1.42,.14,.36),r(d,-.6,1,0,.13,1.4,.2),r(d,.6,1,0,.13,1.4,.2),g,y);x.userData.move=(b,A)=>{g.rotation.y=A/.45*(1.5+e(b*1.3)*.12);const R=y.geometry.attributes.position;for(let P=0;P<R.count;P+=1){const I=w[P*3+1],z=(.59-I)/1.18;R.setZ(P,z*z*(.3+e(b*2.6-z*4)*.14)*(A/.45)+.02),R.setX(P,w[P*3]+z*e(b*2.1-z*3)*.05)}R.needsUpdate=!0}}{const p=new Ut;for(let g=0;g<4;g+=1){const y=t(n("#7cc1c9"),0,.26,0,.15,.27,.03),w=new Ut;w.rotation.z=g*i/2,y.rotation.y=.5,w.add(y),p.add(w)}p.add(t(S,0,0,.05,.1));const _=new Ut;_.position.y=1.28,_.add(a(d,0,0,.08,.6,.045),a(d,0,0,-.1,.6,.03),p,t(d,0,0,-.18,.2,.2,.2));for(let g=0;g<12;g+=1){const y=r(d,0,0,.13,1.18,.012,.012,.005);y.rotation.z=g*i/12,_.add(y)}const M=f("fan",1.42,-.1,-.55,o(d,0,.07,0,.4,.46,.14),o(d,0,.42,0,.06,.07,.6),_);M.userData.move=g=>{p.rotation.z=g*11,_.rotation.y=e(g*.8)*.3}}{const p=new Date,_=c(320,340,(g,y,w)=>{g.fillStyle="#fffaf0",g.fillRect(0,0,y,w),g.fillStyle="#e2634a",g.fillRect(0,0,y,84),g.textAlign="center",g.fillStyle="#fff",g.font="700 46px system-ui, sans-serif",g.fillText(new Intl.DateTimeFormat(document.documentElement.lang||void 0,{month:"short"}).format(p).replace(".","").toUpperCase(),y/2,59),g.fillStyle="#3b2f2c",g.font="700 188px system-ui, sans-serif",g.fillText(String(p.getDate()),y/2,274)}),M=f("calendar",1.36,0,-.22,r(d,0,.72,0,1.16,1.24,.12),h(_,0,.72,.066,1.06,1.12),a(v,-.3,1.34,0,.09,.028),a(v,.3,1.34,0,.09,.028));M.children[2].rotation.y=M.children[3].rotation.y=i/2,M.rotation.x=-.08,M.userData.move=g=>{M.rotation.z=e(g*2.2)*.02}}{const p=c(256,256,A=>{A.fillStyle="#fffaf0",A.fillRect(0,0,256,256),A.fillStyle="#4a3d3a";for(let R=0;R<12;R+=1)A.beginPath(),A.arc(128+Math.cos(R*i/6)*98,128+Math.sin(R*i/6)*98,R%3?5:10,0,7),A.fill()}),_=new pt(new D0(.47,48),p);_.position.set(0,.72,.2);const M=o(u,0,.72,0,.56,.56,.36);M.rotation.x=i/2;const g=new Ut,y=new Ut;g.position.set(0,.72,.225),y.position.set(0,.72,.215),g.add(r(m,0,.16,0,.045,.34,.02,.01)),y.add(r(m,0,.11,0,.06,.24,.02,.01)),y.rotation.z=1;const w=a(d,0,.72,.18,.51,.055),x=[-1,1].map(A=>{const R=new pt(new li(.22,28,14,0,i*2,0,i/2),S);return R.position.set(A*.36,1.2,0),R.rotation.z=-A*.62,R}),b=f("remind",1.36,.05,-.2,M,_,w,g,y,...x,t(m,0,1.36,0,.07),r(m,-.34,.15,0,.11,.34,.11),r(m,.34,.15,0,.11,.34,.11));b.children[8].rotation.z=-.5,b.children[9].rotation.z=.5,b.userData.move=(A,R)=>{const P=A%2.2<1&&R>.1?1:0;b.rotation.z=P*e(A*46)*.045,g.rotation.z=-A*.5,b.children[7].position.x=P*e(A*46)*.12}}{const p=f("todo",1.34,0,-.22,r(n("#b98052",{roughness:.7}),0,.82,0,1.06,1.5,.08),r(n("#fffaf0"),0,.77,.05,.9,1.26,.03,.02),r(v,0,1.52,.07,.42,.16,.12)),_=[];for(let M=0;M<4;M+=1){const g=1.2-M*.28;p.add(r(n("#e7dccb"),.12,g,.075,M%2?.42:.52,.06,.02,.02),r(n(M<2?"#6fae7d":"#e7dccb"),-.3,g,.078,.16,.16,.03,.04));const y=new Ut;y.position.set(-.31,g-.01,.105);const w=r(d,-.03,-.015,0,.025,.07,.02,.01),x=r(d,.02,.005,0,.025,.12,.02,.01);w.rotation.z=.75,x.rotation.z=-.7,y.add(w,x),p.add(y),_.push(y)}p.rotation.x=-.1,p.userData.move=(M,g)=>{_.forEach((y,w)=>{y.visible=w<2||g<.3-w*.05,w>1&&p.children[4+w*3].material.color.set(y.visible?"#6fae7d":"#e7dccb")})}}{const p=l("#ff5a45"),_=f("battery",1.34,0,-.1,o(new ia({color:"#eef1f6",transparent:!0,opacity:.42,roughness:.12}),0,.74,0,.4,.4,1.1),o(m,0,.13,0,.43,.43,.14),o(m,0,1.32,0,.43,.43,.12),o(v,0,1.44,0,.16,.16,.13),o(p,0,.32,0,.34,.34,.2));_.userData.move=M=>{p.color.set("#ff5a45").multiplyScalar(.72+.28*e(M*4))}}{const p=n("#5f9d78"),_=n("#4c8564"),M=new Ut;M.position.set(0,1.18,-.36),M.add(r(_,0,.05,.38,.98,.12,.86),r(_,0,.1,.82,.34,.07,.1));const g=new pt(new Ue(.62,.5,1.05,4,1),p);g.rotation.y=i/4,g.position.y=.66;const y=new Ut;y.add(g),y.scale.z=.86;const w=f("bin",1.36,0,-.25,y,M,...[-1,1].map(x=>{const b=o(m,x*.4,.15,-.26,.15,.15,.1);return b.rotation.z=i/2,b}),r(d,0,.72,.415,.3,.3,.02,.01));w.children[4].rotation.set(-.09,0,i/4),w.userData.move=x=>{M.rotation.x=-.18-Math.max(0,e(x*2.4))*.3}}{const p=n("#8aa65a",{roughness:.7}),_=[],M=f("plant",1.32,0,0,o(u,0,.32,0,.42,.3,.6),a(u,0,.62,0,.42,.06),o(n("#6b4a35",{roughness:1,clearcoat:0}),0,.6,0,.39,.39,.06));M.children[1].rotation.x=i/2;for(let g=0;g<7;g+=1){const y=new Ut;y.position.y=.62,y.rotation.y=g*.9;const w=new F0(new N(0,0,0),new N(.1,.62+g%3*.12,0),new N(.46,.34+g%3*.16,0)),x=new pt(new Hs(w,20,.022,8),p),b=t(p,.52,.27+g%3*.16,0,.19,.1,.05);b.rotation.z=-1,y.add(x,b),M.add(y),_.push(y)}M.userData.move=g=>{_.forEach((y,w)=>{y.rotation.z=-.06+e(g*1.4+w)*.035})}}{const p=n("#e2694c",{roughness:.25}),_=new Ut;_.add(r(p,0,.36,0,1.24,.34,.66,.15),r(p,-.04,.62,0,.74,.36,.56,.16),r(n("#cfe6f2",{roughness:.1}),-.04,.64,0,.62,.22,.58,.08),r(n("#cfe6f2",{roughness:.1}),-.04,.64,0,.77,.21,.44,.08),t(l("#fff0c0"),.6,.4,.2,.06),t(l("#fff0c0"),.6,.4,-.2,.06));for(const y of[-.36,.36])for(const w of[-.31,.31]){const x=o(m,y,.19,w,.18,.18,.12);x.rotation.x=i/2;const b=o(v,y,.19,w*1.18,.08,.08,.04);b.rotation.x=i/2,_.add(x,b)}const M=new pt(new Hs(new fa([[-.5,.45,.34],[-.62,.1,.55],[-.2,.04,.72],[.3,.05,.7]].map(y=>new N(...y))),40,.028,8),n("#5fae7d")),g=f("car",1.4,0,-.45,_,M,r(n("#5fae7d"),.38,.07,.69,.2,.11,.12));g.scale.setScalar(1.15),g.userData.move=y=>{_.rotation.z=e(y*1.6)*.012}}{const p=l("#ff6a4a"),_=new Ut;_.add(o(d,0,.17,0,.56,.58,.24),o(v,0,.3,0,.5,.54,.04),o(u,0,.35,-.12,.17,.19,.1),t(p,0,.32,.36,.07,.04,.07),r(m,0,.14,.52,.6,.12,.14));const M=f("robot",1.32,.25,-.15,_,r(n("#8fb3c9",{roughness:.95,clearcoat:0}),.46,.06,.5,.5,.1,.3));M.scale.setScalar(1.12),M.userData.move=g=>{const y=g%2<1.1?e(g*26)*.03:0;_.rotation.y=y,_.rotation.x=.62+y*.5,_.position.y=.34,p.color.set(g%.8<.4?"#ff6a4a":"#7c2f22")}}{const p=new Ut,_=n("#ffb84d",{emissive:"#ff9d2e",emissiveIntensity:.35});for(let g=0;g<10;g+=1){const y=new Ut;y.rotation.z=g*i/5;const w=new pt(new Pi(.055,.16,6,12),_);w.position.y=.66,y.add(w),p.add(y)}const M=f("sun",1.36,-.1,-.15,p,t(n("#ffd064",{emissive:"#ffab33",emissiveIntensity:.4}),0,0,0,.44,.44,.3));M.children.forEach(g=>{g.position.y=1.62}),M.userData.move=g=>{p.rotation.z=g*.35;const y=1+e(g*2)*.03;M.children[1].scale.multiplyScalar(y/(M.userData.was??1)),M.userData.was=y}}{const p=n("#e2694c"),_=f("party",1.36,0,-.35,r(n("#7cc1c9"),0,.4,0,.9,.78,.9,.07),r(n("#93d2d9"),0,.84,0,1,.2,1,.07),r(p,0,.42,0,.18,.8,.92,.02),r(p,0,.42,0,.92,.8,.18,.02),r(p,0,.85,0,.19,.22,1.02,.02),r(p,0,.85,0,1.02,.22,.19,.02),a(p,-.2,1.06,0,.17,.055),a(p,.2,1.06,0,.17,.055),t(p,0,.99,0,.09));_.children[6].rotation.y=.5,_.children[7].rotation.y=-.5,_.userData.move=M=>{_.children[1].rotation.z=e(M*9)*.012}}{const p=new Ai;p.absarc(0,0,.56,.9,5.4,!1),p.absarc(.28,0,.46,5.05,1.23,!0);const _=new pt(new Ri(p,{depth:.12,bevelEnabled:!0,bevelSize:.05,bevelThickness:.06,bevelSegments:5,curveSegments:40}),n("#ffe2a0",{emissive:"#ffc861",emissiveIntensity:.45}));_.position.set(0,1.55,-.06),_.rotation.z=-.3;const M=new Ai;for(let x=0;x<10;x+=1){const b=x%2?.06:.14,A=x*i/5+i/2;M[x?"lineTo":"moveTo"](Math.cos(A)*b,Math.sin(A)*b)}const g=new Ri(M,{depth:.04,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02}),y=[[.3,1.56],[.62,1.2]].map(([x,b])=>{const A=new pt(g,n("#fff0c4",{emissive:"#ffd98a",emissiveIntensity:.5}));return A.position.set(x,b,.05),A}),w=f("bed",1.34,-.1,-.1,_,...y);w.userData.move=x=>{_.position.y=1.55+e(x*1.1)*.05,y.forEach((b,A)=>{b.rotation.z=e(x*1.4+A*2)*.3,b.scale.setScalar(.85+e(x*2.3+A*2)*.18)})}}return s}const Sn={turn:.24,armR:1.4,armL:.45},Y0={light:{...Sn,smile:.35,brow:.5,look:[.9,.35]},window:{...Sn,smile:-.35,mouth:.12,brow:-.7,look:[.9,.1],sad:.4},fan:{...Sn,smile:.5,mouth:.4,open:.62,blush:1,look:[.9,0],armR:.8,armL:.8},calendar:{...Sn,smile:.8,brow:.6,look:[.9,-.1]},remind:{...Sn,smile:.7,mouth:.5,brow:.8,look:[.7,0],armR:1.9,armL:1.6},todo:{...Sn,smile:.8,brow:.4,look:[.9,-.1]},battery:{...Sn,smile:-.2,brow:-.6,open:.6,look:[.9,-.2],sad:.5},bin:{...Sn,smile:.6,brow:.4,look:[.9,-.2]},plant:{...Sn,smile:-.3,brow:-.8,look:[.9,-.2],sad:.6},car:{...Sn,smile:.2,brow:-.4,look:[.9,-.5]},robot:{...Sn,smile:-.5,mouth:.2,brow:-.9,look:[.8,-.8],sad:.6},sun:{...Sn,smile:1,mouth:.6,blush:1,look:[.5,.5],armR:2.1,armL:1.9},party:{...Sn,smile:1,mouth:.9,joy:1,blush:1,armR:2.4,armL:2.4,jump:1},bed:{...Sn,smile:.35,mouth:.45,open:.36,night:.6,look:[.3,-.1],armR:1.2,armL:.2,lean:.03}},{cos:Or,sin:pe,PI:be,sqrt:Zd,max:Oe,min:wr,exp:Er}=Math,rs=(n,t=0,e=1)=>wr(e,Oe(t,n)),Fs=({w:n,h:t,k:e=0,tip:i=0})=>s=>{const r=Or(s),o=Oe(0,r);return[n*pe(s)*(1+e*r)*(1-i*o*o),t+t*r+i*t*.9*o**6]};function Os(n,t=72,e=56){const i=new li(1,t,e),s=i.attributes.position,r=i.attributes.normal,o=i.attributes.uv;for(let a=0;a<s.count;a+=1){const l=rs((1-o.getY(a))*be,.001,be-.001),c=o.getX(a)*be*2,[h,f]=n(l),[d,u]=n(l+.004),[m,S]=n(l-.004);let v=-(u-S),p=d-m;const _=Math.hypot(v,p)||1;v/=_,p/=_,s.setXYZ(a,-h*Or(c),f,h*pe(c)),r.setXYZ(a,-v*Or(c),p,v*pe(c))}return i}function Jd(n,t,e){let i=.01,s=be-.01;for(let o=0;o<26;o+=1){const a=(i+s)/2;n(a)[1]>e?i=a:s=a}const r=n(i)[0];return Zd(Oe(4e-4,r*r-t*t))}class Wr{constructor(t,e,{w:i,h:s,y:r}){this.style=t,this.c=document.createElement("canvas"),this.c.width=1024,this.c.height=640,this.q=this.c.getContext("2d"),this.t=new Pn(this.c),this.t.colorSpace=Xe,this.t.anisotropy=4;const o=new je(i,s,80,50),a=o.attributes.position;for(let l=0;l<a.count;l+=1){const c=a.getX(l),h=a.getY(l)+r;a.setXYZ(l,c,h,e(c,h)+(t.off??.02))}this.mesh=new pt(o,new qe({map:this.t,transparent:!0,depthWrite:!1,toneMapped:!1})),this.mesh.renderOrder=5,this.was=""}draw(t){const e=[t.open,t.joy,t.sleep,t.lx,t.ly,t.brow,t.smile,t.mouth,t.blush].map(u=>u.toFixed(2)).join();if(e===this.was)return;this.was=e;const{q:i,style:s}=this,{dx:r,ey:o,rx:a,ry:l,my:c}=s;i.clearRect(0,0,1024,640),i.lineCap=i.lineJoin="round";for(const u of[-1,1]){const m=512+u*r,S=[t.lx*15,-t.ly*13],v=i.createRadialGradient(m+u*a*1.05,o+l*1.25,0,m+u*a*1.05,o+l*1.25,78);v.addColorStop(0,s.cheek),v.addColorStop(1,s.cheek.replace(/[\d.]+\)$/,"0)")),i.globalAlpha=rs(.45+t.blush*.55),i.fillStyle=v,i.fillRect(m+u*a-100,o-10,200,260),i.globalAlpha=1;const p=t.sleep>.5?1:t.joy>.5?-1:0,_=rs(t.open,0,1.15);if(p||_<.12){i.strokeStyle=s.ink,i.lineWidth=24,i.beginPath();const g=p<0?-1:.62,y=o+(p<0?22:8);i.moveTo(m-a*.95,y),i.quadraticCurveTo(m,y+g*84,m+a*.95,y),i.stroke()}else{i.save(),i.translate(m+S[0]*.55,o+S[1]*.55),i.scale(1,_),i.beginPath(),i.ellipse(0,0,a,l,0,0,7);const g=i.createLinearGradient(0,-l,0,l);if(g.addColorStop(0,s.ink),g.addColorStop(.5,s.ink),g.addColorStop(1,s.iris),i.fillStyle=g,i.fill(),i.clip(),s.flat)i.restore();else{const y=i.createRadialGradient(S[0]*.5,l*.75,4,0,l*.75,a*.95);y.addColorStop(0,s.spark),y.addColorStop(1,"rgba(255,255,255,0)"),i.globalAlpha=.6,i.fillStyle=y,i.fillRect(-a,-l,a*2,l*2),i.globalAlpha=1,i.fillStyle="#fff",i.beginPath(),i.ellipse(-a*.28+S[0]*.6,-l*.4+S[1]*.4,a*.34,l*.29,-.3,0,7),i.fill(),i.beginPath(),i.arc(a*.36+S[0]*.6,l*.26,a*.15,0,7),i.fill(),i.restore()}}const M=rs(Math.abs(t.brow)*1.6);if(M>.05){i.globalAlpha=M,i.strokeStyle=s.brow,i.lineWidth=19;const g=o-l-30-Oe(0,t.brow)*18,y=wr(0,t.brow)*24;i.beginPath(),i.moveTo(m-58,g+(u<0?-y:y)*.7),i.quadraticCurveTo(m,g-13,m+58,g+(u<0?y:-y)*.7),i.stroke(),i.globalAlpha=1}}if(s.nose&&(i.fillStyle=s.nose,i.beginPath(),i.ellipse(512,c-46,40,27,0,0,7),i.fill(),i.fillStyle="rgba(255,255,255,.5)",i.beginPath(),i.ellipse(501,c-56,14,7,-.2,0,7),i.fill()),s.mute){this.t.needsUpdate=!0;return}const h=62+t.mouth*18,f=t.smile*42,d=c+8-f*.3;if(i.strokeStyle=s.ink,i.lineWidth=18,t.mouth>.12){const u=40+t.mouth*84,m=new Path2D;t.smile>=0?(m.moveTo(512-h,d),m.quadraticCurveTo(512,d+14,512+h,d),m.bezierCurveTo(512+h,d+u,512-h,d+u,512-h,d)):m.ellipse(512,d+16,24+t.mouth*16,16+t.mouth*34,0,0,7),m.closePath(),i.fillStyle=s.inside,i.fill(m),i.save(),i.clip(m),i.fillStyle=s.tongue,i.beginPath(),i.ellipse(512,d+u*.92,h*.72,u*.42,0,0,7),i.fill(),i.restore(),i.lineWidth=9,i.stroke(m)}else if(s.w&&t.smile>0){const u=h*.95,m=d-4;i.lineWidth=15,i.beginPath(),i.moveTo(512,m-20),i.lineTo(512,m),i.quadraticCurveTo(512-u*.35,m+f*.95,512-u,m-2),i.moveTo(512,m),i.quadraticCurveTo(512+u*.35,m+f*.95,512+u,m-2),i.stroke()}else i.beginPath(),i.moveTo(512-h*.8,d),i.quadraticCurveTo(512,d+f*1.35,512+h*.8,d),i.stroke();this.t.needsUpdate=!0}}const jt=(n,t={})=>new ia({color:n,roughness:.55,clearcoat:.35,clearcoatRoughness:.45,...t}),Ce=(n,t,e,i,s,r=s,o=s)=>{const a=new pt(new li(1,40,28),n);return a.position.set(t,e,i),a.scale.set(s,r,o),a};function Xr(n,t,e,i,s){const r=new Ut;return r.position.set(t,e,i),r.add(...n),r.userData.length=s,r}function ca(n,t,e,i){const s=n.attributes.position,r=new bt,o=new Float32Array(s.count*3),a=e.map(([l,c])=>[new bt(l),c]);for(let l=0;l<s.count;l+=1){r.set(t);for(const[c,h]of a)r.lerp(c,rs(h(s.getX(l),s.getY(l),s.getZ(l))));r.toArray(o,l*3)}return n.setAttribute("color",new an(o,3)),new pt(n,jt("#fff",{vertexColors:!0,roughness:.42,clearcoat:.5,...i}))}const Hi=(n,t=.06)=>rs(.5-n/t),$n=(n,t,e,i,s,r)=>Hi(Math.hypot((n-e)/s,(t-i)/r)-1,.1),Kd=(n,t,e)=>new pt(new Hs(new fa(n.map(i=>new N(...i))),40,t,18),e);function Qd({fur:n,dark:t,pale:e,body:i=[],head:s=[],collar:r,iris:o,spark:a,brow:l,ears:c,tail:h,snout:f=[.34,.24,.27],charm:d}){const u=new Ut,m=new Ut;u.add(m);const S=.64,v=Fs({w:1,h:.75,k:-.1}),p=Fs({w:.63,h:.5,k:-.22});m.add(ca(Os(p,96,72).translate(0,.06,0),n,[[e,(F,k,$)=>$>0?$n(F,k,0,.42,.36,.42):0],...i]));const _=new Ut;m.add(_),_.add(ca(Os(v,170,130).translate(0,S,0),n,s));const M=(F,k)=>Jd(v,F,k-S),g=1.07,y=M(0,g)-.05,[w,x,b]=f;_.add(Ce(jt(e,{roughness:.42,clearcoat:.5}),0,g,y,w,x,b));const A=(F,k)=>{const $=1-(F/w)**2-((k-g)/x)**2;return $>0?y+b*Zd($):-9},R=c(_,M),P=h(m),I=new Ut;I.position.y=.8;const z=new pt(new Nn(.55,.07,16,60),jt(r));z.rotation.x=be/2;const L=d();L.position.set(0,-.12,.6),I.add(z,L),m.add(I);const O=jt(e,{roughness:.42,clearcoat:.5}),G=jt(n,{roughness:.42,clearcoat:.5}),H=[-1,1].map(F=>{const k=new pt(new Pi(.115,.3,10,24),G);return k.position.y=-.22,Xr([k,Ce(O,0,-.45,.01,.15,.14,.16)],F*.5,.74,.12,.6)});m.add(...H);const et=[-1,1].map(F=>Ce(O,F*.34,.11,.24,.23,.14,.31));u.add(...et);const U=new Wr({dx:208,ey:258,rx:82,ry:100,my:438,ink:"#2b1a16",iris:o,spark:a,cheek:"rgba(242,120,100,0.6)",brow:l,w:!0,inside:"#7c2d2b",tongue:"#f58d86",off:.016},(F,k)=>Oe(M(F,k),A(F,k)),{w:1.6,h:1,y:1.24});return _.add(U.mesh),{root:u,body:m,arms:H,feet:et,face:U,hand:.5,fit:{night:[0,2.06,0,.92],scarf:[.62,.8,.62],tilt:-.03},move(F,k){_.rotation.z=pe(k*.9)*.025*(1-F.night)+F.wag*.5,R(F,k),P(F,k),I.visible=F.cold<.3},nose:(F,k)=>{const $=Ce(F,0,g+x*.72,A(0,g+x*.72)+.02,...k);return _.add($),$}}}function X_(){const n="#8f5a38",t=jt(n,{roughness:.45,clearcoat:.45}),e=Qd({fur:"#e0a263",dark:n,pale:"#fff2de",collar:"#d9604c",iris:"#8a4f2b",spark:"#ffc98d",brow:"#8f5a38",head:[["#fff2de",(i,s,r)=>r>0?Oe($n(i,s,0,1.02,.5,.36),Hi(Math.abs(i)-.09-Oe(0,s-1.2)*.07,.05)*Hi(1.1-s,.1)):0],[n,(i,s,r)=>r>0?$n(i,s,.47,1.36,.33,.36)*Hi(.17-i,.05):0]],ears:i=>{const s=[-1,1].map(r=>{const o=new Ut;o.position.set(r*.7,1.9,-.02);const a=Ce(t,r*.13,-.4,0,.25,.48,.13);return a.rotation.z=r*.12,o.add(a),i.add(o),o});return(r,o)=>s.forEach((a,l)=>{const c=l?1:-1;a.rotation.z=c*(.3+r.hop*1.5+r.joy*.22-r.sad*.2+pe(o*1.6+l)*.02)+r.wag*.8,a.rotation.y=-c*.2})},tail:i=>{const s=new Ut;return s.position.set(.3,.42,-.48),s.add(Kd([[0,0,0],[.28,.1,-.04],[.5,.34,0]],.095,jt("#e0a263")),Ce(jt("#fff2de"),.52,.38,0,.125,.15,.12)),i.add(s),(r,o)=>{s.rotation.z=pe(o*(r.joy>.4?19:6))*(.12+r.joy*.3)*(1-r.night)-r.sad*.7}},charm:()=>{const i=new Ut,s=jt("#f3bd55",{roughness:.25,metalness:.35}),r=new Ai;return r.moveTo(-.085,-.1),r.lineTo(.085,-.1),r.lineTo(.085,.02),r.lineTo(.12,.02),r.lineTo(0,.13),r.lineTo(-.12,.02),r.lineTo(-.085,.02),i.add(new pt(new Ri(r,{depth:.03,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:3}),s)),i}});return e.nose(jt("#2f2020",{roughness:.18,clearcoat:1}),[.115,.082,.075]),e}function q_(){const n="#8f93a6",t="#666a80",e=jt(n,{roughness:.42,clearcoat:.5}),i=jt("#f0a9a0",{roughness:.6}),s=Qd({fur:n,dark:t,pale:"#fbf6f0",collar:"#e6a94a",iris:"#3f7d5e",spark:"#7fcf9c",brow:"#565a6e",snout:[.3,.19,.2],head:[["#fbf6f0",(o,a,l)=>l>0?$n(o,a,0,.94,.52,.36):0],[t,(o,a,l)=>l>0&&a>1.55?Oe(...[-.2,0,.2].map(c=>$n(o,a,c*(1+(a-1.7)*.4),c?1.84:1.8,.055,c?.17:.25))):0],[t,(o,a,l)=>Math.abs(o)>.74?Oe($n(l,a,.1,1.24,.5,.045),$n(l,a,.1,1.05,.42,.045)):0]],ears:o=>{const a=(c,h,f,d)=>{const u=Os(Fs({w:c,h:h/2,k:-.35,tip:.3}),48,40),m=new pt(u,d);return m.scale.z=f,m},l=[-1,1].map(c=>{const h=new Ut;h.position.set(c*.6,1.62,0);const f=a(.34,.62,.5,e),d=a(.22,.42,.42,i);return d.position.set(0,.07,.115),h.add(f,d),o.add(h),h});return(c,h)=>l.forEach((f,d)=>{const u=d?1:-1,m=Math.max(0,pe(h*.9+d*2)-.96)*5;f.rotation.z=-u*(.36+c.sad*.5+m),f.rotation.x=-c.sad*.25})},tail:o=>{const a=new Ut;return a.position.set(.32,.26,-.42),a.add(Kd([[0,0,0],[.42,-.04,0],[.72,.2,0],[.68,.56,0],[.86,.78,0]],.085,e),Ce(jt("#fbf6f0"),.87,.8,0,.105,.13,.105)),o.add(a),(l,c)=>{a.rotation.z=pe(c*1.5)*.1-l.sad*.25+l.joy*.12,a.rotation.y=pe(c*1.1)*.2}},charm:()=>{const o=new Ut,a=jt("#ffd27a",{roughness:.22,metalness:.4});o.add(Ce(a,0,0,0,.11),Ce(jt("#6b4a2a"),0,-.045,.098,.022));const l=new pt(new Nn(.111,.009,8,40),jt("#b9853a"));return l.rotation.x=be/2,o.add(l),o}});s.nose(jt("#ee8f8a",{roughness:.3}),[.07,.048,.05]);const r=jt("#fff");for(const o of[-1,1])for(const a of[-1,0,1]){const l=new pt(new Pi(.0085,.36,3,8),r);l.position.set(o*.6,1.02+a*.085,.86),l.rotation.set(0,o*.5,be/2+o*a*.2),s.face.mesh.parent.add(l)}return s}function Y_(){const n=new Ut,t=new Ut;n.add(t);const e="#58b368",i="#3f9455",s=Fs({w:.86,h:1.02,k:-.1}),r=(M,g)=>Jd(s,M,g-.08);t.add(ca(Os(s,170,140).translate(0,.08,0),e,[["#b9dd7c",(M,g,y)=>y>0?$n(M,g,0,.5,.52,.52):0],["#ffe07a",(M,g,y)=>y>0?Oe($n(M,g,-.33,1.32,.36,.38),$n(M,g,.33,1.32,.36,.38)):0],["#56b7d6",(M,g,y)=>y>0?$n(M,g,0,1.8,.4,.22)*Hi(1.62-g,.04):0]]));const o=jt("#f6a94a",{roughness:.3,clearcoat:.8}),a=jt("#d98434",{roughness:.4}),l=new Ut;l.position.set(0,1.2,r(0,1.2)-.04);const c=new li(1,64,56),h=c.attributes.position;for(let M=0;M<h.count;M+=1){const g=h.getX(M),y=h.getY(M),w=h.getZ(M),x=rs((.35-y)/1.35),b=1-x**1.5*.88;h.setXYZ(M,g*.215*b,y*.18-x**1.7*.11,w*.22*b+.05+pe(x*be*.8)*.1-x*x*.04)}c.computeVertexNormals();const f=new pt(c,o);f.position.y=.08;const d=Ce(a,0,-.1,.02,.12,.08,.1);for(const M of[-1,1])l.add(Ce(a,M*.075,.17,.2,.018));l.add(f,d),t.add(l);const u=(M,g,y)=>{const w=new pt(Os(Fs({w:M,h:g/2,k:-.2,tip:.3}),32,28),y);return w.scale.z=.5,w},m=[["#56b7d6",-.5,.36],["#ffd95e",0,.46],[i,.5,.36]].map(([M,g,y])=>{const w=new Ut;return w.position.set(g*.16,2.02,-.02),w.add(u(.085,y,jt(M))),w.userData.a=g,t.add(w),w}),S=new Ut;S.position.set(0,.62,-.7),[["#d9534a",-.3],["#3f9455",0],["#4aa3c9",.3]].forEach(([M,g])=>{const y=u(.13,.62,jt(M));y.rotation.z=be+g*2.6,S.add(y)}),S.rotation.x=.85,t.add(S);const v=[-1,1].map(M=>{const g=Os(Fs({w:.24,h:.42,k:.1,tip:.05}),72,72);g.scale(1,1,.42),g.translate(0,-.72,0);const y=ca(g,i,[["#4aa3c9",(w,x)=>Hi(x+.5+Math.abs(pe(w*13))*.05,.03)],["#e0584c",(w,x)=>Hi(x+.3,.03)*Hi(-.5-x-Math.abs(pe(w*13))*.05,.03)]]);return Xr([y],M*.8,1.02,.1,.66)});t.add(...v);const p=[-1,1].map(M=>{const g=new Ut;g.position.set(M*.32,.07,.3);for(const y of[-.45,0,.45]){const w=Ce(o,pe(y)*.17,0,Or(y)*.17,.07,.065,.16);w.rotation.y=y,g.add(w)}return n.add(g),g}),_=new Wr({mute:!0,dx:206,ey:258,rx:78,ry:96,my:430,ink:"#241c1c",iris:"#a0522d",spark:"#ffc27a",cheek:"rgba(240,120,84,0.62)",brow:"#2f7a45",inside:"#000",tongue:"#000",off:.016},r,{w:1.5,h:.94,y:1.3});return t.add(_.mesh),{root:n,body:t,arms:v,feet:p,face:_,hand:.66,fit:{night:[0,2,0,.8],scarf:[.86,.8,.9],tilt:.24},move(M,g){d.position.y=-.03-M.mouth*.19-Oe(0,pe(g*9))*.02*M.joy,d.rotation.x=M.mouth*.4,m.forEach(y=>{const w=y.userData.a;y.rotation.z=-w*(.75+M.joy*.5)+M.wag,y.rotation.x=-M.sad*.9-.12+pe(g*1.8+w)*.04,y.scale.setScalar(Oe(.01,1-M.night))}),S.rotation.z=M.wag*1.5+pe(g*1.4)*.05}}}function $_(){const n=new Ut,t=new Ut;n.add(t);const e=jt("#fbf3e6",{roughness:.38,clearcoat:.6}),i=jt("#e27d60",{roughness:.42,clearcoat:.55});jt("#b77b54");const s=new pt(new Ze(1.72,1.34,1.3,8,.27),e);s.position.y=.72,t.add(s);const r=new Ut;r.position.y=1.27;const o=new Ai,a=1.15,l=.86,c=.16;o.moveTo(-a+c,0),o.lineTo(a-c,0),o.quadraticCurveTo(a+.06,.01,a-c*.75,c*.95),o.lineTo(c*.95,l-c*.5),o.quadraticCurveTo(0,l+.09,-c*.95,l-c*.5),o.lineTo(-a+c*.75,c*.95),o.quadraticCurveTo(-a-.06,.01,-a+c,0);const h=new pt(new Ri(o,{depth:1.38,bevelEnabled:!0,bevelSize:.07,bevelThickness:.07,bevelSegments:8,curveSegments:16}),i);h.position.z=-.69,r.add(h);const f=new Re({color:"#ffdf9a",emissive:"#ffb84d",emissiveIntensity:.55}),d=new pt(new Ue(.15,.15,.05,40),f);d.rotation.x=be/2,d.position.set(0,.36,.77);const u=new pt(new Nn(.16,.035,14,40),e);u.position.set(0,.36,.79),r.add(d,u);for(const g of[0,be/2]){const y=new pt(new Ne(.3,.022,.02),e);y.rotation.z=g,y.position.set(0,.36,.8),r.add(y)}const m=new pt(new Ze(.27,.52,.27,5,.05),e);m.position.set(.6,.62,-.1);const S=new pt(new Ze(.36,.1,.36,5,.04),i);S.position.set(.6,.88,-.1),r.add(m,S),t.add(r);for(const g of[-1,1]){const y=new pt(new Ze(.05,.46,.4,5,.02),f);y.position.set(g*.855,.78,-.12),t.add(y)}const v=Array.from({length:5},(g,y)=>{const w=Ce(new Re({color:"#fff",transparent:!0,roughness:1,depthWrite:!1}),0,0,0,.1);return w.userData.i=y/5,r.add(w),w}),p=[-1,1].map(g=>{const y=new pt(new Pi(.085,.34,8,20),e);return y.position.y=-.2,Xr([y,Ce(i,0,-.44,0,.145)],g*.87,.84,.12,.55)});t.add(...p);const _=[-1,1].map(g=>Ce(i,g*.42,.08,.24,.25,.15,.33));n.add(..._);const M=new Wr({dx:206,ey:250,rx:78,ry:97,my:418,ink:"#33231f",iris:"#7a4a3a",spark:"#ffcfa8",cheek:"rgba(240,128,104,0.6)",brow:"#9c6b52",inside:"#7c2d2b",tongue:"#f08a80",off:.012},()=>.65,{w:1.56,h:.98,y:.77});return t.add(M.mesh),{root:n,body:t,arms:p,feet:_,face:M,hand:.5,fit:{night:[-.02,2.03,.3,.72,be],scarf:[.92,.26,.72],tilt:.27},move(g,y){r.position.y=1.27+Oe(0,g.hop)*.2+g.joy*.05,r.rotation.z=g.wag*.35-g.lean*.3,f.emissiveIntensity=.5+g.night*1.1+g.joy*.4;for(const w of v){const x=(y*.22+w.userData.i)%1;w.position.set(.6+pe(x*5+w.userData.i*9)*.07+x*.16,.95+x*.95,-.1),w.scale.setScalar(.05+x*.15),w.material.opacity=pe(x*be)*(.28+.5*g.cold)}}}}function Z_(){const n=new Ut,t=new Ut;n.add(t);const e=jt("#f4efe6",{roughness:.3,clearcoat:.8}),i=jt("#7f9f93",{roughness:.4,clearcoat:.6}),s=jt("#4b4744",{roughness:.6}),r=new ia({color:"#1b2028",roughness:.16,clearcoat:1,clearcoatRoughness:.05}),o=(v,p,_,M,g=t)=>(v.position.set(p,_,M),g.add(v),v),a=(v,p,_,M,g)=>new pt(new Ze(v,p,_,8,M),g);o(a(1,.56,.72,.24,i),0,.43,-.02),o(new pt(new Ue(.3,.36,.2,40),s),0,.72,0);const l=new Ut;l.position.y=1.36,t.add(l),o(a(2,1.36,.74,.31,e),0,0,0,l),o(a(1.72,1.08,.12,.055,r),0,0,.335,l);for(const v of[-1,1]){const p=o(new pt(new Ue(.25,.25,.13,40),i),v*1.03,.08,0,l);p.rotation.z=be/2}const c=new Ut;c.position.y=.66,l.add(c),o(new pt(new Ue(.03,.045,.3,16),s),0,.12,0,c);const h=new Re({color:"#ffd08a",emissive:"#ffb04d",emissiveIntensity:.9});c.add(Ce(h,0,.34,0,.115));const f=[-1,1].map(v=>{const p=new pt(new Pi(.08,.34,8,20),s);return p.position.y=-.2,Xr([p,Ce(i,0,-.44,0,.15)],v*.98,.98,.14,.55)});t.add(...f);const d=[-1,1].map(v=>Ce(s,v*.36,.11,.16,.25,.15,.35));n.add(...d);const u=new Wr({flat:!0,dx:212,ey:262,rx:76,ry:100,my:436,ink:"#ffe9c6",iris:"#ffc987",spark:"#fff",cheek:"rgba(255,128,104,0.6)",brow:"#ffd9a6",inside:"#e8816a",tongue:"#ffb7a0",off:.005},()=>.396,{w:1.62,h:1.01,y:1.36});t.add(u.mesh);const m={idle:"#ffb04d",garage:"#ff6a4a",laundry:"#8fd07a",arrive:"#ff9a7a",rain:"#6bb7ea",cold:"#a9d8ff",night:"#7f86d8"},S=new bt;return{root:n,body:t,arms:f,feet:d,face:u,hand:.5,fit:{night:[-.02,2.07,0,.8],scarf:[.62,.66,.6],tilt:.27},move(v,p,_,M){c.rotation.z=-v.lean*2+v.wag*1.4+pe(p*1.9)*.05,h.emissive.lerp(S.set(m[M]??m.idle),1-Er(-_*5)),h.color.copy(h.emissive),h.emissiveIntensity=.75+.35*pe(p*(M==="garage"?7:2))-v.night*.3,r.emissive.set("#2c3544"),r.emissiveIntensity=.25}}}function J_(){const n=new Ut,t=new Ut;n.add(t);const e=jt("#c9bdf0",{roughness:.24,metalness:.18,clearcoat:1,clearcoatRoughness:.12}),i=jt("#1d1a2b",{roughness:.2,clearcoat:1}),s=jt("#2a2740",{roughness:.08,clearcoat:1}),r=jt("#a493dd",{roughness:.4}),o=(I,z,L)=>{const O=new Ai,G=I/2,H=z/2;return O.moveTo(-G+L,-H),O.lineTo(G-L,-H),O.absarc(G-L,-H+L,L,-be/2,0),O.lineTo(G,H-L),O.absarc(G-L,H-L,L,0,be/2),O.lineTo(-G+L,H),O.absarc(-G+L,H-L,L,be/2,be),O.lineTo(-G,-H+L),O.absarc(-G+L,-H+L,L,be,be*1.5),O},a=(I,z,L,O,G,H)=>{const et=new Ri(o(I-G*2,z-G*2,L-G),{depth:O-G*2,bevelEnabled:!0,bevelSize:G,bevelThickness:G,bevelSegments:8,curveSegments:20});return et.translate(0,0,G-O/2),new pt(et,H)},l=new Ut;l.position.y=1.32,t.add(l),l.add(a(1.7,2.24,.42,.44,.13,e));const c=a(1.52,2.06,.34,.05,.02,i);c.position.z=.206,l.add(c);const h=document.createElement("canvas");h.width=640,h.height=1010;const f=h.getContext("2d"),d=f.createLinearGradient(0,0,220,1010);for(const[I,z]of[[0,"#a9c8ff"],[.42,"#d9c6ff"],[.72,"#ffd0dc"],[1,"#ffdcae"]])d.addColorStop(I,z);f.fillStyle=d,f.fillRect(0,0,640,1010);for(const[I,z,L,O]of[[90,930,330,"255,176,150"],[600,860,300,"255,214,140"],[560,150,300,"150,190,255"]]){const G=f.createRadialGradient(I,z,0,I,z,L);G.addColorStop(0,`rgba(${O},.75)`),G.addColorStop(1,`rgba(${O},0)`),f.fillStyle=G,f.fillRect(0,0,640,1010)}f.fillStyle="rgba(255,255,255,.13)",f.beginPath(),f.moveTo(330,0),f.lineTo(560,0),f.lineTo(120,1010),f.lineTo(-110,1010),f.fill(),f.fillStyle="#1d1a2b",f.beginPath(),f.roundRect(222,44,196,56,28),f.fill(),f.fillStyle="#3d4a78",f.beginPath(),f.arc(388,72,12,0,7),f.fill(),f.fillStyle="rgba(52,40,70,.55)",f.beginPath(),f.roundRect(220,966,200,12,6),f.fill();const u=new Pn(h);u.colorSpace=Xe,u.anisotropy=4;const m=new O0(o(1.42,1.96,.29),20),S=m.attributes.uv,v=m.attributes.position;for(let I=0;I<S.count;I+=1)S.setXY(I,v.getX(I)/1.42+.5,v.getY(I)/1.96+.5);const p=new qe({map:u,toneMapped:!1}),_=new pt(m,p);_.position.z=.234,l.add(_);for(const[I,z,L]of[[-.855,.5,.2],[-.855,.22,.2],[.855,.42,.34]]){const O=new pt(new Ze(.05,L,.12,4,.022),r);O.position.set(I,z,0),l.add(O)}const M=a(.6,.6,.18,.12,.04,e);M.position.set(.36,.72,-.24),l.add(M);for(const[I,z]of[[.24,.84],[.48,.6]])l.add(Ce(s,I,z,-.3,.11,.11,.04));const g=Ce(jt("#f2564e",{roughness:.3,clearcoat:.9}),.74,1,.2,.17,.17,.12);l.add(g);let y=0;const w=[-1,1].map(I=>{const z=new pt(new Pi(.08,.34,8,20),e);return z.position.y=-.2,Xr([z,Ce(r,0,-.44,0,.145)],I*.87,.98,.06,.55)});t.add(...w);const x=[-1,1].map(I=>Ce(r,I*.34,.11,.12,.24,.15,.33));n.add(...x);const b=new Wr({dx:204,ey:250,rx:80,ry:102,my:424,ink:"#2b2240",iris:"#6a55b8",spark:"#d9c8ff",cheek:"rgba(255,112,132,0.6)",brow:"#6d5a94",inside:"#7a2b46",tongue:"#ff8fa0",off:.006},()=>.238,{w:1.44,h:.9,y:1.4});t.add(b.mesh);const A=new Set(["garage","door","lock","danger","laundry","rain","cold","light","window","fan","calendar","remind","todo","battery","bin","plant","car","robot"]),R=new bt("#ffffff"),P=new bt("#7d78b4");return{root:n,body:t,arms:w,feet:x,face:b,hand:.5,fit:{night:[-.02,2.42,0,.74],scarf:[.8,.62,.4],tilt:.27},move(I,z,L,O){y+=((A.has(O)?1:0)-y)*(1-Er(-L*7)),g.visible=y>.02;const G=1+.09*pe(z*5);g.scale.set(.17*y*G,.17*y*G,.12*y),p.color.copy(R).lerp(P,I.night);const H=["garage","door","lock","danger"].includes(O)&&z%2.6<.5?1:0;l.rotation.z=b.mesh.rotation.z=0,l.position.x=b.mesh.position.x=H*pe(z*62)*.014}}}function K_(){const n={},t=e=>jt(e,{roughness:.95,clearcoat:0,side:Ve});{const e=new Ut,i=jt("#f4e9da"),s=jt("#c9b9a6",{roughness:.6}),r=new pt(new je(1.5,1.35),new qe({color:"#ffce85"}));r.position.set(0,.68,-.12),e.add(r);const o=new pt(new je(1.5,.7),new qe({color:"#c47a3c",transparent:!0,opacity:.35}));o.position.set(0,.35,-.11),e.add(o);for(const[l,c,h,f]of[[-.82,.74,.16,1.48],[.82,.74,.16,1.48],[0,1.48,1.8,.2]]){const d=new pt(new Ze(h,f,.3,5,.06),i);d.position.set(l,c,0),e.add(d)}const a=new pt(new Ze(2,.12,.42,5,.05),jt("#e27d60"));a.position.y=1.62,e.add(a),e.userData.slats=Array.from({length:5},(l,c)=>{const h=new pt(new Ze(1.48,.262,.07,4,.025),s);return h.userData.i=c,e.add(h),h}),e.position.set(1.42,0,-.45),e.rotation.y=-.3,n.garage=e}{const e=new Ut,i=jt("#f4e9da"),s=new pt(new je(.9,1.62),new qe({color:"#ffce85"}));s.position.set(0,.82,-.1),e.add(s);for(const[a,l,c,h]of[[-.51,.87,.15,1.74],[.51,.87,.15,1.74],[0,1.72,1.17,.17]]){const f=new pt(new Ze(c,h,.26,5,.055),i);f.position.set(a,l,0),e.add(f)}const r=new Ut;r.position.set(-.44,.82,.05);const o=new pt(new Ze(.88,1.6,.08,5,.03),jt("#d9775c"));o.position.x=.44,r.add(o);for(const a of[.4,-.38]){const l=new pt(new Ze(.6,.58,.03,4,.014),jt("#c96a50"));l.position.set(.44,a,.045),r.add(l)}r.add(Ce(jt("#f6cf7c",{metalness:.4,roughness:.25}),.79,0,.09,.055)),e.add(r),e.userData.leaf=r,e.position.set(1.5,0,-.4),e.rotation.y=-.22,n.door=e}{const e=new Ut,i=jt("#f2bd5c",{roughness:.28,metalness:.25}),s=jt("#b9bfcc",{roughness:.25,metalness:.5}),r=new pt(new Ze(.86,.72,.4,7,.14),i);r.position.y=.4,e.add(r,Ce(jt("#6b4a2a"),0,.45,.2,.075,.075,.02));const o=new pt(new Ze(.06,.18,.03,3,.012),jt("#6b4a2a"));o.position.set(0,.35,.2),e.add(o);const a=new Ut,l=new pt(new Nn(.26,.07,16,40,be),s);l.position.set(.26,.24,0),a.add(l);for(const[c,h]of[[0,.36],[.52,.24]]){const f=new pt(new Ue(.07,.07,h,18),s);f.position.set(c,.24-h/2,0),a.add(f)}a.position.set(-.26,.76,0),e.add(a),e.userData.bow=a,e.position.set(1.35,0,.1),e.rotation.y=-.2,n.lock=e}{const e=new Ut,i=jt("#d9a86c",{roughness:.8,clearcoat:0}),s=new pt(new Ue(.62,.5,.46,48,1,!0),new Re({color:"#e6b87d",roughness:.85,side:Ve}));s.scale.z=.66,e.add(s);for(let r=0;r<4;r+=1){const o=-.2+r*.135,a=.515+r*.033,l=new pt(new Nn(a,r===3?.045:.03,12,64),i);l.rotation.x=be/2,l.scale.y=.66,l.position.y=o,e.add(l)}[["#f7f3ec",.3],["#8fb3c9",.42],["#f2c4b3",.54]].forEach(([r,o],a)=>{const l=new pt(new Ze(.84-a*.07,.13,.5,6,.06),t(r));l.position.set(a%2?.03:-.02,o,0),l.rotation.y=(a-1)*.07,e.add(l)}),n.laundry=e}{const e=new Ut,i=new li(1.18,64,20,0,be*2,0,1.22),s=i.attributes.position,r=[],o=new bt("#f0b04f"),a=new bt("#fff3dc");for(let d=0;d<s.count;d+=1){const u=Math.atan2(s.getZ(d),s.getX(d)),m=1-s.getY(d)/1.18,S=Math.abs(pe(u*4));s.setY(d,(s.getY(d)-.4)*.72+m*m*S*.13);const v=Math.floor((u/be+1)*4+.001)%2?o:a;r.push(v.r,v.g,v.b)}i.setAttribute("color",new Kt(r,3)),i.computeVertexNormals();const l=new pt(i,jt("#fff",{vertexColors:!0,side:Ve,roughness:.6}));l.position.y=1.62;const c=new pt(new Ue(.03,.03,2,16),jt("#7a5138"));c.position.y=1.2;const h=Ce(jt("#7a5138"),0,2.24,0,.055,.1),f=new pt(new Nn(.1,.034,12,24,be),jt("#7a5138"));f.position.set(.1,.2,0),f.rotation.z=be,e.add(l,c,h,f),n.rain=e}{const e=new Ut,i=t("#6d79b8"),s=[[0,0],[.05,.3],[.3,.55],[.62,.42]].map(([f,d])=>new N(f,d,0)),r=new fa(s),o=new Hs(r,40,1,32),a=o.attributes.position,l=o.attributes.uv,c=new N;for(let f=0;f<a.count;f+=1){const d=l.getX(f),u=r.getPointAt(d),m=.46*(1-d)**.85+.03;c.fromBufferAttribute(a,f).sub(u).multiplyScalar(m).add(u),a.setXYZ(f,c.x,c.y,c.z)}o.computeVertexNormals();const h=new pt(new Nn(.44,.095,18,48),t("#f3eee6"));h.rotation.x=be/2,e.add(new pt(o,i),h,Ce(t("#f3eee6"),.68,.36,0,.13)),e.rotation.z=-.12,n.night=e}{const e=new Ut,i=t("#c9594b"),s=t("#f3dcc4"),r=new pt(new Nn(1,.135,18,72),i);r.rotation.x=be/2,e.add(r);const o=new Ut;o.position.set(.4,-.05,.98);for(let a=0;a<4;a+=1){const l=new pt(new Ze(.27,.15,.09,4,.04),a%2?s:i);l.position.y=-.12-a*.135,o.add(l)}e.userData.tail=o,e.add(o,Ce(i,.4,-.02,1,.17,.16,.13)),n.cold=e}return n}const zh={idle:{smile:.75},garage:{smile:-.6,mouth:.2,brow:-1,look:[1,0],turn:.3,lean:.03,armR:1.5,armL:.55,sad:.8},door:{smile:-.6,mouth:.2,brow:-1,look:[1,0],turn:.3,lean:.03,armR:1.5,armL:.55,sad:.8},lock:{smile:-.4,mouth:.12,brow:-.9,look:[.9,-.3],turn:.26,armR:1.35,armL:.5,sad:.6},danger:{smile:-1,mouth:.9,brow:-1,armR:2.35,armL:2.35,sad:.5,alarm:1},happy:{smile:1,mouth:.6,joy:1,blush:1,armR:2.1,armL:2.1},laundry:{smile:1,mouth:.6,brow:.6,armR:1.15,armL:2.2,look:[.35,-.1],turn:.18},arrive:{smile:1,mouth:1,joy:1,blush:1,armR:2.5,armL:2.5,jump:1},rain:{smile:.55,brow:.7,look:[-.35,.8],armR:1.15,reach2:.7,armL:.25},cold:{smile:-.25,brow:-.8,open:.72,armR:.2,armL:.2,reach:.95,shiver:1,cold:1,blush:1,sad:.4},night:{smile:.4,sleep:1,open:0,night:1,lean:.07,sad:.35,armR:.1,armL:.1},pet:{smile:1,mouth:.35,joy:1,blush:1,armR:.7,armL:.7},...Y0},Io={smile:.6,mouth:0,brow:0,joy:0,sleep:0,open:1,blush:0,armL:.22,armR:.22,reach:0,reach2:0,turn:0,lean:0,sad:0,night:0,cold:0,lx:0,ly:0,scale:1,x:0},Q_={waffle:X_,mochi:q_,pesto:Y_,nook:$_,deck:Z_,phon:J_},j_=new Set(["garage","door","lock"]),al=new Set(["door","lock","laundry",...Object.keys(Y0)]);class hM{constructor(t,e){this.gl=new ga({canvas:t,alpha:!0,antialias:!0,preserveDrawingBuffer:!1}),this.gl.toneMapping=kr,this.scene=new Jn,this.cam=new Qe(24,1,.1,60);const i=new Xs(this.gl);this.scene.environment=i.fromScene(new Id,.04).texture,i.dispose(),this.scene.environmentIntensity=.55,this.key=new Ws("#fff1dc",2.3),this.key.position.set(3,5,5),this.rim=new Ws("#cfd8ff",1.2),this.rim.position.set(-4,3,-4),this.scene.add(this.key,this.rim),this.pets={},this.props={...K_(),...W_(jt,Ce)},this.world=new Ut,this.scene.add(this.world);const s=document.createElement("canvas");s.width=s.height=128;const r=s.getContext("2d"),o=r.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(20,8,10,.6)"),o.addColorStop(.55,"rgba(20,8,10,.25)"),o.addColorStop(1,"rgba(20,8,10,0)"),r.fillStyle=o,r.fillRect(0,0,128,128),this.shadow=new pt(new je(3.1,1.5),new qe({map:new Pn(s),transparent:!0,depthWrite:!1})),this.shadow.rotation.x=-be/2,this.shadow.position.set(0,.005,.1),this.world.add(this.shadow),this.on={};for(const[h,f]of Object.entries(this.props))f.visible=!1,this.on[h]=0,(h==="garage"||al.has(h))&&this.world.add(f),f.userData.size=f.scale.x;this.props.laundry.position.set(1.3,.27,.35);const a=new Ai;a.moveTo(0,-.5),a.bezierCurveTo(-.95,.05,-.55,.75,0,.3),a.bezierCurveTo(.55,.75,.95,.05,0,-.5);const l=new Ri(a,{depth:.12,bevelEnabled:!0,bevelSize:.09,bevelThickness:.09,bevelSegments:5});this.hearts=Array.from({length:9},(h,f)=>{const d=new pt(l,jt(f%3?"#ef7f79":"#ffc2a8"));return d.userData.i=f,d.visible=!1,this.world.add(d),d});const c=new Pi(.011,.2,3,6);this.drops=new Zn(c,new qe({color:"#d8ecf7",transparent:!0,opacity:.6}),110),this.drops.frustumCulled=!1,this.world.add(this.drops),this.seeds=Array.from({length:110},(h,f)=>[f*.618%1*7-3.5,f*.377%1,f*.754%1*2.6-1.7]),this.mood="idle",this.s={...Io,hop:0,wag:0},this.v={},this.t=0,this.blink=2,this.pointer=[0,0],this.stroke=0,this.shut=.45,this.shutTo=.45,this.m=new re,this.choose(e)}choose(t){this.pet&&this.world.remove(this.pet.root),this.pet=this.pets[t]??=Q_[t](),this.name=t,this.pet.high??=new Kn().setFromObject(this.pet.root).max.y,this.world.add(this.pet.root);const e=this.pet,{rain:i,night:s,cold:r}=this.props;e.body.add(s,r),e.arms[1].add(i);const[o,a,l,,c=0]=e.fit.night;s.rotation.y=c,s.position.set(o,a,l);const[h,f,d]=e.fit.scarf;r.position.y=f,r.scale.set(h,.95,d),i.position.y=-e.hand,this.s.hop=0,this.v.scale=5,this.s.scale=.7,e.face.was=""}set(t){t===this.mood&&!this.done||(this.mood=t,this.since=this.t,this.shut=.45,this.shutTo=.45,this.done=!1)}close(){this.shutTo=0,this.done=!0}still(){for(let t=0;t<70;t+=1)this.step(1/30,!1);this.blink=2,this.step(1/60)}shot(t,e){const{mood:i}=this,s=this.name,r=this.was;this.choose(t),this.mood="idle",this.size(e,e,{tall:2.9,wide:2.9}),this.still();const o=this.gl.domElement.toDataURL("image/webp",.9);return this.choose(s),this.mood=i,r&&this.size(...r),o}dispose(){this.scene.traverse(t=>{t.geometry?.dispose();for(const e of[t.material].flat())e&&(e.map?.dispose(),e.dispose())}),this.scene.environment?.dispose(),this.gl.dispose(),this.gl.forceContextLoss()}size(t,e,{at:i=.5,tall:s=3.3,wide:r=4.4}={}){if(t<1||e<1)return;this.was=[t,e,{at:i,tall:s,wide:r}],this.gl.setPixelRatio(wr(devicePixelRatio,this.sharp??2)),this.gl.setSize(t,e,!1),this.cam.aspect=t/e;const o=Math.tan(24*be/360),a=Oe(s/2/o,r/2/o/this.cam.aspect);this.cam.position.set(0,1.75,a),this.cam.lookAt(0,s*.4,0),this.cam.setViewOffset(t,e,(.5-i)*t,0,t,e),this.at=i}head(){const{mood:t}=this,e={garage:-.92,rain:-.05}[t]??(al.has(t)?-.62:0),i=t==="rain"?3.45:this.pet.high+(this.pet.float??0)+(t==="arrive"||t==="party"?.4:t==="bed"?.5:.12),s=new N(e,i,0).project(this.cam);return[(s.x+1)/2,(1-s.y)/2]}touches(t,e){const i=new N(this.s.x,1,0).project(this.cam),s=new N(this.s.x,2.2,0).project(this.cam),r=s.y-i.y;return Math.hypot((t*2-1-i.x)*this.cam.aspect,1-e*2-i.y)<r}step(t,e=!0){this.t+=t;const i=this.t,s=this.s,r=this.stroke>0&&this.mood!=="night"?"pet":this.mood,o={...Io,...zh[r]},a=this.pet,l=i-(this.since??0);this.stroke=Oe(0,this.stroke-t),this.done&&this.shut<.03&&Object.assign(o,Io,zh.pet,{turn:0});const c=o.look??this.pointer;o.lx=c[0],o.ly=c[1],o.turn+=this.pointer[0]*.2*(1-o.sleep),this.mood==="garage"&&(o.x=-.92),al.has(this.mood)&&(o.x=-.62),o.alarm&&(o.lean=pe(i*9)*.035),this.mood==="rain"&&(o.x=-.3),r==="pet"&&(o.lean=-this.pointer[0]*.09);for(const x of Object.keys(Io)){const b=x==="scale"?[170,11]:/arm|reach/.test(x)?[110,13]:/lx|ly|open|mouth|smile|brow/.test(x)?[190,26]:[70,14];this.v[x]=(this.v[x]??0)+((o[x]-s[x])*b[0]-(this.v[x]??0)*b[1])*t,s[x]+=this.v[x]*t}o.joy&&(s.sleep=0),this.blink-=t,this.blink<0&&(this.blink=2.2+i*7.3%3);const h=this.blink<.15?Math.abs(this.blink-.075)/.075:1,f=o.jump?Math.abs(pe(wr(l,60)*4.6))*(.42*Er(-l*.09)):0;s.hop=f*1.6,s.wag=o.jump?pe(l*9.2)*.12:r==="pet"?pe(i*11)*.05:0;const d=pe(i*(o.sleep?1.15:2))*(o.sleep?.024:.012),u=o.jump?Oe(0,1-Math.abs(pe(l*4.6))*4)*.09:0,m=o.shiver?pe(i*47)*.012:0,S=a.float?a.float+pe(i*1.7)*.07:0;a.root.position.set(s.x+m,f+S*(1-s.night*.7),0),a.root.rotation.y=s.turn;const v=1+d-u;a.body.scale.set((1-d*.6+u*.8)*s.scale,v*(2-s.scale)*s.scale**.5,(1-d*.6+u*.8)*s.scale),a.body.rotation.z=-s.lean+s.wag*.5+(o.sleep?pe(i*.57)*.02:0),a.arms.forEach((x,b)=>{const A=b?1:-1,R=b?s.armR:s.armL,P=Oe(s.reach,b?s.reach2*.9:0),I=o.jump?pe(l*13+b)*.22:j_.has(this.mood)&&b&&o.brow<0?pe(i*5)*.09:pe(i*2+b)*.03;x.rotation.set(-P,-A*s.reach*.35,A*(R+I))}),a.feet.forEach((x,b)=>{x.rotation.x=-f*.9});for(const[x,b]of Object.entries(this.props)){const A=this.mood===x||x==="night"&&this.mood==="bed"?1:0;this.on[x]+=(A-this.on[x])*(1-Er(-t*(A?9:16))),b.visible=this.on[x]>.02}const p=x=>1+pe(x*be)*.18-(1-x);for(const x of Object.keys(Y0)){const b=this.props[x];b.visible&&(b.scale.setScalar(Oe(.01,b.userData.size*p(this.on[x]))),b.userData.move(i,this.shut))}this.props.garage.scale.setScalar(Oe(.01,.86*p(this.on.garage))),this.props.door.scale.setScalar(Oe(.01,1.08*p(this.on.door))),this.props.lock.scale.setScalar(Oe(.01,1.1*p(this.on.lock))),this.props.door.userData.leaf.rotation.y=-this.shut*2.3;const{bow:_}=this.props.lock.userData;_.position.y=.76+this.shut*.3,_.rotation.y=this.shut*1.5,this.shut+=(this.shutTo-this.shut)*(1-Er(-t*3.2));for(const x of this.props.garage.userData.slats){const b=.14+x.userData.i*.265+this.shut*1.35;x.position.y=wr(b,1.3+x.userData.i*.012),x.position.z=b>1.3?-.05:0}this.props.laundry.scale.setScalar(Oe(.01,p(this.on.laundry))),this.props.night.scale.setScalar(Oe(.01,a.fit.night[3]*p(this.on.night)));const g=this.props.rain;g.scale.setScalar(Oe(.01,p(this.on.rain))),g.quaternion.copy(a.arms[1].quaternion).invert(),g.rotateZ(a.fit.tilt),g.scale.multiplyScalar(1.2),this.props.cold.userData.tail.rotation.z=pe(i*2)*.05+m*8,this.hearts.forEach((x,b)=>{const A=this.mood==="arrive"||this.mood==="party",R=A||this.stroke>.05,P=(i*.42+b/9)%1;x.visible=R&&(A||b%3===0);const I=b*2.4;x.position.set(s.x+Or(I)*(1.15+P*.45),.9+P*2,pe(I)*.5+.3),x.scale.setScalar(pe(P*be)*(.13+.07*(b%3))),x.rotation.set(0,pe(i*2+b)*.5,pe(i*1.5+b)*.25)}),this.drops.visible=this.on.rain>.05,this.drops.visible&&(this.seeds.forEach(([x,b,A],R)=>{let P=4.2-(i*1.25+b)%1*4.4;Math.hypot(x-s.x-.5,A)<1.3&&P<2.8&&(P=-9),this.m.makeTranslation(x,P,A),this.drops.setMatrixAt(R,this.m)}),this.drops.instanceMatrix.needsUpdate=!0,this.drops.material.opacity=.55*this.on.rain),this.shadow.position.x=s.x;const y=f+S;this.shadow.scale.setScalar(1-y*.5),this.shadow.material.opacity=(a.bare?.35:.9)*(1-y*.9);const w=1-s.night*.42;this.key.intensity=2.3*w,this.scene.environmentIntensity=.55*w,a.move(s,i,t,this.mood),a.face.draw({...s,open:s.open*h,joy:o.joy?s.joy:s.joy*.4}),e&&this.gl.render(this.scene,this.cam)}}const _i=.2,ll=.03,No=2.05,Uo=.72,hr=1.2,kh=.3,Rs=2.1,Bh=1.6,dr=1.7,cl=.95,Cs=.42,Wn=.88,Fo=31,Ps=-.36,es=.8,Oo=1,Gh=1e3/22,hl=1e3/12,tM={"#a39be0":"#ffffff","#281f46":"#cfc6b8","#b2aaf0":"#fff6ea","#67608c":s0.wood},eM="#4b4673",dl={"#67608c":"#c39f77","#4f5a78":"#92a179","#7871a0":"#e8dfd0","#d6d1ee":"#fffaf0","#6f68a0":"#30291f","#b9c4ff":"#bcd6ea","#7f8ee8":"#26323c","#4b4673":"#8b9a72","#9189bd":"#3c4046","#8a7a98":"#a67c52","#6f8f74":"#6d8a4c"},Rn=(n,t,e)=>Math.min(e,Math.max(t,n)),Hh=n=>1-(1-n)**4,nM=n=>1+(1.5+1)*(n-1)**3+1.5*(n-1)**2,iM={door:"#ffc48f",window:"#9ad6ff",open:"#ffffff",wall:"#cbbcff",line:"#9fe3c0"},fr="#f58b4c";for(const[n,t]of Object.entries(Object.assign({"../../cars/beetle.car":rf,"../../cars/camper.car":of,"../../cars/cargo.car":af,"../../cars/city.car":lf,"../../cars/compact.car":cf,"../../cars/coupe.car":hf,"../../cars/hatch.car":df,"../../cars/hatchnew.car":ff,"../../cars/mini.car":uf,"../../cars/minivan.car":pf,"../../cars/offroad.car":mf,"../../cars/pickup.car":gf,"../../cars/pickupold.car":vf,"../../cars/sedan.car":xf,"../../cars/sedanlong.car":_f,"../../cars/suv.car":Mf,"../../cars/suvlarge.car":yf,"../../cars/suvsleek.car":Sf,"../../cars/suvsmall.car":bf,"../../cars/van.car":wf,"../../cars/wagon.car":Ef})))V0[n.split("/").pop().replace(".car","")]=t;const ur=(n,t=1,e=1)=>{const{sx:i=1,sy:s=1,sz:r=1,y:o=0}=n.userData.piece;n.scale.set(e*i,Math.max(.001,t*s),e*r),n.position.y=o*t},sM=1.32;class zr{constructor(t,e){this.canvas=t,this.options=e;const i=new ga({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!e.studio,preserveDrawingBuffer:!!e.studio});this.renderer=i,this.quality=e.quality,i.setClearColor(0,0),i.toneMapping=as,i.toneMappingExposure=1.12,i.shadowMap.enabled=!0,i.shadowMap.type=Is,i.shadowMap.autoUpdate=!1;const s=new Xs(i);this.scene.environment=s.fromScene(new Id,.05).texture,this.scene.environmentIntensity=.1,s.dispose();const{air:r}=this;this.home.add(this.shell,this.drapes,this.stuff,this.lights),this.scene.add(r,this.home,this.marks);const o=new Ws("#b2aaf0",1.1);if(this.paint.push([this.metal.color,"#9189bd"],[this.wire.color,"#9189bd"],[this.wood.color,"#8a7a98"],[this.green.color,"#6f8f74"],[r.color,"#a39be0"],[r.groundColor,"#281f46"],[o.color,"#b2aaf0"],[this.floor.color,"#67608c"],[this.grass.color,"#4f5a78"],[this.side.color,"#7871a0"],[this.top.color,"#d6d1ee"],[this.top.emissive,"#6f68a0"],[this.glass.color,"#b9c4ff"],[this.glass.emissive,"#7f8ee8"],[this.leaf.color,"#a9a1d0"],[this.cloth.color,"#d3cbef"],[this.slat.color,"#c3bbe6"],[this.cloth.emissive,"#8b80bd"],[this.voile.color,"#e6e0f7"],[this.voile.emissive,"#8b80bd"],[this.slat.emissive,"#8b80bd"]),o.castShadow=!0,o.shadow.mapSize.setScalar(this.quality>1?1024:2048),o.shadow.radius=5,o.shadow.bias=-6e-4,o.shadow.normalBias=.03,this.moon=o,this.scene.add(o,o.target),this.scene.add(this.ground()),this.setTint(e.tint),this.compose(),this.watcher=new ResizeObserver(()=>this.resize()),e.studio){this.resize();return}const a=t.parentElement;this.stage=a,document.addEventListener("visibilitychange",this.seen),a.addEventListener("pointerdown",this.down),a.addEventListener("pointermove",this.move),a.addEventListener("pointerup",this.up),a.addEventListener("pointercancel",this.up),t.addEventListener("wheel",this.wheel,{passive:!1}),t.addEventListener("webglcontextlost",this.lost),t.addEventListener("webglcontextrestored",this.restored),this.watcher.observe(t.parentElement),this.resize()}canvas;options;renderer;scene=new Jn;camera=new Qe(Fo,1,1,160);composer;tiny=new cn(4,4);moon;home=new Ut;shell=new Ut;stuff=new Ut;lights=new Ut;marks=new Ut;shapes=new ra;drapes=new Ut;covers=[];looks=[];cloth=new Re({roughness:.95,emissiveIntensity:.45,side:Ve});slat=new Re({roughness:.6,emissiveIntensity:.45});voile=new Re({roughness:1,emissiveIntensity:.5,side:Ve,transparent:!0,opacity:.5,depthWrite:!1});air=new sa("#a39be0","#281f46",.66);glass=new Re({transparent:!0,opacity:.42,roughness:.15,emissiveIntensity:.35,depthWrite:!1});leaf=new Re({roughness:.6});shade=new qe({colorWrite:!1,depthWrite:!1});key="";built={shell:"",lamps:""};edit=null;chosen=null;grab=null;under=null;cast=0;studio;house;floor=new Re({roughness:.7});grass=new Re({roughness:.95});side=new Re({roughness:.85});own=new Map;top=new Re({roughness:.7,emissiveIntensity:.3});metal=new Re({roughness:.45,metalness:.25});wood=new Re({roughness:.8});green=new Re({roughness:1});wire=new Re({roughness:.6,transparent:!0,side:Ve,depthWrite:!1});walls=[];posts=[];pieces=[];hung=[];lamps=new Map;now={x:0,z:0,az:Ps-.75,pol:.42,dist:40};goal={x:0,z:0,az:Ps,pol:es,dist:28};framed=null;room=null;turned=Ps;touched=!1;insets={left:0,right:0,top:0,bottom:0};shift={x:0,y:0,gx:0,gy:0};size={w:1,h:1};raf=0;last=0;start=0;opened=!1;shadowsDirty=!0;quality;pace={frames:0,sum:0,skip:12};pointers=new Map;others=new Set;stage=null;gesture={moved:0,pinch:0};watcher;gone=!1;world;worldKey="";spot="";sky={condition:"",lit:new Set};daylit=0;lit="";hidden=!1;fits=28;coarse=!1;paint=[];dispose(){this.gone=!0,cancelAnimationFrame(this.raf),this.watcher.disconnect();const{canvas:t,stage:e}=this;document.removeEventListener("visibilitychange",this.seen),e?.removeEventListener("pointerdown",this.down),e?.removeEventListener("pointermove",this.move),e?.removeEventListener("pointerup",this.up),e?.removeEventListener("pointercancel",this.up),t.removeEventListener("wheel",this.wheel),t.removeEventListener("webglcontextlost",this.lost),t.removeEventListener("webglcontextrestored",this.restored),this.world?.dispose(),this.clear(),this.empty(this.marks),this.shapes.trim(new Set),this.studio?.target.dispose(),this.scene.environment?.dispose(),this.moon.shadow.dispose(),this.dropComposer(),this.tiny.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}compose(){if(this.dropComposer(),this.quality>0)return;const t=new Uv(this.renderer,new cn(4,4,{samples:4,type:Mn}));t.addPass(new Gv(this.scene,this.camera));const e=new ni(this.scene,this.camera,4,4);e.updateGtaoMaterial({radius:.55,distanceExponent:1.4,thickness:1.2,scale:1.25,samples:16}),e.blendIntensity=.95,t.addPass(e),t.addPass(new Bv),this.composer=t}dropComposer(){this.composer?.passes.forEach(t=>t.dispose()),this.composer?.dispose(),this.composer=void 0}clear(){this.empty(this.shell),this.walls=[],this.paved=[],this.posts=[],this.empty(this.drapes),this.covers=[],this.stuff.clear(),this.pieces=[],this.hung=[],this.dropLamps()}empty(t){t.traverse(e=>{e instanceof pt&&e.geometry.dispose(),e instanceof Zn&&e.dispose()}),t.clear()}dropLamps(){for(const{light:t}of this.lamps.values())t.shadow.dispose();this.lights.clear(),this.lamps.clear()}load(t,e,i){const s=!this.house,r=!s&&i===this.key,o=!r||JSON.stringify(this.house?.bounds)!==JSON.stringify(t.bounds),a=JSON.stringify([t.paint,t.rooms.map(c=>c.paint),t.rooms.map(c=>[c.kind,c.floor]),t.walls]),l=JSON.stringify(e);if(this.key=i,r||this.clear(),(!r||a!==this.built.shell)&&this.world?.renew(),this.house=t,(!r||a!==this.built.shell)&&(this.buildShell(t,r),this.built.shell=a),this.buildCovers(),this.buildPieces(t),(!r||l!==this.built.lamps)&&(this.dropLamps(),this.addLamps(e),this.built.lamps=l),this.mark(),this.shadowsDirty=!0,r){o&&this.aim(),this.wake();return}this.framed=null,this.room=null,this.touched=!1,this.aim(),s?this.now={...this.goal,...this.options.still?{}:{az:this.goal.az-.75,pol:.42,dist:this.goal.dist*1.45}}:this.options.still||(this.now={...this.now,dist:this.goal.dist*1.2}),this.opened=!1,this.start=this.options.still?-1e6:0,this.pace={frames:0,sum:0,skip:12},this.wake()}outdoor=({x:t,z:e})=>this.house?.roomAt(t,e)?.kind==="outdoor";buildPieces(t){this.stuff.clear(),this.pieces=[],this.hung=[];for(const e of t.pieces){const i=qo(e,this.shapes,this.outdoor(e));if(!i||(ur(i),Xo(i,this.options.tint,!!this.edit),el(i),this.pieces.push(i),this.stuff.add(i),!e.hang))continue;let s,r=.5;for(const o of this.walls){const{door:a,fence:l,high:c,x1:h,x2:f,z1:d,z2:u}=o.wall;if(a||l||c)continue;const m=Math.hypot(Math.max(h-e.x,0,e.x-f),Math.max(d-e.z,0,e.z-u));m<r&&(r=m,s=o)}s&&this.hung.push({piece:i,wall:s,size:1,down:0})}this.shapes.trim(new Set(this.pieces.map(e=>e.geometry))),this.bringCars(t)}bringCars(t){const e=[...new Set(t.pieces.flatMap(i=>i.car&&!Sh(i.car.shape)?[i.car.shape]:[]))];e.length!==0&&Promise.all(e.map(Fd)).then(i=>{this.gone||this.house!==t||!i.some(Boolean)||(this.pieces.forEach((s,r)=>{const{piece:o}=s.userData;if(!o.car||!Sh(o.car.shape)||this.grab)return;const a=qo(o,this.shapes);a&&(a.position.copy(s.position),a.visible=s.visible,a.scale.copy(s.scale),this.stuff.remove(s),this.stuff.add(a),this.pieces[r]=a)}),this.shapes.trim(new Set(this.pieces.map(s=>s.geometry))),this.mark(),this.shadowsDirty=!0,this.wake())})}buildShell(t,e){this.empty(this.shell),this.walls=[],this.paved=[];const{bounds:i}=t;i.x+i.w/2,i.z+i.d/2;const s=Math.hypot(i.w,i.d)/2+2;this.sunlight(t,0),this.lit="",Object.assign(this.moon.shadow.camera,{left:-s,right:s,top:s,bottom:-s,near:1,far:20+s}),this.moon.shadow.camera.updateProjectionMatrix();for(const r of t.rooms)for(const o of r.floor){const{color:a,made:l}=Eh(r.kind,r.paint),c=new pt(Fx(o.w,o.d,o.x+o.w/2,o.z+o.d/2,l,a),this.floor);c.receiveShadow=!0,this.shell.add(c),this.paved.push([c,r.paint?.made?Fr:r.paint?.floor?this.colored(r.paint.floor):r.kind==="outdoor"?this.grass:this.floor])}this.pave(),this.buildWalls(t.walls,e)}paved=[];pave(){for(const[t,e]of this.paved)t.material=this.edit?Fr:e}colored(t){const e=this.own.get(t);if(e)return e;const i=new Re({color:t,roughness:.82});return this.own.set(t,i),i}faces(t,e,i=this.side){const{house:s}=this;if(!s||!s.paint?.outside&&!s.rooms.some(o=>o.paint?.wall))return i;const r=(o,a)=>{const l=[0,.12,-.12].map(h=>s.roomAt(t+o+(o?0:h),e+a+(a?0:h))).find(Boolean),c=l&&l.kind!=="outdoor"?l.paint?.wall:s.paint?.outside;return c?this.colored(c):i};return[r(.26,0),r(-.26,0),i,i,r(0,.26),r(0,-.26)]}ground(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),i=e.createRadialGradient(128,128,30,128,128,128);i.addColorStop(0,"#fff"),i.addColorStop(.45,"#bbb"),i.addColorStop(1,"#000"),e.fillStyle=i,e.fillRect(0,0,256,256);const s=new pt(new je(1,1),new Re({color:"#4b4673",roughness:.95,transparent:!0,alphaMap:new Pn(t),depthWrite:!1}));return s.name="ground",s.renderOrder=-1,this.paint.push([s.material.color,"#4b4673"]),s.rotation.x=-Math.PI/2,s.receiveShadow=!0,s}buildWalls(t,e){const{glass:i,leaf:s,shade:r,side:o,top:a}=this,{posts:l,runs:c}=e_(t,_i,_i*.6),h=Math.min(.045,.8/Math.max(1,c.length)),f=new Map,d=(u,m,S,v,p,_)=>{const M=new pt(new Ne(u,m,S).translate(0,m/2,0),v);return M.position.set(p,0,_),M.receiveShadow=v!==i,this.shell.add(M),M};c.forEach((u,m)=>{const{along:S,at:v,cut:p,wall:_}=u,M=S==="x",g=_.fence?_i*.6:_i,y=u.from+p[0],w=u.to-p[1],x=w-y,b=(y+w)/2,A=M?b:v,R=M?v:b,P=M?x:g,I=M?g:x,z=[],L=[this.house?.roomAt(M?A:A+.3,M?R+.3:R)?.id,this.house?.roomAt(M?A:A-.3,M?R-.3:R)?.id],O=(k,$,at,V,ot,K=A,yt=R)=>{const dt=d(at,1,V,ot,K,yt);return z.push({mesh:dt,from:k,to:$}),dt},G=k=>{const $={wall:_,bits:z,cap:k,height:.01,delay:.12+m*h,snap:e,front:0,sides:L};this.walls.push($),f.set(u,$)};if(x<.01){G();return}if(_.door){const k=_.flip??0,$=k&1?1:-1,at=(_.out?.5:1.15)*(k&2?1:-1)*$,V=O(0,.96,x-.04,.055,this.house?.paint?.door?this.colored(this.house.paint.door):s,M?A+$*x/2:A,M?R:R+$*x/2);V.geometry.translate(-$*x/2,0,0),V.rotation.y=(M?0:-Math.PI/2)-at,V.castShadow=!0,G();return}if(_.look){const{look:k}=_,$={metal:this.metal,light:a,wood:this.wood,glass:i,wire:this.wire,green:this.green};k==="wire"&&!this.wire.alphaMap&&(this.wire.alphaMap=Wv(),this.wire.needsUpdate=!0);for(const V of Vv(k,x,_.high/Rs*(Mh.has(k)?Bh:hr))){const ot=new pt(V.shape,$[V.stuff]);ot.position.set(A,0,R),ot.rotation.y=M?0:-Math.PI/2,ot.receiveShadow=V.stuff!=="glass",ot.castShadow=V.stuff!=="glass"&&V.stuff!=="wire",this.shell.add(ot),z.push({mesh:ot,from:0,to:1})}const at=Hv[k];G(at?d(M?x:at,ll,M?at:x,this.metal,A,R):void 0);return}const H=_.fence?o:this.faces(A,R);if(_.window){O(0,Cs,P,I,H),O(Wn,1,P,I,H),O(Cs,Wn,M?P:.05,M?.05:I,i);const k=Math.max(1,Math.round(x/.9));for(let $=0;$<=k;$+=1){const at=-x/2+.0225+(x-.045)*$/k;O(Cs,Wn,M?.045:.075,M?.075:.045,a,M?A+at:A,M?R:R+at)}}else O(0,1,P,I,H);if(G(d(P,ll,I,a,A,R)),_.fence)return;const et=[u.from-(p[0]?.035:0),u.to+(p[1]?.035:0)],U=et[1]-et[0],F=(et[0]+et[1])/2;for(const[k,$]of _.window?[[0,Cs],[Wn,1]]:[[0,1]]){const at=d(M?U:.07,dr*($-k)*Math.min(1,(_.high??Rs)/Rs),M?.07:U,r,M?F:v,M?v:F);at.position.y=dr*k,at.castShadow=!0,at.receiveShadow=!1,at.layers.set(Oo)}}),this.posts=l.map(u=>({body:d(u.size,1,u.size,this.faces(u.x,u.z),u.x,u.z),cap:d(u.size,ll,u.size,a,u.x,u.z),walls:u.runs.map(m=>f.get(m))}))}setCovers(t){const e=s=>JSON.stringify(s.map(({open:r,...o})=>o)),i=e(t)===e(this.looks);if(!(i&&t.every((s,r)=>s.open===this.looks[r].open))){this.looks=t,i||this.buildCovers();for(const s of t)for(const r of this.covers)r.key===`${s.part}|${s.id}`&&(r.goal=s.open);this.wake()}}buildCovers(){const t=new Map(this.covers.map(e=>[e.key,e.now]));this.empty(this.drapes),this.covers=[];for(const e of this.looks){const i=this.house?.parts.find(O=>O.id===e.part&&O.type==="window"),s=i?.along==="x",r=i&&this.walls.find(({wall:O})=>O.window&&(s?O.z1===O.z2&&Math.abs(O.z1-i.z)<.4&&i.x>O.x1&&i.x<O.x2:O.x1===O.x2&&Math.abs(O.x1-i.x)<.4&&i.z>O.z1&&i.z<O.z2));if(!i||!r)continue;const{x1:o,x2:a,z1:l,z2:c}=r.wall,h=Math.max(.3,Math.hypot(a-o,c-l)),f=new Ut;f.position.set((o+a)/2,0,(l+c)/2),f.rotation.y=(s?0:Math.PI/2)+(e.side>0?0:s?Math.PI:-Math.PI);const{kind:d}=e,u=d==="curtain"||d==="left"||d==="right"||d==="sheer",m=_i/2+(u||d==="vertical"?.055:.03)+e.layer*.07,S=new Ut;f.add(S);const v=(O,G=S)=>(O.receiveShadow=!0,G.add(O),O),p=()=>{const O=v(new pt(new Ne(1,1,.05).translate(.5,-.5,0),this.shade),f);return O.castShadow=!0,O.receiveShadow=!1,O.layers.set(Oo),O.position.y=dr*Wn,O},_=new re,M=new N,g=new N,y=new Ci,w=(O,G,H)=>{const et=v(new Zn(G,H,O));return et.frustumCulled=!1,{mesh:et,put:(U,F,k,$,at,V=1)=>et.setMatrixAt(U,_.compose(g.set(F,k,$),y,M.set(V,at,1)))}},[x,b,A]=u?[h+.16,.03,.03]:d==="shutter"?[h+.06,.13,.12]:[h+.04,.06,.07],R=v(new pt(d==="roller"||d==="zebra"?new Ue(.036,.036,x,14).rotateZ(Math.PI/2):new Ne(x,b,A),this.top)),P=Wn-Cs;let I;if(u){const O=d==="left"?[-1]:d==="right"?[1]:[-1,1],G=h/O.length,H=Math.max(3,Math.round(G*2/.3)),et=new je(1,1,H*8,1).translate(.5,-.5,0),U=et.getAttribute("position");for(let $=0;$<U.count;$+=1)U.setZ($,Math.sin(U.getX($)*H*Math.PI*2)*.032);et.computeVertexNormals();const F=d==="sheer",k=O.map(($,at)=>({s:$,cloth:v(new pt(at?et.clone():et,F?this.voile:this.cloth)),core:F?null:p()}));if(F)for(const{cloth:$}of k)$.renderOrder=1;I=($,at)=>{const V=$*(Wn+.05);R.position.y=V;for(const{cloth:ot,core:K,s:yt}of k){const dt=En.lerp(.26*G,G+.015,at);ot.position.set(yt*(h+.06)/2,V,0),ot.scale.set(-yt*(dt+.03),$*(P+.14),1),K&&(K.position.x=yt*h/2,K.scale.set(-yt*dt,dr*P,1))}}}else{const O=p();O.position.x=-h/2;const G=(H,et=1,U=1)=>{O.visible=H>.02,O.scale.set(h*U,dr*P*Math.max(.01,et),1)};if(d==="vertical"){const H=Math.max(4,Math.round(h/.12)),{mesh:et,put:U}=w(H,new Ne(1,1,.012).translate(0,-.5,0),this.slat);I=(F,k)=>{const $=F*(Wn+.02);R.position.y=$+.02;const at=En.lerp(.026,h/H,k);y.setFromAxisAngle(g.set(0,1,0),En.lerp(1.35,.2,k));for(let V=0;V<H;V+=1)U(V,-h/2+at*(V+.5),$,0,F*(P+.06),h/H*.94);et.instanceMatrix.needsUpdate=!0,G(k,1,Math.max(.01,k))}}else if(d==="roller"||d==="zebra"){const H=v(new pt(new Ne(h-.03,1,.008).translate(0,-.5,0),d==="zebra"?this.voile:this.cloth)),et=v(new pt(new Ne(h-.01,.026,.026),this.top)),U=d==="zebra"?w(6,new Ne(h-.03,1,.014).translate(0,-.5,0),this.cloth):null;I=(F,k)=>{const $=F*(Wn+.015),at=Math.max(.05,F*(P+.03)*k);if(R.position.y=$+.02,H.position.y=$,H.scale.y=at,et.position.y=$-at,U){const V=F*(P+.03)/6;for(let ot=0;ot<6;ot+=1){const K=at-ot*V,yt=Math.max(0,Math.min(K,V*.56));U.put(ot,0,$-Math.max(0,K-yt),0,Math.max(1e-4,yt))}U.mesh.instanceMatrix.needsUpdate=!0}G(k,k)}}else{const H=d==="slats"?13:d==="shutter"?10:5,et=d==="slats"?.008:d==="shutter"?.026:.022,{mesh:U,put:F}=w(H,new Ne(d==="shutter"?h+.02:h-.02,1,et).translate(0,-.5,0),d==="roman"?this.cloth:this.slat),k=d==="slats"?[-1,1].map($=>{const at=v(new pt(new Ne(.012,1,.012).translate(0,-.5,0),this.top));return at.position.x=$*h*.32,at.position.z=.016,at}):[];I=($,at)=>{const V=$*(Wn+.01),ot=En.lerp(d==="slats"?.011:d==="shutter"?.004:.026,$*(P+.02)/H,at);R.position.y=V+(d==="shutter"?.05:.02),d==="slats"?y.setFromAxisAngle(g.set(1,0,0),En.lerp(1.2,.5,at)):y.identity();for(let K=0;K<H;K+=1)d==="roman"?F(K,0,V-K*ot,(K%2?.012:0)+(1-at)*.006*(H-K),Math.max(.13,ot*1.03)):F(K,0,V-K*ot,0,d==="slats"?Math.max(.05,ot*1.02):ot*.88);for(const K of k)K.position.y=V,K.scale.y=H*ot;U.instanceMatrix.needsUpdate=!0,G(at,at)}}}const z=`${e.part}|${e.id}`,L={key:z,group:f,hang:S,off:m,inner:!!(r.wall.out&&r.wall.out[s?1:0]*e.side<0),front:-1,wall:r,w:h,now:t.get(z)??(this.opened?e.open:1),goal:e.open,lay:I};I(r.height,1-L.now),this.covers.push(L),this.drapes.add(f)}this.shadowsDirty=!0}coverAt(t){const e=this.ray(t.clientX,t.clientY),i=Math.min(.25,this.grain*(t.pointerType==="mouse"?4:14));let s,r=1/0;for(const a of this.covers){const{height:l}=a.wall,c=new Kn(new N(-a.w/2-i,l*Cs-i,-_i/2-.1),new N(a.w/2+i,l*Wn+i,_i/2+.16)),h=e.ray.clone().applyMatrix4(a.group.matrixWorld.clone().invert()).intersectBox(c,new N);if(!h)continue;const f=h.applyMatrix4(a.group.matrixWorld).distanceTo(e.ray.origin);f<r&&(r=f,s=a)}if(!s)return;const o=e.intersectObjects(this.shell.children,!1)[0];return o&&o.distance<r-.4?void 0:s.key.slice(s.key.indexOf("|")+1)}static budget(t){return t>1?5:t>0?8:10}addLamps(t){const e=Math.min(zr.budget(this.quality),this.renderer.capabilities.maxTextures-6);t.forEach((i,s)=>{const r=s<e,o=new k0("#ffffff",0,r?7.5*i.reach:2.6*i.reach,1.7);o.position.set(i.x,1.32,i.z),r&&(o.castShadow=!0,o.shadow.mapSize.setScalar(this.quality>1?256:512),o.shadow.camera.near=.08,o.shadow.camera.far=8*i.reach+1,o.shadow.radius=4,o.shadow.bias=-.004,o.shadow.normalBias=.03),this.lights.add(o),this.lamps.set(i.id,{light:o,power:0,goal:0,color:new bt("#fff"),aim:new bt("#fff")})})}setLamp(t,e){const i=this.lamps.get(t);if(!i)return;const s=i.aim.getHex();i.aim.set(e.color),!(i.goal===e.power&&s===i.aim.getHex())&&(i.power<.05&&i.color.copy(i.aim),i.goal=e.power,this.wake())}focus(t,e=null){t&&this.world?.go(1),this.framed=t,this.room=t&&e,this.touched=!1,this.aim(),this.wake()}zoom(t){const{world:e}=this;if(!(e&&!this.edit&&e.landing(Math.log(t)))){if(e&&!this.edit&&(e.goal>1||t>1&&this.goal.dist*t>this.fits*1.16)){e.goal<=1&&this.focus(null),e.pull(Math.log(t)),this.wake();return}this.goal.dist=Rn(this.goal.dist*t,5,70),this.touched=!0,this.wake()}}setWorld(t,e){if(e!==this.worldKey){if(this.worldKey=e,this.world&&t&&this.spot===`${t.lat},${t.lon}`){this.world.renew(t);return}this.spot=t?`${t.lat},${t.lon}`:"",this.world?.dispose(),this.world=t?new Wd(t,{light:this.quality>1,sharp:Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),renderer:this.renderer,still:()=>this.options.still,house:()=>this.house,around:()=>!this.edit&&(this.opened||!!this.world?.there),onAround:i=>this.options.onAround?.(i),outdoors:()=>this.quality>1?[]:this.pieces.filter(i=>this.house?.roomAt(i.position.x,i.position.z)?.kind==="outdoor"),wake:()=>this.wake(),onGoing:i=>this.options.onGoing?.(i),onStop:i=>this.options.onStop?.(i)}):void 0,this.world?.setSky(this.sky),this.wake()}}setSky(t){this.sky=t,this.world?.setSky(t)}travel(t){!this.world||this.edit||(t>1&&this.focus(null),this.world.go(t),this.wake())}marksOutside(){return this.world?.marks(this.camera,this.size)??null}daylight(){const{house:t,moon:e,world:i}=this,s=i?.day??0;if(s===0&&this.daylit===0||!t)return;this.daylit=s,this.dye();const r=i?.night??0,o=i?.grey??0;this.renderer.toneMappingExposure=de(1.12,1.05,s),i&&(e.color.lerp(i.sunColor,s),this.air.color.lerp(new bt("#dbe9ff").lerp(new bt("#6f7bab"),r),s),this.air.groundColor.lerp(new bt("#b9a78d").lerp(new bt("#1a1c36"),r),s)),e.intensity=de(1.1,de(2.6,.42,r)*de(1,.25,o),s);const a=this.scene.getObjectByName("ground");a.material.opacity=(this.options.bare?.6:1)*(i?.ground??1),a.visible=a.material.opacity>.01;const l=Math.round(s*4)/4,c=i?.beam,h=l&&c?[l,c.x.toFixed(1),c.y.toFixed(1),c.z.toFixed(1)].join():"";h!==this.lit&&(this.lit=h,this.sunlight(t,l),this.castShadows(!0))}sunlight({bounds:t},e){const{moon:i}=this,s=t.x+t.w/2,r=t.z+t.d/2;i.position.set(-2.6,15,-5.5),i.target.position.set(s,0,r),i.target.updateMatrixWorld(),e>0&&this.world&&i.position.lerp(this.world.beam.clone().multiplyScalar(17),e),i.position.x+=s,i.position.z+=r}roof(t){if(this.home.visible=!this.world?.closed,t!==this.hidden){this.hidden=t,this.drapes.visible=!t;for(const e of this.pieces)e.visible=!t||this.house?.roomAt(e.position.x,e.position.z)?.kind==="outdoor";if(!t)for(const e of this.hung)e.piece.visible=e.size>.02}}setInsets(t){this.insets=t,this.aim(),this.wake()}setTint(t){this.options.tint=t,this.dye(),this.repaint(),this.wake()}repaint(){for(const t of new Map(this.pieces.map(e=>[e.geometry,e])).values())Xo(t,this.options.tint,!!this.edit);this.pieces.forEach(el)}dye(){const{tint:t}=this.options,e=new bt;if(this.edit){for(const[i,s]of this.paint)i.set(s===eM?t(s):tM[s]??dl[s]??t(s));return}for(const[i,s]of this.paint)i.set(t(s)),this.daylit>0&&dl[s]&&i.lerp(e.set(dl[s]),this.daylit)}setStill(t){this.options.still=t}setEdit(t){if(t===this.edit)return;t&&this.world?.unload();const e=!t!=!this.edit;e&&(this.touched=!1),this.edit=t,e&&(this.renderer.toneMapping=t?kr:as,this.dye(),this.repaint(),this.pave()),this.grab=null,this.chosen=null,this.mark(),this.aim(),this.wake()}select(t){t!==this.chosen&&(this.chosen=t,this.mark(),this.wake())}selectedAt(){if(!this.edit||!this.chosen)return null;if(this.edit==="pieces"){const i=this.pieceOf(this.chosen);return i&&this.project(i.position.x,i.position.y+(i.geometry.boundingBox?.max.y??.5)*i.scale.y+.25,i.position.z)}const t=this.partOf(this.chosen);if(!t)return null;const e=this.grab?.live?this.grab.at:t;return this.project(e.x,this.over(t)+.3,e.z)}pointAt(t,e){const i=this.canvas.getBoundingClientRect();if(t<i.left||t>i.right||e<i.top||e>i.bottom)return null;const s=this.ray(t,e).ray.intersectPlane(new In(new N(0,1,0),0),new N);return s&&{x:s.x,z:s.z}}ray(t,e){const i=this.canvas.getBoundingClientRect(),s=new Fp;return s.setFromCamera(new Tt((t-i.left)/i.width*2-1,1-(e-i.top)/i.height*2),this.camera),s}partOf(t){return t?[...this.house?.parts??[],...this.house?.sides??[]].find(e=>e.id===t)??null:null}over(t){const e=t.type==="line"||t.type==="wall"?this.walls.filter(({wall:i})=>!i.door&&(t.along==="x"?i.z1===i.z2&&Math.abs(i.z1-t.z)<.02&&(i.x1+i.x2)/2>t.x-t.w/2&&(i.x1+i.x2)/2<t.x+t.w/2:i.x1===i.x2&&Math.abs(i.x1-t.x)<.02&&(i.z1+i.z2)/2>t.z-t.w/2&&(i.z1+i.z2)/2<t.z+t.w/2)).map(({wall:i})=>this.edited(i)):[];return(this.house?.height??1)*(e.length>0?Math.max(...e):cl)}edited(t){return t.high?cl*t.high/Rs:t.fence?kh:cl}pieceOf(t){return this.pieces.find(e=>e.userData.piece.id===t)??null}get grain(){return 2*this.now.dist*Math.tan(Fo*Math.PI/360)/this.size.h}hit(t){const{ray:e}=this.ray(t.clientX,t.clientY),i=this.grain*(t.pointerType==="mouse"?8:18),s=l=>e.intersectPlane(new In(new N(0,1,0),-l),new N);if(this.edit==="parts"){if(!this.house)return null;let l=null,c=Math.max(.3,i);for(const h of[...this.house.parts,...this.house.sides]){const f=s(this.over(h));if(!f)continue;const d=h.along==="x"?f.x-h.x:f.z-h.z,u=h.along==="x"?f.z-h.z:f.x-h.x,m=Math.hypot(Math.max(0,Math.abs(d)-h.w/2),u)+(h.type!=="line"?0:h.whole?.12:.08);m<c&&(c=m,l={part:h,at:f})}return l&&{id:l.part.id,x:l.at.x,z:l.at.z}}let r=null,o=1/0;for(const l of this.pieces){const c=l.geometry.boundingBox,h=c.getSize(new N),f=c.clone().expandByVector(new N(Math.max(0,i-h.x/2),.02,Math.max(0,i-h.z/2)));if(!e.clone().applyMatrix4(l.matrixWorld.clone().invert()).intersectBox(f,new N))continue;const u=h.x*l.scale.x*h.z*l.scale.z*(l.userData.piece.id===this.chosen?.4:1);u<o&&(o=u,r=l)}const a=r&&s(r.userData.piece.y??0);return r&&a?{id:r.userData.piece.id,x:a.x,z:a.z}:null}snap(t,e,i){const s=this.house,r=String(t.userData.piece.kind),o=t.geometry.boundingBox,a=Math.cos(t.rotation.y),l=Math.sin(t.rotation.y),c=[o.min.x,o.max.x].flatMap(v=>[o.min.z,o.max.z].map(p=>[v*t.scale.x,p*t.scale.z])).map(([v,p])=>[v*a+p*l,p*a-v*l]),h=Math.min(...c.map(v=>v[0])),f=Math.max(...c.map(v=>v[0])),d=Math.min(...c.map(v=>v[1])),u=Math.max(...c.map(v=>v[1])),m={x:Math.round(e*20)/20,z:Math.round(i*20)/20};if(!r.endsWith("rug")){const v=[...s.lines,...s.parts.filter(p=>p.type==="wall").map(p=>{const _=p.along==="x"?p.x:p.z;return{along:p.along,at:p.along==="x"?p.z:p.x,from:_-p.w/2,to:_+p.w/2}})];for(const p of["x","z"]){const _=p==="x"?i:e,M=p==="x"?e:i,g=p==="x"?h:d,y=p==="x"?f:u;let w=.24;for(const x of v)if(!(x.along===p||_<x.from-.05||_>x.to+.05))for(const b of[x.at+_i/2+.01-g,x.at-_i/2-.01-y])Math.abs(b-M)<w&&(w=Math.abs(b-M),m[p]=b)}}const{bounds:S}=s;return{x:Rn(m.x,S.x,S.x+S.w),z:Rn(m.z,S.z,S.z+S.d)}}slideTo(t,e,i){const{bounds:s,lines:r,parts:o}=this.house;if(t.type==="wall")return{x:Rn(Math.round(e*20)/20,s.x,s.x+s.w),z:Rn(Math.round(i*20)/20,s.z,s.z+s.d),along:t.along};const a=[...r,...o.filter(h=>h.type==="wall"&&t.type!=="line").map(h=>{const f=h.along==="x"?h.x:h.z;return{along:h.along,at:h.along==="x"?h.z:h.x,from:f-h.w/2,to:f+h.w/2}})];let l={x:t.x,z:t.z,along:t.along},c=1/0;for(const h of a){const f=Math.min(t.w/2+.1,(h.to-h.from)/2),d=Rn(Math.round((h.along==="x"?e:i)*20)/20,h.from+f,h.to-f),u=h.along==="x"?{x:d,z:h.at}:{x:h.at,z:d},m=Math.hypot(u.x-e,u.z-i)+(h.to-h.from<t.w?1.5:0);m<c&&(c=m,l={...u,along:h.along})}return l}drag(t){const e=this.grab,i=this.edit==="parts"?this.over(this.partOf(e.id)):this.pieceOf(e.id)?.userData.piece.y??0,s=this.ray(t.clientX,t.clientY).ray.intersectPlane(new In(new N(0,1,0),-i),new N);if(s){if(e.live||(e.live=!0,this.chosen!==e.id&&(this.chosen=e.id,this.options.onPick(e.id))),this.edit==="pieces"){const r=this.pieceOf(e.id);if(!r)return;e.at=this.snap(r,s.x+e.dx,s.z+e.dz),r.position.set(e.at.x,i+.06,e.at.z);const o=performance.now();this.quality<2&&o-this.cast>110&&(this.cast=o,this.shadowsDirty=!0)}else{const r=this.house.parts.find(o=>o.id===e.id);if(!r)return;e.at=this.slideTo(r,s.x+e.dx,s.z+e.dz)}this.mark(),this.wake()}}mark(){this.empty(this.marks);const{house:t}=this;if(!t||!this.edit)return;const e=(s,r,o,a,l,c=!1)=>{const h=new pt(new Ne(s,r,o),new qe({color:a,opacity:l,transparent:!0,depthTest:c,depthWrite:!1,toneMapped:!1}));return this.marks.add(h),h};if(this.edit==="pieces"){const s=this.chosen&&this.pieceOf(this.chosen);if(!s)return;const r=s.geometry.boundingBox,o=(r.max.x-r.min.x)*s.scale.x+.14,a=(r.max.z-r.min.z)*s.scale.z+.14,l=new Ut;l.position.set(s.position.x,s.position.y+.03,s.position.z),l.rotation.y=s.rotation.y;const c=(r.min.x+r.max.x)/2*s.scale.x,h=(r.min.z+r.max.z)/2*s.scale.z;e(o,.01,a,fr,.24,!0).position.set(c,0,h);for(const f of[-1,1])e(o,.02,.045,fr,1).position.set(c,0,h+f*a/2),e(.045,.02,a,fr,1).position.set(c+f*o/2,0,h);e(.16,.02,.16,fr,1).position.set(c,0,h+a/2+.16),l.add(...this.marks.children),this.marks.add(l);return}const i=t.sides.find(s=>s.id===this.chosen);for(const s of i?[...t.parts,i]:t.parts){const r=s.id===this.chosen,o=r&&this.grab?.live?{...s,...this.grab.at}:s,a=s.w-.06,l=s.look?r?.14:.07:r?.3:.2;e(o.along==="x"?a:l,.05,o.along==="x"?l:a,r?fr:iM[s.type],r?1:.82).position.set(o.x,this.over(s)+.04,o.z)}}floorings=t=>t==="outdoor"?[...Sr.slice(5),...Sr.slice(0,5)]:Sr.slice(0,5);hues(t,e){return{wall:"#ece7df",floor:Eh(t??"",{made:e}).color,wood:"#c39a6b",fabric:"#d5c8b5",door:"#c39a6b",roof:"#b0603f",outside:"#ece7df"}}parts(t){return t_(t,this.shapes,this.outdoor(t)).map(e=>({...e,finishes:zd(t.kind,e.slot)?Vr:[]}))}thumb(t,e,i,s){if(!this.studio){const v=new Jn,p=new Ws("#ffffff",2.3);p.position.set(2,5,3),v.add(new sa("#ffffff","#b9b2a8",1.7),p),this.studio={scene:v,camera:new Qe(24,1,.1,60),target:new cn(144,144,{samples:4})}}const{camera:o,scene:a,target:l}=this.studio,c=new ra,h=qo({kind:t,x:0,z:0,w:e,d:i,p:s?.p,room:s?.room,t:s?.t},c);if(!h)return"";Xo(h,this.options.tint,!0),el(h),a.add(h);const f=h.geometry.boundingBox.getBoundingSphere(new Xi);o.position.copy(f.center).add(new N(.62,.66,1).normalize().multiplyScalar(f.radius*1.04/Math.sin(12*Math.PI/180))),o.lookAt(f.center),this.renderer.setRenderTarget(l),this.renderer.clear(),this.renderer.render(a,o);const d=new Uint8Array(20736*4);this.renderer.readRenderTargetPixels(l,0,0,144,144,d),this.renderer.setRenderTarget(null),a.remove(h),c.trim(new Set);const u=document.createElement("canvas");u.width=u.height=144;const m=u.getContext("2d"),S=m.createImageData(144,144);for(let v=0;v<144;v+=1)for(let p=0;p<144;p+=1){const _=((143-v)*144+p)*4,M=(v*144+p)*4,g=d[_+3]/255;for(let y=0;y<3;y+=1)S.data[M+y]=g?255*Math.min(1,d[_+y]/255/g)**(1/2.2):0;S.data[M+3]=d[_+3]}return m.putImageData(S,0,0),u.toDataURL()}project(t,e,i){const s=new N(t,e,i).project(this.camera);return{x:(s.x*.5+.5)*this.size.w,y:(.5-s.y*.5)*this.size.h}}get center(){return{x:this.now.x,z:this.now.z,az:this.now.az}}aim(){const{left:t,right:e,top:i,bottom:s}=this.insets,{w:r,h:o}=this.size;if(this.shift.gx=(e-t)/2/r,this.shift.gy=(s-i)/2/o,!this.house||this.touched)return;const a=Math.max(.2,(r-t-e)/r),l=Math.max(.2,(o-i-s)/o),c=this.house.bounds,h=this.framed??c,f=r*a/(o*l)<.95&&c.w>c.d*1.25?Math.PI/2:0,d=this.edit?0:Ps;if(this.options.studio){this.frameForPicture(c,this.options.studio.az);return}(!this.framed||f+d!==this.turned)&&(this.goal.az=d+f,this.turned=f+d),this.goal.pol=this.edit?.36:this.framed?.68:es,this.goal.x=h.x+h.w/2,this.goal.z=h.z+h.d/2;const u=Math.tan(Fo*Math.PI/360),{az:m}=this.goal,S=new N(Math.cos(m),0,-Math.sin(m)),v=(p,_)=>{const M=new N(Math.sin(_)*Math.sin(m),Math.cos(_),Math.sin(_)*Math.cos(m)),g=new N().crossVectors(M,S);let y=5;for(const w of[-1,1])for(const x of[-1,1])for(const b of[0,No*.8]){const A=new N(w*p.w/2,b-.3,x*p.d/2);y=Math.max(y,A.dot(M)+Math.abs(A.dot(S))/(u*(r/o)*a),A.dot(M)+Math.abs(A.dot(g))/(u*l))}return y};this.fits=v(c,es)*(this.options.bare?.92:1.05),this.goal.dist=this.framed?Math.max(v(h,this.goal.pol)*1.16,8):this.edit?v(h,this.goal.pol)*1.05:this.fits,this.layGround(c)}frameForPicture(t,e){const{away:i,sides:s}=zr.seen(t,e),r=Math.tan(Fo*Math.PI/360),o=Math.max(...s.map(({across:a,back:l,up:c})=>l+Math.max(Math.abs(a)/(r*(this.size.w/this.size.h)),Math.abs(c)/r)))*sM;this.goal={x:i.x,z:i.z,az:e,pol:es,dist:o},this.layGround(t)}layGround(t){const e=this.scene.getObjectByName("ground"),i=Math.max(t.w,t.d)*2.2+18;this.options.bare?(e.scale.set(t.w*1.5,t.d*1.5,1),e.material.opacity=.6):e.scale.set(i,i,1),e.position.set(t.x+t.w/2,-.045,t.z+t.d/2)}static seen(t,e){const i=new N(Math.sin(es)*Math.sin(e),Math.cos(es),Math.sin(es)*Math.cos(e)),s=new N(Math.cos(e),0,-Math.sin(e)),r=new N().crossVectors(i,s),o=[-1,1].flatMap(a=>[-1,1].flatMap(l=>[0,No].map(c=>{const h=new N(a*t.w/2,c-.3,l*t.d/2);return{across:h.dot(s),back:h.dot(i),up:h.dot(r)}})));return{away:{x:t.x+t.w/2,z:t.z+t.d/2},sides:o}}pose(t,e=0){if(this.dropLamps(),t){this.addLamps([t]);for(const i of this.lamps.values())i.power=i.goal=e*t.reach**1.4}return this.start=-1e6,this.shadowsDirty=!0,t||this.tick(performance.now()),this.shadowsDirty=!0,this.tick(performance.now()),this.moon.shadow.autoUpdate=!1,new re().multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse).toArray()}resize(){const{studio:t}=this.options;if(t){this.size={w:t.w,h:t.h},this.renderer.setPixelRatio(1),this.renderer.setSize(t.w,t.h,!1),this.camera.aspect=t.w/t.h,this.aim();return}const e=this.canvas.parentElement.getBoundingClientRect(),i=Math.max(1,this.canvas.parentElement.clientWidth||Math.round(e.width)),s=Math.max(1,this.canvas.parentElement.clientHeight||Math.round(e.height));this.size={w:i,h:s};const r=[2,1.25,1][this.quality]??1,o=([32e5,16e5,9e5][this.quality]??9e5)*(this.coarse?.5:1),a=Math.min(window.devicePixelRatio||1,r,Math.max(this.coarse?.5:.6,Math.sqrt(o/(i*s))));this.renderer.setPixelRatio(a),this.renderer.setSize(i,s,!1),this.composer?.setPixelRatio(a),this.composer?.setSize(i,s),this.camera.aspect=i/s,this.aim(),this.wake()}down=t=>{if(t.target!==this.canvas){if(t.pointerType!=="touch"||this.edit)return;this.others.add(t.pointerId),this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.gesture.moved=7,this.gesture.pinch=0;return}try{this.canvas.setPointerCapture(t.pointerId)}catch{}if(this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.pointers.size===1&&(this.gesture.moved=0),this.gesture.pinch=0,this.pointers.size>1)this.drop(!1);else if(this.edit){const e=this.hit(t);this.under=e?.id??null;const i=e&&this.edit==="parts"?this.partOf(e.id):null,s=e&&(this.edit==="pieces"?this.pieceOf(e.id)?.position:i?.whole?null:i);this.grab=e&&s?{id:e.id,dx:s.x-e.x,dz:s.z-e.z,live:!1,at:{x:s.x,z:s.z}}:null}};move=t=>{const e=this.pointers.get(t.pointerId);if(!e)return;const i=t.clientX-e.x,s=t.clientY-e.y;if(this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),!(this.pointers.size===1&&this.others.has(t.pointerId))){if(this.gesture.moved+=Math.abs(i)+Math.abs(s),this.pointers.size===1&&this.world?.turn(i,s)){this.wake();return}if(this.pointers.size===2){const[r,o]=[...this.pointers.values()],a=Math.max(1,Math.hypot(r.x-o.x,r.y-o.y));if(this.gesture.pinch&&this.zoom(this.gesture.pinch/a),this.gesture.pinch=a,this.world&&(this.world.busyHands=!0),this.world&&this.world.goal>1)return;this.slide(i/2,s/2)}else this.grab?this.gesture.moved>6&&this.drag(t):(this.edit?!t.shiftKey:t.shiftKey)?this.gesture.moved>6&&this.slide(i,s):this.gesture.moved>6&&(this.touched=!0,this.goal.az-=i*.0055,this.goal.pol=Rn(this.goal.pol-s*.004,.12,1.12),this.wake())}};drop(t){const{grab:e}=this;if(this.grab=null,!e?.live)return;const i=this.edit==="pieces"&&this.pieceOf(e.id);i&&(ur(i),t||(i.position.x=i.userData.piece.x,i.position.z=i.userData.piece.z)),this.shadowsDirty=!0,this.mark(),this.wake(),t&&this.options.onDrop(e.id,e.at)}slide(t,e){const i=this.house?.bounds;if(!i)return;this.touched=!0;const s=this.now.dist/this.size.h*.6,r=Math.cos(this.now.az),o=Math.sin(this.now.az);this.goal.x=Rn(this.goal.x-(t*r+e*o)*s,i.x-1,i.x+i.w+1),this.goal.z=Rn(this.goal.z-(-t*o+e*r)*s,i.z-1,i.z+i.d+1),this.wake()}up=t=>{const e=this.pointers.size===1&&this.pointers.has(t.pointerId)&&this.gesture.moved<=6&&t.type==="pointerup";if(!this.pointers.has(t.pointerId))return;if(this.pointers.delete(t.pointerId),this.others.delete(t.pointerId),this.gesture.pinch=0,this.world&&this.pointers.size<2&&(this.world.busyHands=!1),this.edit){this.drop(t.type==="pointerup"),e&&this.options.onPick(this.under);return}if(!e)return;if(this.world?.on){this.travel(this.world.closer);return}const i=this.ray(t.clientX,t.clientY).ray.intersectPlane(new In(new N(0,1,0),-.3),new N);this.options.onTap(i&&{x:i.x,z:i.z},this.coverAt(t))};wheel=t=>{t.preventDefault(),this.zoom(Math.exp(t.deltaY*.0011))};lost=t=>{t.preventDefault(),cancelAnimationFrame(this.raf),this.raf=0,window.setTimeout(()=>{!this.gone&&this.renderer.getContext().isContextLost()&&this.options.onGiveUp()},6e3)};setAway(t){this.away!==t&&(this.away=t,t?(cancelAnimationFrame(this.raf),this.raf=0):this.wake())}away=!1;seen=()=>{this.pace={frames:0,sum:0,skip:12}};restored=()=>{this.shadowsDirty=!0,this.wake()};wake(){this.raf||this.gone||this.away||this.options.studio||!this.house||this.renderer.getContext().isContextLost()||(this.last=performance.now(),this.pace.skip=Math.max(this.pace.skip,3),this.raf=requestAnimationFrame(this.tick))}inside({sides:t,wall:e}){const{framed:i,room:s}=this;if(!i||!s||t[0]===s&&t[1]===s)return hr;const r=Math.sin(this.now.az),o=Math.cos(this.now.az),a=t[0]===s?-1:t[1]===s?1:0;if(a)return En.lerp(No,Uo,En.smoothstep(a*(e.z1===e.z2?o:r),-.15,.45));const l=((e.x1+e.x2)/2-i.x-i.w/2)*r+((e.z1+e.z2)/2-i.z-i.d/2)*o,c=(Math.abs(r)*i.w+Math.abs(o)*i.d)/2;return En.lerp(hr,Uo,En.smoothstep(l-c,-.4,.8))}tick=t=>{this.raf=0;const e=t-this.last,i=Rn(e/1e3,.001,.05);this.last=t,this.start||(this.start=t);const{still:s}=this.options,r=(t-this.start)/1e3;let o=!1;const a=s?1:1-Math.exp(-i*4.6);for(const d of["x","z","az","pol","dist"]){const u=this.goal[d]-this.now[d];Math.abs(u)>6e-4?(this.now[d]+=u*a,o=!0):this.now[d]=this.goal[d]}for(const[d,u]of[["x","gx"],["y","gy"]]){const m=this.shift[u]-this.shift[d];Math.abs(m)>4e-4&&!(r<.1)?(this.shift[d]+=m*a,o=!0):this.shift[d]=this.shift[u]}this.world?.step(i)&&(o=!0),this.place(),this.daylight();let l=!1;for(const d of this.walls){const{fence:u,high:m,look:S,out:v}=d.wall,p=v?v[0]*Math.sin(this.now.az)+v[1]*Math.cos(this.now.az):0;d.front=v?En.smoothstep(p,-.15,.45):0;const _=(m??Rs)/Rs,M=(this.house?.height??1)*(this.edit?this.edited(d.wall):S&&Mh.has(S)?Bh*_:u?m?hr*_:kh:_*(v?En.lerp(No,Uo,d.front):this.inside(d))),g=Math.max(.01,M*Hh(Rn((r-d.delay)/.9,0,1))),y=g-d.height;d.snap?(d.height=g,d.snap=!1,l=!0):Math.abs(y)>.002&&(d.height+=r<2.4||s?y:y*Math.min(1,a*1.6),l=!0);for(const{from:w,mesh:x,to:b}of d.bits)x.scale.y=d.height*(b-w),x.position.y=d.height*w;d.cap&&(d.cap.position.y=d.height)}for(const{body:d,cap:u,walls:m}of this.posts){const S=Math.max(...m.map(v=>v.height));d.scale.y=S,u.position.y=S}for(const d of this.covers){const u=d.inner?d.wall.front:0;u!==d.front&&(d.front=u,d.hang.position.z=En.lerp(d.off,-d.off,u));const m=r<1.5?0:d.goal-d.now;if(!(m===0&&!l)){if(m!==0){const S=s||Math.abs(m)<.004;d.now=S?d.goal:d.now+m*(1-Math.exp(-i*2.6)),o=!0,(S||this.quality<2&&t-this.cast>110)&&(this.cast=t,this.shadowsDirty=!0)}d.lay(d.wall.height,1-d.now)}}if(r<2.6){const d=Math.min(.028,1.2/Math.max(1,this.pieces.length));this.pieces.forEach((u,m)=>{const S=Rn((r-.55-m*d)/.7,0,1);u.visible=S>0;const v=Math.max(.001,nM(S));ur(u,v,v),u.position.y=(u.userData.piece.y??0)+(1-Hh(S))*1.1}),l=!0}else this.opened||(this.opened=!0,this.pieces.forEach(d=>{d.visible=!0,ur(d)}),this.mark(),this.shadowsDirty=!0);if(this.opened)for(const d of this.hung){const u=this.edit||this.grab?1:En.smoothstep(d.wall.height/(this.house?.height??1),Uo+.04,hr-.04),{y:m=0,d:S=1}=d.piece.userData.piece,v=d.piece.geometry.boundingBox.max.y*d.piece.scale.y,p=this.edit||this.grab||m<.9||S>.16?0:Math.max(0,m-Math.max(.3,d.wall.height-.85*v/Math.max(.1,d.size)));Math.abs(u-d.size)<.001&&Math.abs(p-d.down)<.001||(d.size=u,d.down=p,d.piece.visible=u>.02,ur(d.piece,u),d.piece.position.y-=p*u,(u===0||u===1||this.quality<2&&t-this.cast>110)&&(this.cast=t,this.shadowsDirty=!0))}l&&(o=!0);const c=s?1:1-Math.exp(-i*7),h=this.edit?1.9:de(.66,de(1.25,.8,this.world?.night??0),this.daylit);Math.abs(h-this.air.intensity)>.005?(this.air.intensity+=(h-this.air.intensity)*c,o=!0):this.air.intensity=h;let f=0;for(const d of this.lamps.values()){const u=r<1.5+f*.12?0:d.goal*(this.edit?.1:1);f+=1,Math.abs(u-d.power)>.01?(d.power+=(u-d.power)*c,o=!0):d.power=u,d.color.lerp(d.aim,c),Math.abs(d.color.r-d.aim.r)+Math.abs(d.color.g-d.aim.g)+Math.abs(d.color.b-d.aim.b)>.004&&(o=!0),d.light.color.copy(d.color),d.light.intensity=d.power}(this.shadowsDirty||r<2.6&&this.quality<2)&&this.castShadows(),this.roof(!!this.world?.covered),this.world?.there?this.world.draw(this.camera,this.size,this.shift,i,()=>this.renderer.render(this.scene,this.camera)):this.composer&&!this.edit?this.composer.render(i):this.renderer.render(this.scene,this.camera),this.options.onFrame(),!this.options.studio&&(this.measure(e,r),!this.gone&&!this.raf&&(o||r<3.2+this.lamps.size*.12)&&(this.raf=requestAnimationFrame(this.tick)))};measure(t,e){if(document.hidden||e<1.2)return;if(this.world?.there){this.measureOutside(t);return}if(this.pace.skip>0){this.pace.skip-=t>hl?4:1;return}if(e<2.8&&t<hl||(this.pace.frames+=1,this.pace.sum+=Math.min(t,1500),this.pace.frames<24&&!(this.pace.frames>3&&this.pace.sum>1800)))return;const i=this.pace.sum/this.pace.frames;if(this.pace={frames:0,sum:0,skip:12},!(i<Gh)){if(this.options.fixed||this.quality>1){this.options.onStruggle?.();return}this.quality=i>hl?2:this.quality+1,this.compose();for(const s of this.lamps.values())this.quality>1&&s.light.castShadow&&(s.light.shadow.mapSize.setScalar(256),s.light.shadow.dispose(),s.light.shadow.map=null);this.shadowsDirty=!0,this.resize(),this.options.onQuality(this.quality)}}measureOutside(t){if(this.world.age<3||this.coarse&&this.world.on)return;if(this.pace.skip>0){this.pace.skip-=1;return}if(this.pace.frames+=1,this.pace.sum+=Math.min(t,1500),this.pace.frames<40)return;const e=this.pace.sum/this.pace.frames;if(this.pace={frames:0,sum:0,skip:12},!(e<=Gh)){if(!this.coarse){this.coarse=!0,this.resize();return}this.options.onStruggle?.()}}castShadows(t=!1){if(t)for(const{light:e}of this.lamps.values())e.shadow.autoUpdate=!1;else this.shadowsDirty=!1;if(this.camera.layers.enable(Oo),this.renderer.shadowMap.needsUpdate=!0,this.renderer.setRenderTarget(this.tiny),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null),this.camera.layers.disable(Oo),t)for(const{light:e}of this.lamps.values())e.shadow.autoUpdate=!0;this.world?.stir()}place(){if(this.world?.there){this.world.place(this.camera,this.now,this.size,this.shift,this.turned-Ps);return}this.camera.near=1,this.camera.far=160;const{x:t,z:e,az:i,pol:s,dist:r}=this.now;this.camera.position.set(t+r*Math.sin(s)*Math.sin(i),r*Math.cos(s)+.3,e+r*Math.sin(s)*Math.cos(i)),this.camera.lookAt(t,.3,e),this.camera.setViewOffset(this.size.w,this.size.h,this.shift.x*this.size.w,this.shift.y*this.size.h,this.size.w,this.size.h),this.camera.updateMatrixWorld()}}const rM=135e4;async function dM({bare:n,full:t,house:e,looks:i,side:s,sources:r,tint:o},a){const l=Ps+s*Math.PI/2,{sides:c}=zr.seen(e.bounds,l),h=Rn(Math.max(...c.map(x=>Math.abs(x.across)))/Math.max(...c.map(x=>Math.abs(x.up))),.6,2.2),f=Math.round(Math.sqrt(rM*h)),d=Math.round(f/h),u=document.createElement("canvas");let m=!1;u.addEventListener("webglcontextlost",()=>{m=!0});const S=()=>{},v=new zr(u,{still:!0,quality:1,tint:o,studio:{w:f,h:d,az:l},bare:n,onFrame:S,onTap:S,onQuality:S,onPick:S,onDrop:S,onGiveUp:S}),p=(x,b,A=!1)=>{const R=document.createElement("canvas");return R.width=x,R.height=b,[R,R.getContext("2d",A?{willReadFrequently:!0}:void 0)]},[,_]=p(f,d,!0),[M,g]=p(f,d);g.fillRect(0,0,f,d),g.globalCompositeOperation="destination-in";for(const[x,b]of[[f,0],[0,d]]){const A=g.createLinearGradient(0,0,x,b);for(const[R,P]of[[0,0],[.03,.12],[.1,1],[.9,1],[.97,.12],[1,0]])A.addColorStop(R,`rgba(0,0,0,${P})`);g.fillStyle=A,g.fillRect(0,0,f,d)}const y=()=>(_.globalCompositeOperation="copy",_.drawImage(u,0,0),_.globalCompositeOperation="destination-in",_.drawImage(M,0,0),_.getImageData(0,0,f,d)),w=()=>new Promise(x=>window.setTimeout(x,16));try{if(await Promise.all(e.pieces.flatMap(I=>I.car?[Fd(I.car.shape)]:[])),a())return null;v.setCovers(i),v.load(e,[],"picture");const x=v.pose(null),b=y(),[A,R]=p(f,d);R.putImageData(b,0,0);const P=[];for(const I of r){if(await w(),a())return null;v.pose(I,t);const z=y();let L=f,O=-1,G=d,H=-1;for(let F=0,k=0;k<f*d;k+=1,F+=4){const $=b.data[F+3]/255,at=z.data[F+3]/255,V=b.data[F]/255*$,ot=b.data[F+1]/255*$,K=b.data[F+2]/255*$,yt=Math.max(0,(z.data[F]/255*at-V)/Math.max(.02,1-V)),dt=Math.max(0,(z.data[F+1]/255*at-ot)/Math.max(.02,1-ot)),Pt=Math.max(0,(z.data[F+2]/255*at-K)/Math.max(.02,1-K)),te=Math.max(yt,dt,Pt);if(te<.012){z.data[F+3]=0;continue}z.data[F]=yt/te*255,z.data[F+1]=dt/te*255,z.data[F+2]=Pt/te*255,z.data[F+3]=Math.min(1,te)*255;const Bt=k%f,Yt=(k-Bt)/f;Bt<L&&(L=Bt),Bt>O&&(O=Bt),Yt<G&&(G=Yt),Yt>H&&(H=Yt)}if(O<0)continue;const[et,U]=p(O-L+1,H-G+1);U.putImageData(z,-L,-G),P.push({id:I.id,x:L,y:G,w:et.width,h:et.height,image:et})}return m?null:{w:f,h:d,matrix:x,base:A,lights:P}}finally{v.dispose()}}export{cM as Flight,lM as MaquetteStage,aM as MaquetteStudio,hM as PetScene,oM as PlaceMap,zr as PlanScene,dM as photograph};
