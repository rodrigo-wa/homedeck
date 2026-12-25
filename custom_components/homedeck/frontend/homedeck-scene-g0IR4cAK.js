const on="srgb",Ls="srgb-linear",Ns="linear",ot="srgb";const Jr="300 es";function Bo(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Is(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zo(){const n=Is("canvas");return n.style.display="block",n}const Qr={};function jr(...n){const e="THREE."+n.shift();console.log(e,...n)}function to(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ze(...n){n=to(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function nt(...n){n=to(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Rs(...n){const e=n.join(" ");e in Qr||(Qr[e]=!0,ze(...n))}function Go(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const ko={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3};class Jn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ea=1234567;const Gi=Math.PI/180,_i=180/Math.PI;function Si(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function Rr(n,e){return(n%e+e)%e}function Ho(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Vo(n,e,t){return n!==e?(t-n)/(e-n):0}function ki(n,e,t){return(1-t)*n+t*e}function Wo(n,e,t,i){return ki(n,e,1-Math.exp(-t*i))}function Xo(n,e=1){return e-Math.abs(Rr(n,e*2)-e)}function qo(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Yo(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Zo(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ko(n,e){return n+Math.random()*(e-n)}function $o(n){return n*(.5-Math.random())}function Jo(n){n!==void 0&&(ea=n);let e=ea+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qo(n){return n*Gi}function jo(n){return n*_i}function el(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function tl(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function no(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function nl(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),d=a((e+i)/2),f=r((e-i)/2),h=a((e-i)/2),u=r((i-e)/2),x=a((i-e)/2);switch(s){case"XYX":n.set(o*d,c*f,c*h,o*l);break;case"YZY":n.set(c*h,o*d,c*f,o*l);break;case"ZXZ":n.set(c*f,c*h,o*d,o*l);break;case"XZX":n.set(o*d,c*x,c*u,o*l);break;case"YXY":n.set(c*u,o*d,c*x,o*l);break;case"ZYZ":n.set(c*x,c*u,o*d,o*l);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wr(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function io(n,e){if(e.constructor===Float32Array)return n;const t=wr(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function so(n,e){if(e.constructor===Float32Array)return n;const t=wr(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Qt={DEG2RAD:Gi,RAD2DEG:_i,generateUUID:Si,clamp:Qe,euclideanModulo:Rr,mapLinear:Ho,inverseLerp:Vo,lerp:ki,damp:Wo,pingpong:Xo,smoothstep:qo,smootherstep:Yo,randInt:Zo,randFloat:Ko,randFloatSpread:$o,seededRandom:Jo,degToRad:Qo,radToDeg:jo,isPowerOfTwo:el,ceilPowerOfTwo:tl,floorPowerOfTwo:no,setQuaternionFromProperEuler:nl,normalize:so,denormalize:io};class qe{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Hn{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],d=i[s+2],f=i[s+3],h=r[a+0],u=r[a+1],x=r[a+2],M=r[a+3];if(f!==M||c!==h||l!==u||d!==x){let g=c*h+l*u+d*x+f*M;g<0&&(h=-h,u=-u,x=-x,M=-M,g=-g);let p=1-o;if(g<.9995){const y=Math.acos(g),A=Math.sin(y);p=Math.sin(p*y)/A,o=Math.sin(o*y)/A,c=c*p+h*o,l=l*p+u*o,d=d*p+x*o,f=f*p+M*o}else{c=c*p+h*o,l=l*p+u*o,d=d*p+x*o,f=f*p+M*o;const y=1/Math.sqrt(c*c+l*l+d*d+f*f);c*=y,l*=y,d*=y,f*=y}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],d=i[s+3],f=r[a],h=r[a+1],u=r[a+2],x=r[a+3];return e[t]=o*x+d*f+c*u-l*h,e[t+1]=c*x+d*h+l*f-o*u,e[t+2]=l*x+d*u+o*h-c*f,e[t+3]=d*x-o*f-c*h-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(s/2),f=o(r/2),h=c(i/2),u=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=h*d*f+l*u*x,this._y=l*u*f-h*d*x,this._z=l*d*x+h*u*f,this._w=l*d*f-h*u*x;break;case"YXZ":this._x=h*d*f+l*u*x,this._y=l*u*f-h*d*x,this._z=l*d*x-h*u*f,this._w=l*d*f+h*u*x;break;case"ZXY":this._x=h*d*f-l*u*x,this._y=l*u*f+h*d*x,this._z=l*d*x+h*u*f,this._w=l*d*f-h*u*x;break;case"ZYX":this._x=h*d*f-l*u*x,this._y=l*u*f+h*d*x,this._z=l*d*x-h*u*f,this._w=l*d*f+h*u*x;break;case"YZX":this._x=h*d*f+l*u*x,this._y=l*u*f+h*d*x,this._z=l*d*x-h*u*f,this._w=l*d*f-h*u*x;break;case"XZY":this._x=h*d*f-l*u*x,this._y=l*u*f-h*d*x,this._z=l*d*x+h*u*f,this._w=l*d*f+h*u*x;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],f=t[10],h=i+o+f;if(h>0){const u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(d-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(i>o&&i>f){const u=2*Math.sqrt(1+i-o-f);this._w=(d-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>f){const u=2*Math.sqrt(1+o-i-f);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+d)/u}else{const u=2*Math.sqrt(1+f-i-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+a*o+s*l-r*c,this._y=s*d+a*c+r*o-i*l,this._z=r*d+a*l+i*c-s*o,this._w=a*d-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ta.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ta.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),d=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+c*l+a*f-o*d,this.y=i+c*d+o*l-r*f,this.z=s+c*f+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Xs.copy(this).projectOnVector(e),this.sub(Xs)}reflect(e){return this.sub(Xs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xs=new F,ta=new Hn;class ke{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=i,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],d=i[4],f=i[7],h=i[2],u=i[5],x=i[8],M=s[0],g=s[3],p=s[6],y=s[1],A=s[4],S=s[7],R=s[2],T=s[5],_=s[8];return r[0]=a*M+o*y+c*R,r[3]=a*g+o*A+c*T,r[6]=a*p+o*S+c*_,r[1]=l*M+d*y+f*R,r[4]=l*g+d*A+f*T,r[7]=l*p+d*S+f*_,r[2]=h*M+u*y+x*R,r[5]=h*g+u*A+x*T,r[8]=h*p+u*S+x*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-i*r*d+i*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],f=d*a-o*l,h=o*c-d*r,u=l*r-a*c,x=t*f+i*h+s*u;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/x;return e[0]=f*M,e[1]=(s*l-d*i)*M,e[2]=(o*i-s*a)*M,e[3]=h*M,e[4]=(d*t-s*c)*M,e[5]=(s*r-o*t)*M,e[6]=u*M,e[7]=(i*c-l*t)*M,e[8]=(a*t-i*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Rs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qs.makeScale(e,t)),this}rotate(e){return Rs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qs.makeRotation(-e)),this}translate(e,t){return Rs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const qs=new ke,na=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ia=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function il(){const n={enabled:!0,workingColorSpace:Ls,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=Dn(s.r),s.g=Dn(s.g),s.b=Dn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===""?Ns:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ls]:{primaries:e,whitePoint:i,transfer:Ns,toXYZ:na,fromXYZ:ia,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:i,transfer:ot,toXYZ:na,fromXYZ:ia,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),n}const Je=il();function Dn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function mi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let jn;class sl{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{jn===void 0&&(jn=Is("canvas")),jn.width=e.width,jn.height=e.height;const s=jn.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=jn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Is("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Dn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Dn(t[i]/255)*255):t[i]=Dn(t[i]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let rl=0;class Cr{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rl++}),this.uuid=Si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ys(s[a].image)):r.push(Ys(s[a]))}else r=Ys(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Ys(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}let al=0;const Zs=new F;class Ht extends Jn{constructor(e=Ht.DEFAULT_IMAGE,t=Ht.DEFAULT_MAPPING,i=1001,s=1001,r=1006,a=1008,o=1023,c=1009,l=Ht.DEFAULT_ANISOTROPY,d=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:al++}),this.uuid=Si(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zs).x}get height(){return this.source.getSize(Zs).y}get depth(){return this.source.getSize(Zs).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=300;Ht.DEFAULT_ANISOTROPY=1;class Mt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],d=c[4],f=c[8],h=c[1],u=c[5],x=c[9],M=c[2],g=c[6],p=c[10];if(Math.abs(d-h)<.01&&Math.abs(f-M)<.01&&Math.abs(x-g)<.01){if(Math.abs(d+h)<.1&&Math.abs(f+M)<.1&&Math.abs(x+g)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(l+1)/2,S=(u+1)/2,R=(p+1)/2,T=(d+h)/4,_=(f+M)/4,b=(x+g)/4;return A>S&&A>R?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=T/i,r=_/i):S>R?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=T/s,r=b/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=_/r,s=b/r),this.set(i,s,r,t),this}let y=Math.sqrt((g-x)*(g-x)+(f-M)*(f-M)+(h-d)*(h-d));return Math.abs(y)<.001&&(y=1),this.x=(g-x)/y,this.y=(f-M)/y,this.z=(h-d)/y,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ol extends Jn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ht({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Cr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vt extends ol{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ro extends Ht{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ll extends Ht{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class tt{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,c,l,d,f,h,u,x,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,d,f,h,u,x,M,g)}set(e,t,i,s,r,a,o,c,l,d,f,h,u,x,M,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=d,p[10]=f,p[14]=h,p[3]=u,p[7]=x,p[11]=M,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/ei.setFromMatrixColumn(e,0).length(),r=1/ei.setFromMatrixColumn(e,1).length(),a=1/ei.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const h=a*d,u=a*f,x=o*d,M=o*f;t[0]=c*d,t[4]=-c*f,t[8]=l,t[1]=u+x*l,t[5]=h-M*l,t[9]=-o*c,t[2]=M-h*l,t[6]=x+u*l,t[10]=a*c}else if(e.order==="YXZ"){const h=c*d,u=c*f,x=l*d,M=l*f;t[0]=h+M*o,t[4]=x*o-u,t[8]=a*l,t[1]=a*f,t[5]=a*d,t[9]=-o,t[2]=u*o-x,t[6]=M+h*o,t[10]=a*c}else if(e.order==="ZXY"){const h=c*d,u=c*f,x=l*d,M=l*f;t[0]=h-M*o,t[4]=-a*f,t[8]=x+u*o,t[1]=u+x*o,t[5]=a*d,t[9]=M-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const h=a*d,u=a*f,x=o*d,M=o*f;t[0]=c*d,t[4]=x*l-u,t[8]=h*l+M,t[1]=c*f,t[5]=M*l+h,t[9]=u*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const h=a*c,u=a*l,x=o*c,M=o*l;t[0]=c*d,t[4]=M-h*f,t[8]=x*f+u,t[1]=f,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=u*f+x,t[10]=h-M*f}else if(e.order==="XZY"){const h=a*c,u=a*l,x=o*c,M=o*l;t[0]=c*d,t[4]=-f,t[8]=l*d,t[1]=h*f+M,t[5]=a*d,t[9]=u*f-x,t[2]=x*f-u,t[6]=o*d,t[10]=M*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cl,e,hl)}lookAt(e,t,i){const s=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),Un.crossVectors(i,jt),Un.lengthSq()===0&&(Math.abs(i.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),Un.crossVectors(i,jt)),Un.normalize(),$i.crossVectors(jt,Un),s[0]=Un.x,s[4]=$i.x,s[8]=jt.x,s[1]=Un.y,s[5]=$i.y,s[9]=jt.y,s[2]=Un.z,s[6]=$i.z,s[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],d=i[1],f=i[5],h=i[9],u=i[13],x=i[2],M=i[6],g=i[10],p=i[14],y=i[3],A=i[7],S=i[11],R=i[15],T=s[0],_=s[4],b=s[8],L=s[12],C=s[1],P=s[5],U=s[9],k=s[13],D=s[2],O=s[6],q=s[10],z=s[14],te=s[3],G=s[7],W=s[11],$=s[15];return r[0]=a*T+o*C+c*D+l*te,r[4]=a*_+o*P+c*O+l*G,r[8]=a*b+o*U+c*q+l*W,r[12]=a*L+o*k+c*z+l*$,r[1]=d*T+f*C+h*D+u*te,r[5]=d*_+f*P+h*O+u*G,r[9]=d*b+f*U+h*q+u*W,r[13]=d*L+f*k+h*z+u*$,r[2]=x*T+M*C+g*D+p*te,r[6]=x*_+M*P+g*O+p*G,r[10]=x*b+M*U+g*q+p*W,r[14]=x*L+M*k+g*z+p*$,r[3]=y*T+A*C+S*D+R*te,r[7]=y*_+A*P+S*O+R*G,r[11]=y*b+A*U+S*q+R*W,r[15]=y*L+A*k+S*z+R*$,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],f=e[6],h=e[10],u=e[14],x=e[3],M=e[7],g=e[11],p=e[15],y=c*u-l*h,A=o*u-l*f,S=o*h-c*f,R=a*u-l*d,T=a*h-c*d,_=a*f-o*d;return t*(M*y-g*A+p*S)-i*(x*y-g*R+p*T)+s*(x*A-M*R+p*_)-r*(x*S-M*T+g*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(a*d-o*l)-i*(r*d-o*c)+s*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],f=e[9],h=e[10],u=e[11],x=e[12],M=e[13],g=e[14],p=e[15],y=t*o-i*a,A=t*c-s*a,S=t*l-r*a,R=i*c-s*o,T=i*l-r*o,_=s*l-r*c,b=d*M-f*x,L=d*g-h*x,C=d*p-u*x,P=f*g-h*M,U=f*p-u*M,k=h*p-u*g,D=y*k-A*U+S*P+R*C-T*L+_*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/D;return e[0]=(o*k-c*U+l*P)*O,e[1]=(s*U-i*k-r*P)*O,e[2]=(M*_-g*T+p*R)*O,e[3]=(h*T-f*_-u*R)*O,e[4]=(c*C-a*k-l*L)*O,e[5]=(t*k-s*C+r*L)*O,e[6]=(g*S-x*_-p*A)*O,e[7]=(d*_-h*S+u*A)*O,e[8]=(a*U-o*C+l*b)*O,e[9]=(i*C-t*U-r*b)*O,e[10]=(x*T-M*S+p*y)*O,e[11]=(f*S-d*T-u*y)*O,e[12]=(o*L-a*P-c*b)*O,e[13]=(t*P-i*L+s*b)*O,e[14]=(M*A-x*R-g*y)*O,e[15]=(d*R-f*A+h*y)*O,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,d=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+i,d*c-s*a,0,l*c-s*o,d*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,d=a+a,f=o+o,h=r*l,u=r*d,x=r*f,M=a*d,g=a*f,p=o*f,y=c*l,A=c*d,S=c*f,R=i.x,T=i.y,_=i.z;return s[0]=(1-(M+p))*R,s[1]=(u+S)*R,s[2]=(x-A)*R,s[3]=0,s[4]=(u-S)*T,s[5]=(1-(h+p))*T,s[6]=(g+y)*T,s[7]=0,s[8]=(x+A)*_,s[9]=(g-y)*_,s[10]=(1-(h+M))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ei.set(s[0],s[1],s[2]).length();const o=ei.set(s[4],s[5],s[6]).length(),c=ei.set(s[8],s[9],s[10]).length();r<0&&(a=-a),dn.copy(this);const l=1/a,d=1/o,f=1/c;return dn.elements[0]*=l,dn.elements[1]*=l,dn.elements[2]*=l,dn.elements[4]*=d,dn.elements[5]*=d,dn.elements[6]*=d,dn.elements[8]*=f,dn.elements[9]*=f,dn.elements[10]*=f,t.setFromRotationMatrix(dn),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=2e3,c=!1){const l=this.elements,d=2*r/(t-e),f=2*r/(i-s),h=(t+e)/(t-e),u=(i+s)/(i-s);let x,M;if(c)x=r/(a-r),M=a*r/(a-r);else if(o===2e3)x=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===2001)x=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=2e3,c=!1){const l=this.elements,d=2/(t-e),f=2/(i-s),h=-(t+e)/(t-e),u=-(i+s)/(i-s);let x,M;if(c)x=1/(a-r),M=a/(a-r);else if(o===2e3)x=-2/(a-r),M=-(a+r)/(a-r);else if(o===2001)x=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=x,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ei=new F,dn=new tt,cl=new F(0,0,0),hl=new F(1,1,1),Un=new F,$i=new F,jt=new F,sa=new tt,ra=new Hn;class Ln{constructor(e=0,t=0,i=0,s=Ln.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],d=s[9],f=s[2],h=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,u),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sa.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sa,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ra.setFromEuler(this),this.setFromQuaternion(ra,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ln.DEFAULT_ORDER="XYZ";class Pr{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let dl=0;const aa=new F,ti=new Hn,bn=new tt,Ji=new F,Ai=new F,ul=new F,fl=new Hn,oa=new F(1,0,0),la=new F(0,1,0),ca=new F(0,0,1),ha={type:"added"},pl={type:"removed"},ni={type:"childadded",child:null},Ks={type:"childremoved",child:null};class bt extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dl++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bt.DEFAULT_UP.clone();const e=new F,t=new Ln,i=new Hn,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new ke}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.multiply(ti),this}rotateOnWorldAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.premultiply(ti),this}rotateX(e){return this.rotateOnAxis(oa,e)}rotateY(e){return this.rotateOnAxis(la,e)}rotateZ(e){return this.rotateOnAxis(ca,e)}translateOnAxis(e,t){return aa.copy(e).applyQuaternion(this.quaternion),this.position.add(aa.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oa,e)}translateY(e){return this.translateOnAxis(la,e)}translateZ(e){return this.translateOnAxis(ca,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ji.copy(e):Ji.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ai.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(Ai,Ji,this.up):bn.lookAt(Ji,Ai,this.up),this.quaternion.setFromRotationMatrix(bn),s&&(bn.extractRotation(s.matrixWorld),ti.setFromRotationMatrix(bn),this.quaternion.premultiply(ti.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ha),ni.child=e,this.dispatchEvent(ni),ni.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pl),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ha),ni.child=e,this.dispatchEvent(ni),ni.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ai,e,ul),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ai,fl,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),f=a(e.shapes),h=a(e.skeletons),u=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),u.length>0&&(i.animations=u),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}bt.DEFAULT_UP=new F(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Kt extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ml={type:"move"};class $s{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const M of e.hand.values()){const g=t.getJointPose(M,i),p=this._getHandJoint(l,M);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const d=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=d.position.distanceTo(f.position),u=.02,x=.005;l.inputState.pinching&&h>u+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=u-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ml)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const ao={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Qi={h:0,s:0,l:0};function Js(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Oe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=i,Je.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Je.workingColorSpace){if(e=Rr(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Js(a,r,e+1/3),this.g=Js(a,r,e),this.b=Js(a,r,e-1/3)}return Je.colorSpaceToWorking(this,s),this}setStyle(e,t=on){function i(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){const i=ao[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dn(e.r),this.g=Dn(e.g),this.b=Dn(e.b),this}copyLinearToSRGB(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return Je.workingToColorSpace(kt.copy(this),e),Math.round(Qe(kt.r*255,0,255))*65536+Math.round(Qe(kt.g*255,0,255))*256+Math.round(Qe(kt.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(kt.copy(this),t);const i=kt.r,s=kt.g,r=kt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const d=(o+a)/2;if(o===a)c=0,l=0;else{const f=a-o;switch(l=d<=.5?f/(a+o):f/(2-a-o),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=on){Je.workingToColorSpace(kt.copy(this),e);const t=kt.r,i=kt.g,s=kt.b;return e!==on?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+t,Fn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fn),e.getHSL(Qi);const i=ki(Fn.h,Qi.h,t),s=ki(Fn.s,Qi.s,t),r=ki(Fn.l,Qi.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kt=new Oe;Oe.NAMES=ao;class Us extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const un=new F,Tn=new F,Qs=new F,An=new F,ii=new F,si=new F,da=new F,js=new F,er=new F,tr=new F,nr=new Mt,ir=new Mt,sr=new Mt;class mn{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),un.subVectors(e,t),s.cross(un);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){un.subVectors(s,t),Tn.subVectors(i,t),Qs.subVectors(e,t);const a=un.dot(un),o=un.dot(Tn),c=un.dot(Qs),l=Tn.dot(Tn),d=Tn.dot(Qs),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;const h=1/f,u=(l*c-o*d)*h,x=(a*d-o*c)*h;return r.set(1-u-x,x,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,An)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,An.x),c.addScaledVector(a,An.y),c.addScaledVector(o,An.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return nr.setScalar(0),ir.setScalar(0),sr.setScalar(0),nr.fromBufferAttribute(e,t),ir.fromBufferAttribute(e,i),sr.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(nr,r.x),a.addScaledVector(ir,r.y),a.addScaledVector(sr,r.z),a}static isFrontFacing(e,t,i,s){return un.subVectors(i,t),Tn.subVectors(e,t),un.cross(Tn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),un.cross(Tn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return mn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return mn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;ii.subVectors(s,i),si.subVectors(r,i),js.subVectors(e,i);const c=ii.dot(js),l=si.dot(js);if(c<=0&&l<=0)return t.copy(i);er.subVectors(e,s);const d=ii.dot(er),f=si.dot(er);if(d>=0&&f<=d)return t.copy(s);const h=c*f-d*l;if(h<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),t.copy(i).addScaledVector(ii,a);tr.subVectors(e,r);const u=ii.dot(tr),x=si.dot(tr);if(x>=0&&u<=x)return t.copy(r);const M=u*l-c*x;if(M<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(i).addScaledVector(si,o);const g=d*x-u*f;if(g<=0&&f-d>=0&&u-x>=0)return da.subVectors(r,s),o=(f-d)/(f-d+(u-x)),t.copy(s).addScaledVector(da,o);const p=1/(g+M+h);return a=M*p,o=h*p,t.copy(i).addScaledVector(ii,a).addScaledVector(si,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class yn{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fn):fn.fromBufferAttribute(r,a),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ji.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ji.copy(i.boundingBox)),ji.applyMatrix4(e.matrixWorld),this.union(ji)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ri),es.subVectors(this.max,Ri),ri.subVectors(e.a,Ri),ai.subVectors(e.b,Ri),oi.subVectors(e.c,Ri),On.subVectors(ai,ri),Bn.subVectors(oi,ai),qn.subVectors(ri,oi);let t=[0,-On.z,On.y,0,-Bn.z,Bn.y,0,-qn.z,qn.y,On.z,0,-On.x,Bn.z,0,-Bn.x,qn.z,0,-qn.x,-On.y,On.x,0,-Bn.y,Bn.x,0,-qn.y,qn.x,0];return!rr(t,ri,ai,oi,es)||(t=[1,0,0,0,1,0,0,0,1],!rr(t,ri,ai,oi,es))?!1:(ts.crossVectors(On,Bn),t=[ts.x,ts.y,ts.z],rr(t,ri,ai,oi,es))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Rn=[new F,new F,new F,new F,new F,new F,new F,new F],fn=new F,ji=new yn,ri=new F,ai=new F,oi=new F,On=new F,Bn=new F,qn=new F,Ri=new F,es=new F,ts=new F,Yn=new F;function rr(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Yn.fromArray(n,r);const o=s.x*Math.abs(Yn.x)+s.y*Math.abs(Yn.y)+s.z*Math.abs(Yn.z),c=e.dot(Yn),l=t.dot(Yn),d=i.dot(Yn);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const yt=new F,ns=new qe;let gl=0;class Sn extends Jn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gl++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?wr(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ns.fromBufferAttribute(this,t),ns.applyMatrix3(e),this.setXY(t,ns.x,ns.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):io(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):so(e,this.array)}}class oo extends Sn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class lo extends Sn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Tt extends Sn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const _l=new yn,wi=new F,ar=new F;class yi{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):_l.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wi.subVectors(e,this.center);const t=wi.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(wi,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ar.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wi.copy(e.center).add(ar)),this.expandByPoint(wi.copy(e.center).sub(ar))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let xl=0;const rn=new tt,or=new bt,li=new F,en=new yn,Ci=new yn,Lt=new F;class cn extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xl++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bo(e)?lo:oo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,i){return rn.makeTranslation(e,t,i),this.applyMatrix4(rn),this}scale(e,t,i){return rn.makeScale(e,t,i),this.applyMatrix4(rn),this}lookAt(e){return or.lookAt(e),or.updateMatrix(),this.applyMatrix4(or.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(li).negate(),this.translate(li.x,li.y,li.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Tt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ci.setFromBufferAttribute(o),this.morphTargetsRelative?(Lt.addVectors(en.min,Ci.min),en.expandByPoint(Lt),Lt.addVectors(en.max,Ci.max),en.expandByPoint(Lt)):(en.expandByPoint(Ci.min),en.expandByPoint(Ci.max))}en.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Lt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Lt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)Lt.fromBufferAttribute(o,l),c&&(li.fromBufferAttribute(e,l),Lt.add(li)),s=Math.max(s,i.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Sn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new F,c[L]=new F;const d=new F,f=new F,h=new F,u=new qe,x=new qe,M=new qe,g=new F,p=new F;function y(L,C,P){l[L]=l[C]=l[P]=1,d.fromBufferAttribute(i,L),f.fromBufferAttribute(i,C),h.fromBufferAttribute(i,P),u.fromBufferAttribute(r,L),x.fromBufferAttribute(r,C),M.fromBufferAttribute(r,P),f.sub(d),h.sub(d),x.sub(u),M.sub(u);const U=1/(x.x*M.y-M.x*x.y);isFinite(U)&&(g.copy(f).multiplyScalar(M.y).addScaledVector(h,-x.y).multiplyScalar(U),p.copy(h).multiplyScalar(x.x).addScaledVector(f,-M.x).multiplyScalar(U),o[L].add(g),o[C].add(g),o[P].add(g),c[L].add(p),c[C].add(p),c[P].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let L=0,C=A.length;L<C;++L){const P=A[L],U=P.start,k=P.count;for(let D=U,O=U+k;D<O;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const S=new F,R=new F,T=new F,_=new F;function b(L){T.fromBufferAttribute(s,L),_.copy(T);const C=o[L];S.copy(C),S.sub(T.multiplyScalar(T.dot(C))).normalize(),R.crossVectors(_,C);const U=R.dot(c[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,U)}for(let L=0,C=i.count;L<C;++L)l[L]&&b(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Sn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,u=i.count;h<u;h++)i.setXYZ(h,0,0,0);const s=new F,r=new F,a=new F,o=new F,c=new F,l=new F,d=new F,f=new F;if(e)for(let h=0,u=e.count;h<u;h+=3){const x=e.getX(h+0),M=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,g),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,M),l.fromBufferAttribute(i,g),o.add(d),c.add(d),l.add(d),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(M,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,u=t.count;h<u;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,f=o.normalized,h=new l.constructor(c.length*d);let u=0,x=0;for(let M=0,g=c.length;M<g;M++){o.isInterleavedBufferAttribute?u=c[M]*o.data.stride+o.offset:u=c[M]*d;for(let p=0;p<d;p++)h[x++]=l[u++]}return new Sn(h,d,f)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new cn,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,i);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let d=0,f=l.length;d<f;d++){const h=l[d],u=e(h,i);c.push(u)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let f=0,h=l.length;f<h;f++){const u=l[f];d.push(u.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(t))}const r=e.morphAttributes;for(const l in r){const d=[],f=r[l];for(let h=0,u=f.length;h<u;h++)d.push(f[h].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,d=a.length;l<d;l++){const f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const lr=new F,vl=new F,Ml=new ke;class ln{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=lr.subVectors(i,t).cross(vl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(lr),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Ml.getNormalMatrix(e),s=this.coplanarPoint(lr).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Sl=0;class Qn extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sl++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ln().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const wn=new F,cr=new F,is=new F,ss=new F;class co{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wn.copy(this.origin).addScaledVector(this.direction,t),wn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){cr.copy(e).add(t).multiplyScalar(.5),is.copy(t).sub(e).normalize(),ss.copy(this.origin).sub(cr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(is),o=ss.dot(this.direction),c=-ss.dot(is),l=ss.lengthSq(),d=Math.abs(1-a*a);let f,h,u,x;if(d>0)if(f=a*c-o,h=a*o-c,x=r*d,f>=0)if(h>=-x)if(h<=x){const M=1/d;f*=M,h*=M,u=f*(f+a*h+2*o)+h*(a*f+h+2*c)+l}else h=r,f=Math.max(0,-(a*h+o)),u=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(a*h+o)),u=-f*f+h*(h+2*c)+l;else h<=-x?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+h*(h+2*c)+l):h<=x?(f=0,h=Math.min(Math.max(-r,-c),r),u=h*(h+2*c)+l):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+h*(h+2*c)+l);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),u=-f*f+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(cr).addScaledVector(is,h),u}intersectSphere(e,t){if(e.radius<0)return null;wn.subVectors(e.center,this.origin);const i=wn.dot(this.direction),s=wn.dot(wn)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c;const l=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),d>=0?(r=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,wn)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,f=e.x-a.x,h=e.y-a.y,u=e.z-a.z,x=t.x-a.x,M=t.y-a.y,g=t.z-a.z,p=i.x-a.x,y=i.y-a.y,A=i.z-a.z,S=Math.abs(c),R=Math.abs(l),T=Math.abs(d);let _,b,L,C,P,U,k,D,O,q,z,te;if(S>=R&&S>=T?(L=c,U=f,O=x,te=p,c>=0?(_=l,b=d,C=h,P=u,k=M,D=g,q=y,z=A):(_=d,b=l,C=u,P=h,k=g,D=M,q=A,z=y)):R>=T?(L=l,U=h,O=M,te=y,l>=0?(_=d,b=c,C=u,P=f,k=g,D=x,q=A,z=p):(_=c,b=d,C=f,P=u,k=x,D=g,q=p,z=A)):(L=d,U=u,O=g,te=A,d>=0?(_=c,b=l,C=f,P=h,k=x,D=M,q=p,z=y):(_=l,b=c,C=h,P=f,k=M,D=x,q=y,z=p)),L===0)return null;const G=_/L,W=b/L,$=1/L,ae=C-G*U,Me=P-W*U,Z=k-G*O,oe=D-W*O,ce=q-G*te,be=z-W*te,fe=ce*oe-be*Z,Ue=ae*be-Me*ce,je=Z*Me-oe*ae;if(s){if(fe<0||Ue<0||je<0)return null}else if((fe<0||Ue<0||je<0)&&(fe>0||Ue>0||je>0))return null;const De=fe+Ue+je;if(De===0)return null;const Ze=$*(fe*U+Ue*O+je*te);return(De>0?Ze<0:Ze>0)?null:this.at(Ze/De,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fs extends Qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ua=new tt,Zn=new co,rs=new yi,fa=new F,as=new F,os=new F,ls=new F,hr=new F,cs=new F,pa=new F,hs=new F;class it extends bt{constructor(e=new cn,t=new Fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){cs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const d=o[c],f=r[c];d!==0&&(hr.fromBufferAttribute(f,e),a?cs.addScaledVector(hr,d):cs.addScaledVector(hr.sub(t),d))}t.add(cs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rs.copy(i.boundingSphere),rs.applyMatrix4(r),Zn.copy(e.ray).recast(e.near),!(rs.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(rs,fa)===null||Zn.origin.distanceToSquared(fa)>(e.far-e.near)**2))&&(ua.copy(r).invert(),Zn.copy(e.ray).applyMatrix4(ua),!(i.boundingBox!==null&&Zn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zn)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,h=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,M=h.length;x<M;x++){const g=h[x],p=a[g.materialIndex],y=Math.max(g.start,u.start),A=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let S=y,R=A;S<R;S+=3){const T=o.getX(S),_=o.getX(S+1),b=o.getX(S+2);s=ds(this,p,e,i,l,d,f,T,_,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const x=Math.max(0,u.start),M=Math.min(o.count,u.start+u.count);for(let g=x,p=M;g<p;g+=3){const y=o.getX(g),A=o.getX(g+1),S=o.getX(g+2);s=ds(this,a,e,i,l,d,f,y,A,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,M=h.length;x<M;x++){const g=h[x],p=a[g.materialIndex],y=Math.max(g.start,u.start),A=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let S=y,R=A;S<R;S+=3){const T=S,_=S+1,b=S+2;s=ds(this,p,e,i,l,d,f,T,_,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const x=Math.max(0,u.start),M=Math.min(c.count,u.start+u.count);for(let g=x,p=M;g<p;g+=3){const y=g,A=g+1,S=g+2;s=ds(this,a,e,i,l,d,f,y,A,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function yl(n,e,t,i,s,r,a,o){let c;if(e.side===1?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===0,o),c===null)return null;hs.copy(o),hs.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(hs);return l<t.near||l>t.far?null:{distance:l,point:hs.clone(),object:n}}function ds(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,as),n.getVertexPosition(c,os),n.getVertexPosition(l,ls);const d=yl(n,e,t,i,as,os,ls,pa);if(d){const f=new F;mn.getBarycoord(pa,as,os,ls,f),s&&(d.uv=mn.getInterpolatedAttribute(s,o,c,l,f,new qe)),r&&(d.uv1=mn.getInterpolatedAttribute(r,o,c,l,f,new qe)),a&&(d.normal=mn.getInterpolatedAttribute(a,o,c,l,f,new F),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new F,materialIndex:0};mn.getNormal(as,os,ls,h.normal),d.face=h,d.barycoord=f}return d}class zs extends Ht{constructor(e=null,t=1,i=1,s,r,a,o,c,l=1003,d=1003,f,h){super(null,a,o,c,l,d,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ma extends Sn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ci=new tt,ga=new tt,us=[],_a=new yn,El=new tt,Pi=new it,Di=new yi;class Mr extends it{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ma(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,El)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ci),_a.copy(e.boundingBox).applyMatrix4(ci),this.boundingBox.union(_a)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ci),Di.copy(e.boundingSphere).applyMatrix4(ci),this.boundingSphere.union(Di)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Pi.geometry=this.geometry,Pi.material=this.material,Pi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Di.copy(this.boundingSphere),Di.applyMatrix4(i),e.ray.intersectsSphere(Di)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ci),ga.multiplyMatrices(i,ci),Pi.matrixWorld=ga,Pi.raycast(e,us);for(let a=0,o=us.length;a<o;a++){const c=us[a];c.instanceId=r,c.object=this,t.push(c)}us.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ma(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new zs(new Float32Array(s*this.count),s,this.count,1028,1015));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Kn=new yi,bl=new qe(.5,.5),fs=new F;class Vi{constructor(e=new ln,t=new ln,i=new ln,s=new ln,r=new ln,a=new ln){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],f=r[5],h=r[6],u=r[7],x=r[8],M=r[9],g=r[10],p=r[11],y=r[12],A=r[13],S=r[14],R=r[15];if(s[0].setComponents(l-a,u-d,p-x,R-y).normalize(),s[1].setComponents(l+a,u+d,p+x,R+y).normalize(),s[2].setComponents(l+o,u+f,p+M,R+A).normalize(),s[3].setComponents(l-o,u-f,p-M,R-A).normalize(),i)s[4].setComponents(c,h,g,S).normalize(),s[5].setComponents(l-c,u-h,p-g,R-S).normalize();else if(s[4].setComponents(l-c,u-h,p-g,R-S).normalize(),t===2e3)s[5].setComponents(l+c,u+h,p+g,R+S).normalize();else if(t===2001)s[5].setComponents(c,h,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Kn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kn)}intersectsSprite(e){Kn.center.set(0,0,0);const t=bl.distanceTo(e.center);return Kn.radius=.7071067811865476+t,Kn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kn)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(fs.x=s.normal.x>0?e.max.x:e.min.x,fs.y=s.normal.y>0?e.max.y:e.min.y,fs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const xa=new tt;class Dr{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];xa.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Vi),i[s].setFromProjectionMatrix(xa,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Vi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new Dr().copy(this)}}class ho extends Ht{constructor(e=[],t=301,i,s,r,a,o,c,l,d){super(e,t,i,s,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Tl extends Ht{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $n extends Ht{constructor(e,t,i=1014,s,r,a,o=1003,c=1003,l,d=1026,f=1){if(d!==1026&&d!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,s,r,a,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class uo extends $n{constructor(e,t=1014,i=301,s,r,a=1003,o=1003,c,l=1026){const d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,i,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class fo extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Et extends cn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],d=[],f=[];let h=0,u=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(d,3)),this.setAttribute("uv",new Tt(f,2));function x(M,g,p,y,A,S,R,T,_,b,L){const C=S/_,P=R/b,U=S/2,k=R/2,D=T/2,O=_+1,q=b+1;let z=0,te=0;const G=new F;for(let W=0;W<q;W++){const $=W*P-k;for(let ae=0;ae<O;ae++){const Me=ae*C-U;G[M]=Me*y,G[g]=$*A,G[p]=D,l.push(G.x,G.y,G.z),G[M]=0,G[g]=0,G[p]=T>0?1:-1,d.push(G.x,G.y,G.z),f.push(ae/_),f.push(1-W/b),z+=1}}for(let W=0;W<b;W++)for(let $=0;$<_;$++){const ae=h+$+O*W,Me=h+$+O*(W+1),Z=h+($+1)+O*(W+1),oe=h+($+1)+O*W;c.push(ae,Me,oe),c.push(Me,Z,oe),te+=6}o.addGroup(u,te,L),u+=te,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Et(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class nn extends cn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const d=[],f=[],h=[],u=[];let x=0;const M=[],g=i/2;let p=0;y(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(d),this.setAttribute("position",new Tt(f,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(u,2));function y(){const S=new F,R=new F;let T=0;const _=(t-e)/i;for(let b=0;b<=r;b++){const L=[],C=b/r,P=C*(t-e)+e;for(let U=0;U<=s;U++){const k=U/s,D=k*c+o,O=Math.sin(D),q=Math.cos(D);R.x=P*O,R.y=-C*i+g,R.z=P*q,f.push(R.x,R.y,R.z),S.set(O,_,q).normalize(),h.push(S.x,S.y,S.z),u.push(k,1-C),L.push(x++)}M.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){const C=M[L][b],P=M[L+1][b],U=M[L+1][b+1],k=M[L][b+1];(e>0||L!==0)&&(d.push(C,P,k),T+=3),(t>0||L!==r-1)&&(d.push(P,U,k),T+=3)}l.addGroup(p,T,0),p+=T}function A(S){const R=x,T=new qe,_=new F;let b=0;const L=S===!0?e:t,C=S===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,g*C,0),h.push(0,C,0),u.push(.5,.5),x++;const P=x;for(let U=0;U<=s;U++){const D=U/s*c+o,O=Math.cos(D),q=Math.sin(D);_.x=L*q,_.y=g*C,_.z=L*O,f.push(_.x,_.y,_.z),h.push(0,C,0),T.x=O*.5+.5,T.y=q*.5*C+.5,u.push(T.x,T.y),x++}for(let U=0;U<s;U++){const k=R+U,D=P+U;S===!0?d.push(D,D+1,k):d.push(D+1,D,k),b+=3}l.addGroup(p,b,S===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xi extends cn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,d=c+1,f=e/o,h=t/c,u=[],x=[],M=[],g=[];for(let p=0;p<d;p++){const y=p*h-a;for(let A=0;A<l;A++){const S=A*f-r;x.push(S,-y,0),M.push(0,0,1),g.push(A/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){const A=y+l*p,S=y+l*(p+1),R=y+1+l*(p+1),T=y+1+l*p;u.push(A,S,T),u.push(S,R,T)}this.setIndex(u),this.setAttribute("position",new Tt(x,3)),this.setAttribute("normal",new Tt(M,3)),this.setAttribute("uv",new Tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Lr extends cn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const d=[],f=new F,h=new F,u=[],x=[],M=[],g=[];for(let p=0;p<=i;p++){const y=[],A=p/i,S=a+A*o,R=e*Math.cos(S),T=Math.sqrt(e*e-R*R);let _=0;p===0&&a===0?_=.5/t:p===i&&c===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){const L=b/t,C=s+L*r;f.x=-T*Math.cos(C),f.y=R,f.z=T*Math.sin(C),x.push(f.x,f.y,f.z),h.copy(f).normalize(),M.push(h.x,h.y,h.z),g.push(L+_,1-A),y.push(l++)}d.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){const A=d[p][y+1],S=d[p][y],R=d[p+1][y],T=d[p+1][y+1];(p!==0||a>0)&&u.push(A,S,T),(p!==i-1||c<Math.PI)&&u.push(S,R,T)}this.setIndex(u),this.setAttribute("position",new Tt(x,3)),this.setAttribute("normal",new Tt(M,3)),this.setAttribute("uv",new Tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Nr extends cn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const c=[],l=[],d=[],f=[],h=new F,u=new F,x=new F;for(let M=0;M<=i;M++){const g=a+M/i*o;for(let p=0;p<=s;p++){const y=p/s*r;u.x=(e+t*Math.cos(g))*Math.cos(y),u.y=(e+t*Math.cos(g))*Math.sin(y),u.z=t*Math.sin(g),l.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),x.subVectors(u,h).normalize(),d.push(x.x,x.y,x.z),f.push(p/s),f.push(M/i)}}for(let M=1;M<=i;M++)for(let g=1;g<=s;g++){const p=(s+1)*M+g-1,y=(s+1)*(M-1)+g-1,A=(s+1)*(M-1)+g,S=(s+1)*M+g;c.push(p,y,S),c.push(y,A,S)}this.setIndex(c),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(d,3)),this.setAttribute("uv",new Tt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function vi(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(va(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(va(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Xt(n){const e={};for(let t=0;t<n.length;t++){const i=vi(n[t]);for(const s in i)e[s]=i[s]}return e}function va(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Al(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function po(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}const kn={clone:vi,merge:Xt};var Rl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $t extends Qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rl,this.fragmentShader=wl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vi(e.uniforms),this.uniformsGroups=Al(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[i].value=new qe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Mt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ke().fromArray(s.value);break;case"m4":this.uniforms[i].value=new tt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class mo extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Zt extends Qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Cl extends Qn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Pl extends Qn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Dl extends Qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ll extends Qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class qi extends bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Sr extends qi{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const dr=new tt,Ma=new F,Sa=new F;class Ir{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vi,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ma.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ma),Sa.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sa),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){dr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(dr,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(dr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ps=new F,ms=new Hn,gn=new F;class go extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ps,ms,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ps,ms,gn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ps,ms,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ps,ms,gn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const zn=new F,ya=new qe,Ea=new qe;class qt extends go{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=_i*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Gi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _i*2*Math.atan(Math.tan(Gi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zn.x,zn.y).multiplyScalar(-e/zn.z),zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zn.x,zn.y).multiplyScalar(-e/zn.z)}getViewSize(e,t){return this.getViewBounds(e,ya,Ea),t.subVectors(Ea,ya)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Gi*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Nl extends Ir{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=_i*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Il extends qi{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Nl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Ul extends Ir{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0}}class Ur extends qi{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ul}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Fr extends go{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Fl extends Ir{constructor(){super(new Fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class yr extends qi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new Fl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const hi=-90,di=1;class Er extends bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qt(hi,di,e,t);s.layers=this.layers,this.add(s);const r=new qt(hi,di,e,t);r.layers=this.layers,this.add(r);const a=new qt(hi,di,e,t);a.layers=this.layers,this.add(a);const o=new qt(hi,di,e,t);o.layers=this.layers,this.add(o);const c=new qt(hi,di,e,t);c.layers=this.layers,this.add(c);const l=new qt(hi,di,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,d]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(f,h,u),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class Ol extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Bl{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=zl.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function zl(){this._document.hidden===!1&&this.reset()}const ba=new tt;class Gl{constructor(e,t,i=0,s=1/0){this.ray=new co(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):nt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ba.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ba),this}intersectObject(e,t=!0,i=[]){return br(e,this,i,t),i.sort(Ta),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)br(e[s],this,i,t);return i.sort(Ta),i}}function Ta(n,e){return n.distance-e.distance}function br(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)br(r[a],e,t,!0)}}function Aa(n,e,t,i){const s=kl(i);switch(t){case 1021:return n*e;case 1028:return n*e/s.components*s.byteLength;case 1029:return n*e/s.components*s.byteLength;case 1030:return n*e*2/s.components*s.byteLength;case 1031:return n*e*2/s.components*s.byteLength;case 1022:return n*e*3/s.components*s.byteLength;case 1023:return n*e*4/s.components*s.byteLength;case 1033:return n*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kl(n){switch(n){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function _o(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Hl(n){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,f=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,d),o.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){const d=c.array,f=c.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,d);else{f.sort((u,x)=>u.start-x.start);let h=0;for(let u=1;u<f.length;u++){const x=f[h],M=f[u];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++h,f[h]=M)}f.length=h+1;for(let u=0,x=f.length;u<x;u++){const M=f[u];n.bufferSubData(l,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Vl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wl=`#ifdef USE_ALPHAHASH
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
#endif`,Xl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ql=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zl=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kl=`#ifdef USE_AOMAP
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
#endif`,$l=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jl=`#ifdef USE_BATCHING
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
#endif`,Ql=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,n0=`#ifdef USE_IRIDESCENCE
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
#endif`,i0=`#ifdef USE_BUMPMAP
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,c0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,h0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,u0=`#define PI 3.141592653589793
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
} // validated`,f0=`vec3 transformedNormal = objectNormal;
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
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x0="gl_FragColor = linearToOutputTexel( gl_FragColor );",v0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C0=`#ifdef USE_GRADIENTMAP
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
}`,P0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,N0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,I0=`#ifdef USE_ENVMAP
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
#endif`,U0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z0=`PhysicalMaterial material;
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
#endif`,G0=`uniform sampler2D dfgLUT;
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
}`,k0=`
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
#endif`,H0=`#if defined( RE_IndirectDiffuse )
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,X0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Q0=`#if defined( USE_POINTS_UV )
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
#endif`,j0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ec=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nc=`#if defined( USE_MORPHCOLORS )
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
#endif`,ic=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sc=`#ifdef USE_MORPHTARGETS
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
#endif`,rc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ac=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,oc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dc=`#ifdef USE_NORMALMAP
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
#endif`,uc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_c=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ec=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ac=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rc=`float getShadowMask() {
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
}`,wc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cc=`#ifdef USE_SKINNING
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
#endif`,Pc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dc=`#ifdef USE_SKINNING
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
#endif`,Lc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ic=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Uc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fc=`#ifdef USE_TRANSMISSION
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
#endif`,Oc=`#ifdef USE_TRANSMISSION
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
#endif`,Bc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Hc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vc=`uniform sampler2D t2D;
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
}`,Wc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xc=`uniform float backgroundBlurriness;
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
}`,qc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zc=`#include <common>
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
}`,Kc=`#if DEPTH_PACKING == 3200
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
}`,$c=`#define DISTANCE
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
}`,Jc=`#define DISTANCE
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
}`,Qc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eh=`uniform float scale;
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
}`,th=`uniform vec3 diffuse;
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
}`,nh=`#include <common>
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
}`,ih=`uniform vec3 diffuse;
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
}`,sh=`#define LAMBERT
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
}`,rh=`#define LAMBERT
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
}`,ah=`#define MATCAP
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
}`,oh=`#define MATCAP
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
}`,lh=`#define NORMAL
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
}`,ch=`#define NORMAL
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
}`,hh=`#define PHONG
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
}`,dh=`#define PHONG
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
}`,uh=`#define STANDARD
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
}`,fh=`#define STANDARD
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
}`,ph=`#define TOON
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
}`,mh=`#define TOON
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
}`,gh=`uniform float size;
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
}`,_h=`uniform vec3 diffuse;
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
}`,xh=`#include <common>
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
}`,vh=`uniform vec3 color;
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
}`,Mh=`uniform float rotation;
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
}`,Sh=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Vl,alphahash_pars_fragment:Wl,alphamap_fragment:Xl,alphamap_pars_fragment:ql,alphatest_fragment:Yl,alphatest_pars_fragment:Zl,aomap_fragment:Kl,aomap_pars_fragment:$l,batching_pars_vertex:Jl,batching_vertex:Ql,begin_vertex:jl,beginnormal_vertex:e0,bsdfs:t0,iridescence_fragment:n0,bumpmap_pars_fragment:i0,clipping_planes_fragment:s0,clipping_planes_pars_fragment:r0,clipping_planes_pars_vertex:a0,clipping_planes_vertex:o0,color_fragment:l0,color_pars_fragment:c0,color_pars_vertex:h0,color_vertex:d0,common:u0,defaultnormal_vertex:f0,displacementmap_pars_vertex:p0,displacementmap_vertex:m0,emissivemap_fragment:g0,emissivemap_pars_fragment:_0,colorspace_fragment:x0,colorspace_pars_fragment:v0,envmap_fragment:M0,envmap_common_pars_fragment:S0,envmap_pars_fragment:y0,envmap_pars_vertex:E0,envmap_physical_pars_fragment:I0,envmap_vertex:b0,fog_vertex:T0,fog_pars_vertex:A0,fog_fragment:R0,fog_pars_fragment:w0,gradientmap_pars_fragment:C0,lightmap_pars_fragment:P0,lights_lambert_fragment:D0,lights_lambert_pars_fragment:L0,lights_pars_begin:N0,lights_toon_fragment:U0,lights_toon_pars_fragment:F0,lights_phong_fragment:O0,lights_phong_pars_fragment:B0,lights_physical_fragment:z0,lights_physical_pars_fragment:G0,lights_fragment_begin:k0,lights_fragment_maps:H0,lights_fragment_end:V0,lightprobes_pars_fragment:W0,logdepthbuf_fragment:X0,logdepthbuf_pars_fragment:q0,logdepthbuf_pars_vertex:Y0,logdepthbuf_vertex:Z0,map_fragment:K0,map_pars_fragment:$0,map_particle_fragment:J0,map_particle_pars_fragment:Q0,metalnessmap_fragment:j0,metalnessmap_pars_fragment:ec,morphinstance_vertex:tc,morphcolor_vertex:nc,morphnormal_vertex:ic,morphtarget_pars_vertex:sc,morphtarget_vertex:rc,normal_fragment_begin:ac,normal_fragment_maps:oc,normal_pars_fragment:lc,normal_pars_vertex:cc,normal_vertex:hc,normalmap_pars_fragment:dc,clearcoat_normal_fragment_begin:uc,clearcoat_normal_fragment_maps:fc,clearcoat_pars_fragment:pc,iridescence_pars_fragment:mc,opaque_fragment:gc,packing:_c,premultiplied_alpha_fragment:xc,project_vertex:vc,dithering_fragment:Mc,dithering_pars_fragment:Sc,roughnessmap_fragment:yc,roughnessmap_pars_fragment:Ec,shadowmap_pars_fragment:bc,shadowmap_pars_vertex:Tc,shadowmap_vertex:Ac,shadowmask_pars_fragment:Rc,skinbase_vertex:wc,skinning_pars_vertex:Cc,skinning_vertex:Pc,skinnormal_vertex:Dc,specularmap_fragment:Lc,specularmap_pars_fragment:Nc,tonemapping_fragment:Ic,tonemapping_pars_fragment:Uc,transmission_fragment:Fc,transmission_pars_fragment:Oc,uv_pars_fragment:Bc,uv_pars_vertex:zc,uv_vertex:Gc,worldpos_vertex:kc,background_vert:Hc,background_frag:Vc,backgroundCube_vert:Wc,backgroundCube_frag:Xc,cube_vert:qc,cube_frag:Yc,depth_vert:Zc,depth_frag:Kc,distance_vert:$c,distance_frag:Jc,equirect_vert:Qc,equirect_frag:jc,linedashed_vert:eh,linedashed_frag:th,meshbasic_vert:nh,meshbasic_frag:ih,meshlambert_vert:sh,meshlambert_frag:rh,meshmatcap_vert:ah,meshmatcap_frag:oh,meshnormal_vert:lh,meshnormal_frag:ch,meshphong_vert:hh,meshphong_frag:dh,meshphysical_vert:uh,meshphysical_frag:fh,meshtoon_vert:ph,meshtoon_frag:mh,points_vert:gh,points_frag:_h,shadow_vert:xh,shadow_frag:vh,sprite_vert:Mh,sprite_frag:Sh},Ee={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Mn={basic:{uniforms:Xt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Xt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Xt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Xt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Xt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Xt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Xt([Ee.points,Ee.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Xt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Xt([Ee.common,Ee.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Xt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Xt([Ee.sprite,Ee.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:Xt([Ee.common,Ee.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:Xt([Ee.lights,Ee.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Mn.physical={uniforms:Xt([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const gs={r:0,b:0,g:0},yh=new tt,xo=new ke;xo.set(-1,0,0,0,1,0,0,0,1);function Eh(n,e,t,i,s,r){const a=new Oe(0);let o=s===!0?0:1,c,l,d=null,f=0,h=null;function u(y){let A=y.isScene===!0?y.background:null;if(A&&A.isTexture){const S=y.backgroundBlurriness>0;A=e.get(A,S)}return A}function x(y){let A=!1;const S=u(y);S===null?g(a,o):S&&S.isColor&&(g(S,1),A=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(y,A){const S=u(A);S&&S.isCubeTexture?(l===void 0&&(l=new it(new Et(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:vi(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(yh.makeRotationFromEuler(A.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(xo),l.material.toneMapped=Je.getTransfer(S.colorSpace)!==ot,(d!==S||f!==S.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,d=S,f=S.version,h=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new it(new xi(2,2),new $t({name:"BackgroundMaterial",uniforms:vi(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=Je.getTransfer(S.colorSpace)!==ot,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||f!==S.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,d=S,f=S.version,h=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,A){y.getRGB(gs,po(n)),t.buffers.color.setClear(gs.r,gs.g,gs.b,A,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,A=1){a.set(y),o=A,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:x,addToRenderList:M,dispose:p}}function bh(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,a=!1;function o(P,U,k,D,O){let q=!1;const z=f(P,D,k,U);r!==z&&(r=z,l(r.object)),q=u(P,D,k,O),q&&x(P,D,k,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,S(P,U,k,D),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return n.createVertexArray()}function l(P){return n.bindVertexArray(P)}function d(P){return n.deleteVertexArray(P)}function f(P,U,k,D){const O=D.wireframe===!0;let q=i[U.id];q===void 0&&(q={},i[U.id]=q);const z=P.isInstancedMesh===!0?P.id:0;let te=q[z];te===void 0&&(te={},q[z]=te);let G=te[k.id];G===void 0&&(G={},te[k.id]=G);let W=G[O];return W===void 0&&(W=h(c()),G[O]=W),W}function h(P){const U=[],k=[],D=[];for(let O=0;O<t;O++)U[O]=0,k[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:D,object:P,attributes:{},index:null}}function u(P,U,k,D){const O=r.attributes,q=U.attributes;let z=0;const te=k.getAttributes();for(const G in te)if(te[G].location>=0){const $=O[G];let ae=q[G];if(ae===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(ae=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(ae=P.instanceColor)),$===void 0||$.attribute!==ae||ae&&$.data!==ae.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function x(P,U,k,D){const O={},q=U.attributes;let z=0;const te=k.getAttributes();for(const G in te)if(te[G].location>=0){let $=q[G];$===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&($=P.instanceColor));const ae={};ae.attribute=$,$&&$.data&&(ae.data=$.data),O[G]=ae,z++}r.attributes=O,r.attributesNum=z,r.index=D}function M(){const P=r.newAttributes;for(let U=0,k=P.length;U<k;U++)P[U]=0}function g(P){p(P,0)}function p(P,U){const k=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;k[P]=1,D[P]===0&&(n.enableVertexAttribArray(P),D[P]=1),O[P]!==U&&(n.vertexAttribDivisor(P,U),O[P]=U)}function y(){const P=r.newAttributes,U=r.enabledAttributes;for(let k=0,D=U.length;k<D;k++)U[k]!==P[k]&&(n.disableVertexAttribArray(k),U[k]=0)}function A(P,U,k,D,O,q,z){z===!0?n.vertexAttribIPointer(P,U,k,O,q):n.vertexAttribPointer(P,U,k,D,O,q)}function S(P,U,k,D){M();const O=D.attributes,q=k.getAttributes(),z=U.defaultAttributeValues;for(const te in q){const G=q[te];if(G.location>=0){let W=O[te];if(W===void 0&&(te==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),te==="instanceColor"&&P.instanceColor&&(W=P.instanceColor)),W!==void 0){const $=W.normalized,ae=W.itemSize,Me=e.get(W);if(Me===void 0)continue;const Z=Me.buffer,oe=Me.type,ce=Me.bytesPerElement,be=oe===n.INT||oe===n.UNSIGNED_INT||W.gpuType===1013;if(W.isInterleavedBufferAttribute){const fe=W.data,Ue=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,je=W.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let De=0;De<G.locationSize;De++)p(G.location+De,fe.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let De=0;De<G.locationSize;De++)g(G.location+De);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let De=0;De<G.locationSize;De++)A(G.location+De,ae/G.locationSize,oe,$,Ue*ce,(je+ae/G.locationSize*De)*ce,be)}else{if(W.isInstancedBufferAttribute){for(let fe=0;fe<G.locationSize;fe++)p(G.location+fe,W.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let fe=0;fe<G.locationSize;fe++)g(G.location+fe);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let fe=0;fe<G.locationSize;fe++)A(G.location+fe,ae/G.locationSize,oe,$,ae*ce,ae/G.locationSize*fe*ce,be)}}else if(z!==void 0){const $=z[te];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(G.location,$);break;case 3:n.vertexAttrib3fv(G.location,$);break;case 4:n.vertexAttrib4fv(G.location,$);break;default:n.vertexAttrib1fv(G.location,$)}}}}y()}function R(){L();for(const P in i){const U=i[P];for(const k in U){const D=U[k];for(const O in D){const q=D[O];for(const z in q)d(q[z].object),delete q[z];delete D[O]}}delete i[P]}}function T(P){if(i[P.id]===void 0)return;const U=i[P.id];for(const k in U){const D=U[k];for(const O in D){const q=D[O];for(const z in q)d(q[z].object),delete q[z];delete D[O]}}delete i[P.id]}function _(P){for(const U in i){const k=i[U];for(const D in k){const O=k[D];if(O[P.id]===void 0)continue;const q=O[P.id];for(const z in q)d(q[z].object),delete q[z];delete O[P.id]}}}function b(P){for(const U in i){const k=i[U],D=P.isInstancedMesh===!0?P.id:0,O=k[D];if(O!==void 0){for(const q in O){const z=O[q];for(const te in z)d(z[te].object),delete z[te];delete O[q]}delete k[D],Object.keys(k).length===0&&delete i[U]}}}function L(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:g,disableUnusedAttributes:y}}function Th(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,d){d!==0&&(n.drawArraysInstanced(i,c,l,d),t.update(l,i,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let h=0;for(let u=0;u<d;u++)h+=l[u];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ah(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==1023&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const b=_===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==1009&&_!==1015&&!b&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(ze("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:S,maxSamples:R,samples:T}}function Rh(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new ln,o=new ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const u=f.length!==0||h||i!==0||s;return s=h,i=f.length,u},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=d(f,h,0)},this.setState=function(f,h,u){const x=f.clippingPlanes,M=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||x===null||x.length===0||r&&!g)r?d(null):l();else{const y=r?0:i,A=y*4;let S=p.clippingState||null;c.value=S,S=d(x,h,A,u);for(let R=0;R!==A;++R)S[R]=t[R];p.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,h,u,x){const M=f!==null?f.length:0;let g=null;if(M!==0){if(g=c.value,x!==!0||g===null){const p=u+M*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let A=0,S=u;A!==M;++A,S+=4)a.copy(f[A]).applyMatrix4(y,o),a.normal.toArray(g,S),g[S+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}class Or extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ho(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Et(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:vi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;const a=new it(s,r),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new Er(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const Ra=256,wh=3,Ch=20,vo=256,Mo=16,Ph=3,Dh=new F,Lh=new Oe;class Wi{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Er(1,10,null),this._boxMesh=new it(new Et(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=Dh}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const f=c.autoClear,h=c.autoClearColor,u=c.autoClearDepth,x=c.autoClearStencil,M=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(e.background=c.getClearColor(Lh));const g=new Er(i,s,d);return g.position.copy(o),g.update(c,e),c.autoClear=f,c.autoClearColor=h,c.autoClearDepth=u,c.autoClearStencil=x,e.background=M,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ca(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ra,no(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Ra:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=wa(e,!1,!1),i=Math.log2(e)-wh;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=wa(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pa()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ca()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Nh(),this._integrationMaterial=Ih());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Mo);for(let a=0;a<=i;a++){const o=Wi.lodToRoughness(a,i);if(a>i-Ph)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(vo*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Uh());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function wa(n,e,t){return new Or(n,{minFilter:1008,generateMipmaps:e,type:1016,colorSpace:Ls,depthBuffer:t})}function Yi(n,e,t){return new $t({name:n,uniforms:e,vertexShader:Xe.cube_vert,fragmentShader:t,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Nh(){return Yi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vo}u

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
	`)}function Ih(){return Yi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mo}},`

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
	`)}function Uh(){return Yi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ch}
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
	`)}function Ca(){return Yi("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pa(){return Yi("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Fh(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,u=!1){return h==null?null:u?a(h):r(h)}function r(h){if(h&&h.isTexture){const u=h.mapping;if(u===303||u===304)if(e.has(h)){const x=e.get(h).texture;return o(x,h.mapping)}else{const x=h.image;if(x&&x.height>0){const M=new Or(x.height);return M.fromEquirectangularTexture(n,h),e.set(h,M),h.addEventListener("dispose",l),o(M.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const u=h.mapping,x=u===303||u===304,M=u===301||u===302;if(x||M){let g=t.get(h);const p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new Wi(n)),g=x?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{const y=h.image;return x&&y&&y.height>0||M&&y&&c(y)?(i===null&&(i=new Wi(n)),g=x?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",d),g.texture):null}}}return h}function o(h,u){return u===303?h.mapping=301:u===304&&(h.mapping=302),h}function c(h){let u=0;const x=6;for(let M=0;M<x;M++)h[M]!==void 0&&u++;return u===x}function l(h){const u=h.target;u.removeEventListener("dispose",l);const x=e.get(u);x!==void 0&&(e.delete(u),x.dispose())}function d(h){const u=h.target;u.removeEventListener("dispose",d);const x=t.get(u);x!==void 0&&(t.delete(u),x.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Oh(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Rs("WebGLRenderer: "+i+" extension not supported."),s}}}function Bh(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(const g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);const M=r.get(x);M&&(e.remove(M),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function d(x){const M=x.attributes;for(const g in M)e.update(M[g],n.ARRAY_BUFFER)}function f(x){const M=x.index,g=x.attributes.position;let p=0;if(g===void 0)return;const y=M!==null?M.array.length:g.array.length/3-1,A=g.count>=65535?lo:oo,S=new A(Math.ceil(y/3)*6,1),R=S.array;if(M!==null){const _=M.array;p=M.version;for(let b=0,L=0;b<y;b+=3){const C=_[b+0],P=_[b+1],U=_[b+2];R[L++]=C,R[L++]=P,R[L++]=P,R[L++]=U,R[L++]=U,R[L++]=C}}else{p=g.version;for(let _=0,b=0;_<y;_+=3){const L=_+0,C=_+1,P=_+2;R[b++]=L,R[b++]=C,R[b++]=C,R[b++]=P,R[b++]=P,R[b++]=L}}S.version=p;const T=r.get(x);T&&e.remove(T),r.set(x,S)}function h(x){const M=r.get(x);if(M){const g=x.index;g!==null&&M.version<g.version&&f(x)}else f(x);return r.get(x)}function u(){for(const x in s){const M=s[x].deref();M!==void 0&&c(M)}}return{get:l,update:d,getWireframeAttribute:h,dispose:u}}function zh(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,h){n.drawElements(i,h,r,f*a),t.update(h,i,1)}function l(f,h,u){u!==0&&(n.drawElementsInstanced(i,h,r,f*a,u),t.update(h,i,u))}function d(f,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,u);let M=0;for(let g=0;g<u;g++)M+=h[g];t.update(M,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function Gh(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function kh(n,e,t){const i=new WeakMap,s=new Mt;function r(a,o,c){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0;let h=i.get(o);if(h===void 0||h.count!==f){let L=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();const u=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let A=0;u===!0&&(A=1),x===!0&&(A=2),M===!0&&(A=3);let S=o.attributes.position.count*A,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const T=new Float32Array(S*R*4*f),_=new ro(T,S,R,f);_.type=1015,_.needsUpdate=!0;const b=A*4;for(let C=0;C<f;C++){const P=g[C],U=p[C],k=y[C],D=S*R*4*C;for(let O=0;O<P.count;O++){const q=O*b;u===!0&&(s.fromBufferAttribute(P,O),T[D+q+0]=s.x,T[D+q+1]=s.y,T[D+q+2]=s.z,T[D+q+3]=0),x===!0&&(s.fromBufferAttribute(U,O),T[D+q+4]=s.x,T[D+q+5]=s.y,T[D+q+6]=s.z,T[D+q+7]=0),M===!0&&(s.fromBufferAttribute(k,O),T[D+q+8]=s.x,T[D+q+9]=s.y,T[D+q+10]=s.z,T[D+q+11]=k.itemSize===4?s.w:1)}}h={count:f,texture:_,size:new qe(S,R)},i.set(o,h),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let u=0;for(let M=0;M<l.length;M++)u+=l[M];const x=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Hh(n,e,t,i,s){let r=new WeakMap;function a(l){const d=s.render.frame,f=l.geometry,h=e.get(l,f);if(r.get(h)!==d&&(e.update(h),r.set(h,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){const u=l.skeleton;r.get(u)!==d&&(u.update(),r.set(u,d))}return h}function o(){r=new WeakMap}function c(l){const d=l.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}const Vh={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function Wh(n,e,t,i,s,r){const a=new Vt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const d=new cn;d.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Tt([0,2,0,0,2,0],2));const f=new mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new it(d,f),u=new Fr(-1,1,1,-1,0,1);let x=null,M=null,g=!1,p,y=null,A=[],S=!1;this.setSize=function(R,T){a.setSize(R,T),o!==null&&o.setSize(R,T),c!==null&&c.setSize(R,T);for(let _=0;_<A.length;_++){const b=A[_];b.setSize&&b.setSize(R,T)}},this.setEffects=function(R){A=R,S=A.length>0&&A[0].isRenderPass===!0;const T=a.width,_=a.height;A.length>0&&o===null&&(o=new Vt(T,_,{type:1016,depthBuffer:!1,stencilBuffer:!1}),c=new Vt(T,_,{type:1016,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&A.some(L=>L.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new $n(T,_),r===!0&&(l.format=1027,l.type=1020)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let L=0;L<A.length;L++){const C=A[L];C.setSize&&C.setSize(T,_),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(R,T){if(g||R.toneMapping===0&&A.length===0)return!1;if(y=T,T!==null){const _=T.width,b=T.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return S===!1&&R.setRenderTarget(a),p=R.toneMapping,R.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(R,T){R.toneMapping=p,g=!0;let _=a,b=o;for(let L=0;L<A.length;L++){const C=A[L];C.enabled!==!1&&(C.render(R,b,_,T),C.needsSwap!==!1&&(_=b,b=b===o?c:o))}if(x!==R.outputColorSpace||M!==R.toneMapping){x=R.outputColorSpace,M=R.toneMapping,f.defines={},Je.getTransfer(x)===ot&&(f.defines.SRGB_TRANSFER="");const L=Vh[M];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,R.setRenderTarget(y),R.render(h,u),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),d.dispose(),f.dispose()}}const So=new Ht,yo=new $n(1,1),Eo=new uo(1),bo=new ro,To=new ll,Ao=new ho,Da=[],La=[],Na=new Float32Array(16),Ia=new Float32Array(9),Ua=new Float32Array(4);function Ei(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Da[s];if(r===void 0&&(r=new Float32Array(s),Da[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Rt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Gs(n,e){let t=La[e];t===void 0&&(t=new Int32Array(e),La[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Xh(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function qh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;n.uniform2fv(this.addr,e),wt(t,e)}}function Yh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;n.uniform3fv(this.addr,e),wt(t,e)}}function Zh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;n.uniform4fv(this.addr,e),wt(t,e)}}function Kh(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Rt(t,i))return;Ua.set(i),n.uniformMatrix2fv(this.addr,!1,Ua),wt(t,i)}}function $h(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Rt(t,i))return;Ia.set(i),n.uniformMatrix3fv(this.addr,!1,Ia),wt(t,i)}}function Jh(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Rt(t,i))return;Na.set(i),n.uniformMatrix4fv(this.addr,!1,Na),wt(t,i)}}function Qh(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function jh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;n.uniform2iv(this.addr,e),wt(t,e)}}function ed(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;n.uniform3iv(this.addr,e),wt(t,e)}}function td(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;n.uniform4iv(this.addr,e),wt(t,e)}}function nd(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function id(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;n.uniform2uiv(this.addr,e),wt(t,e)}}function sd(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;n.uniform3uiv(this.addr,e),wt(t,e)}}function rd(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;n.uniform4uiv(this.addr,e),wt(t,e)}}function ks(n){return n.version===0&&(n.compareFunction=519,n.needsUpdate=!0),n}function ad(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ks(yo):r=So,t.setTexture2D(e||r,s)}function od(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||To,s)}function ld(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ks(Eo):r=Ao,t.setTextureCube(e||r,s)}function cd(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||bo,s)}function hd(n){switch(n){case 5126:return Xh;case 35664:return qh;case 35665:return Yh;case 35666:return Zh;case 35674:return Kh;case 35675:return $h;case 35676:return Jh;case 5124:case 35670:return Qh;case 35667:case 35671:return jh;case 35668:case 35672:return ed;case 35669:case 35673:return td;case 5125:return nd;case 36294:return id;case 36295:return sd;case 36296:return rd;case 35678:case 36198:case 36298:case 36306:case 35682:return ad;case 35679:case 36299:case 36307:return od;case 35680:case 36300:case 36308:case 36293:return ld;case 36289:case 36303:case 36311:case 36292:return cd}}function dd(n,e){n.uniform1fv(this.addr,e)}function ud(n,e){const t=Ei(e,this.size,2);n.uniform2fv(this.addr,t)}function fd(n,e){const t=Ei(e,this.size,3);n.uniform3fv(this.addr,t)}function pd(n,e){const t=Ei(e,this.size,4);n.uniform4fv(this.addr,t)}function md(n,e){const t=Ei(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function gd(n,e){const t=Ei(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function _d(n,e){const t=Ei(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function xd(n,e){n.uniform1iv(this.addr,e)}function vd(n,e){n.uniform2iv(this.addr,e)}function Md(n,e){n.uniform3iv(this.addr,e)}function Sd(n,e){n.uniform4iv(this.addr,e)}function yd(n,e){n.uniform1uiv(this.addr,e)}function Ed(n,e){n.uniform2uiv(this.addr,e)}function bd(n,e){n.uniform3uiv(this.addr,e)}function Td(n,e){n.uniform4uiv(this.addr,e)}function Ad(n,e,t){const i=this.cache,s=e.length,r=Gs(t,s);Rt(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ks(yo):a=So;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Rd(n,e,t){const i=this.cache,s=e.length,r=Gs(t,s);Rt(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||To,r[a])}function wd(n,e,t){const i=this.cache,s=e.length,r=Gs(t,s);Rt(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ks(Eo):a=Ao;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Cd(n,e,t){const i=this.cache,s=e.length,r=Gs(t,s);Rt(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||bo,r[a])}function Pd(n){switch(n){case 5126:return dd;case 35664:return ud;case 35665:return fd;case 35666:return pd;case 35674:return md;case 35675:return gd;case 35676:return _d;case 5124:case 35670:return xd;case 35667:case 35671:return vd;case 35668:case 35672:return Md;case 35669:case 35673:return Sd;case 5125:return yd;case 36294:return Ed;case 36295:return bd;case 36296:return Td;case 35678:case 36198:case 36298:case 36306:case 35682:return Ad;case 35679:case 36299:case 36307:return Rd;case 35680:case 36300:case 36308:case 36293:return wd;case 36289:case 36303:case 36311:case 36292:return Cd}}class Dd{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=hd(t.type)}}class Ld{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pd(t.type)}}class Nd{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const ur=/(\w+)(\])?(\[|\.)?/g;function Fa(n,e){n.seq.push(e),n.map[e.id]=e}function Id(n,e,t){const i=n.name,s=i.length;for(ur.lastIndex=0;;){const r=ur.exec(i),a=ur.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Fa(t,l===void 0?new Dd(o,n,e):new Ld(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Nd(o),Fa(t,f)),t=f}}}class ws{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Id(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Oa(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Ud=37297;let Fd=0;function Od(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Ba=new ke;function Bd(n){Je._getMatrix(Ba,Je.workingColorSpace,n);const e=`mat3( ${Ba.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(n)){case Ns:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function za(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Od(n.getShaderSource(e),o)}else return r}function zd(n,e){const t=Bd(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Gd={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function kd(n,e){const t=Gd[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const _s=new F;function Hd(){Je.getLuminanceCoefficients(_s);const n=_s.x.toFixed(4),e=_s.y.toFixed(4),t=_s.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vd(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bi).join(`
`)}function Wd(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Xd(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Bi(n){return n!==""}function Ga(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ka(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const qd=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tr(n){return n.replace(qd,Yd)}function Yd(n,e){const t=Xe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Tr(t)}const Zd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ha(n){return n.replace(Zd,Kd)}function Kd(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Va(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const $d={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function Jd(n){return $d[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Qd={302:"ENVMAP_MODE_REFRACTION"};function jd(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Qd[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const eu={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function tu(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":eu[n.combine]||"ENVMAP_BLENDING_NONE"}function nu(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Jd(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=jd(t),f=tu(t),h=Vd(t),u=Wd(r),x=s.createProgram();let M,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Bi).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Bi).join(`
`),g.length>0&&(g+=`
`)):(M=[Va(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bi).join(`
`),g=[Va(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Xe.tonemapping_pars_fragment:"",t.toneMapping!==0?kd("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,zd("linearToOutputTexel",t.outputColorSpace),Hd(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bi).join(`
`)),a=Tr(a),a=Ga(a,t),a=ka(a,t),o=Tr(o),o=Ga(o,t),o=ka(o,t),a=Ha(a),o=Ha(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",t.glslVersion===Jr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const y=p+M+a,A=p+g+o,S=Oa(s,s.VERTEX_SHADER,y),R=Oa(s,s.FRAGMENT_SHADER,A);s.attachShader(x,S),s.attachShader(x,R),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(C){if(n.debug.checkShaderErrors){const P=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(S)||"",k=s.getShaderInfoLog(R)||"",D=P.trim(),O=U.trim(),q=k.trim();let z=!0,te=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,R);else{const G=za(s,S,"vertex"),W=za(s,R,"fragment");nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+G+`
`+W)}else D!==""?ze("WebGLProgram: Program Info Log:",D):(O===""||q==="")&&(te=!1);te&&(C.diagnostics={runnable:z,programLog:D,vertexShader:{log:O,prefix:M},fragmentShader:{log:q,prefix:g}})}s.deleteShader(S),s.deleteShader(R),_=new ws(s,x),b=Xd(s,x)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(x,Ud)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fd++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=R,this}let iu=0;class su{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new ru(e),t.set(e,i)),i}}class ru{constructor(e){this.id=iu++,this.code=e,this.usedTimes=0}}function au(n){return n===1030||n===37490||n===36285}function ou(n,e,t,i,s,r){const a=new Pr,o=new su,c=new Set,l=[],d=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return c.add(_),_===0?"uv":`uv${_}`}function x(_,b,L,C,P,U){const k=C.fog,D=P.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=e.get(_.envMap||O,q),te=h[_.type];let G=i.precision;_.precision!==null&&(G=i.getMaxPrecision(_.precision),G!==_.precision&&ze("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));const W=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,$=W!==void 0?W.length:0;let ae=0;D.morphAttributes.position!==void 0&&(ae=1),D.morphAttributes.normal!==void 0&&(ae=2),D.morphAttributes.color!==void 0&&(ae=3);let Me,Z,oe,ce;if(te){const ye=Mn[te];Me=ye.vertexShader,Z=ye.fragmentShader}else{Me=_.vertexShader,Z=_.fragmentShader;const ye=o.getVertexShaderStage(_),lt=o.getFragmentShaderStage(_);o.update(_,ye,lt),oe=ye.id,ce=lt.id}const be=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),Ue=P.isInstancedMesh===!0,je=P.isBatchedMesh===!0,De=!!_.map,Ze=!!_.matcap,st=!!z,Ve=st&&z.isPMREMTexture===!0,vt=!!_.aoMap,mt=!!_.lightMap,Ct=!!_.bumpMap&&_.wireframe===!1,dt=!!_.normalMap,Yt=!!_.displacementMap,xt=!!_.emissiveMap,It=!!_.metalnessMap,Ut=!!_.roughnessMap,Ft=_.anisotropy>0,B=_.clearcoat>0,Ot=_.diffuseRoughness>0,ct=_.dispersion>0,ht=_.retroreflectivity>0,ge=_.iridescence>0,pt=_.sheen>0,Le=_.transmission>0,Be=Ft&&!!_.anisotropyMap,w=B&&!!_.clearcoatMap,v=B&&!!_.clearcoatNormalMap,H=B&&!!_.clearcoatRoughnessMap,le=Ot&&!!_.diffuseRoughnessMap,se=ge&&!!_.iridescenceMap,de=ge&&!!_.iridescenceThicknessMap,me=pt&&!!_.sheenColorMap,Q=pt&&!!_.sheenRoughnessMap,ee=!!_.specularMap,ue=!!_.specularColorMap,N=!!_.specularIntensityMap,ne=Le&&!!_.transmissionMap,j=Le&&!!_.thicknessMap,xe=!!_.gradientMap,pe=!!_.alphaMap,_e=_.alphaTest>0,Ne=!!_.alphaHash,We=!!_.extensions;let he=0;_.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(he=n.toneMapping);const Fe=Ve?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,He={shaderID:te,shaderType:_.type,shaderName:_.name,vertexShader:Me,fragmentShader:Z,defines:_.defines,customVertexShaderID:oe,customFragmentShaderID:ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:je,batchingColor:je&&P._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&P.instanceColor!==null,instancingMorph:Ue&&P.morphTexture!==null,outputColorSpace:be===null?n.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:De,matcap:Ze,envMap:st,envMapMode:st&&z.mapping,envMapPMREM:Ve,envMapMaxLod:Ve?Fe.length-1:null,envMapSize:Ve?Fe[0].width:null,aoMap:vt,lightMap:mt,bumpMap:Ct,normalMap:dt,displacementMap:Yt,emissiveMap:xt,normalMapObjectSpace:dt&&_.normalMapType===1,normalMapTangentSpace:dt&&_.normalMapType===0,packedNormalMap:dt&&_.normalMapType===0&&au(_.normalMap.format),metalnessMap:It,roughnessMap:Ut,anisotropy:Ft,anisotropyMap:Be,clearcoat:B,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:H,diffuseRoughness:Ot,diffuseRoughnessMap:le,dispersion:ct,retroreflection:ht,iridescence:ge,iridescenceMap:se,iridescenceThicknessMap:de,sheen:pt,sheenColorMap:me,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:ue,specularIntensityMap:N,transmission:Le,transmissionMap:ne,thicknessMap:j,gradientMap:xe,opaque:_.transparent===!1&&_.blending===1&&_.alphaToCoverage===!1,alphaMap:pe,alphaTest:_e,alphaHash:Ne,combine:_.combine,mapUv:De&&u(_.map.channel),aoMapUv:vt&&u(_.aoMap.channel),lightMapUv:mt&&u(_.lightMap.channel),bumpMapUv:Ct&&u(_.bumpMap.channel),normalMapUv:dt&&u(_.normalMap.channel),displacementMapUv:Yt&&u(_.displacementMap.channel),emissiveMapUv:xt&&u(_.emissiveMap.channel),metalnessMapUv:It&&u(_.metalnessMap.channel),roughnessMapUv:Ut&&u(_.roughnessMap.channel),anisotropyMapUv:Be&&u(_.anisotropyMap.channel),clearcoatMapUv:w&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:se&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:de&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:me&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&u(_.sheenRoughnessMap.channel),specularMapUv:ee&&u(_.specularMap.channel),specularColorMapUv:ue&&u(_.specularColorMap.channel),specularIntensityMapUv:N&&u(_.specularIntensityMap.channel),transmissionMapUv:ne&&u(_.transmissionMap.channel),thicknessMapUv:j&&u(_.thicknessMap.channel),alphaMapUv:pe&&u(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(dt||Ft),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(De||pe),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&dt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:fe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ae,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:U.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:he,decodeVideoTexture:De&&_.map.isVideoTexture===!0&&Je.getTransfer(_.map.colorSpace)===ot,decodeVideoTextureEmissive:xt&&_.emissiveMap.isVideoTexture===!0&&Je.getTransfer(_.emissiveMap.colorSpace)===ot,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===2,flipSided:_.side===1,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:We&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&_.extensions.multiDraw===!0||je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function M(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const L in _.defines)b.push(L),b.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(g(b,_),p(b,_),b.push(n.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function p(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){const b=h[_.type];let L;if(b){const C=Mn[b];L=kn.clone(C.uniforms)}else L=_.uniforms;return L}function A(_,b){let L=d.get(b);return L!==void 0?++L.usedTimes:(L=new nu(n,b,_,s),l.push(L),d.set(b,L)),L}function S(_){if(--_.usedTimes===0){const b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),d.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function T(){o.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:y,acquireProgram:A,releaseProgram:S,releaseShaderCache:R,programs:l,dispose:T}}function lu(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function cu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Wa(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Xa(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function o(h,u,x,M,g,p){let y=n[e];return y===void 0?(y={id:h.id,object:h,geometry:u,material:x,materialVariant:a(h),groupOrder:M,renderOrder:h.renderOrder,z:g,group:p},n[e]=y):(y.id=h.id,y.object=h,y.geometry=u,y.material=x,y.materialVariant=a(h),y.groupOrder=M,y.renderOrder=h.renderOrder,y.z=g,y.group=p),e++,y}function c(h,u,x,M,g,p,y){y.reversedDepth===!0&&(g=-g);const A=o(h,u,x,M,g,p);x.transmission>0?i.push(A):x.transparent===!0?s.push(A):t.push(A)}function l(h,u,x,M,g,p){const y=o(h,u,x,M,g,p);x.transmission>0?i.unshift(y):x.transparent===!0?s.unshift(y):t.unshift(y)}function d(h,u){t.length>1&&t.sort(h||cu),i.length>1&&i.sort(u||Wa),s.length>1&&s.sort(u||Wa)}function f(){for(let h=e,u=n.length;h<u;h++){const x=n[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:f,sort:d}}function hu(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Xa,n.set(i,[a])):s>=r.length?(a=new Xa,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function du(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Oe};break;case"SpotLight":t={position:new F,direction:new F,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function uu(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let fu=0;function pu(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function mu(n){const e=new du,t=uu(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);const s=new F,r=new tt,a=new tt;function o(l){let d=0,f=0,h=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let u=0,x=0,M=0,g=0,p=0,y=0,A=0,S=0,R=0,T=0,_=0,b=0,L=0,C=0;l.sort(pu);for(let U=0,k=l.length;U<k;U++){const D=l[U],O=D.color,q=D.intensity,z=D.distance;let te=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===1030?te=D.shadow.map.texture:te=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)d+=O.r*q,f+=O.g*q,h+=O.b*q;else if(D.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(D.sh.coefficients[G],q);C++}else if(D.isSunLight){const G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,$=t.get(D);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[x]=$,i.sunShadowMap[x]=te;const ae=W.getViewportCount();for(let Me=0;Me<ae;Me++)i.sunShadowMatrix[M+Me]=W.getMatrix(Me),i.sunShadowCascade[M+Me]=W._cascadeData[Me];M+=ae,x++}i.sun[u]=G,u++}else if(D.isDirectionalLight){const G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,$=t.get(D);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,i.directionalShadow[g]=$,i.directionalShadowMap[g]=te,i.directionalShadowMatrix[g]=D.shadow.matrix,R++}i.directional[g]=G,g++}else if(D.isSpotLight){const G=e.get(D);G.position.setFromMatrixPosition(D.matrixWorld),G.color.copy(O).multiplyScalar(q),G.distance=z,G.coneCos=Math.cos(D.angle),G.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),G.decay=D.decay,i.spot[y]=G;const W=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,W.updateMatrices(D),D.castShadow&&L++),i.spotLightMatrix[y]=W.matrix,D.castShadow){const $=t.get(D);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,i.spotShadow[y]=$,i.spotShadowMap[y]=te,_++}y++}else if(D.isRectAreaLight){const G=e.get(D);G.color.copy(O).multiplyScalar(q),G.halfWidth.set(D.width*.5,0,0),G.halfHeight.set(0,D.height*.5,0),i.rectArea[A]=G,A++}else if(D.isPointLight){const G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),G.distance=D.distance,G.decay=D.decay,D.castShadow){const W=D.shadow,$=t.get(D);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,$.shadowCameraNear=W.camera.near,$.shadowCameraFar=W.camera.far,i.pointShadow[p]=$,i.pointShadowMap[p]=te,i.pointShadowMatrix[p]=D.shadow.matrix,T++}i.point[p]=G,p++}else if(D.isHemisphereLight){const G=e.get(D);G.skyColor.copy(D.color).multiplyScalar(q),G.groundColor.copy(D.groundColor).multiplyScalar(q),i.hemi[S]=G,S++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=h;const P=i.hash;(P.sunLength!==u||P.directionalLength!==g||P.pointLength!==p||P.spotLength!==y||P.rectAreaLength!==A||P.hemiLength!==S||P.numSunShadows!==x||P.numDirectionalShadows!==R||P.numPointShadows!==T||P.numSpotShadows!==_||P.numSpotMaps!==b||P.numLightProbes!==C)&&(i.sun.length=u,i.directional.length=g,i.spot.length=y,i.rectArea.length=A,i.point.length=p,i.hemi.length=S,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=C,P.sunLength=u,P.directionalLength=g,P.pointLength=p,P.spotLength=y,P.rectAreaLength=A,P.hemiLength=S,P.numSunShadows=x,P.numDirectionalShadows=R,P.numPointShadows=T,P.numSpotShadows=_,P.numSpotMaps=b,P.numLightProbes=C,i.version=fu++)}function c(l,d){let f=0,h=0,u=0,x=0,M=0,g=0;const p=d.matrixWorldInverse;for(let y=0,A=l.length;y<A;y++){const S=l[y];if(S.isSunLight){const R=i.sun[f];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(p),f++}else if(S.isDirectionalLight){const R=i.directional[h];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),h++}else if(S.isSpotLight){const R=i.spot[x];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),x++}else if(S.isRectAreaLight){const R=i.rectArea[M];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){const R=i.point[u];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),u++}else if(S.isHemisphereLight){const R=i.hemi[g];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:i}}function qa(n){const e=new mu(n),t=[],i=[],s=[];function r(f){d.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function c(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}const d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function gu(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new qa(n),e.set(s,[o])):r>=a.length?(o=new qa(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const _u=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xu=`uniform sampler2D shadow_pass;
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
}`,vu=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Mu=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Ya=new tt,Li=new F,fr=new F;function Su(n,e,t){let i=new Vi;const s=new qe,r=new qe,a=new Mt,o=new Dl,c=new Ll,l={},d=t.maxTextureSize,f={0:1,1:0,2:2},h=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:_u,fragmentShader:xu}),u=h.clone();u.defines.HORIZONTAL_PASS=1;const x=new cn;x.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new it(x,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let p=this.type;this.render=function(T,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===2&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);const L=n.getRenderTarget(),C=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),U=n.state;U.setBlending(0),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const k=p!==this.type;k&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(O=>O.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,O=T.length;D<O;D++){const q=T[D],z=q.shadow;if(z===void 0){ze("WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const te=z.getFrameExtents();s.multiply(te),r.copy(z.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/te.x),s.x=r.x*te.x,z.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/te.y),s.y=r.y*te.y,z.mapSize.y=r.y));const G=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=G,z.map===null||k===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===3){if(q.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Vt(s.x,s.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),z.map.texture.name=q.name+".shadowMap",z.map.depthTexture=new $n(s.x,s.y,1015),z.map.depthTexture.name=q.name+".shadowMapDepth",z.map.depthTexture.format=1026,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=1003,z.map.depthTexture.magFilter=1003}else q.isPointLight?(z.map=new Or(s.x),z.map.depthTexture=new uo(s.x,1014)):(z.map=new Vt(s.x,s.y),z.map.depthTexture=new $n(s.x,s.y,1014)),z.map.depthTexture.name=q.name+".shadowMap",z.map.depthTexture.format=1026,this.type===1?(z.map.depthTexture.compareFunction=G?518:515,z.map.depthTexture.minFilter=1006,z.map.depthTexture.magFilter=1006):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=1003,z.map.depthTexture.magFilter=1003);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const W=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();q.isPointLight!==!0&&z.updateMatrices(q,b);const $=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let ae=0;ae<W;ae++){const Me=z.getCamera(ae);if(q.isPointLight){const Z=z.camera,oe=z.matrix,ce=q.distance||Z.far;ce!==Z.far&&(Z.far=ce,Z.updateProjectionMatrix()),Li.setFromMatrixPosition(q.matrixWorld),Z.position.copy(Li),fr.copy(Z.position),fr.add(vu[ae]),Z.up.copy(Mu[ae]),Z.lookAt(fr),Z.updateMatrixWorld(),oe.makeTranslation(-Li.x,-Li.y,-Li.z),Ya.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Ya,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,ae),n.clear();else{ae===0&&(n.setRenderTarget(z.map),n.clear());const Z=z.getViewport(ae);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(a)}i=z.getFrustum(ae),S(_,b,Me,q,$,this.type)}z.isPointLightShadow!==!0&&this.type===3&&y(z,b),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(L,C,P)};function y(T,_){const b=e.update(M);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null?T.mapPass=new Vt(s.x,s.y,{format:1030,type:1016}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(_,null,b,h,M,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(_,null,b,u,M,null)}function A(T,_,b,L){let C=null;const P=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)C=P;else if(C=b.isPointLight===!0?c:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const U=C.uuid,k=_.uuid;let D=l[U];D===void 0&&(D={},l[U]=D);let O=D[k];O===void 0&&(O=C.clone(),D[k]=O,_.addEventListener("dispose",R)),C=O}if(C.visible=_.visible,C.wireframe=_.wireframe,L===3?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:f[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const U=n.properties.get(C);U.light=b}return C}function S(T,_,b,L,C,P){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===3)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);const D=e.update(T),O=T.material;if(Array.isArray(O)){const q=D.groups;for(let z=0,te=q.length;z<te;z++){const G=q[z],W=O[G.materialIndex];if(W&&W.visible){const $=A(T,W,L,P);T.onBeforeShadow(n,T,_,b,D,$,G),n.renderBufferDirect(b,null,D,$,T,G),T.onAfterShadow(n,T,_,b,D,$,G)}}}else if(O.visible){const q=A(T,O,L,P);T.onBeforeShadow(n,T,_,b,D,q,null),n.renderBufferDirect(b,null,D,q,T,null),T.onAfterShadow(n,T,_,b,D,q,null)}}const k=T.children;for(let D=0,O=k.length;D<O;D++)S(k[D],_,b,L,C,P)}function R(T){T.target.removeEventListener("dispose",R);for(const b in l){const L=l[b],C=T.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function yu(n,e){function t(){let N=!1;const ne=new Mt;let j=null;const xe=new Mt(0,0,0,0);return{setMask:function(pe){j!==pe&&!N&&(n.colorMask(pe,pe,pe,pe),j=pe)},setLocked:function(pe){N=pe},setClear:function(pe,_e,Ne,We,he){he===!0&&(pe*=We,_e*=We,Ne*=We),ne.set(pe,_e,Ne,We),xe.equals(ne)===!1&&(n.clearColor(pe,_e,Ne,We),xe.copy(ne))},reset:function(){N=!1,j=null,xe.set(-1,0,0,0)}}}function i(){let N=!1,ne=!1,j=null,xe=null,pe=null;return{setReversed:function(_e){if(ne!==_e){const Ne=e.get("EXT_clip_control");_e?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),ne=_e;const We=pe;pe=null,this.setClear(We)}},getReversed:function(){return ne},setTest:function(_e){_e?fe(n.DEPTH_TEST):Ue(n.DEPTH_TEST)},setMask:function(_e){j!==_e&&!N&&(n.depthMask(_e),j=_e)},setFunc:function(_e){if(ne&&(_e=ko[_e]),xe!==_e){switch(_e){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=_e}},setLocked:function(_e){N=_e},setClear:function(_e){pe!==_e&&(pe=_e,ne&&(_e=1-_e),n.clearDepth(_e))},reset:function(){N=!1,j=null,xe=null,pe=null,ne=!1}}}function s(){let N=!1,ne=null,j=null,xe=null,pe=null,_e=null,Ne=null,We=null,he=null;return{setTest:function(Fe){N||(Fe?fe(n.STENCIL_TEST):Ue(n.STENCIL_TEST))},setMask:function(Fe){ne!==Fe&&!N&&(n.stencilMask(Fe),ne=Fe)},setFunc:function(Fe,He,ye){(j!==Fe||xe!==He||pe!==ye)&&(n.stencilFunc(Fe,He,ye),j=Fe,xe=He,pe=ye)},setOp:function(Fe,He,ye){(_e!==Fe||Ne!==He||We!==ye)&&(n.stencilOp(Fe,He,ye),_e=Fe,Ne=He,We=ye)},setLocked:function(Fe){N=Fe},setClear:function(Fe){he!==Fe&&(n.clearStencil(Fe),he=Fe)},reset:function(){N=!1,ne=null,j=null,xe=null,pe=null,_e=null,Ne=null,We=null,he=null}}}const r=new t,a=new i,o=new s;let c={};const l=new WeakMap;let d={},f={},h={},u=new WeakMap,x=[],M=null,g=!1,p=null,y=null,A=null,S=null,R=null,T=null,_=null,b=new Oe(0,0,0),L=0,C=!1,P=null,U=null,k=null,D=null,O=null;const q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,te=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=te>=1):G.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=te>=2);let W=null,$={};const ae=n.getParameter(n.SCISSOR_BOX),Me=n.getParameter(n.VIEWPORT),Z=new Mt().fromArray(ae),oe=new Mt().fromArray(Me);function ce(N,ne,j,xe){const pe=new Uint8Array(4),_e=n.createTexture();n.bindTexture(N,_e),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<j;Ne++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(ne+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return _e}const be={};be[n.TEXTURE_2D]=ce(n.TEXTURE_2D,n.TEXTURE_2D,1),be[n.TEXTURE_CUBE_MAP]=ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[n.TEXTURE_2D_ARRAY]=ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),be[n.TEXTURE_3D]=ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(n.DEPTH_TEST),a.setFunc(3),Ct(!1),dt(1),fe(n.CULL_FACE),vt(0);function fe(N){d[N]!==!0&&(n.enable(N),d[N]=!0)}function Ue(N){d[N]!==!1&&(n.disable(N),d[N]=!1)}function je(N,ne){return h[N]!==ne?(n.bindFramebuffer(N,ne),h[N]=ne,N===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ne),N===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function De(N,ne){let j=x,xe=!1;if(N){j=u.get(ne),j===void 0&&(j=[],u.set(ne,j));const pe=N.textures;if(j.length!==pe.length||j[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,Ne=pe.length;_e<Ne;_e++)j[_e]=n.COLOR_ATTACHMENT0+_e;j.length=pe.length,xe=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,xe=!0);xe&&n.drawBuffers(j)}function Ze(N){return M!==N?(n.useProgram(N),M=N,!0):!1}const st={100:n.FUNC_ADD,101:n.FUNC_SUBTRACT,102:n.FUNC_REVERSE_SUBTRACT};st[103]=n.MIN,st[104]=n.MAX;const Ve={200:n.ZERO,201:n.ONE,202:n.SRC_COLOR,204:n.SRC_ALPHA,210:n.SRC_ALPHA_SATURATE,208:n.DST_COLOR,206:n.DST_ALPHA,203:n.ONE_MINUS_SRC_COLOR,205:n.ONE_MINUS_SRC_ALPHA,209:n.ONE_MINUS_DST_COLOR,207:n.ONE_MINUS_DST_ALPHA,211:n.CONSTANT_COLOR,212:n.ONE_MINUS_CONSTANT_COLOR,213:n.CONSTANT_ALPHA,214:n.ONE_MINUS_CONSTANT_ALPHA};function vt(N,ne,j,xe,pe,_e,Ne,We,he,Fe){if(N===0){g===!0&&(Ue(n.BLEND),g=!1);return}if(g===!1&&(fe(n.BLEND),g=!0),N!==5){if(N!==p||Fe!==C){if((y!==100||R!==100)&&(n.blendEquation(n.FUNC_ADD),y=100,R=100),Fe)switch(N){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:nt("WebGLState: Invalid blending: ",N);break}else switch(N){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case 3:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",N);break}A=null,S=null,T=null,_=null,b.set(0,0,0),L=0,p=N,C=Fe}return}pe=pe||ne,_e=_e||j,Ne=Ne||xe,(ne!==y||pe!==R)&&(n.blendEquationSeparate(st[ne],st[pe]),y=ne,R=pe),(j!==A||xe!==S||_e!==T||Ne!==_)&&(n.blendFuncSeparate(Ve[j],Ve[xe],Ve[_e],Ve[Ne]),A=j,S=xe,T=_e,_=Ne),(We.equals(b)===!1||he!==L)&&(n.blendColor(We.r,We.g,We.b,he),b.copy(We),L=he),p=N,C=!1}function mt(N,ne){N.side===2?Ue(n.CULL_FACE):fe(n.CULL_FACE);let j=N.side===1;ne&&(j=!j),Ct(j),N.blending===1&&N.transparent===!1?vt(0):vt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const xe=N.stencilWrite;o.setTest(xe),xe&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),xt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):Ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(N){P!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),P=N)}function dt(N){N!==0?(fe(n.CULL_FACE),N!==U&&(N===1?n.cullFace(n.BACK):N===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ue(n.CULL_FACE),U=N}function Yt(N){N!==k&&(z&&n.lineWidth(N),k=N)}function xt(N,ne,j){N?(fe(n.POLYGON_OFFSET_FILL),(D!==ne||O!==j)&&(D=ne,O=j,a.getReversed()&&(ne=-ne,j=-j),n.polygonOffset(ne,j))):Ue(n.POLYGON_OFFSET_FILL)}function It(N){N?fe(n.SCISSOR_TEST):Ue(n.SCISSOR_TEST)}function Ut(N){N===void 0&&(N=n.TEXTURE0+q-1),W!==N&&(n.activeTexture(N),W=N)}function Ft(N,ne,j){j===void 0&&(W===null?j=n.TEXTURE0+q-1:j=W);let xe=$[j];xe===void 0&&(xe={type:void 0,texture:void 0},$[j]=xe),(xe.type!==N||xe.texture!==ne)&&(W!==j&&(n.activeTexture(j),W=j),n.bindTexture(N,ne||be[N]),xe.type=N,xe.texture=ne)}function B(){const N=$[W];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ot(){try{n.compressedTexImage2D(...arguments)}catch(N){nt("WebGLState:",N)}}function ct(){try{n.compressedTexImage3D(...arguments)}catch(N){nt("WebGLState:",N)}}function ht(){try{n.texSubImage2D(...arguments)}catch(N){nt("WebGLState:",N)}}function ge(){try{n.texSubImage3D(...arguments)}catch(N){nt("WebGLState:",N)}}function pt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){nt("WebGLState:",N)}}function Le(){try{n.compressedTexSubImage3D(...arguments)}catch(N){nt("WebGLState:",N)}}function Be(){try{n.texStorage2D(...arguments)}catch(N){nt("WebGLState:",N)}}function w(){try{n.texStorage3D(...arguments)}catch(N){nt("WebGLState:",N)}}function v(){try{n.texImage2D(...arguments)}catch(N){nt("WebGLState:",N)}}function H(){try{n.texImage3D(...arguments)}catch(N){nt("WebGLState:",N)}}function le(N){return f[N]!==void 0?f[N]:n.getParameter(N)}function se(N,ne){f[N]!==ne&&(n.pixelStorei(N,ne),f[N]=ne)}function de(N){Z.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Z.copy(N))}function me(N){oe.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),oe.copy(N))}function Q(N,ne){let j=l.get(ne);j===void 0&&(j=new WeakMap,l.set(ne,j));let xe=j.get(N);xe===void 0&&(xe=n.getUniformBlockIndex(ne,N.name),n.uniformBlockBinding(ne,xe,xe),j.set(N,xe))}function ee(N,ne,j){const pe=l.get(ne).get(N);c[pe]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,pe,j),c[pe]=j)}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},f={},W=null,$={},h={},c={},u=new WeakMap,x=[],M=null,g=!1,p=null,y=null,A=null,S=null,R=null,T=null,_=null,b=new Oe(0,0,0),L=0,C=!1,P=null,U=null,k=null,D=null,O=null,Z.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Ue,bindFramebuffer:je,drawBuffers:De,useProgram:Ze,setBlending:vt,setMaterial:mt,setFlipSided:Ct,setCullFace:dt,setLineWidth:Yt,setPolygonOffset:xt,setScissorTest:It,activeTexture:Ut,bindTexture:Ft,unbindTexture:B,compressedTexImage2D:Ot,compressedTexImage3D:ct,texImage2D:v,texImage3D:H,pixelStorei:se,getParameter:le,updateUBOMapping:Q,uniformBlockBinding:ee,texStorage2D:Be,texStorage3D:w,texSubImage2D:ht,texSubImage3D:ge,compressedTexSubImage2D:pt,compressedTexSubImage3D:Le,scissor:de,viewport:me,reset:ue}}function Eu(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qe,d=new WeakMap,f=new Set;let h;const u=new WeakMap,x=new Set,M=new FinalizationRegistry(w=>x.delete(w));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,v){return g?new OffscreenCanvas(w,v):Is("canvas")}function y(w,v,H){let le=1;const se=Be(w);if((se.width>H||se.height>H)&&(le=H/Math.max(se.width,se.height)),le<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const de=Math.floor(le*se.width),me=Math.floor(le*se.height);h===void 0&&(h=p(de,me));const Q=v?p(de,me):h;return Q.width=de,Q.height=me,Q.getContext("2d").drawImage(w,0,0,de,me),ze("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+de+"x"+me+")."),Q}else return"data"in w&&ze("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),w;return w}function A(w){return w.generateMipmaps}function S(w){n.generateMipmap(w)}function R(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(w,v,H,le,se,de=!1){if(w!==null){if(n[w]!==void 0)return n[w];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let me;le&&(me=e.get("EXT_texture_norm16"),me||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=v;if(v===n.RED&&(H===n.FLOAT&&(Q=n.R32F),H===n.HALF_FLOAT&&(Q=n.R16F),H===n.UNSIGNED_BYTE&&(Q=n.R8),H===n.UNSIGNED_SHORT&&me&&(Q=me.R16_EXT),H===n.SHORT&&me&&(Q=me.R16_SNORM_EXT)),v===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.R8UI),H===n.UNSIGNED_SHORT&&(Q=n.R16UI),H===n.UNSIGNED_INT&&(Q=n.R32UI),H===n.BYTE&&(Q=n.R8I),H===n.SHORT&&(Q=n.R16I),H===n.INT&&(Q=n.R32I)),v===n.RG&&(H===n.FLOAT&&(Q=n.RG32F),H===n.HALF_FLOAT&&(Q=n.RG16F),H===n.UNSIGNED_BYTE&&(Q=n.RG8),H===n.UNSIGNED_SHORT&&me&&(Q=me.RG16_EXT),H===n.SHORT&&me&&(Q=me.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RG8UI),H===n.UNSIGNED_SHORT&&(Q=n.RG16UI),H===n.UNSIGNED_INT&&(Q=n.RG32UI),H===n.BYTE&&(Q=n.RG8I),H===n.SHORT&&(Q=n.RG16I),H===n.INT&&(Q=n.RG32I)),v===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),H===n.UNSIGNED_INT&&(Q=n.RGB32UI),H===n.BYTE&&(Q=n.RGB8I),H===n.SHORT&&(Q=n.RGB16I),H===n.INT&&(Q=n.RGB32I)),v===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),H===n.UNSIGNED_INT&&(Q=n.RGBA32UI),H===n.BYTE&&(Q=n.RGBA8I),H===n.SHORT&&(Q=n.RGBA16I),H===n.INT&&(Q=n.RGBA32I)),v===n.RGB&&(H===n.UNSIGNED_SHORT&&me&&(Q=me.RGB16_EXT),H===n.SHORT&&me&&(Q=me.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),v===n.RGBA){const ee=de?Ns:Je.getTransfer(se);H===n.FLOAT&&(Q=n.RGBA32F),H===n.HALF_FLOAT&&(Q=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Q=ee===ot?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&me&&(Q=me.RGBA16_EXT),H===n.SHORT&&me&&(Q=me.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(w,v){let H;return w?v===null||v===1014||v===1020?H=n.DEPTH24_STENCIL8:v===1015?H=n.DEPTH32F_STENCIL8:v===1012&&(H=n.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===1014||v===1020?H=n.DEPTH_COMPONENT24:v===1015?H=n.DEPTH_COMPONENT32F:v===1012&&(H=n.DEPTH_COMPONENT16),H}function b(w,v){return A(w)===!0||w.isFramebufferTexture&&w.minFilter!==1003&&w.minFilter!==1006?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function L(w){const v=new WeakRef(w);i.get(w).__ref=v,x.add(v),M.register(w,v,v)}function C(w){const v=i.get(w).__ref;v!==void 0&&(x.delete(v),M.unregister(v))}function P(w){k(w.target)}function U(w){D(w.target)}function k(w){w.removeEventListener("dispose",P),C(w),q(w),w.isVideoTexture&&d.delete(w),w.isHTMLTexture&&f.delete(w)}function D(w){w.removeEventListener("dispose",U),C(w),te(w)}function O(){for(const w of x){const v=w.deref();v!==void 0&&(v.isRenderTarget===!0?D(v):k(v))}x.clear(),f.clear()}function q(w){const v=i.get(w);if(v.__webglInit===void 0)return;const H=w.source,le=u.get(H);if(le){const se=le[v.__cacheKey];se.usedTimes--,se.usedTimes===0&&z(w),Object.keys(le).length===0&&u.delete(H)}i.remove(w)}function z(w){const v=i.get(w);n.deleteTexture(v.__webglTexture);const H=w.source,le=u.get(H);delete le[v.__cacheKey],a.memory.textures--}function te(w){const v=i.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();const H=w.depthTexture;if(H&&H.renderTarget===w&&k(H),w.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(v.__webglFramebuffer[se]))for(let de=0;de<v.__webglFramebuffer[se].length;de++)n.deleteFramebuffer(v.__webglFramebuffer[se][de]);else n.deleteFramebuffer(v.__webglFramebuffer[se]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[se])}else{if(Array.isArray(v.__webglFramebuffer))for(let se=0;se<v.__webglFramebuffer.length;se++)n.deleteFramebuffer(v.__webglFramebuffer[se]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let se=0;se<v.__webglColorRenderbuffer.length;se++)v.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[se]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const le=w.textures;for(let se=0,de=le.length;se<de;se++){const me=i.get(le[se]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),a.memory.textures--),i.remove(le[se])}i.remove(w)}let G=0;function W(){G=0}function $(){return G}function ae(w){G=w}function Me(){const w=G;return w>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,w}function Z(w){const v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function oe(w,v){const H=i.get(w);if(w.isVideoTexture&&pt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&H.__version!==w.version){const le=w.image;if(le===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(H,w,v);return}}else w.isExternalTexture&&(H.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+v)}function ce(w,v){const H=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){mt(H,w,v);return}else w.isExternalTexture&&(H.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+v)}function be(w,v){const H=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){mt(H,w,v);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+v)}function fe(w,v){const H=i.get(w);if(w.version>0&&H.__version!==w.version){Ct(H,w,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+v)}const Ue={1e3:n.REPEAT,1001:n.CLAMP_TO_EDGE,1002:n.MIRRORED_REPEAT},je={1003:n.NEAREST,1004:n.NEAREST_MIPMAP_NEAREST,1005:n.NEAREST_MIPMAP_LINEAR,1006:n.LINEAR,1007:n.LINEAR_MIPMAP_NEAREST,1008:n.LINEAR_MIPMAP_LINEAR},De={512:n.NEVER,519:n.ALWAYS,513:n.LESS,515:n.LEQUAL,514:n.EQUAL,518:n.GEQUAL,516:n.GREATER,517:n.NOTEQUAL};function Ze(w,v){if(v.type===1015&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===1006||v.magFilter===1007||v.magFilter===1005||v.magFilter===1008||v.minFilter===1006||v.minFilter===1007||v.minFilter===1005||v.minFilter===1008)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,Ue[v.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,Ue[v.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,Ue[v.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,je[v.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,je[v.minFilter]),v.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,De[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===1003||v.minFilter!==1005&&v.minFilter!==1008||v.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function st(w,v){let H=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",P),L(v));const le=v.source;let se=u.get(le);se===void 0&&(se={},u.set(le,se));const de=Z(v);if(de!==w.__cacheKey){se[de]===void 0&&(se[de]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),se[de].usedTimes++;const me=se[w.__cacheKey];me!==void 0&&(se[w.__cacheKey].usedTimes--,me.usedTimes===0&&z(v)),w.__cacheKey=de,w.__webglTexture=se[de].texture}return H}function Ve(w,v,H){return Math.floor(Math.floor(w/H)/v)}function vt(w,v,H,le){const de=w.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,H,le,v.data);else{de.sort((N,ne)=>N.start-ne.start);let me=0;for(let N=1;N<de.length;N++){const ne=de[me],j=de[N],xe=ne.start+ne.count,pe=Ve(j.start,v.width,4),_e=Ve(ne.start,v.width,4);j.start<=xe+1&&pe===_e&&Ve(j.start+j.count-1,v.width,4)===pe?ne.count=Math.max(ne.count,j.start+j.count-ne.start):(++me,de[me]=j)}de.length=me+1;const Q=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let N=0,ne=de.length;N<ne;N++){const j=de[N],xe=Math.floor(j.start/4),pe=Math.ceil(j.count/4),_e=xe%v.width,Ne=Math.floor(xe/v.width),We=pe,he=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(n.TEXTURE_2D,0,_e,Ne,We,he,H,le,v.data)}w.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function mt(w,v,H){let le=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(le=n.TEXTURE_3D);const se=st(w,v),de=v.source;t.bindTexture(le,w.__webglTexture,n.TEXTURE0+H);const me=i.get(de);if(de.version!==me.__version||se===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const he=Je.getPrimaries(Je.workingColorSpace),Fe=v.colorSpace===""?null:Je.getPrimaries(v.colorSpace),He=v.colorSpace===""||he===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let ee=y(v.image,!1,s.maxTextureSize);ee=Le(v,ee);const ue=r.convert(v.format,v.colorSpace),N=r.convert(v.type);let ne=T(v.internalFormat,ue,N,v.normalized,v.colorSpace,v.isVideoTexture);Ze(le,v);let j;const xe=v.mipmaps,pe=v.isVideoTexture!==!0,_e=me.__version===void 0||se===!0,Ne=de.dataReady,We=b(v,ee);if(v.isDepthTexture)ne=_(v.format===1027,v.type),_e&&(pe?t.texStorage2D(n.TEXTURE_2D,1,ne,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,ne,ee.width,ee.height,0,ue,N,null));else if(v.isDataTexture)if(xe.length>0){pe&&_e&&t.texStorage2D(n.TEXTURE_2D,We,ne,xe[0].width,xe[0].height);for(let he=0,Fe=xe.length;he<Fe;he++)j=xe[he],pe?Ne&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,j.width,j.height,ue,N,j.data):t.texImage2D(n.TEXTURE_2D,he,ne,j.width,j.height,0,ue,N,j.data);v.generateMipmaps=!1}else pe?(_e&&t.texStorage2D(n.TEXTURE_2D,We,ne,ee.width,ee.height),Ne&&vt(v,ee,ue,N)):t.texImage2D(n.TEXTURE_2D,0,ne,ee.width,ee.height,0,ue,N,ee.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){pe&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,ne,xe[0].width,xe[0].height,ee.depth);for(let he=0,Fe=xe.length;he<Fe;he++)if(j=xe[he],v.format!==1023)if(ue!==null)if(pe){if(Ne)if(v.layerUpdates.size>0){const He=Aa(j.width,j.height,v.format,v.type);for(const ye of v.layerUpdates){const lt=j.data.subarray(ye*He/j.data.BYTES_PER_ELEMENT,(ye+1)*He/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,ye,j.width,j.height,1,ue,lt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,j.width,j.height,ee.depth,ue,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,ne,j.width,j.height,ee.depth,0,j.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,j.width,j.height,ee.depth,ue,N,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,ne,j.width,j.height,ee.depth,0,ue,N,j.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{pe&&_e&&t.texStorage2D(n.TEXTURE_2D,We,ne,xe[0].width,xe[0].height);for(let he=0,Fe=xe.length;he<Fe;he++)j=xe[he],v.format!==1023?ue!==null?pe?Ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,j.width,j.height,ue,j.data):t.compressedTexImage2D(n.TEXTURE_2D,he,ne,j.width,j.height,0,j.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Ne&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,j.width,j.height,ue,N,j.data):t.texImage2D(n.TEXTURE_2D,he,ne,j.width,j.height,0,ue,N,j.data)}else if(v.isDataArrayTexture)if(pe){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,ne,ee.width,ee.height,ee.depth),Ne)if(v.layerUpdates.size>0){const he=Aa(ee.width,ee.height,v.format,v.type);for(const Fe of v.layerUpdates){const He=ee.data.subarray(Fe*he/ee.data.BYTES_PER_ELEMENT,(Fe+1)*he/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Fe,ee.width,ee.height,1,ue,N,He)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ue,N,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,ee.width,ee.height,ee.depth,0,ue,N,ee.data);else if(v.isData3DTexture)pe?(_e&&t.texStorage3D(n.TEXTURE_3D,We,ne,ee.width,ee.height,ee.depth),Ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ue,N,ee.data)):t.texImage3D(n.TEXTURE_3D,0,ne,ee.width,ee.height,ee.depth,0,ue,N,ee.data);else if(v.isFramebufferTexture){if(_e)if(pe)t.texStorage2D(n.TEXTURE_2D,We,ne,ee.width,ee.height);else{let he=ee.width,Fe=ee.height;for(let He=0;He<We;He++)t.texImage2D(n.TEXTURE_2D,He,ne,he,Fe,0,ue,N,null),he>>=1,Fe>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){const he=n.canvas;if(he.hasAttribute("layoutsubtree")||he.setAttribute("layoutsubtree","true"),ee.parentNode!==he){he.appendChild(ee),f.add(v),he.onpaint=Fe=>{const He=Fe.changedElements;for(const ye of f)He.includes(ye.image)&&(ye.needsUpdate=!0)},he.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{const He=n.RGBA,ye=n.RGBA,lt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,He,ye,lt,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xe.length>0){if(pe&&_e){const he=Be(xe[0]);t.texStorage2D(n.TEXTURE_2D,We,ne,he.width,he.height)}for(let he=0,Fe=xe.length;he<Fe;he++)j=xe[he],pe?Ne&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,ue,N,j):t.texImage2D(n.TEXTURE_2D,he,ne,ue,N,j);v.generateMipmaps=!1}else if(pe){if(_e){const he=Be(ee);t.texStorage2D(n.TEXTURE_2D,We,ne,he.width,he.height)}Ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,N,ee)}else t.texImage2D(n.TEXTURE_2D,0,ne,ue,N,ee);A(v)&&v.mipmapsAutoUpdate===!0&&S(le),me.__version=de.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Ct(w,v,H){if(v.image.length!==6)return;const le=st(w,v),se=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+H);const de=i.get(se);if(se.version!==de.__version||le===!0){t.activeTexture(n.TEXTURE0+H);const me=Je.getPrimaries(Je.workingColorSpace),Q=v.colorSpace===""?null:Je.getPrimaries(v.colorSpace),ee=v.colorSpace===""||me===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const ue=v.isCompressedTexture||v.image[0].isCompressedTexture,N=v.image[0]&&v.image[0].isDataTexture,ne=[];for(let ye=0;ye<6;ye++)!ue&&!N?ne[ye]=y(v.image[ye],!0,s.maxCubemapSize):ne[ye]=N?v.image[ye].image:v.image[ye],ne[ye]=Le(v,ne[ye]);const j=ne[0],xe=r.convert(v.format,v.colorSpace),pe=r.convert(v.type);let _e=T(v.internalFormat,xe,pe,v.normalized,v.colorSpace);const Ne=v.isVideoTexture!==!0,We=de.__version===void 0||le===!0,he=se.dataReady;let Fe=b(v,j);Ze(n.TEXTURE_CUBE_MAP,v);let He;if(v.isDepthTexture){if(_e=_(v.format===1027,v.type),We)if(Ne)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,_e,j.width,j.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,_e,j.width,j.height,0,xe,pe,null)}else if(ue){Ne&&We&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,_e,j.width,j.height);for(let ye=0;ye<6;ye++){He=ne[ye].mipmaps;for(let lt=0;lt<He.length;lt++){const Pt=He[lt];v.format!==1023?xe!==null?Ne?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,lt,0,0,Pt.width,Pt.height,xe,Pt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,lt,_e,Pt.width,Pt.height,0,Pt.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,lt,0,0,Pt.width,Pt.height,xe,pe,Pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,lt,_e,Pt.width,Pt.height,0,xe,pe,Pt.data)}}}else{if(He=v.mipmaps,Ne&&We){He.length>0&&Fe++;const ye=Be(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,_e,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(N){Ne?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ne[ye].width,ne[ye].height,xe,pe,ne[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,_e,ne[ye].width,ne[ye].height,0,xe,pe,ne[ye].data);for(let lt=0;lt<He.length;lt++){const Nn=He[lt].image[ye].image;Ne?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,lt+1,0,0,Nn.width,Nn.height,xe,pe,Nn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,lt+1,_e,Nn.width,Nn.height,0,xe,pe,Nn.data)}}else{Ne?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,xe,pe,ne[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,_e,xe,pe,ne[ye]);for(let lt=0;lt<He.length;lt++){const Pt=He[lt];Ne?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,lt+1,0,0,xe,pe,Pt.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,lt+1,_e,xe,pe,Pt.image[ye])}}}A(v)&&v.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),de.__version=se.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function dt(w,v,H,le,se,de){const me=r.convert(H.format,H.colorSpace),Q=r.convert(H.type),ee=T(H.internalFormat,me,Q,H.normalized,H.colorSpace),ue=i.get(v),N=i.get(H);if(N.__renderTarget=v,!ue.__hasExternalTextures){const ne=Math.max(1,v.width>>de),j=Math.max(1,v.height>>de);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,de,ee,ne,j,v.depth,0,me,Q,null):t.texImage2D(se,de,ee,ne,j,0,me,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),ge(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,se,N.__webglTexture,0,ht(v)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,se,N.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(w,v,H){if(n.bindRenderbuffer(n.RENDERBUFFER,w),v.depthBuffer){const le=v.depthTexture,se=le&&le.isDepthTexture?le.type:null,de=_(v.stencilBuffer,se),me=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(v),de,v.width,v.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(v),de,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,de,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,w)}else{const le=v.textures;for(let se=0;se<le.length;se++){const de=le[se],me=r.convert(de.format,de.colorSpace),Q=r.convert(de.type),ee=T(de.internalFormat,me,Q,de.normalized,de.colorSpace);ge(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(v),ee,v.width,v.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(v),ee,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ee,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xt(w,v,H){const le=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const se=i.get(v.depthTexture);se.__renderTarget=v;const de=le?v.depthTexture.image[0]:v.depthTexture.image;(!se.__webglTexture||de.width!==v.width||de.height!==v.height)&&(de.width=v.width,de.height=v.height,v.depthTexture.needsUpdate=!0),le?fe(v.depthTexture,0):oe(v.depthTexture,0);const me=se.__webglTexture,Q=ht(v),ee=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,ue=v.depthTexture.format===1027?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===1026)ge(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,ee,me,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ue,ee,me,0);else if(v.depthTexture.format===1027)ge(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,ee,me,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ue,ee,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function It(w){const v=i.get(w),H=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){const le=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),le){const se=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,le.removeEventListener("dispose",se)};le.addEventListener("dispose",se),v.__depthDisposeCallback=se}v.__boundDepthTexture=le}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(H)for(let le=0;le<6;le++)xt(v.__webglFramebuffer[le],w,le);else w.texture.mipmaps.length>0?xt(v.__webglFramebuffer[0],w,0):xt(v.__webglFramebuffer,w,0);else if(H){v.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[le]),v.__webglDepthbuffer[le]===void 0)v.__webglDepthbuffer[le]=n.createRenderbuffer(),Yt(v.__webglDepthbuffer[le],w,!1);else{const se=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=v.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,de)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Yt(v.__webglDepthbuffer,w,!1);else{const se=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ut(w,v,H){const le=i.get(w);v!==void 0&&dt(le.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&It(w)}function Ft(w){const v=w.texture,H=i.get(w),le=i.get(v);w.addEventListener("dispose",U),L(w);const se=w.textures,de=w.isWebGLCubeRenderTarget===!0,me=se.length>1;if(me||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=v.version,a.memory.textures++),de){H.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0){H.__webglFramebuffer[Q]=[];for(let ee=0;ee<v.mipmaps.length;ee++)H.__webglFramebuffer[Q][ee]=n.createFramebuffer()}else H.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(v.mipmaps.length>0){H.__webglFramebuffer=[];for(let Q=0;Q<v.mipmaps.length;Q++)H.__webglFramebuffer[Q]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(me)for(let Q=0,ee=se.length;Q<ee;Q++){const ue=i.get(se[Q]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&ge(w)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Q=0;Q<se.length;Q++){const ee=se[Q];H.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);const ue=r.convert(ee.format,ee.colorSpace),N=r.convert(ee.type),ne=T(ee.internalFormat,ue,N,ee.normalized,ee.colorSpace,w.isXRRenderTarget===!0),j=ht(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,ne,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,H.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Yt(H.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),Ze(n.TEXTURE_CUBE_MAP,v);for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)dt(H.__webglFramebuffer[Q][ee],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else dt(H.__webglFramebuffer[Q],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);A(v)?S(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(me){for(let Q=0,ee=se.length;Q<ee;Q++){const ue=se[Q],N=i.get(ue);let ne=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ne=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,N.__webglTexture),Ze(ne,ue),dt(H.__webglFramebuffer,w,ue,n.COLOR_ATTACHMENT0+Q,ne,0),A(ue)&&S(ne)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Q=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,le.__webglTexture),Ze(Q,v),v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)dt(H.__webglFramebuffer[ee],w,v,n.COLOR_ATTACHMENT0,Q,ee);else dt(H.__webglFramebuffer,w,v,n.COLOR_ATTACHMENT0,Q,0);A(v)?S(Q):v.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&It(w)}function B(w){const v=w.textures;for(let H=0,le=v.length;H<le;H++){const se=v[H];if(A(se)&&se.mipmapsAutoUpdate===!0){const de=R(w),me=i.get(se).__webglTexture;t.bindTexture(de,me),S(de),t.unbindTexture()}}}const Ot=[];function ct(w){if(w.samples>0){if(ge(w)===!1){const v=w.textures,H=w.width,le=w.height;let se=n.COLOR_BUFFER_BIT;const de=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(w),Q=v.length>1;if(Q)for(let ue=0;ue<v.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ue=0;ue<v.length;ue++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[ue]);const N=i.get(v[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,H,le,0,0,H,le,se,n.NEAREST),c===!0&&(Ot.length=0,Ot.push(n.COLOR_ATTACHMENT0+ue),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Ot.push(de),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ot))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let ue=0;ue<v.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,me.__webglColorRenderbuffer[ue]);const N=i.get(v[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&c){const v=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function ht(w){return Math.min(s.maxSamples,w.samples)}function ge(w){const v=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function pt(w){const v=a.render.frame;d.get(w)!==v&&(d.set(w,v),w.update())}function Le(w,v){const H=w.colorSpace,le=w.format,se=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||H!==Ls&&H!==""&&(Je.getTransfer(H)===ot?(le!==1023||se!==1009)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",H)),v}function Be(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=Me,this.resetTextureUnits=W,this.getTextureUnits=$,this.setTextureUnits=ae,this.setTexture2D=oe,this.setTexture2DArray=ce,this.setTexture3D=be,this.setTextureCube=fe,this.rebindTextures=Ut,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=ge,this.dispose=O}function bu(n,e){function t(i,s=""){let r;const a=Je.getTransfer(s);if(i===1009)return n.UNSIGNED_BYTE;if(i===1017)return n.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return n.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===35899)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===1010)return n.BYTE;if(i===1011)return n.SHORT;if(i===1012)return n.UNSIGNED_SHORT;if(i===1013)return n.INT;if(i===1014)return n.UNSIGNED_INT;if(i===1015)return n.FLOAT;if(i===1016)return n.HALF_FLOAT;if(i===1021)return n.ALPHA;if(i===1022)return n.RGB;if(i===1023)return n.RGBA;if(i===1026)return n.DEPTH_COMPONENT;if(i===1027)return n.DEPTH_STENCIL;if(i===1028)return n.RED;if(i===1029)return n.RED_INTEGER;if(i===1030)return n.RG;if(i===1031)return n.RG_INTEGER;if(i===1033)return n.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496||i===37488||i===37489||i===37490||i===37491)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===36196||i===37492)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===37496)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===37488)return r.COMPRESSED_R11_EAC;if(i===37489)return r.COMPRESSED_SIGNED_R11_EAC;if(i===37490)return r.COMPRESSED_RG11_EAC;if(i===37491)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===37808)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===36492)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===36283)return r.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===1020?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Tu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Au=`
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

}`;class Ru{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new fo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new $t({vertexShader:Tu,fragmentShader:Au,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wu extends Jn{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,f=null,h=null,u=null,x=null;const M=typeof XRWebGLBinding<"u",g=new Ru,p={},y=t.getContextAttributes();let A=null,S=null;const R=[],T=[],_=new qe;let b=null,L=null;const C=new qt;C.viewport=new Mt;const P=new qt;P.viewport=new Mt;const U=[C,P],k=new Ol;let D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let oe=R[Z];return oe===void 0&&(oe=new $s,R[Z]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Z){let oe=R[Z];return oe===void 0&&(oe=new $s,R[Z]=oe),oe.getGripSpace()},this.getHand=function(Z){let oe=R[Z];return oe===void 0&&(oe=new $s,R[Z]=oe),oe.getHandSpace()};function q(Z){const oe=T.indexOf(Z.inputSource);if(oe===-1)return;const ce=R[oe];ce!==void 0&&(ce.update(Z.inputSource,Z.frame,l||a),ce.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",te);for(let Z=0;Z<R.length;Z++){const oe=T[Z];oe!==null&&(T[Z]=null,R[Z].disconnect(oe))}D=null,O=null,g.reset();for(const Z in p)delete p[Z];if(e.setRenderTarget(A),u=null,h=null,f=null,s=null,S=null,Me.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),L!==null){const Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",z),s.addEventListener("inputsourceschange",te),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,be=null,fe=null;y.depth&&(fe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=y.stencil?1027:1026,be=y.stencil?1020:1014);const Ue={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Ue),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Vt(h.textureWidth,h.textureHeight,{format:1023,type:1009,depthTexture:new $n(h.textureWidth,h.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const ce={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new Vt(u.framebufferWidth,u.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Me.setContext(s),Me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function te(Z){for(let oe=0;oe<Z.removed.length;oe++){const ce=Z.removed[oe],be=T.indexOf(ce);be>=0&&(T[be]=null,R[be].disconnect(ce))}for(let oe=0;oe<Z.added.length;oe++){const ce=Z.added[oe];let be=T.indexOf(ce);if(be===-1){for(let Ue=0;Ue<R.length;Ue++)if(Ue>=T.length){T.push(ce),be=Ue;break}else if(T[Ue]===null){T[Ue]=ce,be=Ue;break}if(be===-1)break}const fe=R[be];fe&&fe.connect(ce)}}function G(Z,oe){oe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(oe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let oe=Z.near,ce=Z.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(ce=g.depthFar)),k.near=P.near=C.near=oe,k.far=P.far=C.far=ce,(D!==k.near||O!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),D=k.near,O=k.far),k.layers.mask=Z.layers.mask|6,C.layers.mask=k.layers.mask&-5,P.layers.mask=k.layers.mask&-3;const be=Z.parent,fe=k.cameras;G(k,be);for(let Ue=0;Ue<fe.length;Ue++)G(fe[Ue],be);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),W(Z,k,be)};function W(Z,oe,ce){ce===null?Z.matrix.copy(oe.matrixWorld):(Z.matrix.copy(ce.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(oe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(oe.projectionMatrix),Z.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=_i*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&u===null))return c},this.setFoveation=function(Z){c=Z,h!==null&&(h.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(Z){return p[Z]};let $=null;function ae(Z,oe){if(d=oe.getViewerPose(l||a),x=oe,d!==null){const ce=d.views;u!==null&&(e.setRenderTargetFramebuffer(S,u.framebuffer),e.setRenderTarget(S));let be=!1;ce.length!==k.cameras.length&&(k.cameras.length=0,be=!0);for(let De=0;De<ce.length;De++){const Ze=ce[De];let st=null;if(u!==null)st=u.getViewport(Ze);else{const vt=f.getViewSubImage(h,Ze);st=vt.viewport,De===0&&(e.setRenderTargetTextures(S,vt.colorTexture,vt.depthStencilTexture),e.setRenderTarget(S))}let Ve=U[De];Ve===void 0&&(Ve=new qt,Ve.layers.enable(De),Ve.viewport=new Mt,U[De]=Ve),Ve.matrix.fromArray(Ze.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Ze.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(st.x,st.y,st.width,st.height),De===0&&(k.matrix.copy(Ve.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),be===!0&&k.cameras.push(Ve)}const fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=i.getBinding();const De=f.getDepthInformation(ce[0]);De&&De.isValid&&De.texture&&g.init(De,s.renderState)}if(fe&&fe.includes("camera-access")&&M){e.state.unbindTexture(),f=i.getBinding();for(let De=0;De<ce.length;De++){const Ze=ce[De].camera;if(Ze){let st=p[Ze];st||(st=new fo,p[Ze]=st);const Ve=f.getCameraImage(Ze);st.sourceTexture=Ve}}}}for(let ce=0;ce<R.length;ce++){const be=T[ce],fe=R[ce];be!==null&&fe!==void 0&&fe.update(be,oe,l||a)}$&&$(Z,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),x=null}const Me=new _o;Me.setAnimationLoop(ae),this.setAnimationLoop=function(Z){$=Z},this.dispose=function(){}}}const Cu=new tt,Ro=new ke;Ro.set(-1,0,0,0,1,0,0,0,1);function Pu(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,po(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,A,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),d(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&u(g,p,S)):p.isMeshMatcapMaterial?(r(g,p),x(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),M(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,y,A):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===1&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===1&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=e.get(p),A=y.envMap,S=y.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(Cu.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ro),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,A){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=A*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,y){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===1&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function M(g,p){const y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Du(n,e,t,i){let s={},r={};function a(y,A){const S=A.program;i.uniformBlockBinding(y,S,s[y.id])}function o(y,A){let S=s[y.id];S===void 0&&(x(y),S=c(y),s[y.id]=S,y.addEventListener("dispose",g));const R=A.program;i.updateUBOMapping(y,R);const T=e.render.frame;r[y.id]!==T&&(l(y),r[y.id]=T)}function c(y){const A=n.createBuffer(),S=y.__size,R=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,S,R),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function l(y){const A=s[y.id],S=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let T=0,_=S.length;T<_;T++){const b=S[T];if(Array.isArray(b))for(let L=0,C=b.length;L<C;L++)d(b[L],T,L,R);else d(b,T,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,A,S,R){if(h(y,A,S,R)===!0){const T=y.__offset,_=y.value;if(Array.isArray(_)){let b=0;for(let L=0;L<_.length;L++){const C=_[L],P=M(C,!0);f(C,y.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,y.__data)}}function f(y,A,S){typeof y=="number"||typeof y=="boolean"?A[S]=y:y.isMatrix3?(A[S]=y.elements[0],A[S+1]=y.elements[1],A[S+2]=y.elements[2],A[S+3]=0,A[S+4]=y.elements[3],A[S+5]=y.elements[4],A[S+6]=y.elements[5],A[S+7]=0,A[S+8]=y.elements[6],A[S+9]=y.elements[7],A[S+10]=y.elements[8],A[S+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-S),S):y.toArray(A,S)}function h(y,A,S,R){const T=y.value,_=A+"_"+S;if(Array.isArray(T)){R[_]===void 0&&(R[_]=[]);const b=R[_];let L=!1;for(let C=0;C<T.length;C++)u(T[C],b,C)===!0&&(L=!0);return L}return u(T,R,_)}function u(y,A,S){if(A[S]===void 0)return typeof y=="number"||typeof y=="boolean"?A[S]=y:ArrayBuffer.isView(y)?A[S]=y.slice():A[S]=y.clone(),!0;{const R=A[S];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return A[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function x(y){const A=y.uniforms;let S=0;const R=16;for(let _=0,b=A.length;_<b;_++){const L=Array.isArray(A[_])?A[_]:[A[_]];for(let C=0,P=L.length;C<P;C++){const U=L[C],k=Array.isArray(U.value)?U.value:[U.value],D=Array.isArray(A[_])||Array.isArray(U.value);let O=S;for(let z=0,te=k.length;z<te;z++){const G=k[z],W=M(G,D),$=S%R,ae=$%W.boundary,Me=$+ae;S+=ae,Me!==0&&R-Me<W.storage&&(S+=R-Me),z===0&&(O=S),S+=W.storage}const q=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new q((S-O)/Float32Array.BYTES_PER_ELEMENT),U.__offset=O}}const T=S%R;return T>0&&(S+=R-T),y.__size=S,y.__cache={},this}function M(y,A){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(y){const A=y.target;A.removeEventListener("dispose",g),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(const y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}const Lu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let _n=null;function Nu(){return _n===null&&(_n=new zs(Lu,16,16,1030,1016),_n.name="DFG_LUT",_n.minFilter=1006,_n.magFilter=1006,_n.wrapS=1001,_n.wrapT=1001,_n.generateMipmaps=!1,_n.needsUpdate=!0),_n}class wo{constructor(e={}){const{canvas:t=zo(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:u=1009}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;const M=u,g=new Set([1033,1031,1029]),p=new Set([1009,1014,1012,1020,1017,1018]),y=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let R=null,T=null;const _=[],b=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let P=!1,U=null,k=null,D=null,O=null;this._outputColorSpace=on;let q=0,z=0,te=null,G=-1,W=null;const $=new Mt,ae=new Mt;let Me=null;const Z=new Oe(0);let oe=0,ce=t.width,be=t.height,fe=1,Ue=null,je=null;const De=new Mt(0,0,ce,be),Ze=new Mt(0,0,ce,be);let st=!1;const Ve=new Vi,vt=new Dr;let mt=!1,Ct=!1;const dt=new tt,Yt=new F,xt=new Mt,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ut=!1;function Ft(){return te===null?fe:1}let B=i;function Ot(E,I){return t.getContext(E,I)}let ct,ht,ge,pt,Le,Be,w,v,H,le,se,de,me,Q,ee,ue,N,ne,j,xe,pe,_e,Ne;try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r187"),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",ye,!1),B===null){const I="webgl2";if(B=Ot(I,E),B===null)throw Ot(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(E){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),nt("WebGLRenderer: "+E.message),E}function We(){ct=new Oh(B),ct.init(),pe=new bu(B,ct),ht=new Ah(B,ct,e,pe),ge=new yu(B,ct),ht.reversedDepthBuffer&&h&&ge.buffers.depth.setReversed(!0),k=B.createFramebuffer(),D=B.createFramebuffer(),O=B.createFramebuffer(),pt=new Gh(B),Le=new lu,Be=new Eu(B,ct,ge,Le,ht,pe,pt),w=new Fh(C),v=new Hl(B),_e=new bh(B,v),H=new Bh(B,v,pt,_e),le=new Hh(B,H,v,_e,pt),ne=new kh(B,ht,Be),ee=new Rh(Le),se=new ou(C,w,ct,ht,_e,ee),de=new Pu(C,Le),me=new hu,Q=new gu(ct),N=new Eh(C,w,ge,le,x,c),ue=new Su(C,le,ht),Ne=new Du(B,pt,ht,ge),j=new Th(B,ct,pt),xe=new zh(B,ct,pt),pt.programs=se.programs,C.capabilities=ht,C.extensions=ct,C.properties=Le,C.renderLists=me,C.shadowMap=ue,C.state=ge,C.info=pt}M!==1009&&(L=new Wh(M,t.width,t.height,o,s,r));const he=new wu(C,B);this.xr=he,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const E=ct.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ct.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(E){E!==void 0&&(fe=E,this.setSize(ce,be,!1))},this.getSize=function(E){return E.set(ce,be)},this.setSize=function(E,I,K=!0){if(he.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=E,be=I,t.width=Math.floor(E*fe),t.height=Math.floor(I*fe),K===!0&&(t.style.width=E+"px",t.style.height=I+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,E,I)},this.getDrawingBufferSize=function(E){return E.set(ce*fe,be*fe).floor()},this.setDrawingBufferSize=function(E,I,K){ce=E,be=I,fe=K,t.width=Math.floor(E*K),t.height=Math.floor(I*K),this.setViewport(0,0,E,I)},this.setEffects=function(E){if(M===1009){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let I=0;I<E.length;I++)if(E[I].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy($)},this.getViewport=function(E){return E.copy(De)},this.setViewport=function(E,I,K,V){E.isVector4?De.set(E.x,E.y,E.z,E.w):De.set(E,I,K,V),ge.viewport($.copy(De).multiplyScalar(Ft()).round())},this.getScissor=function(E){return E.copy(Ze)},this.setScissor=function(E,I,K,V){E.isVector4?Ze.set(E.x,E.y,E.z,E.w):Ze.set(E,I,K,V),ge.scissor(ae.copy(Ze).multiplyScalar(Ft()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(E){ge.setScissorTest(st=E)},this.setOpaqueSort=function(E){Ue=E},this.setTransparentSort=function(E){je=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,I=!0,K=!0){let V=0;if(E){let X=!1;if(te!==null){const Se=te.texture.format;X=g.has(Se)}if(X){const Se=te.texture.type,Ae=p.has(Se),ve=N.getClearColor(),Te=N.getClearAlpha(),Pe=ve.r,Ge=ve.g,Ke=ve.b;Ae?(y[0]=Pe,y[1]=Ge,y[2]=Ke,y[3]=Te,B.clearBufferuiv(B.COLOR,0,y)):(A[0]=Pe,A[1]=Ge,A[2]=Ke,A[3]=Te,B.clearBufferiv(B.COLOR,0,A))}else V|=B.COLOR_BUFFER_BIT}I&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),N.dispose(),me.dispose(),Q.dispose(),Be.dispose(),Le.dispose(),w.dispose(),le.dispose(),H.dispose(),_e.dispose(),Ne.dispose(),se.dispose(),he.dispose(),he.removeEventListener("sessionstart",kr),he.removeEventListener("sessionend",Hr),Vn.stop()};function Fe(E){E.preventDefault(),jr("WebGLRenderer: Context Lost."),P=!0}function He(){jr("WebGLRenderer: Context Restored."),P=!1;const E=pt.autoReset,I=ue.enabled,K=ue.autoUpdate,V=ue.needsUpdate,X=ue.type;We(),pt.autoReset=E,ue.enabled=I,ue.autoUpdate=K,ue.needsUpdate=V,ue.type=X}function ye(E){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function lt(E){const I=E.target;I.removeEventListener("dispose",lt),Pt(I)}function Pt(E){Nn(E),Le.remove(E)}function Nn(E){const I=Le.get(E).programs;I!==void 0&&(I.forEach(function(K){se.releaseProgram(K)}),E.isShaderMaterial&&se.releaseShaderCache(E))}this.renderBufferDirect=function(E,I,K,V,X,Se){I===null&&(I=It);const Ae=X.isMesh&&X.matrixWorld.determinantAffine()<0,ve=Uo(E,I,K,V,X);ge.setMaterial(V,Ae);let Te=K.index,Pe=1;if(V.wireframe===!0){if(Te=H.getWireframeAttribute(K),Te===void 0)return;Pe=2}const Ge=K.drawRange,Ke=K.attributes.position;let we=Ge.start*Pe,$e=(Ge.start+Ge.count)*Pe;Se!==null&&(we=Math.max(we,Se.start*Pe),$e=Math.min($e,(Se.start+Se.count)*Pe)),Te!==null?(we=Math.max(we,0),$e=Math.min($e,Te.count)):Ke!=null&&(we=Math.max(we,0),$e=Math.min($e,Ke.count));const St=$e-we;if(St<0||St===1/0)return;_e.setup(X,V,ve,K,Te);let ft,ut=j;if(Te!==null&&(ft=v.get(Te),ut=xe,ut.setIndex(ft)),X.isMesh)V.wireframe===!0?(ge.setLineWidth(V.wireframeLinewidth*Ft()),ut.setMode(B.LINES)):ut.setMode(B.TRIANGLES);else if(X.isLine){let Bt=V.linewidth;Bt===void 0&&(Bt=1),ge.setLineWidth(Bt*Ft()),X.isLineSegments?ut.setMode(B.LINES):X.isLineLoop?ut.setMode(B.LINE_LOOP):ut.setMode(B.LINE_STRIP)}else X.isPoints?ut.setMode(B.POINTS):X.isSprite&&ut.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))ut.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Bt=X._multiDrawStarts,Ce=X._multiDrawCounts,Wt=X._multiDrawCount,rt=Te?v.get(Te).bytesPerElement:1,Wn=Le.get(V).currentProgram.getUniforms();for(let zt=0;zt<Wt;zt++)Wn.setValue(B,"_gl_DrawID",zt),ut.render(Bt[zt]/rt,Ce[zt])}else if(X.isInstancedMesh)ut.renderInstances(we,St,X.count);else if(K.isInstancedBufferGeometry){const Bt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ce=Math.min(K.instanceCount,Bt);ut.renderInstances(we,St,Ce)}else ut.render(we,St)};function Gr(E,I,K,V){U!==null&&E.isNodeMaterial&&U.setObject(V,E),mt===!0&&ee.setState(E,K,!1),E.transparent===!0&&E.side===2&&E.forceSinglePass===!1?(E.side=1,E.needsUpdate=!0,Ti(E,I,V),E.side=0,E.needsUpdate=!0,Ti(E,I,V),E.side=2):Ti(E,I,V)}this.compile=function(E,I,K=null){K===null&&(K=E),U!==null&&U.renderStart(E,I,K),T=Q.get(K),T.init(I),b.push(T),K.traverseVisible(function(X){X.isLight&&X.layers.test(I.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),E!==K&&E.traverseVisible(function(X){X.isLight&&X.layers.test(I.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),Ct=this.localClippingEnabled,mt=ee.init(this.clippingPlanes,Ct),mt===!0&&ee.setGlobalState(this.clippingPlanes,I),U!==null&&ue.render(T.state.shadowsArray,K,I);const V=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Se=X.material;if(Se)if(Array.isArray(Se))for(let Ae=0;Ae<Se.length;Ae++){const ve=Se[Ae];Gr(ve,K,I,X),V.add(ve)}else Gr(Se,K,I,X),V.add(Se)}),T=b.pop(),U!==null&&U.renderEnd(),V},this.compileAsync=function(E,I,K=null){const V=this.compile(E,I,K);return new Promise(X=>{function Se(){if(V.forEach(function(Ae){const Te=Le.get(Ae).currentProgram;(Te===void 0||Te.isReady())&&V.delete(Ae)}),V.size===0){X(E);return}setTimeout(Se,10)}ct.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Vs=null;function No(E){Vs&&Vs(E)}function kr(){Vn.stop()}function Hr(){Vn.start()}const Vn=new _o;Vn.setAnimationLoop(No),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(E){Vs=E,he.setAnimationLoop(E),E===null?Vn.stop():Vn.start()},he.addEventListener("sessionstart",kr),he.addEventListener("sessionend",Hr),this.render=function(E,I){if(I!==void 0&&I.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(E,I);const K=he.enabled===!0&&he.isPresenting===!0,V=L!==null&&(te===null||K)&&L.begin(C,te);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(I),I=he.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,I,te),T=Q.get(E,b.length),T.init(I),T.state.textureUnits=Be.getTextureUnits(),b.push(T),dt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?vt.setFromArrayCamera(I):Ve.setFromProjectionMatrix(dt,2e3,I.reversedDepth),Ct=this.localClippingEnabled,mt=ee.init(this.clippingPlanes,Ct),R=me.get(E,_.length),R.init(),_.push(R),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){const Ae=C.xr.getDepthSensingMesh();Ae!==null&&Ws(Ae,I,-1/0,C.sortObjects)}Ws(E,I,0,C.sortObjects),R.finish(),U!==null&&U.updateLights(T.state.lightsArray),C.sortObjects===!0&&R.sort(Ue,je),Ut=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Ut&&N.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),mt===!0&&ee.beginShadows();const X=T.state.shadowsArray;if(ue.render(X,E,I),mt===!0&&ee.endShadows(),(V&&L.hasRenderPass())===!1){const Ae=R.opaque,ve=R.transmissive;if(T.setupLights(),I.isArrayCamera){const Te=I.cameras;if(ve.length>0)for(let Pe=0,Ge=Te.length;Pe<Ge;Pe++){const Ke=Te[Pe];Wr(Ae,ve,E,Ke)}Ut&&N.render(E);for(let Pe=0,Ge=Te.length;Pe<Ge;Pe++){const Ke=Te[Pe];Vr(R,E,Ke,Ke.viewport)}}else ve.length>0&&Wr(Ae,ve,E,I),Ut&&N.render(E),Vr(R,E,I)}te!==null&&z===0&&(Be.updateMultisampleRenderTarget(te),Be.updateRenderTargetMipmap(te)),V&&L.end(C),E.isScene===!0&&E.onAfterRender(C,E,I),_e.resetDefaultState(),G=-1,W=null,b.pop(),b.length>0?(T=b[b.length-1],Be.setTextureUnits(T.state.textureUnits),mt===!0&&ee.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,U!==null&&U.renderEnd()};function Ws(E,I,K,V){if(E.visible===!1)return;if(E.layers.test(I.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(I);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){const Ae=I.isArrayCamera?vt:Ve;if(!E.frustumCulled||E.intersectsFrustum(Ae)){V&&xt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(dt);const ve=le.update(E),Te=E.material;Te.visible&&R.push(E,ve,Te,K,xt.z,null,I)}}else if(E.isMesh||E.isLine||E.isPoints){const Ae=I.isArrayCamera?vt:Ve;if(!E.frustumCulled||E.intersectsFrustum(Ae)){const ve=le.update(E),Te=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),xt.copy(E.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),xt.copy(ve.boundingSphere.center)),xt.applyMatrix4(E.matrixWorld).applyMatrix4(dt)),Array.isArray(Te)){const Pe=ve.groups;for(let Ge=0,Ke=Pe.length;Ge<Ke;Ge++){const we=Pe[Ge],$e=Te[we.materialIndex];$e&&$e.visible&&R.push(E,ve,$e,K,xt.z,we,I)}}else Te.visible&&R.push(E,ve,Te,K,xt.z,null,I)}}}const Se=E.children;for(let Ae=0,ve=Se.length;Ae<ve;Ae++)Ws(Se[Ae],I,K,V)}function Vr(E,I,K,V){const{opaque:X,transmissive:Se,transparent:Ae}=E;T.setupLightsView(K),mt===!0&&ee.setGlobalState(C.clippingPlanes,K),V&&ge.viewport($.copy(V)),X.length>0&&Zi(X,I,K),Se.length>0&&Zi(Se,I,K),Ae.length>0&&Zi(Ae,I,K),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Wr(E,I,K,V){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){const we=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new Vt(1,1,{generateMipmaps:!0,type:we?1016:1009,minFilter:1008,samples:Math.max(4,ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}const Se=T.state.transmissionRenderTarget[V.id],Ae=V.viewport||$;Se.setSize(Ae.z*C.transmissionResolutionScale,Ae.w*C.transmissionResolutionScale);const ve=C.getRenderTarget(),Te=C.getActiveCubeFace(),Pe=C.getActiveMipmapLevel();C.setRenderTarget(Se),C.getClearColor(Z),oe=C.getClearAlpha(),oe<1&&C.setClearColor(16777215,.5),C.clear(),Ut&&N.render(K);const Ge=C.toneMapping;C.toneMapping=0;const Ke=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),mt===!0&&ee.setGlobalState(C.clippingPlanes,V),Zi(E,K,V),Be.updateMultisampleRenderTarget(Se),Be.updateRenderTargetMipmap(Se),ct.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let $e=0,St=I.length;$e<St;$e++){const ft=I[$e],{object:ut,geometry:Bt,material:Ce,group:Wt}=ft;if(Ce.side===2&&ut.layers.test(V.layers)){const rt=Ce.side;Ce.side=1,Ce.needsUpdate=!0,Xr(ut,K,V,Bt,Ce,Wt),Ce.side=rt,Ce.needsUpdate=!0,we=!0}}we===!0&&(Be.updateMultisampleRenderTarget(Se),Be.updateRenderTargetMipmap(Se))}C.setRenderTarget(ve,Te,Pe),C.setClearColor(Z,oe),Ke!==void 0&&(V.viewport=Ke),C.toneMapping=Ge}function Zi(E,I,K){const V=I.isScene===!0?I.overrideMaterial:null;for(let X=0,Se=E.length;X<Se;X++){const Ae=E[X],{object:ve,geometry:Te,group:Pe}=Ae;let Ge=Ae.material;Ge.allowOverride===!0&&V!==null&&(Ge=V),ve.layers.test(K.layers)&&Xr(ve,I,K,Te,Ge,Pe)}}function Xr(E,I,K,V,X,Se){U!==null&&X.isNodeMaterial&&U.setObject(E,X),E.onBeforeRender(C,I,K,V,X,Se),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(C,I,K,V,E,Se),X.transparent===!0&&X.side===2&&X.forceSinglePass===!1?(X.side=1,X.needsUpdate=!0,C.renderBufferDirect(K,I,V,X,E,Se),X.side=0,X.needsUpdate=!0,C.renderBufferDirect(K,I,V,X,E,Se),X.side=2):C.renderBufferDirect(K,I,V,X,E,Se),E.onAfterRender(C,I,K,V,X,Se)}function qr(E){let I=0;for(const K of E)K.texture!==null&&I++;return I}function Ti(E,I,K){I.isScene!==!0&&(I=It);const V=Le.get(E),X=T.state.lights,Se=T.state.shadowsArray,Ae=X.state.version,ve=se.getParameters(E,X.state,Se,I,K,T.state.lightProbeGridArray),Te=se.getProgramCacheKey(ve);let Pe=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?I.environment:null,V.fog=I.fog;const Ge=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=w.get(E.envMap||V.environment,Ge),V.envMapRotation=V.environment!==null&&E.envMap===null?I.environmentRotation:E.envMapRotation,Pe===void 0&&(E.addEventListener("dispose",lt),Pe=new Map,V.programs=Pe,V.programVariants=new Map);let Ke=Pe.get(Te);if(Ke!==void 0){if(V.currentProgram===Ke&&V.lightsStateVersion===Ae)return Zr(E,ve),Ke}else ve.uniforms=se.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,K,ve),E.onBeforeCompile(ve,C),Ke=se.acquireProgram(ve,Te),Pe.set(Te,Ke),V.uniforms=ve.uniforms;const we=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(we.clippingPlanes=ee.uniform),Zr(E,ve),V.needsLights=Oo(E),V.lightsStateVersion=Ae,V.needsLights&&(we.ambientLightColor.value=X.state.ambient,we.lightProbe.value=X.state.probe,we.sunLights.value=X.state.sun,we.sunLightShadows.value=X.state.sunShadow,we.directionalLights.value=X.state.directional,we.directionalLightShadows.value=X.state.directionalShadow,we.spotLights.value=X.state.spot,we.spotLightShadows.value=X.state.spotShadow,we.rectAreaLights.value=X.state.rectArea,we.ltc_1.value=X.state.rectAreaLTC1,we.ltc_2.value=X.state.rectAreaLTC2,we.pointLights.value=X.state.point,we.pointLightShadows.value=X.state.pointShadow,we.hemisphereLights.value=X.state.hemi,we.sunShadowMatrix.value=X.state.sunShadowMatrix,we.sunShadowCascade.value=X.state.sunShadowCascade,we.directionalShadowMatrix.value=X.state.directionalShadowMatrix,we.spotLightMatrix.value=X.state.spotLightMatrix,we.spotLightMap.value=X.state.spotLightMap,we.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=qr(T.state.lightProbeGridArray),V.currentProgram=Ke,V.uniformsList=null,Ke}function Io(E,I,K,V,X){const Se=Le.get(E),Ae=Se.currentProgram.id+","+V+","+X;let ve=Se.programVariants.get(Ae);return ve===void 0?(ve=Ti(E,I,K),Se.programVariants.set(Ae,ve)):(Se.currentProgram=ve,Se.uniformsList=null,Se.outputColorSpace=V,Se.toneMapping=X),ve}function Yr(E){if(E.uniformsList===null){const I=E.currentProgram.getUniforms();E.uniformsList=ws.seqWithValue(I.seq,E.uniforms)}return E.uniformsList}function Zr(E,I){const K=Le.get(E);K.outputColorSpace=I.outputColorSpace,K.batching=I.batching,K.batchingColor=I.batchingColor,K.instancing=I.instancing,K.instancingColor=I.instancingColor,K.instancingMorph=I.instancingMorph,K.skinning=I.skinning,K.morphTargets=I.morphTargets,K.morphNormals=I.morphNormals,K.morphColors=I.morphColors,K.morphTargetsCount=I.morphTargetsCount,K.numClippingPlanes=I.numClippingPlanes,K.numIntersection=I.numClipIntersection,K.vertexAlphas=I.vertexAlphas,K.vertexTangents=I.vertexTangents,K.toneMapping=I.toneMapping}function Uo(E,I,K,V,X){I.isScene!==!0&&(I=It),Be.resetTextureUnits();const Se=I.fog,Ae=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?I.environment:null,ve=te===null?C.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Je.workingColorSpace,Te=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Pe=w.get(V.envMap||Ae,Te),Ge=V.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ke=!!K.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),we=!!K.morphAttributes.position,$e=!!K.morphAttributes.normal,St=!!K.morphAttributes.color;let ft=0;V.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(ft=C.toneMapping);const ut=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Bt=ut!==void 0?ut.length:0,Ce=Le.get(V),Wt=T.state.lights;if(mt===!0&&(Ct===!0||E!==W)){const gt=E===W&&V.id===G;ee.setState(V,E,gt)}let rt=!1,Wn=!1;V.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==Wt.state.version||X.isBatchedMesh&&Ce.batching===!1||!X.isBatchedMesh&&Ce.batching===!0||X.isBatchedMesh&&Ce.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ce.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ce.instancing===!1||!X.isInstancedMesh&&Ce.instancing===!0||X.isSkinnedMesh&&Ce.skinning===!1||!X.isSkinnedMesh&&Ce.skinning===!0||X.isInstancedMesh&&Ce.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ce.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ce.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ce.instancingMorph===!1&&X.morphTexture!==null||Ce.envMap!==Pe||V.fog===!0&&Ce.fog!==Se||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ee.numPlanes||Ce.numIntersection!==ee.numIntersection)||Ce.vertexAlphas!==Ge||Ce.vertexTangents!==Ke||Ce.morphTargets!==we||Ce.morphNormals!==$e||Ce.morphColors!==St||Ce.morphTargetsCount!==Bt||Ce.numLightProbeGrids!==qr(T.state.lightProbeGridArray)?rt=!0:(Ce.outputColorSpace!==ve||Ce.toneMapping!==ft)&&(Wn=!0):(rt=!0,Ce.__version=V.version);let zt=Ce.currentProgram;(rt===!0||Wn===!0)&&(zt=Wn===!0?Io(V,I,X,ve,ft):Ti(V,I,X),U&&V.isNodeMaterial&&U.onUpdateProgram(V,zt,Ce));let Ki=!1,In=!1,Xn=!1;const et=zt.getUniforms(),Nt=Ce.uniforms;if(ge.useProgram(zt.program)&&(Ki=!0,In=!0,Xn=!0),V.id!==G&&(G=V.id,In=!0),Ki||W!==E){ge.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),et.setValue(B,"projectionMatrix",E.projectionMatrix),et.setValue(B,"viewMatrix",E.matrixWorldInverse);const Dt=et.map.cameraPosition;Dt!==void 0&&Dt.setValue(B,Yt.setFromMatrixPosition(E.matrixWorld)),ht.logarithmicDepthBuffer&&et.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&et.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),W!==E&&(W=E,In=!0,Xn=!0)}if(Ce.needsLights&&(Wt.state.sunShadowMap.length>0&&et.setValue(B,"sunShadowMap",Wt.state.sunShadowMap,Be),Wt.state.directionalShadowMap.length>0&&et.setValue(B,"directionalShadowMap",Wt.state.directionalShadowMap,Be),Wt.state.spotShadowMap.length>0&&et.setValue(B,"spotShadowMap",Wt.state.spotShadowMap,Be),Wt.state.pointShadowMap.length>0&&et.setValue(B,"pointShadowMap",Wt.state.pointShadowMap,Be)),X.isSkinnedMesh){et.setOptional(B,X,"bindMatrix"),et.setOptional(B,X,"bindMatrixInverse");const gt=X.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),et.setValue(B,"boneTexture",gt.boneTexture,Be))}X.isBatchedMesh&&(et.setOptional(B,X,"batchingTexture"),et.setValue(B,"batchingTexture",X._matricesTexture,Be),et.setOptional(B,X,"batchingIdTexture"),et.setValue(B,"batchingIdTexture",X._indirectTexture,Be),et.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&et.setValue(B,"batchingColorTexture",X._colorsTexture,Be));const hn=K.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&ne.update(X,K,zt),(In||Ce.receiveShadow!==X.receiveShadow)&&(Ce.receiveShadow=X.receiveShadow,et.setValue(B,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&I.environment!==null&&(Nt.envMapIntensity.value=I.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=Nu()),In){if(et.setValue(B,"toneMappingExposure",C.toneMappingExposure),Ce.needsLights&&Fo(Nt,Xn),Se&&V.fog===!0&&de.refreshFogUniforms(Nt,Se),de.refreshMaterialUniforms(Nt,V,fe,be,T.state.transmissionRenderTarget[E.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){const gt=S;let Dt=0;for(const En of T.state.lightProbeGridArray)En.texture!==null&&(gt.textures[Dt]=En.texture,gt.min[Dt]=En.boundingBox.min,gt.max[Dt]=En.boundingBox.max,gt.resolution[Dt]=En.resolution,Dt++);for(const En in gt)gt[En].length=Dt;Nt.probesSH.value=gt.textures,Nt.probesMin.value=gt.min,Nt.probesMax.value=gt.max,Nt.probesResolution.value=gt.resolution}ws.upload(B,Yr(Ce),Nt,Be)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ws.upload(B,Yr(Ce),Nt,Be),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&et.setValue(B,"center",X.center),et.setValue(B,"modelViewMatrix",X.modelViewMatrix),et.setValue(B,"normalMatrix",X.normalMatrix),et.setValue(B,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){const gt=V.uniformsGroups;for(let Dt=0,En=gt.length;Dt<En;Dt++){const $r=gt[Dt];Ne.update($r,zt),Ne.bind($r,zt)}}return zt}function Fo(E,I){E.ambientLightColor.needsUpdate=I,E.lightProbe.needsUpdate=I,E.sunLights.needsUpdate=I,E.sunLightShadows.needsUpdate=I,E.directionalLights.needsUpdate=I,E.directionalLightShadows.needsUpdate=I,E.pointLights.needsUpdate=I,E.pointLightShadows.needsUpdate=I,E.spotLights.needsUpdate=I,E.spotLightShadows.needsUpdate=I,E.rectAreaLights.needsUpdate=I,E.hemisphereLights.needsUpdate=I}function Oo(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(E,I,K){const V=Le.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Le.get(E.texture).__webglTexture=I,Le.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:K,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,I){const K=Le.get(E);K.__webglFramebuffer=I,K.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(E,I=0,K=0){te=E,q=I,z=K;let V=null,X=!1,Se=!1;if(E){const ve=Le.get(E);if(ve.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(B.FRAMEBUFFER,ve.__webglFramebuffer),$.copy(E.viewport),ae.copy(E.scissor),Me=E.scissorTest,ge.viewport($),ge.scissor(ae),ge.setScissorTest(Me),G=-1;return}else if(ve.__webglFramebuffer===void 0)Be.setupRenderTarget(E);else if(ve.__hasExternalTextures)Be.rebindTextures(E,Le.get(E.texture).__webglTexture,Le.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ge=E.depthTexture;if(ve.__boundDepthTexture!==Ge){if(Ge!==null&&Le.has(Ge)&&(E.width!==Ge.image.width||E.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(E)}}const Te=E.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(Se=!0);const Pe=Le.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Pe[I])?V=Pe[I][K]:V=Pe[I],X=!0):E.samples>0&&Be.useMultisampledRTT(E)===!1?V=Le.get(E).__webglMultisampledFramebuffer:Array.isArray(Pe)?V=Pe[K]:V=Pe,$.copy(E.viewport),ae.copy(E.scissor),Me=E.scissorTest}else $.copy(De).multiplyScalar(fe).floor(),ae.copy(Ze).multiplyScalar(fe).floor(),Me=st;if(K!==0&&(V=k),ge.bindFramebuffer(B.FRAMEBUFFER,V)&&ge.drawBuffers(E,V),ge.viewport($),ge.scissor(ae),ge.setScissorTest(Me),X){const ve=Le.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+I,ve.__webglTexture,K)}else if(Se){const ve=I;for(let Te=0;Te<E.textures.length;Te++){const Pe=Le.get(E.textures[Te]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Te,Pe.__webglTexture,K,ve)}}else if(E!==null&&K!==0){const ve=Le.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ve.__webglTexture,K)}G=-1};function Kr(E){const I=Le.get(E);return(I.__readFormat!==E.format||I.__readType!==E.type)&&(I.__readFormat=E.format,I.__readType=E.type,I.__formatReadable=ht.textureFormatReadable(E.format),I.__typeReadable=ht.textureTypeReadable(E.type)),I}this.readRenderTargetPixels=function(E,I,K,V,X,Se,Ae,ve=0){if(!(E&&E.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ae!==void 0&&(Te=Te[Ae],Array.isArray(Te)&&(Te=Te[0])),Te){ge.bindFramebuffer(B.FRAMEBUFFER,Te);try{const Pe=E.textures[ve],Ge=Pe.format,Ke=Pe.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ve);const we=Kr(Pe);if(we.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=E.width-V&&K>=0&&K<=E.height-X&&B.readPixels(I,K,V,X,pe.convert(Ge),pe.convert(Ke),Se)}finally{const Pe=te!==null?Le.get(te).__webglFramebuffer:null;ge.bindFramebuffer(B.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(E,I,K,V,X,Se,Ae,ve=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ae!==void 0&&(Te=Te[Ae],Array.isArray(Te)&&(Te=Te[0])),Te)if(I>=0&&I<=E.width-V&&K>=0&&K<=E.height-X){ge.bindFramebuffer(B.FRAMEBUFFER,Te);const Pe=E.textures[ve],Ge=Pe.format,Ke=Pe.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ve);const we=Kr(Pe);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $e=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,$e),B.bufferData(B.PIXEL_PACK_BUFFER,Se.byteLength,B.STREAM_READ),B.readPixels(I,K,V,X,pe.convert(Ge),pe.convert(Ke),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const St=te!==null?Le.get(te).__webglFramebuffer:null;ge.bindFramebuffer(B.FRAMEBUFFER,St);const ft=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Go(B,ft,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,$e),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Se),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer($e),B.deleteSync(ft),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,I=null,K=0){const V=Math.pow(2,-K),X=Math.floor(E.image.width*V),Se=Math.floor(E.image.height*V),Ae=I!==null?I.x:0,ve=I!==null?I.y:0;Be.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,Ae,ve,X,Se),ge.unbindTexture()},this.copyTextureToTexture=function(E,I,K=null,V=null,X=0,Se=0){let Ae,ve,Te,Pe,Ge,Ke,we,$e,St;const ft=E.isCompressedTexture?E.mipmaps[Se]:E.image;if(K!==null)Ae=K.max.x-K.min.x,ve=K.max.y-K.min.y,Te=K.isBox3?K.max.z-K.min.z:1,Pe=K.min.x,Ge=K.min.y,Ke=K.isBox3?K.min.z:0;else{const et=Math.pow(2,-X);Ae=Math.floor(ft.width*et),ve=Math.floor(ft.height*et),E.isDataArrayTexture?Te=ft.depth:E.isData3DTexture?Te=Math.floor(ft.depth*et):Te=1,Pe=0,Ge=0,Ke=0}V!==null?(we=V.x,$e=V.y,St=V.z):(we=0,$e=0,St=0);const ut=pe.convert(I.format),Bt=pe.convert(I.type);let Ce;I.isData3DTexture?(Be.setTexture3D(I,0),Ce=B.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Be.setTexture2DArray(I,0),Ce=B.TEXTURE_2D_ARRAY):(Be.setTexture2D(I,0),Ce=B.TEXTURE_2D),ge.activeTexture(B.TEXTURE0),ge.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,I.flipY),ge.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ge.pixelStorei(B.UNPACK_ALIGNMENT,I.unpackAlignment);const Wt=ge.getParameter(B.UNPACK_ROW_LENGTH),rt=ge.getParameter(B.UNPACK_IMAGE_HEIGHT),Wn=ge.getParameter(B.UNPACK_SKIP_PIXELS),zt=ge.getParameter(B.UNPACK_SKIP_ROWS),Ki=ge.getParameter(B.UNPACK_SKIP_IMAGES);ge.pixelStorei(B.UNPACK_ROW_LENGTH,ft.width),ge.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ft.height),ge.pixelStorei(B.UNPACK_SKIP_PIXELS,Pe),ge.pixelStorei(B.UNPACK_SKIP_ROWS,Ge),ge.pixelStorei(B.UNPACK_SKIP_IMAGES,Ke);const In=E.isDataArrayTexture||E.isData3DTexture,Xn=I.isDataArrayTexture||I.isData3DTexture;if(E.isDepthTexture){const et=Le.get(E),Nt=Le.get(I),hn=Le.get(et.__renderTarget),gt=Le.get(Nt.__renderTarget);ge.bindFramebuffer(B.READ_FRAMEBUFFER,hn.__webglFramebuffer),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Dt=0;Dt<Te;Dt++)In&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Le.get(E).__webglTexture,X,Ke+Dt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Le.get(I).__webglTexture,Se,St+Dt)),B.blitFramebuffer(Pe,Ge,Pe+Ae,Ge+ve,we,$e,we+Ae,$e+ve,B.DEPTH_BUFFER_BIT,B.NEAREST);ge.bindFramebuffer(B.READ_FRAMEBUFFER,null),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||Le.has(E)){const et=Le.get(E),Nt=Le.get(I);ge.bindFramebuffer(B.READ_FRAMEBUFFER,D),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let hn=0;hn<Te;hn++)In?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,et.__webglTexture,X,Ke+hn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,et.__webglTexture,X),Xn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nt.__webglTexture,Se,St+hn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Nt.__webglTexture,Se),X!==0?B.blitFramebuffer(Pe,Ge,Pe+Ae,Ge+ve,we,$e,we+Ae,$e+ve,B.COLOR_BUFFER_BIT,B.NEAREST):Xn?B.copyTexSubImage3D(Ce,Se,we,$e,St+hn,Pe,Ge,Ae,ve):B.copyTexSubImage2D(Ce,Se,we,$e,Pe,Ge,Ae,ve);ge.bindFramebuffer(B.READ_FRAMEBUFFER,null),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Xn?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Ce,Se,we,$e,St,Ae,ve,Te,ut,Bt,ft.data):I.isCompressedArrayTexture?B.compressedTexSubImage3D(Ce,Se,we,$e,St,Ae,ve,Te,ut,ft.data):B.texSubImage3D(Ce,Se,we,$e,St,Ae,ve,Te,ut,Bt,ft):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Se,we,$e,Ae,ve,ut,Bt,ft.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Se,we,$e,ft.width,ft.height,ut,ft.data):B.texSubImage2D(B.TEXTURE_2D,Se,we,$e,Ae,ve,ut,Bt,ft);ge.pixelStorei(B.UNPACK_ROW_LENGTH,Wt),ge.pixelStorei(B.UNPACK_IMAGE_HEIGHT,rt),ge.pixelStorei(B.UNPACK_SKIP_PIXELS,Wn),ge.pixelStorei(B.UNPACK_SKIP_ROWS,zt),ge.pixelStorei(B.UNPACK_SKIP_IMAGES,Ki),Se===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&B.generateMipmap(Ce),ge.unbindTexture()},this.initRenderTarget=function(E){Le.get(E).__webglFramebuffer===void 0&&Be.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Be.setTextureCube(E,0):E.isData3DTexture?Be.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Be.setTexture2DArray(E,0):Be.setTexture2D(E,0),ge.unbindTexture()},this.resetState=function(){q=0,z=0,te=null,ge.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}class Iu extends Us{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Et;e.deleteAttribute("uv");const t=new Zt({side:1}),i=new Zt,s=new Ur(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new it(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Mr(e,i,6),o=new bt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const c=new it(e,ui(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new it(e,ui(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const d=new it(e,ui(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const f=new it(e,ui(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const h=new it(e,ui(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);const u=new it(e,ui(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function ui(n){return new Pl({color:0,emissive:16777215,emissiveIntensity:n})}const Cs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class bi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Uu=new Fr(-1,1,1,-1,0,1);class Fu extends cn{constructor(){super(),this.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Tt([0,2,0,0,2,0],2))}}const Ou=new Fu;class Br{constructor(e){this._mesh=new it(Ou,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Uu)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Bu extends bi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof $t?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=kn.clone(e.uniforms),this.material=new $t({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Br(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Za extends bi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class zu extends bi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Gu{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new qe);this._width=i.width,this._height=i.height,t=new Vt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:1016}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Bu(Cs),this.copyPass.material.blending=0,this.timer=new Bl}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Za!==void 0&&(a instanceof Za?i=!0:a instanceof zu&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new qe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const xs={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new qe},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new tt},cameraProjectionMatrixInverse:{value:new tt},cameraWorldMatrix:{value:new tt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new F(-1,-1,-1)},sceneBoxMax:{value:new F(1,1,1)}},vertexShader:`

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
		}`},vs={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},pr={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function ku(n=5){const e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=Hu(e),i=t.length,s=new Uint8Array(i*4);for(let a=0;a<i;++a){const o=t[a],c=2*Math.PI*o/i,l=new F(Math.cos(c),Math.sin(c),0).normalize();s[a*4]=(l.x*.5+.5)*255,s[a*4+1]=(l.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}const r=new zs(s,e,e);return r.wrapS=1e3,r.wrapT=1e3,r.needsUpdate=!0,r}function Hu(n){const e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=e*e,i=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let a=1;a<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),i[s*e+r]!==0){r-=2,s++;continue}else i[s*e+r]=a++;r++,s--}return i}const Ms={defines:{SAMPLES:16,SAMPLE_VECTORS:Co(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new qe},cameraProjectionMatrixInverse:{value:new tt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Co(n,e,t){const i=Vu(n,e,t);let s="vec3[SAMPLES](";for(let r=0;r<n;r++){const a=i[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<n-1?",":")"}`}return s}function Vu(n,e,t){const i=[];for(let s=0;s<n;s++){const r=2*Math.PI*e*s/n,a=Math.pow(s/(n-1),t);i.push(new F(Math.cos(r),Math.sin(r),a))}return i}class Wu{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,s,r;const a=.5*(Math.sqrt(3)-1),o=(e+t)*a,c=Math.floor(e+o),l=Math.floor(t+o),d=(3-Math.sqrt(3))/6,f=(c+l)*d,h=c-f,u=l-f,x=e-h,M=t-u;let g,p;x>M?(g=1,p=0):(g=0,p=1);const y=x-g+d,A=M-p+d,S=x-1+2*d,R=M-1+2*d,T=c&255,_=l&255,b=this.perm[T+this.perm[_]]%12,L=this.perm[T+g+this.perm[_+p]]%12,C=this.perm[T+1+this.perm[_+1]]%12;let P=.5-x*x-M*M;P<0?i=0:(P*=P,i=P*P*this._dot(this.grad3[b],x,M));let U=.5-y*y-A*A;U<0?s=0:(U*=U,s=U*U*this._dot(this.grad3[L],y,A));let k=.5-S*S-R*R;return k<0?r=0:(k*=k,r=k*k*this._dot(this.grad3[C],S,R)),70*(i+s+r)}noise3d(e,t,i){let s,r,a,o;const l=(e+t+i)*.3333333333333333,d=Math.floor(e+l),f=Math.floor(t+l),h=Math.floor(i+l),u=1/6,x=(d+f+h)*u,M=d-x,g=f-x,p=h-x,y=e-M,A=t-g,S=i-p;let R,T,_,b,L,C;y>=A?A>=S?(R=1,T=0,_=0,b=1,L=1,C=0):y>=S?(R=1,T=0,_=0,b=1,L=0,C=1):(R=0,T=0,_=1,b=1,L=0,C=1):A<S?(R=0,T=0,_=1,b=0,L=1,C=1):y<S?(R=0,T=1,_=0,b=0,L=1,C=1):(R=0,T=1,_=0,b=1,L=1,C=0);const P=y-R+u,U=A-T+u,k=S-_+u,D=y-b+2*u,O=A-L+2*u,q=S-C+2*u,z=y-1+3*u,te=A-1+3*u,G=S-1+3*u,W=d&255,$=f&255,ae=h&255,Me=this.perm[W+this.perm[$+this.perm[ae]]]%12,Z=this.perm[W+R+this.perm[$+T+this.perm[ae+_]]]%12,oe=this.perm[W+b+this.perm[$+L+this.perm[ae+C]]]%12,ce=this.perm[W+1+this.perm[$+1+this.perm[ae+1]]]%12;let be=.6-y*y-A*A-S*S;be<0?s=0:(be*=be,s=be*be*this._dot3(this.grad3[Me],y,A,S));let fe=.6-P*P-U*U-k*k;fe<0?r=0:(fe*=fe,r=fe*fe*this._dot3(this.grad3[Z],P,U,k));let Ue=.6-D*D-O*O-q*q;Ue<0?a=0:(Ue*=Ue,a=Ue*Ue*this._dot3(this.grad3[oe],D,O,q));let je=.6-z*z-te*te-G*G;return je<0?o=0:(je*=je,o=je*je*this._dot3(this.grad3[ce],z,te,G)),32*(s+r+a+o)}noise4d(e,t,i,s){const r=this.grad4,a=this.simplex,o=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20;let d,f,h,u,x;const M=(e+t+i+s)*c,g=Math.floor(e+M),p=Math.floor(t+M),y=Math.floor(i+M),A=Math.floor(s+M),S=(g+p+y+A)*l,R=g-S,T=p-S,_=y-S,b=A-S,L=e-R,C=t-T,P=i-_,U=s-b,k=L>C?32:0,D=L>P?16:0,O=C>P?8:0,q=L>U?4:0,z=C>U?2:0,te=P>U?1:0,G=k+D+O+q+z+te,W=a[G][0]>=3?1:0,$=a[G][1]>=3?1:0,ae=a[G][2]>=3?1:0,Me=a[G][3]>=3?1:0,Z=a[G][0]>=2?1:0,oe=a[G][1]>=2?1:0,ce=a[G][2]>=2?1:0,be=a[G][3]>=2?1:0,fe=a[G][0]>=1?1:0,Ue=a[G][1]>=1?1:0,je=a[G][2]>=1?1:0,De=a[G][3]>=1?1:0,Ze=L-W+l,st=C-$+l,Ve=P-ae+l,vt=U-Me+l,mt=L-Z+2*l,Ct=C-oe+2*l,dt=P-ce+2*l,Yt=U-be+2*l,xt=L-fe+3*l,It=C-Ue+3*l,Ut=P-je+3*l,Ft=U-De+3*l,B=L-1+4*l,Ot=C-1+4*l,ct=P-1+4*l,ht=U-1+4*l,ge=g&255,pt=p&255,Le=y&255,Be=A&255,w=o[ge+o[pt+o[Le+o[Be]]]]%32,v=o[ge+W+o[pt+$+o[Le+ae+o[Be+Me]]]]%32,H=o[ge+Z+o[pt+oe+o[Le+ce+o[Be+be]]]]%32,le=o[ge+fe+o[pt+Ue+o[Le+je+o[Be+De]]]]%32,se=o[ge+1+o[pt+1+o[Le+1+o[Be+1]]]]%32;let de=.6-L*L-C*C-P*P-U*U;de<0?d=0:(de*=de,d=de*de*this._dot4(r[w],L,C,P,U));let me=.6-Ze*Ze-st*st-Ve*Ve-vt*vt;me<0?f=0:(me*=me,f=me*me*this._dot4(r[v],Ze,st,Ve,vt));let Q=.6-mt*mt-Ct*Ct-dt*dt-Yt*Yt;Q<0?h=0:(Q*=Q,h=Q*Q*this._dot4(r[H],mt,Ct,dt,Yt));let ee=.6-xt*xt-It*It-Ut*Ut-Ft*Ft;ee<0?u=0:(ee*=ee,u=ee*ee*this._dot4(r[le],xt,It,Ut,Ft));let ue=.6-B*B-Ot*Ot-ct*ct-ht*ht;return ue<0?x=0:(ue*=ue,x=ue*ue*this._dot4(r[se],B,Ot,ct,ht)),27*(d+f+h+u+x)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,s){return e[0]*t+e[1]*i+e[2]*s}_dot4(e,t,i,s,r){return e[0]*t+e[1]*i+e[2]*s+e[3]*r}}class vn extends bi{constructor(e,t,i=512,s=512,r,a,o){super(),this.width=i,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=ku(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Vt(this.width,this.height,{type:1016,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new $t({defines:Object.assign({},xs.defines),uniforms:kn.clone(xs.uniforms),vertexShader:xs.vertexShader,fragmentShader:xs.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Cl,this.normalMaterial.blending=0,this.pdMaterial=new $t({defines:Object.assign({},Ms.defines),uniforms:kn.clone(Ms.uniforms),vertexShader:Ms.vertexShader,fragmentShader:Ms.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new $t({defines:Object.assign({},vs.defines),uniforms:kn.clone(vs.uniforms),vertexShader:vs.vertexShader,fragmentShader:vs.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new $t({uniforms:kn.clone(Cs.uniforms),vertexShader:Cs.vertexShader,fragmentShader:Cs.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new $t({uniforms:kn.clone(pr.uniforms),vertexShader:pr.vertexShader,fragmentShader:pr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new Br(null),this._originalClearColor=new Oe,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){const s=new $n;s.format=1027,s.type=1020,this.normalRenderTarget=new Vt(this.width,this.height,{minFilter:1003,magFilter:1003,type:1016,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}const i=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Co(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case vn.OUTPUT.Off:break;case vn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case vn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case vn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case vn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case vn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case vn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,i,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,i,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,t.push(i))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new Wu,i=e*e*4,s=new Uint8Array(i);for(let a=0;a<e;a++)for(let o=0;o<e;o++){const c=a,l=o;s[(a*e+o)*4]=(t.noise(c,l)*.5+.5)*255,s[(a*e+o)*4+1]=(t.noise(c+e,l)*.5+.5)*255,s[(a*e+o)*4+2]=(t.noise(c,l+e)*.5+.5)*255,s[(a*e+o)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}const r=new zs(s,e,e,1023,1009);return r.wrapS=1e3,r.wrapT=1e3,r.needsUpdate=!0,r}}vn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const Ss={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Xu extends bi{constructor(){super(),this.isOutputPass=!0,this.uniforms=kn.clone(Ss.uniforms),this.material=new mo({name:Ss.name,uniforms:this.uniforms,vertexShader:Ss.vertexShader,fragmentShader:Ss.fragmentShader}),this._fsQuad=new Br(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Je.getTransfer(this._outputColorSpace)===ot&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class qu extends bi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Oe}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}function Yu(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new cn;c.morphTargetsRelative=o;let l=0;for(let d=0;d<n.length;++d){const f=n[d];let h=0,u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const x in f.attributes){if(!i.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(f.attributes[x]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const x in f.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[x].length!==n[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(f.morphAttributes[x]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=f.index.count;else if(f.attributes.position!==void 0)x=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,x,d),l+=x}}if(t){let d=0;const f=[];for(let h=0;h<n.length;++h){const u=n[h].index;for(let x=0;x<u.count;++x)f.push(u.getX(x)+d);d+=n[h].attributes.position.count}c.setIndex(f)}for(const d in r){const f=Ka(r[d]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,f)}for(const d in a){const f=a[d][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let h=0;h<f;++h){const u=[];for(let M=0;M<a[d].length;++M)u.push(a[d][M][h]);const x=Ka(u);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(x)}}}return c}function Ka(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){const d=n[l];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}const a=new e(r),o=new Sn(a,t,i);let c=0;for(let l=0;l<n.length;++l){const d=n[l];if(d.isInterleavedBufferAttribute){const f=c/t;for(let h=0,u=d.count;h<u;h++)for(let x=0;x<t;x++){const M=d.getComponent(h,x);o.setComponent(h+f,x,M)}}else a.set(d.array,c);c+=d.count*t}return s!==void 0&&(o.gpuType=s),o}const Ni=new F;function an(n,e,t,i,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Ni.copy(e),Ni[i]=0,Ni.normalize();const l=.5*a/(a+o),d=1-Ni.angleTo(n)/c;return Math.sign(Ni[t])===1?d*l:o/(a+o)+l+l*(1-d)}class zr extends Et{constructor(e=1,t=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new F,l=new F,d=new F(e,t,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,x=f.length/6,M=new F,g=.5/a;for(let p=0,y=0;p<f.length;p+=3,y+=2)switch(c.fromArray(f,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),f[p+0]=d.x*Math.sign(c.x)+l.x*r,f[p+1]=d.y*Math.sign(c.y)+l.y*r,f[p+2]=d.z*Math.sign(c.z)+l.z*r,h[p+0]=l.x,h[p+1]=l.y,h[p+2]=l.z,Math.floor(p/x)){case 0:M.set(1,0,0),u[y+0]=an(M,l,"z","y",r,i),u[y+1]=1-an(M,l,"y","z",r,t);break;case 1:M.set(-1,0,0),u[y+0]=1-an(M,l,"z","y",r,i),u[y+1]=1-an(M,l,"y","z",r,t);break;case 2:M.set(0,1,0),u[y+0]=1-an(M,l,"x","z",r,e),u[y+1]=an(M,l,"z","x",r,i);break;case 3:M.set(0,-1,0),u[y+0]=1-an(M,l,"x","z",r,e),u[y+1]=1-an(M,l,"z","x",r,i);break;case 4:M.set(0,0,1),u[y+0]=1-an(M,l,"x","y",r,e),u[y+1]=1-an(M,l,"y","x",r,t);break;case 5:M.set(0,0,-1),u[y+0]=an(M,l,"x","y",r,e),u[y+1]=1-an(M,l,"y","x",r,t);break}}static fromJSON(e){return new zr(e.width,e.height,e.depth,e.segments,e.radius)}}const gi={light:"#c9c4dc",body:"#a19bc0",mid:"#807a9f",dark:"#504a70",deep:"#2c2748",soft:"#e4e0ee",leaf:"#7c93a0",water:"#6f9fc4"};function sn(n,e,t,i,s){const r=n.index?n.toNonIndexed():n,a=new Oe(gi[e]),o=r.attributes.position.count,c=new Float32Array(o*3);for(let l=0;l<o;l+=1)a.toArray(c,l*3);return r.setAttribute("color",new Sn(c,3)),r.deleteAttribute("uv"),r.translate(t,i,s),r}const m=(n,e,t,i,s,r,a="body",o=.03)=>sn(new zr(n,e,t,2,Math.min(o,n/2.1,e/2.1,t/2.1)),a,i,s+e/2,r),Y=(n,e,t,i,s,r,a="body")=>sn(new Et(n,e,t),a,i,s+e/2,r),J=(n,e,t,i,s,r="body",a=n)=>sn(new nn(a,n,e,28),r,t,i+e/2,s),Ie=(n,e,t,i,s,r=1,a=1,o=1)=>sn(new Lr(n,24,16).scale(r,a,o),s,e,t,i),Jt=(n,e,t,i="dark")=>[-1,1].flatMap(s=>[-1,1].map(r=>m(.05,t,.05,s*(n/2-.06),0,r*(e/2-.06),i,.01))),at=(n,e,t,i,s,r)=>sn(new nn(n,n,e,28).rotateX(Math.PI/2),r,t,i,s),_t=(n,e,t,i,s,r="deep")=>sn(new nn(n,n,e,24).rotateZ(Math.PI/2),r,t,i,s),At=(n,e,t,i,s,r,a="y")=>{const o=new Nr(n,e,8,28);return a==="y"?o.rotateX(Math.PI/2):a==="x"&&o.rotateY(Math.PI/2),sn(o,r,t,i,s)},re=(n,e,t=.015,i="mid")=>{const s=new F(...n),r=new F(...e),a=r.clone().sub(s),o=new nn(t,t,a.length(),10).applyQuaternion(new Hn().setFromUnitVectors(new F(0,1,0),a.clone().normalize())),c=s.add(r).multiplyScalar(.5);return sn(o,i,c.x,c.y,c.z)},Re=(n,e,t,i=0,s=0)=>{const r=Math.PI/180;return n.translate(-t[0],-t[1],-t[2]).rotateX(-e*r).rotateZ(i*r).rotateY(s*r).translate(...t)},Ye=(n,e,t)=>Array.from({length:n},(i,s)=>t(-e/2+e/n*(s+.5),e/n,s)),ie=n=>[n(-1),n(1)],mr=(n,e,t,i=.68,s=.32)=>m(n-.02,.2,i,e,s,t,"light",.08),Hi=(n,e,t,i)=>[m(n,n*.58,.035,e,t,i,"deep",.012),Y(n-.04,n*.58-.04,.004,e,t+.02,i+.0185,"dark")],Zu=(n,e,t,i,s=6)=>Array.from({length:s},(r,a)=>{const o=a*Math.PI*2/s;return Ie(n*.62,e+Math.cos(o)*n*.5,t+a%3*n*.32,i+Math.sin(o)*n*.5,"leaf",1,1.05,1)}),Mi=(n,e,t,i,s=Math.max(1,Math.round(n/.55)))=>Ye(s,n,(r,a,o)=>[m(a-.025,e,.025,r,t,i,"body",.01),Y(.018,Math.min(.3,e*.3),.02,r+(o%2?-1:1)*(a/2-.07),t+e*.4,i+.02,"dark")]).flat(),Hs=(n,e,t,i,s,r=0)=>Array.from({length:e},(a,o)=>[m(n-.04,t/e-.025,.02,r,i+t/e*o+.012,s,"light",.01),Y(Math.min(.16,n*.3),.016,.02,r,i+t/e*(o+.62),s+.016,"dark")]).flat(),Po=n=>[...Array.from({length:5},(e,t)=>{const i=t*Math.PI*2/5;return re([0,.09,0],[Math.cos(i)*n,.05,Math.sin(i)*n],.02,"dark")}),J(.03,.34,0,.07,0,"mid")],gr=(n,e,t=0)=>[J(n*.78,e,0,t,0,"light",n),J(n*.9,.02,0,t+e-.015,0,"deep")],Ku={loveseat:({w:n=1.6})=>[m(n,.24,.88,0,.1,0,"mid",.06),m(n,.52,.22,0,.3,-.34,"body",.1),...ie(e=>m(.18,.44,.88,e*(n/2-.09),.14,0,"body",.08)),...Ye(2,n-.36,(e,t)=>[mr(t,e,.1),m(t-.05,.4,.18,e,.46,-.19,"light",.09)]).flat(),...Jt(n,.86,.1)],chaise:({w:n=2.6,d:e=1.6})=>{const t=-e/2,i=.95;return[m(n,.26,.92,0,.08,t+.46,"mid",.06),m(i,.26,e,-n/2+i/2,.08,0,"mid",.06),m(n,.5,.22,0,.3,t+.11,"body",.09),m(.2,.48,.92,n/2-.1,.1,t+.46,"body",.08),m(.2,.48,.92,-n/2+.1,.1,t+.46,"body",.08),m(i-.22,.2,e-.26,-n/2+.2+(i-.2)/2,.32,.12,"light",.08),...Ye(2,n-i-.2,(s,r)=>[mr(r,s+(i-.2)/2,t+.57)]).flat(),...Ye(3,n-.4,(s,r)=>m(r-.05,.4,.18,s,.46,t+.28,"light",.08))]},usofa:({w:n=3.2,d:e=2})=>{const t=-e/2;return[m(n,.26,.92,0,.08,t+.46,"mid",.06),m(n,.5,.22,0,.3,t+.11,"body",.09),...Ye(2,n-1.84,(i,s)=>[mr(s,i,t+.57),m(s-.05,.4,.18,i,.46,t+.28,"light",.08)]).flat(),...ie(i=>[m(.92,.26,e,i*(n/2-.46),.08,0,"mid",.06),m(.22,.5,e,i*(n/2-.11),.3,0,"body",.09),m(.68,.2,e-.24,i*(n/2-.56),.32,.1,"light",.08),m(.16,.34,.4,i*(n/2-.3),.5,.1,"soft",.07)]).flat()]},sofabed:({w:n=1.9})=>[m(n,.26,1.95,0,.06,0,"mid",.05),m(n,.5,.22,0,.26,-.87,"body",.1),...ie(e=>m(.14,.36,.9,e*(n/2-.07),.16,-.52,"body",.06)),m(n-.3,.14,1.68,0,.31,.12,"soft",.06),m(n-.28,.08,1,0,.4,.45,"light",.04),...Ye(2,n-.4,(e,t)=>m(t-.08,.15,.36,e,.44,-.52,"soft",.07))],chester:({w:n=2.1})=>[m(n,.3,.9,0,.08,0,"mid",.05),m(n-.1,.34,.2,0,.36,-.34,"body",.06),$a(.13,n-.04,0,.7,-.34),...ie(e=>[m(.18,.36,.84,e*(n/2-.12),.3,0,"body",.05),at(.13,.86,e*(n/2-.12),.7,0,"body")]).flat(),...Ye(3,n-.5,(e,t)=>m(t-.015,.16,.64,e,.36,.1,"light",.06)),...Ye(9,n-.5,(e,t,i)=>Ie(.016,e,.5+i%2*.1,-.235,"dark")),...Jt(n,.86,.08)],wing:()=>[m(.7,.2,.7,0,.22,.03,"mid",.06),Re(m(.72,.82,.16,0,.3,-.3,"body",.08),6,[0,.3,-.3]),...ie(n=>[m(.13,.36,.66,n*.35,.26,.02,"body",.06),m(.1,.46,.26,n*.35,.6,-.24,"body",.05)]).flat(),m(.56,.16,.6,0,.36,.08,"light",.06),...Jt(.7,.72,.24)],lounge:()=>[...Po(.32).map(n=>n.translate(0,0,-.35)),Re(m(.72,.1,.62,0,.36,-.3,"dark",.05),-8,[0,.36,-.3]),Re(m(.66,.12,.56,0,.42,-.28,"light",.06),-8,[0,.42,-.28]),Re(m(.72,.5,.1,0,.44,-.6,"dark",.05),24,[0,.44,-.6]),Re(m(.64,.46,.12,0,.46,-.54,"light",.06),24,[0,.46,-.54]),Re(m(.6,.24,.13,0,.94,-.56,"light",.06),24,[0,.46,-.54]),...ie(n=>m(.1,.06,.4,n*.37,.58,-.32,"mid",.03)),J(.24,.03,0,0,.5,"dark",.2),J(.03,.26,0,.02,.5,"mid"),m(.6,.14,.46,0,.28,.5,"light",.07)],recliner:()=>[m(.9,.28,.82,0,.06,-.25,"mid",.07),Re(m(.66,.78,.22,0,.36,-.56,"body",.1),22,[0,.36,-.56]),...ie(n=>m(.18,.5,.84,n*.38,.08,-.24,"body",.08)),m(.56,.2,.62,0,.32,-.18,"light",.08),Re(m(.56,.14,.56,0,.36,.42,"light",.06),8,[0,.36,.2]),re([0,.15,.1],[0,.4,.5],.02,"dark")],egg:()=>[J(.28,.03,0,0,0,"dark",.24),J(.035,.3,0,.02,0,"mid"),Ie(.44,0,.66,-.08,"body",1,1.05,.85),Ie(.36,0,.7,.07,"deep",.98,1.05,.75),m(.56,.16,.5,0,.36,.12,"light",.08),m(.4,.3,.14,0,.5,-.02+.12,"light",.07)],rocker:()=>[...ie(n=>[re([n*.25,.04,-.42],[n*.25,0,0],.02,"dark"),re([n*.25,0,0],[n*.25,.04,.42],.02,"dark"),re([n*.25,0,-.2],[n*.25,1.05,-.36],.02),re([n*.25,0,.2],[n*.25,.62,.22],.02),re([n*.27,.62,.28],[n*.27,.62,-.3],.025,"light")]).flat(),m(.52,.06,.48,0,.38,0,"light",.03),m(.46,.08,.42,0,.43,0,"soft",.04),...[-.15,-.05,.05,.15].map(n=>re([n,.44,-.24],[n,1,-.35],.012,"light")),m(.54,.08,.04,0,.98,-.355,"light",.02)],beanbag:()=>[Ie(.43,0,.24,.02,"body",1,.57,1),Re(Ie(.4,0,.4,-.15,"body",1,1.02,.6),18,[0,.3,-.15]),Ie(.31,0,.36,.09,"light",1,.42,.9),J(.03,.06,0,.78,-.27,"mid",.05)],bench:({w:n=1.2})=>[m(n,.1,.4,0,.38,0,"light",.04),m(n-.06,.05,.36,0,.34,0,"mid",.01),...Jt(n,.38,.35)],divan:()=>[m(.74,.22,1.75,0,.12,0,"mid",.06),m(.68,.14,1.66,0,.32,.02,"light",.06),Re(m(.7,.56,.16,0,.36,-.68,"body",.08),28,[0,.36,-.68]),$a(.09,.56,0,.56,-.56),...Jt(.74,1.74,.13)]};function $a(n,e,t,i,s){return _t(n,e,0,0,0,"body").translate(t,i,s)}const $u={roundcoffee:()=>[J(.42,.05,0,.36,0,"soft"),J(.28,.34,0,.02,0,"body",.3),J(.07,.1,.1,.41,.08,"mid",.1),m(.24,.03,.18,-.12,.41,-.05,"dark",.01)],sidetable:()=>[J(.23,.03,0,.5,0,"soft"),J(.02,.48,0,.02,0,"mid"),J(.16,.02,0,0,0,"dark"),J(.035,.09,.06,.53,.03,"mid")],console:({w:n=1.2})=>[m(n,.05,.34,0,.8,0,"soft",.02),...Jt(n,.34,.8,"body"),Y(n-.12,.03,.26,0,.2,0,"mid"),J(.06,.2,-n*.3,.85,0,"mid",.04),Ie(.1,-n*.3,1.13,0,"leaf"),m(.24,.05,.18,n*.2,.85,0,"dark",.01)],sideboard:({w:n=1.7})=>[...Jt(n,.42,.16),m(n,.62,.44,0,.15,0,"mid",.02),...Mi(n,.54,.19,.22),m(n+.02,.03,.46,0,.77,0,"soft",.01),J(.09,.06,n*.28,.8,0,"light",.15)],tvpanel:({w:n=2.4})=>[m(n,1.7,.06,0,.1,-.17,"mid",.01),...Ye(Math.round(n/.16),n,e=>Y(.07,1.68,.02,e,.11,-.13,"body")),m(n,.28,.4,0,.12,0,"light",.02),...Ye(3,n,(e,t)=>Y(t-.03,.23,.01,e,.145,.205,"body")),...Hi(Math.min(1.5,n*.62),0,.68,-.09),m(Math.min(.9,n*.4),.06,.08,0,.42,0,"deep",.02)],tvstand:({w:n=1.3})=>[...Hi(n,0,.5,0),J(.025,.8,0,.03,-.05,"dark"),J(.24,.025,0,0,-.03,"dark",.22)],tallshelf:({w:n=.9})=>[Y(n,1.9,.02,0,0,-.15,"mid"),...ie(t=>m(.04,1.9,.32,t*(n/2-.02),0,0,"light",.008)),...[.04,.4,.77,1.14,1.51,1.86].map(t=>Y(n-.08,.035,.31,0,t,0,"light")),...[.075,.435,.805,1.175,1.545].flatMap((t,i)=>Ye(Math.max(3,Math.round(n/.1)),n-.16,(s,r,a)=>(a+i)%5===4?null:Y(r*.78,.2+(a*7+i*3)%4*.025,.19,s,t,-.02,["dark","body","mid","soft"][(a*3+i)%4]))).filter(t=>!!t)],wallshelf:({w:n=1})=>[m(n,.04,.22,0,0,0,"soft",.01),...Ye(5,n*.42,(e,t,i)=>Y(t*.8,.17+i%3*.025,.14,e-n*.2,.04,0,["dark","body","mid"][i%3])),J(.045,.1,n*.22,.04,0,"light",.06),Ie(.075,n*.22,.19,0,"leaf"),m(.12,.15,.02,n*.38,.04,0,"mid",.005)],cabinet:({w:n=1})=>[m(n,1.8,.03,0,.06,-.18,"mid",.01),...ie(e=>m(.04,1.8,.38,e*(n/2-.02),.06,0,"body",.01)),m(n,.05,.4,0,1.84,0,"body",.01),m(n-.06,.55,.36,0,.06,0,"body",.01),...Mi(n-.04,.5,.08,.19,2),...[.62,1.02,1.42].flatMap((e,t)=>[Y(n-.08,.025,.34,0,e,0,"light"),...Ye(4,n-.2,(i,s,r)=>J(.035+(r+t)%2*.015,.12+(r*2+t)%3*.04,i,e+.025,0,r%2?"soft":"light",.05))]),...ie(e=>[Y(.03,1.2,.02,e*(n/2-.03),.62,.19,"light"),Y(.03,1.2,.02,e*.02,.62,.19,"light")]).flat(),...Jt(n,.38,.06)],barcart:()=>[...[.28,.76].map(n=>m(.72,.03,.42,0,n,0,"soft",.01)),...ie(n=>ie(e=>re([n*.34,.06,e*.19],[n*.34,.9,e*.19],.012,"mid"))).flat(),...ie(n=>re([n*.34,.9,-.19],[n*.34,.9,.19],.012,"mid")),...ie(n=>ie(e=>_t(.04,.025,n*.34,.04,e*.19))).flat(),...[-.24,-.14,-.04].map((n,e)=>J(.035,.22+e*.03,n,.79,-.06,["dark","body","mid"][e],.018)),...[.12,.22].map(n=>J(.03,.1,n,.79,.05,"light",.045)),m(.4,.14,.26,0,.31,0,"mid",.02)],fireplace:({w:n=1.4})=>[m(n,.1,.5,0,0,.02,"light",.02),...ie(e=>m((n-.7)/2,.95,.4,e*(n/2-(n-.7)/4),.08,0,"body",.02)),m(n,.2,.42,0,.85,0,"body",.02),m(n+.08,.07,.48,0,1.04,0,"soft",.02),m(n*.7,.9,.32,0,1.1,-.03,"body",.02),Y(.72,.78,.04,0,.09,-.16,"deep"),re([-.22,.16,0],[.22,.16,.02],.045,"dark"),re([-.18,.17,.1],[.2,.24,-.04],.04,"mid"),Ie(.1,-.05,.32,0,"soft",.7,1.4,.6),Ie(.08,.09,.28,.02,"light",.7,1.3,.6)],speaker:()=>[m(.26,.98,.3,0,.02,0,"dark",.02),at(.09,.02,0,.3,.152,"deep"),at(.09,.02,0,.53,.152,"deep"),at(.045,.025,0,.3,.154,"mid"),at(.045,.025,0,.53,.154,"mid"),at(.04,.02,0,.76,.152,"light")],soundbar:({w:n=1})=>[m(n,.07,.1,0,0,0,"deep",.03),Y(n*.96,.04,.004,0,.015,.051,"dark")],projscreen:({w:n=2.2})=>[m(n+.1,.08,.09,0,n*.56+.06,0,"light",.03),Y(n,n*.56+.06,.012,0,.02,.01,"deep"),Y(n-.1,n*.56-.04,.006,0,.07,.018,"soft"),m(n,.03,.03,0,0,.01,"mid",.01)]},Ju={ovaltable:({w:n=2,d:e=1})=>[J(.5,.05,0,.71,0,"soft").scale(n,1,e),...ie(t=>[m(.1,.68,e*.34,t*n*.26,.02,0,"body",.03),m(.14,.03,e*.56,t*n*.26,0,0,"dark",.01)]).flat(),J(.1,.1,0,.76,0,"mid",.15)],bartable:()=>[J(.33,.04,0,1.02,0,"soft"),J(.035,1,0,.02,0,"mid"),J(.24,.03,0,0,0,"dark",.2)],padchair:()=>[m(.5,.12,.48,0,.38,.02,"light",.05),Re(m(.5,.46,.1,0,.46,-.2,"light",.05),8,[0,.46,-.2]),...ie(n=>m(.06,.22,.36,n*.24,.44,-.04,"body",.03)),...ie(n=>ie(e=>re([n*.2,0,e*.21],[n*.16,.4,e*.15],.016,"dark"))).flat()],barchair:()=>[m(.42,.07,.38,0,.66,0,"light",.03),Re(m(.42,.28,.05,0,.74,-.17,"light",.025),8,[0,.74,-.17]),...ie(n=>ie(e=>re([n*.2,0,e*.19],[n*.15,.67,e*.13],.014,"dark"))).flat(),...ie(n=>Y(.36,.02,.02,0,.24,n*.17,"mid"))],lcounter:({w:n=2.4,d:e=1.8})=>{const t=-e/2,i=-n/2,s=e-.64;return[m(n,.76,.62,0,.1,t+.32,"mid",.015),Y(n,.1,.54,0,0,t+.29,"deep"),m(n,.05,.66,0,.86,t+.33,"soft",.015),m(.62,.76,s,i+.32,.1,t+.64+s/2,"mid",.015),Y(.54,.1,s,i+.29,0,t+.64+s/2,"deep"),m(.66,.05,s+.02,i+.33,.86,t+.65+s/2,"soft",.015),...Ye(Math.max(1,Math.round((n-.66)/.6)),n-.66,(r,a)=>Y(a-.025,.7,.02,r+.33,.13,t+.635,"body")),...Ye(Math.max(1,Math.round(s/.6)),s,(r,a)=>Y(.02,.7,a-.025,i+.635,.13,t+.64+s/2+r,"body")),Y(.5,.012,.36,n*.15,.91,t+.34,"dark"),re([n*.15,.91,t+.1],[n*.15,1.15,t+.1],.014,"light"),re([n*.15,1.15,t+.1],[n*.15,1.13,t+.28],.014,"light")]},cooktop:()=>[m(.6,.02,.5,0,0,0,"deep",.008),...ie(n=>ie(e=>At(.075,.008,n*.15,.024,e*.11,"mid"))).flat()],hood:({w:n=.8})=>[m(n,.1,.48,0,0,0,"light",.02),J(.26,.16,0,.1,-.04,"body",.14).scale(n/.6,1,.9),m(.26,.5,.24,0,.24,-.1,"light",.02),Y(n*.8,.01,.34,0,-.004,0,"dark")],oventower:()=>[m(.66,1.95,.6,0,0,0,"mid",.015),Y(.61,.5,.02,0,.08,.305,"body"),...[.64,1.12].flatMap((n,e)=>[m(.6,e?.36:.44,.025,0,n,.305,"deep",.015),Y(.46,.02,.03,0,n+(e?.29:.37),.335,"light"),Y(.4,.17,.004,0,n+.08,.319,"dark")]),Y(.61,.36,.02,0,1.54,.305,"body")],widefridge:()=>[m(.94,1.82,.7,0,0,0,"mid",.03),...ie(n=>[m(.455,1.72,.03,n*.232,.06,.355,"light",.012),Y(.022,.7,.03,n*.045,.7,.385,"dark")]).flat(),m(.2,.32,.01,-.25,.95,.372,"deep",.01)],minibar:()=>[m(.5,.82,.5,0,0,0,"body",.02),m(.46,.74,.025,0,.05,.25,"deep",.012),Y(.018,.3,.025,.18,.3,.275,"light"),...[.2,.36,.52].map(n=>Y(.38,.012,.004,0,n,.264,"mid"))],dishwasher:()=>[m(.6,.84,.6,0,0,0,"light",.02),Y(.56,.09,.02,0,.73,.302,"dark"),m(.56,.6,.02,0,.1,.302,"soft",.01),Y(.4,.02,.03,0,.64,.325,"mid")],microwave:()=>[m(.48,.28,.36,0,0,0,"light",.02),Y(.32,.2,.01,-.06,.04,.18,"deep"),Y(.08,.2,.01,.18,.04,.18,"mid"),Y(.014,.17,.02,.115,.055,.19,"soft")],coffeemaker:()=>[m(.22,.34,.1,0,0,-.09,"dark",.02),m(.22,.09,.28,0,.26,0,"dark",.02),m(.22,.03,.28,0,0,0,"dark",.01),J(.05,.1,0,.03,.05,"light",.06)],pantry:({w:n=.9})=>[m(n,1.95,.56,0,0,0,"mid",.015),...Mi(n,1.2,.72,.285),...Mi(n,.6,.08,.285)],bin:()=>[J(.14,.5,0,.02,0,"light",.155),J(.16,.04,0,.52,0,"dark",.15),m(.1,.02,.06,0,.02,.16,"dark",.01)],waterer:()=>[m(.32,.92,.32,0,0,0,"soft",.03),Y(.22,.2,.01,0,.6,.162,"deep"),...ie(n=>Y(.025,.04,.05,n*.05,.72,.18,"light")),J(.13,.3,0,.98,0,"water"),J(.06,.07,0,.91,0,"light",.12),J(.13,.04,0,1.28,0,"water",.08)]},Qu={canopy:({w:n=1.94})=>{const e=n-.14;return[m(e+.1,.28,2.15,0,.1,0,"mid",.03),m(e,.22,2.02,0,.36,.02,"soft",.08),m(e+.04,.14,1.36,0,.47,.36,"light",.07),m(e+.1,.6,.07,0,.3,-1.05,"body",.03),...Ye(2,e-.1,(t,i)=>m(i-.1,.18,.42,t,.54,-.74,"soft",.08)),...ie(t=>ie(i=>m(.06,2,.06,t*(e/2+.04),0,i*1.06,"body",.01))).flat(),...ie(t=>m(e+.14,.05,.05,0,1.96,t*1.06,"body",.01)),...ie(t=>m(.05,.05,2.1,t*(e/2+.04),1.96,0,"body",.01)),...ie(t=>[m(.03,1.6,.26,t*(e/2+.04),.36,-.88,"light",.014),m(.03,1.6,.16,t*(e/2+.04),.36,.94,"light",.014)]).flat()]},lowbed:({w:n=2.3})=>{const e=n-.5;return[m(e+.5,.12,2.35,0,.04,0,"body",.02),m(e,.2,2,0,.15,.05,"soft",.08),m(e+.04,.12,1.36,0,.26,.38,"light",.06),m(e+.5,.5,.06,0,.14,-1.12,"body",.02),...Ye(2,e-.1,(t,i)=>m(i-.1,.16,.42,t,.34,-.7,"soft",.07))]},vanity:({w:n=1.1})=>[m(n,.05,.44,0,.72,0,"soft",.015),m(n-.04,.14,.4,0,.58,0,"body",.015),...Jt(n,.42,.6,"body"),...Ye(2,n-.08,(e,t)=>Y(t-.03,.1,.015,e,.6,.205,"light")),at(.32,.03,0,1.12,-.17,"body"),at(.29,.035,0,1.12,-.167,"water"),J(.03,.1,n*.34,.77,0,"mid",.02),J(.025,.07,n*.26,.77,.05,"light"),J(.17,.4,0,0,.36,"light"),J(.18,.06,0,.4,.36,"soft")],closet:({w:n=1.8})=>{const e=Math.max(2,Math.round(n/.8)),t=n/e;return[Y(n,1.9,.025,0,0,-.26,"mid"),...Array.from({length:e+1},(i,s)=>m(.035,1.9,.54,-n/2+t*s+(s===0?.0175:s===e?-.0175:0),0,0,"light",.008)),...[.02,1.62,1.87].map(i=>Y(n,.03,.54,0,i,0,"light")),...Ye(e,n,(i,s,r)=>r%2?[...[.36,.68,1,1.3].flatMap((a,o)=>[Y(s-.05,.025,.5,i,a,0,"light"),m(s*.5,.12,.34,i+(o%2?.06:-.06),a+.025,0,o%2?"mid":"soft",.03)])]:[_t(.014,s-.05,i,1.5,0,"dark"),...Ye(7,s-.16,(a,o,c)=>m(o*.6,.8+c%3*.1,.36,i+a,.66-c%3*.1,0,["dark","body","soft","mid"][c%4],.015)),...Hs(s-.05,2,.4,.06,.24,i)]).flat(),...Ye(e,n,(i,s)=>m(s*.55,.16,.36,i,1.65,0,"body",.02))]},slidedoors:({w:n=2})=>[m(n,1.95,.6,0,0,0,"mid",.015),m(n/2+.02,1.86,.025,-n/4+.01,.04,.305,"body",.008),m(n/2,1.86,.025,n/4,.04,.335,"light",.008),Y(n/2-.08,1.76,.004,n/4,.09,.349,"water"),Y(.02,.5,.02,.04,.7,.355,"dark"),Y(.02,.5,.02,-n/2+.06,.7,.325,"dark")],trunk:({w:n=1.1})=>[m(n,.34,.46,0,.03,0,"body",.02),m(n+.03,.09,.49,0,.37,0,"light",.035),...ie(e=>Y(.05,.36,.475,e*n*.3,.03,0,"dark")),m(.08,.07,.02,0,.31,.235,"dark",.008)],floormirror:()=>[Re(m(.6,1.65,.04,0,.02,0,"body",.015),6,[0,0,0]),Re(Y(.52,1.57,.006,0,.06,.022,"water"),6,[0,0,0]),re([0,.95,-.1],[0,0,-.32],.015,"dark")],clothesrack:({w:n=1.1})=>[...ie(e=>[re([e*n/2,.05,0],[e*n/2,1.5,0],.016,"dark"),re([e*n/2,.05,-.22],[e*n/2,.05,.22],.016,"dark")]).flat(),_t(.016,n,0,1.5,0,"dark"),Y(n,.02,.3,0,.14,0,"light"),...Ye(9,n-.2,(e,t,i)=>m(t*.5,.7+i*5%4*.09,.38,e,.74-i*5%4*.09,0,["soft","body","dark","mid"][i*3%4],.012)),...ie(e=>m(.2,.09,.24,e*.16,.16,0,e<0?"dark":"body",.04))]},ju={loftbed:({w:n=1.1})=>[...ie(e=>ie(t=>m(.07,1.75,.07,e*(n/2-.035),0,t*1.03,"body",.012))).flat(),m(n,.12,2.1,0,1.2,0,"mid",.02),m(n-.1,.14,2,0,1.3,0,"soft",.05),m(n-.06,.1,1.3,0,1.38,.28,"light",.04),m(.64,.14,.34,0,1.43,-.78,"soft",.06),...[1.5,1.68].map(e=>Y(.035,.05,2.06,n/2-.03,e,0,"body")),...ie(e=>re([e*.18,0,1.18],[e*.18,1.55,1.05],.018,"light")),...[.3,.6,.9,1.2].map(e=>Y(.36,.03,.04,0,e,1.155-e*.08,"light")),Y(n-.14,.04,.55,0,.68,-.7,"soft"),m(.3,.2,.02,0,.74,-.84,"deep",.01)],changing:()=>[m(.86,.8,.5,0,.06,0,"body",.02),...Hs(.84,3,.72,.1,.255),m(.9,.12,.54,0,.86,0,"light",.02),m(.74,.07,.44,0,.95,0,"soft",.03),...Jt(.84,.48,.07)],toybox:()=>[m(.8,.42,.42,0,0,0,"body",.02),Ie(.11,-.22,.47,0,"soft"),m(.16,.16,.16,0,.36,.05,"mid",.01),Ie(.1,.22,.44,-.04,"light"),m(.14,.2,.14,.12,.36,-.1,"dark",.02),...Ye(3,.78,(n,e)=>Y(e-.03,.34,.01,n,.04,.212,"light"))],kidtable:()=>[J(.36,.04,0,.44,0,"soft"),...Array.from({length:4},(n,e)=>{const t=e*Math.PI/2+Math.PI/4;return re([Math.cos(t)*.28,0,Math.sin(t)*.28],[Math.cos(t)*.22,.45,Math.sin(t)*.22],.02,"body")}),...ie(n=>[m(.28,.04,.28,n*.52,.25,0,"light",.02),m(.04,.26,.28,n*.65,.28,0,"light",.02),...ie(e=>Y(.03,.26,.03,n*.42,0,e*.11,"body")),...ie(e=>Y(.03,.26,.03,n*.63,0,e*.11,"body"))]).flat(),m(.2,.01,.15,.05,.48,.05,"mid",.004),J(.03,.08,-.14,.48,-.06,"dark")],teepee:()=>[ef(),...Array.from({length:4},(n,e)=>{const t=e*Math.PI/2+Math.PI/4;return re([Math.cos(t)*.68,0,Math.sin(t)*.68],[-Math.cos(t)*.08,1.62,-Math.sin(t)*.08],.016,"dark")}),Re(J(.24,.8,0,0,.72,"deep",.03).scale(1,1,1),25,[0,0,.72]),Re(J(.28,.9,0,0,.7,"body",.03),25,[0,0,.7]),m(.8,.05,.8,0,0,0,"soft",.02)],highchair:()=>[...ie(n=>ie(e=>re([n*.26,0,e*.26],[n*.14,.56,e*.12],.018,"light"))).flat(),m(.36,.06,.32,0,.54,0,"soft",.03),Re(m(.36,.4,.06,0,.58,-.15,"soft",.03),8,[0,.58,-.15]),...ie(n=>m(.04,.16,.28,n*.18,.58,.02,"body",.02)),m(.46,.03,.26,0,.74,.22,"light",.02),Y(.34,.02,.1,0,.26,.22,"body")],cubby:({w:n=1.1})=>{const e=Math.max(2,Math.round(n/.37));return[Y(n,.76,.02,0,0,-.17,"mid"),...Array.from({length:e+1},(t,i)=>Y(.025,.76,.36,-n/2+.0125+(n-.025)/e*i,0,0,"soft")),...[0,.365,.735].map(t=>Y(n,.025,.36,0,t,0,"soft")),...Ye(e,n,(t,i,s)=>[.03,.395].map((r,a)=>(s+a)%3===2?Ie(.11,t,r+.11,0,"light"):m(i-.06,.27,.32,t,r,.01,(s+a)%3?"body":"dark",.02))).flat()]},horse:()=>[...ie(n=>[re([n*.14,.05,-.4],[n*.14,.015,0],.02,"dark"),re([n*.14,.015,0],[n*.14,.05,.4],.02,"dark"),re([n*.14,.02,-.24],[n*.09,.36,-.16],.024,"body"),re([n*.14,.02,.24],[n*.09,.36,.16],.024,"body")]).flat(),Ie(.15,0,.42,0,"light",.85,.85,1.7),Re(m(.1,.34,.13,0,.46,.2,"light",.05),-24,[0,.46,.2]),m(.1,.12,.24,0,.7,.4,"light",.05),m(.2,.04,.22,0,.53,-.02,"dark",.02),re([-.12,.7,.3],[.12,.7,.3],.014,"dark"),Ie(.05,0,.45,-.28,"mid",.7,1.6,.8)],slide:()=>[Re(m(.4,.04,1.35,0,.82,.36,"light",.015),-36,[0,.82,-.3]),...ie(n=>Re(m(.035,.13,1.35,n*.2,.82,.36,"body",.015),-36,[0,.82,-.3])),m(.42,.04,.34,0,.8,-.46,"light",.015),...ie(n=>[re([n*.19,0,-.78],[n*.19,1.16,-.56],.02,"dark"),re([n*.19,1.16,-.56],[n*.19,.84,-.3],.02,"dark"),re([n*.19,0,-.34],[n*.19,.82,-.34],.02,"dark")]).flat(),...[.2,.42,.64].map(n=>Y(.38,.03,.06,0,n,-.78+n*.19,"body"))]};function ef(){return J(.72,1.4,0,0,0,"light",.06)}const tf={cornerdesk:({w:n=1.6,d:e=1.5})=>[m(n,.05,.62,0,.7,-e/2+.31,"soft",.02),m(.62,.05,e-.6,-n/2+.31,.7,.3,"soft",.02),...[[-1,-1],[1,-1],[-1,1]].map(([t,i])=>Y(.05,.7,.05,t*(n/2-.05),0,i*(e/2-.05),"body")),Y(.05,.7,.05,n/2-.05,0,-e/2+.56,"body"),Y(.05,.7,.05,-n/2+.56,0,e/2-.05,"body"),...Hi(.62,.1,.84,-e/2+.16),Y(.05,.1,.05,.1,.75,-e/2+.14,"mid"),m(.42,.016,.14,.1,.75,-e/2+.42,"mid",.006),m(.22,.04,.3,-n/2+.3,.75,e*.25,"dark",.01)],standdesk:({w:n=1.4})=>[m(n,.04,.7,0,1.02,0,"soft",.015),...ie(e=>[m(.08,1,.06,e*n*.34,.03,0,"mid",.01),m(.07,.03,.6,e*n*.34,0,0,"dark",.01)]).flat(),...Hi(.66,0,1.16,-.2),Y(.05,.12,.05,0,1.06,-.22,"mid"),m(.42,.016,.14,0,1.06,.12,"mid",.006)],dualdesk:({w:n=1.8})=>[m(n,.05,.76,0,.7,0,"soft",.02),...ie(e=>m(.05,.7,.66,e*(n/2-.05),0,0,"body",.01)),...ie(e=>Re(m(.62,.36,.03,e*.32,.86,-.22,"deep",.01),0,[e*.32,.86,-.22],0,-e*14)),...ie(e=>Y(.04,.14,.04,e*.3,.75,-.24,"mid")),m(.44,.016,.14,0,.75,.1,"mid",.006),m(.06,.02,.09,.34,.75,.1,"dark",.01),J(.035,.09,-n/2+.2,.75,.12,"mid")],gamerchair:()=>[...Po(.32),m(.5,.11,.5,0,.4,.02,"dark",.04),...ie(n=>m(.1,.14,.5,n*.23,.42,.02,"light",.04)),Re(m(.48,.82,.1,0,.5,-.24,"dark",.05),8,[0,.5,-.24]),...ie(n=>Re(m(.09,.62,.14,n*.22,.54,-.22,"light",.04),8,[0,.5,-.24])),Re(m(.28,.14,.08,0,1.08,-.18,"light",.04),8,[0,.5,-.24]),Re(m(.32,.16,.08,0,.56,-.18,"light",.04),8,[0,.5,-.24]),...ie(n=>[m(.08,.04,.26,n*.32,.66,0,"mid",.015),Y(.03,.2,.05,n*.32,.47,-.04,"mid")]).flat()],filecab:()=>[m(.44,.98,.52,0,.02,0,"body",.015),...Hs(.44,3,.94,.04,.265)],printer:()=>[m(.44,.2,.36,0,0,0,"soft",.03),m(.38,.05,.3,0,.2,-.01,"light",.02),Y(.34,.05,.01,0,.06,.18,"deep"),Y(.24,.008,.12,0,.06,.22,"soft"),Y(.1,.02,.05,.13,.2,.15,"dark")],serverrack:()=>[m(.6,1.5,.6,0,.04,0,"deep",.015),...Array.from({length:9},(n,e)=>[Y(.5,.11,.02,0,.12+e*.152,.3,e%3===1?"mid":"dark"),...[.17,.2].map(t=>Y(.014,.014,.006,t,.17+e*.152,.313,"soft"))]).flat(),...ie(n=>ie(e=>_t(.025,.03,n*.24,.025,e*.24))).flat()],whiteboard:({w:n=1.4})=>[m(n,.9,.03,0,0,0,"mid",.01),Y(n-.06,.84,.01,0,.03,.015,"soft"),Y(n*.5,.02,.06,0,-.01,.04,"mid"),Y(n*.3,.012,.004,-n*.2,.66,.022,"dark"),Y(n*.4,.012,.004,-n*.15,.54,.022,"mid"),Y(.2,.2,.004,n*.25,.35,.022,"body")],laptop:()=>[m(.34,.016,.24,0,0,.02,"light",.006),Y(.28,.002,.1,0,.0165,-.01,"dark"),Re(m(.34,.23,.012,0,.012,-.1,"light",.005),14,[0,.012,-.1]),Re(Y(.31,.2,.003,0,.027,-.0925,"deep"),14,[0,.012,-.1])],monitor:()=>[...Hi(.6,0,.13,-.02),Y(.05,.16,.03,0,.01,-.05,"mid"),m(.22,.015,.16,0,0,-.03,"mid",.006)],pctower:()=>[m(.21,.44,.44,0,.015,0,"deep",.015),Y(.004,.34,.34,.106,.065,0,"dark"),at(.07,.01,0,.32,.222,"body"),at(.07,.01,0,.15,.222,"body")]},nf={simracing:()=>[...ie(n=>[m(.05,.07,1.5,n*.27,.03,.1,"dark",.01),m(.05,.6,.05,n*.27,.08,-.22,"dark",.01)]).flat(),...[-.6,.1,.8].map(n=>m(.58,.05,.06,0,.03,n,"dark",.01)),m(.6,.05,.07,0,.66,-.22,"dark",.01),m(.46,.12,.5,0,.2,.42,"mid",.05),...ie(n=>m(.09,.2,.5,n*.23,.2,.42,"light",.04)),Re(m(.46,.78,.12,0,.3,.66,"mid",.06),-20,[0,.3,.66]),...ie(n=>Re(m(.09,.56,.2,n*.23,.34,.63,"light",.04),-20,[0,.3,.66])),Re(m(.26,.2,.1,0,1.02,.65,"light",.04),-20,[0,.3,.66]),Re(At(.15,.022,0,.78,-.02,"deep","z"),14,[0,.78,-.02]),Re(m(.1,.09,.03,0,.735,-.02,"dark",.02),14,[0,.78,-.02]),m(.2,.17,.2,0,.69,-.16,"deep",.03),Re(m(.46,.03,.26,0,.12,-.56,"dark",.01),-26,[0,.12,-.56]),...[-.13,0,.13].map(n=>Re(m(.07,.16,.02,n,.16,-.56,"light",.008),22,[n,.16,-.56])),re([.35,.5,.14],[.35,.72,.1],.014,"light"),Ie(.03,.35,.74,.1,"deep"),m(.1,.06,.2,.33,.46,.14,"dark",.02),m(.76,.44,.035,0,.92,-.62,"deep",.012),Y(.72,.4,.004,0,.94,-.6,"dark"),...ie(n=>[Re(m(.76,.44,.035,n*.7,.92,-.4,"deep",.012),0,[n*.7,.92,-.4],0,-n*36),Re(Y(.72,.4,.004,n*.7,.94,-.38,"dark"),0,[n*.7,.92,-.4],0,-n*36)]).flat(),m(1.3,.05,.05,0,1.1,-.68,"dark",.01),...ie(n=>[m(.05,1.1,.05,n*.4,.02,-.7,"dark",.01),m(.05,.04,.5,n*.4,0,-.6,"dark",.01)]).flat()],gamingdesk:({w:n=1.6})=>[m(n,.04,.7,0,.72,0,"dark",.012),...ie(e=>[Re(Y(.06,.72,.06,e*(n/2-.14),0,0,"deep"),0,[0,0,0]),m(.06,.04,.62,e*(n/2-.14),0,0,"deep",.01)]).flat(),m(.9,.4,.04,0,.88,-.2,"deep",.015),Y(.86,.36,.004,0,.9,-.179,"mid"),Y(.06,.14,.05,0,.76,-.24,"mid"),m(.8,.006,.32,0,.76,.14,"deep",.002),m(.4,.02,.14,-.08,.765,.12,"light",.006),m(.06,.03,.1,.24,.765,.12,"light",.02),m(.2,.42,.42,n/2-.18,.76,-.1,"deep",.015),...[.1,.27].map(e=>at(.065,.01,n/2-.18,.78+e,.112,"soft")),...ie(e=>m(.1,.18,.12,e*.56-.02,.76,-.18,"dark",.02))],arcade:()=>[m(.64,.9,.7,0,0,0,"body",.02),m(.64,.95,.36,0,.85,-.17,"body",.02),...ie(n=>m(.04,1.72,.6,n*.32,.06,-.04,"dark",.02)),Re(m(.56,.44,.03,0,1,.04,"deep",.01),16,[0,1,.04]),Re(m(.6,.04,.3,0,.9,.2,"light",.015),-10,[0,.9,.2]),m(.6,.18,.1,0,1.58,.06,"soft",.02),re([-.14,.93,.2],[-.14,1.03,.2],.012,"dark"),Ie(.03,-.14,1.04,.2,"soft"),...[.02,.1,.18].flatMap(n=>[.15,.23].map(e=>J(.022,.02,n,.945,e,"dark"))),Y(.16,.22,.01,0,.3,.352,"deep")],pooltable:({w:n=2.4})=>[...ie(e=>ie(t=>J(.07,.6,e*(n/2-.24),0,t*.46,"mid",.1))).flat(),m(n-.14,.2,1.2,0,.56,0,"mid",.03),m(n,.1,1.34,0,.74,0,"body",.03),Y(n-.24,.012,1.1,0,.838,0,"leaf"),...[-1,0,1].flatMap(e=>ie(t=>J(.055,.016,e*(n/2-.13),.84,t*.55,"deep"))),...[[.4,0],[.5,.06],[.5,-.06],[.6,0],[.6,.12],[.6,-.12],[-.5,.05]].map(([e,t],i)=>Ie(.032,e*(n/2.4),.882,t,["soft","dark","light","deep","mid","soft","soft"][i])),re([-.7,.87,.14],[.5,.9,.42],.011,"light")],pingpong:()=>[m(2.74,.04,1.5,0,.72,0,"dark",.008),Y(2.74,.004,.025,0,.761,0,"soft"),...ie(n=>Y(2.74,.004,.02,0,.761,n*.74,"soft")),...ie(n=>Y(.02,.004,1.5,n*1.36,.761,0,"soft")),Y(.014,.15,1.7,0,.76,0,"light"),...ie(n=>ie(e=>Y(.05,.72,.05,n*.95,0,e*.6,"mid"))).flat(),...ie(n=>[at(.08,.014,0,0,0,"deep").rotateX(Math.PI/2).translate(n*1,.772,n*.3)]).flat(),Ie(.022,.7,.785,-.2,"soft")],foosball:()=>[m(1.35,.26,.72,0,.6,0,"body",.02),Y(1.2,.01,.58,0,.855,0,"leaf"),...ie(n=>m(1.35,.1,.06,0,.82,n*.33,"light",.02)),...ie(n=>m(.06,.1,.72,n*.645,.82,0,"light",.02)),...Array.from({length:8},(n,e)=>{const t=-.5+e*.143;return[re([t,.93,-.5],[t,.93,.5],.009,"soft"),re([t,.93,e%2?.46:-.6],[t,.93,e%2?.6:-.46],.018,"deep"),...[-.16,0,.16].map(i=>m(.03,.12,.05,t,.87,i,e%2?"deep":"soft",.01))]}).flat(),...ie(n=>ie(e=>m(.09,.62,.09,n*.58,0,e*.28,"dark",.015))).flat()],treadmill:()=>[m(.74,.14,1.65,0,.04,.05,"dark",.03),Y(.5,.012,1.4,0,.176,.12,"deep"),m(.74,.1,.3,0,.14,-.68,"mid",.04),...ie(n=>[re([n*.35,.1,-.62],[n*.35,1.22,-.78],.028,"mid"),re([n*.35,1.02,-.74],[n*.35,.94,-.2],.024,"light")]).flat(),Re(m(.74,.3,.06,0,1.14,-.76,"dark",.02),24,[0,1.14,-.76]),Re(m(.4,.2,.01,0,1.2,-.725,"deep",.004),24,[0,1.14,-.76])],spinbike:()=>[...ie(n=>m(.5,.05,.07,0,0,n*.5,"dark",.02)),re([0,.04,-.5],[0,.04,.5],.03,"dark"),_t(.25,.05,0,.36,-.3,"mid"),At(.25,.022,0,.36,-.3,"deep","x"),re([0,.05,.3],[0,.9,.36],.03,"light"),re([0,.3,-.1],[0,.4,.3],.035,"light"),re([0,.4,-.28],[0,1.02,-.34],.03,"light"),m(.17,.06,.27,0,.9,.36,"deep",.03),re([-.22,1.04,-.36],[.22,1.04,-.36],.018,"dark"),...ie(n=>re([n*.2,1.04,-.36],[n*.2,1.1,-.56],.016,"dark")),m(.16,.12,.02,0,1.08,-.42,"deep",.01),_t(.09,.03,.05,.32,.06,"dark"),...ie(n=>m(.1,.03,.09,n*.16,.32+n*.14,.06,"dark",.01))],elliptical:()=>[m(.56,.07,.1,0,0,.72,"dark",.02),m(.56,.07,.1,0,0,-.72,"dark",.02),m(.12,.07,1.45,0,.02,0,"mid",.02),_t(.3,.16,0,.36,-.52,"body"),re([0,.3,-.36],[0,1.45,-.46],.035,"mid"),m(.26,.18,.04,0,1.4,-.44,"deep",.015),...ie(n=>[re([n*.2,.2+n*.08,-.5],[n*.2,.22,.6],.025,"mid"),m(.15,.04,.36,n*.2,.25+n*.03,.18,"dark",.015),re([n*.24,.3,-.36],[n*.26,1.62,-.28+n*.14],.02,"light")]).flat()],weightbench:()=>[m(.3,.09,1.2,0,.4,.15,"dark",.04),re([0,.04,.6],[0,.4,.6],.03,"mid"),re([0,.04,-.35],[0,.4,-.35],.03,"mid"),m(.5,.05,.06,0,0,.6,"mid",.01),...ie(n=>[Y(.06,1,.06,n*.46,0,-.55,"mid"),m(.06,.05,.5,n*.46,0,-.5,"mid",.01),_t(.2,.05,n*.74,1.05,-.52,"deep"),_t(.15,.04,n*.79,1.05,-.52,"dark")]).flat(),m(.98,.05,.05,0,.1,-.55,"mid",.01),_t(.014,1.75,0,1.05,-.52,"light")],dumbbells:({w:n=1.1})=>[...ie(e=>Re(Y(.05,.85,.06,e*(n/2-.04),0,0,"dark"),14,[0,0,0])),...ie(e=>m(.05,.04,.46,e*(n/2-.04),0,0,"dark",.01)),...[.3,.68].flatMap((e,t)=>[Re(Y(n,.03,.2,0,e,.04-e*.2,"mid"),-14,[0,e,0]),...Ye(Math.max(3,Math.round(n/.22)),n-.1,i=>[at(.06-t*.012,.07,i,e+.1,.1-e*.2,"deep"),at(.06-t*.012,.07,i,e+.1,-.06-e*.2,"deep"),at(.016,.2,i,e+.1,.02-e*.2,"light")]).flat()])],punchbag:()=>[m(.7,.06,.9,0,0,0,"dark",.02),re([0,.05,-.38],[0,1.95,-.38],.035,"mid"),re([0,1.94,-.38],[0,1.94,.08],.03,"mid"),re([0,1.94,.06],[0,1.72,.06],.008,"light"),J(.17,1.05,0,.66,.06,"deep"),J(.172,.1,0,1.3,.06,"light")],yogarug:()=>[m(.64,.014,1.6,0,0,.08,"body",.005),_t(.05,.64,0,.05,-.76,"body"),m(.2,.1,.13,.5,0,.3,"dark",.02)],piano:()=>[m(1.48,1.15,.36,0,.02,-.12,"deep",.02),m(1.48,.1,.62,0,.62,0,"deep",.02),Y(1.3,.02,.15,0,.72,.2,"soft"),...Ye(26,1.26,(n,e,t)=>t%7===2||t%7===6?null:Y(.022,.016,.09,n+.02,.735,.17,"deep")).filter(n=>!!n),...ie(n=>Y(.07,.64,.07,n*.68,0,.24,"deep")),Re(m(.5,.24,.015,0,.82,.07,"light",.004),12,[0,.82,.07]),m(.66,.07,.3,0,.42,.62,"mid",.03),...ie(n=>ie(e=>Y(.04,.42,.04,n*.29,0,.62+e*.11,"deep"))).flat()],grandpiano:()=>[m(1.48,.28,.6,0,.6,.5,"deep",.03),m(1.2,.28,.7,-.14,.6,-.05,"deep",.12),m(.8,.28,.6,-.34,.6,-.55,"deep",.2),Y(1.28,.02,.16,0,.81,.72,"soft"),...Ye(26,1.24,(n,e,t)=>t%7===2||t%7===6?null:Y(.022,.016,.09,n+.02,.825,.69,"dark")).filter(n=>!!n),Re(m(1.1,.02,1.25,-.16,.9,-.2,"dark",.008),0,[-.72,.9,-.2],34),re([.2,.88,0],[.16,1.42,0],.012,"light"),...[[-.62,.55],[.62,.55],[-.35,-.6]].map(([n,e])=>J(.04,.6,n,0,e,"deep",.06)),m(.7,.08,.32,0,.4,1.02,"mid",.03),...ie(n=>Y(.05,.4,.26,n*.28,0,1.02,"deep"))],drums:()=>[_t(.28,.4,0,.3,.1,"body").rotateY(Math.PI/2).translate(-.1,0,.1),at(.25,.01,-0,.3,.312,"soft"),...[[-.2,.68,.05,.15,.16],[.2,.68,.05,.16,.18],[.5,.34,-.2,.2,.34],[-.5,.46,-.25,.18,.14]].flatMap(([n,e,t,i,s])=>[J(i,s,n,e,t,"body"),J(i-.008,.01,n,e+s,t,"soft"),...e<.6?[J(.02,e,n,0,t,"dark")]:[]]),...[[-.68,.92,.12,.19],[.66,1.05,.14,.22],[-.42,1.12,.3,.2]].flatMap(([n,e,t,i])=>[J(i,.012,n,e,t,"light",.03),re([n,0,t],[n,e,t],.012,"mid")]),J(.16,.08,0,.42,-.55,"deep"),J(.025,.42,0,0,-.55,"mid")],guitar:()=>[Re(m(.02,.02,.3,0,.02,0,"dark",.005),0,[0,0,0]),re([0,.02,-.12],[0,.6,-.1],.012,"dark"),...ie(n=>re([0,.1,-.1],[n*.16,0,.12],.012,"dark")),Re(Ie(.19,0,.3,.02,"body",1,.95,.22),10,[0,.1,0]),Re(Ie(.145,0,.5,.02,"body",1,.95,.27),10,[0,.1,0]),Re(at(.05,.02,0,.44,.052,"deep"),10,[0,.1,0]),Re(Y(.05,.5,.025,0,.56,.045,"dark"),10,[0,.1,0]),Re(m(.07,.13,.02,0,1.05,.04,"body",.01),10,[0,.1,0])],aquarium:({w:n=1})=>[m(n,.6,.42,0,.03,0,"dark",.015),...Mi(n,.52,.07,.215,2),m(n-.02,.4,.4,0,.64,0,"water",.01),m(n,.05,.42,0,1.03,0,"deep",.01),Y(n,.05,.42,0,.62,0,"light"),...Ye(4,n*.8,(e,t,i)=>Ie(.05,e,.72+i%2*.05,.19,"leaf",.6,1.8,.4)),...Ye(3,n*.7,(e,t,i)=>Ie(.03,e,.86+i%2*.07,.2,"soft",1.6,.8,.4))],petbed:()=>[J(.36,.06,0,0,0,"mid"),At(.3,.08,0,.1,0,"body"),J(.25,.05,0,.06,0,"soft")],cattree:()=>[m(.55,.05,.5,0,0,0,"body",.02),J(.05,1.25,-.14,.04,.06,"light"),J(.05,.62,.16,.04,-.06,"light"),m(.42,.28,.36,.04,.6,-.04,"body",.04),at(.09,.02,.06,.74,.15,"deep"),m(.34,.04,.32,-.12,1.28,.02,"body",.02),At(.14,.035,-.12,1.34,.02,"soft"),re([.02,1.28,.14],[.04,1.06,.16],.004,"dark"),Ie(.03,.04,1.04,.16,"soft")]},sf={bidet:()=>[J(.13,.32,0,0,0,"light",.18),Ie(.23,0,.34,.03,"soft",.9,.4,1.25),Ie(.16,0,.4,.05,"mid",.85,.28,1.2),Y(.03,.1,.03,0,.4,-.2,"light"),Y(.025,.02,.1,0,.49,-.16,"light")],doublesink:({w:n=1.5})=>[m(n,.62,.48,0,.14,0,"body",.02),...Mi(n,.55,.18,.245),m(n+.02,.07,.52,0,.76,.01,"soft",.02),...ie(e=>[Ie(.18,e*n*.25,.84,.03,"mid",1.2,.12,.8),re([e*n*.25,.83,-.19],[e*n*.25,1,-.19],.014,"light"),re([e*n*.25,1,-.19],[e*n*.25,.98,-.07],.014,"light")]).flat()],pedestal:()=>[J(.11,.7,0,0,-.04,"light",.08),m(.54,.16,.42,0,.68,0,"soft",.07),Ie(.17,0,.84,.03,"mid",1.1,.12,.8),re([0,.83,-.16],[0,.95,-.16],.014,"light"),re([0,.95,-.16],[0,.94,-.06],.014,"light")],cornershower:({w:n=.95,d:e=.95})=>[m(n,.07,e,0,0,0,"soft",.02),Y(n-.14,.01,e-.14,0,.066,0,"mid"),...[.07,1.82].flatMap(t=>[Y(n-.04,.03,.03,0,t,e/2-.02,"light"),Y(.03,.03,e-.04,n/2-.02,t,0,"light")]),Y(n-.04,.6,.012,0,.4,e/2-.02,"water"),Y(.012,.6,e-.04,n/2-.02,.4,0,"water"),...[[-1,1],[1,1],[1,-1]].map(([t,i])=>Y(.03,1.8,.03,t*(n/2-.02),.05,i*(e/2-.02),"light")),re([-n/2+.08,.07,-e/2+.05],[-n/2+.08,1.8,-e/2+.05],.013,"light"),J(.1,.02,-n/2+.2,1.78,-e/2+.18,"light")],freetub:({w:n=1.7})=>[Ie(.5,0,.36,0,"soft",n,.72,.8),m(n*.5,.06,.36,0,0,0,"light",.02),J(.5,.06,0,.56,0,"soft",.5).scale(n*.8,1,.64),J(.44,.012,0,.615,0,"water").scale(n*.8,1,.64),re([n*.16,0,-.36],[n*.16,.95,-.36],.016,"light"),re([n*.16,.95,-.36],[n*.16,.9,-.16],.016,"light")],mirrorcab:({w:n=.8})=>[m(n,.66,.14,0,0,0,"light",.01),...Ye(2,n,(e,t)=>Y(t-.02,.62,.01,e,.02,.072,"water"))],towelrail:()=>[...ie(n=>re([n*.24,0,0],[n*.24,1,0],.014,"light")),...Array.from({length:8},(n,e)=>re([-.24,.06+e*.125,0],[.24,.06+e*.125,0],.011,"light")),m(.38,.44,.05,0,.36,.02,"soft",.02)],hamper:()=>[J(.19,.56,0,0,0,"body",.22),J(.23,.04,0,.56,0,"light",.22),At(.2,.008,0,.2,0,"mid"),At(.212,.008,0,.4,0,"mid")]},rf={dryer:()=>[m(.62,.86,.6,0,0,0,"light",.03),Y(.56,.12,.02,0,.71,.302,"dark"),at(.22,.03,0,.36,.305,"soft"),at(.16,.04,0,.36,.308,"dark"),at(.035,.03,.16,.77,.31,"light")],washtower:()=>[0,.87].flatMap(n=>[m(.62,.85,.6,0,n,0,"soft",.03),Y(.56,.11,.02,0,n+(n?.03:.71),.302,"light"),at(.21,.04,0,n+(n?.48:.37),.305,"mid"),at(.15,.05,0,n+(n?.48:.37),.308,"deep")]),ironing:()=>[m(.36,.05,.95,0,.84,.1,"light",.02),Ie(.18,0,.865,-.38,"light",1,.14,1.2),...ie(n=>[re([n*.16,0,-.42],[n*.04,.84,.34],.014,"dark"),re([n*.16,0,.5],[n*.04,.84,-.26],.014,"dark")]).flat(),m(.12,.07,.22,0,.9,.36,"dark",.03),re([0,1,.3],[0,1,.44],.016,"mid")],dryrack:()=>[...ie(n=>[re([n*.5,0,-.26],[n*.5,.92,.26],.014,"light"),re([n*.5,0,.26],[n*.5,.92,-.26],.014,"light")]).flat(),...Array.from({length:7},(n,e)=>re([-.5,.92,-.26+e*.087],[.5,.92,-.26+e*.087],.007,"light")),m(.34,.46,.02,-.24,.47,.26,"soft",.008),m(.26,.36,.02,.2,.57,.09,"body",.008),m(.4,.5,.02,.12,.43,-.26,"mid",.008)],boiler:()=>[m(.42,.72,.28,0,0,0,"soft",.03),Y(.2,.08,.01,0,.12,.142,"deep"),...[-.12,0,.12].map(n=>re([n,-.12,0],[n,.02,0],.013,"mid")),J(.06,.24,0,.72,0,"light")],robot:()=>[m(.28,.4,.2,0,0,-.12,"soft",.04),Y(.2,.1,.01,0,.04,-.018,"deep"),J(.17,.09,0,.01,.14,"dark"),J(.05,.02,0,.1,.14,"mid")]},af={tallplant:()=>[...gr(.18,.36),...Array.from({length:9},(n,e)=>{const t=e*2.4,i=.8+e%5*.16;return[re([0,.34,0],[Math.cos(t)*.16,i,Math.sin(t)*.16],.01,"mid"),Ie(.16,Math.cos(t)*.24,i+.04,Math.sin(t)*.24,"leaf",1,.35,.75)]}).flat()],palm:()=>[...gr(.17,.32),J(.035,.55,0,.3,0,"mid",.025),...Array.from({length:9},(n,e)=>{const t=e*Math.PI*2/9;return Re(Ie(.26,.24,.92+e%2*.12,0,"leaf",1,.1,.26),0,[0,.86,0],e%2?26:-8,t*180/Math.PI)})],cactus:()=>[...gr(.14,.2),Ie(.11,0,.5,0,"leaf",1,2.9,1),...ie(n=>[Ie(.06,n*.16,.5+n*.07,0,"leaf",1,2,1),Ie(.055,n*.1,.42+n*.07,0,"leaf",1.6,.9,.9)]).flat()],vase:()=>[J(.05,.1,0,0,0,"light",.09),J(.09,.12,0,.1,0,"light",.035),J(.035,.05,0,.22,0,"light",.05)],flowers:()=>[J(.05,.18,0,0,0,"water",.06),...Array.from({length:7},(n,e)=>{const t=e*.9,i=e?.1:0;return[re([0,.1,0],[Math.cos(t)*i,.34+e%3*.04,Math.sin(t)*i],.006,"leaf"),Ie(.042,Math.cos(t)*i,.36+e%3*.04,Math.sin(t)*i,e%2?"soft":"light",1,.75,1)]}).flat()],arclamp:()=>[J(.19,.05,-.5,0,0,"dark"),...Array.from({length:8},(n,e)=>{const t=i=>{const s=Math.PI-i/8*Math.PI*.9;return[.02+Math.cos(s)*.52,1.1+Math.sin(s)*.62,0]};return re(t(e),t(e+1),.014,"mid")}),re([-.5,.04,0],[-.5,1.1,0],.014,"mid"),J(.2,.16,.5,1.12,0,"soft",.08)],tablelamp:()=>[J(.07,.02,0,0,0,"dark"),Ie(.075,0,.1,0,"mid",1,1.1,1),J(.012,.1,0,.17,0,"light"),J(.14,.18,0,.24,0,"soft",.09)],pendant:()=>[J(.17,.16,0,0,0,"soft",.05),re([0,.15,0],[0,.65,0],.005,"dark"),J(.05,.03,0,.64,0,"mid")],chandelier:()=>[J(.03,.2,0,.1,0,"mid"),...Array.from({length:6},(n,e)=>{const t=e*Math.PI/3,i=Math.cos(t)*.3,s=Math.sin(t)*.3;return[re([0,.14,0],[i,.06,s],.01,"mid"),J(.03,.02,i,.06,s,"mid",.045),J(.05,.09,i,.1,s,"soft",.03)]}).flat(),re([0,.28,0],[0,.62,0],.007,"dark"),J(.06,.03,0,.61,0,"mid")],picture:({w:n=.8})=>[m(n,n*.7,.03,0,0,0,"dark",.006),Y(n-.06,n*.7-.06,.006,0,.03,.014,"soft"),Y(n*.62,n*.24,.004,0,n*.15,.019,"body"),at(n*.08,.004,n*.16,n*.47,.019,"mid")],gallery:({w:n=1.3})=>[[-.34,0,.3,.42],[-.02,.1,.24,.24],[-.02,.4,.24,.2],[.3,.02,.32,.24],[.26,.32,.24,.34],[-.34,.48,.24,.18]].flatMap(([e,t,i,s],r)=>[m(i*n,s,.025,e*n,t,0,r%2?"light":"dark",.005),Y(i*n-.06,s-.06,.006,e*n,t+.03,.012,r%3?"body":"soft")]),wallmirror:()=>[At(.36,.02,0,.38,0,"mid","z"),at(.355,.015,0,.38,0,"water")],clock:()=>[at(.18,.04,0,.18,0,"dark"),at(.16,.044,0,.18,0,"soft"),Y(.012,.1,.006,0,.18,.024,"deep"),Y(.075,.012,.006,.035,.174,.024,"deep")],books:()=>[m(.26,.035,.19,0,0,0,"dark",.006),m(.23,.03,.17,.005,.035,.003,"body",.006),m(.2,.035,.16,-.005,.065,0,"soft",.006)],sculpture:()=>[m(.3,.75,.3,0,0,0,"light",.01),At(.13,.04,0,.94,0,"dark","z"),Ie(.055,.02,.94,0,"soft"),m(.12,.04,.12,0,.75,0,"deep",.01)],longrug:({w:n=.7,d:e=2.4})=>[m(n,.015,e,0,0,0,"mid",.005),Y(n-.14,.018,e-.14,0,0,0,"body"),Y(n-.2,.021,e-.2,0,0,0,"mid"),...ie(t=>Y(n*.96,.008,.05,0,0,t*(e/2+.02),"light"))],drape:({w:n=1.78})=>{const e=n-.18,t=Math.max(.16,e*.18);return[_t(.016,e+.12,0,1.96,0,"dark"),...ie(i=>Ie(.032,i*(e/2+.06),1.96,0,"dark")),...ie(i=>Ye(Math.max(3,Math.round(t/.055)),t,(s,r,a)=>m(r*1.15,1.92,.05,i*(e/2-t/2)+s,.02,(a%2?1:-1)*.014,"light",.02))).flat(),Y(e-t*1.6,1.86,.006,0,.08,-.03,"soft")]},divider:({w:n=1.5})=>Ye(3,n,(e,t,i)=>[Re(m(t*1.05,1.6,.025,e,.04,0,"body",.008),0,[e,0,0],0,i%2?24:-24),Re(Y(t*.9,1.46,.03,e,.11,0,"soft"),0,[e,0,0],0,i%2?24:-24)]).flat(),coatrack:()=>[J(.19,.03,0,0,0,"dark"),J(.02,1.65,0,.02,0,"body"),...Array.from({length:5},(n,e)=>{const t=e*Math.PI*2/5;return re([0,1.48,0],[Math.cos(t)*.18,1.62,Math.sin(t)*.18],.012,"body")}),m(.26,.7,.16,.14,.82,.04,"mid",.07),J(.1,.07,-.1,1.62,.1,"light",.07)]},of={pine:()=>[J(.07,.4,0,0,0,"mid"),...[[.55,.75,.3],[.44,.65,.75],[.32,.6,1.15]].map(([n,e,t])=>J(n,e,0,t,0,"leaf",.02))],bush:()=>Zu(.4,0,.24,0,7),hedge:({w:n=1.6})=>[m(n,.8,.42,0,0,0,"leaf",.12),...Ye(Math.round(n/.28),n-.2,(e,t,i)=>Ie(.17,e,.74+i%2*.05,(i%3-1)*.07,"leaf"))],planter:({w:n=1.2})=>[m(n,.38,.4,0,0,0,"body",.02),Y(n-.08,.02,.32,0,.365,0,"deep"),...Ye(Math.max(3,Math.round(n/.2)),n-.16,(e,t,i)=>[Ie(.11,e,.46+i%2*.06,(i%3-1)*.05,"leaf"),Ie(.04,e+.03,.58+i%2*.06,(i%3-1)*.06+.04,i%2?"soft":"light")]).flat()],parasol:()=>[J(.55,.04,0,.68,0,"soft"),J(.024,2,0,0,0,"mid"),J(.28,.05,0,0,0,"dark",.24),J(1.25,.34,0,1.78,0,"light",.04),Ie(.035,0,2.14,0,"dark")],lounger:()=>[m(.66,.06,1.28,0,.26,.32,"body",.02),m(.6,.09,1.24,0,.31,.32,"soft",.04),Re(m(.66,.06,.74,0,.26,-.66,"body",.02),-34,[0,.28,-.32]),Re(m(.6,.09,.72,0,.31,-.66,"soft",.04),-34,[0,.28,-.32]),...[-.4,.8].flatMap(n=>ie(e=>Y(.05,.28,.05,e*.29,0,n,"dark"))),m(.36,.1,.16,0,.72,-.9,"light",.05)],hammock:()=>[...ie(n=>[re([n*1.35,1.15,0],[n*.75,.04,0],.035,"mid"),re([n*.95,.04,-.4],[n*.95,.04,.4],.03,"mid"),re([n*1.34,1.14,0],[n*.9,.78,0],.01,"soft")]).flat(),re([-.95,.04,0],[.95,.04,0],.035,"mid"),...Array.from({length:9},(n,e)=>{const t=-.8+e*.2;return m(.3,.05,.62-Math.abs(t)*.36,t,.4+t*t*.56,0,e%2?"soft":"light",.02)})],swing:()=>[...ie(n=>[re([n*.95,0,-.5],[n*.85,1.75,0],.03,"mid"),re([n*.95,0,.5],[n*.85,1.75,0],.03,"mid"),...ie(e=>re([n*.62,1.74,0],[n*.62,.5,e*.2],.008,"light"))]).flat(),_t(.035,1.8,0,1.75,0,"mid"),m(1.36,.07,.5,0,.44,0,"light",.03),Re(m(1.36,.46,.06,0,.5,-.24,"light",.03),12,[0,.5,-.24]),Re(m(2,.03,1,0,1.82,0,"body",.012),0,[0,1.82,0])],gardenbench:({w:n=1.4})=>[...[-.14,0,.14].map(e=>Y(n,.035,.11,0,.42,e,"light")),...[.56,.72].map(e=>Re(Y(n,.11,.03,0,e,-.22,"light"),10,[0,.45,-.22])),...ie(e=>[Y(.05,.44,.4,e*(n/2-.12),0,0,"dark"),Re(Y(.05,.46,.04,e*(n/2-.12),.42,-.24,"dark"),10,[0,.45,-.22]),Y(.05,.03,.42,e*(n/2-.03),.62,0,"dark")]).flat()],grill:()=>[m(.62,.62,.48,0,.14,0,"dark",.02),...Ye(2,.6,(n,e)=>Y(e-.03,.5,.01,n,.18,.242,"mid")),m(.7,.14,.54,0,.76,0,"deep",.03),Ie(.35,0,.9,-.02,"dark",1,.62,.74),re([-.2,1,.27],[.2,1,.27],.014,"light"),...ie(n=>m(.34,.04,.42,n*.52,.83,0,"light",.01)),...ie(n=>ie(e=>_t(.06,.04,n*.26,.06,e*.18))).flat(),...[-.18,0,.18].map(n=>at(.025,.03,n,.83,.28,"soft"))],barbecue:({w:n=1.5})=>[m(n,.82,.7,0,0,0,"body",.015),m(n+.06,.06,.76,0,.82,0,"soft",.015),Y(n*.34,.5,.02,n*.28,.14,.345,"deep"),...ie(e=>m(.1,.6,.64,-n*.2+e*n*.24,.88,-.02,"light",.01)),m(n*.54,.6,.08,-n*.2,.88,-.3,"light",.01),m(n*.56,.18,.66,-n*.2,1.46,-.02,"light",.02),m(.36,.55,.34,-n*.2,1.62,-.12,"body",.015),...Array.from({length:6},(e,t)=>Y(n*.42,.012,.012,-n*.2,1.06,-.2+t*.09,"mid")),Y(n*.4,.05,.4,-n*.2,.885,0,"deep")],pool:({w:n=4,d:e=2.4})=>[Y(n-.3,.05,e-.3,0,0,0,"water"),...ie(t=>[m(n,.08,.2,0,0,t*(e/2-.1),"soft",.02),m(.2,.08,e-.36,t*(n/2-.1),0,0,"soft",.02)]).flat(),...ie(t=>[re([n/2-.08,.06,t*.2],[n/2-.08,.5,t*.2],.016,"light"),re([n/2-.08,.5,t*.2],[n/2-.36,.48,t*.2],.016,"light"),re([n/2-.36,.48,t*.2],[n/2-.36,.05,t*.2],.016,"light")]).flat()],hottub:()=>[m(1.9,.72,1.9,0,0,0,"mid",.1),...Ye(11,1.7,n=>ie(e=>Y(.02,.6,1.915,n,.05,e*0,"dark")).slice(0,1)).flat(),m(1.96,.08,1.96,0,.68,0,"soft",.04),m(1.56,.02,1.56,0,.75,0,"water",.2),...ie(n=>m(.34,.06,.12,n*.4,.77,-.82,"dark",.03))],firepit:()=>[J(.42,.24,0,0,0,"mid",.5),At(.46,.04,0,.25,0,"light"),J(.4,.02,0,.23,0,"deep"),...Array.from({length:4},(n,e)=>{const t=e*Math.PI/2+.4;return re([Math.cos(t)*.3,.26,Math.sin(t)*.3],[0,.46,0],.04,"dark")}),Ie(.13,0,.46,0,"soft",.8,1.6,.8)],trampoline:()=>[At(1.15,.05,0,.5,0,"body"),J(1.06,.02,0,.5,0,"deep"),...Array.from({length:6},(n,e)=>{const t=e*Math.PI/3,i=Math.cos(t)*1.17,s=Math.sin(t)*1.17;return[re([i,0,s],[i,1.9,s],.022,"light")]}).flat(),At(1.17,.014,0,1.9,0,"light"),At(1.17,.006,0,1.4,0,"mid"),At(1.17,.006,0,.95,0,"mid")],doghouse:()=>[m(.74,.5,.84,0,.04,0,"light",.015),...ie(n=>Re(m(.62,.05,.98,n*.24,.68,0,"dark",.015),0,[n*.24,.7,0],-n*36)),Y(.5,.2,.8,0,.5,0,"light"),Y(.3,.26,.02,0,.05,.42,"deep"),at(.15,.02,0,.31,.42,"deep")],pergola:({w:n=3,d:e=2.6})=>[...ie(t=>ie(i=>m(.1,1.95,.1,t*(n/2-.12),0,i*(e/2-.12),"body",.01))).flat(),...ie(t=>m(n,.12,.06,0,1.9,t*(e/2-.12),"body",.01)),...Ye(Math.max(4,Math.round(n/.36)),n-.1,t=>Y(.05,.1,e,t,2.02,0,"light"))],suv:()=>[m(1.86,.62,4.3,0,.34,0,"body",.18),m(1.64,.6,2.7,0,.9,-.5,"deep",.18),m(1.5,.08,2.2,0,1.45,-.5,"body",.04),...ie(n=>Y(.04,.04,2,n*.68,1.53,-.5,"dark")),...ie(n=>[-1.35,1.35].map(e=>[_t(.38,.24,n*.82,.38,e),_t(.2,.25,n*.825,.38,e,"light")]).flat()).flat(),...ie(n=>m(.4,.12,.04,n*.6,.66,2.14,"soft",.02)),m(.7,.16,.04,0,.62,2.14,"deep",.02)],motorbike:()=>[...[-.66,.68].flatMap(n=>[_t(.3,.11,0,.3,n),_t(.17,.12,0,.3,n,"light")]),re([0,.3,.68],[0,.94,.42],.035,"mid"),m(.26,.34,.5,0,.28,0,"mid",.06),Ie(.2,0,.74,.16,"body",.8,.7,1.35),m(.24,.1,.62,0,.7,-.36,"deep",.05),re([0,.3,-.66],[0,.5,-.1],.03,"dark"),re([-.34,.98,.34],[.34,.98,.34],.016,"dark"),at(.09,.1,0,.84,.56,"soft"),re([.13,.28,.1],[.15,.36,-.8],.04,"light"),m(.16,.06,.24,0,.74,-.74,"body",.02)],bicycle:()=>[...[-.5,.52].flatMap(n=>[At(.32,.018,0,.34,n,"deep","x"),_t(.03,.06,0,.34,n,"light"),...[0,1,2].map(e=>{const t=e*Math.PI/3;return re([0,.34+Math.sin(t)*.3,n+Math.cos(t)*.3],[0,.34-Math.sin(t)*.3,n-Math.cos(t)*.3],.003,"light")})]),re([0,.34,.52],[0,.9,.36],.016,"body"),re([0,.76,.4],[0,.32,0],.018,"body"),re([0,.74,.4],[0,.74,-.16],.018,"body"),re([0,.32,0],[0,.88,-.2],.018,"body"),re([0,.34,-.5],[0,.32,0],.012,"body"),re([0,.34,-.5],[0,.72,-.15],.012,"body"),m(.13,.05,.24,0,.88,-.22,"deep",.025),re([-.26,.94,.32],[.26,.94,.32],.013,"dark"),_t(.08,.02,.03,.32,0,"mid"),re([-.12,.2,.04],[.12,.44,-.04],.01,"dark")],charger:()=>[m(.28,.42,.13,0,0,0,"soft",.04),Y(.16,.06,.01,0,.28,.066,"deep"),At(.11,.018,0,.06,.085,"dark","z"),m(.05,.1,.06,.08,.08,.1,"dark",.02)],workbench:({w:n=1.6})=>[m(n,.07,.6,0,.84,0,"light",.01),...Jt(n,.58,.85,"mid"),Y(n-.14,.03,.5,0,.22,0,"mid"),...Hs(.5,3,.5,.3,.28,n/2-.34),m(.5,.52,.5,n/2-.34,.29,.02,"body",.01),Y(n,.7,.03,0,.91,-.28,"body"),...Ye(6,n-.3,(e,t,i)=>Y(.035,.22+i%3*.08,.025,e,1.16-i%3*.03,-.255,i%2?"dark":"soft")),m(.14,.14,.2,-n/2+.2,.91,.16,"dark",.02),m(.36,.2,.22,-n*.12,.25,0,"dark",.02)]},lf={spiral:()=>[J(.05,1.95,0,0,0,"mid"),...Array.from({length:13},(n,e)=>{const t=-e*27,i=.12+e*.14,s=t*Math.PI/180;return[Re(m(.68,.035,.26,.36,i,0,"light",.01),0,[0,i,0],0,t),re([Math.cos(-s)*.68,i,Math.sin(-s)*.68],[Math.cos(-s)*.68,i+.62,Math.sin(-s)*.68],.01,"dark"),...e<12?[re([Math.cos(-s)*.68,i+.62,Math.sin(-s)*.68],[Math.cos(-s+.471)*.68,i+.76,Math.sin(-s+.471)*.68],.014,"dark")]:[]]}).flat()],column:({w:n=.3,d:e=.3})=>[m(n,2.04,e,0,0,0,"light",.008)],roundcolumn:()=>[J(.16,2.04,0,0,0,"light"),J(.21,.08,0,0,0,"body"),J(.21,.08,0,1.96,0,"body")],halfwall:({w:n=1.2})=>[m(n,.95,.14,0,0,0,"body",.006),m(n+.04,.05,.2,0,.95,0,"soft",.01)],railing:({w:n=1.4})=>[m(n,.04,.06,0,.94,0,"dark",.015),Y(n,.03,.03,0,.08,0,"dark"),...ie(e=>Y(.04,.95,.04,e*(n/2-.02),0,0,"dark")),Y(n-.12,.8,.012,0,.12,0,"water")],acportable:()=>[m(.42,.74,.36,0,.04,0,"soft",.05),Y(.34,.12,.01,0,.58,.181,"dark"),...[.16,.22,.28].map(n=>Y(.34,.014,.006,0,n,.182,"mid")),re([0,.5,-.18],[0,.95,-.28],.06,"light"),...ie(n=>ie(e=>_t(.025,.03,n*.16,.025,e*.13))).flat()],radiator:({w:n=1})=>[...Ye(Math.max(4,Math.round(n/.09)),n,(e,t)=>m(t*.72,.56,.1,e,.1,0,"soft",.02)),Y(n,.03,.05,0,.16,0,"light"),Y(n,.03,.05,0,.58,0,"light"),...ie(e=>Y(.03,.12,.06,e*(n/2-.12),0,0,"mid"))],fan:()=>[J(.19,.03,0,0,0,"dark"),J(.018,1.05,0,.02,0,"mid"),At(.22,.012,0,1.18,.05,"light","z"),At(.13,.006,0,1.18,.09,"light","z"),...Array.from({length:8},(n,e)=>{const t=e*Math.PI/4;return re([0,1.18,.1],[Math.cos(t)*.22,1.18+Math.sin(t)*.22,.05],.004,"light")}),...Array.from({length:3},(n,e)=>Re(Ie(.09,0,1.28,.05,"body",.8,1,.12),0,[0,1.18,.05],e*120)),at(.045,.14,0,1.18,.02,"dark")],ceilingfan:()=>[J(.09,.09,0,0,0,"mid"),Ie(.07,0,-.01,0,"soft",1,.6,1),re([0,.08,0],[0,.36,0],.015,"mid"),J(.06,.03,0,.35,0,"mid"),...Array.from({length:4},(n,e)=>Re(m(.5,.012,.13,.35,.04,0,"light",.005),0,[0,.04,0],0,e*90))],watertank:()=>[J(.5,.9,0,0,0,"body",.58),J(.6,.06,0,.9,0,"light",.58),J(.46,.08,0,.96,0,"light",.2),...[.25,.5,.72].map(n=>At(.5+n*.09,.012,0,n,0,"mid"))]},cf={...Ku,...$u,...Ju,...Qu,...ju,...tf,...nf,...sf,...rf,...af,...of,...lf},hf={...cf,rug:({w:n=2,d:e=2})=>[m(n,.015,e,0,0,0,"mid",.005),m(n-.2,.02,e-.2,0,0,0,"dark",.005),m(n-.32,.024,e-.32,0,0,0,"mid",.005)],sofa:({w:n=2.4})=>{const e=(n-.44)/2;return[m(n,.26,.92,0,.08,0,"mid",.06),m(n,.5,.24,0,.3,-.36,"body",.1),...[-1,1].flatMap(t=>[m(.22,.5,.94,t*(n/2-.11),.1,0,"body",.09),m(e-.02,.2,.7,t*(e/2),.32,.1,"light",.08),m(e-.06,.42,.2,t*(e/2),.46,-.2,"light",.09)]),m(.42,.36,.14,-n/2+.48,.52,-.04,"soft",.07)]},coffee:({w:n=.8,d:e=1.3})=>[m(n,.07,e,0,.36,0,"soft",.03),m(n-.12,.3,e-.12,0,.04,0,"body",.04),J(.07,.12,.1,.43,.2,"mid"),m(.22,.03,.3,-.08,.43,-.2,"dark",.01)],table:({w:n=2,d:e=.9})=>[m(n,.07,e,0,.7,0,"soft",.03),...Jt(n-.1,e-.1,.7),J(.1,.13,0,.77,0,"mid",.14)],chair:()=>[m(.44,.07,.44,0,.42,0,"light",.03),m(.44,.48,.06,0,.48,-.2,"light",.03),...Jt(.42,.42,.42,"mid")],counter:({w:n=3})=>{const e=Math.max(1,Math.round(n/.68)),t=n/e;return[m(n,.1,.56,0,0,-.02,"deep",.01),m(n,.76,.62,0,.1,0,"mid",.015),m(n+.02,.05,.68,0,.86,.01,"soft",.015),...Array.from({length:e},(i,s)=>m(t-.025,.71,.03,-n/2+t*(s+.5),.12,.315,"body",.01)),...Array.from({length:e},(i,s)=>m(t*.4,.016,.02,-n/2+t*(s+.5),.75,.34,"dark",.005)),...n>4?[m(.62,.012,.42,-.5,.91,.02,"deep",.004),m(.6,.012,.4,1.35,.91,.02,"dark",.004),m(.03,.24,.03,1.35,.91,-.22,"light",.01),m(.03,.03,.18,1.35,1.13,-.14,"light",.01)]:[m(.3,.2,.22,.4,.91,-.05,"mid",.04)]]},uppers:({w:n=3})=>{const e=Math.max(1,Math.round(n/.75)),t=n/e;return[m(n,.62,.34,0,0,0,"mid",.015),...Array.from({length:e},(i,s)=>m(t-.025,.58,.03,-n/2+t*(s+.5),.02,.18,"body",.01))]},fridge:()=>[m(.82,1.95,.7,0,0,0,"body",.03),m(.78,1.2,.03,0,.7,.355,"light",.015),m(.78,.6,.03,0,.06,.355,"light",.015),m(.025,.5,.03,-.3,1,.385,"dark",.008)],bed:({w:n=1.8})=>[m(n+.1,.28,2.15,0,.06,0,"mid",.04),m(n+.16,.85,.12,0,.05,-1.08,"body",.05),m(n,.22,2.02,0,.32,.02,"soft",.09),m(n+.06,.16,1.38,0,.42,.37,"light",.08),m(n+.08,.06,.34,0,.55,-.26,"soft",.03),...[-1,1].flatMap(e=>[m(n/2-.16,.18,.44,e*(n/4),.5,-.72,"soft",.08),m(n/2-.34,.26,.16,e*(n/4),.54,-.5,"body",.07)])],nightstand:()=>[m(.5,.42,.44,0,.05,0,"body",.03),m(.44,.15,.02,0,.27,.225,"light",.01),J(.035,.14,0,.47,0,"mid"),Ie(.15,0,.7,0,"soft",1,.85,1)],drawers:({w:n=1.2})=>[m(n,.6,.42,0,.08,0,"body",.02),...[-1,1].flatMap(e=>[.12,.4].map(t=>m(n/2-.05,.24,.02,e*(n/4),t,.215,"light",.01))),m(n*.45,.26,.05,0,.7,-.05,"deep",.02)],shelf:({w:n=1.5})=>{const e=Math.max(1,Math.round(n/.72)),t=n/e,i=1.35;return[m(n,i,.04,0,0,-.15,"mid",.01),...Array.from({length:e+1},(s,r)=>m(.05,i,.34,-n/2+t*r,0,0,"light",.01)),...[0,.33,.66,.99,1.31].map(s=>m(n,.04,.34,0,s,0,"light",.01)),...Array.from({length:e},(s,r)=>[.04,.37,.7,1.03].map((a,o)=>{const c=.22+(r*3+o*5)%4*.07;return m(c,.2+(r+o)%3*.03,.2,-n/2+t*r+.07+c/2,a,.01,(r+o)%2?"dark":"mid",.015)})).flat()]},desk:({w:n=1.8})=>[m(n,.06,.8,0,.7,0,"soft",.03),m(.06,.7,.72,-n/2+.06,0,0,"body",.02),m(.42,.66,.68,n/2-.25,.02,0,"body",.02),m(.74,.42,.035,0,.86,.16,"deep",.015),m(.06,.12,.06,0,.76,.2,"mid",.01),m(.5,.02,.17,0,.76,-.18,"mid",.008),m(.3,.04,.22,-n/2+.34,.76,.05,"dark",.01)],officechair:()=>[J(.26,.04,0,.04,0,"dark",.2),J(.035,.36,0,.06,0,"mid"),m(.5,.1,.5,0,.42,0,"light",.05),m(.48,.56,.08,0,.56,-.23,"light",.04),m(.05,.05,.34,-.27,.64,0,"mid",.02),m(.05,.05,.34,.27,.64,0,"mid",.02)],toilet:()=>[m(.44,.42,.2,0,.36,-.26,"soft",.05),J(.14,.34,0,0,.02,"light",.2),Ie(.24,0,.36,.06,"soft",.95,.4,1.25),Ie(.16,0,.43,.08,"mid",.95,.25,1.3)],sink:()=>[m(.72,.7,.44,0,.06,0,"body",.03),m(.78,.09,.5,0,.76,.01,"soft",.04),Ie(.18,0,.85,.04,"mid",1.2,.15,.85),m(.03,.16,.03,0,.84,-.17,"light",.01),m(.03,.03,.12,0,.98,-.12,"light",.01)],tub:({w:n=1.7})=>[m(n,.5,.8,0,0,0,"soft",.12),m(n-.22,.02,.56,0,.495,0,"mid",.009),m(.03,.26,.03,n/2-.1,.5,0,"light",.01)],plant:()=>[J(.15,.32,0,0,0,"light",.2),...Array.from({length:7},(n,e)=>{const t=e*.9;return Ie(.17,Math.cos(t)*.14,.52+e%3*.14,Math.sin(t)*.14,"leaf",.8,1.25,.8)})],wardrobe:({w:n=1.6})=>{const e=Math.max(2,Math.round(n/.55)),t=n/e;return[m(n,1.85,.56,0,0,0,"mid",.02),...Array.from({length:e},(i,s)=>m(t-.025,1.74,.03,-n/2+t*(s+.5),.06,.285,"body",.01)),...Array.from({length:e},(i,s)=>m(.02,.34,.03,-n/2+t*(s+.5)+(s%2?-1:1)*(t/2-.07),.8,.305,"dark",.006))]},washer:()=>[m(.62,.86,.6,0,0,0,"soft",.03),m(.56,.13,.02,0,.7,.305,"light",.008),sn(new nn(.21,.21,.04,28).rotateX(Math.PI/2),"mid",0,.38,.31),sn(new nn(.15,.15,.05,28).rotateX(Math.PI/2),"deep",0,.38,.315)],car:()=>[m(1.76,.5,4.1,0,.26,0,"light",.2),m(1.5,.48,2.1,0,.7,-.2,"deep",.2),m(1.36,.08,1.5,0,1.13,-.2,"light",.04),...[-1,1].flatMap(n=>[-1.25,1.25].map(e=>sn(new nn(.31,.31,.2,24).rotateZ(Math.PI/2),"deep",n*.8,.31,e))),...[-1,1].map(n=>m(.36,.1,.04,n*.58,.52,2.04,"soft",.02))],tree:()=>[J(.08,.9,0,0,0,"mid",.06),Ie(.5,0,1.25,0,"leaf",1,.95,1),Ie(.34,.26,1.02,.16,"leaf"),Ie(.32,-.26,1.08,-.1,"leaf")],corner:({w:n=2.6,d:e=1.7})=>[m(n,.26,.92,0,.08,-e/2+.46,"mid",.06),m(.92,.26,e,n/2-.46,.08,0,"mid",.06),m(n,.5,.22,0,.3,-e/2+.11,"body",.09),m(.22,.5,e,n/2-.11,.3,0,"body",.09),m(.2,.46,.92,-n/2+.1,.1,-e/2+.46,"body",.08),...[0,1].map(t=>m((n-1.14)/2-.02,.2,.68,-n/2+.21+(n-1.14)/2*(t+.5),.32,-e/2+.57,"light",.08)),m(.68,.2,e-.26,n/2-.57,.32,.11,"light",.08),...[0,1].map(t=>m((n-1.14)/2-.06,.4,.18,-n/2+.21+(n-1.14)/2*(t+.5),.46,-e/2+.28,"light",.08)),m(.4,.34,.14,n/2-.62,.52,-e/2+.34,"soft",.07)],armchair:()=>[m(.86,.24,.8,0,.1,0,"mid",.08),m(.84,.62,.2,0,.2,-.31,"body",.1),m(.18,.46,.78,-.35,.12,0,"body",.08),m(.18,.46,.78,.35,.12,0,"body",.08),m(.5,.18,.56,0,.32,.09,"light",.07)],pouf:()=>[J(.27,.36,0,0,0,"body",.26),J(.26,.06,0,.35,0,"light",.2)],tvwall:({w:n=1.4})=>[m(n,n*.56,.05,0,0,0,"deep",.015),m(n*.5,n*.3,.03,0,.1,-.03,"mid",.01)],roundrug:()=>[J(.9,.018,0,0,0,"mid"),J(.78,.022,0,0,0,"dark"),J(.72,.026,0,0,0,"mid")],floorlamp:()=>[J(.16,.03,0,0,0,"dark"),J(.015,1.3,0,0,0,"mid"),J(.2,.26,0,1.24,0,"soft",.13)],roundtable:()=>[J(.55,.06,0,.7,0,"soft"),J(.05,.68,0,.02,0,"mid"),J(.3,.04,0,0,0,"dark",.24),J(.1,.12,0,.76,0,"mid",.14)],stool:()=>[J(.17,.06,0,.62,0,"light"),J(.025,.6,0,.02,0,"mid"),J(.16,.03,0,0,0,"dark"),J(.12,.02,0,.24,0,"mid")],stove:()=>[m(.6,.86,.62,0,0,0,"body",.02),m(.62,.04,.64,0,.86,0,"deep",.01),...[-1,1].flatMap(n=>[-1,1].map(e=>J(.09,.02,n*.15,.9,e*.15,"mid"))),m(.48,.4,.02,0,.18,.31,"deep",.02),m(.46,.03,.04,0,.64,.33,"light",.01)],basin:({w:n=1})=>[m(n,.1,.56,0,0,-.02,"deep",.01),m(n,.76,.62,0,.1,0,"mid",.015),...[-1,1].map(e=>m(n/2-.025,.71,.03,e*n/4,.12,.315,"body",.01)),m(n+.02,.05,.68,0,.86,.01,"soft",.015),m(.56,.012,.4,0,.91,.04,"dark",.004),m(.03,.26,.03,0,.91,-.22,"light",.01),m(.03,.03,.2,0,1.15,-.13,"light",.01)],island:({w:n=2,d:e=.9})=>[m(n-.12,.1,e-.16,0,0,0,"deep",.01),m(n-.06,.78,e-.1,0,.1,0,"mid",.015),m(n,.06,e,0,.88,0,"soft",.02),m(.6,.012,Math.min(.52,e-.2),n*.12,.94,0,"deep",.004),...[-1,1].flatMap(t=>[-1,1].map(i=>J(.075,.012,n*.12+t*.15,.95,i*.12,"mid")))],single:({w:n=1})=>[m(n+.06,.28,2.1,0,.06,0,"mid",.04),m(n+.1,.75,.1,0,.05,-1.05,"body",.04),m(n-.02,.2,1.98,0,.32,.02,"soft",.08),m(n+.02,.15,1.36,0,.41,.35,"light",.07),m(n-.28,.17,.4,0,.5,-.72,"soft",.08)],bunk:()=>[...[-1,1].flatMap(n=>[-1,1].map(e=>m(.07,1.5,.07,n*.5,0,e*1.04,"body",.015))),...[.22,1.05].flatMap(n=>[m(1.06,.12,2.12,0,n,0,"mid",.02),m(.96,.15,2.02,0,n+.1,0,"soft",.06),m(1,.1,1.35,0,n+.18,.3,"light",.05),m(.7,.14,.36,0,n+.22,-.78,"soft",.06)]),m(.04,.2,1.4,.52,1.3,-.3,"body",.01),...[.25,.55,.85].map(n=>m(.04,.04,.4,.55,n,.75,"light",.01)),m(.04,1.45,.04,.55,0,.55,"light",.01),m(.04,1.45,.04,.55,0,.95,"light",.01)],crib:()=>[m(1.3,.08,.7,0,.26,0,"mid",.02),m(1.2,.14,.62,0,.32,0,"soft",.05),m(.6,.07,.6,.25,.42,0,"light",.03),m(.26,.1,.42,-.42,.43,0,"soft",.04),...[-1,1].flatMap(n=>[m(1.34,.05,.05,0,.84,n*.35,"light",.02),...Array.from({length:10},(e,t)=>m(.022,.6,.022,-.59+t*.131,.26,n*.35,"light",.006))]),...[-1,1].map(n=>m(.05,.89,.74,n*.65,0,0,"body",.03))],dresser:({w:n=1.2})=>[m(n,.86,.46,0,.04,0,"body",.02),...[-1,1].flatMap(e=>[.08,.35,.62].map(t=>m(n/2-.045,.24,.02,e*n/4,t,.235,"light",.01))),J(.07,.18,-n*.3,.9,0,"mid",.05),m(.26,.05,.2,n*.2,.9,0,"dark",.01)],plaindesk:({w:n=1.4,d:e=.6})=>[m(n,.05,e,0,.7,0,"soft",.02),...Jt(n,e,.7,"body"),m(.34,.015,.24,0,.75,.02,"dark",.006),m(.34,.22,.015,0,.76,-.1,"deep",.006)],shower:({w:n=1,d:e=1})=>[m(n,.07,e,0,0,0,"soft",.02),m(n-.16,.012,e-.16,0,.066,0,"mid",.005),...[-1,1].map(t=>m(.03,1.3,.03,t*(n/2-.02),.05,e/2-.02,"light",.008)),m(n,.03,.03,0,1.33,e/2-.02,"light",.008),m(.03,1.45,.03,0,.05,-e/2+.05,"light",.008),m(.03,.03,.26,0,1.47,-e/2+.17,"light",.008),J(.11,.03,0,1.42,-e/2+.3,"light")],tank:()=>[m(.58,.5,.52,0,0,-.02,"body",.02),m(.62,.36,.58,0,.5,0,"soft",.04),m(.48,.012,.4,0,.855,.03,"mid",.005),m(.03,.2,.03,0,.86,-.24,"light",.01),m(.03,.03,.14,0,1.04,-.18,"light",.01)],condenser:()=>[m(.8,.58,.32,0,.06,0,"soft",.03),sn(new nn(.23,.23,.02,28).rotateX(Math.PI/2),"dark",-.12,.35,.165),sn(new nn(.06,.06,.03,20).rotateX(Math.PI/2),"light",-.12,.35,.17),m(.08,.06,.3,-.3,0,0,"dark",.01),m(.08,.06,.3,.3,0,0,"dark",.01)],stairs:({w:n=.95,d:e=2.6})=>{const t=Math.max(3,Math.round(e/.28)),i=e/t;return Array.from({length:t},(s,r)=>m(n,(r+1)/t*1.5,i-.01,0,0,e/2-i*(r+.5),r%2?"body":"light",.01))},block:({w:n=.8,d:e=.6})=>[m(n,.75,e,0,0,0,"body",.03),m(n,.04,e,0,.75,0,"light",.015)],aircon:()=>[m(.95,.28,.22,0,0,0,"soft",.06),m(.8,.03,.02,0,.05,.11,"mid",.008)]};function Ps(n,e){const t=n.geometry.getAttribute("color"),i=n.geometry.userData,s=Object.values(gi);i.tones??=(()=>{const a=s.map(o=>new Oe(o).r);return Uint8Array.from({length:t.count},(o,c)=>{const l=t.getX(c);return a.reduce((d,f,h)=>Math.abs(f-l)<Math.abs(a[d]-l)?h:d,0)})})();const r=s.map(a=>new Oe(a===gi.water?a:a===gi.leaf&&e(a)!==a?"#7d9678":e(a)));i.tones.forEach((a,o)=>t.setXYZ(o,r[a].r,r[a].g,r[a].b)),t.needsUpdate=!0}const df=new Zt({vertexColors:!0,roughness:.62,metalness:.02});class Os{made=new Map;get({kind:e,w:t,d:i}){const s=[e,t,i].join(),r=this.made.get(s);if(r)return r;const a=hf[e]?.({w:t,d:i});if(!a)return null;const o=Yu(a);return a.forEach(c=>c.dispose()),o.computeBoundingBox(),this.made.set(s,o),o}trim(e){for(const[t,i]of this.made)e.has(i)||(i.dispose(),this.made.delete(t))}}function Ar(n,e){const t=e.get(n);if(!t)return null;const i=new it(t,df);return i.userData.piece=n,i.position.set(n.x,n.y??0,n.z),i.rotation.y=n.turn??0,i.castShadow=!n.kind.endsWith("rug"),i.receiveShadow=!0,i}const Gn=.03,Ja=(n,e,t)=>n>e+Gn&&n<t-Gn;function uf(n,e,t){const i=n.map(o=>{const c=Math.abs(o.x2-o.x1)>Math.abs(o.z2-o.z1)?"x":"z",l=c==="x"?[o.x1,o.x2]:[o.z1,o.z2];return{wall:o,along:c,at:c==="x"?o.z1:o.x1,from:Math.min(...l),to:Math.max(...l),cut:[0,0]}}),s=[];for(const o of i){const c=o.wall.door||o.wall.window?[]:i.filter(d=>!d.wall.door&&d.along!==o.along&&Ja(d.at,o.from,o.to)&&o.at>d.from-Gn&&o.at<d.to+Gn).map(d=>d.at).sort((d,f)=>d-f);let l=o.from;for(const d of[...c,o.to])d-l<Gn||(s.push({...o,from:l,to:d,cut:[0,0]}),l=d)}const r=[],a=[];for(const o of s)for(const c of[0,1]){const l=c?o.to:o.from,d=o.along==="x"?l:o.at,f=o.along==="x"?o.at:l;let h=a.find(u=>Math.abs(u.x-d)<Gn&&Math.abs(u.z-f)<Gn);h||(h={x:d,z:f,ends:[]},a.push(h)),h.ends.push({run:o,end:c})}for(const{ends:o,x:c,z:l}of a){const d=o.filter(({run:x})=>!x.wall.door);if(d.length===0)continue;const f=s.find(x=>x.wall.window&&Math.abs((x.along==="x"?l:c)-x.at)<Gn&&Ja(x.along==="x"?c:l,x.from,x.to));if(f){for(const{end:x,run:M}of o)M.along!==f.along&&(M.cut[x]=e/2);continue}if(!d.some(({run:x})=>x.along==="x")||!d.some(({run:x})=>x.along==="z"))continue;const h=d.every(({run:x})=>x.wall.fence),u=h?t:e;for(const{end:x,run:M}of o)M.cut[x]=u/2;r.push({x:c,z:l,size:u,fence:h,runs:d.map(({run:x})=>x)})}return{runs:s,posts:r}}const xn={soft:"#efe6d8",light:"#d8c3a5",body:"#b08d68",mid:"#8a6a4d",dark:"#4a3d35",deep:"#25211f",leaf:"#6f8f63",water:"#8fb3c4"},Ds=(n,e,t)=>`#${new Oe(n).lerp(new Oe(e),t).getHexString()}`,Bs=n=>({...xn,body:n,light:Ds(n,"#ffffff",.24),mid:Ds(n,"#000000",.24),soft:Ds(n,"#fff6e8",.62)}),ff={wood:xn,cloth:Bs("#8b979c"),clay:Bs("#b5674a"),grey:{...xn,mid:"#c9d0cd",dark:"#b7c0bc",body:"#d8dedb",light:"#e3e8e5"},green:{...xn,body:"#7d8b76",light:"#e9dfcf",mid:"#66745f"},steel:{...xn,body:"#c2c7c8",light:"#dfe3e3",mid:"#8d9496",soft:"#e9ecec",dark:"#4c565b",deep:"#23282b"},cream:{...xn,mid:"#dfd5c5",dark:"#cfc2ae",body:"#eae1d3",light:"#f2ebdf"},white:{...xn,body:"#eceae4",light:"#f7f5f0",mid:"#c9c8c2",soft:"#faf8f4"},gold:{...xn,mid:"#e7c98f",dark:"#d9b877",body:"#f0dbb0",light:"#f6e8c8"},lamp:{...xn,soft:"#fff0d2"}},pf=25.6,Pn={az:.78,pitch:.6},_r=.16,ys=(n,e,t,i,s,r)=>({sky:new Oe(n),ground:new Oe(e),air:t,sun:new Oe(i),shine:s,lamps:r}),Qa={night:[ys("#8ea6c4","#2a2730",.62,"#9db8da",.75,0),ys("#cdb8a6","#4a352a",1.05,"#9db8da",.35,1.5)],day:[ys("#eef3fa","#c3b8aa",1.32,"#fff4e4",2.25,0),ys("#fff3e2","#d8bf9d",1.4,"#fff1dc",2.1,.95)]},mf=.62,gf=1.15;class Do{constructor(e,t){this.model=e;const{scene:i}=this,{accent:s,floor:r,height:a,lamps:o,lines:c,onWall:l,pieces:d}=e,f=S=>new Zt({color:S,roughness:.9}),h=(S,R,T,_,b,L,C)=>{const P=new it(new Et(S,R,T),C);return P.position.set(_,b,L),P.castShadow=P.receiveShadow=!0,i.add(P),P},u=f(e.ground),x=f(Ds(e.ground,"#3a2a1c",.42)),M=f(e.wall);for(const S of r){const R=S.x+S.w/2,T=S.z+S.d/2;if(h(S.w,.16,S.d,R,-.08,T,u),c==="none")continue;const _=c==="planks"?.49:.62;for(let b=S.x+_;b<S.x+S.w-.05;b+=_)h(.012,.004,S.d,b,.001,T,x).castShadow=!1;if(c==="tiles")for(let b=S.z+_;b<S.z+S.d-.05;b+=_)h(S.w,.004,.012,R,.001,b,x).castShadow=!1;this.corners.push(...[0,1].flatMap(b=>[0,1].map(L=>new F(S.x+S.w*b,-.16,S.z+S.d*L))))}if(c==="none")for(const S of r)this.corners.push(...[0,1].flatMap(R=>[0,1].map(T=>new F(S.x+S.w*R,-.16,S.z+S.d*T))));if(a>0)for(const{from:S,line:R,to:T,wall:_}of e.walls){const b=T-S,L=a/2-.16;_==="N"?h(b+.12,a,.12,S+b/2-.06,L,R-.06,M):h(.12,a,b,R-.06,L,S+b/2,M);for(const C of[S-.12,T])this.corners.push(_==="N"?new F(C,a-.16,R-.12):new F(R-.12,a-.16,C))}for(const{at:S,h:R,line:T,type:_,w:b,wall:L,y:C}of l){const P=(k,D,O,q)=>L==="N"?h(k,D,O,S,C+R/2,T+.01,q):h(O,D,k,T+.01,C+R/2,S,q);if(P(b,R,.03,f(_==="window"?"#f3eee6":_==="art"?"#c9a27e":"#d9cbb8")),_==="door"){P(b-.12,R-.08,.05,f("#a98259"));continue}const U=f(_==="art"?s[0]:"#2d3e50");_==="window"&&(this.panes.push(U),U.roughness=.4),P(b-.12,R-.12,.036,U),_==="window"?P(.04,R-.1,.05,f("#f3eee6")):P(b*.42,R*.42,.042,f(s[1]))}const g={...ff,accent:Bs(s[0]),accent2:Bs(s[1]),bed:{...xn,light:s[0],soft:"#f3eee6"}};for(const S of d){const R=Ar(S,t);if(!R)continue;R.scale.set(S.sx??1,S.sy??1,S.sz??1),R.geometry=R.geometry.clone(),R.geometry.userData={};const T=g[S.paint];Ps(R,b=>{const L=Object.keys(gi).find(C=>gi[C]===b);return T[L]??b}),i.add(R),R.updateMatrixWorld();const _=new yn().setFromObject(R);for(const b of[_.min.x,_.max.x])for(const L of[_.min.z,_.max.z])this.corners.push(new F(b,_.max.y,L));if(S.kind==="floorlamp"){const b=new it(new nn(.132,.204,.264,32),this.glow);b.position.set(S.x,(S.y??0)+1.37,S.z),this.bulbs.add(b)}}i.add(this.bulbs);const p=new yn().setFromPoints(this.corners);p.getCenter(this.middle),this.far=p.getSize(new F).length()*2.1;const y=Math.max(3.2,this.far/4),{sun:A}=this;A.position.set(this.middle.x+4.5*(y/4),6.5*(y/4),this.middle.z+4*(y/4)),A.target.position.copy(this.middle).setY(0),A.castShadow=!0,A.shadow.mapSize.set(1024,1024),A.shadow.radius=3,A.shadow.bias=-5e-4,A.shadow.normalBias=.03,Object.assign(A.shadow.camera,{left:-y,right:y,top:y,bottom:-y,far:y*5}),i.add(this.air,A,A.target),o.forEach(([S,R,T,_],b)=>{const L=9*Math.max(1,y/4),C=new Ur("#ffbf7a",0,L,1.7);if(C.position.set(S,R,T),i.add(C),this.lamps.push({light:C,power:b<2?_*mf:_}),b>1)return;const P=new Il("#ffbf7a",0,L,1.12,.7,1.7);P.position.set(S+(this.middle.x-S)*.12,Math.max(R,Math.min(2.45,R+.9)),T+(this.middle.z-T)*.12),P.target.position.set(S+(this.middle.x-S)*.55,0,T+(this.middle.z-T)*.55),P.castShadow=!0,P.shadow.mapSize.set(1024,1024),P.shadow.radius=3,P.shadow.bias=-8e-4,P.shadow.normalBias=.03,P.shadow.camera.near=.1,i.add(P,P.target),this.lamps.push({light:P,power:_*gf})})}model;scene=new Us;camera=new qt(pf,1,.5,200);air=new Sr;sun=new yr;lamps=[];panes=[];glow=new Fs({color:"#ffe2ae",transparent:!0});bulbs=new Kt;corners=[];middle=new F;far=10;light(e,t,i="#ffbf7a"){const s=(f,h,u,x)=>(f+(h-f)*t)*(1-e)+(u+(x-u)*t)*e,[r,a]=Qa.night,[o,c]=Qa.day,l=f=>r[f].clone().lerp(a[f],t).lerp(o[f].clone().lerp(c[f],t),e);this.air.color.copy(l("sky")),this.air.groundColor.copy(l("ground")),this.air.intensity=s(r.air,a.air,o.air,c.air),this.sun.color.copy(l("sun")),this.sun.intensity=s(r.shine,a.shine,o.shine,c.shine);const d=s(r.lamps,a.lamps,o.lamps,c.lamps);for(const f of this.lamps)f.light.color.set(i),f.light.intensity=f.power*d;this.glow.color.set(i).lerp(new Oe("#fff6e4"),.62),this.glow.opacity=Math.min(1,t*1.4),this.bulbs.visible=t>.02;for(const f of this.panes)f.color.set("#24344a").lerp(new Oe("#cfe2ea"),e)}look(e,t){const{camera:i,far:s,middle:r}=this;i.position.set(r.x+Math.sin(e)*Math.cos(t)*s,r.y+Math.sin(t)*s,r.z+Math.cos(e)*Math.cos(t)*s),i.lookAt(r),i.updateMatrixWorld()}frame(){this.camera.clearViewOffset(),this.camera.aspect=1,this.camera.updateProjectionMatrix(),this.look(Pn.az,Pn.pitch);let e=9,t=-9,i=9,s=-9;const r=new F;for(const f of this.corners)r.copy(f).project(this.camera),e=Math.min(e,r.x),t=Math.max(t,r.x),i=Math.min(i,r.y),s=Math.max(s,r.y);const a=.006,o={x:(e+1)/2-a,y:(1-s)/2-a,w:(t-e)/2+a*2,h:(s-i)/2+a*2},[c,l,d]=this.model.lamps[0];return r.set(c,l,d).project(this.camera),{...o,spot:[((r.x+1)/2-o.x)/o.w,((1-r.y)/2-o.y)/o.h]}}dispose(){this.scene.traverse(e=>{e instanceof it&&(e.geometry.dispose(),e.material.vertexColors||e.material.dispose()),e instanceof qi&&e.dispose()})}}function Lo(n){const e=new wo({canvas:n,antialias:!0,alpha:!0});return e.shadowMap.enabled=!0,e.shadowMap.type=3,e.shadowMap.autoUpdate=!1,e.toneMapping=4,e.toneMappingExposure=1.03,e.setClearColor(0,0),e.setPixelRatio(1),e}class bf{canvas=document.createElement("canvas");renderer=Lo(this.canvas);shapes=new Os;lost=!1;constructor(){this.canvas.addEventListener("webglcontextlost",()=>{this.lost=!0})}async photograph(e,t,i){const s=new Do(e,this.shapes);try{const r=s.frame(),a=r.w/r.h,o=Math.round(a>=1.1?i:i*a/1.1),c=Math.round(o/a);this.renderer.setSize(o,c,!1),s.camera.setViewOffset(o/r.w,o/r.w,r.x*o/r.w,r.y*o/r.w,o,c),this.renderer.shadowMap.needsUpdate=!0;const l=async f=>{s.light(t?1:0,f),this.renderer.render(s.scene,s.camera);const h=await new Promise(u=>this.canvas.toBlob(u,"image/webp",.9));if(this.lost||!h)throw new Error("no picture");return h},d=await l(1);return{w:o,h:c,spot:r.spot,off:await l(0),on:d}}finally{s.dispose()}}dispose(){this.renderer.dispose(),this.renderer.forceContextLoss()}}class Tf{constructor(e,t,i,s){this.canvas=e,this.hooks=i,this.renderer=Lo(e),e.addEventListener("webglcontextlost",()=>{this.gone||i.onGiveUp()}),this.room=new Do(t,new Os),this.box=this.room.frame(),this.shape=this.box.w/this.box.h,this.now={sun:s.sun,lit:s.lit,az:s.az??Pn.az,pitch:Pn.pitch},this.goal={...this.now,az:Pn.az},s.color&&(this.color.set(s.color),this.hue.set(s.color)),this.room.light(s.sun,1),this.renderer.shadowMap.needsUpdate=!0,this.size(),this.renderer.render(this.room.scene,this.room.camera),this.draw(),i.onFirst(),this.wake()}canvas;hooks;renderer;room;box;now={sun:0,lit:0,az:Pn.az,pitch:Pn.pitch};goal={...this.now};color=new Oe("#ffbf7a");hue=new Oe("#ffbf7a");raf=0;last=0;slow=0;gone=!1;shape;size(){const{box:e,canvas:t}=this,i=Math.min(2,Math.max(1.6,window.devicePixelRatio||1)),s=Math.min(1700,Math.round(t.clientWidth*i)),r=Math.round(s*t.clientHeight/(t.clientWidth||1));if(!s||!r||this.gone)return;this.renderer.setSize(s,r,!1);const a=s/(1+_r*2),o=a/e.w;this.room.camera.setViewOffset(o,o,e.x*o-a*_r,e.y*o-a/this.shape*_r,s,r),this.draw()}light(e,t,i){this.goal.sun=e,this.goal.lit=t,i&&this.hue.set(i),this.wake()}turn(e){this.goal.az=Pn.az+(e?Math.max(-.62,Math.min(.62,e.az)):0),this.goal.pitch=Pn.pitch+(e?Math.max(-.3,Math.min(.38,e.pitch)):0),this.wake()}wake(){!this.raf&&!this.gone&&(this.last=0,this.raf=requestAnimationFrame(this.step))}step=e=>{if(this.raf=0,this.gone)return;const t=this.last?e-this.last:16;if(this.last&&(this.slow=t>90?this.slow+1:0,this.slow>9)){this.hooks.onGiveUp();return}this.last=e;const i=1-Math.exp(-Math.min(t,60)/130);let s=!1;for(const r of["sun","lit","az","pitch"]){const a=this.goal[r]-this.now[r];Math.abs(a)<.0012?this.now[r]=this.goal[r]:(this.now[r]+=a*i,s=!0)}Math.abs(this.hue.r-this.color.r)+Math.abs(this.hue.g-this.color.g)+Math.abs(this.hue.b-this.color.b)>.01&&(this.color.lerp(this.hue,i),s=!0),this.draw(),s&&(this.raf=requestAnimationFrame(this.step))};draw(){this.room.light(this.now.sun,this.now.lit,`#${this.color.getHexString()}`),this.room.look(this.now.az,this.now.pitch),this.renderer.render(this.room.scene,this.room.camera)}dispose(){this.gone=!0,cancelAnimationFrame(this.raf),this.room.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}}const Cn=.2,ja=.03,Es=2.05,bs=.72,xr=1.2,_f=.3,Ii=1.7,Ui=.95,fi=.42,pn=.88,Ts=31,zi=-.36,pi=.8,As=1,xf=1e3/22,vf=1e3/7,vr=1e3/12,tn=(n,e,t)=>Math.min(t,Math.max(e,n)),eo=n=>1-(1-n)**4,Mf=n=>1+(1.5+1)*(n-1)**3+1.5*(n-1)**2,Sf={door:"#ffc48f",window:"#9ad6ff",open:"#ffffff",wall:"#cbbcff"},Fi="#f58b4c",Oi=(n,e=1,t=1)=>{const{sx:i=1,sy:s=1,sz:r=1,y:a=0}=n.userData.piece;n.scale.set(t*i,Math.max(.001,e*s),t*r),n.position.y=a*e},yf=1.32;class Xi{constructor(e,t){this.canvas=e,this.options=t;const i=new wo({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!t.studio,preserveDrawingBuffer:!!t.studio});this.renderer=i,this.quality=t.quality,i.setClearColor(0,0),i.toneMapping=4,i.toneMappingExposure=1.12,i.shadowMap.enabled=!0,i.shadowMap.type=1,i.shadowMap.autoUpdate=!1;const s=new Wi(i);this.scene.environment=s.fromScene(new Iu,.05).texture,this.scene.environmentIntensity=.1,s.dispose();const{air:r}=this;this.home.add(this.shell,this.drapes,this.stuff,this.lights),this.scene.add(r,this.home,this.marks);const a=new yr("#b2aaf0",1.1);if(this.paint.push([r.color,"#a39be0"],[r.groundColor,"#281f46"],[a.color,"#b2aaf0"],[this.floor.color,"#67608c"],[this.grass.color,"#4f5a78"],[this.side.color,"#7871a0"],[this.top.color,"#d6d1ee"],[this.top.emissive,"#6f68a0"],[this.glass.color,"#b9c4ff"],[this.glass.emissive,"#7f8ee8"],[this.leaf.color,"#a9a1d0"],[this.cloth.color,"#d3cbef"],[this.slat.color,"#c3bbe6"],[this.cloth.emissive,"#8b80bd"],[this.voile.color,"#e6e0f7"],[this.voile.emissive,"#8b80bd"],[this.slat.emissive,"#8b80bd"]),a.castShadow=!0,a.shadow.mapSize.setScalar(this.quality>1?1024:2048),a.shadow.radius=5,a.shadow.bias=-6e-4,a.shadow.normalBias=.03,this.moon=a,this.scene.add(a,a.target),this.scene.add(this.ground()),this.setTint(t.tint),this.compose(),this.watcher=new ResizeObserver(()=>this.resize()),t.studio){this.resize();return}document.addEventListener("visibilitychange",this.seen),e.addEventListener("pointerdown",this.down),e.addEventListener("pointermove",this.move),e.addEventListener("pointerup",this.up),e.addEventListener("pointercancel",this.up),e.addEventListener("wheel",this.wheel,{passive:!1}),e.addEventListener("webglcontextlost",this.lost),e.addEventListener("webglcontextrestored",this.restored),this.watcher.observe(e.parentElement),this.resize()}canvas;options;renderer;scene=new Us;camera=new qt(Ts,1,1,160);composer;tiny=new Vt(4,4);moon;home=new Kt;shell=new Kt;stuff=new Kt;lights=new Kt;marks=new Kt;shapes=new Os;drapes=new Kt;covers=[];looks=[];cloth=new Zt({roughness:.95,emissiveIntensity:.45,side:2});slat=new Zt({roughness:.6,emissiveIntensity:.45});voile=new Zt({roughness:1,emissiveIntensity:.5,side:2,transparent:!0,opacity:.5,depthWrite:!1});air=new Sr("#a39be0","#281f46",.66);glass=new Zt({transparent:!0,opacity:.42,roughness:.15,emissiveIntensity:.35,depthWrite:!1});leaf=new Zt({roughness:.6});shade=new Fs({colorWrite:!1,depthWrite:!1});key="";built={shell:"",lamps:""};edit=null;chosen=null;grab=null;cast=0;studio;house;floor=new Zt({roughness:.7});grass=new Zt({roughness:.95});side=new Zt({roughness:.85});top=new Zt({roughness:.7,emissiveIntensity:.3});walls=[];posts=[];pieces=[];hung=[];lamps=new Map;now={x:0,z:0,az:zi-.75,pol:.42,dist:40};goal={x:0,z:0,az:zi,pol:pi,dist:28};framed=null;room=null;turned=zi;touched=!1;insets={left:0,right:0,top:0,bottom:0};shift={x:0,y:0,gx:0,gy:0};size={w:1,h:1};raf=0;last=0;start=0;opened=!1;shadowsDirty=!0;quality;pace={frames:0,sum:0,skip:12};pointers=new Map;gesture={moved:0,pinch:0};watcher;gone=!1;paint=[];dispose(){this.gone=!0,cancelAnimationFrame(this.raf),this.watcher.disconnect();const{canvas:e}=this;document.removeEventListener("visibilitychange",this.seen),e.removeEventListener("pointerdown",this.down),e.removeEventListener("pointermove",this.move),e.removeEventListener("pointerup",this.up),e.removeEventListener("pointercancel",this.up),e.removeEventListener("wheel",this.wheel),e.removeEventListener("webglcontextlost",this.lost),e.removeEventListener("webglcontextrestored",this.restored),this.clear(),this.empty(this.marks),this.shapes.trim(new Set),this.studio?.target.dispose(),this.scene.environment?.dispose(),this.moon.shadow.dispose(),this.dropComposer(),this.tiny.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}compose(){if(this.dropComposer(),this.quality>0)return;const e=new Gu(this.renderer,new Vt(4,4,{samples:4,type:1016}));e.addPass(new qu(this.scene,this.camera));const t=new vn(this.scene,this.camera,4,4);t.updateGtaoMaterial({radius:.55,distanceExponent:1.4,thickness:1.2,scale:1.25,samples:16}),t.blendIntensity=.95,e.addPass(t),e.addPass(new Xu),this.composer=e}dropComposer(){this.composer?.passes.forEach(e=>e.dispose()),this.composer?.dispose(),this.composer=void 0}clear(){this.empty(this.shell),this.walls=[],this.posts=[],this.empty(this.drapes),this.covers=[],this.stuff.clear(),this.pieces=[],this.hung=[],this.dropLamps()}empty(e){e.traverse(t=>{t instanceof it&&t.geometry.dispose(),t instanceof Mr&&t.dispose()}),e.clear()}dropLamps(){for(const{light:e}of this.lamps.values())e.shadow.dispose();this.lights.clear(),this.lamps.clear()}load(e,t,i){const s=!this.house,r=!s&&i===this.key,a=!r||JSON.stringify(this.house?.bounds)!==JSON.stringify(e.bounds),o=JSON.stringify([e.rooms.map(l=>[l.kind,l.floor]),e.walls]),c=JSON.stringify(t);if(this.key=i,r||this.clear(),this.house=e,(!r||o!==this.built.shell)&&(this.buildShell(e,r),this.built.shell=o),this.buildCovers(),this.buildPieces(e),(!r||c!==this.built.lamps)&&(this.dropLamps(),this.addLamps(t),this.built.lamps=c),this.mark(),this.shadowsDirty=!0,r){a&&this.aim(),this.wake();return}this.framed=null,this.room=null,this.touched=!1,this.aim(),s?this.now={...this.goal,...this.options.still?{}:{az:this.goal.az-.75,pol:.42,dist:this.goal.dist*1.45}}:this.options.still||(this.now={...this.now,dist:this.goal.dist*1.2}),this.opened=!1,this.start=this.options.still?-1e6:0,this.pace={frames:0,sum:0,skip:12},this.wake()}buildPieces(e){this.stuff.clear(),this.pieces=[],this.hung=[];for(const t of e.pieces){const i=Ar(t,this.shapes);if(!i||(Oi(i),Ps(i,this.options.tint),this.pieces.push(i),this.stuff.add(i),!t.hang))continue;let s,r=.5;for(const a of this.walls){const{door:o,fence:c,x1:l,x2:d,z1:f,z2:h}=a.wall;if(o||c)continue;const u=Math.hypot(Math.max(l-t.x,0,t.x-d),Math.max(f-t.z,0,t.z-h));u<r&&(r=u,s=a)}s&&this.hung.push({piece:i,wall:s,size:1,down:0})}this.shapes.trim(new Set(this.pieces.map(t=>t.geometry)))}buildShell(e,t){this.empty(this.shell),this.walls=[];const{bounds:i}=e,s=i.x+i.w/2,r=i.z+i.d/2,a=Math.hypot(i.w,i.d)/2+2;this.moon.position.set(s-2.6,15,r-5.5),this.moon.target.position.set(s,0,r),this.moon.target.updateMatrixWorld(),Object.assign(this.moon.shadow.camera,{left:-a,right:a,top:a,bottom:-a,near:1,far:20+a}),this.moon.shadow.camera.updateProjectionMatrix();for(const o of e.rooms)for(const c of o.floor){const l=new it(new Et(c.w,.04,c.d),o.kind==="outdoor"?this.grass:this.floor);l.position.set(c.x+c.w/2,-.02,c.z+c.d/2),l.receiveShadow=!0,this.shell.add(l)}this.buildWalls(e.walls,t)}ground(){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d"),i=t.createRadialGradient(128,128,30,128,128,128);i.addColorStop(0,"#fff"),i.addColorStop(.45,"#bbb"),i.addColorStop(1,"#000"),t.fillStyle=i,t.fillRect(0,0,256,256);const s=new it(new xi(1,1),new Zt({color:"#4b4673",roughness:.95,transparent:!0,alphaMap:new Tl(e),depthWrite:!1}));return s.name="ground",s.renderOrder=-1,this.paint.push([s.material.color,"#4b4673"]),s.rotation.x=-Math.PI/2,s.receiveShadow=!0,s}buildWalls(e,t){const{glass:i,leaf:s,shade:r,side:a,top:o}=this,{posts:c,runs:l}=uf(e,Cn,Cn*.6),d=Math.min(.045,.8/Math.max(1,l.length)),f=new Map,h=(u,x,M,g,p,y)=>{const A=new it(new Et(u,x,M).translate(0,x/2,0),g);return A.position.set(p,0,y),A.receiveShadow=g!==i,this.shell.add(A),A};l.forEach((u,x)=>{const{along:M,at:g,cut:p,wall:y}=u,A=M==="x",S=y.fence?Cn*.6:Cn,R=u.from+p[0],T=u.to-p[1],_=T-R,b=(R+T)/2,L=A?b:g,C=A?g:b,P=A?_:S,U=A?S:_,k=[],D=[this.house?.roomAt(A?L:L+.3,A?C+.3:C)?.id,this.house?.roomAt(A?L:L-.3,A?C-.3:C)?.id],O=(W,$,ae,Me,Z,oe=L,ce=C)=>{const be=h(ae,1,Me,Z,oe,ce);return k.push({mesh:be,from:W,to:$}),be},q=W=>{const $={wall:y,bits:k,cap:W,height:.01,delay:.12+x*d,snap:t,front:0,sides:D};this.walls.push($),f.set(u,$)};if(_<.01){q();return}if(y.door){const W=y.flip??0,$=W&1?1:-1,ae=(y.out?.5:1.15)*(W&2?1:-1)*$,Me=O(0,.96,_-.04,.055,s,A?L+$*_/2:L,A?C:C+$*_/2);Me.geometry.translate(-$*_/2,0,0),Me.rotation.y=(A?0:-Math.PI/2)-ae,Me.castShadow=!0,q();return}if(y.window){O(0,fi,P,U,a),O(pn,1,P,U,a),O(fi,pn,A?P:.05,A?.05:U,i);const W=Math.max(1,Math.round(_/.9));for(let $=0;$<=W;$+=1){const ae=-_/2+.0225+(_-.045)*$/W;O(fi,pn,A?.045:.075,A?.075:.045,o,A?L+ae:L,A?C:C+ae)}}else O(0,1,P,U,a);if(q(h(P,ja,U,o,L,C)),y.fence)return;const z=[u.from-(p[0]?.035:0),u.to+(p[1]?.035:0)],te=z[1]-z[0],G=(z[0]+z[1])/2;for(const[W,$]of y.window?[[0,fi],[pn,1]]:[[0,1]]){const ae=h(A?te:.07,Ii*($-W),A?.07:te,r,A?G:g,A?g:G);ae.position.y=Ii*W,ae.castShadow=!0,ae.receiveShadow=!1,ae.layers.set(As)}}),this.posts=c.map(u=>({body:h(u.size,1,u.size,a,u.x,u.z),cap:h(u.size,ja,u.size,o,u.x,u.z),walls:u.runs.map(x=>f.get(x))}))}setCovers(e){const t=s=>JSON.stringify(s.map(({open:r,...a})=>a)),i=t(e)===t(this.looks);if(!(i&&e.every((s,r)=>s.open===this.looks[r].open))){this.looks=e,i||this.buildCovers();for(const s of e)for(const r of this.covers)r.key===`${s.part}|${s.id}`&&(r.goal=s.open);this.wake()}}buildCovers(){const e=new Map(this.covers.map(t=>[t.key,t.now]));this.empty(this.drapes),this.covers=[];for(const t of this.looks){const i=this.house?.parts.find(O=>O.id===t.part&&O.type==="window"),s=i?.along==="x",r=i&&this.walls.find(({wall:O})=>O.window&&(s?O.z1===O.z2&&Math.abs(O.z1-i.z)<.4&&i.x>O.x1&&i.x<O.x2:O.x1===O.x2&&Math.abs(O.x1-i.x)<.4&&i.z>O.z1&&i.z<O.z2));if(!i||!r)continue;const{x1:a,x2:o,z1:c,z2:l}=r.wall,d=Math.max(.3,Math.hypot(o-a,l-c)),f=new Kt;f.position.set((a+o)/2,0,(c+l)/2),f.rotation.y=(s?0:Math.PI/2)+(t.side>0?0:s?Math.PI:-Math.PI);const{kind:h}=t,u=h==="curtain"||h==="left"||h==="right"||h==="sheer",x=Cn/2+(u||h==="vertical"?.055:.03)+t.layer*.07,M=new Kt;f.add(M);const g=(O,q=M)=>(O.receiveShadow=!0,q.add(O),O),p=()=>{const O=g(new it(new Et(1,1,.05).translate(.5,-.5,0),this.shade),f);return O.castShadow=!0,O.receiveShadow=!1,O.layers.set(As),O.position.y=Ii*pn,O},y=new tt,A=new F,S=new F,R=new Hn,T=(O,q,z)=>{const te=g(new Mr(q,z,O));return te.frustumCulled=!1,{mesh:te,put:(G,W,$,ae,Me,Z=1)=>te.setMatrixAt(G,y.compose(S.set(W,$,ae),R,A.set(Z,Me,1)))}},[_,b,L]=u?[d+.16,.03,.03]:h==="shutter"?[d+.06,.13,.12]:[d+.04,.06,.07],C=g(new it(h==="roller"||h==="zebra"?new nn(.036,.036,_,14).rotateZ(Math.PI/2):new Et(_,b,L),this.top)),P=pn-fi;let U;if(u){const O=h==="left"?[-1]:h==="right"?[1]:[-1,1],q=d/O.length,z=Math.max(3,Math.round(q*2/.3)),te=new xi(1,1,z*8,1).translate(.5,-.5,0),G=te.getAttribute("position");for(let ae=0;ae<G.count;ae+=1)G.setZ(ae,Math.sin(G.getX(ae)*z*Math.PI*2)*.032);te.computeVertexNormals();const W=h==="sheer",$=O.map((ae,Me)=>({s:ae,cloth:g(new it(Me?te.clone():te,W?this.voile:this.cloth)),core:W?null:p()}));if(W)for(const{cloth:ae}of $)ae.renderOrder=1;U=(ae,Me)=>{const Z=ae*(pn+.05);C.position.y=Z;for(const{cloth:oe,core:ce,s:be}of $){const fe=Qt.lerp(.26*q,q+.015,Me);oe.position.set(be*(d+.06)/2,Z,0),oe.scale.set(-be*(fe+.03),ae*(P+.14),1),ce&&(ce.position.x=be*d/2,ce.scale.set(-be*fe,Ii*P,1))}}}else{const O=p();O.position.x=-d/2;const q=(z,te=1,G=1)=>{O.visible=z>.02,O.scale.set(d*G,Ii*P*Math.max(.01,te),1)};if(h==="vertical"){const z=Math.max(4,Math.round(d/.12)),{mesh:te,put:G}=T(z,new Et(1,1,.012).translate(0,-.5,0),this.slat);U=(W,$)=>{const ae=W*(pn+.02);C.position.y=ae+.02;const Me=Qt.lerp(.026,d/z,$);R.setFromAxisAngle(S.set(0,1,0),Qt.lerp(1.35,.2,$));for(let Z=0;Z<z;Z+=1)G(Z,-d/2+Me*(Z+.5),ae,0,W*(P+.06),d/z*.94);te.instanceMatrix.needsUpdate=!0,q($,1,Math.max(.01,$))}}else if(h==="roller"||h==="zebra"){const z=g(new it(new Et(d-.03,1,.008).translate(0,-.5,0),h==="zebra"?this.voile:this.cloth)),te=g(new it(new Et(d-.01,.026,.026),this.top)),G=h==="zebra"?T(6,new Et(d-.03,1,.014).translate(0,-.5,0),this.cloth):null;U=(W,$)=>{const ae=W*(pn+.015),Me=Math.max(.05,W*(P+.03)*$);if(C.position.y=ae+.02,z.position.y=ae,z.scale.y=Me,te.position.y=ae-Me,G){const Z=W*(P+.03)/6;for(let oe=0;oe<6;oe+=1){const ce=Me-oe*Z,be=Math.max(0,Math.min(ce,Z*.56));G.put(oe,0,ae-Math.max(0,ce-be),0,Math.max(1e-4,be))}G.mesh.instanceMatrix.needsUpdate=!0}q($,$)}}else{const z=h==="slats"?13:h==="shutter"?10:5,te=h==="slats"?.008:h==="shutter"?.026:.022,{mesh:G,put:W}=T(z,new Et(h==="shutter"?d+.02:d-.02,1,te).translate(0,-.5,0),h==="roman"?this.cloth:this.slat),$=h==="slats"?[-1,1].map(ae=>{const Me=g(new it(new Et(.012,1,.012).translate(0,-.5,0),this.top));return Me.position.x=ae*d*.32,Me.position.z=.016,Me}):[];U=(ae,Me)=>{const Z=ae*(pn+.01),oe=Qt.lerp(h==="slats"?.011:h==="shutter"?.004:.026,ae*(P+.02)/z,Me);C.position.y=Z+(h==="shutter"?.05:.02),h==="slats"?R.setFromAxisAngle(S.set(1,0,0),Qt.lerp(1.2,.5,Me)):R.identity();for(let ce=0;ce<z;ce+=1)h==="roman"?W(ce,0,Z-ce*oe,(ce%2?.012:0)+(1-Me)*.006*(z-ce),Math.max(.13,oe*1.03)):W(ce,0,Z-ce*oe,0,h==="slats"?Math.max(.05,oe*1.02):oe*.88);for(const ce of $)ce.position.y=Z,ce.scale.y=z*oe;G.instanceMatrix.needsUpdate=!0,q(Me,Me)}}}const k=`${t.part}|${t.id}`,D={key:k,group:f,hang:M,off:x,inner:!!(r.wall.out&&r.wall.out[s?1:0]*t.side<0),front:-1,wall:r,w:d,now:e.get(k)??(this.opened?t.open:1),goal:t.open,lay:U};U(r.height,1-D.now),this.covers.push(D),this.drapes.add(f)}this.shadowsDirty=!0}coverAt(e){const t=this.ray(e.clientX,e.clientY),i=Math.min(.25,this.grain*(e.pointerType==="mouse"?4:14));let s,r=1/0;for(const o of this.covers){const{height:c}=o.wall,l=new yn(new F(-o.w/2-i,c*fi-i,-Cn/2-.1),new F(o.w/2+i,c*pn+i,Cn/2+.16)),d=t.ray.clone().applyMatrix4(o.group.matrixWorld.clone().invert()).intersectBox(l,new F);if(!d)continue;const f=d.applyMatrix4(o.group.matrixWorld).distanceTo(t.ray.origin);f<r&&(r=f,s=o)}if(!s)return;const a=t.intersectObjects(this.shell.children,!1)[0];return a&&a.distance<r-.4?void 0:s.key.slice(s.key.indexOf("|")+1)}static budget(e){return e>1?5:e>0?8:10}addLamps(e){const t=Math.min(Xi.budget(this.quality),this.renderer.capabilities.maxTextures-6);e.forEach((i,s)=>{const r=s<t,a=new Ur("#ffffff",0,r?7.5*i.reach:2.6*i.reach,1.7);a.position.set(i.x,1.32,i.z),r&&(a.castShadow=!0,a.shadow.mapSize.setScalar(this.quality>1?256:512),a.shadow.camera.near=.08,a.shadow.camera.far=8*i.reach+1,a.shadow.radius=4,a.shadow.bias=-.004,a.shadow.normalBias=.03),this.lights.add(a),this.lamps.set(i.id,{light:a,power:0,goal:0,color:new Oe("#fff"),aim:new Oe("#fff")})})}setLamp(e,t){const i=this.lamps.get(e);if(!i)return;const s=i.aim.getHex();i.aim.set(t.color),!(i.goal===t.power&&s===i.aim.getHex())&&(i.power<.05&&i.color.copy(i.aim),i.goal=t.power,this.wake())}focus(e,t=null){this.framed=e,this.room=e&&t,this.touched=!1,this.aim(),this.wake()}zoom(e){this.goal.dist=tn(this.goal.dist*e,5,70),this.touched=!0,this.wake()}setInsets(e){this.insets=e,this.aim(),this.wake()}setTint(e){this.options.tint=e;for(const[t,i]of this.paint)t.set(e(i));for(const t of new Map(this.pieces.map(i=>[i.geometry,i])).values())Ps(t,e);this.wake()}setStill(e){this.options.still=e}setEdit(e){e!==this.edit&&(!e!=!this.edit&&(this.touched=!1),this.edit=e,this.grab=null,this.chosen=null,this.mark(),this.aim(),this.wake())}select(e){e!==this.chosen&&(this.chosen=e,this.mark(),this.wake())}selectedAt(){if(!this.edit||!this.chosen)return null;if(this.edit==="pieces"){const i=this.pieceOf(this.chosen);return i&&this.project(i.position.x,i.position.y+(i.geometry.boundingBox?.max.y??.5)*i.scale.y+.25,i.position.z)}const e=this.house?.parts.find(i=>i.id===this.chosen);if(!e)return null;const t=this.grab?.live?this.grab.at:e;return this.project(t.x,Ui*this.house.height+.3,t.z)}pointAt(e,t){const i=this.canvas.getBoundingClientRect();if(e<i.left||e>i.right||t<i.top||t>i.bottom)return null;const s=this.ray(e,t).ray.intersectPlane(new ln(new F(0,1,0),0),new F);return s&&{x:s.x,z:s.z}}ray(e,t){const i=this.canvas.getBoundingClientRect(),s=new Gl;return s.setFromCamera(new qe((e-i.left)/i.width*2-1,1-(t-i.top)/i.height*2),this.camera),s}pieceOf(e){return this.pieces.find(t=>t.userData.piece.id===e)??null}get grain(){return 2*this.now.dist*Math.tan(Ts*Math.PI/360)/this.size.h}hit(e){const{ray:t}=this.ray(e.clientX,e.clientY),i=this.grain*(e.pointerType==="mouse"?8:18),s=c=>t.intersectPlane(new ln(new F(0,1,0),-c),new F);if(this.edit==="parts"){const c=s(Ui*(this.house?.height??1));if(!c||!this.house)return null;let l=null,d=Math.max(.3,i);for(const f of this.house.parts){const h=f.along==="x"?c.x-f.x:c.z-f.z,u=f.along==="x"?c.z-f.z:c.x-f.x,x=Math.hypot(Math.max(0,Math.abs(h)-f.w/2),u);x<d&&(d=x,l=f)}return l&&{id:l.id,x:c.x,z:c.z}}let r=null,a=1/0;for(const c of this.pieces){const l=c.geometry.boundingBox,d=l.getSize(new F),f=l.clone().expandByVector(new F(Math.max(0,i-d.x/2),.02,Math.max(0,i-d.z/2)));if(!t.clone().applyMatrix4(c.matrixWorld.clone().invert()).intersectBox(f,new F))continue;const u=d.x*c.scale.x*d.z*c.scale.z*(c.userData.piece.id===this.chosen?.4:1);u<a&&(a=u,r=c)}const o=r&&s(r.userData.piece.y??0);return r&&o?{id:r.userData.piece.id,x:o.x,z:o.z}:null}snap(e,t,i){const s=this.house,r=String(e.userData.piece.kind),a=e.geometry.boundingBox,o=Math.cos(e.rotation.y),c=Math.sin(e.rotation.y),l=[a.min.x,a.max.x].flatMap(g=>[a.min.z,a.max.z].map(p=>[g*e.scale.x,p*e.scale.z])).map(([g,p])=>[g*o+p*c,p*o-g*c]),d=Math.min(...l.map(g=>g[0])),f=Math.max(...l.map(g=>g[0])),h=Math.min(...l.map(g=>g[1])),u=Math.max(...l.map(g=>g[1])),x={x:Math.round(t*20)/20,z:Math.round(i*20)/20};if(!r.endsWith("rug")){const g=[...s.lines,...s.parts.filter(p=>p.type==="wall").map(p=>{const y=p.along==="x"?p.x:p.z;return{along:p.along,at:p.along==="x"?p.z:p.x,from:y-p.w/2,to:y+p.w/2}})];for(const p of["x","z"]){const y=p==="x"?i:t,A=p==="x"?t:i,S=p==="x"?d:h,R=p==="x"?f:u;let T=.24;for(const _ of g)if(!(_.along===p||y<_.from-.05||y>_.to+.05))for(const b of[_.at+Cn/2+.01-S,_.at-Cn/2-.01-R])Math.abs(b-A)<T&&(T=Math.abs(b-A),x[p]=b)}}const{bounds:M}=s;return{x:tn(x.x,M.x,M.x+M.w),z:tn(x.z,M.z,M.z+M.d)}}slideTo(e,t,i){const{bounds:s,lines:r,parts:a}=this.house;if(e.type==="wall")return{x:tn(Math.round(t*20)/20,s.x,s.x+s.w),z:tn(Math.round(i*20)/20,s.z,s.z+s.d),along:e.along};const o=[...r,...a.filter(d=>d.type==="wall").map(d=>{const f=d.along==="x"?d.x:d.z;return{along:d.along,at:d.along==="x"?d.z:d.x,from:f-d.w/2,to:f+d.w/2}})];let c={x:e.x,z:e.z,along:e.along},l=1/0;for(const d of o){const f=Math.min(e.w/2+.1,(d.to-d.from)/2),h=tn(Math.round((d.along==="x"?t:i)*20)/20,d.from+f,d.to-f),u=d.along==="x"?{x:h,z:d.at}:{x:d.at,z:h},x=Math.hypot(u.x-t,u.z-i)+(d.to-d.from<e.w?1.5:0);x<l&&(l=x,c={...u,along:d.along})}return c}drag(e){const t=this.grab,i=this.edit==="parts"?Ui*this.house.height:this.pieceOf(t.id)?.userData.piece.y??0,s=this.ray(e.clientX,e.clientY).ray.intersectPlane(new ln(new F(0,1,0),-i),new F);if(s){if(t.live||(t.live=!0,this.chosen!==t.id&&(this.chosen=t.id,this.options.onPick(t.id))),this.edit==="pieces"){const r=this.pieceOf(t.id);if(!r)return;t.at=this.snap(r,s.x+t.dx,s.z+t.dz),r.position.set(t.at.x,i+.06,t.at.z);const a=performance.now();this.quality<2&&a-this.cast>110&&(this.cast=a,this.shadowsDirty=!0)}else{const r=this.house.parts.find(a=>a.id===t.id);if(!r)return;t.at=this.slideTo(r,s.x+t.dx,s.z+t.dz)}this.mark(),this.wake()}}mark(){this.empty(this.marks);const{house:e}=this;if(!e||!this.edit)return;const t=(i,s,r,a,o,c=!1)=>{const l=new it(new Et(i,s,r),new Fs({color:a,opacity:o,transparent:!0,depthTest:c,depthWrite:!1,toneMapped:!1}));return this.marks.add(l),l};if(this.edit==="pieces"){const i=this.chosen&&this.pieceOf(this.chosen);if(!i)return;const s=i.geometry.boundingBox,r=(s.max.x-s.min.x)*i.scale.x+.14,a=(s.max.z-s.min.z)*i.scale.z+.14,o=new Kt;o.position.set(i.position.x,i.position.y+.03,i.position.z),o.rotation.y=i.rotation.y;const c=(s.min.x+s.max.x)/2*i.scale.x,l=(s.min.z+s.max.z)/2*i.scale.z;t(r,.01,a,Fi,.2).position.set(c,0,l);for(const d of[-1,1])t(r,.02,.045,Fi,1).position.set(c,0,l+d*a/2),t(.045,.02,a,Fi,1).position.set(c+d*r/2,0,l);t(.16,.02,.16,Fi,1).position.set(c,0,l+a/2+.16),o.add(...this.marks.children),this.marks.add(o);return}for(const i of e.parts){const s=i.id===this.chosen,r=s&&this.grab?.live?{...i,...this.grab.at}:i,a=i.w-.06,o=s?.3:.2;t(r.along==="x"?a:o,.05,r.along==="x"?o:a,s?Fi:Sf[i.type],s?1:.82).position.set(r.x,Ui*e.height+.04,r.z)}}thumb(e,t,i){if(!this.studio){const M=new Us,g=new yr("#ffffff",2.3);g.position.set(2,5,3),M.add(new Sr("#ffffff","#8d86b8",1.7),g),this.studio={scene:M,camera:new qt(24,1,.1,60),target:new Vt(144,144,{samples:4})}}const{camera:r,scene:a,target:o}=this.studio,c=new Os,l=Ar({kind:e,x:0,z:0,w:t,d:i},c);if(!l)return"";Ps(l,this.options.tint),a.add(l);const d=l.geometry.boundingBox.getBoundingSphere(new yi);r.position.copy(d.center).add(new F(.62,.66,1).normalize().multiplyScalar(d.radius*1.04/Math.sin(12*Math.PI/180))),r.lookAt(d.center),this.renderer.setRenderTarget(o),this.renderer.clear(),this.renderer.render(a,r);const f=new Uint8Array(20736*4);this.renderer.readRenderTargetPixels(o,0,0,144,144,f),this.renderer.setRenderTarget(null),a.remove(l),c.trim(new Set);const h=document.createElement("canvas");h.width=h.height=144;const u=h.getContext("2d"),x=u.createImageData(144,144);for(let M=0;M<144;M+=1)for(let g=0;g<144;g+=1){const p=((143-M)*144+g)*4,y=(M*144+g)*4,A=f[p+3]/255;for(let S=0;S<3;S+=1)x.data[y+S]=A?255*Math.min(1,f[p+S]/255/A)**(1/2.2):0;x.data[y+3]=f[p+3]}return u.putImageData(x,0,0),h.toDataURL()}project(e,t,i){const s=new F(e,t,i).project(this.camera);return{x:(s.x*.5+.5)*this.size.w,y:(.5-s.y*.5)*this.size.h}}get center(){return{x:this.now.x,z:this.now.z,az:this.now.az}}aim(){const{left:e,right:t,top:i,bottom:s}=this.insets,{w:r,h:a}=this.size;if(this.shift.gx=(t-e)/2/r,this.shift.gy=(s-i)/2/a,!this.house||this.touched)return;const o=Math.max(.2,(r-e-t)/r),c=Math.max(.2,(a-i-s)/a),l=this.house.bounds,d=this.framed??l,f=r*o/(a*c)<.95&&l.w>l.d*1.25?Math.PI/2:0,h=this.edit?0:zi;if(this.options.studio){this.frameForPicture(l,this.options.studio.az);return}(!this.framed||f+h!==this.turned)&&(this.goal.az=h+f,this.turned=f+h),this.goal.pol=this.edit?.36:this.framed?.68:pi,this.goal.x=d.x+d.w/2,this.goal.z=d.z+d.d/2;const{az:u,pol:x}=this.goal,M=Math.tan(Ts*Math.PI/360),g=new F(Math.sin(x)*Math.sin(u),Math.cos(x),Math.sin(x)*Math.cos(u)),p=new F(Math.cos(u),0,-Math.sin(u)),y=new F().crossVectors(g,p);let A=5;for(const S of[-1,1])for(const R of[-1,1])for(const T of[0,Es*.8]){const _=new F(S*d.w/2,T-.3,R*d.d/2);A=Math.max(A,_.dot(g)+Math.abs(_.dot(p))/(M*(r/a)*o),_.dot(g)+Math.abs(_.dot(y))/(M*c))}this.goal.dist=this.framed?Math.max(A*1.16,8):A*(this.options.bare&&!this.edit?.92:1.05),this.layGround(l)}frameForPicture(e,t){const{away:i,sides:s}=Xi.seen(e,t),r=Math.tan(Ts*Math.PI/360),a=Math.max(...s.map(({across:o,back:c,up:l})=>c+Math.max(Math.abs(o)/(r*(this.size.w/this.size.h)),Math.abs(l)/r)))*yf;this.goal={x:i.x,z:i.z,az:t,pol:pi,dist:a},this.layGround(e)}layGround(e){const t=this.scene.getObjectByName("ground"),i=Math.max(e.w,e.d)*2.2+18;this.options.bare?(t.scale.set(e.w*1.5,e.d*1.5,1),t.material.opacity=.6):t.scale.set(i,i,1),t.position.set(e.x+e.w/2,-.045,e.z+e.d/2)}static seen(e,t){const i=new F(Math.sin(pi)*Math.sin(t),Math.cos(pi),Math.sin(pi)*Math.cos(t)),s=new F(Math.cos(t),0,-Math.sin(t)),r=new F().crossVectors(i,s),a=[-1,1].flatMap(o=>[-1,1].flatMap(c=>[0,Es].map(l=>{const d=new F(o*e.w/2,l-.3,c*e.d/2);return{across:d.dot(s),back:d.dot(i),up:d.dot(r)}})));return{away:{x:e.x+e.w/2,z:e.z+e.d/2},sides:a}}pose(e,t=0){if(this.dropLamps(),e){this.addLamps([e]);for(const i of this.lamps.values())i.power=i.goal=t*e.reach**1.4}return this.start=-1e6,this.shadowsDirty=!0,e||this.tick(performance.now()),this.shadowsDirty=!0,this.tick(performance.now()),this.moon.shadow.autoUpdate=!1,new tt().multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse).toArray()}resize(){const{studio:e}=this.options;if(e){this.size={w:e.w,h:e.h},this.renderer.setPixelRatio(1),this.renderer.setSize(e.w,e.h,!1),this.camera.aspect=e.w/e.h,this.aim();return}const t=this.canvas.parentElement.getBoundingClientRect(),i=Math.max(1,this.canvas.parentElement.clientWidth||Math.round(t.width)),s=Math.max(1,this.canvas.parentElement.clientHeight||Math.round(t.height));this.size={w:i,h:s};const r=[2,1.25,1][this.quality]??1,a=[32e5,16e5,9e5][this.quality]??9e5,o=Math.min(window.devicePixelRatio||1,r,Math.max(.6,Math.sqrt(a/(i*s))));this.renderer.setPixelRatio(o),this.renderer.setSize(i,s,!1),this.composer?.setPixelRatio(o),this.composer?.setSize(i,s),this.camera.aspect=i/s,this.aim(),this.wake()}down=e=>{try{this.canvas.setPointerCapture(e.pointerId)}catch{}if(this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.pointers.size===1&&(this.gesture.moved=0),this.gesture.pinch=0,this.pointers.size>1)this.drop(!1);else if(this.edit){const t=this.hit(e),i=t&&(this.edit==="pieces"?this.pieceOf(t.id)?.position:this.house?.parts.find(s=>s.id===t.id));this.grab=t&&i?{id:t.id,dx:i.x-t.x,dz:i.z-t.z,live:!1,at:{x:i.x,z:i.z}}:null}};move=e=>{const t=this.pointers.get(e.pointerId);if(!t)return;const i=e.clientX-t.x,s=e.clientY-t.y;if(this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.gesture.moved+=Math.abs(i)+Math.abs(s),this.pointers.size===2){const[r,a]=[...this.pointers.values()],o=Math.max(1,Math.hypot(r.x-a.x,r.y-a.y));this.gesture.pinch&&this.zoom(this.gesture.pinch/o),this.gesture.pinch=o,this.slide(i/2,s/2)}else this.grab?this.gesture.moved>6&&this.drag(e):(this.edit?!e.shiftKey:e.shiftKey)?this.gesture.moved>6&&this.slide(i,s):this.gesture.moved>6&&(this.touched=!0,this.goal.az-=i*.0055,this.goal.pol=tn(this.goal.pol-s*.004,.12,1.12),this.wake())};drop(e){const{grab:t}=this;if(this.grab=null,!t?.live)return;const i=this.edit==="pieces"&&this.pieceOf(t.id);i&&(Oi(i),e||(i.position.x=i.userData.piece.x,i.position.z=i.userData.piece.z)),this.shadowsDirty=!0,this.mark(),this.wake(),e&&this.options.onDrop(t.id,t.at)}slide(e,t){const i=this.house?.bounds;if(!i)return;this.touched=!0;const s=this.now.dist/this.size.h*.6,r=Math.cos(this.now.az),a=Math.sin(this.now.az);this.goal.x=tn(this.goal.x-(e*r+t*a)*s,i.x-1,i.x+i.w+1),this.goal.z=tn(this.goal.z-(-e*a+t*r)*s,i.z-1,i.z+i.d+1),this.wake()}up=e=>{const t=this.pointers.size===1&&this.pointers.has(e.pointerId)&&this.gesture.moved<=6&&e.type==="pointerup";this.pointers.delete(e.pointerId),this.gesture.pinch=0;const{grab:i}=this;if(this.edit){this.drop(e.type==="pointerup"),t&&this.options.onPick(i?.id??null);return}if(!t)return;const s=this.ray(e.clientX,e.clientY).ray.intersectPlane(new ln(new F(0,1,0),-.3),new F);this.options.onTap(s&&{x:s.x,z:s.z},this.coverAt(e))};wheel=e=>{e.preventDefault(),this.zoom(Math.exp(e.deltaY*.0011))};lost=e=>{e.preventDefault(),cancelAnimationFrame(this.raf),this.raf=0,window.setTimeout(()=>{!this.gone&&this.renderer.getContext().isContextLost()&&this.options.onGiveUp()},6e3)};setAway(e){this.away!==e&&(this.away=e,e?(cancelAnimationFrame(this.raf),this.raf=0):this.wake())}away=!1;seen=()=>{this.pace={frames:0,sum:0,skip:12}};restored=()=>{this.shadowsDirty=!0,this.wake()};wake(){this.raf||this.gone||this.away||this.options.studio||!this.house||this.renderer.getContext().isContextLost()||(this.last=performance.now(),this.pace.skip=Math.max(this.pace.skip,3),this.raf=requestAnimationFrame(this.tick))}inside({sides:e,wall:t}){const{framed:i,room:s}=this;if(!i||!s||e[0]===s&&e[1]===s)return xr;const r=Math.sin(this.now.az),a=Math.cos(this.now.az),o=e[0]===s?-1:e[1]===s?1:0;if(o)return Qt.lerp(Es,bs,Qt.smoothstep(o*(t.z1===t.z2?a:r),-.15,.45));const c=((t.x1+t.x2)/2-i.x-i.w/2)*r+((t.z1+t.z2)/2-i.z-i.d/2)*a,l=(Math.abs(r)*i.w+Math.abs(a)*i.d)/2;return Qt.lerp(xr,bs,Qt.smoothstep(c-l,-.4,.8))}tick=e=>{this.raf=0;const t=e-this.last,i=tn(t/1e3,.001,.05);this.last=e,this.start||(this.start=e);const{still:s}=this.options,r=(e-this.start)/1e3;let a=!1;const o=s?1:1-Math.exp(-i*4.6);for(const h of["x","z","az","pol","dist"]){const u=this.goal[h]-this.now[h];Math.abs(u)>6e-4?(this.now[h]+=u*o,a=!0):this.now[h]=this.goal[h]}for(const[h,u]of[["x","gx"],["y","gy"]]){const x=this.shift[u]-this.shift[h];Math.abs(x)>4e-4&&!(r<.1)?(this.shift[h]+=x*o,a=!0):this.shift[h]=this.shift[u]}this.place();let c=!1;for(const h of this.walls){const{out:u,fence:x}=h.wall,M=u?u[0]*Math.sin(this.now.az)+u[1]*Math.cos(this.now.az):0;h.front=u?Qt.smoothstep(M,-.15,.45):0;const g=(this.house?.height??1)*(x?_f:this.edit?Ui:u?Qt.lerp(Es,bs,h.front):this.inside(h)),p=Math.max(.01,g*eo(tn((r-h.delay)/.9,0,1))),y=p-h.height;h.snap?(h.height=p,h.snap=!1,c=!0):Math.abs(y)>.002&&(h.height+=r<2.4||s?y:y*Math.min(1,o*1.6),c=!0);for(const{from:A,mesh:S,to:R}of h.bits)S.scale.y=h.height*(R-A),S.position.y=h.height*A;h.cap&&(h.cap.position.y=h.height)}for(const{body:h,cap:u,walls:x}of this.posts){const M=Math.max(...x.map(g=>g.height));h.scale.y=M,u.position.y=M}for(const h of this.covers){const u=h.inner?h.wall.front:0;u!==h.front&&(h.front=u,h.hang.position.z=Qt.lerp(h.off,-h.off,u));const x=r<1.5?0:h.goal-h.now;if(!(x===0&&!c)){if(x!==0){const M=s||Math.abs(x)<.004;h.now=M?h.goal:h.now+x*(1-Math.exp(-i*2.6)),a=!0,(M||this.quality<2&&e-this.cast>110)&&(this.cast=e,this.shadowsDirty=!0)}h.lay(h.wall.height,1-h.now)}}if(r<2.6){const h=Math.min(.028,1.2/Math.max(1,this.pieces.length));this.pieces.forEach((u,x)=>{const M=tn((r-.55-x*h)/.7,0,1);u.visible=M>0;const g=Math.max(.001,Mf(M));Oi(u,g,g),u.position.y=(u.userData.piece.y??0)+(1-eo(M))*1.1}),c=!0}else this.opened||(this.opened=!0,this.pieces.forEach(h=>{h.visible=!0,Oi(h)}),this.mark(),this.shadowsDirty=!0);if(this.opened)for(const h of this.hung){const u=this.edit||this.grab?1:Qt.smoothstep(h.wall.height/(this.house?.height??1),bs+.04,xr-.04),{y:x=0,d:M=1}=h.piece.userData.piece,g=h.piece.geometry.boundingBox.max.y*h.piece.scale.y,p=this.edit||this.grab||x<.9||M>.16?0:Math.max(0,x-Math.max(.3,h.wall.height-.85*g/Math.max(.1,h.size)));Math.abs(u-h.size)<.001&&Math.abs(p-h.down)<.001||(h.size=u,h.down=p,h.piece.visible=u>.02,Oi(h.piece,u),h.piece.position.y-=p*u,(u===0||u===1||this.quality<2&&e-this.cast>110)&&(this.cast=e,this.shadowsDirty=!0))}c&&(a=!0);const l=s?1:1-Math.exp(-i*7),d=this.edit?1.9:.66;Math.abs(d-this.air.intensity)>.005?(this.air.intensity+=(d-this.air.intensity)*l,a=!0):this.air.intensity=d;let f=0;for(const h of this.lamps.values()){const u=r<1.5+f*.12?0:h.goal;f+=1,Math.abs(u-h.power)>.01?(h.power+=(u-h.power)*l,a=!0):h.power=u,h.color.lerp(h.aim,l),Math.abs(h.color.r-h.aim.r)+Math.abs(h.color.g-h.aim.g)+Math.abs(h.color.b-h.aim.b)>.004&&(a=!0),h.light.color.copy(h.color),h.light.intensity=h.power}(this.shadowsDirty||r<2.6&&this.quality<2)&&this.castShadows(),this.composer&&!this.edit?this.composer.render(i):this.renderer.render(this.scene,this.camera),this.options.onFrame(),!this.options.studio&&(this.measure(t,r),!this.gone&&(a||r<3.2+this.lamps.size*.12)&&(this.raf=requestAnimationFrame(this.tick)))};measure(e,t){if(document.hidden||t<1.2)return;if(this.pace.skip>0){this.pace.skip-=e>vr?4:1;return}if(t<2.8&&e<vr||(this.pace.frames+=1,this.pace.sum+=Math.min(e,1500),this.pace.frames<24&&!(this.pace.frames>3&&this.pace.sum>1800)))return;const i=this.pace.sum/this.pace.frames;if(this.pace={frames:0,sum:0,skip:12},!(i<xf)){if(this.options.onStruggle){this.options.onStruggle();return}if(this.quality>1||i>vf){this.options.onGiveUp();return}this.quality=i>vr?2:this.quality+1,this.compose();for(const s of this.lamps.values())this.quality>1&&s.light.castShadow&&(s.light.shadow.mapSize.setScalar(256),s.light.shadow.dispose(),s.light.shadow.map=null);this.shadowsDirty=!0,this.resize(),this.options.onQuality(this.quality)}}castShadows(){this.shadowsDirty=!1,this.camera.layers.enable(As),this.renderer.shadowMap.needsUpdate=!0,this.renderer.setRenderTarget(this.tiny),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null),this.camera.layers.disable(As)}place(){const{x:e,z:t,az:i,pol:s,dist:r}=this.now;this.camera.position.set(e+r*Math.sin(s)*Math.sin(i),r*Math.cos(s)+.3,t+r*Math.sin(s)*Math.cos(i)),this.camera.lookAt(e,.3,t),this.camera.setViewOffset(this.size.w,this.size.h,this.shift.x*this.size.w,this.shift.y*this.size.h,this.size.w,this.size.h),this.camera.updateMatrixWorld()}}const Ef=135e4;async function Af({bare:n,full:e,house:t,looks:i,side:s,sources:r,tint:a},o){const c=zi+s*Math.PI/2,{sides:l}=Xi.seen(t.bounds,c),d=tn(Math.max(...l.map(_=>Math.abs(_.across)))/Math.max(...l.map(_=>Math.abs(_.up))),.6,2.2),f=Math.round(Math.sqrt(Ef*d)),h=Math.round(f/d),u=document.createElement("canvas");let x=!1;u.addEventListener("webglcontextlost",()=>{x=!0});const M=()=>{},g=new Xi(u,{still:!0,quality:1,tint:a,studio:{w:f,h,az:c},bare:n,onFrame:M,onTap:M,onQuality:M,onPick:M,onDrop:M,onGiveUp:M}),p=(_,b,L=!1)=>{const C=document.createElement("canvas");return C.width=_,C.height=b,[C,C.getContext("2d",L?{willReadFrequently:!0}:void 0)]},[,y]=p(f,h,!0),[A,S]=p(f,h);S.fillRect(0,0,f,h),S.globalCompositeOperation="destination-in";for(const[_,b]of[[f,0],[0,h]]){const L=S.createLinearGradient(0,0,_,b);for(const[C,P]of[[0,0],[.03,.12],[.1,1],[.9,1],[.97,.12],[1,0]])L.addColorStop(C,`rgba(0,0,0,${P})`);S.fillStyle=L,S.fillRect(0,0,f,h)}const R=()=>(y.globalCompositeOperation="copy",y.drawImage(u,0,0),y.globalCompositeOperation="destination-in",y.drawImage(A,0,0),y.getImageData(0,0,f,h)),T=()=>new Promise(_=>window.setTimeout(_,16));try{g.setCovers(i),g.load(t,[],"picture");const _=g.pose(null),b=R(),[L,C]=p(f,h);C.putImageData(b,0,0);const P=[];for(const U of r){if(await T(),o())return null;g.pose(U,e);const k=R();let D=f,O=-1,q=h,z=-1;for(let W=0,$=0;$<f*h;$+=1,W+=4){const ae=b.data[W+3]/255,Me=k.data[W+3]/255,Z=b.data[W]/255*ae,oe=b.data[W+1]/255*ae,ce=b.data[W+2]/255*ae,be=Math.max(0,(k.data[W]/255*Me-Z)/Math.max(.02,1-Z)),fe=Math.max(0,(k.data[W+1]/255*Me-oe)/Math.max(.02,1-oe)),Ue=Math.max(0,(k.data[W+2]/255*Me-ce)/Math.max(.02,1-ce)),je=Math.max(be,fe,Ue);if(je<.012){k.data[W+3]=0;continue}k.data[W]=be/je*255,k.data[W+1]=fe/je*255,k.data[W+2]=Ue/je*255,k.data[W+3]=Math.min(1,je)*255;const De=$%f,Ze=($-De)/f;De<D&&(D=De),De>O&&(O=De),Ze<q&&(q=Ze),Ze>z&&(z=Ze)}if(O<0)continue;const[te,G]=p(O-D+1,z-q+1);G.putImageData(k,-D,-q),P.push({id:U.id,x:D,y:q,w:te.width,h:te.height,image:te})}return x?null:{w:f,h,matrix:_,base:L,lights:P}}finally{g.dispose()}}export{Tf as MaquetteStage,bf as MaquetteStudio,Xi as PlanScene,Af as photograph};
